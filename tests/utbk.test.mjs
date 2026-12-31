import {test} from 'node:test';
import assert from 'node:assert/strict';
import {SUBTESTS, bank, score} from '../assets/js/utbk-data.js';
import {checkChoices} from '../assets/js/ptn.js';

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

test('skor 200 sampai 1000 dan literasi terbagi dua kelompok sama besar', () => {
  assert.equal(score(0, 20), 200);
  assert.equal(score(20, 20), 1000);
  assert.equal(bank('lip').filter(q => q.g === 'saintek').length, 15);
  assert.equal(bank('lip').filter(q => q.g === 'soshum').length, 15);
});

test('kombinasi pilihan prodi mengikuti aturan SNBT', () => {
  const c = (jenjang, i) => ({ptn: 'Universitas Diponegoro', jenjang, prodi: `Prodi ${i}`});
  const check = (...j) => checkChoices(j.map(c));
  assert.equal(check('s1'), '');
  assert.equal(check('s1', 's1'), '');
  assert.equal(check('s1', 's1', 'd4'), '');
  assert.equal(check('s1', 's1', 'd4', 'd3'), '');
  assert.equal(check('s1', 'd3', 'd3', 'd3'), '');
  assert.notEqual(check(), '');
  assert.notEqual(check('s1', 's1', 's1'), '');
  assert.notEqual(check('d4', 'd4', 'd4'), '');
  assert.notEqual(check('s1', 's1', 'd4', 'd4'), '');
  assert.notEqual(check('d4', 'd4', 'd3', 'd3'), '');
});

test('paket 01: kunci tersebar rata dan gambar tanpa skrip', () => {
  const all = SUBTESTS.flatMap(s => bank(s.id));
  for (let k = 0; k < 5; k++) assert.equal(all.filter(q => q.k === k).length, 32);
  for (const q of all) assert.doesNotMatch(`${q.s ?? ''}${q.q}${q.o.join('')}`, /<script|<iframe|javascript:|\son\w+=/i);
  assert.equal(bank('lip').filter(q => q.g === 'saintek').length, bank('lip').length - bank('lip').filter(q => q.g === 'soshum').length);
});
