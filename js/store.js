const KEY = 'sl_progress';
const empty = () => ({done: {}, quizzes: [], seconds: {}, last: null});
const isMap = v => v !== null && typeof v === 'object' && !Array.isArray(v);

export function normalise(raw) {
  const base = empty();
  if (!isMap(raw)) return base;
  return {
    done: isMap(raw.done) ? raw.done : base.done,
    quizzes: Array.isArray(raw.quizzes) ? raw.quizzes : base.quizzes,
    seconds: isMap(raw.seconds) ? raw.seconds : base.seconds,
    last: typeof raw.last === 'string' ? raw.last : null,
  };
}

export function load(storage) {
  try { return normalise(JSON.parse(storage.getItem(KEY))); }
  catch { return empty(); }
}

export function save(storage, state) {
  try { storage.setItem(KEY, JSON.stringify(state)); return true; }
  catch { return false; }
}

export function markDone(state, id, isoDate) {
  if (state.done[id]) return state;
  return {...state, done: {...state.done, [id]: isoDate}};
}

export function stats(state) {
  const total = Object.values(state.seconds).reduce((a, n) => a + (Number(n) || 0), 0);
  return {done: Object.keys(state.done).length, quizzes: state.quizzes.length, hours: Math.round(total / 360) / 10};
}

export function reduce(state, op) {
  if (op.type === 'done') return markDone(state, op.id, op.date);
  if (op.type === 'last') return {...state, last: op.id};
  if (op.type === 'quiz') return {...state, quizzes: [...state.quizzes, op.result]};
  if (op.type === 'seconds')
    return {...state, seconds: {...state.seconds, [op.date]: (state.seconds[op.date] || 0) + op.n}};
  return state;
}

export function merge(guestRaw, accountRaw) {
  const guest = normalise(guestRaw), account = normalise(accountRaw);
  const done = {...account.done};
  for (const [id, date] of Object.entries(guest.done))
    if (!done[id] || date < done[id]) done[id] = date;
  const quizzes = new Map([...account.quizzes, ...guest.quizzes].map(q => [q.id + q.at, q]));
  const seconds = {...account.seconds};
  for (const [date, n] of Object.entries(guest.seconds)) seconds[date] = (seconds[date] || 0) + n;
  return {
    done, seconds,
    quizzes: [...quizzes.values()].sort((a, b) => String(a.at).localeCompare(String(b.at))),
    last: guest.last ?? account.last,
  };
}

export function events(state) {
  return [
    ...Object.entries(state.done).map(([id, date]) => ({type: 'done', id, date})),
    ...state.quizzes.map(q => ({type: 'quiz', id: q.id, date: q.date, score: q.score})),
    ...Object.entries(state.seconds).map(([date, n]) => ({type: 'seconds', date, n})),
  ].sort((a, b) => b.date.localeCompare(a.date));
}
