// Alat baca di halaman materi: tandai, ukuran huruf, mode fokus, catatan, dan garis kemajuan.
import {marks, toggleMark, notes, setNote} from './library.js';
import {get, set} from './prefs.js';
import {toast} from './polish.js';

export function studyTools(id, article) {
  const bar = document.createElement('div');
  bar.className = 'readbar';
  bar.innerHTML = `<button type="button" class="chip" data-do="mark"></button>
    <button type="button" class="chip" data-do="small" aria-label="Perkecil huruf">A−</button>
    <button type="button" class="chip" data-do="big" aria-label="Perbesar huruf">A+</button>
    <button type="button" class="chip" data-do="focus" aria-pressed="false">Mode baca</button>`;
  article.prepend(bar);

  const note = document.createElement('section');
  note.className = 'panel note';
  note.innerHTML = `<h2><label for="note">Catatanku</label></h2>
    <textarea id="note" rows="5" placeholder="Tulis dengan kata-katamu sendiri. Tersimpan otomatis."></textarea>
    <p class="hint" role="status"></p>`;
  article.append(note);
  const area = note.querySelector('textarea');
  area.value = notes()[id] ?? '';
  area.addEventListener('input', () => {
    setNote(id, area.value);
    note.querySelector('.hint').textContent = 'Tersimpan di browser ini.';
  });

  let size = get('sl_size', 16);
  const paint = () => {
    article.style.setProperty('--read', `${size}px`);
    const on = marks().includes(id);
    const button = bar.querySelector('[data-do="mark"]');
    button.textContent = on ? '★ Ditandai' : '☆ Tandai';
    button.setAttribute('aria-pressed', on);
  };
  bar.addEventListener('click', e => {
    const action = e.target.dataset.do;
    if (action === 'mark') toast(toggleMark(id) ? 'Disimpan ke Koleksi' : 'Dihapus dari Koleksi');
    if (action === 'small' || action === 'big') { size = Math.min(22, Math.max(14, size + (action === 'big' ? 2 : -2))); set('sl_size', size); }
    if (action === 'focus') e.target.setAttribute('aria-pressed', document.body.classList.toggle('reading'));
    paint();
  });
  paint();

  const line = document.createElement('div');
  line.className = 'progressline';
  document.body.append(line);
  const move = () => {
    const room = document.documentElement.scrollHeight - innerHeight;
    line.style.scale = `${room > 0 ? Math.min(1, scrollY / room) : 0} 1`;
  };
  addEventListener('scroll', move, {passive: true});
  move();
}

// Sorot bagian yang sedang dibaca di daftar isi.
export function watchSections(toc, sections) {
  const seen = new Set();
  const watcher = new IntersectionObserver(entries => {
    for (const e of entries) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
    const first = sections.find(s => seen.has(s));
    if (!first) return;
    toc.querySelectorAll('a[href^="#"]').forEach(a => a.classList.toggle('here', a.hash === `#${first.id}`));
  }, {rootMargin: '0px 0px -55% 0px'});
  sections.forEach(s => watcher.observe(s));
}
