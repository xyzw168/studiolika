import {apply, today} from './progress.js';
import {score} from './quiz-score.js';
import {mountShell} from './shell.js';
import {trackTime} from './chapter.js';
import {byId} from './lessons.js';
import {recordAnswers} from './library.js';
import {ask as confirmBox} from './polish.js';
import {calm, confetti, countUp, swipe} from './motion.js';

const typeset = el => window.MathJax?.typesetPromise?.([el]);
const clock = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

// Satu mesin untuk kuis materi dan try out. exam: jawaban bisa diganti, dibahas di akhir.
export function runQuiz(box, {id, questions, exam = false, seconds = 0, onDone}) {
  const list = questions;
  const answers = [], doubt = new Set();
  const ends = seconds ? Date.now() + seconds * 1000 : 0;
  const began = Date.now();
  let at = 0, over = false, timer = 0;
  const note = document.querySelector('#result');
  if (note) note.textContent = '';
  const remember = indexes => recordAnswers(indexes.filter(i => list[i].from)
    .map(i => ({from: list[i].from, q: list[i].q, ok: answers[i] === list[i].k})));
  const locked = i => !exam && answers[i] !== undefined;

  box.onquizkey = e => {
    if (over) return;
    if (e.key === 'ArrowRight') go(at + 1);
    else if (e.key === 'ArrowLeft') go(at - 1);
    else box.querySelector(`.choice[data-j="${'12345'.indexOf(e.key)}"]`)?.click();
  };

  function go(i) {
    if (i < 0 || i >= list.length) return;
    const way = Math.sign(i - at);
    at = i;
    show();
    if (way && !calm()) box.querySelector('.question').animate?.([{opacity: 0, translate: `${way * 32}px 0`}, {opacity: 1, translate: '0 0'}], {duration: 260, easing: 'ease-out'});
  }

  function show() {
    const item = list[at], mine = answers[at];
    box.innerHTML = `
      <div class="steps"><span><span>Soal ${at + 1} dari ${list.length}</span><time></time></span>
        <span class="bar"><b style="width:${answers.filter(a => a !== undefined).length / list.length * 100}%"></b></span></div>
      <div class="map" role="group" aria-label="Nomor soal">${list.map((q, i) => {
        const state = locked(i) ? (answers[i] === q.k ? 'right' : 'wrong') : answers[i] !== undefined ? 'filled' : '';
        return `<button type="button" data-i="${i}" class="${state}${doubt.has(i) ? ' doubt' : ''}"${i === at ? ' aria-current="step"' : ''}>${i + 1}</button>`;
      }).join('')}</div>
      <div class="panel question">
        ${item.group ? `<small class="group">${item.group}</small>` : ''}
        <div class="ask">${item.q}</div>
        ${item.o.map((text, j) => {
          let tone = '';
          if (locked(at)) tone = j === item.k ? ' answer-key' : j === mine ? ' miss' : '';
          else if (j === mine) tone = ' picked';
          return `<button type="button" class="choice${tone}" data-j="${j}" aria-pressed="${j === mine}"${locked(at) ? ' disabled' : ''}><kbd>${'ABCDE'[j]}</kbd><span>${text}</span></button>`;
        }).join('')}
        <div class="why" role="status">${locked(at) ? `<strong>${mine === item.k ? 'Benar!' : 'Belum tepat.'}</strong> ${item.why}` : ''}</div>
      </div>
      <div class="row nav">
        <button type="button" class="pill ghost" id="prev"${at ? '' : ' disabled'}>Sebelumnya</button>
        <button type="button" class="pill ghost" id="mark" aria-pressed="${doubt.has(at)}">${doubt.has(at) ? 'Batal ragu' : 'Ragu-ragu'}</button>
        <button type="button" class="pill solid" id="next">${at + 1 < list.length ? 'Soal berikutnya' : 'Selesai'}</button>
      </div>
      ${exam ? '<button type="button" class="link" id="end">Kumpulkan sekarang</button>' : ''}`;
    box.querySelectorAll('.choice').forEach(b => b.addEventListener('click', () => pick(Number(b.dataset.j))));
    box.querySelectorAll('.map button').forEach(b => b.addEventListener('click', () => go(Number(b.dataset.i))));
    swipe(box.querySelector('.question'), way => go(at - way));
    box.querySelector('#prev').addEventListener('click', () => go(at - 1));
    box.querySelector('#mark').addEventListener('click', () => { doubt.has(at) ? doubt.delete(at) : doubt.add(at); show(); });
    box.querySelector('#next').addEventListener('click', () => at + 1 < list.length ? go(at + 1) : ask());
    box.querySelector('#end')?.addEventListener('click', ask);
    tick();
    typeset(box);
  }

  function pick(j) {
    if (locked(at)) return;
    answers[at] = j;
    if (!exam) remember([at]);
    show();
    box.querySelector(exam ? `.choice[data-j="${j}"]` : '#next').focus({preventScroll: true});
  }

  async function ask() {
    const empty = list.filter((q, i) => answers[i] === undefined).length;
    if (empty && !await confirmBox(`${empty} soal belum dijawab. Kumpulkan sekarang?`, 'Kumpulkan')) return;
    if (!over) finish();
  }

  function tick() {
    if (over) return;
    const left = Math.ceil((ends - Date.now()) / 1000);
    const el = box.querySelector('time');
    if (el) el.textContent = ends ? `Sisa ${clock(Math.max(0, left))}` : clock(Math.floor((Date.now() - began) / 1000));
    if (ends && left <= 0) finish();
  }

  function finish() {
    over = true;
    clearInterval(timer);
    remember(list.map((_, i) => i));
    const value = score(answers, list.map(q => q.k));
    const missed = list.filter((q, i) => answers[i] !== q.k);
    const groups = [...new Set(list.map(q => q.group).filter(Boolean))].map(name => {
      const mine = list.map((q, i) => [q, i]).filter(([q]) => q.group === name);
      return [name, mine.filter(([q, i]) => answers[i] === q.k).length, mine.length];
    });
    if (id) apply({type: 'quiz', result: {id, score: value, at: new Date().toISOString(), date: today()}});
    box.innerHTML = `
      <div class="panel done">
        <div class="dial" style="--p:${value}"><div><strong>${value}</strong><small>skor</small></div></div>
        <p>${list.length - missed.length} dari ${list.length} benar${id ? '' : ' (latihan ulang, tidak dicatat)'}.</p>
        <p class="used">Waktu: ${clock(Math.round((Date.now() - began) / 1000))}</p>
        <div class="row">
          ${missed.length ? '<button type="button" class="pill solid" id="redo">Ulangi yang salah</button>' : ''}
          <button type="button" class="pill ghost" id="again">Ulangi semua</button>
        </div>
      </div>
      ${groups.length ? `<div class="panel groups"><h2>Per subtes</h2>${groups.map(([n, ok, all]) =>
        `<div><span>${n}</span><strong>${ok}/${all}</strong><span class="bar"><b style="width:${ok / all * 100}%"></b></span></div>`).join('')}</div>` : ''}
      <h2>Pembahasan</h2>
      ${list.map((q, i) => `
        <details class="review ${answers[i] === q.k ? 'right' : 'wrong'}">
          <summary><b>${i + 1}</b><div>${q.q}</div></summary>
          <p>Jawabanmu: ${answers[i] === undefined ? 'kosong' : q.o[answers[i]]}</p>
          <p>Jawaban benar: ${q.o[q.k]}</p>
          <div>${q.why}</div>
        </details>`).join('')}`;
    // Ulangan soal salah tidak dicatat, supaya skor tidak menipu.
    box.querySelector('#redo')?.addEventListener('click', () => runQuiz(box, {questions: missed}));
    box.querySelector('#again').addEventListener('click', () => runQuiz(box, {id, questions: list, exam, seconds, onDone}));
    typeset(box);
    scrollTo(0, 0);
    countUp(box.querySelector('.done .dial strong'));
    if (value >= 70) confetti();
    onDone?.(value);
  }

  if (ends) timer = setInterval(tick, 500);
  else timer = setInterval(tick, 1000);
  show();
  return {get running() { return !over; }};
}

