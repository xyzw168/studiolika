// Satu daftar untuk semua materi: dua bab lama (punya halaman sendiri) dan modul di js/content/.
import {QUIZZES} from './quiz-data.js';
import {CARDS} from './cards-data.js';
import {url} from './paths.js';
import k10 from './content/k10.js';
import k11 from './content/k11.js';
import k12 from './content/k12.js';
import otomasi1 from './content/otomasi1.js';
import otomasi2 from './content/otomasi2.js';
import kuliah from './content/kuliah.js';
import snbt from './content/snbt.js';
import snbt2 from './content/snbt2.js';
import skd from './content/skd.js';
import dalam from './dalam.js';

export const RUMPUN = {
  'Wajib umum': ['Pancasila', 'Kewarganegaraan', 'Menulis Akademik'],
  'Teknik dan komputer': ['Kalkulus', 'Algoritma', 'Matematika Diskret', 'Fisika Dasar'],
  'Sains dan kesehatan': ['Biologi Dasar', 'Statistika'],
  'Ekonomi dan bisnis': ['Pengantar Ekonomi', 'Akuntansi Dasar'],
  'Sosial dan hukum': ['Pengantar Hukum', 'Pengantar Sosiologi'],
};

export const PATHS = {
  '10': {name: 'Kelas 10', note: 'Fondasi SMA'},
  '11': {name: 'Kelas 11', note: 'Pendalaman'},
  '12': {name: 'Kelas 12', note: 'Menuju kelulusan'},
  snbt: {name: 'SNBT', note: 'Latihan UTBK 2027'},
  skd: {name: 'SKD Kedinasan', note: 'Seleksi sekolah kedinasan'},
  tro: {name: 'TRO', note: 'Teknologi Rekayasa Otomasi'},
  kuliah: {name: 'Kuliah umum', note: 'Matkul dasar lintas prodi'},
  tka: {name: 'TKA', note: 'Tes Kemampuan Akademik'},
  um: {name: 'Ujian Mandiri', note: 'Bekal dari materi SNBT dan kelas 12'},
};

// Jalur gabungan tidak punya materi sendiri, hanya mengumpulkan dari jalur lain.
const TKA_MAPEL = ['Bahasa Indonesia', 'Matematika', 'Bahasa Inggris', 'Fisika', 'Kimia', 'Biologi'];
export const COMBINED = {
  tka: l => ['10', '11', '12'].includes(l.path) && TKA_MAPEL.includes(l.subject),
  um: l => ['snbt', '12'].includes(l.path),
};

const old = (n, title) => {
  const id = `mtk10-bab${n}`;
  return {id, path: '10', subject: 'Matematika', title, minutes: 20,
    href: url(`pages/bab${n}.html`), quiz: QUIZZES[id], cards: CARDS[id]};
};

export const LESSONS = [old(1, 'Eksponen dan Logaritma'), old(2, 'Barisan dan Deret'),
  ...k10, ...k11, ...k12, ...snbt, ...snbt2, ...skd, ...kuliah, ...otomasi2, ...otomasi1]
  .map(l => ({href: url(`pages/belajar.html?id=${l.id}`), ...l}))
  // Materi SNBT memakai bagian dan soal versi lengkap dari dalam.js.
  .map(l => dalam[l.id] ? {...l, minutes: l.minutes + 25, sections: dalam[l.id].sections, quiz: dalam[l.id].quiz} : l);

export const byId = id => LESSONS.find(l => l.id === id);
export const inPath = path => LESSONS.filter(COMBINED[path] ?? (l => l.path === path));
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
