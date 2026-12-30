import {mountShell} from './shell.js';
import {apply, applyLater, today} from './progress.js';

mountShell('fokus', '../');
const $ = sel => document.querySelector(sel);
let length = 25 * 60, left = length, running = false, last = 0, pending = 0, timer;

function draw() {
  const s = Math.ceil(left);
  const text = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  $('#time').textContent = text;
  $('#dial').style.setProperty('--p', (1 - left / length) * 100);
  $('#start').textContent = running ? 'Jeda' : left < length && left > 0 ? 'Lanjut' : 'Mulai';
  document.title = running ? `${text} fokus | Studiolika` : 'Fokus | Studiolika';
}
function flush(send = apply) {
  const n = Math.round(pending);
  if (n) send({type: 'seconds', date: today(), n});
  pending = 0;
}
// Dihitung dari jam, jadi tetap tepat walau tab di belakang.
function tick() {
  const now = Date.now();
  const step = Math.min(left, (now - last) / 1000);
  last = now; left -= step; pending += step;
  if (pending >= 30) flush();
  if (left <= 0) { stop(); $('#message').textContent = 'Selesai! Waktunya istirahat sebentar.'; }
  draw();
}
function stop() { running = false; clearInterval(timer); flush(); }

$('#start').addEventListener('click', () => {
  if (running) { tick(); stop(); return draw(); }
  if (left <= 0) left = length;
  running = true; last = Date.now(); $('#message').textContent = '';
  timer = setInterval(tick, 500);
  draw();
});
$('#reset').addEventListener('click', () => { if (running) tick(); stop(); left = length; $('#message').textContent = ''; draw(); });
document.querySelectorAll('[data-min]').forEach(b => b.addEventListener('click', () => {
  if (running) tick();
  stop();
  length = left = Number(b.dataset.min) * 60;
  document.querySelectorAll('[data-min]').forEach(x => {
    x.classList.toggle('solid', x === b); x.classList.toggle('ghost', x !== b); x.setAttribute('aria-pressed', x === b);
  });
  draw();
}));
addEventListener('pagehide', () => { if (running) tick(); flush(applyLater); });
draw();
