import {mountShell} from './shell.js';
import {read} from './progress.js';
import {byId} from './lessons.js';
import {SUBTESTS, bank} from './utbk-data.js';
import {marks, notes, wrong} from './library.js';
import {lessonCards} from './ui.js';
import {runQuiz, quizKeys} from './quiz.js';

mountShell('profil');
const $ = sel => document.querySelector(sel);
const questions = () => wrong().flatMap(x => {
  // Soal try out paket ditandai p01:<subtes>. Teks soal bisa sama antar bacaan, ambil yang pertama.
  const id = x.from.startsWith('p01:') ? x.from.slice(4) : null;
  const source = id ? {quiz: bank(id), title: SUBTESTS.find(s => s.id === id).name} : byId(x.from);
  const q = source?.quiz.find(item => item.q === x.q);
  return q ? [{...q, from: x.from, group: source.title}] : [];
});

function paintWrong() {
  const list = questions();
  $('#quiz').innerHTML = list.length
    ? `<div class="panel start"><p><strong>${list.length} soal</strong> pernah salah. Jawab benar, soalnya hilang dari daftar.</p>
        <button type="button" class="pill solid" id="again">Ulangi sekarang</button></div>`
    : '<div class="panel"><p>Belum ada soal salah. Kerjakan kuis, yang salah terkumpul di sini.</p></div>';
  $('#again')?.addEventListener('click', () => runQuiz($('#quiz'), {questions: list.slice(0, 20)}));
}
quizKeys($('#quiz'));
paintWrong();

const marked = marks().map(byId).filter(Boolean);
$('#marked').innerHTML = lessonCards(read(), marked) || '<p class="hint">Tekan ☆ Tandai di halaman materi untuk menyimpannya di sini.</p>';

const written = Object.entries(notes()).filter(([id]) => byId(id));
$('#notes').replaceChildren(...written.map(([id, text]) => {
  const card = document.createElement('a');
  card.className = 'panel memo';
  card.href = byId(id).href;
  card.append(Object.assign(document.createElement('h3'), {textContent: byId(id).title}),
    Object.assign(document.createElement('p'), {textContent: text}));
  return card;
}));
if (!written.length) $('#notes').innerHTML = '<p class="hint">Catatan yang kamu tulis di halaman materi muncul di sini.</p>';
