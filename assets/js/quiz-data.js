// k = indeks jawaban benar (mulai dari 0).
export const QUIZZES = {
  'mtk10-bab1': [
    {q: 'Nilai dari $2^5$ adalah …', o: ['10', '25', '32', '64'], k: 2, why: '$2^5 = 2×2×2×2×2 = 32$.'},
    {q: 'Bentuk sederhana $a^3 \\times a^4$ adalah …', o: ['$a^{7}$', '$a^{12}$', '$2a^{7}$', '$a^{1}$'], k: 0, why: 'Basis sama dikali: pangkat dijumlah.'},
    {q: 'Nilai dari $5^0 + 3^0$ adalah …', o: ['0', '1', '8', '2'], k: 3, why: 'Bilangan bukan nol berpangkat 0 bernilai 1.'},
    {q: 'Nilai dari $4^{-2}$ adalah …', o: ['$-16$', '$\\frac{1}{16}$', '$\\frac{1}{8}$', '$-8$'], k: 1, why: '$a^{-n} = \\frac{1}{a^n}$.'},
    {q: 'Nilai dari $27^{2/3}$ adalah …', o: ['9', '18', '6', '3'], k: 0, why: 'Akar pangkat tiga dari 27 adalah 3, lalu $3^2 = 9$.'},
    {q: 'Jika $2^{x+1} = 16$, maka $x$ = …', o: ['2', '4', '3', '5'], k: 2, why: '$16 = 2^4$, jadi $x+1 = 4$.'},
    {q: 'Nilai dari $^{2}\\log 32$ adalah …', o: ['4', '5', '6', '16'], k: 1, why: '$2^5 = 32$.'},
    {q: 'Nilai dari $^{3}\\log 3 + {}^{3}\\log 1$ adalah …', o: ['0', '3', '4', '1'], k: 3, why: '$^{3}\\log 3 = 1$ dan $^{3}\\log 1 = 0$.'},
    {q: 'Nilai dari $\\log 4 + \\log 25$ (basis 10) adalah …', o: ['29', '100', '2', '10'], k: 2, why: '$\\log(4×25) = \\log 100 = 2$.'},
    {q: 'Nilai dari $^{5}\\log 125 - {}^{5}\\log 5$ adalah …', o: ['2', '3', '25', '120'], k: 0, why: '$3 - 1 = 2$.'},
  ],
  'mtk10-bab2': [
    {q: 'Suku berikutnya dari 3, 7, 11, 15, … adalah …', o: ['17', '18', '19', '20'], k: 2, why: 'Bedanya 4.'},
    {q: 'Beda barisan 20, 17, 14, 11, … adalah …', o: ['3', '$-3$', '17', '$-6$'], k: 1, why: '$17 - 20 = -3$.'},
    {q: 'Suku ke-10 barisan aritmetika dengan $a = 2$ dan $b = 5$ adalah …', o: ['47', '52', '50', '45'], k: 0, why: '$U_{10} = 2 + 9×5 = 47$.'},
    {q: 'Jumlah 10 bilangan asli pertama adalah …', o: ['45', '50', '100', '55'], k: 3, why: '$S_{10} = \\frac{10}{2}(1+10) = 55$.'},
    {q: 'Rasio barisan 2, 6, 18, 54, … adalah …', o: ['4', '3', '2', '6'], k: 1, why: '$6 ÷ 2 = 3$.'},
    {q: 'Suku ke-6 barisan geometri dengan $a = 3$ dan $r = 2$ adalah …', o: ['48', '64', '96', '192'], k: 2, why: '$U_6 = 3×2^5 = 96$.'},
    {q: 'Jumlah 5 suku pertama deret 1 + 2 + 4 + … adalah …', o: ['31', '16', '32', '15'], k: 0, why: '$1+2+4+8+16 = 31$.'},
    {q: 'Jika $U_1 = 4$ dan $U_5 = 20$ pada barisan aritmetika, bedanya …', o: ['5', '3', '16', '4'], k: 3, why: '$(20-4) ÷ 4 = 4$.'},
    {q: 'Jumlah deret geometri tak hingga $8 + 4 + 2 + \\ldots$ adalah …', o: ['14', '16', '15', '32'], k: 1, why: '$S = \\frac{8}{1-\\frac12} = 16$.'},
    {q: 'Rumus suku ke-$n$ barisan 5, 8, 11, 14, … adalah …', o: ['$3n$', '$5n$', '$3n+2$', '$2n+3$'], k: 2, why: '$n=1$ memberi 5 dan bedanya 3.'},
  ],
};
