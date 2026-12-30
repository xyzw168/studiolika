import {mountShell} from './shell.js';
import {account, setAccount} from './progress.js';
import {PATHS, RUMPUN, pathFor} from './lessons.js';
import {TONES} from './ui.js';
import {icon} from './icons.js';
import {url} from './paths.js';
import {toast} from './polish.js';
import * as prefs from './prefs.js';
import {firebaseConfig} from './firebase-config.js';

mountShell('profil');
const $ = sel => document.querySelector(sel);
const user = account();
const form = $('#bio');
const bio = () => user?.bio ?? prefs.get('sl_bio', {});
const WHY = {'10': 'Belajar mapel kelas 10', '11': 'Belajar mapel kelas 11', '12': 'Lulus SMA', snbt: 'Masuk PTN', skd: 'Tes CPNS', kuliah: 'Matkul kuliah'};

function paintHead(info) {
  const name = info.name || user?.name || 'Tamu';
  $('#who').textContent = name;
  $('#avatar').textContent = name[0].toUpperCase();
}

function paintGoals() {
  const path = pathFor(prefs.get('sl_path', null), user?.kelas);
  $('#now').textContent = path ? `Sekarang: ${PATHS[path].name}. ${WHY[path]}.` : 'Belum pilih tujuan.';
  $('#goals').innerHTML = Object.entries(PATHS).map(([key, p], i) => `<button type="button" class="folder ${TONES[i % TONES.length]}${key === path ? ' mine' : ''}" data-key="${key}" aria-pressed="${key === path}">
    <span class="paper"><span class="ic">${icon(key === path ? 'target' : 'cap', true)}</span></span><span class="front"><h3>${p.name}</h3><span>${key === path ? 'Dipilih' : WHY[key]}</span></span></button>`).join('');
  $('#rumpunbox').hidden = path !== 'kuliah';
  const chosen = prefs.get('sl_rumpun', null);
  $('#rumpun').innerHTML = Object.keys(RUMPUN).filter(r => r !== 'Wajib umum')
    .map(r => `<button type="button" data-rumpun="${r}" aria-pressed="${r === chosen}">${r}</button>`).join('');
}

$('#goals').addEventListener('click', e => {
  const key = e.target.closest('[data-key]')?.dataset.key;
  if (!key) return;
  prefs.set('sl_path', key);
  paintGoals();
  $(`[data-key="${key}"]`).focus({preventScroll: true});
  toast(`Tujuan diganti: ${PATHS[key].name}`);
});
$('#rumpun').addEventListener('click', e => {
  const r = e.target.dataset.rumpun;
  if (!r) return;
  prefs.set('sl_rumpun', r);
  paintGoals();
  toast('Rumpun disimpan');
});

for (const [key, value] of Object.entries(bio())) if (form.elements[key]) form.elements[key].value = value;
form.addEventListener('submit', async e => {
  e.preventDefault();
  const info = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
  prefs.set('sl_bio', info);
  if (user) {
    setAccount({...account(), bio: info});
    user.bio = info;
    if (firebaseConfig) import('./auth.js').then(auth => auth.saveProfile(info)).catch(console.warn);
  }
  paintHead(info);
  toast('Biodata disimpan');
});

$('#where').textContent = user ? `Tersimpan di akun ${user.email}.` : 'Tersimpan di browser ini. Masuk supaya tersimpan di akun.';
$('#session').innerHTML = user ? '<button type="button" class="pill ghost" id="logout">Keluar</button>'
  : `<a class="pill solid" href="${url('pages/login.html')}">Masuk</a>`;
$('#logout')?.addEventListener('click', async () => {
  const auth = await import('./auth.js');
  if (await auth.logout()) location.href = url('index.html');
});
paintHead(bio());
paintGoals();
