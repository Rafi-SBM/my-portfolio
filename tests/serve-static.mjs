import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const OUT_DIR = path.resolve(process.env.STATIC_OUT_DIR || path.join(process.cwd(), 'out'));
const OUT_DIR_PREFIX = OUT_DIR.endsWith(path.sep) ? OUT_DIR : `${OUT_DIR}${path.sep}`;
const PORT = Number(process.env.PORT || 4173);
const PREFIX = '/my-portfolio';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
};

const COMPRESSIBLE = new Set(['.html', '.js', '.css', '.svg', '.xml', '.txt', '.json']);

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  const rawUrl = (req.url || '/').split('?')[0];
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(rawUrl);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request: malformed URL encoding');
    return;
  }

  // Exact prefix validation: must be /my-portfolio or /my-portfolio/...
  if (decodedPath !== PREFIX && !decodedPath.startsWith(`${PREFIX}/`)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found (expected /my-portfolio/ base path)');
    return;
  }

  let rel = decodedPath.slice(PREFIX.length) || '/';
  if (rel === '/') rel = '/index.html';
  else if (rel.endsWith('/')) rel += 'index.html';

  if (rel.includes('\0') || rel.split(/[\\/]/).includes('..')) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  // Normalize and enforce path boundary inside OUT_DIR
  const safeRel = path.posix.normalize(rel).replace(/^\/+/, '');
  if (safeRel.startsWith('..') || safeRel.includes('\0')) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  const resolvedPath = path.resolve(OUT_DIR, safeRel);
  if (resolvedPath !== OUT_DIR && !resolvedPath.startsWith(OUT_DIR_PREFIX)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  let targetPath = resolvedPath;
  if (fs.existsSync(targetPath) && fs.statSync(targetPath).isDirectory()) {
    targetPath = path.join(targetPath, 'index.html');
  }

  if (!targetPath.startsWith(OUT_DIR_PREFIX) || !fs.existsSync(targetPath) || !fs.statSync(targetPath).isFile()) {
    const fallback = path.join(OUT_DIR, '404.html');
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    res.end(fs.existsSync(fallback) ? fs.readFileSync(fallback) : '404 Not Found');
    return;
  }

  const ext = path.extname(targetPath).toLowerCase();
  const isImmutable = decodedPath.includes('/_next/static/') || ext === '.webp' || ext === '.woff2';
  const headers = {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': isImmutable ? 'public, max-age=31536000, immutable' : 'public, max-age=600',
    'X-Content-Type-Options': 'nosniff',
  };

  if (req.method === 'HEAD') {
    res.writeHead(200, headers);
    res.end();
    return;
  }

  const acceptEncoding = req.headers['accept-encoding'] || '';
  if (COMPRESSIBLE.has(ext) && acceptEncoding.includes('gzip')) {
    headers['Content-Encoding'] = 'gzip';
    headers['Vary'] = 'Accept-Encoding';
    res.writeHead(200, headers);
    fs.createReadStream(targetPath).pipe(zlib.createGzip()).pipe(res);
  } else {
    res.writeHead(200, headers);
    fs.createReadStream(targetPath).pipe(res);
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Static server listening on http://127.0.0.1:${PORT}${PREFIX}/`);
});
