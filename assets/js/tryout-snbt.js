// Simulasi UTBK.
import {runExam, minutes} from './exam.js';
import {SUBTESTS, bank} from './utbk-data.js';
import {TONES} from './ui.js';

runExam({save: 'sl_utbk', quizId: 'snbt-tryout', word: 'subtes', subs: SUBTESTS, bank, intro(box, start) {
  box.innerHTML = `
    <div class="panel start">
      <p>160 soal, 195 menit, 7 subtes. Soal buatan Studiolika mengikuti pola UTBK, bukan soal resmi.</p>
      <button type="button" class="pill solid" id="full">Mulai simulasi lengkap</button>
    </div>
    <h2>Atau latih satu subtes</h2>
    <div class="folders">${SUBTESTS.map((s, i) => `<button type="button" class="folder ${TONES[i % TONES.length]}" data-sub="${s.id}">
      <span class="paper"></span><span class="front"><h3>${s.name}</h3><span>${s.count} soal, ${minutes(s.seconds)}</span></span></button>`).join('')}</div>
    <p class="hint">Di sini skor adalah persentase benar. UTBK asli memakai penilaian IRT.</p>`;
  box.querySelector('#full').addEventListener('click', () => start(SUBTESTS.map(s => s.id)));
  box.querySelectorAll('[data-sub]').forEach(b => b.addEventListener('click', () => start([b.dataset.sub])));
}});
