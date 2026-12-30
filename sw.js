// Kode: jaringan dulu supaya pembaruan langsung terlihat, simpanan dipakai saat offline.
const CACHE = 'studiolika-3';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const mine = url.origin === location.origin || url.hostname === 'cdn.jsdelivr.net';
  if (e.request.method !== 'GET' || !mine) return;
  const fresh = () => fetch(e.request).then(response => {
    if (response.ok || response.type === 'opaque') {
      const copy = response.clone();
      e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy)));
    }
    return response;
  });
  // Huruf dan gambar jarang berubah: pakai simpanan dulu supaya cepat.
  const still = /\/assets\/(fonts|img)\//.test(url.pathname);
  e.respondWith(still ? caches.match(e.request).then(hit => hit ?? fresh())
    : fresh().catch(() => caches.match(e.request).then(hit => hit ?? Response.error())));
});
