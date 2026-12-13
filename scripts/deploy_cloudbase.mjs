import fs from 'node:fs';
import path from 'node:path';
import CloudBase from '@cloudbase/manager-node';

const envId = (process.env.TCB_ENV_ID || '').trim();
const secretId = (process.env.TENCENT_SECRET_ID || '').trim();
const secretKey = (process.env.TENCENT_SECRET_KEY || '').trim();

if (!envId || !secretId || !secretKey) {
  console.error('Missing TCB_ENV_ID, TENCENT_SECRET_ID, or TENCENT_SECRET_KEY');
  process.exit(1);
}

const app = new CloudBase({ envId, secretId, secretKey });

const IMMUTABLE_PREFIXES = ['rubbings/', 'evolution/', 'fonts/', 'videos/', 'audio/', 'assets/', 'data/'];
const ENTRY_FILES = new Set(['index.html', '404.html', 'version.json', 'sw.js', 'manifest.json']);
const LARGE_FILE_BYTES = 2 * 1024 * 1024;
const SMALL_CHUNK_COUNT = 40;

function walkDir(dir, rootDir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkDir(full, rootDir, out);
    } else if (entry.isFile()) {
      const rel = path.relative(rootDir, full).replace(/\\/g, '/');
      out.push({
        localPath: full,
        cloudPath: rel,
        size: fs.statSync(full).size,
      });
    }
  }
  return out;
}

function buildChunks(files) {
  const small = [];
  const chunks = [];
  for (const file of files) {
    if (file.size >= LARGE_FILE_BYTES) {
      chunks.push([file]);
      continue;
    }
    small.push(file);
    if (small.length >= SMALL_CHUNK_COUNT) {
      chunks.push(small.splice(0, small.length));
    }
  }
  if (small.length) chunks.push(small);
  return chunks;
}

function withTimeout(promise, ms, label) {
  let timer;
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error(`${label} timed out after ${Math.round(ms / 1000)}s`)), ms);
    }),
  ]).finally(() => clearTimeout(timer));
}

async function uploadChunk(files, parallel, retryCount, label) {
  const totalBytes = files.reduce((acc, f) => acc + f.size, 0);
  // 180s base + conservative 10 KB/s floor (capped at 15 min per chunk) for US runner -> Shanghai COS
  const timeoutMs = Math.min(900_000, Math.max(240_000, 180_000 + Math.ceil(totalBytes / 10)));
  const failed = new Set();
  let lastLoggedPct = -1;

  if (files.length === 1 && totalBytes >= LARGE_FILE_BYTES) {
    console.log(`[${label}] Uploading ${files[0].cloudPath} (${(totalBytes / 1048576).toFixed(2)} MB, timeout ${Math.round(timeoutMs / 1000)}s)...`);
  }

  await withTimeout(
    app.hosting.uploadFiles({
      files: files.map((f) => ({ localPath: f.localPath, cloudPath: f.cloudPath })),
      parallel,
      retryCount,
      retryInterval: 1000,
      onProgress: (p) => {
        if (files.length === 1 && totalBytes >= LARGE_FILE_BYTES && typeof p?.percent === 'number') {
          const pct = Math.floor((p.percent * 100) / 10) * 10;
          if (pct > lastLoggedPct && pct > 0 && pct < 100) {
            lastLoggedPct = pct;
            console.log(`[${label}] ${files[0].cloudPath}: ${pct}%`);
          }
        }
      },
      onFileFinish: (err, _res, fileData) => {
        const key = fileData?.cloudFileKey || '';
        if (err) {
          if (key) failed.add(key);
          console.error(`[${label}] File error ${key}:`, err?.message || err);
        } else if (key) {
          failed.delete(key);
        }
      },
    }),
    timeoutMs,
    label
  );

  return files.filter((f) => failed.has(f.cloudPath));
}

