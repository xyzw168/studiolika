import {mountShell} from './shell.js';
import {read, account} from './progress.js';
import {PATHS, pathFor, subjects, inPath} from './lessons.js';
import {stepsOf, TONES} from './ui.js';
import {subjectIcon, icon} from './icons.js';
import * as prefs from './prefs.js';

mountShell('materi');
const $ = sel => document.querySelector(sel);
const SMA = ['10', '11', '12'];
const state = read();
const mine = pathFor(prefs.get('sl_path', null), account()?.kelas) ?? '10';
let path, subject, grade = SMA.includes(mine) ? mine : '10';

const link = (jalur, mapel) => `materi.html?jalur=${jalur}${mapel ? `&mapel=${encodeURIComponent(mapel)}` : ''}`;
const tab = (key, label, on, sub = '') => `<a href="${link(key)}"${on ? ' aria-current="page"' : ''}>${label}${sub}</a>`;
const done = l => stepsOf(state, l).percent === 100;

function row(l) {
  const s = stepsOf(state, l);
  const status = s.percent === 100 ? 'Tuntas' : s.percent ? `${s.percent}%` : `${l.minutes} menit`;
  return `<a class="row-item${s.percent === 100 ? ' done' : ''}" href="${l.href}">
    <span class="name"><strong>${l.title}</strong><span class="bar" role="img" aria-label="${s.percent}% selesai"><b style="width:${s.percent}%"></b></span></span>
    <small>${status}</small>${icon('next')}</a>`;
}

function paint() {
  const words = $('#find').value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const names = subjects(path);
  const shown = inPath(path).filter(l => (words.length || !subject || l.subject === subject)
    && words.every(w => `${l.title} ${l.subject}`.toLowerCase().includes(w)));
  const chip = (name, list, tone, svg) => `<a class="shelf-item tone-${tone}" href="${link(path, name)}"${(name ?? undefined) === subject ? ' aria-current="true"' : ''}>
    <span class="ic">${svg}</span><span><strong>${name ?? 'Semua'}</strong><small>${list.filter(done).length}/${list.length} tuntas</small></span></a>`;
  $('#subjects').innerHTML = chip(undefined, inPath(path), 'all', icon('grid', true))
    .replace('href="' + link(path, undefined), 'href="' + link(path))
    + names.map((n, i) => chip(n, inPath(path).filter(l => l.subject === n), TONES[i % TONES.length], subjectIcon(n))).join('');
  $('#subjects').hidden = words.length > 0;
  $('#total').textContent = `${shown.length} materi di ${PATHS[path].name}`;
  $('#chapters').innerHTML = names.map((n, i) => {
    const list = shown.filter(l => l.subject === n);
    return list.length ? `<section class="subject tone-${TONES[i % TONES.length]}"><h2><span class="ic">${subjectIcon(n)}</span>${n}<small>${list.length}</small></h2>
      <div class="lesson-list">${list.map(row).join('')}</div></section>` : '';
  }).join('') || '<p>Tidak ketemu. Coba kata lain.</p>';
}

function show(query) {
  path = pathFor(query.get('jalur'), mine) ?? '10';
  subject = subjects(path).find(s => s === query.get('mapel'));
  const sma = SMA.includes(path);
  if (sma) grade = path;
  $('#seg').innerHTML = tab(grade, 'SMA', sma) + ['snbt', 'skd', 'kuliah'].map(k => tab(k, PATHS[k].name, k === path)).join('');
  $('#grades').hidden = !sma;
  $('#grades').innerHTML = SMA.map(k => tab(k, PATHS[k].name, k === path)).join('');
  $('h1').textContent = `Materi ${PATHS[path].name}`;
  $('#find').value = '';
  paint();
}

// Ganti jenjang atau mapel tanpa memuat ulang halaman, jadi terasa instan.
$('main').addEventListener('click', e => {
  const a = e.target.closest('.seg a, .shelf a');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  e.preventDefault();
  history.pushState(null, '', a.href);
  show(new URL(a.href).searchParams);
});
addEventListener('popstate', () => show(new URLSearchParams(location.search)));
$('#find').addEventListener('input', paint);
show(new URLSearchParams(location.search));
