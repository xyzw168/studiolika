// Dibuat oleh tools/build_sw.mjs. Jangan diubah manual.
// Semua berkas disimpan sekali, jadi pindah menu tidak menunggu jaringan.
const CACHE = 'studiolika-a35c997771';
const FILES = ["assets/css/app.css","assets/fonts/inter.woff2","assets/img/favicon.svg","assets/img/icon-192.png","assets/img/icon-512.png","assets/img/maskot.webp","assets/js/auth.js","assets/js/belajar.js","assets/js/cards-data.js","assets/js/chapter.js","assets/js/content/k10.js","assets/js/content/k11.js","assets/js/content/k12.js","assets/js/content/kuliah.js","assets/js/content/otomasi1.js","assets/js/content/otomasi2.js","assets/js/content/skd.js","assets/js/content/snbt.js","assets/js/content/snbt2.js","assets/js/dalam.js","assets/js/exam.js","assets/js/firebase-config.js","assets/js/flashcards.js","assets/js/focus.js","assets/js/harian.js","assets/js/hasil.js","assets/js/home.js","assets/js/hub.js","assets/js/icons.js","assets/js/insights.js","assets/js/jalur.js","assets/js/koleksi.js","assets/js/lessons.js","assets/js/library.js","assets/js/login.js","assets/js/make-lesson.js","assets/js/materi.js","assets/js/motion.js","assets/js/paket01-lbe.js","assets/js/paket01-lip.js","assets/js/paket01-pbm.js","assets/js/paket01-pk.js","assets/js/paket01-pm.js","assets/js/paket01-ppu.js","assets/js/paket01-pu.js","assets/js/pasang.js","assets/js/paths.js","assets/js/polish.js","assets/js/prefs.js","assets/js/prodi.js","assets/js/profil.js","assets/js/progress.js","assets/js/ptn.js","assets/js/quiz-data.js","assets/js/quiz-score.js","assets/js/quiz.js","assets/js/search.js","assets/js/shell.js","assets/js/skd-score.js","assets/js/skd-soal.js","assets/js/store.js","assets/js/tka-data.js","assets/js/tka.js","assets/js/tools.js","assets/js/tracker.js","assets/js/tryout-hub.js","assets/js/tryout-skd.js","assets/js/tryout-snbt.js","assets/js/ui.js","assets/js/utbk-bank.js","assets/js/utbk-data.js","assets/js/videos.js","assets/js/visuals.js","index.html","manifest.webmanifest","pages/bab1.html","pages/bab2.html","pages/belajar.html","pages/fokus.html","pages/kartu.html","pages/koleksi.html","pages/kuis.html","pages/login.html","pages/materi.html","pages/profil.html","pages/tka.html","pages/tracker.html","pages/tryout-skd.html","pages/tryout-snbt.html","pages/tryout.html"];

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
