// Satu gambar ringkas per materi. Digambar dengan HTML/SVG supaya ikut mode terang dan gelap.
const flow = (...s) => `<ol class="v-flow">${s.map(x => `<li>${x}</li>`).join('')}</ol>`;
const cols = (...s) => `<div class="v-cols">${s.map(([h, t]) => `<div><strong>${h}</strong><span>${t}</span></div>`).join('')}</div>`;
const svg = (label, body) => `<svg class="v-svg" viewBox="0 0 320 180" role="img" aria-label="${label}">
  <path class="axis" d="M30 10V160H310"/>${body}</svg>`;
const text = (x, y, t) => `<text x="${x}" y="${y}">${t}</text>`;

export const VISUALS = {
  'mat10-spl': ['Solusi SPL adalah titik potong dua garis', svg('Dua garis berpotongan di satu titik', `<path class="line" d="M45 40L290 145"/><path class="line two" d="M45 145L290 30"/><circle cx="165" cy="91" r="6"/>${text(176, 95, 'solusi')}`)],
  'mat10-trigono': ['Sisi segitiga siku-siku', svg('Segitiga siku-siku', `<path class="fill" d="M60 150H260V40Z"/>${text(140, 170, 'samping')}${text(266, 100, 'depan')}${text(120, 88, 'miring')}${text(90, 143, 'θ')}`)],
  'fis10-besaran': ['Besaran pokok dan satuannya', cols(['Panjang', 'meter'], ['Massa', 'kilogram'], ['Waktu', 'sekon'], ['Arus', 'ampere'], ['Suhu', 'kelvin'], ['Jumlah zat', 'mol'], ['Intensitas cahaya', 'kandela'])],
  'kim10-atom': ['Penyusun atom', cols(['Proton', 'muatan +1, di inti'], ['Neutron', 'netral, di inti'], ['Elektron', 'muatan −1, di kulit'])],
  'bio10-hayati': ['Tingkat takson dari luas ke sempit', flow('Kingdom', 'Filum', 'Kelas', 'Ordo', 'Famili', 'Genus', 'Spesies')],
  'bin10-lho': ['Struktur laporan hasil observasi', flow('Pernyataan umum', 'Deskripsi bagian', 'Deskripsi manfaat')],
  'big10-tenses': ['Pilih tense menurut waktunya', cols(['Simple past', 'selesai, waktunya jelas'], ['Present perfect', 'masih terkait sekarang'])],
  'mat11-komposisi': ['Komposisi: keluaran satu jadi masukan berikutnya', flow('$x$', '$g(x)$', '$f(g(x))$')],
  'fis11-newton': ['Tiga hukum Newton', cols(['I, kelembaman', '$\\Sigma F = 0$'], ['II, percepatan', '$\\Sigma F = ma$'], ['III, aksi reaksi', '$F_{aksi} = -F_{reaksi}$'])],
  'kim11-stoikiometri': ['Jembatan konsep mol', flow('Massa zat', 'Mol zat', 'Mol hasil (koefisien)', 'Massa hasil')],
  'bio11-sel': ['Bedanya sel hewan dan tumbuhan', cols(['Hewan', 'sentriol, vakuola kecil'], ['Keduanya', 'inti, mitokondria, ribosom'], ['Tumbuhan', 'dinding sel, kloroplas'])],
  'bin11-eksplanasi': ['Alur teks eksplanasi', flow('Pernyataan umum', 'Sebab akibat', 'Interpretasi')],
  'mat11-matriks': ['Perkalian matriks: baris kali kolom', flow('Baris $A$', 'kali kolom $B$', 'jumlahkan', 'satu elemen $AB$')],
  'mtk12-turunan': ['Turunan adalah gradien garis singgung', svg('Kurva dan garis singgung', `<path class="line" d="M45 150C120 150 190 110 290 20"/><path class="line two" d="M90 155.5L280 52.8"/><circle cx="158" cy="118.75" r="6"/>${text(170, 136, "gradien = f'(x)")}`)],
  'mtk12-peluang': ['Peluang suatu kejadian', flow('Daftar ruang sampel', 'Hitung kejadian A', '$P(A)=n(A)/n(S)$')],
  'fis12-listrik-dinamis': ['Seri dan paralel', cols(['Seri', 'arus sama, $R = R_1 + R_2$'], ['Paralel', 'tegangan sama, $1/R = 1/R_1 + 1/R_2$'])],
  'bio12-genetika-mendel': ['Persilangan Aa × Aa', cols(['AA', '25%'], ['Aa', '50%'], ['aa', '25%'])],
  'mat12-integral': ['Integral tentu adalah luas di bawah kurva', svg('Daerah di bawah kurva', `<path class="fill" d="M90 160V105C140 60 190 70 240 45V160Z"/><path class="line" d="M45 140C100 90 160 80 240 45S290 30 300 28"/>${text(85, 176, 'a')}${text(236, 176, 'b')}`)],
  'kim12-redoks': ['Arah elektron pada sel volta', flow('Anode: oksidasi', 'elektron lewat kabel', 'Katode: reduksi')],
  'bin12-editorial': ['Struktur editorial', flow('Tesis', 'Argumentasi', 'Penegasan ulang')],
  'big12-conditional': ['Tiga tipe conditional', cols(['Tipe 1', 'present → will'], ['Tipe 2', 'past → would'], ['Tipe 3', 'had V3 → would have'])],
  'snbt-induktif': ['Dari data ke dugaan', flow('Amati data', 'Cari pola', 'Buat simpulan', 'Cek penyebab lain')],
  'snbt-deduktif': ['Dua aturan yang sah', cols(['Ponens', 'P→Q, P, maka Q'], ['Tollens', 'P→Q, bukan Q, maka bukan P'])],
  'snbt-kuantitatif': ['Langkah soal angka', flow('Tulis yang diketahui', 'Buat persamaan', 'Hitung', 'Cek satuan')],
  'snbt-ppu': ['Cari makna lewat konteks', flow('Baca kalimatnya', 'Tebak makna', 'Ganti kata', 'Cek masih logis')],
  'snbt-pbm': ['Urutan cek kalimat', flow('Ejaan', 'Tanda baca', 'Kata hubung', 'Kepaduan')],
  'snbt-pk': ['Bandingkan P dan Q', cols(['P > Q', 'selalu lebih besar'], ['P = Q', 'selalu sama'], ['P < Q', 'selalu lebih kecil'], ['Tak tentu', 'bisa berubah'])],
  'snbt-ilmu': ['Cara membaca soal literasi', flow('Baca pertanyaan', 'Pindai bacaan', 'Cari bukti', 'Pilih jawaban')],
  'snbt-inggris': ['Question types', cols(['Main idea', 'whole text'], ['Detail', 'one sentence'], ['Inference', 'implied'], ['Vocabulary', 'context'])],
  'snbt-pm': ['Dari cerita ke jawaban', flow('Pahami cerita', 'Buat model', 'Hitung', 'Tafsirkan')],
  'skd-twk': ['Lima sila', flow('Ketuhanan', 'Kemanusiaan', 'Persatuan', 'Kerakyatan', 'Keadilan')],
  'skd-tiu-logika': ['Silogisme rantai', flow('P → Q', 'Q → R', 'maka P → R')],
  'skd-tiu-deret': ['Cari pola deret', flow('Selisih', 'Selisih kedua', 'Rasio', 'Selang-seling')],
  'skd-tkp': ['Ciri pilihan terbaik', flow('Tenang', 'Layani', 'Taat aturan', 'Cari solusi')],
  'kul-limit-kekontinuan': ['Kurva dengan lubang: limit ada, fungsi tak kontinu', svg('Garis dengan titik berlubang', `<path class="line" d="M45 145L290 35"/><circle class="hole" cx="168" cy="90" r="7"/>${text(180, 108, 'limit ada')}`)],
  'kul-statistika-deskriptif': ['Ukuran data', cols(['Mean', 'rata-rata'], ['Median', 'nilai tengah'], ['Modus', 'paling sering'], ['Simpangan baku', 'sebaran'])],
  'kul-dasar-algoritma': ['Alur algoritma', flow('Masukan', 'Proses', 'Percabangan / perulangan', 'Keluaran')],
  'kul-menulis-akademik': ['Proses menulis', flow('Topik', 'Kerangka', 'Draf', 'Kutipan', 'Revisi')],
  'kul-logika': ['Kapan bernilai salah', cols(['p ∧ q', 'salah satu salah'], ['p ∨ q', 'keduanya salah'], ['p → q', 'p benar, q salah'])],
  'kul-pancasila': ['Kedudukan Pancasila', cols(['Dasar negara', 'sumber hukum'], ['Pandangan hidup', 'pedoman sikap'], ['Ideologi terbuka', 'mengikuti zaman'])],
  'kul-kewarganegaraan': ['Hak dan kewajiban', cols(['Hak', 'pendidikan, pekerjaan, berpendapat'], ['Kewajiban', 'taat hukum, bela negara, pajak'])],
  'kul-fisika': ['Energi berubah bentuk', flow('Energi potensial', 'jatuh', 'Energi kinetik')],
  'kul-biologi': ['Dari gen ke protein', flow('DNA', 'transkripsi', 'RNA', 'translasi', 'Protein')],
  'kul-ekonomi': ['Permintaan dan penawaran', svg('Kurva permintaan turun, penawaran naik', `<path class="line" d="M55 35L280 145"/><path class="line two" d="M55 145L280 35"/><circle cx="167" cy="90" r="6"/>${text(285, 150, 'D')}${text(285, 35, 'S')}${text(178, 94, 'seimbang')}`)],
  'kul-akuntansi': ['Persamaan dasar akuntansi', cols(['Aset', 'milik usaha'], ['= Liabilitas', 'utang'], ['+ Ekuitas', 'modal'])],
  'kul-hukum': ['Dua ranah hukum', cols(['Publik', 'negara dan warga: pidana, tata negara'], ['Privat', 'antarwarga: perdata, dagang'])],
  'kul-sosiologi': ['Sosialisasi', flow('Keluarga', 'Sekolah', 'Teman sebaya', 'Masyarakat')],
};

export const visual = id => VISUALS[id]
  ? `<figure class="panel visual">${VISUALS[id][1]}<figcaption>${VISUALS[id][0]}</figcaption></figure>` : '';
