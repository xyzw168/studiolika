import test from 'node:test';
import assert from 'node:assert';
import {LESSONS, PATHS, inPath, pathFor, pickNext} from '../assets/js/lessons.js';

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

test('tiap materi punya gambar, dan tiap matkul semester 1 dan 2 punya materi', async () => {
  const {VISUALS} = await import('../assets/js/visuals.js');
  const {MATKUL} = await import('../assets/js/prodi.js');
  for (const l of LESSONS.filter(l => l.sections)) assert.ok(VISUALS[l.id], l.id);
  for (const l of inPath('tro')) assert.ok(MATKUL.some(m => m.name === l.subject && m.sem === l.sem), l.id);
  for (const m of MATKUL) {
    const own = inPath('tro').filter(l => l.subject === m.name);
    assert.ok(own.length >= (m.prac ? 2 : 1), m.name);
  }
});

test('kuliah umum: tiap matkul masuk tepat satu rumpun', async () => {
  const {RUMPUN} = await import('../assets/js/lessons.js');
  const all = Object.values(RUMPUN).flat();
  assert.equal(new Set(all).size, all.length);
  for (const l of inPath('kuliah')) assert.ok(all.includes(l.subject), l.subject);
});

test('TKA: jumlah soal dan waktu sesuai, tanpa soal ganda', async () => {
  const {TKA, tkaBank} = await import('../assets/js/tka-data.js');
  for (const s of TKA) {
    const list = tkaBank(s.id);
    assert.equal(list.length, s.count, s.id);
    assert.equal(new Set(list.map(q => `${q.s ?? ''}${q.q}`)).size, list.length, s.id);
    assert.equal(s.seconds, s.group === 'Wajib' ? 75 * 60 : 60 * 60);
  }
});
