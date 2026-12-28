import {mountShell} from './shell.js';
import {read, account} from './progress.js';
import {PATHS, pathFor, subjects, inPath} from './lessons.js';
import {subjectFolders, lessonCards} from './ui.js';
import * as prefs from './prefs.js';

mountShell('materi');
const $ = sel => document.querySelector(sel);
const query = new URLSearchParams(location.search);
const mine = pathFor(prefs.get('sl_path', null), account()?.kelas);
const path = pathFor(query.get('jalur'), mine) ?? '10';
const subject = subjects(path).find(s => s === query.get('mapel'));
const state = read();

$('#tabs').innerHTML = Object.entries(PATHS).map(([key, p]) =>
  `<a href="materi.html?jalur=${key}"${key === path ? ' aria-current="page"' : ''}>${p.name}</a>`).join('');
$('h1').textContent = subject ? `${subject}, ${PATHS[path].name}` : `Materi ${PATHS[path].name}`;
$('#back').hidden = !subject;
$('#back').href = `materi.html?jalur=${path}`;
$('#find').addEventListener('input', paint);

function paint() {
  const words = $('#find').value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const list = inPath(path).filter(l => (!subject || l.subject === subject)
    && words.every(w => `${l.title} ${l.subject}`.toLowerCase().includes(w)));
  const folders = !subject && !words.length;
  $('#subjects').hidden = !folders;
  if (folders) $('#subjects').innerHTML = subjectFolders(state, path, subjects(path));
  $('#heading').textContent = folders ? 'Semua materi' : `${list.length} materi`;
  $('#chapters').innerHTML = lessonCards(state, list) || '<p>Tidak ketemu. Coba kata lain.</p>';
}
paint();
