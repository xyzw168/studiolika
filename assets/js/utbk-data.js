// Struktur UTBK-SNBT: urutan subtes, jumlah soal, dan waktunya (detik).
import extra from './utbk-bank.js';
import snbt from './content/snbt.js';

const from = (...ids) => ids.flatMap(id => snbt.find(l => l.id === `snbt-${id}`).quiz.map(q => ({...q, from: `snbt-${id}`})));

export const SUBTESTS = [
  {id: 'pu', name: 'Penalaran Umum', group: 'Tes Potensi Skolastik', seconds: 30 * 60, count: 30, lessons: ['induktif', 'deduktif', 'kuantitatif']},
  {id: 'ppu', name: 'Pengetahuan dan Pemahaman Umum', group: 'Tes Potensi Skolastik', seconds: 15 * 60, count: 20, lessons: ['ppu']},
  {id: 'pbm', name: 'Pemahaman Bacaan dan Menulis', group: 'Tes Potensi Skolastik', seconds: 25 * 60, count: 20, lessons: ['pbm']},
  {id: 'pk', name: 'Pengetahuan Kuantitatif', group: 'Tes Potensi Skolastik', seconds: 20 * 60, count: 20, lessons: ['pk']},
  {id: 'lip', name: 'Literasi Ilmu Pengetahuan', group: 'Tes Literasi', seconds: 42.5 * 60, count: 30, lessons: ['ilmu']},
  {id: 'lbe', name: 'Literasi Bahasa Inggris', group: 'Tes Literasi', seconds: 20 * 60, count: 20, lessons: ['inggris']},
  {id: 'pm', name: 'Penalaran Matematika', group: 'Tes Literasi', seconds: 42.5 * 60, count: 20, lessons: ['pm']},
];

export const bank = id => [...from(...SUBTESTS.find(s => s.id === id).lessons), ...extra[id]];
