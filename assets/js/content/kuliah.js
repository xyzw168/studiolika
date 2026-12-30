export default [
  {
    id: 'kul-limit-kekontinuan',
    path: 'kuliah',
    subject: 'Matematika',
    title: 'Limit dan Kekontinuan',
    minutes: 15,
    sections: [
      {h: 'Gagasan limit', html: '<p>$\\lim_{x \\to a} f(x)=L$ berarti nilai $f(x)$ dapat dibuat sedekat mungkin ke $L$ dengan mengambil $x$ cukup dekat ke $a$, tanpa harus $x=a$. Secara formal: untuk setiap $\\varepsilon \\gt 0$ ada $\\delta \\gt 0$ sehingga $0 \\lt |x-a| \\lt \\delta$ mengakibatkan $|f(x)-L| \\lt \\varepsilon$.</p><p>Limit ada jika limit kiri dan limit kanan ada dan sama.</p>'},
      {h: 'Teknik menghitung', html: '<ul><li>Coba substitusi langsung untuk fungsi yang kontinu.</li><li>Bentuk $\\frac{0}{0}$: faktorkan atau kalikan dengan sekawan.</li><li>Trigonometri: $\\lim_{x \\to 0}\\dfrac{\\sin x}{x}=1$, dengan $x$ dalam radian.</li><li>Di tak hingga, bagi dengan pangkat tertinggi pada penyebut.</li></ul>'},
      {h: 'Kekontinuan', html: '<p>Fungsi $f$ <strong>kontinu</strong> di $a$ jika ketiga syarat terpenuhi:</p><ol><li>$f(a)$ terdefinisi.</li><li>$\\lim_{x \\to a} f(x)$ ada.</li><li>Nilai limit sama dengan $f(a)$.</li></ol><p>Diskontinuitas yang <em>dapat dihapus</em> terjadi bila limit ada tetapi $f(a)$ tidak ada atau berbeda. Diskontinuitas loncatan terjadi bila limit kiri dan kanan berbeda.</p>'},
    ],
    example: {q: 'Tentukan nilai $f(2)$ agar $f(x)=\\dfrac{x^2-x-2}{x-2}$ (untuk $x \\neq 2$) kontinu di $x=2$.', steps: [
      'Substitusi langsung menghasilkan $\\frac{0}{0}$.',
      'Faktorkan: $\\dfrac{(x-2)(x+1)}{x-2}=x+1$ untuk $x \\neq 2$.',
      'Limitnya $2+1=3$.',
      'Jadi definisikan $f(2)=3$.',
    ]},
    cards: [
      ['Kapan limit di $a$ ada?', 'Limit kiri dan kanan ada dan sama'],
      ['$\\lim_{x \\to 0}\\dfrac{\\sin x}{x}$', '$1$ (x dalam radian)'],
      ['Tiga syarat kontinu di $a$', '$f(a)$ ada, limit ada, keduanya sama'],
      ['Cara umum mengatasi bentuk $\\frac{0}{0}$ aljabar', 'Faktorkan atau kalikan sekawan'],
      ['Diskontinuitas dapat dihapus', 'Limit ada, tetapi nilai fungsi tidak ada atau berbeda'],
      ['Diskontinuitas loncatan', 'Limit kiri tidak sama dengan limit kanan'],
    ],
    quiz: [
      {q: 'Nilai $\\lim_{x \\to 2} (x^2+3x)$ adalah ...', o: ['$6$', '$8$', '$10$', '$12$', '$14$'], k: 2, why: 'Polinomial kontinu, substitusi: $4+6=10$.'},
      {q: 'Nilai $\\lim_{x \\to 3} \\dfrac{x^2-9}{x-3}$ adalah ...', o: ['$0$', '$3$', 'tidak ada', '$6$', '$9$'], k: 3, why: 'Faktorkan menjadi $x+3$, sehingga limitnya $6$.'},
      {q: 'Nilai $\\lim_{x \\to 0} \\dfrac{\\sin 5x}{2x}$ adalah ...', o: ['$\\frac{5}{2}$', '$\\frac{2}{5}$', '$1$', '$5$', '$0$'], k: 0, why: '$\\dfrac{\\sin 5x}{2x}=\\dfrac{5}{2} \\cdot \\dfrac{\\sin 5x}{5x}$, limitnya $\\dfrac{5}{2}$.'},
      {q: 'Nilai $\\lim_{x \\to \\infty} \\dfrac{3x^2+x}{6x^2-5}$ adalah ...', o: ['$0$', '$\\frac{1}{2}$', '$1$', '$2$', '$\\infty$'], k: 1, why: 'Bagi dengan $x^2$: hasilnya $3/6=1/2$.'},
      {q: 'Diketahui $f(x)=x+k$ untuk $x \\lt 2$ dan $f(x)=x^2$ untuk $x \\ge 2$. Agar $f$ kontinu di $x=2$, nilai $k$ adalah ...', o: ['$-2$', '$0$', '$1$', '$4$', '$2$'], k: 4, why: 'Limit kiri $2+k$ harus sama dengan $f(2)=4$, sehingga $k=2$.'},
      {q: 'Nilai $\\lim_{x \\to 0} \\dfrac{\\sqrt{x+4}-2}{x}$ adalah ...', o: ['$0$', '$\\frac{1}{4}$', '$\\frac{1}{2}$', '$2$', '$4$'], k: 1, why: 'Kalikan sekawan: bentuknya menjadi $\\dfrac{1}{\\sqrt{x+4}+2}$, limitnya $\\dfrac{1}{4}$.'},
    ],
  },
  {
    id: 'kul-statistika-deskriptif',
    path: 'kuliah',
    subject: 'Statistika',
    title: 'Statistika Deskriptif',
    minutes: 14,
    sections: [
      {h: 'Data dan tujuannya', html: '<p>Statistika deskriptif <strong>meringkas data yang dimiliki</strong> tanpa menarik kesimpulan tentang populasi yang lebih luas. Data <em>kategorik</em> (nominal, ordinal) berbeda dari data <em>numerik</em> (interval, rasio), dan jenisnya menentukan ringkasan serta grafik yang masuk akal.</p>'},
      {h: 'Ukuran pemusatan', html: '<ul><li><strong>Rata-rata</strong>: $\\bar{x}=\\dfrac{\\sum x_i}{n}$, peka terhadap nilai ekstrem.</li><li><strong>Median</strong>: nilai tengah data terurut; jika $n$ genap, rata-rata dua nilai tengah. Lebih tahan terhadap pencilan.</li><li><strong>Modus</strong>: nilai yang paling sering muncul, cocok pula untuk data kategorik.</li></ul>'},
      {h: 'Ukuran penyebaran', html: '<ul><li>Jangkauan: maksimum dikurangi minimum.</li><li>Variansi sampel: $s^2=\\dfrac{\\sum (x_i-\\bar{x})^2}{n-1}$. Variansi populasi memakai pembagi $N$.</li><li>Simpangan baku $s$ adalah akar variansi, satuannya sama dengan data.</li><li>Rentang antarkuartil: $Q_3-Q_1$, memuat sekitar 50% data di tengah.</li></ul>'},
    ],
    example: {q: 'Hitung rata-rata, median, dan simpangan baku sampel dari data $5, 7, 8, 10, 20$.', steps: [
      'Rata-rata: $50/5=10$.',
      'Median: nilai ketiga, yaitu $8$.',
      'Jumlah kuadrat simpangan: $25+9+4+0+100=138$.',
      'Variansi sampel $138/4=34{,}5$, simpangan baku $\\sqrt{34{,}5} \\approx 5{,}87$.',
      'Rata-rata lebih besar dari median karena tertarik oleh nilai $20$.',
    ]},
    cards: [
      ['Rata-rata sampel', '$\\bar{x}=\\dfrac{\\sum x_i}{n}$'],
      ['Ukuran pusat yang tahan pencilan', 'Median'],
      ['Pembagi variansi sampel', '$n-1$'],
      ['Simpangan baku', 'Akar kuadrat variansi'],
      ['Rentang antarkuartil', '$Q_3-Q_1$'],
      ['Ukuran pusat untuk data nominal', 'Modus'],
    ],
    quiz: [
      {q: 'Rata-rata dari $4, 7, 9, 10, 15$ adalah ...', o: ['$8$', '$9$', '$10$', '$11$', '$45$'], k: 1, why: 'Jumlahnya $45$, dibagi $5$ menjadi $9$.'},
      {q: 'Median dari $8, 3, 5, 12, 7, 10$ adalah ...', o: ['$5$', '$7$', '$8$', '$8{,}5$', '$7{,}5$'], k: 4, why: 'Urutan: $3, 5, 7, 8, 10, 12$. Median $(7+8)/2=7{,}5$.'},
      {q: 'Gaji di sebuah kantor kecil umumnya mirip, kecuali satu orang yang gajinya jauh lebih tinggi. Ukuran pusat paling mewakili gaji pegawai pada umumnya adalah ...', o: ['rata-rata', 'jangkauan', 'variansi', 'median', 'simpangan baku'], k: 3, why: 'Median tidak banyak terpengaruh nilai ekstrem.'},
      {q: 'Variansi sampel dari data $2, 4, 6, 8$ adalah ...', o: ['$\\frac{20}{3}$', '$5$', '$20$', '$4$', '$\\frac{10}{3}$'], k: 0, why: 'Rata-rata $5$, jumlah kuadrat simpangan $9+1+1+9=20$, dibagi $n-1=3$.'},
      {q: 'Kelas A (20 mahasiswa) memiliki rata-rata 70 dan kelas B (30 mahasiswa) memiliki rata-rata 80. Rata-rata gabungannya adalah ...', o: ['$74$', '$75$', '$76$', '$77$', '$78$'], k: 2, why: '$(20 \\cdot 70+30 \\cdot 80)/50=3800/50=76$.'},
      {q: 'Data $x$ memiliki simpangan baku $3$. Setiap nilai diubah menjadi $y=2x+5$. Simpangan baku $y$ adalah ...', o: ['$3$', '$6$', '$8$', '$11$', '$12$'], k: 1, why: 'Penambahan konstanta tidak mengubah sebaran, sedangkan pengali $2$ menggandakan simpangan baku.'},
    ],
  },
  {
    id: 'kul-dasar-algoritma',
    path: 'kuliah',
    subject: 'Informatika',
    title: 'Dasar Algoritma',
    minutes: 14,
    sections: [
      {h: 'Apa itu algoritma', html: '<p><strong>Algoritma</strong> adalah urutan langkah yang jelas untuk menyelesaikan masalah. Algoritma yang baik punya masukan yang terdefinisi (boleh nol), minimal satu keluaran, langkah yang tidak ambigu dan dapat dikerjakan, serta pasti berhenti. Algoritma dapat ditulis sebagai pseudocode atau diagram alir sebelum dijadikan program.</p>'},
      {h: 'Tiga struktur kendali', html: '<ul><li><strong>Urutan</strong>: langkah dijalankan satu per satu.</li><li><strong>Percabangan</strong>: if/else memilih langkah berdasarkan kondisi.</li><li><strong>Perulangan</strong>: for atau while mengulang langkah selama syarat berlaku.</li></ul><p>Untuk memeriksa kebenaran, lakukan <em>tracing</em>: catat nilai variabel di setiap langkah dan uji kasus batas.</p>'},
      {h: 'Efisiensi', html: '<p>Notasi Big-O menggambarkan batas atas pertumbuhan jumlah operasi terhadap ukuran masukan $n$.</p><table><tr><th>Algoritma</th><th>Kasus terburuk</th></tr><tr><td>Pencarian linear</td><td>$O(n)$</td></tr><tr><td>Pencarian biner (data terurut)</td><td>$O(\\log n)$</td></tr><tr><td>Bubble sort</td><td>$O(n^2)$</td></tr><tr><td>Merge sort</td><td>$O(n \\log n)$</td></tr></table>'},
    ],
    example: {q: 'Rancang algoritma untuk mencari nilai terbesar dari daftar $n$ bilangan (n minimal 1), lalu uji pada 4, 9, 2.', steps: [
      'Simpan elemen pertama sebagai maks.',
      'Untuk setiap elemen berikutnya, jika elemen itu lebih besar dari maks, ganti maks.',
      'Keluarkan maks.',
      'Tracing: maks = 4, lalu 9, tetap 9 saat bertemu 2. Hasil 9.',
      'Setiap elemen diperiksa sekali, jadi kompleksitasnya $O(n)$.',
    ]},
    cards: [
      ['Algoritma', 'Urutan langkah jelas dan berhingga untuk menyelesaikan masalah'],
      ['Tiga struktur kendali', 'Urutan, percabangan, perulangan'],
      ['Tracing', 'Menelusuri nilai variabel langkah demi langkah'],
      ['Syarat pencarian biner', 'Data sudah terurut'],
      ['Kompleksitas pencarian linear', '$O(n)$'],
      ['Kompleksitas merge sort', '$O(n \\log n)$'],
    ],
    quiz: [
      {q: 'Sifat algoritma yang menjamin prosesnya tidak berjalan selamanya adalah ...', o: ['memiliki masukan', 'memiliki keluaran', 'berhingga', 'ditulis dalam bahasa pemrograman', 'memakai percabangan'], k: 2, why: 'Algoritma harus berhenti setelah sejumlah langkah berhingga.'},
      {q: 'Awalnya s = 0. Untuk i dari 1 sampai 4, jalankan s = s + 2 &times; i. Nilai akhir s adalah ...', o: ['8', '10', '16', '18', '20'], k: 4, why: 'Nilai s berturut-turut 2, 6, 12, 20.'},
      {q: 'Awalnya n = 20 dan c = 0. Selama n lebih dari 1: n menjadi hasil bagi bulat n oleh 2, lalu c bertambah 1. Nilai akhir c adalah ...', o: ['4', '3', '5', '10', '20'], k: 0, why: 'n berubah 20, 10, 5, 2, 1. Ada 4 kali pengulangan.'},
      {q: 'Banyak perbandingan maksimum pencarian biner pada 1000 data terurut (satu perbandingan tiga arah per elemen tengah) adalah sekitar ...', o: ['3', '10', '100', '500', '1000'], k: 1, why: 'Ruang cari dibagi dua tiap langkah, dan $2^{10}=1024$ sudah mencakup 1000.'},
      {q: 'Perulangan luar i dari 1 sampai n, dan perulangan dalam j dari i sampai n, masing-masing dengan satu operasi konstan. Kompleksitas waktunya adalah ...', o: ['$O(1)$', '$O(\\log n)$', '$O(n)$', '$O(n^2)$', '$O(2^n)$'], k: 3, why: 'Jumlah operasi $n(n+1)/2$, sehingga $O(n^2)$.'},
      {q: 'Bubble sort menaik dijalankan satu putaran penuh dari kiri ke kanan pada [5, 1, 4, 2]. Hasilnya adalah ...', o: ['[1, 2, 4, 5]', '[1, 5, 4, 2]', '[1, 4, 5, 2]', '[1, 4, 2, 5]', '[5, 4, 2, 1]'], k: 3, why: 'Tukar 5 dengan 1, lalu 5 dengan 4, lalu 5 dengan 2: [1, 4, 2, 5].'},
    ],
  },
  {
    id: 'kul-menulis-akademik',
    path: 'kuliah',
    subject: 'Keterampilan',
    title: 'Menulis Akademik dan Sitasi',
    minutes: 13,
    sections: [
      {h: 'Struktur tulisan', html: '<p>Tulisan akademik punya <strong>tesis</strong> yang jelas dan dapat diperdebatkan, lalu didukung argumen serta bukti. Susun pendahuluan, isi, dan simpulan. Tiap paragraf berisi satu gagasan pokok, bukti, dan penjelasan kaitannya dengan tesis. Gunakan bahasa baku, tepat, dan tidak berlebihan.</p>'},
      {h: 'Mengutip dan memparafrase', html: '<p><strong>Parafrase</strong> menyampaikan gagasan orang lain dengan susunan dan kata-kata sendiri, dan tetap wajib disitasi. Mengganti beberapa kata saja belum cukup. Pada APA edisi 7, kutipan langsung kurang dari 40 kata diapit tanda petik; 40 kata atau lebih ditulis sebagai blok menjorok tanpa tanda petik. Keduanya mencantumkan halaman bila tersedia.</p>'},
      {h: 'Sitasi dan daftar pustaka (APA 7)', html: '<ul><li>Satu penulis: (Rahma, 2022).</li><li>Dua penulis: (Sari &amp; Putra, 2021).</li><li>Tiga penulis atau lebih: (Wijaya et al., 2020).</li><li>Artikel jurnal: Nama, I. (Tahun). Judul artikel. <em>Nama Jurnal, volume</em>(nomor), halaman. DOI</li></ul><p>Daftar pustaka diurutkan menurut abjad. Banyak kampus punya pedoman sendiri (misalnya memakai dkk.), jadi ikuti pedoman kampusmu.</p>'},
    ],
    example: {q: 'Parafrasekan dan sitasi kalimat karangan ini dari Rahma (2022): "Mahasiswa yang membuat jadwal belajar cenderung lebih jarang menunda tugas."', steps: [
      'Pahami gagasannya: ada hubungan antara penjadwalan dan penundaan.',
      'Tulis ulang dengan struktur sendiri tanpa melihat teks asal.',
      'Contoh: Menurut Rahma (2022), kebiasaan menunda pekerjaan kuliah tampak lebih rendah pada mahasiswa yang merencanakan waktu belajarnya.',
      'Periksa: kata "cenderung" tidak diubah menjadi kepastian, dan sumber tercantum.',
    ]},
    cards: [
      ['Tesis', 'Klaim utama yang jelas dan dapat diperdebatkan'],
      ['Parafrase', 'Menyatakan ulang gagasan dengan bahasa sendiri, tetap disitasi'],
      ['Plagiarisme', 'Memakai karya atau gagasan orang lain tanpa pengakuan yang layak'],
      ['Kutipan langsung 40 kata atau lebih (APA 7)', 'Blok menjorok tanpa tanda petik'],
      ['Sitasi tiga penulis atau lebih (APA 7)', 'Penulis pertama diikuti et al.'],
      ['Urutan daftar pustaka APA', 'Abjad nama penulis'],
    ],
    quiz: [
      {q: 'Manakah kalimat tesis yang paling baik?', o: ['Internet adalah jaringan komputer.', 'Makalah ini membahas internet.', 'Apakah internet itu penting?', 'Internet sangat banyak sekali manfaatnya bagi semua orang.', 'Pembatasan notifikasi saat belajar layak diterapkan mahasiswa karena dapat mengurangi gangguan perhatian.'], k: 4, why: 'Klaimnya spesifik, dapat diperdebatkan, dan menyebut alasan.'},
      {q: 'Sitasi dalam kurung yang tepat (APA 7) untuk karya Sari dan Putra tahun 2021 adalah ...', o: ['(Sari dan Putra: 2021)', '(Sari &amp; Putra, 2021)', '(Sari, Putra. 2021)', '(2021, Sari &amp; Putra)', '(Sari et al., 2021)'], k: 1, why: 'Dua penulis dalam kurung dihubungkan dengan tanda dan (&), diikuti koma dan tahun.'},
      {q: 'Untuk karya tiga penulis (Wijaya, Lestari, dan Hadi, 2020), sitasi pertama dalam kurung menurut APA 7 adalah ...', o: ['(Wijaya et al., 2020)', '(Wijaya, Lestari, &amp; Hadi, 2020)', '(Wijaya &amp; Lestari, 2020)', '(Hadi et al., 2020)', '(Wijaya, 2020)'], k: 0, why: 'APA 7 memakai et al. sejak sitasi pertama untuk tiga penulis atau lebih.'},
      {q: 'Kamu mengutip persis 55 kata dari sebuah buku. Format yang sesuai APA 7 adalah ...', o: ['diapit tanda petik di dalam paragraf', 'ditulis miring tanpa sitasi', 'blok menjorok tanpa tanda petik, dengan sitasi dan halaman', 'cukup dicantumkan di daftar pustaka', 'blok menjorok dengan tanda petik tanpa halaman'], k: 2, why: 'Kutipan 40 kata atau lebih menjadi blok tanpa tanda petik dan tetap bersitasi.'},
      {q: 'Seorang mahasiswa mengganti beberapa kata dengan sinonim, mempertahankan susunan kalimat asli, dan tidak mencantumkan sumber. Tindakan ini ...', o: ['parafrase yang sah', 'kutipan langsung', 'ringkasan yang baik', 'plagiarisme', 'pengetahuan umum'], k: 3, why: 'Gagasan dan susunan orang lain dipakai tanpa pengakuan.'},
      {q: 'Susunan unsur utama referensi artikel jurnal menurut APA 7 adalah ...', o: ['judul, penulis, jurnal, tahun', 'penulis, judul, tahun, kota terbit', 'penulis, tahun, judul artikel, nama jurnal, volume(nomor), halaman, DOI', 'tahun, penulis, nama jurnal, judul artikel', 'nama jurnal, penulis, DOI, tahun'], k: 2, why: 'Urutannya penulis, tahun, judul artikel, lalu keterangan jurnal dan DOI.'},
    ],
  },
  {
   "id": "kul-logika",
   "path": "kuliah",
   "subject": "Matematika Diskret",
   "title": "Logika Proposisi",
   "minutes": 15,
   "sections": [
    {
     "h": "Proposisi",
     "html": "<p>Proposisi adalah kalimat yang bernilai benar atau salah, tidak keduanya. \"7 bilangan prima\" proposisi, \"Tutup pintunya\" bukan.</p>"
    },
    {
     "h": "Operator",
     "html": "<ul><li>$\\neg p$: negasi.</li><li>$p\\wedge q$: benar jika keduanya benar.</li><li>$p\\vee q$: salah hanya jika keduanya salah.</li><li>$p\\to q$: salah hanya jika $p$ benar dan $q$ salah.</li><li>$p\\leftrightarrow q$: benar jika nilainya sama.</li></ul>"
    },
    {
     "h": "Ekuivalensi",
     "html": "<p>$p\\to q\\equiv\\neg p\\vee q\\equiv\\neg q\\to\\neg p$. Hukum De Morgan: $\\neg(p\\wedge q)\\equiv\\neg p\\vee\\neg q$.</p>"
    }
   ],
   "example": {
    "q": "Kapan \"jika saya lulus, saya traktir\" dianggap ingkar?",
    "steps": [
     "Bentuknya $p\\to q$.",
     "Salah hanya saat $p$ benar dan $q$ salah.",
     "Yaitu lulus tetapi tidak mentraktir."
    ]
   },
   "cards": [
    [
     "$p\\to q$ salah",
     "Saat $p$ benar, $q$ salah."
    ],
    [
     "Kontraposisi",
     "$\\neg q\\to\\neg p$"
    ],
    [
     "De Morgan",
     "$\\neg(p\\vee q)\\equiv\\neg p\\wedge\\neg q$"
    ],
    [
     "Tautologi",
     "Selalu benar."
    ],
    [
     "Kontradiksi",
     "Selalu salah."
    ],
    [
     "Baris tabel",
     "$2^n$ untuk $n$ proposisi."
    ]
   ],
   "quiz": [
    {
     "q": "Yang merupakan proposisi",
     "o": [
      "Siapa namamu?",
      "Buka bukumu!",
      "Semoga sukses.",
      "Jakarta ada di Pulau Jawa.",
      "$x+1$"
     ],
     "k": 3,
     "why": "Bisa dinilai benar."
    },
    {
     "q": "Nilai $p\\wedge q$ jika $p$ benar dan $q$ salah",
     "o": [
      "benar",
      "keduanya",
      "salah",
      "tidak tentu",
      "tautologi"
     ],
     "k": 2,
     "why": "Konjungsi butuh keduanya benar."
    },
    {
     "q": "$p\\to q$ ekuivalen dengan",
     "o": [
      "$p\\wedge\\neg q$",
      "$q\\to p$",
      "$\\neg p\\to\\neg q$",
      "$\\neg p\\vee q$",
      "$p\\vee q$"
     ],
     "k": 3,
     "why": "Bentuk disjungsinya."
    },
    {
     "q": "$p\\vee\\neg p$ adalah",
     "o": [
      "kontradiksi",
      "kontingensi",
      "tautologi",
      "bukan proposisi",
      "implikasi"
     ],
     "k": 2,
     "why": "Selalu benar."
    },
    {
     "q": "Banyak baris tabel kebenaran untuk 3 proposisi",
     "o": [
      "$3$",
      "$6$",
      "$9$",
      "$16$",
      "$8$"
     ],
     "k": 4,
     "why": "$2^3$."
    },
    {
     "q": "Negasi $p\\wedge q$",
     "o": [
      "$\\neg p\\vee\\neg q$",
      "$\\neg p\\wedge\\neg q$",
      "$p\\vee q$",
      "$\\neg p\\to q$",
      "$p\\wedge\\neg q$"
     ],
     "k": 0,
     "why": "De Morgan."
    }
   ]
  }
];
