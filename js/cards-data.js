export const CARDS = {
  'mtk10-bab1': [
    ['Perkalian basis sama: $a^m \\times a^n$', '$a^{m+n}$'],
    ['Pembagian basis sama: $\\frac{a^m}{a^n}$', '$a^{m-n}$'],
    ['Pangkat dipangkatkan: $(a^m)^n$', '$a^{mn}$'],
    ['Pangkat nol: $a^0$ dengan $a \\ne 0$', '$1$'],
    ['Pangkat negatif: $a^{-n}$', '$\\frac{1}{a^n}$'],
    ['Pangkat pecahan: $a^{m/n}$', '$\\sqrt[n]{a^m}$'],
    ['$^{a}\\log (xy)$', '$^{a}\\log x + {}^{a}\\log y$'],
    ['$^{a}\\log x^n$', '$n \\cdot {}^{a}\\log x$'],
  ],
  'mtk10-bab2': [
    ['Beda barisan aritmetika ($b$)', '$b = U_n - U_{n-1}$'],
    ['Suku ke-$n$ aritmetika', '$U_n = a + (n-1)b$'],
    ['Jumlah $n$ suku aritmetika', '$S_n = \\frac{n}{2}(2a + (n-1)b)$'],
    ['Rasio barisan geometri ($r$)', '$r = \\frac{U_n}{U_{n-1}}$'],
    ['Suku ke-$n$ geometri', '$U_n = a r^{n-1}$'],
    ['Jumlah $n$ suku geometri, $r \\ne 1$', '$S_n = \\frac{a(r^n - 1)}{r - 1}$'],
    ['Deret geometri tak hingga, $|r| < 1$', '$S = \\frac{a}{1 - r}$'],
    ['Suku tengah aritmetika (banyak suku ganjil)', '$U_t = \\frac{U_1 + U_n}{2}$'],
  ],
};
