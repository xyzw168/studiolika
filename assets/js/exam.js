// Mesin try out berwaktu untuk UTBK dan TKA: tiap bagian punya waktu sendiri dan tidak bisa dibuka lagi.
// Latihan Cepat memakai separuh soal dan separuh waktu.
import {mountShell} from './shell.js';
import {read, apply, today} from './progress.js';
import {trackTime} from './chapter.js';
import {recordAnswers} from './library.js';
import {ask} from './polish.js';
import {get, set} from './prefs.js';
import {url} from './paths.js';
import {account} from './progress.js';

export const minutes = s => `${String(s / 60).replace('.', ',')} menit`;

// intro(box, {full, single}) menggambar layar awal milik tiap ujian.
// result(box, data), kalau ada, menggambar hasil milik ujian itu; riwayatnya diurus sendiri di intro.
export function runExam({save: SAVE, quizId, word, subs, bank, title, subtitle, intro: paintIntro, result}) {
mountShell('tryout');
trackTime();
const box = document.querySelector('#quiz');
const clock = s => [Math.floor(s / 60), s % 60].map(n => String(n).padStart(2, '0')).join(':');
// Nomor peserta hanya hiasan, dibuat sekali per perangkat.
const number = get('sl_nomor', null) ?? `SL-${String(Math.floor(Math.random() * 1e6)).padStart(6, '0')}`;
set('sl_nomor', number);
const who = account()?.name || get('sl_bio', {}).name || 'Peserta';
let listOpen = false;
const typeset = () => window.MathJax?.typesetPromise?.([box]);
const half = () => run?.mode === 'latihan' && run.single === false;
const subtest = id => {
  const s = subs.find(x => x.id === id);
  return half() ? {...s, count: Math.ceil(s.count / 2), seconds: s.seconds / 2} : s;
};
const pick = id => half() ? bank(id).filter((q, i) => i % 2 === 0) : bank(id);
const Word = word === 'subtes' ? 'Subtes' : 'Mapel';
let run = null, timer = 0;

const save = () => set(SAVE, run);
const exam = on => document.body.classList.toggle('exam', on);
const questions = () => pick(run.ids[run.at]);

function intro() {
  run = null;
  exam(false);
  clearInterval(timer);
  const saved = get(SAVE, null);
  const past = result ? [] : read().quizzes.filter(q => q.id === quizId).slice(-5).reverse();
  box.innerHTML = `
    ${saved ? `<div class="panel resume"><div class="to-progress"><div class="dial" style="--p:${Math.round(saved.at / saved.ids.length * 100)}"><div><strong>${Math.round(saved.at / saved.ids.length * 100)}%</strong></div></div>
      <div><h2>Belum selesai</h2><p>${Word} ${saved.at + 1} dari ${saved.ids.length}, ${subs.find(s => s.id === saved.ids[saved.at])?.name ?? ''}. ${saved.ends ? 'Waktunya terus berjalan.' : ''}</p></div></div>
      <div class="row"><button type="button" class="pill solid" id="resume">Lanjutkan</button><button type="button" class="pill ghost" id="drop">Hapus</button></div></div>` : ''}
    <div id="setup" class="view"></div>
    ${past.length ? `<div class="panel"><h2>Hasil sebelumnya</h2>${past.map(q => `<p>${q.date}: skor ${Number(q.score) || 0}</p>`).join('')}</div>` : ''}`;
  paintIntro(box.querySelector('#setup'), {full: chooseMode, single: id => start([id], 'latihan', true)});
  box.querySelector('#resume')?.addEventListener('click', () => { run = saved; exam(true); run.ends ? work() : lobby(); });
  box.querySelector('#drop')?.addEventListener('click', () => { set(SAVE, null); intro(); });
}

function chooseMode(ids) {
  run = null;
  const all = ids.map(subtest);
  const total = all.reduce((a, s) => a + s.seconds, 0), soal = all.reduce((a, s) => a + s.count, 0);
  const fast = all.reduce((a, s) => a + Math.ceil(s.count / 2), 0);
  const card = (mode, tone, name, points) => `<section class="panel mode-card ${tone}"><h2>${name}</h2>
    <ul>${points.map(p => `<li>${p}</li>`).join('')}</ul>
    <button type="button" class="pill solid" data-mode="${mode}">Pilih ${name}</button></section>`;
  box.innerHTML = `
    <div class="mode-head"><button type="button" class="pill ghost" id="quit">Kembali</button><h2>Pilih mode try out</h2></div>
    ${card('asli', 'asli', 'Mode Ujian Asli', [`${soal} soal, ${minutes(total)}.`, `Tiap ${word} boleh dikumpulkan lebih awal. Sisa waktunya hangus.`, `${Word} yang sudah ditutup tidak bisa dibuka lagi.`])}
    ${card('latihan', 'latihan', 'Mode Latihan Cepat', [`Separuh soal dan waktu: ${fast} soal, ${minutes(total / 2)}.`, 'Cocok kalau waktumu terbatas.', 'Skor lebih kasar karena soalnya lebih sedikit.'])}`;
  box.querySelector('#quit').addEventListener('click', intro);
  box.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => start(ids, b.dataset.mode)));
  scrollTo(0, 0);
}

