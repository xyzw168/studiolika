import test from 'node:test';
import assert from 'node:assert/strict';
import {load, save, markDone, stats} from '../assets/js/store.js';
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

import {reduce, merge, events} from '../assets/js/store.js';
import {score} from '../assets/js/quiz-score.js';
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

import {streak, chapterSteps, badges} from '../assets/js/insights.js';
test('streak: hari beruntun, kemarin masih dihitung', () => {
  const s = {...empty(), seconds: {'2026-12-25': 60, '2026-12-26': 60}, quizzes: [{date: '2026-12-24', score: 50}]};
  assert.equal(streak(s, '2026-12-27'), 3);
  assert.equal(streak(s, '2026-12-28'), 0);
  assert.equal(streak({...empty(), done: {a: '2027-01-01', b: '2026-12-31'}}, '2027-01-01'), 2);
});
test('langkah bab: baca, kuis >= 70, kartu lengkap', () => {
  const s = {...empty(), done: {a: 'd'}, quizzes: [{id: 'a', score: 60}, {id: 'a', score: 80}]};
  assert.deepEqual(chapterSteps(s, 'a', 3, 8), {read: true, best: 80, quiz: true, cards: false, percent: 67});
  assert.equal(chapterSteps(empty(), 'a', 8, 8).percent, 33);
});
test('lencana terbuka sesuai data', () => {
  const on = s => badges(s, '2026-12-27').filter(b => b.earned).map(b => b.id);
  assert.deepEqual(on(empty()), []);
  assert.deepEqual(on({...empty(), quizzes: [{score: 100, date: '2026-12-27'}]}), ['quiz', 'perfect']);
});
