// Progres tamu ada di 'sl_progress'; salinan progres akun yang sedang masuk di 'sl_account'.
import {load, save, normalise, reduce} from './store.js';
import {firebaseConfig} from './firebase-config.js';

const ACCOUNT = 'sl_account';
let storage;
try { storage = window.localStorage; } catch {}

export function account() {
  try { return JSON.parse(storage.getItem(ACCOUNT)); } catch { return null; }
}
export function setAccount(value) {
  try {
    if (value) storage.setItem(ACCOUNT, JSON.stringify(value));
    else storage.removeItem(ACCOUNT);
  } catch {}
}
export const read = () => account() ? normalise(account().state) : load(storage);

export function apply(op) {
  const next = reduce(read(), op);
  const user = account();
  if (!user) return void save(storage, next);
  setAccount({...user, state: next});
  if (firebaseConfig) import('./auth.js').then(auth => auth.push(op)).catch(console.warn);
}

export const today = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// Kiriman yang dimulai saat halaman ditutup bisa hilang, jadi ditunda ke halaman berikutnya.
const LATER = 'sl_later';
export function applyLater(op) {
  if (!account()) return apply(op);
  try {
    const queue = JSON.parse(storage.getItem(LATER)) ?? [];
    storage.setItem(LATER, JSON.stringify([...queue, {uid: account().uid, op}]));
  } catch {}
}
export function flushLater() {
  let queue = [];
  try {
    queue = JSON.parse(storage.getItem(LATER)) ?? [];
    storage.removeItem(LATER);
  } catch {}
  for (const item of queue) if (item.uid === account()?.uid) apply(item.op);
}
