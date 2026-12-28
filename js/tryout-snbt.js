import {mountShell} from './shell.js';
import {read} from './progress.js';
import {TRYOUTS, pickTryout} from './lessons.js';
import {runQuiz, quizKeys} from './quiz.js';
import {trackTime} from './chapter.js';

mountShell('tryout', '../');
trackTime();
const box = document.querySelector('#quiz');
quizKeys(box);
let run;

const past = read().quizzes.filter(q => q.id === 'snbt-tryout').slice(-5).reverse();
box.innerHTML = `
  <div class="panel start">
    <p>Soal latihan buatan Studiolika, bukan soal resmi. Skor di sini persentase benar, bukan skor IRT.</p>
    ${Object.entries(TRYOUTS).map(([key, t]) => `<button type="button" class="mode" data-kind="${key}">
      <strong>${t.name}</strong><span>${Object.values(t.counts).reduce((a, n) => a + n, 0)} soal, ${t.minutes} menit</span></button>`).join('')}
  </div>
  <div class="panel"><h2>Susunan UTBK-SNBT 2027</h2>
    <table><tr><th>Subtes</th><th>Soal</th></tr>
      ${[['Penalaran Umum', 30], ['Pengetahuan dan Pemahaman Umum', 20], ['Pemahaman Bacaan dan Menulis', 20],
        ['Pengetahuan Kuantitatif', 20], ['Literasi Ilmu Pengetahuan', 30], ['Literasi Bahasa Inggris', 20],
        ['Penalaran Matematika', 20]].map(([n, c]) => `<tr><td>${n}</td><td>${c}</td></tr>`).join('')}
    </table><p class="hint">Total 160 soal, 195 menit. Cek lagi pengumuman resmi panitia SNPMB.</p></div>
  ${past.length ? `<div class="panel"><h2>Hasil sebelumnya</h2>${past.map(q => `<p>${q.date}: skor ${Number(q.score) || 0}</p>`).join('')}</div>` : ''}`;

box.querySelectorAll('.mode').forEach(b => b.addEventListener('click', () => {
  const t = TRYOUTS[b.dataset.kind];
  run = runQuiz(box, {id: 'snbt-tryout', questions: pickTryout(t.counts), exam: true, seconds: t.minutes * 60});
  scrollTo(0, 0);
}));
addEventListener('beforeunload', e => { if (run?.running) e.preventDefault(); });
