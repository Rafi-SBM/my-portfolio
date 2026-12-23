import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';

const OUT_DIR = path.resolve(process.cwd(), 'out');
const BASE_PREFIX = '/my-portfolio';

const REQUIRED_FILES = [
  'index.html',
  '404.html',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'favicon.svg',
  'favicon.ico',
  'icon-96.png',
  'apple-touch-icon.png',
  'Resume_Rafi.S.B.M.pdf',
  'media/og-cover.png',
  'media/profile-rafi.webp',
  'media/profile-rafi-sm.webp',
  'media/tts-blogs/diagram-01.webp',
  'media/tts-blogs/diagram-04.webp',
  'media/cases/jaithraya-architecture.svg',
  'media/cases/prakul-architecture.svg',
  'media/cases/chimera-architecture.svg',
  'media/cases/know-your-parents-architecture.svg',
  'media/cases/live-poll-architecture.svg',
  'media/cases/contextforge-architecture.svg',
  'media/cases/contextforge-public.png',
  'media/cases/contextforge-live-dark.png',
  'media/cases/aether-architecture.svg',
  'media/cases/loadforge-architecture.svg',
  'media/cases/browser-search-architecture.svg',
  'media/cases/browser-search-capabilities-rps.png',
  'media/cases/four-in-a-row-architecture.svg',
  'media/cases/aurascribe-architecture.svg',
  'media/cases/raseed-architecture.svg',
  'media/cases/dilsedaan-architecture.svg',
  'media/hackathons/google-agentic/01.webp',
  'media/hackathons/anveeshana/01.webp',
  'media/hackathons/design-venture/01.webp',
  'media/hackathons/nasa-space-apps/01.webp',
];

for (const rel of REQUIRED_FILES) {
  const full = path.join(OUT_DIR, rel);
  if (!fs.existsSync(full) || fs.statSync(full).size === 0) {
    console.error(`Missing or empty exported artifact: ${rel}`);
    process.exit(1);
  }
}

const html = fs.readFileSync(path.join(OUT_DIR, 'index.html'), 'utf8');
const assetRefs = new Set();
const attrRegex = /(?:href|src)=["'](\/my-portfolio\/[^"'#?]+)["']/g;
let match;
while ((match = attrRegex.exec(html)) !== null) {
  assetRefs.add(match[1]);
}

let missingAssets = 0;
for (const ref of assetRefs) {
  let rel = ref.slice(BASE_PREFIX.length);
  if (rel === '/' || rel === '') rel = '/index.html';
  else if (rel.endsWith('/')) rel += 'index.html';
  const diskPath = path.join(OUT_DIR, rel.replace(/^\/+/, ''));
  if (!fs.existsSync(diskPath)) {
    console.error(`Broken exported asset reference: ${ref} -> ${diskPath}`);
    missingAssets += 1;
  }
}

if (missingAssets > 0) {
  process.exit(1);
}

console.log(`Verified ${assetRefs.size} static /my-portfolio/ asset references and required export files.`);

const TEST_PORT = 4179;
const srv = spawn('node', ['tests/serve-static.mjs'], {
  env: { ...process.env, PORT: String(TEST_PORT) },
  stdio: ['ignore', 'pipe', 'pipe'],
});

await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('Static server start timeout')), 8000);
  srv.stdout.on('data', (d) => {
    if (d.toString().includes(String(TEST_PORT))) {
      clearTimeout(timer);
      resolve();
    }
  });
  srv.stderr.on('data', (d) => console.error(d.toString()));
});

function httpGet(reqPath) {
  return new Promise((resolve, reject) => {
    http
      .get({ host: '127.0.0.1', port: TEST_PORT, path: reqPath }, (res) => {
        res.resume();
        res.on('end', () => resolve(res.statusCode));
      })
      .on('error', reject);
  });
}

try {
  const okStatus = await httpGet('/my-portfolio/');
  const wrongPrefixStatus = await httpGet('/wrong-prefix/');
  const badEncodingStatus = await httpGet('/my-portfolio/%E0%A4%A');
  const traversalStatus = await httpGet('/my-portfolio/../../etc/passwd');

  if (okStatus !== 200) throw new Error(`Expected 200 on /my-portfolio/, got ${okStatus}`);
  if (wrongPrefixStatus !== 404) throw new Error(`Expected 404 on wrong prefix, got ${wrongPrefixStatus}`);
  if (badEncodingStatus !== 400) throw new Error(`Expected 400 on malformed URI, got ${badEncodingStatus}`);
  if (traversalStatus !== 403 && traversalStatus !== 404) {
    throw new Error(`Expected 403/404 on traversal, got ${traversalStatus}`);
  }

  console.log('Static server security boundary checks passed (200 / 404 / 400 / 403).');
} finally {
  srv.kill('SIGTERM');
}
