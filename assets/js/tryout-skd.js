// Try out SKD sekolah kedinasan: 110 soal dalam 100 menit, sama seperti susunan aslinya.
import {runExam, minutes} from './exam.js';
import soal from './skd-soal.js';
import {BAGIAN, nilai, lolos} from './skd-score.js';
import {get, set} from './prefs.js';
import {today} from './progress.js';

const SUBS = [
  {id: 'skd', code: 'SKD', name: 'TWK, TIU, dan TKP', group: 'Seleksi Kompetensi Dasar', count: 110, seconds: 6000},
  {id: 'twk', code: 'TWK', name: 'Tes Wawasan Kebangsaan', group: 'Latihan', count: 30, seconds: 1620},
  {id: 'tiu', code: 'TIU', name: 'Tes Intelegensia Umum', group: 'Latihan', count: 35, seconds: 1920},
  {id: 'tkp', code: 'TKP', name: 'Tes Karakteristik Pribadi', group: 'Latihan', count: 45, seconds: 2460},
];
const bank = id => id === 'skd' ? soal : soal.filter(q => q.t === id);

function result(box, {done, parts, again}) {
  const p = parts[0];
  const total = nilai(p.list, p.mine);
  const shown = BAGIAN.filter(b => total[b.id].max);
  const sum = shown.reduce((a, b) => a + total[b.id].got, 0), max = shown.reduce((a, b) => a + total[b.id].max, 0);
  // Ambang batas hanya berlaku untuk ujian penuh 110 soal.
  const whole = p.list.length === soal.length;
  if (whole) set('sl_skd', [{date: today(), sum, ok: lolos(total)}, ...get('sl_skd', [])].slice(0, 5));
  box.innerHTML = `<div class="panel done"><h2>${done.single ? p.s.name : 'Hasil SKD'}</h2>
      <p class="big-score">${sum}</p><p>dari ${max} poin${whole ? `. ${lolos(total) ? 'Semua nilai di atas ambang batas.' : 'Masih ada nilai di bawah ambang batas.'}` : ''}</p>
      <button type="button" class="pill solid" id="again">Kembali ke awal</button></div>
    <div class="panel groups">${shown.map(b => `<div><span>${b.long}</span><strong>${total[b.id].got}/${total[b.id].max}</strong>
      <span class="bar"><b style="width:${total[b.id].got / total[b.id].max * 100}%"></b></span>
      ${whole ? `<small>Ambang ${b.pass}: ${total[b.id].got >= b.pass ? 'lewat' : `kurang ${b.pass - total[b.id].got}`}</small>` : ''}</div>`).join('')}</div>`;
  box.querySelector('#again').addEventListener('click', again);
}

runExam({save: 'sl_skd_run', quizId: 'skd-tryout', word: 'subtes', subs: SUBS, bank, result,
  title: 'TRY OUT SKD', subtitle: 'Sekolah Kedinasan', intro(box, {full, single}) {
    const past = get('sl_skd', []);
    box.innerHTML = `
      <div class="panel start"><h2>Try out SKD lengkap</h2>
        <p>110 soal dalam 100 menit: TWK 30, TIU 35, TKP 45. Nilai ambang 2026: TWK 65, TIU 80, TKP 156.</p>
        <p class="hint">Soal buatan Studiolika, bukan soal resmi. Jalur afirmasi punya ambang berbeda.</p>
        <button type="button" class="pill solid" id="full">Mulai try out</button></div>
      <div class="panel to-subs"><h3>Latihan per bagian</h3>${SUBS.slice(1).map(s => `<button type="button" data-sub="${s.id}"><span><strong>${s.name}</strong><small>${s.count} soal, ${minutes(s.seconds)}</small></span><b>Mulai</b></button>`).join('')}</div>
      ${past.length ? `<div class="panel"><h2>Hasil sebelumnya</h2>${past.map(r => `<p>${r.date}: ${Number(r.sum) || 0} poin, ${r.ok ? 'lewat ambang' : 'belum lewat ambang'}</p>`).join('')}</div>` : ''}`;
    box.querySelector('#full').addEventListener('click', () => full(['skd']));
    box.querySelectorAll('[data-sub]').forEach(b => b.addEventListener('click', () => single(b.dataset.sub)));
  }});
