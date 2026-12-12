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

const IMMUTABLE_PREFIXES = ['rubbings/', 'evolution/', 'fonts/', 'videos/', 'audio/', 'assets/'];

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

  let remoteSizes = new Map();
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
    if (isImmutable && remoteSize === file.size) {
      skipped++;
      continue;
    }
    toUpload.push({ localPath: file.localPath, cloudPath: file.cloudPath });
  }

  // Upload non-entry assets first, then entry HTML/manifest files last
  const entrySet = new Set(['index.html', '404.html', 'version.json', 'sw.js', 'manifest.json']);
  const assetFiles = toUpload.filter((f) => !entrySet.has(f.cloudPath));
  const entryFiles = toUpload.filter((f) => entrySet.has(f.cloudPath));

  console.log(`Incremental sync plan: upload ${toUpload.length} files (${assetFiles.length} assets/apk + ${entryFiles.length} entry files), skip ${skipped} unchanged.`);

  const uploadBatch = async (batch, label) => {
    if (!batch.length) return;
    let done = 0;
    await app.hosting.uploadFiles({
      files: batch,
      parallel: 6,
      retryCount: 4,
      retryInterval: 1000,
      onFileFinish: (err, _res, fileData) => {
        done++;
        if (err) {
          console.error(`[${label}] Failed ${fileData?.cloudFileKey || ''}:`, err?.message || err);
        } else if (done % 50 === 0 || done === batch.length) {
          console.log(`[${label}] Uploaded ${done}/${batch.length}`);
        }
      },
    });
  };

  await uploadBatch(assetFiles, 'assets');
  await uploadBatch(entryFiles, 'entry');

  console.log('CloudBase deployment completed successfully.');
}

main().catch((err) => {
  console.error('CloudBase deployment failed:', err?.message || err);
  process.exit(1);
});
