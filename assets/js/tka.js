// Menu TKA: simulasi (3 wajib + 2 pilihan) dan materi per mapel.
import {runExam, minutes} from './exam.js';
import {TKA, tkaBank} from './tka-data.js';
import {LESSONS} from './lessons.js';
import {get, set} from './prefs.js';
import {TONES} from './ui.js';

const need = TKA.filter(s => s.group === 'Wajib');
const choice = TKA.filter(s => s.group === 'Pilihan');
const MATERI = ['Bahasa Indonesia', 'Matematika', 'Bahasa Inggris', 'Fisika', 'Kimia', 'Biologi'];

runExam({save: 'sl_tka', quizId: 'tka-tryout', word: 'mapel', subs: TKA, bank: tkaBank,
  title: 'SIMULASI TKA', subtitle: 'Tes Kemampuan Akademik', intro(box, {full: begin, single}) {
  let picked = get('sl_tka_pick', ['mtl', 'fis']).filter(id => choice.some(s => s.id === id)).slice(0, 2);
  box.innerHTML = `
    <div class="panel start">
      <h2>Simulasi lengkap</h2>
      <p>3 mapel wajib dan 2 mapel pilihan. Tiap mapel punya waktu sendiri. Soal latihan buatan Studiolika (pilihan ganda), bukan soal resmi.</p>
      <p><strong>Pilih 2 mapel pilihan</strong></p>
      <div class="tabs" role="group" aria-label="Mapel pilihan">${choice.map(s => `<button type="button" data-pick="${s.id}">${s.name}</button>`).join('')}</div>
      <button type="button" class="pill solid" id="full">Mulai simulasi</button>
    </div>
    <h2>Latih satu mapel</h2>
    <div class="folders">${TKA.map((s, i) => `<button type="button" class="folder ${TONES[i % TONES.length]}" data-sub="${s.id}">
      <span class="paper"></span><span class="front"><h3>${s.name}</h3><span>${s.count} soal, ${minutes(s.seconds)}</span></span></button>`).join('')}</div>
    <h2>Materi</h2>
    ${MATERI.map(name => `<details class="panel part"><summary>${name}</summary><div class="lesson-list">${LESSONS
      .filter(l => ['10', '11', '12'].includes(l.path) && l.subject === name)
      .map(l => `<a class="row-item" href="${l.href}"><span class="name"><strong>${l.title}</strong></span><small>Kelas ${l.path}</small></a>`).join('')}</div></details>`).join('')}`;
  const full = box.querySelector('#full');
  const paint = () => {
    box.querySelectorAll('[data-pick]').forEach(b => b.setAttribute('aria-pressed', picked.includes(b.dataset.pick)));
    full.disabled = picked.length !== 2;
  };
  box.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => {
    const id = b.dataset.pick;
    picked = picked.includes(id) ? picked.filter(x => x !== id) : [...picked, id].slice(-2);
    set('sl_tka_pick', picked);
    paint();
  }));
  full.addEventListener('click', () => begin([...need.map(s => s.id), ...picked]));
  box.querySelectorAll('[data-sub]').forEach(b => b.addEventListener('click', () => single(b.dataset.sub)));
  paint();
}});
