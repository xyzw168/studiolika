import {mountShell} from './shell.js';
import {byId} from './lessons.js';
import {known, setKnown} from './prefs.js';
import {trackTime} from './chapter.js';
import {swipe, confetti} from './motion.js';

mountShell('tryout');
const lesson = byId(new URLSearchParams(location.search).get('id')) ?? byId('mtk10-bab1');
const id = lesson.id;
const cards = lesson.cards;
const $ = sel => document.querySelector(sel);
document.querySelector('h1').textContent = `Kartu hafalan: ${lesson.title}`;
$('#source').href = lesson.href;

const all = () => cards.map((_, i) => i);
let queue = all().filter(i => !known(id).includes(i));
let flipped = false;

$('#card').innerHTML = `<span class="face ask-side"><small>Pertanyaan</small><span></span><small>Ketuk untuk balik</small></span>
  <span class="face answer-side"><small>Jawaban</small><span></span><small>Geser kanan kalau hafal</small></span>`;
const faces = document.querySelectorAll('#card .face > span');
let shown;

function draw() {
  $('#count').textContent = `${known(id).length} dari ${cards.length} hafal`;
  $('#meter').style.width = `${known(id).length / cards.length * 100}%`;
  const empty = !queue.length;
  $('#card').hidden = empty;
  $('#answer').hidden = empty;
  $('#finished').hidden = !empty;
  if (empty) return;
  if (shown !== queue[0]) {
    shown = queue[0];
    const [front, back] = cards[shown];
    faces[0].innerHTML = front;
    faces[1].innerHTML = back;
    window.MathJax?.typesetPromise?.([$('#card')]);
  }
  $('#card').classList.toggle('flipped', flipped);
  const [front, back] = document.querySelectorAll('#card .face');
  front.setAttribute('aria-hidden', flipped);
  back.setAttribute('aria-hidden', !flipped);
}
function grade(ok) {
  if (!queue.length) return;
  const i = queue.shift();
  if (ok) setKnown(id, [...new Set([...known(id), i])]);
  else queue.push(i);
  flipped = false;
  // Kartu baru masuk tanpa memutar balik, supaya jawabannya tidak terintip.
  const card = $('#card');
  card.classList.add('still');
  shown = undefined;
  draw();
  void card.offsetWidth;
  card.classList.remove('still');
  card.animate?.([{opacity: 0, translate: `${ok ? -40 : 40}px 0`}, {opacity: 1, translate: '0 0'}], {duration: 240, easing: 'ease-out'});
  if (!queue.length) confetti();
}
trackTime();
let swiped = 0;
$('#card').addEventListener('click', () => {
  if (Date.now() - swiped < 300) return;
  flipped = !flipped;
  draw();
});
swipe($('#card'), way => { swiped = Date.now(); grade(way > 0); });
$('#yes').addEventListener('click', () => grade(true));
$('#no').addEventListener('click', () => grade(false));
$('#reset').addEventListener('click', () => { setKnown(id, []); queue = all(); flipped = false; shown = undefined; draw(); });
draw();
addEventListener('keydown', e => {
  if (document.querySelector('dialog[open]') || e.ctrlKey || e.metaKey) return;
  if (e.key === 'ArrowRight') grade(true);
  if (e.key === 'ArrowLeft') grade(false);
});
