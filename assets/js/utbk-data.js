// Struktur UTBK-SNBT: urutan subtes, jumlah soal, dan waktunya (detik).
import extra from './utbk-bank.js';
import snbt from './content/snbt.js';
import pu from './paket01-pu.js';
import ppu from './paket01-ppu.js';
import pbm from './paket01-pbm.js';
import pk from './paket01-pk.js';
import lip from './paket01-lip.js';
import lbe from './paket01-lbe.js';
import pm from './paket01-pm.js';

const own = {pu, ppu, pbm, pk, lip, lbe, pm};

const from = (...ids) => ids.flatMap(id => snbt.find(l => l.id === `snbt-${id}`).quiz.map(q => ({...q, from: `snbt-${id}`})));

export const SUBTESTS = [
  {id: 'pu', code: 'PU', name: 'Penalaran Umum', group: 'Tes Potensi Skolastik', seconds: 30 * 60, count: 30, lessons: ['induktif', 'deduktif', 'kuantitatif']},
  {id: 'ppu', code: 'PPU', name: 'Pengetahuan dan Pemahaman Umum', group: 'Tes Potensi Skolastik', seconds: 15 * 60, count: 20, lessons: ['ppu']},
  {id: 'pbm', code: 'PBM', name: 'Pemahaman Bacaan dan Menulis', group: 'Tes Potensi Skolastik', seconds: 25 * 60, count: 20, lessons: ['pbm']},
  {id: 'pk', code: 'PK', name: 'Pengetahuan Kuantitatif', group: 'Tes Potensi Skolastik', seconds: 20 * 60, count: 20, lessons: ['pk']},
  {id: 'lip', code: 'LIP', name: 'Literasi Ilmu Pengetahuan', group: 'Tes Literasi', seconds: 42.5 * 60, count: 30, lessons: ['ilmu']},
  {id: 'lbe', code: 'LBE', name: 'Literasi Bahasa Inggris', group: 'Tes Literasi', seconds: 20 * 60, count: 20, lessons: ['inggris']},
  {id: 'pm', code: 'PM', name: 'Penalaran Matematika', group: 'Tes Literasi', seconds: 42.5 * 60, count: 20, lessons: ['pm']},
];

// Skor Literasi Ilmu Pengetahuan dirinci per kelompok; soal paket sudah punya tanda g.
const group = q => q.g ? q : ({...q, g: /gula|biji|gambut|terumbu karang/i.test(q.s ?? q.q) ? 'saintek' : 'soshum'});
// Bank lama (kuis materi + soal tambahan), masih dipakai TKA.
export const oldBank = id => {
  const list = [...from(...SUBTESTS.find(s => s.id === id).lessons), ...extra[id]];
  return id === 'lip' ? list.map(group) : list;
};
// Soal Try Out #1: paket 01. from dipakai Koleksiku untuk mencari soal yang salah.
export const bank = id => own[id].map(q => ({...q, from: `p01:${id}`}));

// Tambah try out baru di sini, dengan bank soalnya sendiri.
export const TRYOUTS = [{id: 'snbt-tryout', name: 'Try Out #1'}];

// Perkiraan skor 200 sampai 1000 dari jumlah benar. UTBK asli memakai IRT, jadi angkanya bisa berbeda.
export const score = (right, total) => Math.round(200 + 800 * right / total);
