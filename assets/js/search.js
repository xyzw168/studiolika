import {LESSONS, PATHS, quizHref, cardsHref} from './lessons.js';
import {url} from './paths.js';

export function searchDialog(icon) {
  const items = [
    ...LESSONS.flatMap(l => [
      [l.title, `Materi ${PATHS[l.path].name}`, l.href],
      [`Kuis ${l.title}`, 'Latihan', quizHref(l)],
      [`Kartu hafalan ${l.title}`, 'Latihan', cardsHref(l)],
    ]),
    ['Try out SNBT', 'Latihan', 'pages/tryout-snbt.html'],
    ['TKA', 'Simulasi dan materi', 'pages/tka.html'],
    ['Catatan, tanda, dan soal salah', 'Halaman', 'pages/koleksi.html'],
    ['Timer fokus', 'Alat', 'pages/fokus.html'],
    ['Progres dan lencana', 'Halaman', 'pages/tracker.html'],
    ['Semua latihan', 'Halaman', 'pages/tryout.html'],
    ['Profil dan tujuan belajar', 'Halaman', 'pages/profil.html'],
    ['Masuk atau daftar', 'Halaman', 'pages/login.html'],
  ];
  const dialog = document.createElement('dialog');
  dialog.className = 'search';
  dialog.innerHTML = `<form method="dialog"><input type="search" placeholder="Cari bab, kuis, atau alat" aria-label="Cari"><button class="round" aria-label="Tutup">✕</button></form><div class="hits"></div>`;
  document.body.append(dialog);
  const input = dialog.querySelector('input'), hits = dialog.querySelector('.hits');
  const draw = () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    const found = items.filter(([t, k]) => words.every(w => `${t} ${k}`.toLowerCase().includes(w)));
    hits.innerHTML = found.slice(0, 30).map(([t, k, href]) => `<a href="${url(href)}"><span>${t}</span><small>${k}</small></a>`).join('')
      || '<p>Tidak ketemu. Coba kata lain.</p>';
  };
  input.addEventListener('input', draw);
  input.addEventListener('keydown', e => {
    const links = [...hits.querySelectorAll('a')];
    const at = links.findIndex(a => a.ariaSelected === 'true');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!links.length) return;
      const to = (at + (e.key === 'ArrowDown' ? 1 : at < 0 ? 0 : -1) + links.length) % links.length;
      links.forEach((a, i) => { a.ariaSelected = String(i === to); });
      links[to].scrollIntoView({block: 'nearest'});
    }
    if (e.key === 'Enter') { e.preventDefault(); (links[at] ?? links[0])?.click(); }
  });
  const open = () => { if (dialog.open) return; input.value = ''; draw(); dialog.showModal(); input.focus(); };
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); }
  });
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'round find-button';
  button.setAttribute('aria-label', 'Cari (Ctrl+K)');
  button.innerHTML = `${icon('search')}<span>Cari</span><kbd>Ctrl K</kbd>`;
  button.addEventListener('click', open);
  document.querySelector('.actions').prepend(button);
}
