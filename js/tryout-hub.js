import {mountShell} from './shell.js';
import {read, account} from './progress.js';
import {PATHS, pathFor, inPath, quizHref, cardsHref} from './lessons.js';
import {stepsOf} from './ui.js';
import * as prefs from './prefs.js';

mountShell('tryout', '../');
const $ = sel => document.querySelector(sel);
const state = read();
let path = pathFor(prefs.get('sl_path', null), account()?.kelas) ?? '10';

function paint() {
  $('#tabs').innerHTML = Object.entries(PATHS).map(([key, p]) =>
    `<button type="button" data-path="${key}" aria-pressed="${key === path}">${p.name}</button>`).join('');
  $('#drills').innerHTML = inPath(path).map(l => {
    const {best} = stepsOf(state, l);
    return `<section class="panel drill"><div><h3>${l.title}</h3><small>${l.subject}</small></div>
      <span class="score${best >= 70 ? ' ok' : ''}">${best === null ? 'Belum dicoba' : `Terbaik ${best}`}</span>
      <div class="row"><a class="pill solid" href="../${quizHref(l)}">${l.quiz.length} soal</a>
        <a class="pill ghost" href="../${cardsHref(l)}">Kartu</a><a class="pill ghost" href="../${l.href}">Materi</a></div></section>`;
  }).join('');
}
$('#tabs').addEventListener('click', e => {
  if (!e.target.dataset.path) return;
  path = e.target.dataset.path;
  paint();
});
paint();