function start(ids, mode, single = false) {
  run = {ids, mode, single, at: 0, no: 0, ends: 0, answers: {}, doubt: {}};
  lobby();
}

// Kerangka layar ujian: bilah atas, identitas peserta, dan isi.
function frame(s, {top, time, list, main, size}) {
  return `
    <div class="cbt" style="--read:${size}px">
      <header class="cbt-top"><span class="cbt-brand">${title}</span>${top}
        <div class="cbt-time"><small>Sisa waktu</small><time>${time}</time></div></header>
      <aside class="cbt-side">
        <div class="cbt-id"><h2>${title}</h2><p>${subtitle}</p><img src="${url('assets/img/maskot.webp')}" width="600" height="600" alt=""></div>
        <div class="cbt-card"><strong class="cbt-who"></strong><small>${number}</small></div>
        <details class="cbt-card cbt-list"${listOpen || matchMedia('(min-width: 861px)').matches ? ' open' : ''}>
          <summary><strong>${s.group}</strong><span>${s.name}</span><small>${Word} ${run.at + 1} dari ${run.ids.length}</small></summary>
          ${list}
        </details>
      </aside>
      ${main}
    </div>`;
}

// Jeda hitung mundur sebelum tiap subtes, lalu waktunya jalan sendiri.
function lobby() {
  exam(true);
  clearInterval(timer);
  const s = subtest(run.ids[run.at]);
  let left = 5;
  listOpen = false;
  save();
  box.innerHTML = frame(s, {top: '<strong>-</strong>', time: clock(s.seconds), size: 17,
    list: '<p class="key"><span class="now">Soal yang sedang dibuka</span><span class="filled">Sudah dijawab</span><span class="doubt">Ragu-ragu</span><span>Belum dijawab</span></p>',
    main: `<section class="cbt-main cbt-wait">
      <p>${s.group}, ${word} ${run.at + 1} dari ${run.ids.length}</p>
      <h2>${s.name}</h2>
      <p class="size">${s.count} soal | ${minutes(s.seconds)}</p>
      <p>Jawaban salah tidak mengurangi nilai. ${Word} yang sudah ditutup tidak bisa dibuka lagi.</p>
      <strong aria-live="polite">${Word} dimulai dalam <span id="count">${left}</span> detik</strong>
      <button type="button" class="cbt-btn" id="quit">Keluar</button>
    </section>`});
  box.querySelector('.cbt-who').textContent = who;
  box.querySelector('#quit').addEventListener('click', () => { intro(); });
  timer = setInterval(() => {
    if (--left > 0) { box.querySelector('#count').textContent = left; return; }
    run.ends = Date.now() + s.seconds * 1000;
    run.no = 0;
    work();
  }, 1000);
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
  const last = run.no + 1 === list.length;
  const size = get('sl_cbt_size', 17);
  const side = box.querySelector('.cbt-side')?.scrollTop ?? 0;
  save();
  box.innerHTML = frame(s, {size, time: '', top: `<strong aria-label="Soal nomor ${run.no + 1}">${run.no + 1}</strong>`,
    list: `<div class="cbt-map">${list.map((_, i) => `<button type="button" data-i="${i}" class="${tone(i)}"${i === run.no ? ' aria-current="step"' : ''}>${i + 1}</button>`).join('')}</div>
      <p class="legend"><span class="filled">Dijawab</span><span class="doubt">Ragu</span><span>Kosong</span></p>
      <button type="button" class="pill ghost" id="close">Akhiri ${word}</button>`,
    main: `<section class="cbt-main">
      <div class="cbt-head"><span>Soal ${run.no + 1} dari ${list.length}</span>
        <span>Huruf pilihan <button type="button" data-size="-1" aria-label="Kecilkan huruf pilihan">A−</button><button type="button" data-size="1" aria-label="Besarkan huruf pilihan">A+</button></span></div>
      <div class="cbt-body">
        ${q.s ? `<div class="stimulus">${q.s}</div>` : ''}
        <div class="ask">${q.q}</div>
        ${q.o.map((t, j) => `<button type="button" class="opt${mine[run.no] === j ? ' picked' : ''}" data-j="${j}" aria-pressed="${mine[run.no] === j}"><kbd>${'ABCDE'[j]}</kbd><span>${t}</span></button>`).join('')}
      </div>
      <div class="cbt-nav">
        <button type="button" class="cbt-btn" id="prev"${run.no ? '' : ' disabled'}>‹ Sebelumnya</button>
        <button type="button" class="cbt-btn ragu" id="mark" aria-pressed="${!!unsure[run.no]}">Ragu-ragu</button>
        <button type="button" class="cbt-btn next" id="next">${last ? `Akhiri ${word}` : 'Soal berikutnya ›'}</button>
      </div>
    </section>`});
  box.querySelector('.cbt-who').textContent = who;
  box.querySelector('.cbt-side').scrollTop = side;
  const redraw = focus => { show(); tick(); if (focus) box.querySelector(focus)?.focus({preventScroll: true}); };
  const move = i => { run.no = i; redraw(); };
  box.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
    mine[run.no] = Number(b.dataset.j);
    redraw(`.opt[data-j="${b.dataset.j}"]`);
  }));
  box.querySelectorAll('.cbt-map button').forEach(b => b.addEventListener('click', () => { listOpen = false; move(Number(b.dataset.i)); }));
  box.querySelectorAll('[data-size]').forEach(b => b.addEventListener('click', () => {
    set('sl_cbt_size', Math.min(23, Math.max(14, size + Number(b.dataset.size) * 2)));
    redraw(`[data-size="${b.dataset.size}"]`);
  }));
  box.querySelector('.cbt-list summary').addEventListener('click', () => { listOpen = !box.querySelector('.cbt-list').open; });
  box.querySelector('#prev').addEventListener('click', () => move(run.no - 1));
  box.querySelector('#next').addEventListener('click', () => last ? confirmClose() : move(run.no + 1));
  box.querySelector('#close').addEventListener('click', confirmClose);
  box.querySelector('#mark').addEventListener('click', () => { unsure[run.no] = !unsure[run.no]; redraw('#mark'); });
  typeset();
}

