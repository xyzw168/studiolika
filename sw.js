// Jaringan dulu, simpanan hanya kalau offline, supaya pembaruan langsung terlihat.
const CACHE = 'studiolika-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const mine = url.origin === location.origin || url.hostname === 'cdn.jsdelivr.net';
  if (e.request.method !== 'GET' || !mine) return;
  e.respondWith(fetch(e.request).then(response => {
    if (response.ok || response.type === 'opaque') {
      const copy = response.clone();
      e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy)));
    }
    return response;
  }).catch(() => caches.match(e.request).then(hit => hit ?? Response.error())));
});
