import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(__dirname, '../public');
const androidDestDir = path.resolve(__dirname, '../android/app/src/main/assets/www');
const ghPagesDocsDir = path.resolve(__dirname, '../docs');

for (const destDir of [androidDestDir, ghPagesDocsDir]) {
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir)) {
    const srcPath = path.join(srcDir, entry);
    const destPath = path.join(destDir, entry);
    if (fs.statSync(srcPath).isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

fs.writeFileSync(path.join(ghPagesDocsDir, '.nojekyll'), '');
console.log(`Synced web UI assets to ${androidDestDir} and ${ghPagesDocsDir}`);
