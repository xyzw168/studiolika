import {icon} from './icons.js';
import {url} from './paths.js';
export {icon};

const NAV = [
  ['home', 'Beranda', 'index.html', 'home'],
  ['materi', 'Materi', 'pages/materi.html', 'book'],
  ['tryout', 'Latihan', 'pages/tryout.html', 'test'],
  ['tracker', 'Progres', 'pages/tracker.html', 'chart'],
  ['profil', 'Profil', 'pages/profil.html', 'user'],
];

const EXTRA = [['Timer fokus', 'pages/fokus.html', 'clock'], ['Koleksiku', 'pages/koleksi.html', 'redo']];

import {account, flushLater} from './progress.js';
import {firebaseConfig} from './firebase-config.js';
import {searchDialog} from './search.js';
import {swapTheme} from './motion.js';
import {polish} from './polish.js';
import {mountJalur} from './jalur.js';
import './pasang.js';

const dark = () => document.documentElement.dataset.theme === 'dark';

export function mountShell(active) {
  const links = NAV.map(([key, label, href, ic]) =>
    `<a href="${url(href)}"${key === active ? ' aria-current="page"' : ''}>${icon(ic, key === active)}<span>${label}</span></a>`).join('');
  document.querySelector('#nav').innerHTML =
    `<a class="brand" href="${url('index.html')}"><i></i>Studiolika</a><div class="links">${links}</div><div class="extra">${EXTRA.map(([label, href, ic]) =>
      `<a href="${url(href)}">${icon(ic)}<span>${label}</span></a>`).join('')}</div>`;

  mountJalur(document.querySelector('#nav'));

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
  fastPages();
  polish();
  searchDialog(icon);
  const login = document.querySelector('#account');
  const user = account();
  if (login && user) {
    login.textContent = user.name.split(' ')[0];
    login.href = url('pages/profil.html');
    login.setAttribute('aria-label', `Profil ${user.name}`);
  }
  if (firebaseConfig) import('./auth.js').catch(error => console.warn('Akun tidak bisa dimuat:', error));
}

// Bisa dipasang; service worker menyimpan semua berkas supaya pindah menu cepat dan bisa offline.
function fastPages() {
  if (!document.querySelector('link[rel="manifest"]')) {
    document.head.append(Object.assign(document.createElement('link'), {rel: 'manifest', href: url('manifest.webmanifest')}));
  }
  navigator.serviceWorker?.register(url('sw.js')).catch(() => {});
}
