import {mountShell, icon} from './shell.js';
import {stats, events} from './store.js';
import {read, today} from './progress.js';
import {byId} from './lessons.js';
import {badges, streak} from './insights.js';

mountShell('tracker', '../');
const state = read();
const s = stats(state);
const average = state.quizzes.length
  ? Math.round(state.quizzes.reduce((a, q) => a + q.score, 0) / state.quizzes.length) : 0;

document.querySelector('#stats').innerHTML = [
  ['green', 'book', s.done, 'Materi selesai'],
  ['peach', 'test', s.quizzes, 'Kuis dikerjakan'],
  ['lilac', 'chart', String(s.hours).replace('.', ','), 'Jam belajar'],
  ['pink', 'test', average, 'Rata-rata skor'],
  ['green', 'clock', streak(state, today()), 'Hari beruntun'],
].map(([tone, ic, value, label]) =>
  `<div class="stat ${tone}">${icon(ic)}<strong>${value}</strong><span>${label}</span></div>`).join('');

const days = [...Array(7)].map((_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - 6 + i);
  return {label: d.toLocaleDateString('id-ID', {weekday: 'short'}), min: Math.round((state.seconds[today(d)] || 0) / 60)};
});
const most = Math.max(30, ...days.map(d => d.min));
document.querySelector('#days').innerHTML = days.map(d =>
  `<div><span class="column"><i style="height:${d.min / most * 100}%"></i></span><strong>${d.min} mnt</strong><small>${d.label}</small></div>`).join('');

const name = id => id === 'snbt-tryout' ? 'try out SNBT' : byId(id)?.title ?? 'materi';
const text = {
  done: e => ['green', `Menyelesaikan ${name(e.id)}`],
  quiz: e => ['pink', `Latihan ${name(e.id)}, skor ${Number(e.score) || 0}`],
  seconds: e => ['lilac', `Belajar ${Math.max(1, Math.round(e.n / 60))} menit`],
};
document.querySelector('#timeline').innerHTML = events(state).slice(0, 30).map(e => {
  const [tone, label] = text[e.type](e);
  const date = new Date(`${e.date}T00:00`).toLocaleDateString('id-ID', {day: 'numeric', month: 'short'});
  return `<li><i class="${tone}"></i><span>${label}<small>${date}</small></span></li>`;
}).join('') || '<li>Belum ada aktivitas. <a href="../materi.html">Pilih materi</a></li>';

document.querySelector('#badges').innerHTML = badges(state, today()).map(b =>
  `<li class="${b.earned ? 'earned' : ''}"><span aria-hidden="true">${b.earned ? '★' : '☆'}</span><strong>${b.title}</strong><small>${b.earned ? 'Didapat' : b.how}</small></li>`).join('');
