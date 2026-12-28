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
