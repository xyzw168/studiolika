// Turunan dari progres yang sudah ada, jadi ikut tersinkron tanpa data baru.
const shift = (iso, n) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

export function activeDays(state) {
  return new Set([
    ...Object.entries(state.seconds).filter(([, n]) => n > 0).map(([d]) => d),
    ...state.quizzes.map(q => q.date),
    ...Object.values(state.done),
  ]);
}

export function streak(state, today) {
  const days = activeDays(state);
  let day = days.has(today) ? today : shift(today, -1);
  let n = 0;
  while (days.has(day)) { n++; day = shift(day, -1); }
  return n;
}

export function chapterSteps(state, id, known, total) {
  const scores = state.quizzes.filter(q => q.id === id).map(q => q.score);
  const best = scores.length ? Math.max(...scores) : null;
  const read = Boolean(state.done[id]), quiz = best >= 70, cards = total > 0 && known >= total;
  return {read, best, quiz, cards, percent: Math.round([read, quiz, cards].filter(Boolean).length / 3 * 100)};
}

export function badges(state, today) {
  const seconds = Object.values(state.seconds).reduce((a, n) => a + n, 0);
  return [
    ['first', 'Langkah pertama', 'Selesaikan 1 materi', Object.keys(state.done).length >= 1],
    ['quiz', 'Berani coba', 'Kerjakan 1 kuis', state.quizzes.length >= 1],
    ['perfect', 'Nilai sempurna', 'Skor kuis 100', state.quizzes.some(q => q.score === 100)],
    ['hour', 'Satu jam fokus', 'Belajar total 1 jam', seconds >= 3600],
    ['streak', 'Tiga hari beruntun', 'Belajar 3 hari berturut-turut', streak(state, today) >= 3],
  ].map(([id, title, how, earned]) => ({id, title, how, earned}));
}

// Poin dari materi selesai, skor terbaik tiap kuis (mengulang tidak menambah), dan menit belajar.
export function level(state) {
  const best = {};
  for (const q of state.quizzes) best[q.id] = Math.max(best[q.id] ?? 0, Number(q.score) || 0);
  const minutes = Math.floor(Object.values(state.seconds).reduce((a, n) => a + n, 0) / 60);
  const xp = Object.keys(state.done).length * 50 + Math.round(Object.values(best).reduce((a, n) => a + n, 0) / 2) + minutes;
  const n = Math.floor(Math.sqrt(xp / 100)) + 1;
  const floor = 100 * (n - 1) ** 2, next = 100 * n ** 2;
  return {xp, level: n, next, percent: Math.round((xp - floor) / (next - floor) * 100)};
}

// Menit per hari, mulai dari Senin sebelas minggu lalu sampai hari ini.
export function heat(state, today) {
  const back = 77 + (new Date(`${today}T00:00:00Z`).getUTCDay() + 6) % 7;
  return Array.from({length: back + 1}, (_, i) => {
    const date = shift(today, i - back);
    return {date, minutes: Math.round((state.seconds[date] || 0) / 60), active: (state.seconds[date] || 0) > 0};
  });
}
