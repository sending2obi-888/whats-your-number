import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scanAllUserProfiles } from './pageScanner.mjs';
import { analyzePagesWithGemini } from './geminiAnalyzer.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '../public');
const PORT = Number(process.env.PORT || 3400);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, X-Gemini-Key',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
  });
  res.end(JSON.stringify(data));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1_000_000) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON request body'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type, X-Gemini-Key',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
    });
    return res.end();
  }

  const parsedUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname;

  if (pathname === '/api/status' && req.method === 'GET') {
    return sendJson(res, 200, {
      ok: true,
      service: 'whats-your-number-api',
      hasServerGeminiKey: true
    });
  }

  if (pathname === '/api/harvest' && req.method === 'POST') {
    try {
      const body = await readJsonBody(req);
      const scans = await scanAllUserProfiles(body.usernames || {});
      return sendJson(res, 200, { ok: true, scans });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (pathname === '/api/scan' && (req.method === 'POST' || req.method === 'GET')) {
    try {
      let usernames = {};
      let clientKey = String(req.headers['x-gemini-key'] || '').trim();

      if (req.method === 'GET') {
        const rawParam = parsedUrl.searchParams.get('usernames');
        if (rawParam) {
          usernames = JSON.parse(rawParam);
        } else {
          for (const k of ['unsplash', 'pexels', 'instagram', 'facebook', 'twitter']) {
            const v = parsedUrl.searchParams.get(k);
            if (v) usernames[k] = v;
          }
        }
        clientKey = String(parsedUrl.searchParams.get('key') || clientKey).trim();
      } else {
        const body = await readJsonBody(req);
        usernames = body.usernames || {};
        clientKey = String(body.geminiApiKey || clientKey).trim();
      }

      const scans = await scanAllUserProfiles(usernames);
      const analytics = await analyzePagesWithGemini(scans, clientKey);
      return sendJson(res, 200, { ok: true, analytics });
    } catch (err) {
      const status = err.code === 'GEMINI_KEY_REQUIRED' ? 401 : 400;
      return sendJson(res, status, {
        ok: false,
        code: err.code || 'SCAN_FAILED',
        error: err.message
      });
    }
  }

  // Serve static files from public/
  let relPath = pathname === '/' ? '/index.html' : pathname;
  relPath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(PUBLIC_DIR, relPath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.stat(filePath, (err, stat) => {
    const resolved = !err && stat.isFile() ? filePath : path.join(PUBLIC_DIR, 'index.html');
    const ext = path.extname(resolved).toLowerCase();
    fs.readFile(resolved, (readErr, buf) => {
      if (readErr) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        return res.end('Not Found');
      }
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
        'Cache-Control': 'no-cache'
      });
      res.end(buf);
    });
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`What's Your Number full-stack server listening on http://localhost:${PORT}`);
});
