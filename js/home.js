import {mountShell, icon} from './shell.js';
import {read, account, today} from './progress.js';
import {PATHS, byId, pathFor, pickNext, subjects, inPath, quizHref, cardsHref} from './lessons.js';
import {streak, activeDays} from './insights.js';
import {stepsOf, subjectFolders, lessonCards} from './ui.js';
import * as prefs from './prefs.js';

mountShell('home');
const state = read();
const now = today();
const $ = sel => document.querySelector(sel);
const path = pathFor(prefs.get('sl_path', null), account()?.kelas);
const percent = l => stepsOf(state, l).percent;
const next = path && pickNext(path, state.last, percent);
const minutes = Math.floor((state.seconds[now] || 0) / 60);
const days = streak(state, now);
const hour = new Date().getHours();
const greet = hour < 11 ? 'Selamat pagi' : hour < 15 ? 'Selamat siang' : hour < 18 ? 'Selamat sore' : 'Selamat malam';
const name = account()?.name.split(' ')[0];

$('#hero').innerHTML = `
  <div class="hello">
    <h1 id="greet"></h1>
    ${next ? `
    <p>${percent(next) ? 'Lanjutkan' : 'Mulai dari'} <strong>${next.title}</strong> (${next.subject}, ${PATHS[path].name}).</p>
    <div class="row">
      <a class="pill solid" href="${next.href}">${stepsOf(state, next).read ? 'Baca ulang' : 'Buka materi'}</a>
      <a class="pill ghost" href="${quizHref(next)}">Kerjakan kuis</a>
    </div>` : '<p>Pilih dulu kamu belajar untuk apa. Materinya menyesuaikan.</p>'}
  </div>
  <div class="buddy">
    <p class="bubble" role="status"></p>
    <button type="button" class="mascot" aria-label="Sapa maskot"><img src="img/maskot.webp" width="600" height="600" alt=""></button>
  </div>`;
$('#greet').textContent = `${greet}${name ? `, ${name}` : ''}!`;

// Pemilih jalur
$('#path h2').textContent = path ? 'Jalur belajarmu' : 'Kamu lagi di mana?';
$('#paths').innerHTML = Object.entries(PATHS).map(([key, p]) =>
  `<button type="button" data-path="${key}" aria-pressed="${key === path}"><strong>${p.name}</strong><small>${p.note}</small></button>`).join('');
$('#paths').addEventListener('click', e => {
  const key = e.target.closest('button')?.dataset.path;
  if (!key) return;
  prefs.set('sl_path', key);
  location.reload();
});

const lines = [
  days > 1 ? `${days} hari beruntun. Keren!` : 'Sedikit tiap hari sudah cukup.',
  'Coba kartu hafalan, cuma 3 menit.',
  'Salah di kuis itu bagian dari belajar.',
  'Istirahat juga penting, ya.',
];
let line = 0;
const bubble = $('.bubble'), mascot = $('.mascot');
bubble.textContent = lines[0];
mascot.addEventListener('click', () => {
  bubble.textContent = lines[++line % lines.length];
  mascot.classList.remove('hop');
  void mascot.offsetWidth;
  mascot.classList.add('hop');
});

const active = activeDays(state);
const week = [...Array(7)].map((_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - 6 + i);
  const iso = today(d);
  return `<span class="${active.has(iso) ? 'on' : ''}${iso === now ? ' now' : ''}" aria-label="${iso}: ${active.has(iso) ? 'belajar' : 'belum'}"><i></i><small>${d.toLocaleDateString('id-ID', {weekday: 'narrow'})}</small></span>`;
}).join('');

let goal = prefs.get('sl_goal', 20);
function paintGoal() {
  const part = Math.min(100, minutes / goal * 100);
  $('#today').innerHTML = `
    <h2>Target hari ini</h2>
    <div class="dial" style="--p:${part}"><div><strong>${minutes}</strong><small>dari ${goal} menit</small></div></div>
    <label class="goal">Ubah target
      <select>${[10, 20, 30, 45, 60].map(m => `<option value="${m}"${m === goal ? ' selected' : ''}>${m} menit</option>`).join('')}</select>
    </label>
    <p><strong>${days}</strong> hari beruntun</p>
    <div class="week">${week}</div>`;
  $('#today select').addEventListener('change', e => {
    goal = Number(e.target.value);
    prefs.set('sl_goal', goal);
    paintGoal();
    $('#today select').focus();
  });
}
paintGoal();

for (const el of document.querySelectorAll('[data-path-only]')) el.hidden = !path;
if (path) {
  const tiles = [
    ['green', 'test', 'Kuis cepat', `${next.quiz.length} soal ${next.subject}`, quizHref(next)],
    ['lilac', 'cards', 'Kartu hafalan', 'Balik kartu, ingat inti', cardsHref(next)],
    path === 'snbt'
      ? ['peach', 'chart', 'Try out SNBT', 'Berwaktu, dibahas di akhir', 'pages/tryout-snbt.html']
      : ['peach', 'clock', 'Timer fokus', 'Belajar tanpa gangguan', 'pages/fokus.html'],
  ];
  $('#quick').innerHTML = tiles.map(([tone, ic, title, note, href]) =>
    `<a class="tile ${tone}" href="${href}">${icon(ic)}<span><strong>${title}</strong><small>${note}</small></span></a>`).join('');
  $('#subjects').innerHTML = subjectFolders(state, path, subjects(path));
  const start = inPath(path).indexOf(next);
  const soon = [...inPath(path).slice(start), ...inPath(path).slice(0, start)].filter(l => percent(l) < 100).slice(0, 4);
  $('#chapters').innerHTML = lessonCards(state, soon.length ? soon : inPath(path).slice(0, 4));
}
