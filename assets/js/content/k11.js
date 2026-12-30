export default [
  {
    id: 'mat11-komposisi',
    path: '11',
    subject: 'Matematika',
    title: 'Komposisi dan Invers Fungsi',
    minutes: 15,
    sections: [
      {h: 'Komposisi fungsi', html: '<p>Komposisi berarti memasukkan hasil satu fungsi ke fungsi lain: $(f \\circ g)(x) = f(g(x))$. Kerjakan <strong>dari dalam</strong>: hitung $g$ dulu, lalu $f$. Umumnya $f \\circ g \\neq g \\circ f$.</p><p>Contoh: $f(x) = x^2$ dan $g(x) = x + 1$ memberi $(f \\circ g)(x) = (x+1)^2$, sedangkan $(g \\circ f)(x) = x^2 + 1$.</p>'},
      {h: 'Fungsi invers', html: '<p>Invers $f^{-1}$ membalik kerja $f$: jika $f(a) = b$, maka $f^{-1}(b) = a$. Fungsi punya invers jika <strong>bijektif</strong>, yaitu setiap keluaran berasal dari tepat satu masukan dan seluruh kodomain tercapai. Cara mencarinya:</p><ol><li>Tulis $y = f(x)$.</li><li>Nyatakan $x$ dalam $y$.</li><li>Ganti $y$ menjadi $x$.</li></ol>'},
      {h: 'Sifat penting', html: '<ul><li>$(f \\circ f^{-1})(x) = x$</li><li>$(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$ (urutan dibalik)</li><li>Grafik $f$ dan $f^{-1}$ simetris terhadap garis $y = x$.</li><li>Untuk $f(x) = \\frac{ax+b}{cx+d}$ dengan $ad \\neq bc$ dan $c \\neq 0$, diperoleh $f^{-1}(x) = \\frac{-dx+b}{cx-a}$.</li></ul><p>Perhatikan pula domain: penyebut tidak boleh nol dan bilangan di bawah akar tidak boleh negatif.</p>'},
    ],
    example: {q: 'Tentukan invers $f(x) = \\frac{2x+1}{x-3}$, $x \\neq 3$.', steps: ['$y(x-3) = 2x+1$.', '$xy - 2x = 3y + 1$, sehingga $x(y-2) = 3y+1$.', '$x = \\frac{3y+1}{y-2}$, jadi $f^{-1}(x) = \\frac{3x+1}{x-2}$ dengan $x \\neq 2$.']},
    cards: [
      ['$(f \\circ g)(x)$', '$f(g(x))$, kerjakan $g$ dulu'],
      ['Apakah komposisi komutatif?', 'Umumnya tidak'],
      ['Syarat fungsi memiliki invers', 'Bijektif'],
      ['$(f \\circ g)^{-1}$', '$g^{-1} \\circ f^{-1}$'],
      ['Invers $f(x) = ax + b$, $a \\neq 0$', '$\\frac{x-b}{a}$'],
      ['Hubungan grafik $f$ dan $f^{-1}$', 'Pencerminan terhadap garis $y = x$'],
    ],
    quiz: [
      {q: 'Jika $f(x) = 2x+1$ dan $g(x) = x-3$, nilai $(f \\circ g)(5)$ adalah ...', o: ['8', '11', '5', '7', '2'], k: 2, why: '$g(5) = 2$, lalu $f(2) = 5$.'},
      {q: 'Invers dari $f(x) = 3x - 6$ adalah ...', o: ['$\\frac{x+6}{3}$', '$\\frac{x-6}{3}$', '$3x+6$', '$\\frac{x}{3} - 2$', '$6 - 3x$'], k: 0, why: '$y = 3x - 6$ memberi $x = \\frac{y+6}{3}$.'},
      {q: 'Jika $f(x) = x^2 + 1$ dan $g(x) = 2x$, maka $(g \\circ f)(x)$ adalah ...', o: ['$4x^2+1$', '$2x^2+1$', '$x^2+2x+1$', '$2x^2+2$', '$2x^3+2x$'], k: 3, why: '$g(f(x)) = 2(x^2+1) = 2x^2+2$.'},
      {q: 'Jika $f(x) = \\frac{x+2}{x-1}$, $x \\neq 1$, maka $f^{-1}(4)$ adalah ...', o: ['1', '2', '3', '$\\frac12$', '6'], k: 1, why: 'Selesaikan $\\frac{x+2}{x-1} = 4$: $x+2 = 4x-4$, $x = 2$.'},
      {q: 'Diketahui $g(x) = x+2$ dan $(f \\circ g)(x) = x^2+4x+3$. Maka $f(x)$ adalah ...', o: ['$x^2+3$', '$x^2+4x+1$', '$x^2+1$', '$x^2-4$', '$x^2-1$'], k: 4, why: '$x^2+4x+3 = (x+2)^2 - 1$, jadi $f(t) = t^2-1$.'},
      {q: 'Jika $f(x) = 2x$ dan $g(x) = x+5$, maka $(f \\circ g)^{-1}(16)$ adalah ...', o: ['13', '3', '8', '5,5', '42'], k: 1, why: '$f(g(x)) = 2x+10 = 16$, sehingga $x = 3$.'},
    ],
  },
  {
    id: 'fis11-newton',
    path: '11',
    subject: 'Fisika',
    title: 'Hukum Newton dan Dinamika',
    minutes: 15,
    sections: [
      {h: 'Tiga hukum Newton', html: '<ul><li><strong>I:</strong> jika resultan gaya nol, benda diam tetap diam dan benda bergerak tetap bergerak lurus beraturan.</li><li><strong>II:</strong> $\\Sigma F = ma$. Percepatan searah resultan gaya.</li><li><strong>III:</strong> aksi dan reaksi sama besar, berlawanan arah, dan bekerja pada <em>dua benda berbeda</em>, sehingga tidak saling meniadakan.</li></ul><p>Massa adalah ukuran kelembaman: makin besar massanya, makin sulit keadaan geraknya diubah.</p>'},
      {h: 'Gaya yang sering muncul', html: '<ul><li><strong>Berat:</strong> $w = mg$, menuju pusat bumi.</li><li><strong>Normal:</strong> tegak lurus bidang sentuh.</li><li><strong>Tegangan tali:</strong> menarik sepanjang tali.</li><li><strong>Gesek:</strong> statis $f_s \\le \\mu_s N$, kinetis $f_k = \\mu_k N$.</li></ul><p>Gaya normal tidak selalu sama dengan berat. Nilainya berubah jika ada dorongan miring, bidang miring, atau percepatan vertikal.</p><p>Pada bidang miring bersudut $\\theta$ tanpa gaya lain, komponen berat sejajar bidang $mg \\sin\\theta$ dan $N = mg \\cos\\theta$.</p>'},
      {h: 'Strategi menyelesaikan', html: '<ol><li>Pilih benda atau sistem.</li><li>Gambar <strong>diagram gaya bebas</strong>.</li><li>Tentukan sumbu, searah gerak biasanya positif.</li><li>Tulis $\\Sigma F = ma$ tiap sumbu.</li></ol><p>Untuk benda yang dihubungkan tali ringan dan tak mulur, percepatannya sama besar. Hitung percepatan dari seluruh sistem, lalu tegangan dari salah satu benda.</p>'},
    ],
    example: {q: 'Balok 2 kg ditarik gaya mendatar 10 N di lantai kasar dengan $\\mu_k = 0{,}2$ dan $g = 10$ m/s². Balok sudah bergerak. Berapa percepatannya?', steps: ['$N = mg = 20$ N.', '$f_k = 0{,}2 \\times 20 = 4$ N.', '$a = \\frac{10 - 4}{2} = 3$ m/s².']},
    cards: [
      ['Hukum I Newton', 'Resultan nol: diam atau gerak lurus beraturan'],
      ['Hukum II Newton', '$\\Sigma F = ma$'],
      ['Ciri pasangan aksi-reaksi', 'Sama besar, berlawanan, pada benda berbeda'],
      ['Gaya gesek kinetis', '$f_k = \\mu_k N$'],
      ['Komponen berat sejajar bidang miring', '$mg \\sin\\theta$'],
      ['Satuan newton', '$1 \\text{ N} = 1 \\text{ kg m/s}^2$'],
    ],
    quiz: [
      {q: 'Benda 5 kg mengalami resultan gaya 20 N. Percepatannya ...', o: ['100 m/s²', '25 m/s²', '15 m/s²', '4 m/s²', '0,25 m/s²'], k: 3, why: '$a = 20/5 = 4$ m/s².'},
      {q: 'Penumpang terdorong ke depan saat bus direm mendadak. Peristiwa ini dijelaskan oleh ...', o: ['Hukum I Newton', 'Hukum III Newton', 'Hukum Ohm', 'Hukum Archimedes', 'Hukum Hooke'], k: 0, why: 'Tubuh cenderung mempertahankan keadaan geraknya (kelembaman).'},
      {q: 'Benda meluncur di bidang miring licin bersudut $30^\\circ$ dengan $g = 10$ m/s². Percepatannya ...', o: ['10 m/s²', '8,7 m/s²', '5 m/s²', '3 m/s²', '2,5 m/s²'], k: 2, why: '$a = g \\sin 30^\\circ = 5$ m/s².'},
      {q: 'Orang bermassa 50 kg berada di lift yang dipercepat ke atas 2 m/s² ($g = 10$ m/s²). Gaya normal lantai lift ...', o: ['400 N', '600 N', '500 N', '100 N', '1000 N'], k: 1, why: '$N - mg = ma$, $N = 50(10+2) = 600$ N.'},
      {q: 'Balok 2 kg dan 3 kg dihubungkan tali di lantai licin. Balok 3 kg ditarik 20 N ke depan. Tegangan tali penghubung ...', o: ['20 N', '12 N', '4 N', '10 N', '8 N'], k: 4, why: '$a = 20/5 = 4$ m/s². Balok 2 kg hanya ditarik tali: $T = 2 \\times 4 = 8$ N.'},
      {q: 'Balok 4 kg diam di lantai kasar ($\\mu_s = 0{,}5$, $g = 10$ m/s²) lalu didorong mendatar 12 N. Gaya geseknya ...', o: ['0 N', '8 N', '12 N', '20 N', '40 N'], k: 2, why: 'Gesek statis maksimum $0{,}5 \\times 40 = 20$ N. Karena dorongan lebih kecil, balok diam dan gesek = 12 N.'},
    ],
  },
  {
    id: 'kim11-stoikiometri',
    path: '11',
    subject: 'Kimia',
    title: 'Stoikiometri',
    minutes: 16,
    sections: [
      {h: 'Konsep mol', html: '<p>Satu <strong>mol</strong> berisi $6{,}02 \\times 10^{23}$ partikel. Hubungan penting:</p><ul><li>$n = \\frac{\\text{massa}}{M_r}$ (massa molar dalam g/mol)</li><li>$n = \\frac{\\text{jumlah partikel}}{6{,}02 \\times 10^{23}}$</li><li>Gas pada STP (0 °C, 1 atm): $n = \\frac{V}{22{,}4 \\text{ L}}$</li><li>Larutan: $n = M \\times V$ (V dalam liter)</li></ul>'},
      {h: 'Persamaan reaksi', html: '<p>Setarakan reaksi agar jumlah tiap atom sama di kedua ruas. Ubah hanya <strong>koefisien</strong>, jangan indeks rumus. Koefisien menyatakan perbandingan mol, bukan perbandingan massa. Contoh: $2H_2 + O_2 \\rightarrow 2H_2O$.</p><p>Artinya 2 mol hidrogen bereaksi dengan 1 mol oksigen menghasilkan 2 mol air. Massa total sebelum dan sesudah reaksi tetap (hukum kekekalan massa), yaitu 4 g + 32 g = 36 g.</p><p>Alur hitung: besaran diketahui, ubah ke mol, pakai perbandingan koefisien, ubah ke besaran yang diminta.</p>'},
      {h: 'Pereaksi pembatas', html: '<p>Pereaksi yang habis lebih dulu membatasi jumlah produk. Caranya, bagi mol tiap pereaksi dengan koefisiennya; hasil <strong>terkecil</strong> adalah pembatas. Persen hasil $= \\frac{\\text{hasil nyata}}{\\text{hasil teoretis}} \\times 100\\%$.</p><p>Hasil teoretis selalu dihitung dari pereaksi pembatas. Pereaksi lain tersisa sebanyak mol awal dikurangi mol yang bereaksi.</p>'},
    ],
    example: {q: 'Berapa gram air terbentuk dari 4 g $H_2$ dengan $O_2$ berlebih? ($A_r$ H = 1, O = 16)', steps: ['Mol $H_2 = 4/2 = 2$ mol.', 'Dari $2H_2 + O_2 \\rightarrow 2H_2O$, mol air = 2 mol.', 'Massa air $= 2 \\times 18 = 36$ g.']},
    cards: [
      ['Bilangan Avogadro', '$6{,}02 \\times 10^{23}$ partikel/mol'],
      ['Mol dari massa', '$n = \\text{massa} / M_r$'],
      ['Volume molar gas pada STP (0 °C, 1 atm)', '22,4 L/mol'],
      ['Molaritas', '$M = n / V$ (mol per liter)'],
      ['Arti koefisien reaksi', 'Perbandingan mol zat'],
      ['Pereaksi pembatas', 'Yang mol dibagi koefisiennya paling kecil'],
    ],
    quiz: [
      {q: 'Jumlah mol dalam 36 g air ($M_r$ = 18) adalah ...', o: ['0,5', '2', '18', '54', '648'], k: 1, why: '$36/18 = 2$ mol.'},
      {q: 'Volume 0,25 mol gas pada STP (0 °C, 1 atm) adalah ...', o: ['89,6 L', '22,4 L', '11,2 L', '2,24 L', '5,6 L'], k: 4, why: '$0{,}25 \\times 22{,}4 = 5{,}6$ L.'},
      {q: 'Koefisien $a, b, c$ pada $aN_2 + bH_2 \\rightarrow cNH_3$ setara adalah ...', o: ['1, 3, 2', '1, 2, 3', '2, 3, 2', '1, 1, 2', '3, 1, 2'], k: 0, why: '$N_2 + 3H_2 \\rightarrow 2NH_3$: N = 2 dan H = 6 di kedua ruas.'},
      {q: 'Massa NaOH ($M_r$ = 40) untuk membuat 500 mL larutan 0,2 M adalah ...', o: ['40 g', '8 g', '4 g', '2 g', '0,4 g'], k: 2, why: '$n = 0{,}2 \\times 0{,}5 = 0{,}1$ mol, massa 4 g.'},
      {q: 'Sebanyak 4 mol $H_2$ direaksikan dengan 1 mol $O_2$ membentuk air. Pereaksi pembatas dan mol air yang terbentuk adalah ...', o: ['$H_2$; 4 mol', '$H_2$; 2 mol', '$O_2$; 1 mol', '$O_2$; 2 mol', '$O_2$; 4 mol'], k: 3, why: '$4/2 = 2$ dan $1/1 = 1$, jadi $O_2$ pembatas. Air = 2 mol.'},
      {q: 'Pembakaran 6 g karbon ($A_r$ C = 12, O = 16) secara teoretis menghasilkan $CO_2$. Jika yang diperoleh 17,6 g, persen hasilnya ...', o: ['60%', '80%', '88%', '90%', '75%'], k: 1, why: '$n_C = 0{,}5$ mol, massa teoretis $0{,}5 \\times 44 = 22$ g. $17{,}6/22 = 80\\%$.'},
    ],
  },
  {
    id: 'bio11-sel',
    path: '11',
    subject: 'Biologi',
    title: 'Sel',
    minutes: 14,
    sections: [
      {h: 'Dasar tentang sel', html: '<p>Sel adalah unit struktural dan fungsional terkecil makhluk hidup. <strong>Prokariotik</strong> (bakteri dan arkea) tidak memiliki membran inti. <strong>Eukariotik</strong> (protista, jamur, tumbuhan, hewan) memiliki inti bermembran serta organel bermembran.</p><p>Teori sel menyatakan bahwa semua makhluk hidup tersusun atas sel dan sel baru berasal dari sel yang sudah ada. Sel berukuran kecil memiliki luas permukaan relatif besar terhadap volumenya, sehingga pertukaran zat berlangsung efisien.</p>'},
      {h: 'Organel dan fungsinya', html: '<table><tr><th>Organel</th><th>Fungsi</th></tr><tr><td>Nukleus</td><td>menyimpan DNA, mengatur sel</td></tr><tr><td>Ribosom</td><td>sintesis protein</td></tr><tr><td>Mitokondria</td><td>respirasi aerob, menghasilkan ATP</td></tr><tr><td>Kloroplas</td><td>fotosintesis</td></tr><tr><td>RE kasar</td><td>pengolahan dan pengangkutan protein</td></tr><tr><td>Badan Golgi</td><td>modifikasi dan pengemasan</td></tr><tr><td>Lisosom</td><td>pencernaan intrasel</td></tr></table><p>Sel tumbuhan memiliki dinding selulosa, kloroplas, dan vakuola besar.</p><p>Sel hewan tidak berdinding sel dan umumnya memiliki sentriol.</p>'},
      {h: 'Membran dan transpor', html: '<p>Membran plasma bermodel <strong>mosaik fluida</strong>: lapisan ganda fosfolipid dengan protein tersisip.</p><ul><li><strong>Difusi:</strong> dari konsentrasi tinggi ke rendah, tanpa energi.</li><li><strong>Osmosis:</strong> perpindahan air melalui membran semipermeabel ke larutan yang lebih pekat zat terlarutnya.</li><li><strong>Transpor aktif:</strong> melawan gradien, memerlukan energi.</li></ul><p>Molekul kecil nonpolar menembus lipid dengan mudah, sedangkan ion dan glukosa memerlukan protein pembawa atau saluran.</p>'},
    ],
    example: {q: 'Apa yang terjadi pada sel darah merah jika dimasukkan ke air murni?', steps: ['Cairan sel lebih pekat daripada air murni.', 'Air masuk ke dalam sel secara osmosis.', 'Sel tanpa dinding akan membengkak dan dapat pecah (hemolisis).']},
    cards: [
      ['Fungsi ribosom', 'Sintesis protein'],
      ['Fungsi mitokondria', 'Respirasi aerob dan produksi ATP'],
      ['Ciri sel prokariotik', 'Tidak memiliki membran inti'],
      ['Model membran plasma', 'Mosaik fluida'],
      ['Plasmolisis', 'Membran sel tumbuhan lepas dari dinding karena air keluar'],
      ['Transpor aktif', 'Melawan gradien konsentrasi dengan energi'],
    ],
    quiz: [
      {q: 'Organel tempat fotosintesis adalah ...', o: ['mitokondria', 'ribosom', 'lisosom', 'kloroplas', 'sentriol'], k: 3, why: 'Kloroplas mengandung klorofil.'},
      {q: 'Struktur yang dimiliki sel prokariotik maupun eukariotik adalah ...', o: ['ribosom', 'mitokondria', 'nukleus', 'badan Golgi', 'retikulum endoplasma'], k: 0, why: 'Ribosom tidak bermembran dan ada pada keduanya.'},
      {q: 'Protein yang akan disekresikan umumnya melewati jalur ...', o: ['lisosom, nukleus, membran', 'RE kasar, badan Golgi, vesikel', 'mitokondria, RE halus, vakuola', 'nukleus, kloroplas, vesikel', 'badan Golgi, ribosom, RE kasar'], k: 1, why: 'Disintesis di ribosom RE kasar, dimodifikasi Golgi, lalu dikirim dengan vesikel.'},
      {q: 'Sel tumbuhan diletakkan dalam larutan garam pekat. Peristiwa yang terjadi adalah ...', o: ['hemolisis', 'sel pecah', 'plasmolisis', 'endositosis', 'sel makin turgid'], k: 2, why: 'Air keluar sel sehingga membran menjauhi dinding sel.'},
      {q: 'Pompa natrium-kalium merupakan contoh ...', o: ['difusi sederhana', 'osmosis', 'difusi terfasilitasi', 'eksositosis', 'transpor aktif'], k: 4, why: 'Ion dipompa melawan gradien menggunakan ATP.'},
      {q: 'Sel dengan kebutuhan energi tinggi, seperti sel otot jantung, umumnya memiliki banyak ...', o: ['kloroplas', 'mitokondria', 'dinding sel', 'vakuola besar', 'plastida'], k: 1, why: 'Mitokondria menghasilkan ATP.'},
    ],
  },
  {
   "id": "bin11-eksplanasi",
   "path": "11",
   "subject": "Bahasa Indonesia",
   "title": "Teks Eksplanasi",
   "minutes": 12,
   "sections": [
    {
     "h": "Apa itu eksplanasi?",
     "html": "<p>Teks eksplanasi menjelaskan <strong>mengapa</strong> dan <strong>bagaimana</strong> suatu fenomena alam atau sosial terjadi.</p>"
    },
    {
     "h": "Struktur",
     "html": "<ul><li><strong>Pernyataan umum:</strong> gambaran fenomena.</li><li><strong>Urutan sebab akibat:</strong> proses terjadinya, tahap demi tahap.</li><li><strong>Interpretasi:</strong> simpulan atau pandangan penutup (boleh ada, boleh tidak).</li></ul>"
    },
    {
     "h": "Ciri kebahasaan",
     "html": "<ul><li>Konjungsi kausal: <em>karena</em>, <em>sehingga</em>, <em>akibatnya</em>.</li><li>Konjungsi kronologis: <em>mula-mula</em>, <em>kemudian</em>, <em>akhirnya</em>.</li><li>Banyak istilah teknis dan kata kerja proses.</li></ul>"
    }
   ],
   "example": {
    "q": "Susun urutan: (1) hujan turun, (2) air menguap, (3) terbentuk awan.",
    "steps": [
     "Cari sebab paling awal: penguapan oleh panas matahari.",
     "Uap air mengembun menjadi awan.",
     "Awan yang jenuh menurunkan hujan: 2, 3, 1."
    ]
   },
   "cards": [
    [
     "Tujuan eksplanasi",
     "Menjelaskan proses terjadinya fenomena."
    ],
    [
     "Konjungsi kausal",
     "karena, sebab, sehingga, akibatnya."
    ],
    [
     "Konjungsi kronologis",
     "mula-mula, lalu, kemudian, akhirnya."
    ],
    [
     "Bagian inti",
     "Urutan sebab akibat."
    ],
    [
     "Interpretasi",
     "Penutup berisi simpulan penulis."
    ],
    [
     "Contoh topik",
     "Terjadinya pelangi, banjir, urbanisasi."
    ]
   ],
   "quiz": [
    {
     "q": "Teks eksplanasi terutama menjawab pertanyaan",
     "o": [
      "mengapa dan bagaimana",
      "siapa dan kapan",
      "berapa harganya",
      "di mana membelinya",
      "apa pendapatmu"
     ],
     "k": 0,
     "why": "Eksplanasi menjelaskan sebab dan proses."
    },
    {
     "q": "Konjungsi kausal yang tepat: \"Hutan gundul ___ tanah mudah longsor.\"",
     "o": [
      "sehingga",
      "lalu",
      "meskipun",
      "atau",
      "sedangkan"
     ],
     "k": 0,
     "why": "\"Sehingga\" menandai akibat."
    },
    {
     "q": "Bagian yang berisi tahapan proses disebut",
     "o": [
      "orientasi",
      "argumentasi",
      "resolusi",
      "urutan sebab akibat",
      "rekomendasi"
     ],
     "k": 3,
     "why": "Inti eksplanasi adalah deretan sebab akibat."
    },
    {
     "q": "Konjungsi kronologis terdapat pada",
     "o": [
      "Air menguap karena panas.",
      "Banjir terjadi sebab sampah.",
      "Ia basah akibat hujan.",
      "Mula-mula air laut menguap.",
      "Tanah longsor sehingga jalan putus."
     ],
     "k": 3,
     "why": "\"Mula-mula\" menandai urutan waktu."
    },
    {
     "q": "Topik paling cocok untuk teks eksplanasi adalah",
     "o": [
      "proses terjadinya gempa bumi",
      "resep nasi goreng",
      "pengalaman liburan",
      "ulasan film",
      "surat lamaran"
     ],
     "k": 0,
     "why": "Gempa adalah fenomena dengan proses sebab akibat."
    },
    {
     "q": "Interpretasi biasanya terletak di",
     "o": [
      "judul",
      "akhir teks",
      "kalimat pertama",
      "tengah urutan",
      "catatan kaki"
     ],
     "k": 1,
     "why": "Interpretasi menutup teks."
    }
   ]
  },
  {
   "id": "mat11-matriks",
   "path": "11",
   "subject": "Matematika",
   "title": "Matriks",
   "minutes": 16,
   "sections": [
    {
     "h": "Dasar",
     "html": "<p>Matriks adalah susunan bilangan dalam baris dan kolom. Ordo $m\\times n$ berarti $m$ baris dan $n$ kolom. Penjumlahan hanya untuk ordo sama, elemen seletak dijumlahkan.</p>"
    },
    {
     "h": "Perkalian",
     "html": "<p>$A_{m\\times n}B_{n\\times p}$ menghasilkan ordo $m\\times p$. Elemen baris $i$ kolom $j$ adalah jumlah hasil kali baris $i$ dari $A$ dengan kolom $j$ dari $B$. Umumnya $AB\\neq BA$.</p>"
    },
    {
     "h": "Determinan dan invers",
     "html": "<p>Untuk $A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$: $\\det A=ad-bc$ dan $A^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$. Jika determinan nol, invers tidak ada.</p>"
    }
   ],
   "example": {
    "q": "Tentukan invers $\\begin{pmatrix}2&1\\\\5&3\\end{pmatrix}$.",
    "steps": [
     "$\\det = 2\\cdot3-1\\cdot5=1$.",
     "Tukar diagonal utama, ubah tanda diagonal lainnya.",
     "Invers $=\\begin{pmatrix}3&-1\\\\-5&2\\end{pmatrix}$."
    ]
   },
   "cards": [
    [
     "Ordo $m\\times n$",
     "$m$ baris, $n$ kolom."
    ],
    [
     "Syarat $AB$",
     "Kolom $A$ = baris $B$."
    ],
    [
     "$\\det$ ordo 2",
     "$ad-bc$"
    ],
    [
     "Matriks singular",
     "Determinan 0, tanpa invers."
    ],
    [
     "Transpos",
     "Baris menjadi kolom."
    ],
    [
     "Identitas $I$",
     "$AI=IA=A$"
    ]
   ],
   "quiz": [
    {
     "q": "Determinan $\\begin{pmatrix}4&2\\\\3&5\\end{pmatrix}$ adalah",
     "o": [
      "$14$",
      "$26$",
      "$7$",
      "$-14$",
      "$20$"
     ],
     "k": 0,
     "why": "$4\\cdot5-2\\cdot3=14$."
    },
    {
     "q": "$A$ berordo $2\\times3$ dan $B$ berordo $3\\times4$. Ordo $AB$ adalah",
     "o": [
      "$3\\times3$",
      "$4\\times2$",
      "$2\\times3$",
      "tidak terdefinisi",
      "$2\\times4$"
     ],
     "k": 4,
     "why": "Ambil baris $A$ dan kolom $B$."
    },
    {
     "q": "Matriks singular jika determinannya",
     "o": [
      "satu",
      "negatif",
      "positif",
      "nol",
      "genap"
     ],
     "k": 3,
     "why": "Tanpa invers saat determinan nol."
    },
    {
     "q": "Transpos matriks $2\\times3$ berordo",
     "o": [
      "$3\\times2$",
      "$2\\times3$",
      "$2\\times2$",
      "$3\\times3$",
      "$6\\times1$"
     ],
     "k": 0,
     "why": "Baris dan kolom bertukar."
    },
    {
     "q": "Nilai $x$ agar $\\begin{pmatrix}x&6\\\\2&3\\end{pmatrix}$ singular",
     "o": [
      "$2$",
      "$3$",
      "$6$",
      "$9$",
      "$4$"
     ],
     "k": 4,
     "why": "$3x-12=0$, jadi $x=4$."
    },
    {
     "q": "Elemen baris 1 kolom 1 dari $\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}\\begin{pmatrix}3&0\\\\4&1\\end{pmatrix}$",
     "o": [
      "$11$",
      "$3$",
      "$7$",
      "$4$",
      "$8$"
     ],
     "k": 0,
     "why": "$1\\cdot3+2\\cdot4=11$."
    }
   ]
  }
];
