// Penulisan ringkas materi: jawaban benar ditulis pertama, posisinya diputar di sini.
export function lesson(sem, id, subject, title, minutes, sections, [q, steps], cards, quiz) {
  return {id, path: 'kuliah', sem, subject, title, minutes,
    sections: sections.map(([h, html]) => ({h, html})), example: {q, steps}, cards,
    quiz: quiz.map(([ask, right, wrong, why], i) => {
      const k = (i * 2 + id.length) % (wrong.length + 1);
      return {q: ask, o: [...wrong.slice(0, k), right, ...wrong.slice(k)], k, why};
    })};
}
