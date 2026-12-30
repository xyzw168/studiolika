// Satu daftar untuk semua materi: dua bab lama (punya halaman sendiri) dan modul di js/content/.
import {QUIZZES} from './quiz-data.js';
import {CARDS} from './cards-data.js';
import {url} from './paths.js';
import k10 from './content/k10.js';
import k11 from './content/k11.js';
import k12 from './content/k12.js';
import kuliah from './content/kuliah.js';
import snbt from './content/snbt.js';
import skd from './content/skd.js';

export const PATHS = {
  '10': {name: 'Kelas 10', note: 'Fondasi SMA'},
  '11': {name: 'Kelas 11', note: 'Pendalaman'},
  '12': {name: 'Kelas 12', note: 'Menuju kelulusan'},
  snbt: {name: 'SNBT', note: 'Latihan UTBK 2027'},
  skd: {name: 'SKD', note: 'Latihan CPNS'},
  kuliah: {name: 'Kuliah', note: 'Tahun pertama'},
};

const old = (n, title) => {
  const id = `mtk10-bab${n}`;
  return {id, path: '10', subject: 'Matematika', title, minutes: 20,
    href: url(`pages/bab${n}.html`), quiz: QUIZZES[id], cards: CARDS[id]};
};

export const LESSONS = [old(1, 'Eksponen dan Logaritma'), old(2, 'Barisan dan Deret'),
  ...k10, ...k11, ...k12, ...snbt, ...skd, ...kuliah]
  .map(l => ({href: url(`pages/belajar.html?id=${l.id}`), ...l}));

export const byId = id => LESSONS.find(l => l.id === id);
export const inPath = path => LESSONS.filter(l => l.path === path);
export const subjects = path => [...new Set(inPath(path).map(l => l.subject))];
export const quizHref = l => url(`pages/kuis.html?id=${l.id}`);
export const cardsHref = l => url(`pages/kartu.html?id=${l.id}`);

// Jalur yang dipilih sendiri menang; kalau belum ada, tebak dari kelas akun.
export function pathFor(chosen, kelas) {
  if (Object.hasOwn(PATHS, chosen)) return chosen;
  if (Object.hasOwn(PATHS, kelas)) return kelas;
  return {'Gap year': 'snbt', Kuliah: 'kuliah'}[kelas] ?? null;
}

// Materi terakhir dibuka kalau masih di jalur ini dan belum tuntas, lalu yang pertama belum tuntas.
export function pickNext(path, last, percent) {
  const list = inPath(path);
  const open = l => l && percent(l) < 100;
  const recent = list.find(l => l.id === last);
  return open(recent) ? recent : list.find(open) ?? list[0];
}

// Try out: ambil beberapa soal tiap subtes SNBT, diacak.
export function pickTryout(counts, random = Math.random) {
  return inPath('snbt').flatMap(l => {
    const pool = [...l.quiz];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, counts[l.id] ?? 0).map(q => ({...q, group: l.subject, from: l.id}));
  });
}

// Proporsi seperlima dari struktur UTBK-SNBT 2027.
export const TRYOUTS = {
  mini: {name: 'Mini', minutes: 39, counts: {'snbt-induktif': 2, 'snbt-deduktif': 2, 'snbt-kuantitatif': 2,
    'snbt-ppu': 4, 'snbt-pbm': 4, 'snbt-pk': 4, 'snbt-ilmu': 6, 'snbt-inggris': 4, 'snbt-pm': 4}},
  penuh: {name: 'Semua soal', minutes: 88, counts: Object.fromEntries(
    ['induktif', 'deduktif', 'kuantitatif', 'ppu', 'pbm', 'pk', 'ilmu', 'inggris', 'pm'].map(k => [`snbt-${k}`, 8]))},
};
