// Jalankan: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync} from 'node:fs';

const files = readdirSync(new URL('../assets/js/content/', import.meta.url)).filter(f => f.endsWith('.js'));
const lessons = (await Promise.all(files.map(f => import(`../assets/js/content/${f}`)))).flatMap(m => m.default);

test('setiap materi lengkap dan kunci jawabannya sah', () => {
  assert.equal(new Set(lessons.map(l => l.id)).size, lessons.length);
  for (const l of lessons) {
    assert.ok(['10', '11', '12', 'snbt', 'kuliah', 'tro', 'skd'].includes(l.path), l.id);
    assert.ok(l.id && l.subject && l.title && l.minutes > 0, l.id);
    assert.ok(l.sections.length >= 2 && l.sections.every(s => s.h && s.html), l.id);
    assert.ok(l.example.q && l.example.steps.length, l.id);
    assert.ok(l.cards.length >= 5 && l.cards.every(c => c.length === 2), l.id);
    assert.ok(l.quiz.length >= 6, l.id);
    for (const q of l.quiz) {
      assert.ok(q.q && q.why && q.o.length >= 4 && new Set(q.o).size === q.o.length, `${l.id}: ${q.q}`);
      assert.ok(Number.isInteger(q.k) && q.k >= 0 && q.k < q.o.length, `${l.id}: ${q.q}`);
    }
  }
});
