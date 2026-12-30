import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import {getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signInWithPopup, GoogleAuthProvider, sendPasswordResetEmail, updateProfile, signOut}
  from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';
import {initializeFirestore, persistentLocalCache, persistentMultipleTabManager, doc, setDoc,
  onSnapshot, runTransaction, increment, arrayUnion, waitForPendingWrites, terminate,
  clearIndexedDbPersistence} from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import {firebaseConfig} from './firebase-config.js';
import {load, merge, normalise} from './store.js';
import {account, setAccount} from './progress.js';
import {KEYS} from './library.js';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = initializeFirestore(app, {localCache: persistentLocalCache({tabManager: persistentMultipleTabManager()})});
const ref = uid => doc(db, 'users', uid);
let registering = false, leaving = false, unsubscribe = null, hadUser = false;

const profileOf = (user, data) => ({
  uid: user.uid,
  name: data?.profile?.name || user.displayName || user.email.split('@')[0],
  email: user.email,
  kelas: data?.profile?.kelas || '',
  bio: data?.profile?.bio || null,
});

// Gabungkan progres tamu ke akun, lalu hapus salinan tamu.
const adopt = user => navigator.locks.request('sl-adopt', async () => {
  if (account()?.uid === user.uid) return;
  const guest = load(localStorage);
  const data = await runTransaction(db, async tx => {
    const snap = await tx.get(ref(user.uid));
    const old = snap.data() ?? {};
    const next = {...old, ...merge(guest, old)};
    tx.set(ref(user.uid), next);
    return next;
  });
  localStorage.removeItem('sl_progress');
  setAccount({...profileOf(user, data), state: normalise(data)});
});

const ready = new Promise(resolve => {
  onAuthStateChanged(auth, async user => {
    unsubscribe?.();
    unsubscribe = null;
    if (registering || leaving) return;
    const cached = account();
    if (!user) {
      if (cached || hadUser) { setAccount(null); location.reload(); }
      return resolve(null);
    }
    hadUser = true;
    try {
      if (cached?.uid !== user.uid) { await adopt(user); location.reload(); return; }
      unsubscribe = onSnapshot(ref(user.uid), snap => {
        if (snap.exists()) setAccount({...profileOf(user, snap.data()), state: normalise(snap.data())});
      });
    } catch (error) { console.warn('Sinkronisasi gagal:', error); }
    resolve(user);
  });
});

export async function push(op) {
  const user = await ready;
  if (!user) return;
  const data = {
    done: () => ({done: {[op.id]: op.date}}),
    last: () => ({last: op.id}),
    quiz: () => ({quizzes: arrayUnion(op.result)}),
    seconds: () => ({seconds: {[op.date]: increment(op.n)}}),
  }[op.type]();
  await setDoc(ref(user.uid), data, {merge: true});
}

export async function saveProfile(bio) {
  const user = await ready;
  if (user) await setDoc(ref(user.uid), {profile: bio.name ? {name: bio.name, bio} : {bio}}, {merge: true});
}

export async function register({name, kelas, email, password}) {
  registering = true;
  try {
    const {user} = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(user, {displayName: name});
    await setDoc(ref(user.uid), {profile: {name, kelas}}, {merge: true});
    await adopt(user);
  } catch (error) {
    await signOut(auth);
    throw error;
  } finally { registering = false; }
}
export const signIn = async ({email, password}) => adoptAfter(signInWithEmailAndPassword(auth, email, password));
export const google = async () => adoptAfter(signInWithPopup(auth, new GoogleAuthProvider()));
export const reset = email => sendPasswordResetEmail(auth, email);

async function adoptAfter(promise) {
  registering = true;
  try { await adopt((await promise).user); }
  catch (error) { await signOut(auth); throw error; }
  finally { registering = false; }
}

export async function logout() {
  const synced = await Promise.race([
    waitForPendingWrites(db).then(() => true),
    new Promise(done => setTimeout(done, 4000, false)),
  ]);
  if (!synced && !confirm('Ada progres yang belum terkirim (mungkin sedang offline). Tetap keluar?')) return false;
  leaving = true;
  unsubscribe?.();
  await signOut(auth);
  await terminate(db);
  await clearIndexedDbPersistence(db).catch(console.warn);
  setAccount(null);
  for (const key of ['sl_cards', ...KEYS]) localStorage.removeItem(key);
  return true;
}
