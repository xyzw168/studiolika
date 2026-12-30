// Potongan tampilan yang dipakai beberapa halaman.
import {chapterSteps} from './insights.js';
import {known} from './prefs.js';
import {inPath} from './lessons.js';
import {url} from './paths.js';

export const stepsOf = (state, lesson) => chapterSteps(state, lesson.id, known(lesson.id).length, lesson.cards.length);
export const TONES = ['pink', 'green', 'lilac', 'peach'];

export function subjectFolders(state, path, subjects) {
  return subjects.map((name, i) => {
    const list = inPath(path).filter(l => l.subject === name);
    const done = list.filter(l => stepsOf(state, l).percent === 100).length;
    return `<a class="folder ${TONES[i % TONES.length]}" href="${url('pages/materi.html')}?jalur=${path}&amp;mapel=${encodeURIComponent(name)}">
      <span class="paper"></span><span class="front"><h3>${name}</h3><span>${list.length} materi, ${done} tuntas</span></span></a>`;
  }).join('');
}

export function lessonCards(state, list) {
  return list.map((l, i) => {
    const s = stepsOf(state, l);
    const chips = [['Materi', s.read], [s.best === null ? 'Kuis' : `Kuis ${s.best}`, s.quiz], ['Kartu', s.cards]];
    return `<a class="chapter ${TONES[i % TONES.length]}" href="${l.href}">
      <span class="num">${i + 1}</span>
      <span class="info"><h3>${l.title}</h3><small>${l.subject}, ${l.minutes} menit</small>
        <span class="bar" role="img" aria-label="${s.percent}% selesai"><b style="width:${s.percent}%"></b></span>
        <span class="chips">${chips.map(([t, ok]) => `<em class="${ok ? 'ok' : ''}">${ok ? '✓ ' : ''}${t}</em>`).join('')}</span></span>
    </a>`;
  }).join('');
}
