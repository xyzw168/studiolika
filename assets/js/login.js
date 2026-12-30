import {url} from './paths.js';
import {mountShell} from './shell.js';
import {account} from './progress.js';
import {firebaseConfig} from './firebase-config.js';

mountShell('profil');
const $ = sel => document.querySelector(sel);
const form = $('#auth');
let mode = 'in';

const ERRORS = {
  'auth/invalid-credential': 'Email atau password salah.',
  'auth/email-already-in-use': 'Email ini sudah terdaftar. Pilih Masuk.',
  'auth/weak-password': 'Password minimal 6 karakter.',
  'auth/invalid-email': 'Format email belum benar.',
  'auth/network-request-failed': 'Tidak ada koneksi. Coba lagi.',
  'auth/popup-closed-by-user': 'Jendela Google ditutup sebelum selesai.',
  'auth/popup-blocked': 'Jendela Google diblokir browser. Izinkan pop-up.',
  'auth/too-many-requests': 'Terlalu banyak percobaan. Tunggu sebentar.',
};

async function run(task, success) {
  const buttons = document.querySelectorAll('#forms button');
  buttons.forEach(b => { b.disabled = true; });
  $('#message').textContent = 'Memproses…';
  try {
    await task(await import('./auth.js'));
    if (success) $('#message').textContent = success;
    else location.href = url('index.html');
  } catch (error) {
    console.warn(error);
    $('#message').textContent = ERRORS[error.code] ?? 'Gagal. Coba lagi sebentar.';
  } finally { buttons.forEach(b => { b.disabled = false; }); }
}

const user = account();
if (user) {
  $('#title').textContent = 'Profil';
  $('#forms').hidden = true;
  $('#profile').hidden = false;
  $('#who').textContent = user.name;
  $('#mail').textContent = [user.email, user.kelas && (Number(user.kelas) ? `Kelas ${user.kelas}` : user.kelas)].filter(Boolean).join(', ');
  $('#logout').addEventListener('click', async () => {
    const auth = await import('./auth.js');
    if (await auth.logout()) location.href = url('index.html');
  });
} else if (!firebaseConfig) {
  $('#notice').hidden = false;
  $('#notice').textContent = 'Akun belum aktif. Kamu tetap bisa belajar, progres disimpan di browser ini.';
  document.querySelectorAll('#forms input, #forms select, #forms button').forEach(el => { el.disabled = true; });
}

document.querySelectorAll('[data-mode]').forEach(button => button.addEventListener('click', () => {
  mode = button.dataset.mode;
  document.querySelectorAll('[data-mode]').forEach(b => {
    b.classList.toggle('solid', b === button);
    b.classList.toggle('ghost', b !== button);
    b.setAttribute('aria-pressed', b === button);
  });
  document.querySelectorAll('[data-up]').forEach(el => { el.hidden = mode !== 'up'; });
  form.elements.name.required = mode === 'up';
  $('#submit').textContent = $('#title').textContent = mode === 'up' ? 'Daftar' : 'Masuk';
  $('#message').textContent = '';
}));

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  run(auth => mode === 'up' ? auth.register(data) : auth.signIn(data));
});
$('#google').addEventListener('click', () => run(auth => auth.google()));
$('#forgot').addEventListener('click', () => {
  const email = form.elements.email;
  if (!email.value || !email.checkValidity()) { $('#message').textContent = 'Isi email dulu.'; return email.focus(); }
  run(auth => auth.reset(email.value), 'Kalau email terdaftar, tautan ganti password sudah dikirim.');
});

// Tombol lihat password.
const password = document.querySelector('[name="password"]');
const peek = Object.assign(document.createElement('button'), {type: 'button', className: 'chip', textContent: 'Lihat'});
const row = Object.assign(document.createElement('span'), {className: 'password'});
password.replaceWith(row);
row.append(password, peek);
peek.addEventListener('click', () => {
  const hidden = password.type === 'password';
  password.type = hidden ? 'text' : 'password';
  peek.textContent = hidden ? 'Sembunyikan' : 'Lihat';
});