async function uploadAllInChunks(files, label) {
  if (!files.length) return;
  const chunks = buildChunks(files);
  let completedFiles = 0;

  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];
    const tag = `${label} ${i + 1}/${chunks.length}`;
    const parallel = chunk.length === 1 ? 6 : 10;

    let chunkDone = false;
    let lastErr;
    for (let attempt = 1; attempt <= 2 && !chunkDone; attempt++) {
      try {
        const failed = await uploadChunk(chunk, parallel, 1, attempt > 1 ? `${tag}-retry${attempt}` : tag);
        if (failed.length) {
          console.warn(`[${tag}] Retrying ${failed.length} failed files with lower concurrency...`);
          const stillFailed = await uploadChunk(failed, 2, 2, `${tag}-subretry`);
          if (stillFailed.length) {
            throw new Error(`Failed after retry: ${stillFailed.map((f) => f.cloudPath).join(', ')}`);
          }
        }
        chunkDone = true;
      } catch (err) {
        lastErr = err;
        if (chunk.length > 1) {
          console.warn(`[${tag}] Chunk error (${err?.message || err}); splitting into smaller batches...`);
          const mid = Math.ceil(chunk.length / 2);
          for (const sub of [chunk.slice(0, mid), chunk.slice(mid)]) {
            if (!sub.length) continue;
            const subFailed = await uploadChunk(sub, 3, 2, `${tag}-split`);
            if (subFailed.length) {
              throw new Error(`Split chunk failed: ${subFailed.map((f) => f.cloudPath).join(', ')}`);
            }
          }
          chunkDone = true;
        } else {
          console.warn(`[${tag}] Attempt ${attempt} failed for ${chunk[0].cloudPath}: ${err?.message || err}`);
        }
      }
    }
    if (!chunkDone) {
      throw lastErr || new Error(`${tag} failed`);
    }

    completedFiles += chunk.length;
    console.log(`[${label}] Progress ${completedFiles}/${files.length} (batch ${i + 1}/${chunks.length})`);
  }
}

async function ensureStaticWebsiteConfig() {
  try {
    const cfg = await app.hosting.getWebsiteConfig();
    console.log('Current static website config:', JSON.stringify(cfg));
    const idx =
      cfg?.WebsiteConfiguration?.IndexDocument?.Suffix ||
      cfg?.IndexDocument?.Suffix ||
      cfg?.indexDocument;
    const charity = cfg?.WebsiteConfiguration?.ErrorDocument?.Charity404;
    if (idx !== 'index.html' || (charity && charity !== 'Disabled')) {
      await app.hosting.setWebsiteDocument({
        indexDocument: 'index.html',
        errorDocument: 'index.html',
        originalHttpStatus: 'Disabled',
        charity404: 'Disabled',
      });
      console.log('Updated static website config to serve index.html cleanly.');
    }
  } catch (err) {
    console.warn('Skipping automatic website config check/update:', err?.message || err);
  }
}

async function main() {
  console.log(`Checking CloudBase static hosting info for env: ${envId}`);
  const info = await app.hosting.getInfo();
  const site = Array.isArray(info) ? info[0] : info;
  if (site?.CdnDomain) {
    console.log(`==> China Domestic URL: https://${site.CdnDomain}/`);
    console.log(`==> China Domestic APK: https://${site.CdnDomain}/downloads/oracle-anyang.apk`);
  } else {
    console.log('Hosting info:', JSON.stringify(info));
  }

  await ensureStaticWebsiteConfig();

  const remoteSizes = new Map();
  try {
    const remoteList = await app.hosting.listFiles();
    if (Array.isArray(remoteList)) {
      for (const item of remoteList) {
        if (!item?.Key) continue;
        const cleanKey = String(item.Key).replace(/^\/+/, '');
        const sizeNum = Number(item.Size);
        if (!Number.isNaN(sizeNum)) {
          remoteSizes.set(cleanKey, sizeNum);
        }
      }
    }
    console.log(`Found ${remoteSizes.size} existing remote files in CloudBase hosting.`);
  } catch (err) {
    console.warn('Could not list remote files (will upload all):', err?.message || err);
  }

  const rootDir = path.resolve('dist');
  const allFiles = walkDir(rootDir, rootDir);
  const toUpload = [];
  let skipped = 0;

  for (const file of allFiles) {
    const isImmutable = IMMUTABLE_PREFIXES.some((prefix) => file.cloudPath.startsWith(prefix));
    const remoteSize = remoteSizes.get(file.cloudPath);
    if ((isImmutable || file.cloudPath.startsWith('downloads/')) && remoteSize === file.size) {
      skipped++;
      continue;
    }
    toUpload.push(file);
  }

  const webAssetFiles = toUpload.filter(
    (f) => !ENTRY_FILES.has(f.cloudPath) && !f.cloudPath.startsWith('downloads/')
  );
  const entryFiles = toUpload.filter((f) => ENTRY_FILES.has(f.cloudPath));
  const apkFiles = toUpload.filter((f) => f.cloudPath.startsWith('downloads/'));

  console.log(
    `Incremental sync plan: upload ${toUpload.length} files (${webAssetFiles.length} web assets + ${entryFiles.length} entry files + ${apkFiles.length} apk), skip ${skipped} unchanged.`
  );

  // Publish website assets + entry HTML BEFORE the 75MB APK so the site is never blocked by APK bandwidth
  await uploadAllInChunks(webAssetFiles, 'web-assets');
  await uploadAllInChunks(entryFiles, 'entry');
  await uploadAllInChunks(apkFiles, 'apk');

  console.log('CloudBase deployment completed successfully.');
}

main().catch((err) => {
  console.error('CloudBase deployment failed:', err?.message || err);
  process.exit(1);
});
