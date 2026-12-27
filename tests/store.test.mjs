import test from 'node:test';
import assert from 'node:assert/strict';
import {load, save, markDone, stats} from '../js/store.js';
const box = v => ({getItem: () => v, setItem() {}});
const blocked = {getItem() { throw Error(); }, setItem() { throw Error(); }};
test('data rusak atau diblokir -> kosong', () => {
  for (const s of [box('{x'), box('null'), box('{"done":5}'), blocked, undefined])
    assert.deepEqual(stats(load(s)), {done: 0, quizzes: 0, hours: 0});
  assert.equal(save(blocked, load(blocked)), false);
});
test('selesai dua kali dihitung sekali', () => {
  const s = markDone(markDone(load(box(null)), 'a', '2026-12-27'), 'a', '2026-12-28');
  assert.equal(stats(s).done, 1);
  assert.equal(s.done.a, '2026-12-27');
});
test('detik jadi jam', () => {
  assert.equal(stats({...load(box(null)), seconds: {x: 3600, y: 1800}}).hours, 1.5);
});

import {reduce, merge, events} from '../js/store.js';
import {score} from '../js/quiz-score.js';
const empty = () => load(box(null));
test('reduce: detik ditambah, kuis dicatat, bab terakhir', () => {
  let s = reduce(empty(), {type: 'seconds', date: '2026-12-27', n: 30});
  s = reduce(s, {type: 'seconds', date: '2026-12-27', n: 15});
  s = reduce(s, {type: 'quiz', result: {id: 'a', score: 80, at: 't1', date: '2026-12-27'}});
  s = reduce(s, {type: 'last', id: 'a'});
  assert.equal(s.seconds['2026-12-27'], 45);
  assert.equal(s.quizzes.length, 1);
  assert.equal(s.last, 'a');
});
test('merge tamu + akun: tidak hilang, tidak dobel', () => {
  const q = (at) => ({id: 'a', score: 50, at, date: '2026-12-27'});
  const guest = {...empty(), done: {a: '2026-12-20'}, quizzes: [q('1'), q('2')], seconds: {d: 10}, last: 'a'};
  const account = {done: {a: '2026-12-25', b: '2026-12-26'}, quizzes: [q('2')], seconds: {d: 5, e: 1}};
  const m = merge(guest, account);
  assert.deepEqual(m.done, {a: '2026-12-20', b: '2026-12-26'});
  assert.deepEqual(m.quizzes.map(x => x.at), ['1', '2']);
  assert.deepEqual(m.seconds, {d: 15, e: 1});
  assert.equal(m.last, 'a');
  assert.deepEqual(merge(empty(), undefined), empty());
});
test('events urut terbaru dulu', () => {
  const s = {...empty(), done: {a: '2026-12-20'}, seconds: {'2026-12-27': 120}};
  assert.deepEqual(events(s).map(e => e.type), ['seconds', 'done']);
});
test('skor kuis', () => {
  assert.equal(score([0, 1, 2], [0, 1, 1]), 67);
  assert.equal(score([], [0, 1]), 0);
});
