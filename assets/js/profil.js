import {mountShell} from './shell.js';
import {account, setAccount} from './progress.js';
import {PATHS, pathFor} from './lessons.js';
import {url} from './paths.js';
import {toast} from './polish.js';
import * as prefs from './prefs.js';
import {firebaseConfig} from './firebase-config.js';

mountShell('profil');
const $ = sel => document.querySelector(sel);
const user = account();
const form = $('#bio');
const bio = () => user?.bio ?? prefs.get('sl_bio', {});
function paintHead(info) {
  const name = info.name || user?.name || 'Tamu';
  $('#who').textContent = name;
  $('#avatar').textContent = name[0].toUpperCase();
  $('#sub').textContent = [info.school, user?.email].filter(Boolean).join(', ') || 'Belum masuk akun';
}

function paintGoal() {
  const path = pathFor(prefs.get('sl_path', null), user?.kelas);
  const goal = $('#goal');
  goal.innerHTML = (path ? '' : '<option value="" selected disabled>Pilih tujuan</option>') + Object.entries(PATHS)
    .map(([key, p]) => `<option value="${key}"${key === path ? ' selected' : ''}>${p.name}${key === 'kuliah' ? `, ${p.note}` : ''}</option>`).join('');
  $('#open').hidden = !path;
  if (path) $('#open').href = `${url('pages/materi.html')}?jalur=${path}`;
}

$('#goal').addEventListener('change', e => {
  prefs.set('sl_path', e.target.value);
  paintGoal();
  toast(`Tujuan diganti: ${PATHS[e.target.value].name}`);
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
paintGoal();
