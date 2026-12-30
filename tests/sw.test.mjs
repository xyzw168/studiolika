import test from 'node:test';
import assert from 'node:assert';
import {readFileSync} from 'node:fs';
import {build} from '../tools/build_sw.mjs';

test('sw.js terbaru (jalankan: node tools/build_sw.mjs)', () => {
  const now = readFileSync(new URL('../sw.js', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  assert.equal(now, build());
});
