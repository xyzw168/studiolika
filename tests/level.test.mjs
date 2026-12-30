import test from 'node:test';
import assert from 'node:assert';
import {level, heat} from '../assets/js/insights.js';

const empty = {done: {}, quizzes: [], seconds: {}};

test('mengulang kuis tidak menambah XP', () => {
  const one = level({...empty, quizzes: [{id: 'a', score: 80}]});
  const two = level({...empty, quizzes: [{id: 'a', score: 80}, {id: 'a', score: 60}]});
  assert.equal(one.xp, 40);
  assert.equal(two.xp, 40);
});

test('naik level di batas XP', () => {
  assert.deepEqual(level(empty), {xp: 0, level: 1, next: 100, percent: 0});
  assert.equal(level({...empty, done: {a: 'x', b: 'x'}}).level, 2);
});

test('peta aktivitas mulai hari Senin dan berakhir hari ini', () => {
  const days = heat({...empty, seconds: {'2026-12-29': 600}}, '2026-12-29');
  assert.equal(new Date(`${days[0].date}T00:00:00Z`).getUTCDay(), 1);
  assert.equal(days.at(-1).date, '2026-12-29');
  assert.equal(days.at(-1).minutes, 10);
});
