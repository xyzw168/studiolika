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
  'auth/operation-not-allowed': 'Metode masuk ini belum diaktifkan di Firebase Authentication.',
  'auth/admin-restricted-operation': 'Metode masuk ini belum diaktifkan di Firebase Authentication.',
  'auth/unauthorized-domain': 'Domain situs belum diizinkan di Firebase Authentication.',
  'permission-denied': 'Akses Firestore ditolak. Periksa aturan di firestore.rules.',
  'failed-precondition': 'Firestore belum siap. Buat database Firestore di Firebase Console.',
  'unavailable': 'Layanan Firebase tidak tersedia. Periksa koneksi lalu coba lagi.',
};

async function run(task, success) {
  const buttons = document.querySelectorAll('#forms button');
  buttons.forEach(b => { b.disabled = true; });
  $('#message').textContent = 'Memproses…';
  try {
    await task(await import('./auth.js'));
    if (success) $('#message').textContent = success;
    else location.href = 'index.html';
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
    if (await auth.logout()) location.href = 'index.html';
  });
} else if (!firebaseConfig) {
  $('#notice').hidden = false;
  $('#notice').textContent = 'Login dan daftar belum aktif karena konfigurasi Firebase belum dipasang. Ikuti langkah setup Firebase di README.md. Kamu tetap bisa belajar; progres disimpan di browser ini.';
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