async function confirmClose() {
  const s = subtest(run.ids[run.at]), at = run.at;
  const empty = s.count - (run.answers[s.id] ?? []).filter(a => a != null).length;
  const yes = await ask(`${empty ? `${empty} soal masih kosong. ` : ''}Akhiri ${s.name}? Sisa waktunya hangus dan bagian ini tidak bisa dibuka lagi.`, 'Akhiri');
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
  const done = run, parts = done.ids.map(id => ({s: subtest(id), list: pick(id), mine: done.answers[id] ?? []}));
  const right = p => p.list.filter((q, i) => p.mine[i] === q.k).length;
  const total = parts.reduce((a, p) => a + p.list.length, 0), ok = parts.reduce((a, p) => a + right(p), 0);
  const value = Math.round(ok / total * 100);
  run = null;
  set(SAVE, null);
  recordAnswers(parts.flatMap(p => p.list.map((q, i) => ({from: q.from, q: q.q, ok: p.mine[i] === q.k})).filter(r => r.from)));
  apply({type: 'quiz', result: {id: quizId, score: value, at: new Date().toISOString(), date: today()}});
  const summary = `
    <div class="panel done"><div class="dial" style="--p:${value}"><div><strong>${value}</strong><small>% benar</small></div></div>
      <p>${ok} dari ${total} benar.</p>
      <div class="row"><button type="button" class="pill solid" id="again">Kembali ke awal</button><a class="pill ghost" href="${url('pages/tryout.html')}">Menu latihan</a></div></div>
    <div class="panel groups"><h2>Per ${word}</h2>${parts.map(p =>
      `<div><span>${p.s.name}</span><strong>${right(p)}/${p.list.length}</strong><span class="bar"><b style="width:${right(p) / p.list.length * 100}%"></b></span></div>`).join('')}</div>`;
  box.innerHTML = `
    <div id="summary" class="view">${result ? '' : summary}</div>
    <h2>Pembahasan</h2>
    ${parts.map(p => `<details class="panel part"><summary>${p.s.name}</summary>${p.list.map((q, i) => `
      <details class="review ${p.mine[i] === q.k ? 'right' : 'wrong'}"><summary><b>${i + 1}</b><div>${q.q}</div></summary>
        ${q.s ? `<div class="stimulus">${q.s}</div>` : ''}
        <p>Jawabanmu: ${p.mine[i] == null ? 'kosong' : q.o[p.mine[i]]}</p><p>Jawaban benar: ${q.o[q.k]}</p><div>${q.why}</div></details>`).join('')}</details>`).join('')}`;
  if (result) result(box.querySelector('#summary'), {done, parts, ok, total, number, again: intro});
  else box.querySelector('#again').addEventListener('click', intro);
  typeset();
  scrollTo(0, 0);
}

// Papan ketik: A sampai E atau 1 sampai 5 memilih jawaban, panah kiri dan kanan pindah soal.
addEventListener('keydown', e => {
  if (!run?.ends || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || e.target.matches('input, textarea, select')) return;
  const key = e.key.toLowerCase();
  const pickAt = key.length === 1 ? Math.max('abcde'.indexOf(key), '12345'.indexOf(key)) : -1;
  if (pickAt >= 0) box.querySelector(`.opt[data-j="${pickAt}"]`)?.click();
  else if (key === 'arrowleft') box.querySelector('#prev')?.click();
  else if (key === 'arrowright' && run.no + 1 < questions().length) box.querySelector('#next')?.click();
  else return;
  e.preventDefault();
});
addEventListener('beforeunload', e => { if (run?.ends) e.preventDefault(); });
intro();
}
