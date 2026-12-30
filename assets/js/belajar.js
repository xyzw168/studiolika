import {mountShell} from './shell.js';
import {read, apply, today} from './progress.js';
import {PATHS, byId, inPath, quizHref, cardsHref} from './lessons.js';
import {trackTime} from './chapter.js';
import {url} from './paths.js';
import {toast} from './polish.js';
import {studyTools, watchSections} from './tools.js';
import {visual} from './visuals.js';
import {VIDEOS} from './videos.js';

mountShell('materi');
const $ = sel => document.querySelector(sel);
const lesson = byId(new URLSearchParams(location.search).get('id'));
// Bab lama punya halaman sendiri.
if (lesson && !lesson.sections) location.replace(lesson.href);

if (!lesson?.sections) {
  if (!lesson) $('#lesson').innerHTML = `<h1>Materi tidak ditemukan</h1><a class="pill solid" href="${url('pages/materi.html')}">Lihat semua materi</a>`;
} else {
  const list = inPath(lesson.path), after = list[list.indexOf(lesson) + 1];
  const video = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${lesson.title} ${PATHS[lesson.path].name}`)}`;
  document.title = `${lesson.title} | Studiolika`;
  $('#lesson').innerHTML = `
    <a class="back" href="${url('pages/materi.html')}?jalur=${lesson.path}&amp;mapel=${encodeURIComponent(lesson.subject)}">Kembali</a>
    <header class="lead"><h1>${lesson.title}</h1><p>${PATHS[lesson.path].name}, sekitar ${lesson.minutes} menit</p></header>
    <div class="reader">
      <nav class="toc panel" aria-label="Isi materi">
        ${lesson.sections.map((s, i) => `<a href="#s${i}">${s.h}</a>`).join('')}
        <a href="#contoh">Contoh soal</a>
        <a href="#video">Video</a>
      </nav>
      <article class="materi">
        ${visual(lesson.id)}
        ${lesson.sections.map((s, i) => `<section class="panel" id="s${i}"><h2>${s.h}</h2>${s.html}</section>`).join('')}
        <section class="panel example" id="contoh"><h2>Contoh soal</h2><div class="ask">${lesson.example.q}</div>
          <ol>${lesson.example.steps.map(s => `<li hidden>${s}</li>`).join('')}</ol>
          <button type="button" class="pill solid" id="step">Lihat langkah 1</button>
        </section>
        <section class="panel" id="video"><h2>Video penjelasan</h2>
          <div class="videos">${(VIDEOS[lesson.id] ?? []).map((v, i) => `<button type="button" class="video" data-v="${v}" aria-label="Putar video ${i + 1}: ${lesson.title}">
            <img src="https://i.ytimg.com/vi/${v}/mqdefault.jpg" width="320" height="180" loading="lazy" alt=""><span></span></button>`).join('')}</div>
          <a class="pill ghost" href="${video}" target="_blank" rel="noopener">Cari video lain di YouTube</a></section>
        <div class="row">
          <a class="pill solid" href="${quizHref(lesson)}">Latihan soal</a>
          <a class="pill ghost" href="${cardsHref(lesson)}">Kartu hafalan</a>
          <button type="button" class="pill ghost" id="done"></button>
          ${after ? `<a class="pill ghost" href="${after.href}">Berikutnya: ${after.title}</a>` : ''}
        </div>
      </article>
    </div>`;

  document.querySelectorAll('.video').forEach(b => b.addEventListener('click', () => {
    b.replaceWith(Object.assign(document.createElement('iframe'), {className: 'video', allowFullscreen: true,
      allow: 'autoplay; encrypted-media; picture-in-picture', title: `Video ${lesson.title}`,
      src: `https://www.youtube-nocookie.com/embed/${b.dataset.v}?autoplay=1`}));
  }));

  const steps = [...document.querySelectorAll('.example li')];
  let shown = 0;
  $('#step').addEventListener('click', () => {
    steps[shown++].hidden = false;
    $('#step').hidden = shown === steps.length;
    $('#step').textContent = `Lihat langkah ${shown + 1}`;
  });

  const done = $('#done');
  const paint = () => {
    done.disabled = Boolean(read().done[lesson.id]);
    done.textContent = done.disabled ? 'Sudah selesai ✓' : 'Tandai selesai';
  };
  done.addEventListener('click', () => { apply({type: 'done', id: lesson.id, date: today()}); paint(); toast('Mantap, materi selesai. +50 XP'); });
  paint();
  apply({type: 'last', id: lesson.id});
  trackTime();
  studyTools(lesson.id, $('.reader .materi'));
  watchSections($('.toc'), [...document.querySelectorAll('.reader .materi section[id]')]);
  window.MathJax?.typesetPromise?.([$('#lesson')]);
}
