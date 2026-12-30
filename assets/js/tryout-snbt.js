// Simulasi UTBK: subtes dikerjakan berurutan, tiap subtes punya waktu sendiri dan tidak bisa dibuka lagi.
import {mountShell} from './shell.js';
import {read, apply, today} from './progress.js';
import {trackTime} from './chapter.js';
import {recordAnswers} from './library.js';
import {ask} from './polish.js';
import {get, set} from './prefs.js';
import {url} from './paths.js';
import {SUBTESTS, bank} from './utbk-data.js';

mountShell('tryout');
trackTime();
const box = document.querySelector('#quiz');
const SAVE = 'sl_utbk';
const clock = s => [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(n => String(n).padStart(2, '0')).join(':');
const minutes = s => `${String(s / 60).replace('.', ',')} menit`;
const typeset = () => window.MathJax?.typesetPromise?.([box]);
const subtest = id => SUBTESTS.find(s => s.id === id);
let run = null, timer = 0;

const save = () => set(SAVE, run);
const exam = on => document.body.classList.toggle('exam', on);
const questions = () => bank(run.ids[run.at]);

function intro() {
  run = null;
  exam(false);
  clearInterval(timer);
  const saved = get(SAVE, null);
  const past = read().quizzes.filter(q => q.id === 'snbt-tryout').slice(-5).reverse();
  box.innerHTML = `
    ${saved ? `<div class="panel resume"><p><strong>Ada simulasi yang belum selesai.</strong> Waktu subtesnya terus berjalan.</p>
      <div class="row"><button type="button" class="pill solid" id="resume">Lanjutkan</button><button type="button" class="pill ghost" id="drop">Hapus</button></div></div>` : ''}
    <div class="panel start">
      <p>160 soal, 195 menit, 7 subtes. Soal buatan Studiolika mengikuti pola UTBK, bukan soal resmi.</p>
      <button type="button" class="pill solid" id="full">Mulai simulasi lengkap</button>
    </div>
    <h2>Atau latih satu subtes</h2>
    <div class="folders">${SUBTESTS.map((s, i) => `<button type="button" class="folder ${['pink', 'green', 'lilac', 'peach'][i % 4]}" data-sub="${s.id}">
      <span class="paper"></span><span class="front"><h3>${s.name}</h3><span>${s.count} soal, ${minutes(s.seconds)}</span></span></button>`).join('')}</div>
    <p class="hint">Di sini skor adalah persentase benar. UTBK asli memakai penilaian IRT.</p>
    ${past.length ? `<div class="panel"><h2>Hasil sebelumnya</h2>${past.map(q => `<p>${q.date}: skor ${Number(q.score) || 0}</p>`).join('')}</div>` : ''}`;
  box.querySelector('#full').addEventListener('click', () => start(SUBTESTS.map(s => s.id)));
  box.querySelectorAll('[data-sub]').forEach(b => b.addEventListener('click', () => start([b.dataset.sub])));
  box.querySelector('#resume')?.addEventListener('click', () => { run = saved; exam(true); run.ends ? work() : lobby(); });
  box.querySelector('#drop')?.addEventListener('click', () => { set(SAVE, null); intro(); });
}

function start(ids) {
  run = {ids, at: 0, no: 0, ends: 0, answers: {}, doubt: {}};
  lobby();
}

// Layar jeda sebelum tiap subtes; waktu baru jalan setelah tombol ditekan.
function lobby() {
  exam(true);
  clearInterval(timer);
  const s = subtest(run.ids[run.at]);
  save();
  box.innerHTML = `
    <div class="panel lobby">
      <small>${s.group}, subtes ${run.at + 1} dari ${run.ids.length}</small>
      <h2>${s.name}</h2>
      <p>${s.count} soal, ${minutes(s.seconds)}.</p>
      <ul><li>Waktu habis, subtes otomatis ditutup.</li><li>Subtes yang sudah ditutup tidak bisa dibuka lagi.</li><li>Jawaban salah tidak mengurangi nilai.</li></ul>
      <div class="row"><button type="button" class="pill solid" id="go">Mulai subtes</button><button type="button" class="pill ghost" id="quit">Keluar</button></div>
    </div>`;
  box.querySelector('#go').addEventListener('click', () => { run.ends = Date.now() + s.seconds * 1000; run.no = 0; work(); });
  box.querySelector('#quit').addEventListener('click', intro);
  scrollTo(0, 0);
}

function work() {
  clearInterval(timer);
  timer = setInterval(tick, 500);
  show();
  tick();
}

function tick() {
  if (!run?.ends) return;
  const left = Math.max(0, Math.ceil((run.ends - Date.now()) / 1000));
  const el = box.querySelector('time');
  if (el) { el.textContent = clock(left); el.classList.toggle('low', left <= 60); }
  if (!left) close();
}

function show() {
  const s = subtest(run.ids[run.at]), list = questions(), q = list[run.no];
  const mine = (run.answers[s.id] ??= []), unsure = (run.doubt[s.id] ??= []);
  const tone = i => unsure[i] ? 'doubt' : mine[i] != null ? 'filled' : '';
  save();
  box.innerHTML = `
    <header class="cbt-top"><div><small>Subtes ${run.at + 1} dari ${run.ids.length}</small><strong>${s.name}</strong></div>
      <div class="cbt-time"><small>Sisa waktu</small><time></time></div></header>
    <div class="cbt">
      <section class="panel question">
        <p class="cbt-no">Soal nomor ${run.no + 1}</p>
        ${q.s ? `<div class="stimulus">${q.s}</div>` : ''}
        <div class="ask">${q.q}</div>
        ${q.o.map((t, j) => `<button type="button" class="choice${mine[run.no] === j ? ' picked' : ''}" data-j="${j}" aria-pressed="${mine[run.no] === j}"><kbd>${'ABCDE'[j]}</kbd><span>${t}</span></button>`).join('')}
        <div class="cbt-nav">
          <button type="button" class="pill ghost" id="prev"${run.no ? '' : ' disabled'}>Sebelumnya</button>
          <label class="pill ragu"><input type="checkbox" id="mark"${unsure[run.no] ? ' checked' : ''}> Ragu-ragu</label>
          <button type="button" class="pill solid" id="next">${run.no + 1 < list.length ? 'Selanjutnya' : 'Akhiri subtes'}</button>
        </div>
      </section>
      <aside class="panel cbt-side"><h3>Nomor soal</h3>
        <div class="cbt-map">${list.map((_, i) => `<button type="button" data-i="${i}" class="${tone(i)}"${i === run.no ? ' aria-current="step"' : ''}>${i + 1}</button>`).join('')}</div>
        <p class="legend"><span class="filled">Dijawab</span><span class="doubt">Ragu</span><span>Kosong</span></p>
        <button type="button" class="pill ghost" id="close">Akhiri subtes</button>
      </aside>
    </div>`;
  const move = i => { run.no = i; show(); tick(); };
  box.querySelectorAll('.choice').forEach(b => b.addEventListener('click', () => {
    mine[run.no] = Number(b.dataset.j);
    show(); tick();
    box.querySelector(`.choice[data-j="${b.dataset.j}"]`).focus({preventScroll: true});
  }));
  box.querySelectorAll('.cbt-map button').forEach(b => b.addEventListener('click', () => move(Number(b.dataset.i))));
  box.querySelector('#prev').addEventListener('click', () => move(run.no - 1));
  box.querySelector('#next').addEventListener('click', () => run.no + 1 < list.length ? move(run.no + 1) : confirmClose());
  box.querySelector('#close').addEventListener('click', confirmClose);
  box.querySelector('#mark').addEventListener('change', e => { unsure[run.no] = e.target.checked; show(); tick(); });
  typeset();
}

async function confirmClose() {
  const s = subtest(run.ids[run.at]), at = run.at;
  const empty = s.count - (run.answers[s.id] ?? []).filter(a => a != null).length;
  const yes = await ask(`${empty ? `${empty} soal masih kosong. ` : ''}Akhiri ${s.name}? Subtes ini tidak bisa dibuka lagi.`, 'Akhiri');
  if (yes && run?.at === at && run.ends) close();
}

function close() {
  clearInterval(timer);
  document.querySelector('dialog[open]:not(.search)')?.close();
  run.ends = 0;
  if (++run.at < run.ids.length) return lobby();
  finish();
}

function finish() {
  exam(false);
  const done = run, parts = done.ids.map(id => ({s: subtest(id), list: bank(id), mine: done.answers[id] ?? []}));
  const right = p => p.list.filter((q, i) => p.mine[i] === q.k).length;
  const total = parts.reduce((a, p) => a + p.list.length, 0), ok = parts.reduce((a, p) => a + right(p), 0);
  const value = Math.round(ok / total * 100);
  run = null;
  set(SAVE, null);
  recordAnswers(parts.flatMap(p => p.list.map((q, i) => ({from: q.from, q: q.q, ok: p.mine[i] === q.k})).filter(r => r.from)));
  apply({type: 'quiz', result: {id: 'snbt-tryout', score: value, at: new Date().toISOString(), date: today()}});
  box.innerHTML = `
    <div class="panel done"><div class="dial" style="--p:${value}"><div><strong>${value}</strong><small>% benar</small></div></div>
      <p>${ok} dari ${total} benar.</p>
      <div class="row"><button type="button" class="pill solid" id="again">Kembali ke awal</button><a class="pill ghost" href="${url('pages/tryout.html')}">Menu latihan</a></div></div>
    <div class="panel groups"><h2>Per subtes</h2>${parts.map(p =>
      `<div><span>${p.s.name}</span><strong>${right(p)}/${p.list.length}</strong><span class="bar"><b style="width:${right(p) / p.list.length * 100}%"></b></span></div>`).join('')}</div>
    <h2>Pembahasan</h2>
    ${parts.map(p => `<details class="panel part"><summary>${p.s.name}</summary>${p.list.map((q, i) => `
      <details class="review ${p.mine[i] === q.k ? 'right' : 'wrong'}"><summary><b>${i + 1}</b><div>${q.q}</div></summary>
        ${q.s ? `<div class="stimulus">${q.s}</div>` : ''}
        <p>Jawabanmu: ${p.mine[i] == null ? 'kosong' : q.o[p.mine[i]]}</p><p>Jawaban benar: ${q.o[q.k]}</p><div>${q.why}</div></details>`).join('')}</details>`).join('')}`;
  box.querySelector('#again').addEventListener('click', intro);
  typeset();
  scrollTo(0, 0);
}

addEventListener('beforeunload', e => { if (run?.ends) e.preventDefault(); });
intro();
