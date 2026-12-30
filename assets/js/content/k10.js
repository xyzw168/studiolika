export default [
  {
    id: 'mat10-spl',
    path: '10',
    subject: 'Matematika',
    title: 'Sistem Persamaan Linear',
    minutes: 15,
    sections: [
      {h: 'Apa itu SPL?', html: '<p>Persamaan linear memiliki variabel berpangkat satu, misalnya $2x + 3y = 12$. <strong>Sistem persamaan linear</strong> adalah kumpulan persamaan linear yang harus dipenuhi <em>bersamaan</em>. Solusinya berupa nilai variabel yang membuat semua persamaan benar. Untuk dua variabel, solusi adalah titik potong dua garis.</p>'},
      {h: 'Cara menyelesaikan', html: '<ul><li><strong>Substitusi:</strong> nyatakan satu variabel dalam variabel lain, lalu masukkan ke persamaan kedua.</li><li><strong>Eliminasi:</strong> samakan koefisien salah satu variabel, lalu jumlahkan atau kurangkan.</li><li><strong>Gabungan:</strong> eliminasi dulu, kemudian substitusi. Biasanya paling cepat.</li></ul><p>Untuk tiga variabel, eliminasi satu variabel yang sama dari dua pasang persamaan sehingga tersisa SPL dua variabel.</p>'},
      {h: 'Banyak solusi', html: '<p>Untuk $a_1x + b_1y = c_1$ dan $a_2x + b_2y = c_2$ (penyebut tidak nol):</p><table><tr><th>Syarat</th><th>Solusi</th><th>Garis</th></tr><tr><td>$\\frac{a_1}{a_2} \\neq \\frac{b_1}{b_2}$</td><td>satu</td><td>berpotongan</td></tr><tr><td>$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}$</td><td>tidak ada</td><td>sejajar</td></tr><tr><td>$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$</td><td>tak hingga</td><td>berimpit</td></tr></table>'},
      {h: 'Soal cerita', html: '<p>Ikuti tiga langkah: tentukan variabel beserta satuannya, ubah setiap informasi menjadi satu persamaan, lalu selesaikan dan <strong>periksa kembali</strong> ke cerita. Jawab sesuai yang ditanyakan, karena sering yang diminta bukan $x$ atau $y$, melainkan gabungan keduanya.</p>'},
    ],
    example: {q: 'Harga 2 buku dan 3 pena adalah Rp19.000. Harga 4 buku dan 1 pena adalah Rp23.000. Berapa harga 1 buku dan 1 pena?', steps: ['Misalkan buku $b$ dan pena $p$: $2b + 3p = 19000$ dan $4b + p = 23000$.', 'Dari persamaan kedua, $p = 23000 - 4b$.', 'Substitusi: $2b + 69000 - 12b = 19000$, sehingga $b = 5000$.', 'Maka $p = 3000$, jadi $b + p = 8000$ (Rp8.000).']},
    cards: [
      ['Arti solusi SPL dua variabel secara grafik', 'Titik potong kedua garis'],
      ['Langkah metode substitusi', 'Nyatakan satu variabel dalam yang lain, lalu masukkan ke persamaan lain'],
      ['Langkah metode eliminasi', 'Samakan koefisien satu variabel, lalu jumlahkan atau kurangkan'],
      ['Syarat SPL tidak punya solusi', '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}$ (garis sejajar)'],
      ['Syarat solusi tak hingga', 'Ketiga perbandingan koefisien sama (garis berimpit)'],
      ['Strategi SPL tiga variabel', 'Eliminasi satu variabel dua kali hingga menjadi SPL dua variabel'],
    ],
    quiz: [
      {q: 'Jika $x + y = 10$ dan $x - y = 4$, nilai $x$ adalah ...', o: ['3', '5', '6', '7', '14'], k: 3, why: 'Jumlahkan kedua persamaan: $2x = 14$, jadi $x = 7$.'},
      {q: 'Penyelesaian dari $y = 2x$ dan $x + y = 12$ adalah ...', o: ['$(4, 8)$', '$(8, 4)$', '$(6, 6)$', '$(3, 9)$', '$(2, 4)$'], k: 0, why: '$x + 2x = 12$ memberi $x = 4$ dan $y = 8$.'},
      {q: 'Diketahui $3x + 2y = 16$ dan $x + 4y = 12$. Nilai $x + y$ adalah ...', o: ['4', '5', '6', '7', '8'], k: 2, why: 'Dari persamaan kedua $x = 12 - 4y$. Substitusi: $36 - 10y = 16$, jadi $y = 2$ dan $x = 4$. Maka $x + y = 6$.'},
      {q: 'SPL $2x + 3y = 5$ dan $4x + ky = 7$ tidak memiliki solusi jika $k$ bernilai ...', o: ['3', '6', '7', '9', '12'], k: 1, why: 'Agar sejajar, $\\frac{2}{4} = \\frac{3}{k}$, jadi $k = 6$. Perbandingan konstanta $\\frac{5}{7}$ berbeda.'},
      {q: 'Di sebuah parkiran ada 30 kendaraan berupa motor dan mobil dengan total 84 roda (motor 2 roda, mobil 4 roda). Banyak mobil adalah ...', o: ['18', '16', '15', '14', '12'], k: 4, why: '$m + c = 30$ dan $2m + 4c = 84$. Maka $2c = 24$, $c = 12$.'},
      {q: 'Diketahui $x + y = 5$, $y + z = 7$, dan $x + z = 6$. Nilai $z$ adalah ...', o: ['2', '4', '3', '5', '9'], k: 1, why: 'Jumlah ketiganya: $2(x+y+z) = 18$, jadi $x+y+z = 9$. Maka $z = 9 - 5 = 4$.'},
    ],
  },
  {
    id: 'mat10-trigono',
    path: '10',
    subject: 'Matematika',
    title: 'Trigonometri Dasar',
    minutes: 15,
    sections: [
      {h: 'Perbandingan pada segitiga siku-siku', html: '<p>Pilih sebuah sudut lancip $\\theta$. Sisi di hadapannya disebut <strong>depan</strong>, sisi yang menempel disebut <strong>samping</strong>, dan sisi terpanjang disebut <strong>miring</strong>.</p><ul><li>$\\sin\\theta = \\frac{\\text{depan}}{\\text{miring}}$</li><li>$\\cos\\theta = \\frac{\\text{samping}}{\\text{miring}}$</li><li>$\\tan\\theta = \\frac{\\text{depan}}{\\text{samping}}$</li></ul><p>Kebalikannya: cosec, sec, dan cotan.</p><p>Nilai perbandingan hanya bergantung pada besar sudut, bukan ukuran segitiga, karena segitiga dengan sudut sama selalu sebangun.</p>'},
      {h: 'Sudut istimewa', html: '<table><tr><th>$\\theta$</th><th>$0^\\circ$</th><th>$30^\\circ$</th><th>$45^\\circ$</th><th>$60^\\circ$</th><th>$90^\\circ$</th></tr><tr><td>sin</td><td>$0$</td><td>$\\frac12$</td><td>$\\frac12\\sqrt2$</td><td>$\\frac12\\sqrt3$</td><td>$1$</td></tr><tr><td>cos</td><td>$1$</td><td>$\\frac12\\sqrt3$</td><td>$\\frac12\\sqrt2$</td><td>$\\frac12$</td><td>$0$</td></tr><tr><td>tan</td><td>$0$</td><td>$\\frac13\\sqrt3$</td><td>$1$</td><td>$\\sqrt3$</td><td>tak terdefinisi</td></tr></table><p>Perhatikan polanya: sinus naik dari 0 ke 1, sedangkan kosinus turun dari 1 ke 0. Keduanya saling bertukar pada sudut yang berjumlah $90^\\circ$, misalnya $\\sin 30^\\circ = \\cos 60^\\circ$.</p>'},
      {h: 'Identitas dan penerapan', html: '<p>Dua identitas penting: $\\sin^2\\theta + \\cos^2\\theta = 1$ dan $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$.</p><p>Untuk mengukur tinggi benda, gunakan <strong>sudut elevasi</strong>, yaitu sudut antara garis mendatar dan garis pandang ke atas. Jika jarak mendatar $d$, tinggi benda di atas mata adalah $d \\tan\\theta$. Jangan lupa menambahkan tinggi mata pengamat.</p>'},
    ],
    example: {q: 'Diketahui $\\sin\\theta = \\frac{3}{5}$ dengan $\\theta$ lancip. Tentukan $\\cos\\theta$ dan $\\tan\\theta$.', steps: ['Ambil depan $= 3$ dan miring $= 5$.', 'Samping $= \\sqrt{5^2 - 3^2} = 4$.', '$\\cos\\theta = \\frac{4}{5}$ dan $\\tan\\theta = \\frac{3}{4}$.']},
    cards: [
      ['$\\sin\\theta$', 'depan / miring'],
      ['$\\cos\\theta$', 'samping / miring'],
      ['$\\tan\\theta$', 'depan / samping, atau $\\sin\\theta / \\cos\\theta$'],
      ['$\\sin 30^\\circ$ dan $\\cos 60^\\circ$', 'Keduanya $\\frac12$'],
      ['Identitas Pythagoras', '$\\sin^2\\theta + \\cos^2\\theta = 1$'],
      ['Sudut elevasi', 'Sudut antara garis mendatar dan garis pandang ke atas'],
    ],
    quiz: [
      {q: 'Segitiga siku-siku memiliki sisi 6, 8, dan 10. Sinus sudut di hadapan sisi 6 adalah ...', o: ['$\\frac45$', '$\\frac34$', '$\\frac35$', '$\\frac43$', '$\\frac53$'], k: 2, why: 'sin = depan/miring = $\\frac{6}{10} = \\frac35$.'},
      {q: 'Nilai $\\sin 30^\\circ + \\cos 60^\\circ + \\tan 45^\\circ$ adalah ...', o: ['2', '1', '$\\frac32$', '$1+\\sqrt3$', '3'], k: 0, why: '$\\frac12 + \\frac12 + 1 = 2$.'},
      {q: 'Jika $\\cos\\theta = \\frac{5}{13}$ dengan $\\theta$ lancip, maka $\\tan\\theta$ adalah ...', o: ['$\\frac{5}{12}$', '$\\frac{12}{13}$', '$\\frac{13}{12}$', '$\\frac{13}{5}$', '$\\frac{12}{5}$'], k: 4, why: 'Sisi depan $= \\sqrt{13^2 - 5^2} = 12$, jadi $\\tan\\theta = \\frac{12}{5}$.'},
      {q: 'Tangga sepanjang 6 m bersandar pada dinding dan membentuk sudut $60^\\circ$ dengan lantai. Tinggi ujung atas tangga adalah ...', o: ['3 m', '$3\\sqrt3$ m', '$3\\sqrt2$ m', '$6\\sqrt3$ m', '$2\\sqrt3$ m'], k: 1, why: '$t = 6 \\sin 60^\\circ = 3\\sqrt3$ m.'},
      {q: 'Bentuk sederhana $(1 - \\sin^2 x) \\cdot \\tan^2 x$ untuk $\\cos x \\neq 0$ adalah ...', o: ['$\\cos^2 x$', '$1$', '$\\tan x$', '$\\sin^2 x$', '$\\sin x \\cos x$'], k: 3, why: '$1 - \\sin^2 x = \\cos^2 x$, lalu $\\cos^2 x \\cdot \\frac{\\sin^2 x}{\\cos^2 x} = \\sin^2 x$.'},
      {q: 'Pengamat dengan tinggi mata 1,5 m berdiri 12 m dari tiang dan melihat puncaknya dengan sudut elevasi $45^\\circ$. Tinggi tiang adalah ...', o: ['10,5 m', '12 m', '13,5 m', '15 m', '18 m'], k: 2, why: 'Tinggi di atas mata $12 \\tan 45^\\circ = 12$ m, ditambah 1,5 m menjadi 13,5 m.'},
    ],
  },
  {
    id: 'fis10-besaran',
    path: '10',
    subject: 'Fisika',
    title: 'Besaran dan Pengukuran',
    minutes: 14,
    sections: [
      {h: 'Besaran pokok dan turunan', html: '<p><strong>Besaran</strong> adalah sesuatu yang dapat diukur dan dinyatakan dengan angka serta satuan. Ada tujuh besaran pokok SI:</p><table><tr><th>Besaran</th><th>Satuan</th><th>Dimensi</th></tr><tr><td>panjang</td><td>m</td><td>L</td></tr><tr><td>massa</td><td>kg</td><td>M</td></tr><tr><td>waktu</td><td>s</td><td>T</td></tr><tr><td>kuat arus</td><td>A</td><td>I</td></tr><tr><td>suhu</td><td>K</td><td>Θ</td></tr><tr><td>jumlah zat</td><td>mol</td><td>N</td></tr><tr><td>intensitas cahaya</td><td>cd</td><td>J</td></tr></table><p>Besaran turunan, seperti luas, kecepatan, dan gaya, disusun dari besaran pokok.</p><p>Mengukur berarti membandingkan besaran dengan satuan acuan. Ubah dulu ke satuan SI sebelum menghitung, misalnya 36 km/jam menjadi 10 m/s.</p>'},
      {h: 'Dimensi', html: '<p>Dimensi menunjukkan susunan suatu besaran dari besaran pokok. Kecepatan berdimensi $LT^{-1}$, percepatan $LT^{-2}$, dan gaya $MLT^{-2}$. Persamaan fisika yang benar harus memiliki dimensi sama di kedua ruas, tetapi dimensi yang cocok belum menjamin konstantanya benar.</p>'},
      {h: 'Alat ukur dan angka penting', html: '<ul><li>Mistar: skala terkecil 1 mm.</li><li>Jangka sorong: ketelitian umumnya 0,1 mm atau 0,05 mm.</li><li>Mikrometer sekrup: ketelitian 0,01 mm.</li></ul><p>Semua angka bukan nol adalah angka penting, begitu pula nol di antaranya. Nol di depan tidak dihitung. Pada perkalian, hasil mengikuti angka penting paling sedikit. Pada penjumlahan, mengikuti angka desimal paling sedikit.</p>'},
    ],
    example: {q: 'Panjang dan lebar pelat adalah 4,25 cm dan 2,0 cm. Berapa luasnya menurut aturan angka penting?', steps: ['Hitung $4{,}25 \\times 2{,}0 = 8{,}50$ cm².', '4,25 punya 3 angka penting, sedangkan 2,0 punya 2 angka penting.', 'Hasil dibulatkan menjadi 2 angka penting: $8{,}5$ cm².']},
    cards: [
      ['Satuan SI untuk suhu', 'kelvin (K)'],
      ['Dimensi gaya', '$MLT^{-2}$'],
      ['Dimensi energi', '$ML^2T^{-2}$'],
      ['Ketelitian mikrometer sekrup', '0,01 mm'],
      ['Apakah nol di depan termasuk angka penting?', 'Tidak, misalnya 0,0025 punya 2 angka penting'],
      ['Aturan penjumlahan angka penting', 'Ikuti jumlah angka desimal paling sedikit'],
    ],
    quiz: [
      {q: 'Yang termasuk besaran pokok adalah ...', o: ['gaya', 'kecepatan', 'luas', 'massa jenis', 'kuat arus listrik'], k: 4, why: 'Kuat arus adalah besaran pokok, lainnya turunan.'},
      {q: 'Banyak angka penting pada 0,00450 adalah ...', o: ['2', '3', '4', '5', '6'], k: 1, why: 'Angka 4, 5, dan nol di belakangnya penting.'},
      {q: 'Dimensi tekanan (gaya per luas) adalah ...', o: ['$ML^{-1}T^{-2}$', '$MLT^{-2}$', '$ML^2T^{-2}$', '$ML^{-3}$', '$ML^{-2}T^{-1}$'], k: 0, why: '$MLT^{-2} / L^2 = ML^{-1}T^{-2}$.'},
      {q: 'Jangka sorong berketelitian 0,1 mm menunjukkan skala utama 2,3 cm dan garis nonius ke-6 berimpit. Hasil pengukurannya ...', o: ['2,306 cm', '2,90 cm', '2,36 cm', '2,42 cm', '23,6 cm'], k: 2, why: '$2{,}3 + 6 \\times 0{,}01 = 2{,}36$ cm.'},
      {q: 'Hasil $12{,}5 \\text{ m} + 0{,}38 \\text{ m}$ menurut aturan angka penting adalah ...', o: ['12,88 m', '13 m', '12,8 m', '12,9 m', '12,90 m'], k: 3, why: 'Jumlahnya 12,88, dibulatkan ke satu desimal menjadi 12,9 m.'},
      {q: 'Jika $F = kv^2$ dengan $F$ gaya dan $v$ kecepatan, dimensi $k$ adalah ...', o: ['$MT^{-1}$', '$ML^{-1}$', '$MLT^{-1}$', '$ML^{-2}$', '$M^{-1}L$'], k: 1, why: '$k = F/v^2 = MLT^{-2} / (L^2T^{-2}) = ML^{-1}$.'},
    ],
  },
  {
    id: 'kim10-atom',
    path: '10',
    subject: 'Kimia',
    title: 'Struktur Atom',
    minutes: 14,
    sections: [
      {h: 'Partikel penyusun atom', html: '<p>Atom terdiri atas inti dan elektron di sekelilingnya.</p><table><tr><th>Partikel</th><th>Muatan</th><th>Letak</th></tr><tr><td>proton</td><td>+1</td><td>inti</td></tr><tr><td>neutron</td><td>0</td><td>inti</td></tr><tr><td>elektron</td><td>−1</td><td>kulit</td></tr></table><p>Massa atom hampir seluruhnya berasal dari proton dan neutron.</p><p>Inti sangat kecil dibandingkan ukuran atom, tetapi bermuatan positif. Sebagian besar volume atom adalah ruang tempat elektron bergerak.</p>'},
      {h: 'Notasi atom', html: '<p>Pada notasi $^A_ZX$, <strong>Z</strong> adalah nomor atom (jumlah proton) dan <strong>A</strong> adalah nomor massa (proton + neutron). Jumlah neutron $= A - Z$. Atom netral memiliki elektron sebanyak proton. Ion positif kehilangan elektron, ion negatif menerima elektron.</p><ul><li><strong>Isotop:</strong> Z sama, A berbeda.</li><li><strong>Isobar:</strong> A sama, Z berbeda.</li><li><strong>Isoton:</strong> jumlah neutron sama, Z berbeda.</li></ul>'},
      {h: 'Model dan konfigurasi', html: '<p>Model atom berkembang dari Dalton, Thomson, Rutherford, Bohr, hingga mekanika kuantum. Menurut model Bohr, elektron berada pada kulit K, L, M, N dengan kapasitas maksimum $2n^2$. Untuk unsur golongan utama sampai kalsium, isi 2, 8, 8, lalu 2. Elektron kulit terluar disebut <strong>elektron valensi</strong> dan menentukan sifat kimia. Unsur segolongan biasanya memiliki jumlah elektron valensi yang sama.</p>'},
    ],
    example: {q: 'Tentukan jumlah proton, neutron, dan elektron ion $^{27}_{13}Al^{3+}$.', steps: ['Proton $= Z = 13$.', 'Neutron $= 27 - 13 = 14$.', 'Muatan 3+ berarti kehilangan 3 elektron: elektron $= 13 - 3 = 10$.']},
    cards: [
      ['Nomor atom (Z)', 'Jumlah proton dalam inti'],
      ['Nomor massa (A)', 'Jumlah proton ditambah neutron'],
      ['Isotop', 'Nomor atom sama, nomor massa berbeda'],
      ['Kapasitas maksimum kulit ke-n', '$2n^2$ elektron'],
      ['Ion positif terbentuk karena', 'Atom melepas elektron'],
      ['Penemu inti atom melalui hamburan sinar alfa', 'Rutherford (percobaan bersama Geiger dan Marsden)'],
    ],
    quiz: [
      {q: 'Partikel atom yang tidak bermuatan adalah ...', o: ['neutron', 'proton', 'elektron', 'ion', 'positron'], k: 0, why: 'Neutron bermuatan nol.'},
      {q: 'Atom $^{23}_{11}Na$ memiliki neutron sebanyak ...', o: ['11', '23', '34', '12', '10'], k: 3, why: '$23 - 11 = 12$.'},
      {q: 'Konfigurasi elektron atom klorin ($Z = 17$) adalah ...', o: ['2, 8, 8', '2, 8, 7', '2, 7, 8', '2, 8, 6, 1', '8, 8, 1'], k: 1, why: '17 elektron diisikan 2, 8, lalu 7.'},
      {q: 'Pasangan yang merupakan isotop adalah ...', o: ['$^{40}_{18}Ar$ dan $^{40}_{20}Ca$', '$^{14}_{6}C$ dan $^{14}_{7}N$', '$^{12}_{6}C$ dan $^{14}_{6}C$', '$^{13}_{6}C$ dan $^{14}_{7}N$', '$^{23}_{11}Na$ dan $^{24}_{12}Mg$'], k: 2, why: 'Keduanya Z = 6 dengan A berbeda.'},
      {q: 'Ion $X^{2-}$ memiliki 18 elektron dan 16 neutron. Nomor massa X adalah ...', o: ['34', '36', '30', '18', '32'], k: 4, why: 'Proton $= 18 - 2 = 16$, sehingga $A = 16 + 16 = 32$.'},
      {q: 'Unsur dengan $Z = 20$ memiliki elektron valensi sebanyak ...', o: ['8', '1', '2', '10', '20'], k: 2, why: 'Konfigurasinya 2, 8, 8, 2.'},
    ],
  },
  {
    id: 'bio10-hayati',
    path: '10',
    subject: 'Biologi',
    title: 'Keanekaragaman Hayati',
    minutes: 13,
    sections: [
      {h: 'Tiga tingkat keanekaragaman', html: '<ul><li><strong>Gen:</strong> variasi dalam satu spesies, misalnya berbagai varietas padi.</li><li><strong>Spesies (jenis):</strong> variasi antarspesies, misalnya kucing, harimau, dan singa.</li><li><strong>Ekosistem:</strong> variasi interaksi makhluk hidup dan lingkungannya, misalnya hutan hujan, mangrove, dan terumbu karang.</li></ul><p>Keanekaragaman tinggi membuat ekosistem lebih tahan terhadap gangguan, sekaligus menyediakan pangan, obat, dan bahan baku bagi manusia.</p>'},
      {h: 'Keanekaragaman Indonesia', html: '<p>Indonesia termasuk negara <strong>megabiodiversitas</strong>. Garis Wallace dan garis Weber membantu membagi persebaran fauna: kawasan barat (tipe Asia, misalnya gajah dan badak), kawasan peralihan Wallacea (misalnya anoa, komodo, babirusa), dan kawasan timur (tipe Australia, misalnya kanguru pohon dan cenderawasih).</p>'},
      {h: 'Ancaman dan pelestarian', html: '<p>Ancaman utama adalah hilangnya habitat, eksploitasi berlebihan, pencemaran, spesies asing invasif, dan perubahan iklim.</p><ul><li><strong>In situ:</strong> pelestarian di habitat asli, seperti taman nasional dan cagar alam.</li><li><strong>Ex situ:</strong> di luar habitat asli, seperti kebun binatang, kebun raya, dan bank benih.</li></ul>'},
      {h: 'Klasifikasi', html: '<p>Takson dari tingkat tertinggi: domain, kingdom, filum (divisio), kelas, ordo, famili, genus, spesies. Nama ilmiah memakai <strong>binomial nomenklatur</strong>: genus berhuruf awal kapital, penunjuk spesies huruf kecil, ditulis miring, contohnya <em>Oryza sativa</em>.</p>'},
    ],
    example: {q: 'Di sawah terdapat padi IR64 dan Rojolele. Keduanya termasuk keanekaragaman tingkat apa?', steps: ['Keduanya sama-sama spesies Oryza sativa.', 'Perbedaannya terletak pada variasi sifat dalam satu spesies.', 'Jadi termasuk keanekaragaman gen.']},
    cards: [
      ['Keanekaragaman gen', 'Variasi dalam satu spesies'],
      ['Contoh fauna kawasan Wallacea', 'Anoa, komodo, babirusa'],
      ['Pelestarian in situ', 'Di habitat asli, misalnya taman nasional'],
      ['Pelestarian ex situ', 'Di luar habitat asli, misalnya kebun binatang'],
      ['Urutan takson setelah kelas', 'Ordo, famili, genus, spesies'],
      ['Aturan binomial nomenklatur', 'Genus kapital, spesies kecil, ditulis miring atau digarisbawahi terpisah'],
    ],
    quiz: [
      {q: 'Perbedaan warna bunga mawar dalam satu spesies menunjukkan keanekaragaman ...', o: ['ekosistem', 'spesies', 'kingdom', 'gen', 'habitat'], k: 3, why: 'Variasi dalam satu spesies adalah keanekaragaman gen.'},
      {q: 'Contoh pelestarian ex situ adalah ...', o: ['taman nasional', 'kebun raya', 'cagar alam', 'suaka margasatwa', 'taman laut'], k: 1, why: 'Kebun raya berada di luar habitat asli tumbuhan koleksinya.'},
      {q: 'Penulisan nama ilmiah yang benar (dicetak miring) untuk padi adalah ...', o: ['<em>oryza sativa</em>', '<em>Oryza Sativa</em>', '<em>ORYZA sativa</em>', '<em>oryza Sativa</em>', '<em>Oryza sativa</em>'], k: 4, why: 'Genus kapital, penunjuk spesies huruf kecil.'},
      {q: 'Hewan khas kawasan peralihan Wallacea adalah ...', o: ['anoa', 'gajah sumatra', 'badak jawa', 'cenderawasih', 'orangutan'], k: 0, why: 'Anoa endemik Sulawesi, bagian dari Wallacea.'},
      {q: 'Di antara takson berikut, dua organisme paling dekat kekerabatannya jika sama-sama berada dalam satu ...', o: ['kingdom', 'filum', 'genus', 'ordo', 'famili'], k: 2, why: 'Genus adalah takson terendah di antara pilihan, sehingga kekerabatannya paling dekat.'},
      {q: 'Ikan dari luar daerah dilepas ke danau, lalu populasi ikan asli menurun karena dimangsa dan kalah bersaing. Ancaman ini disebut ...', o: ['eutrofikasi', 'spesies asing invasif', 'seleksi buatan', 'pelestarian ex situ', 'suksesi primer'], k: 1, why: 'Spesies introduksi yang merugikan spesies asli disebut invasif.'},
    ],
  },
  {
   "id": "bin10-lho",
   "path": "10",
   "subject": "Bahasa Indonesia",
   "title": "Teks Laporan Hasil Observasi",
   "minutes": 12,
   "sections": [
    {
     "h": "Apa itu LHO?",
     "html": "<p>Teks laporan hasil observasi (LHO) menyampaikan informasi tentang suatu objek berdasarkan pengamatan. Isinya <strong>objektif</strong>, faktual, dan bersifat umum, bukan pendapat pribadi penulis.</p>"
    },
    {
     "h": "Struktur",
     "html": "<ul><li><strong>Pernyataan umum:</strong> memperkenalkan objek dan klasifikasinya.</li><li><strong>Deskripsi bagian:</strong> rincian ciri, bagian, atau perilaku.</li><li><strong>Deskripsi manfaat:</strong> kegunaan atau simpulan.</li></ul>"
    },
    {
     "h": "Ciri kebahasaan",
     "html": "<ul><li>Kata benda dan istilah ilmiah.</li><li>Kalimat definisi dengan <em>adalah</em>, <em>merupakan</em>.</li><li>Kalimat klasifikasi dengan <em>terdiri atas</em>, <em>digolongkan menjadi</em>.</li><li>Verba material seperti <em>tumbuh</em> dan <em>memakan</em>.</li></ul>"
    }
   ],
   "example": {
    "q": "Mana yang cocok masuk teks LHO: \"Kucing itu lucu sekali\" atau \"Kucing termasuk mamalia pemakan daging\"?",
    "steps": [
     "Cek apakah bisa dibuktikan semua orang.",
     "\"Lucu\" adalah penilaian pribadi.",
     "Kalimat kedua berupa klasifikasi faktual, jadi cocok untuk LHO."
    ]
   },
   "cards": [
    [
     "Tujuan LHO",
     "Memberi informasi faktual hasil pengamatan."
    ],
    [
     "Pernyataan umum",
     "Pengenalan dan klasifikasi objek."
    ],
    [
     "Deskripsi bagian",
     "Rincian ciri atau bagian objek."
    ],
    [
     "Kata kerja definisi",
     "adalah, merupakan, yaitu."
    ],
    [
     "Kata klasifikasi",
     "terdiri atas, digolongkan menjadi."
    ],
    [
     "Sifat bahasa",
     "Objektif, baku, tidak beropini."
    ]
   ],
   "quiz": [
    {
     "q": "Bagian pertama teks LHO disebut",
     "o": [
      "orientasi",
      "tesis",
      "pernyataan umum",
      "abstraksi",
      "koda"
     ],
     "k": 2,
     "why": "LHO dibuka dengan pernyataan umum tentang objek."
    },
    {
     "q": "Kalimat definisi yang tepat adalah",
     "o": [
      "Fotosintesis sangat menakjubkan.",
      "Fotosintesis adalah proses tumbuhan membuat makanan.",
      "Ayo pelajari fotosintesis!",
      "Menurutku fotosintesis rumit.",
      "Apakah kamu tahu fotosintesis?"
     ],
     "k": 1,
     "why": "Definisi memakai \"adalah\" dan bersifat faktual."
    },
    {
     "q": "Ciri isi teks LHO adalah",
     "o": [
      "berisi khayalan",
      "mengajak pembaca membeli",
      "menceritakan pengalaman tokoh",
      "berdasarkan fakta pengamatan",
      "penuh pendapat pribadi"
     ],
     "k": 3,
     "why": "LHO harus objektif."
    },
    {
     "q": "\"Sampah digolongkan menjadi organik dan anorganik.\" Kalimat ini berfungsi",
     "o": [
      "mengklasifikasikan",
      "membujuk",
      "memerintah",
      "menceritakan",
      "menyanggah"
     ],
     "k": 0,
     "why": "Frasa \"digolongkan menjadi\" menandai klasifikasi."
    },
    {
     "q": "Verba material terdapat pada kalimat",
     "o": [
      "Ikan pari memakan plankton.",
      "Ikan pari adalah ikan.",
      "Ikan pari tergolong unik.",
      "Itu merupakan ikan pari.",
      "Ikan pari ialah hewan laut."
     ],
     "k": 0,
     "why": "\"Memakan\" menunjukkan tindakan nyata."
    },
    {
     "q": "Rincian bentuk daun dan akar suatu tanaman berada pada",
     "o": [
      "pernyataan umum",
      "judul",
      "penegasan ulang",
      "komplikasi",
      "deskripsi bagian"
     ],
     "k": 4,
     "why": "Rincian bagian objek ada di deskripsi bagian."
    }
   ]
  },
  {
   "id": "big10-tenses",
   "path": "10",
   "subject": "Bahasa Inggris",
   "title": "Simple Past dan Present Perfect",
   "minutes": 14,
   "sections": [
    {
     "h": "Simple past",
     "html": "<p>Dipakai untuk kejadian yang <strong>selesai di waktu lampau yang jelas</strong>. Pola: S + V2. Penanda: <em>yesterday</em>, <em>last week</em>, <em>in 2020</em>, <em>two days ago</em>.</p>"
    },
    {
     "h": "Present perfect",
     "html": "<p>Dipakai untuk pengalaman, atau kejadian lampau yang <strong>masih berhubungan dengan sekarang</strong>. Pola: S + have/has + V3. Penanda: <em>already</em>, <em>yet</em>, <em>ever</em>, <em>since</em>, <em>for</em>.</p>"
    },
    {
     "h": "Cara memilih",
     "html": "<ul><li>Ada waktu lampau yang spesifik: simple past.</li><li>Waktu tidak disebut atau masih berlangsung: present perfect.</li><li><em>since</em> + titik waktu, <em>for</em> + lama waktu.</li></ul>"
    }
   ],
   "example": {
    "q": "She ___ (live) here since 2019.",
    "steps": [
     "Ada \"since 2019\": mulai dulu dan masih berlangsung.",
     "Pakai present perfect.",
     "Subjek she memakai has: She has lived here since 2019."
    ]
   },
   "cards": [
    [
     "Pola simple past",
     "S + V2"
    ],
    [
     "Pola present perfect",
     "S + have/has + V3"
    ],
    [
     "yesterday, ago, last",
     "Penanda simple past."
    ],
    [
     "already, yet, ever",
     "Penanda present perfect."
    ],
    [
     "since",
     "Diikuti titik waktu: since Monday."
    ],
    [
     "for",
     "Diikuti durasi: for three years."
    ]
   ],
   "quiz": [
    {
     "q": "I ___ my homework yesterday.",
     "o": [
      "finished",
      "have finished",
      "finish",
      "has finished",
      "am finishing"
     ],
     "k": 0,
     "why": "\"Yesterday\" meminta simple past."
    },
    {
     "q": "They ___ never ___ Bali.",
     "o": [
      "has, visited",
      "did, visit",
      "have, visited",
      "are, visiting",
      "have, visit"
     ],
     "k": 2,
     "why": "Subjek they memakai have + V3."
    },
    {
     "q": "He has worked there ___ five years.",
     "o": [
      "since",
      "in",
      "at",
      "on",
      "for"
     ],
     "k": 4,
     "why": "Lama waktu memakai for."
    },
    {
     "q": "___ you ever eaten durian?",
     "o": [
      "Have",
      "Did",
      "Has",
      "Do",
      "Are"
     ],
     "k": 0,
     "why": "\"Ever\" + V3 \"eaten\" memakai have."
    },
    {
     "q": "Kalimat yang benar adalah",
     "o": [
      "We have met two days ago.",
      "We meet two days ago.",
      "We has met two days ago.",
      "We are meet two days ago.",
      "We met two days ago."
     ],
     "k": 4,
     "why": "\"Ago\" selalu dengan simple past."
    },
    {
     "q": "She has not arrived ___.",
     "o": [
      "ago",
      "yet",
      "yesterday",
      "last",
      "since"
     ],
     "k": 1,
     "why": "\"Yet\" dipakai di akhir kalimat negatif."
    }
   ]
  }
];
