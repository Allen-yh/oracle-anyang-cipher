import fs from 'node:fs';
import { execSync } from 'node:child_process';

const args = process.argv.slice(2);
const nextVersion = args[0]?.replace(/^v/i, '');
const noteLines = args.slice(1).filter(Boolean);

if (!nextVersion || !/^\d+\.\d+\.\d+$/.test(nextVersion)) {
  console.error('Usage: node scripts/release.mjs <x.y.z> [release note 1] [release note 2]...');
  process.exit(1);
}

const pkgPath = 'd:/安阳APP设计/package.json';
const verPath = 'd:/安阳APP设计/public/version.json';

const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
pkg.version = nextVersion;
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf-8');

const verJson = JSON.parse(fs.readFileSync(verPath, 'utf-8'));
verJson.version = nextVersion;
verJson.releasedAt = new Date().toISOString().slice(0, 10);
if (noteLines.length > 0) {
  verJson.notes = {
    zh: noteLines,
    en: noteLines,
    fr: noteLines,
    de: noteLines,
    es: noteLines,
    ja: noteLines,
    ru: noteLines,
  };
}
fs.writeFileSync(verPath, JSON.stringify(verJson, null, 2) + '\n', 'utf-8');

console.log(`Updated package.json & public/version.json to v${nextVersion}`);

execSync('npm run build && npx cap sync android', { cwd: 'd:/安阳APP设计', stdio: 'inherit' });

console.log(`\nNext step to trigger cloud APK release & notify users:\n  git add .\n  git commit -m "release: v${nextVersion}"\n  git tag v${nextVersion}\n  git push origin main --tags\n`);
