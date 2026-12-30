// Buat sw.js dari daftar berkas. Jalankan setiap habis mengubah web: node tools/build_sw.mjs
import {createHash} from 'node:crypto';
import {readdirSync, readFileSync, writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const root = new URL('../', import.meta.url);
const walk = dir => readdirSync(new URL(dir, root), {withFileTypes: true})
  .flatMap(e => e.isDirectory() ? walk(`${dir}${e.name}/`) : [dir + e.name]);

export function build() {
  const files = ['index.html', 'manifest.webmanifest', ...walk('pages/'), ...walk('assets/')]
    .filter(f => !f.endsWith('.txt')).sort();
  const hash = createHash('sha256');
  // Akhir baris disamakan supaya hasilnya sama di Windows.
  for (const f of files) {
    const data = readFileSync(new URL(f, root));
    hash.update(f).update(/\.(html|js|css|svg|webmanifest)$/.test(f) ? data.toString('utf8').replace(/\r\n/g, '\n') : data);
  }
  return `// Dibuat oleh tools/build_sw.mjs. Jangan diubah manual.
// Semua berkas disimpan sekali, jadi pindah menu tidak menunggu jaringan.
const CACHE = 'studiolika-${hash.digest('hex').slice(0, 10)}';
const FILES = ${JSON.stringify(files)};

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE)
  .then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))
  .then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith('studiolika-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const mine = url.origin === location.origin || url.hostname === 'cdn.jsdelivr.net';
  if (e.request.method !== 'GET' || !mine) return;
  const page = e.request.mode === 'navigate';
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: page})
      ?? (page && url.pathname.endsWith('/') ? await c.match(new URL('index.html', url)) : undefined);
    if (hit) return hit;
    const response = await fetch(e.request);
    if (response.ok || response.type === 'opaque') e.waitUntil(c.put(e.request, response.clone()));
    return response;
  }));
});
`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync(new URL('sw.js', root), build());
