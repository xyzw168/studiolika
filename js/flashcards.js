import {mountShell} from './shell.js';
import {byId} from './lessons.js';
import {known, setKnown} from './prefs.js';
import {trackTime} from './chapter.js';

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

function draw() {
  $('#count').textContent = `${known(id).length} dari ${cards.length} hafal`;
  $('#meter').style.width = `${known(id).length / cards.length * 100}%`;
  const empty = !queue.length;
  $('#card').hidden = empty;
  $('#answer').hidden = empty;
  $('#finished').hidden = !empty;
  if (empty) return;
  const [front, back] = cards[queue[0]];
  $('#card').innerHTML = `<small>${flipped ? 'Jawaban' : 'Pertanyaan'}</small><span>${flipped ? back : front}</span><small>Ketuk untuk balik</small>`;
  $('#card').classList.toggle('flipped', flipped);
  window.MathJax?.typesetPromise?.([$('#card')]);
}
function grade(ok) {
  if (!queue.length) return;
  const i = queue.shift();
  if (ok) setKnown(id, [...new Set([...known(id), i])]);
  else queue.push(i);
  flipped = false;
  draw();
}
trackTime();
$('#card').addEventListener('click', () => {
  flipped = !flipped;
  draw();
  $('#card').animate?.([{transform: 'rotateY(70deg)'}, {transform: 'none'}], {duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 260, easing: 'ease-out'});
});
$('#yes').addEventListener('click', () => grade(true));
$('#no').addEventListener('click', () => grade(false));
$('#reset').addEventListener('click', () => { setKnown(id, []); queue = all(); flipped = false; draw(); });
draw();
addEventListener('keydown', e => {
  if (document.querySelector('dialog[open]') || e.ctrlKey || e.metaKey) return;
  if (e.key === 'ArrowRight') grade(true);
  if (e.key === 'ArrowLeft') grade(false);
});
