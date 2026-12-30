// Simulasi UTBK.
import {runExam, minutes} from './exam.js';
import {SUBTESTS, bank} from './utbk-data.js';

runExam({save: 'sl_utbk', quizId: 'snbt-tryout', word: 'subtes', subs: SUBTESTS, bank,
  title: 'SIMULASI UTBK', subtitle: 'Seleksi Nasional Berdasarkan Tes', intro(box, {full, single}) {
  box.innerHTML = `
    <div class="panel sim">
      <h2>Pilih jenis simulasi</h2>
      <button type="button" class="sim-full" id="full"><strong>Simulasi Lengkap</strong><span>7 subtes, 160 soal, 195 menit</span></button>
      <p class="hint">Ada dua mode: Ujian Asli dan Latihan Cepat.</p>
      <h3>Latihan per subtes</h3>
      <div class="sim-grid">${SUBTESTS.map(s => `<button type="button" data-sub="${s.id}"><strong>${s.code}</strong><span>${s.name}</span><small>${s.count} soal, ${minutes(s.seconds)}</small></button>`).join('')}</div>
      <p class="hint">Soal buatan Studiolika mengikuti pola UTBK, bukan soal resmi. Skor = persentase benar, bukan IRT.</p>
    </div>`;
  box.querySelector('#full').addEventListener('click', () => full(SUBTESTS.map(s => s.id)));
  box.querySelectorAll('[data-sub]').forEach(b => b.addEventListener('click', () => single(b.dataset.sub)));
}});
