import test from 'node:test';
import assert from 'node:assert';
import {nextWrong, daysUntil} from '../assets/js/library.js';

test('soal salah masuk sekali, jawaban benar mengeluarkannya', () => {
  let list = nextWrong([], [{from: 'a', q: '1', ok: false}, {from: 'a', q: '2', ok: true}]);
  assert.deepEqual(list, [{from: 'a', q: '1'}]);
  list = nextWrong(list, [{from: 'a', q: '1', ok: false}]);
  assert.equal(list.length, 1);
  assert.deepEqual(nextWrong(list, [{from: 'a', q: '1', ok: true}]), []);
});

test('hitung mundur dalam hari', () => {
  assert.equal(daysUntil('2027-01-02', '2026-12-28'), 5);
  assert.equal(daysUntil('2026-12-28', '2026-12-28'), 0);
  assert.equal(daysUntil('2026-12-27', '2026-12-28'), -1);
});
