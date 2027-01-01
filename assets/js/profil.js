import {mountShell} from './shell.js';
import {account, setAccount} from './progress.js';
import {PATHS, pathFor} from './lessons.js';
import {url} from './paths.js';
import {toast} from './polish.js';
import * as prefs from './prefs.js';
import {installPanel} from './pasang.js';
import {firebaseConfig} from './firebase-config.js';

mountShell('profil');
const $ = sel => document.querySelector(sel);
const user = account();
const form = $('#bio');
const bio = () => user?.bio ?? prefs.get('sl_bio', {});
function paintHead(info) {
  const name = info.name || user?.name || 'Tamu';
  $('#avatar').textContent = name[0].toUpperCase();
  $('#sub').textContent = user?.email ?? 'Belum masuk akun';
}

function paintGoal() {
  const path = pathFor(prefs.get('sl_path', null), user?.kelas);
  const goal = $('#goal');
  goal.innerHTML = (path ? '' : '<option value="" selected disabled>Pilih tujuan</option>') + Object.entries(PATHS)
    .map(([key, p]) => `<option value="${key}"${key === path ? ' selected' : ''}>${p.name}</option>`).join('');
}

$('#goal').addEventListener('change', e => {
  prefs.set('sl_path', e.target.value);
  paintGoal();
  toast(`Tujuan diganti: ${PATHS[e.target.value].name}`);
});

for (const [key, value] of Object.entries(bio())) if (form.elements[key]) form.elements[key].value = value;
if (user && !form.elements.name.value) form.elements.name.value = user.name;

// Tiap isian disimpan sendiri begitu selesai diubah, tanpa tombol simpan.
function saveBio() {
  const info = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
  prefs.set('sl_bio', info);
  if (user) {
    const name = info.name || user.name;
    setAccount({...account(), name, bio: info});
    Object.assign(user, {name, bio: info});
    if (firebaseConfig) import('./auth.js').then(auth => auth.saveProfile(info)).catch(console.warn);
  }
  paintHead(info);
  toast('Tersimpan');
}
form.addEventListener('change', e => { if (e.target.id !== 'goal') saveBio(); });
form.addEventListener('submit', e => e.preventDefault());
form.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) e.target.blur(); });

$('#where').textContent = user ? `Tersimpan di akun ${user.email}.` : 'Tersimpan di browser ini. Masuk supaya tersimpan di akun.';
$('#session').innerHTML = user ? '<button type="button" class="pill ghost" id="logout">Keluar</button>'
  : `<a class="pill solid" href="${url('pages/login.html')}">Masuk</a>`;
$('#logout')?.addEventListener('click', async () => {
  const auth = await import('./auth.js');
  if (await auth.logout()) location.href = url('index.html');
});
paintHead(bio());
paintGoal();
installPanel(document.querySelector('.profile').appendChild(Object.assign(document.createElement('section'), {className: 'panel install'})));
