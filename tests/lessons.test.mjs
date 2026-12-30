import test from 'node:test';
import assert from 'node:assert';
import {LESSONS, PATHS, inPath, pathFor, pickNext, pickTryout, TRYOUTS} from '../assets/js/lessons.js';

test('id unik dan tiap jalur punya materi lengkap', () => {
  assert.equal(new Set(LESSONS.map(l => l.id)).size, LESSONS.length);
  for (const path of Object.keys(PATHS)) assert.ok(inPath(path).length >= 4, path);
  for (const l of LESSONS) assert.ok(l.quiz.length >= 6 && l.cards.length >= 6, l.id);
});

test('jalur: pilihan menang, lalu kelas akun', () => {
  assert.equal(pathFor('snbt', '10'), 'snbt');
  assert.equal(pathFor(null, '12'), '12');
  assert.equal(pathFor(null, 'Gap year'), 'snbt');
  assert.equal(pathFor(null, 'Kuliah'), 'kuliah');
  assert.equal(pathFor(null, 'Lainnya'), null);
  assert.equal(pathFor('toString', undefined), null);
});

test('materi berikutnya selalu dari jalur yang dipilih', () => {
  const none = () => 0;
  assert.equal(pickNext('11', 'mtk10-bab1', none).path, '11');
  const second = inPath('12')[1];
  assert.equal(pickNext('12', second.id, none), second);
  assert.equal(pickNext('12', second.id, l => l === second ? 100 : 0), inPath('12')[0]);
});

test('try out memakai jumlah soal yang dijanjikan', () => {
  assert.equal(pickTryout(TRYOUTS.mini.counts).length, 32);
  assert.equal(pickTryout(TRYOUTS.penuh.counts).length, 72);
});
