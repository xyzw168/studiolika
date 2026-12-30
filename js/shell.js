const ICONS = {
  clock: 'M12 8v5l3 2M12 4a9 9 0 100 18 9 9 0 000-18zM9 2h6',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14zm5 12l5 5',
  cards: 'M8 7h12v13H8zM4 17V4h12',
  redo: 'M4 12a8 8 0 108-8 8 8 0 00-6 3M5 3v5h5',
  saved: 'M6 3h12v18l-6-4-6 4z',
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  book: 'M4 5a2 2 0 012-2h14v16H6a2 2 0 00-2 2zm0 16V5',
  test: 'M9 4h6v3H9zM7 5H5v16h14V5h-2M8 13l3 3 5-6',
  chart: 'M4 20V10m6 10V4m6 16v-7m4 7H2',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',
  moon: 'M20 15A8.500 8.500 0 019 4a8.500 8.500 0 1011 11z',
  sun: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.500 1.500m11 11L19 19M19 5l-1.500 1.500m-11 11L5 19',
};
export const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;

const NAV = [
  ['home', 'Beranda', 'index.html', 'home'],
  ['materi', 'Materi', 'materi.html', 'book'],
  ['tryout', 'Latihan', 'pages/tryout.html', 'test'],
  ['koleksi', 'Koleksi', 'koleksi.html', 'saved'],
  ['fokus', 'Fokus', 'pages/fokus.html', 'clock'],
  ['tracker', 'Progres', 'pages/tracker.html', 'chart'],
];

import {account, flushLater} from './progress.js';
import {firebaseConfig} from './firebase-config.js';
import {searchDialog} from './search.js';
import {swapTheme} from './motion.js';
import {polish} from './polish.js';

const dark = () => document.documentElement.dataset.theme === 'dark';

export function mountShell(active, base = '') {
  const links = NAV.map(([key, label, href, ic]) =>
    `<a href="${base}${href}"${key === active ? ' aria-current="page"' : ''}>${icon(ic)}<span>${label}</span></a>`).join('');
  document.querySelector('#nav').innerHTML =
    `<a class="brand" href="${base}index.html"><i></i>Studiolika</a><div class="links">${links}</div>`;

  const button = document.querySelector('#theme');
  const paint = () => {
    button.innerHTML = icon(dark() ? 'sun' : 'moon');
    button.setAttribute('aria-label', dark() ? 'Pakai mode terang' : 'Pakai mode gelap');
  };
  button.addEventListener('click', () => {
    swapTheme(button, () => {
      document.documentElement.dataset.theme = dark() ? 'light' : 'dark';
      try { localStorage.setItem('sl_theme', document.documentElement.dataset.theme); } catch {}
      paint();
    });
  });
  paint();

  flushLater();
  fastPages(base);
  polish(base);
  searchDialog(base, icon);
  const login = document.querySelector('#account');
  const user = account();
  if (login && user) {
    login.textContent = user.name.split(' ')[0];
    login.setAttribute('aria-label', `Profil ${user.name}`);
  }
  if (firebaseConfig) import('./auth.js').catch(error => console.warn('Akun tidak bisa dimuat:', error));
}

// Halaman berikutnya diambil lebih dulu saat tautan disentuh, plus bisa dipasang dan dibuka offline.
function fastPages(base) {
  if (!document.querySelector('link[rel="manifest"]')) {
    document.head.append(Object.assign(document.createElement('link'), {rel: 'manifest', href: `${base}manifest.webmanifest`}));
  }
  if (HTMLScriptElement.supports?.('speculationrules')) {
    document.head.append(Object.assign(document.createElement('script'), {type: 'speculationrules',
      textContent: JSON.stringify({prefetch: [{where: {href_matches: '/*'}, eagerness: 'moderate'}]})}));
  }
  navigator.serviceWorker?.register(`${base}sw.js`).catch(() => {});
}
