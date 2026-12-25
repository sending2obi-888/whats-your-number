import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const APP_NAME = "What's Your Number";
const APP_SLUG = 'whats-your-number';
const APP_VERSION = '1.7.6';
const APK_MIME = 'application/vnd.android.package-archive';

function runGdrive(args) {
  const isRead = args[0] === 'readonly';
  const finalArgs = isRead ? [...args, '--json'] : args;
  const out = execFileSync('gdrive', finalArgs, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe']
  }).trim();

  if (out.startsWith('{') || out.startsWith('[')) {
    return JSON.parse(out);
  }
  const idMatch =
    out.match(/\(ID:\s*([A-Za-z0-9_-]+)\)/i) ||
    out.match(/\bID:\s*([A-Za-z0-9_-]+)/i) ||
    out.match(/\/d\/([A-Za-z0-9_-]+)/);
  return {
    id: idMatch ? idMatch[1] : out,
    raw: out
  };
}

function findLatestBuiltApk() {
  const candidates = [
    path.join(ROOT_DIR, 'android/app/build/outputs/apk/release/app-release.apk'),
    path.join(ROOT_DIR, 'android/app/build/outputs/apk/debug/app-debug.apk')
  ].filter((p) => fs.existsSync(p));

  if (candidates.length === 0) {
    throw new Error('No built APK found in android/app/build/outputs/apk/');
  }
  candidates.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
  return candidates[0];
}

function sleepSync(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function runGdriveWithRetry(args, retries = 3) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return runGdrive(args);
    } catch (err) {
      const msg = String(err?.stderr || err?.message || '');
      if (attempt < retries && /RATE_LIMIT_EXCEEDED|rateLimitExceeded|Quota exceeded/i.test(msg)) {
        sleepSync(16000 * (attempt + 1));
        continue;
      }
      throw err;
    }
  }
}

function ensureFolder(name, parentId = null) {
  const searchArgs = ['readonly', 'search', '--name-exact', name, '--type', 'folder'];
  if (parentId) searchArgs.push('--parent-id', parentId);
  const existing = runGdriveWithRetry(searchArgs);
  if (Array.isArray(existing) && existing.length > 0) {
    return existing[0].id;
  }
  const mkdirArgs = ['mutate', 'mkdir', name];
  if (parentId) mkdirArgs.push('--parent', parentId);
  const created = runGdriveWithRetry(mkdirArgs);
  return created.id;
}

function formatTimestamp(d = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}_${pad(d.getHours())}-${pad(d.getMinutes())}`;
}

function main() {
  const sourceApk = findLatestBuiltApk();
  const distDir = path.join(ROOT_DIR, 'dist');
  fs.mkdirSync(distDir, { recursive: true });

  const canonicalLocal = path.join(distDir, `${APP_SLUG}.apk`);
  const stamp = formatTimestamp();
  const versionedName = `${APP_SLUG}-v${APP_VERSION}-${stamp}.apk`;
  const versionedLocal = path.join(distDir, versionedName);

  fs.copyFileSync(sourceApk, canonicalLocal);
  fs.copyFileSync(sourceApk, versionedLocal);

  let cached = null;
  const cachePath = path.join(distDir, 'drive-upload.json');
  if (fs.existsSync(cachePath)) {
    try {
      cached = JSON.parse(fs.readFileSync(cachePath, 'utf8'));
    } catch {}
  }

  const appFolderId = (cached && cached.appFolderId) || ensureFolder(APP_NAME);
  const releasesFolderId = (cached && cached.releasesFolderId) || ensureFolder('APK Releases', appFolderId);

  let canonicalResult;
  if (cached && cached.canonicalId) {
    canonicalResult = runGdriveWithRetry([
      'mutate',
      'update',
      cached.canonicalId,
      canonicalLocal,
      '--mime-type',
      APK_MIME
    ]);
  } else {
    const existingCanonical = runGdriveWithRetry([
      'readonly',
      'search',
      '--name-exact',
      `${APP_SLUG}.apk`,
      '--parent-id',
      appFolderId
    ]);

    if (Array.isArray(existingCanonical) && existingCanonical.length > 0) {
      canonicalResult = runGdriveWithRetry([
        'mutate',
        'update',
        existingCanonical[0].id,
        canonicalLocal,
        '--mime-type',
        APK_MIME
      ]);
    } else {
      canonicalResult = runGdriveWithRetry([
        'mutate',
        'upload',
        canonicalLocal,
        '--parent',
        appFolderId,
        '--mime-type',
        APK_MIME
      ]);
    }
  }

  const releaseResult = runGdriveWithRetry([
    'mutate',
    'upload',
    versionedLocal,
    '--parent',
    releasesFolderId,
    '--mime-type',
    APK_MIME
  ]);

  const summary = {
    appFolderId,
    releasesFolderId,
    canonicalId: canonicalResult.id,
    canonicalUrl: `https://drive.google.com/file/d/${canonicalResult.id}/view`,
    releaseId: releaseResult.id,
    releaseName: versionedName,
    releaseUrl: `https://drive.google.com/file/d/${releaseResult.id}/view`
  };

  fs.writeFileSync(path.join(distDir, 'drive-upload.json'), JSON.stringify(summary, null, 2));
  console.log(JSON.stringify(summary, null, 2));
}

main();
