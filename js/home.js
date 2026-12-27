import {mountShell, icon} from './shell.js';
import {stats} from './store.js';
import {read} from './progress.js';
import {FOLDERS, CHAPTERS} from './data.js';

mountShell('home');
const state = read();
const s = stats(state);
const total = Object.keys(CHAPTERS).length;

const cards = [
  ['green', 'book', s.done, 'Bab selesai', s.done / total],
  ['peach', 'test', s.quizzes, 'Kuis dikerjakan', s.quizzes / total],
  ['lilac', 'chart', String(s.hours).replace('.', ','), 'Jam belajar', s.hours / 10],
];
document.querySelector('#stats').innerHTML = cards.map(([tone, ic, value, label, part]) => `
  <div class="stat ${tone}">
    <span class="ring" style="--p:${Math.min(part, 1) * 100}">${icon(ic)}</span>
    <strong>${value}</strong><span>${label}</span>
  </div>`).join('');

const ids = Object.keys(CHAPTERS);
const lastId = CHAPTERS[state.last] ? state.last : null;
const next = lastId ?? ids.find(id => !state.done[id]) ?? ids[0];
const doneCount = ids.filter(id => state.done[id]).length;
const percent = Math.round(doneCount / total * 100);
const $ = sel => document.querySelector(sel);
const bar = label => `<div class="bar" role="img" aria-label="${label}"><b style="width:${percent}%"></b></div>`;

$('#continue').innerHTML = `
  <div>
    <h2>${icon('book')} ${lastId ? 'Lanjut belajar' : 'Mulai dari sini'}</h2>
    <p>${CHAPTERS[next].title}</p>
    ${bar(`${percent}% bab selesai`)}
  </div>
  <a class="go" href="${CHAPTERS[next].href}" aria-label="Buka ${CHAPTERS[next].title}">→</a>`;

// Ilustrasi asli Studiolika: bentuk geometri dan deret batang.
const art = [
  '<svg class="art" viewBox="0 0 120 100"><circle cx="70" cy="34" r="26" fill="#fff"/><path d="M70 34V8a26 26 0 0124 36z" fill="#f29ac0"/><rect x="14" y="52" width="40" height="40" rx="9" fill="#6d8e5b" transform="rotate(-14 34 72)"/><path d="M76 94l22-38 22 38z" fill="#1d231b"/></svg>',
  '<svg class="art" viewBox="0 0 120 100"><rect x="10" y="68" width="20" height="30" rx="7" fill="#fff"/><rect x="36" y="50" width="20" height="48" rx="7" fill="#f29ac0"/><rect x="62" y="30" width="20" height="68" rx="7" fill="#6d8e5b"/><rect x="88" y="6" width="20" height="92" rx="7" fill="#1d231b"/></svg>',
];
$('#courses').innerHTML = ids.map((id, i) => `
  <a class="course ${i ? 'lilac' : 'pink'}" href="${CHAPTERS[id].href}">
    <span><h3>${CHAPTERS[id].title}</h3><small>Matematika kelas 10, bab ${i + 1}</small></span>
    ${art[i % art.length]}
    <span class="badge">${state.done[id] ? '100' : '0'}<small>%</small></span>
  </a>`).join('');

// Maskot asli Studiolika (dirender oleh tools/render_mascot.py).
$('#progress').innerHTML = `
  <div class="head"><span>Progres</span><span>${percent}%</span></div>
  ${bar(`Progres ${percent}%`)}
  <button type="button" class="mascot" aria-label="Sapa maskot Studiolika"><img src="img/maskot.webp" width="600" height="600" alt=""></button>`;

const today = new Date();
const monday = new Date(today);
monday.setDate(today.getDate() - (today.getDay() + 6) % 7);
$('#week').innerHTML = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((name, i) => {
  const d = new Date(monday);
  d.setDate(monday.getDate() + i);
  return `<span${d.getDate() === today.getDate() ? ' class="today" aria-current="date"' : ''}><small>${name}</small>${d.getDate()}</span>`;
}).join('');

const subjects = [['Matematika', percent, '#7766c6', '∑'], ['Fisika', 0, '#ffc983', 'F'], ['Kimia', 0, '#dcea78', 'K'], ['Biologi', 0, '#ff74bd', 'B']];
$('#bars').innerHTML = subjects.map(([name, part, color, mark]) => `
  <div role="img" aria-label="${name} ${part}%">
    <span class="tube"><i style="height:${Math.max(part, 34)}%;background:${color}"></i><b>${mark}</b></span>
    <small>${name}</small>
  </div>`).join('');

$('#next').innerHTML = ids.map((id, i) => `
  <a href="${CHAPTERS[id].href}"><span class="dot ${i ? 'lilac' : 'pink'}">${i + 1}</span><span><strong>${CHAPTERS[id].title}</strong><small>${state.done[id] ? 'Selesai' : 'Belum selesai'}</small></span><em>→</em></a>`).join('');

$('#quick').addEventListener('submit', e => {
  e.preventDefault();
  const value = $('#answer').value.trim();
  $('#result').textContent = !value ? 'Tulis dulu jawabanmu.' : value === '3' ? 'Benar, karena 2³ = 8.' : 'Belum tepat. 2 pangkat berapa hasilnya 8?';
});

const list = document.querySelector('#folders');
function draw(query = '') {
  const found = FOLDERS.filter(f => f.title.toLowerCase().includes(query.trim().toLowerCase()));
  list.innerHTML = found.map(f => {
    const tag = f.href ? 'a' : 'div';
    return `<${tag} class="folder${f.href ? '' : ' soon'}"${f.href ? ` href="${f.href}"` : ''}>
      <span class="paper"></span><span class="front"><h3>${f.title}</h3><span>${f.note ?? 'Segera hadir'}</span></span>
    </${tag}>`;
  }).join('') || '<p>Tidak ada yang cocok. Coba kata lain.</p>';
}
document.querySelector('#search').addEventListener('input', e => draw(e.target.value));
draw();

// Maskot melompat kalau disapa.
const mascot = document.querySelector('.mascot');
mascot.addEventListener('click', () => {
  mascot.classList.remove('hop');
  void mascot.offsetWidth;
  mascot.classList.add('hop');
});
