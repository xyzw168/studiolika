// Pilihan jalur belajar di menu (Kuliah, Sekolah, SNBT, TKA, SKD Kedinasan, Ujian Mandiri).
// Pilihannya disimpan sebagai tujuan belajar (sl_path), sama seperti di Profil.
import {icon} from './icons.js';
import {url} from './paths.js';
import {account} from './progress.js';
import * as prefs from './prefs.js';

export const JALUR = [
  {name: 'Kuliah', icon: 'cap', tone: 'lilac', paths: {kuliah: 'Matkul umum', tro: 'TRO'}},
  {name: 'Sekolah', icon: 'book', tone: 'green', paths: {10: 'Kelas 10', 11: 'Kelas 11', 12: 'Kelas 12'}},
  {name: 'SNBT', icon: 'target', tone: 'peach', paths: {snbt: 'SNBT'}},
  {name: 'TKA', icon: 'test', tone: 'pink', paths: {tka: 'TKA'}},
  {name: 'SKD Kedinasan', short: 'SKD', icon: 'flag', tone: 'green', paths: {skd: 'SKD'}},
  {name: 'Ujian Mandiri', short: 'Mandiri', icon: 'atom', tone: 'lilac', paths: {um: 'Ujian Mandiri'}},
];

const chosen = () => prefs.get('sl_path', null) ?? account()?.kelas;

export function mountJalur(nav) {
  const now = String(chosen() ?? '');
  const here = JALUR.find(j => Object.hasOwn(j.paths, now));
  const many = j => Object.keys(j.paths).length > 1;
  const face = j => `<span class="jalur-ic ${j.tone}">${icon(j.icon)}</span>`;
  const pick = (key, label, on, inner = '') => `<button type="button" data-jalur="${key}"${on ? ' aria-current="true"' : ''}>${inner}<span>${label}</span></button>`;
  const box = Object.assign(document.createElement('details'), {className: 'jalur'});
  box.innerHTML = `<summary aria-label="Ganti jalur belajar">${here ? face(here) : `<span class="jalur-ic lilac">${icon('grid')}</span>`}
      <span class="jalur-name">${here ? (many(here) ? here.paths[now] : here.short ?? here.name) : 'Pilih jalur'}</span></summary>
    <div class="jalur-list">${JALUR.map(j => many(j)
      ? `<details class="jalur-group"${j === here ? ' open' : ''}><summary>${face(j)}<span>${j.name}</span></summary>
          ${Object.entries(j.paths).map(([key, label]) => pick(key, label, key === now)).join('')}</details>`
      : pick(Object.keys(j.paths)[0], j.name, j === here, face(j))).join('')}</div>`;
  nav.querySelector('.brand').after(box);
  box.addEventListener('click', e => {
    const button = e.target.closest('[data-jalur]');
    if (!button) return;
    prefs.set('sl_path', button.dataset.jalur);
    location.href = url('index.html');
  });
  document.addEventListener('click', e => { if (!box.contains(e.target)) box.open = false; });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !box.open) return;
    box.open = false;
    box.querySelector('summary').focus();
  });
}
