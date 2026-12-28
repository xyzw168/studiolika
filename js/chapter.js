import {mountShell} from './shell.js';
import {read, apply, applyLater, today} from './progress.js';
import {studyTools} from './tools.js';

export function chapterPage(id) {
  mountShell('materi', '../../');
  apply({type: 'last', id});

  const button = document.querySelector('#done');
  const paint = () => {
    const done = Boolean(read().done[id]);
    button.textContent = done ? 'Sudah selesai ✓' : 'Tandai selesai';
    button.disabled = done;
  };
  button.addEventListener('click', () => { apply({type: 'done', id, date: today()}); paint(); });
  paint();
  trackTime();
  studyTools(id, document.querySelector('.materi'));
}

// Waktu belajar dihitung hanya saat tab terlihat.
export function trackTime() {
  let seconds = 0;
  const flush = (send = apply) => {
    if (seconds) send({type: 'seconds', date: today(), n: seconds});
    seconds = 0;
  };
  setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    if (++seconds >= 30) flush();
  }, 1000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
  addEventListener('pagehide', () => flush(applyLater));
}
