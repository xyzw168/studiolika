// Koleksi belajar pribadi: tanda, catatan, soal salah, tugas, dan target ujian. Disimpan di browser ini.
import {get, set} from './prefs.js';

export const KEYS = ['sl_marks', 'sl_notes', 'sl_wrong', 'sl_tasks', 'sl_exam', 'sl_bio', 'sl_utbk', 'sl_utbk_p01', 'sl_utbk_p02', 'sl_rumpun', 'sl_tka', 'sl_tka_pick', 'sl_nomor', 'sl_prodi', 'sl_hasil', 'sl_sub', 'sl_skd', 'sl_skd_run', 'sl_harian'];

export const marks = () => get('sl_marks', []);
export function toggleMark(id) {
  const list = marks();
  set('sl_marks', list.includes(id) ? list.filter(x => x !== id) : [id, ...list]);
  return !list.includes(id);
}

export const notes = () => get('sl_notes', {});
export function setNote(id, text) {
  const all = {...notes(), [id]: text};
  if (!text.trim()) delete all[id];
  set('sl_notes', all);
}

// Soal salah atau kosong masuk daftar; dijawab benar, keluar lagi.
export function nextWrong(list, results) {
  const key = x => `${x.from}|${x.q}`;
  const touched = new Set(results.map(key));
  return [...results.filter(r => !r.ok).map(r => ({from: r.from, q: r.q})),
    ...list.filter(x => !touched.has(key(x)))].slice(0, 200);
}
export const wrong = () => get('sl_wrong', []);
export const recordAnswers = results => set('sl_wrong', nextWrong(wrong(), results));

export const tasks = () => get('sl_tasks', []);
export const setTasks = list => set('sl_tasks', list);

export const exam = () => get('sl_exam', null);
export const setExam = value => set('sl_exam', value);
export const daysUntil = (date, today) => Math.round((Date.parse(date) - Date.parse(today)) / 864e5);
