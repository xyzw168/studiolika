// Tantangan harian: lima soal dari jalur yang dipilih, sama sepanjang hari.
import {inPath} from './lessons.js';
import {today} from './progress.js';

export function harian(path, day = today(), count = 5) {
  const pool = inPath(path).flatMap(l => l.quiz.map(q => ({...q, from: l.id, group: l.title})));
  let seed = [...`${day}${path}`].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const next = n => (seed = (seed * 1664525 + 1013904223) >>> 0) % n;
  const out = [];
  while (out.length < count && pool.length) out.push(pool.splice(next(pool.length), 1)[0]);
  return out;
}
