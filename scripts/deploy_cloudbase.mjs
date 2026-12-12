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

async function main() {
  console.log(`Checking CloudBase static hosting info for env: ${envId}`);
  try {
    const info = await app.hosting.getInfo();
    console.log('CloudBase Hosting Info:', JSON.stringify(info, null, 2));
  } catch (err) {
    console.warn('Could not read hosting.getInfo():', err?.message || err);
  }

  const localPath = path.resolve('dist');
  console.log(`Uploading static bundle from ${localPath}...`);
  let lastLoggedPct = -1;

  const result = await app.hosting.uploadFiles({
    localPath,
    cloudPath: '',
    verify: false,
    onProgress: (data) => {
      const pct = typeof data?.percent === 'number' ? Math.round(data.percent * 100) : null;
      if (pct !== null && pct >= lastLoggedPct + 15) {
        lastLoggedPct = pct;
        console.log(`CloudBase upload progress: ${pct}%`);
      }
    },
  });

  console.log('CloudBase deployment succeeded:', JSON.stringify(result || { ok: true }));
}

main().catch((err) => {
  console.error('CloudBase deployment failed:', err?.message || err);
  process.exit(1);
});
