import test from 'node:test';
import assert from 'node:assert/strict';
import soal from '../assets/js/skd-soal.js';
import {BAGIAN, nilai, lolos} from '../assets/js/skd-score.js';

test('soal SKD: 30 TWK, 35 TIU, 45 TKP, pilihan unik', () => {
  assert.deepEqual(BAGIAN.map(b => soal.filter(q => q.t === b.id).length), [30, 35, 45]);
  for (const q of soal) {
    assert.equal(new Set(q.o).size, 5, q.id);
    if (q.w) { assert.deepEqual([...q.w].sort(), [1, 2, 3, 4, 5]); assert.equal(q.w[q.k], 5, q.id); }
  }
});

test('nilai SKD: semua terbaik 550, kosong 0', () => {
  const full = nilai(soal, soal.map(q => q.k));
  assert.deepEqual(BAGIAN.map(b => full[b.id].got), [150, 175, 225]);
  assert.equal(lolos(full), true);
  assert.equal(lolos(nilai(soal, [])), false);
});
