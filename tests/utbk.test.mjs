import {test} from 'node:test';
import assert from 'node:assert/strict';
import {SUBTESTS, bank} from '../assets/js/utbk-data.js';

test('jumlah soal dan waktu sama dengan UTBK: 160 soal, 195 menit', () => {
  assert.equal(SUBTESTS.reduce((a, s) => a + s.count, 0), 160);
  assert.equal(SUBTESTS.reduce((a, s) => a + s.seconds, 0), 195 * 60);
  for (const s of SUBTESTS) assert.equal(bank(s.id).length, s.count, s.id);
});

test('tiap soal punya 5 pilihan unik, kunci sah, dan tidak kembar', () => {
  const seen = new Set();
  for (const s of SUBTESTS) for (const q of bank(s.id)) {
    assert.equal(new Set(q.o).size, 5, q.q);
    assert.ok(q.k >= 0 && q.k < 5 && q.why, q.q);
    const key = q.q + (q.s ?? '');
    assert.ok(!seen.has(key), q.q);
    seen.add(key);
  }
});
