// Bobot dan nilai ambang SKD sekolah kedinasan 2026 (Kepmen PANRB 406/2026).
export const BAGIAN = [
  {id: 'twk', name: 'TWK', long: 'Tes Wawasan Kebangsaan', pass: 65},
  {id: 'tiu', name: 'TIU', long: 'Tes Intelegensia Umum', pass: 80},
  {id: 'tkp', name: 'TKP', long: 'Tes Karakteristik Pribadi', pass: 156},
];

// TWK dan TIU: benar 5, salah atau kosong 0. TKP: 1 sampai 5 sesuai pilihan, kosong 0.
export function nilai(questions, answers) {
  const total = Object.fromEntries(BAGIAN.map(b => [b.id, {got: 0, max: 0}]));
  questions.forEach((q, i) => {
    const a = answers[i];
    total[q.t].max += 5;
    total[q.t].got += a == null ? 0 : q.w ? q.w[a] : a === q.k ? 5 : 0;
  });
  return total;
}

export const lolos = total => BAGIAN.every(b => total[b.id].got >= b.pass);