let listening = false;
export function quizKeys(box) {
  if (listening) return;
  listening = true;
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
    box.onquizkey?.(e);
  });
}

// Halaman kuis satu materi: pilih mode, lalu kerjakan.
export function quizPage(id, base = '../../') {
  mountShell('tryout', base);
  trackTime();
  const box = document.querySelector('#quiz');
  const result = document.querySelector('#result');
  const lesson = byId(id);
  const questions = lesson.quiz.map(q => ({...q, from: id}));
  quizKeys(box);
  const onDone = value => {
    result.textContent = value >= 70 ? 'Mantap, materi ini lulus kuis.' : 'Skor 70 ke atas untuk lulus. Coba lagi, ya.';
    result.focus({preventScroll: true});
  };
  box.innerHTML = `
    <div class="panel start">
      <p>${lesson.quiz.length} soal. Pilih cara mengerjakan.</p>
      <button type="button" class="mode" data-exam="0"><strong>Latihan</strong><span>Langsung dibahas tiap soal</span></button>
      <button type="button" class="mode" data-exam="1"><strong>Ujian</strong><span>Pakai waktu, dibahas di akhir</span></button>
    </div>`;
  box.querySelectorAll('.mode').forEach(b => b.addEventListener('click', () => {
    const exam = b.dataset.exam === '1';
    runQuiz(box, {id, questions, exam, seconds: exam ? lesson.quiz.length * 75 : 0, onDone});
  }));
}
