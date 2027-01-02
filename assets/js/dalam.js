// Materi lengkap dan soal HOTS untuk semua materi SNBT. Buatan Studiolika, bukan soal resmi.
export default {
 "snbt-induktif": {
  "sections": [
   {
    "h": "Apa yang diuji",
    "html": "<p>Penalaran induktif menarik dugaan umum dari fakta khusus. Simpulannya <strong>mungkin</strong> benar, tidak pasti. Soal UTBK biasanya meminta salah satu dari ini:</p><ul><li>simpulan yang paling didukung data,</li><li>fakta yang memperkuat atau memperlemah pendapat,</li><li>asumsi yang diam-diam dipakai,</li><li>lanjutan pola angka atau urutan.</li></ul>"
   },
   {
    "h": "Korelasi bukan sebab akibat",
    "html": "<p>Dua hal yang naik bersama belum tentu saling menyebabkan. Cek empat kemungkinan lain:</p><ul><li><strong>Faktor ketiga</strong>: es krim dan orang tenggelam sama-sama naik karena cuaca panas.</li><li><strong>Arah terbalik</strong>: siswa rajin ikut les, atau les membuat rajin?</li><li><strong>Memilih sendiri</strong>: peserta sukarela sejak awal bisa berbeda.</li><li><strong>Kebetulan</strong>: sampel terlalu kecil.</li></ul><p>Bukti sebab akibat paling kuat datang dari percobaan dengan pembagian kelompok secara acak dan kondisi lain disamakan.</p>"
   },
   {
    "h": "Memperkuat dan memperlemah",
    "html": "<p>Tulis dulu pendapatnya dalam bentuk <em>A menyebabkan B</em>. Pilihan yang <strong>memperlemah</strong> menunjukkan penyebab lain, atau A ada tetapi B tidak. Pilihan yang <strong>memperkuat</strong> menutup penyebab lain, atau menunjukkan B hilang saat A dihilangkan. Pilihan yang hanya setopik tanpa menyentuh hubungan A dan B adalah jebakan.</p>"
   },
   {
    "h": "Membaca data",
    "html": "<ul><li>Bedakan <strong>jumlah</strong> dan <strong>persentase</strong>. Kelompok besar bisa punya jumlah lebih banyak tetapi persentase lebih kecil.</li><li>Bedakan <strong>persen</strong> dan <strong>poin persentase</strong>: dari 40% ke 50% naik 10 poin, atau 25%.</li><li>Jangan menyimpulkan di luar rentang data.</li></ul>"
   },
   {
    "h": "Strategi pola dan urutan",
    "html": "<p>Cek berurutan: selisih, rasio, selisih tingkat dua, lalu dua pola berselang (suku ganjil dan genap). Untuk soal urutan posisi, gambar kotak bernomor dan mulai dari syarat paling ketat, misalnya “tepat di belakang”.</p>"
   }
  ],
  "quiz": [
   {
    "q": "Siswa yang mengikuti kelas pagi memperoleh nilai rata-rata 12 poin lebih tinggi daripada yang tidak. Peserta kelas pagi mendaftar secara sukarela. Simpulan paling tepat adalah …",
    "o": [
     "Kelas pagi terbukti menaikkan nilai 12 poin.",
     "Semua siswa akan naik 12 poin jika diwajibkan.",
     "Siswa yang tidak ikut pasti malas belajar.",
     "Data belum cukup untuk menyatakan kelas pagi menaikkan nilai, sebab peserta memilih sendiri.",
     "Nilai tinggi menyebabkan kelas pagi diadakan."
    ],
    "k": 3,
    "why": "Peserta sukarela bisa sudah lebih termotivasi sejak awal."
   },
   {
    "q": "Penjualan payung sebuah toko naik 60% pada bulan ketika toko memasang iklan. Pemilik menyimpulkan iklan sangat berhasil. Fakta yang paling memperlemah simpulan itu adalah …",
    "o": [
     "Biaya iklan lebih mahal daripada perkiraan.",
     "Curah hujan bulan itu tiga kali lipat dari biasanya.",
     "Toko juga menjual jas hujan.",
     "Iklan dipasang di media sosial.",
     "Sebagian pembeli membayar secara nontunai."
    ],
    "k": 1,
    "why": "Hujan adalah penyebab lain yang bisa menjelaskan kenaikan."
   },
   {
    "q": "Seorang peneliti menduga pupuk X meningkatkan hasil cabai. Temuan yang paling memperkuat dugaan itu adalah …",
    "o": [
     "Banyak petani membeli pupuk X tahun ini.",
     "Petani yang memakai pupuk X umumnya punya lahan luas.",
     "Pupuk X mengandung unsur yang juga ada di pupuk lain.",
     "Hasil cabai daerah itu naik dibanding sepuluh tahun lalu.",
     "Petak yang dipilih acak dan diberi pupuk X berbuah lebih banyak daripada petak lain dengan tanah, air, dan benih sama."
    ],
    "k": 4,
    "why": "Pengacakan dan kondisi yang sama menyingkirkan penyebab lain."
   },
   {
    "q": "Diketahui barisan 2, 5, 11, 23, 47, …. Jumlah dua suku berikutnya adalah …",
    "o": [
     "238",
     "284",
     "286",
     "190",
     "382"
    ],
    "k": 2,
    "why": "Tiap suku dua kali sebelumnya ditambah 1: 95 dan 191."
   },
   {
    "q": "Barisan 4, 9, 8, 7, 16, 5, 32, …, …. Dua suku berikutnya adalah …",
    "o": [
     "3 dan 64",
     "4 dan 64",
     "3 dan 48",
     "64 dan 3",
     "5 dan 64"
    ],
    "k": 0,
    "why": "Suku ganjil 4, 8, 16, 32, 64. Suku genap 9, 7, 5, 3."
   },
   {
    "q": "<div class=\"stimulus\">Dari 120 pengguna aplikasi belajar, 90 orang lulus. Dari 80 bukan pengguna, 56 orang lulus.</div>Pernyataan yang benar adalah …",
    "o": [
     "Aplikasi menaikkan kelulusan 34 orang.",
     "Persentase lulus pengguna 34 poin lebih tinggi.",
     "Bukan pengguna lebih besar persentase lulusnya.",
     "Persentase lulus kedua kelompok hanya berbeda 5 poin.",
     "Aplikasi terbukti menjadi penyebab kelulusan."
    ],
    "k": 3,
    "why": "90/120 = 75% dan 56/80 = 70%."
   },
   {
    "q": "Kantin akan melarang sedotan plastik agar sampahnya berkurang banyak. Asumsi yang mendasari rencana itu adalah …",
    "o": [
     "Semua pembeli menyukai minuman tanpa sedotan.",
     "Sedotan bagian yang berarti dari sampah kantin dan tidak diganti barang sekali pakai lain.",
     "Harga sedotan plastik mahal.",
     "Kantin lain sudah melarang sedotan.",
     "Sampah plastik tidak bisa didaur ulang."
    ],
    "k": 1,
    "why": "Kalau porsi sedotan kecil atau diganti sampah lain, tujuannya tidak tercapai."
   },
   {
    "q": "Rani, Sani, Tio, dan Umi finis di empat urutan berbeda. Tio finis sebelum Rani. Umi bukan pertama dan bukan terakhir. Sani finis tepat setelah Umi. Yang pasti benar adalah …",
    "o": [
     "Rani finis terakhir.",
     "Umi finis kedua.",
     "Sani finis ketiga.",
     "Rani finis kedua.",
     "Tio finis pertama."
    ],
    "k": 4,
    "why": "Dua susunan mungkin: Tio, Umi, Sani, Rani atau Tio, Rani, Umi, Sani."
   }
  ]
 },
 "snbt-ppu": {
  "sections": [
   {
    "h": "Apa yang diuji",
    "html": "<p>Pengetahuan dan Pemahaman Umum menguji kosakata dalam konteks, hubungan antarkata, bentuk kata, rujukan, dan isi bacaan. Waktunya pendek, sekitar 45 detik per soal, jadi baca soalnya dulu lalu cari buktinya di teks.</p>"
   },
   {
    "h": "Makna lewat konteks",
    "html": "<ol><li>Baca kalimat sebelum dan sesudahnya.</li><li>Cari penanda: <em>yaitu</em> (definisi), <em>tetapi</em> (lawan), <em>sehingga</em> (akibat).</li><li>Ganti kata itu dengan tiap pilihan. Yang benar tidak mengubah maksud kalimat.</li></ol><p>Hati-hati: arti yang paling sering dipakai belum tentu arti di teks.</p>"
   },
   {
    "h": "Hubungan makna",
    "html": "<table><tr><th>Hubungan</th><th>Contoh</th></tr><tr><td>Sinonim</td><td>nisbi, relatif</td></tr><tr><td>Antonim</td><td>sporadis, kerap</td></tr><tr><td>Hipernim dan hiponim</td><td>unggas, itik</td></tr><tr><td>Bagian dan keseluruhan</td><td>roda, sepeda</td></tr><tr><td>Alat dan fungsi</td><td>termometer, suhu</td></tr></table><p>Pada analogi, buat dulu kalimat hubungannya, lalu pakai kalimat yang sama pada pilihan.</p>"
   },
   {
    "h": "Bentuk kata",
    "html": "<ul><li><strong>pe-an</strong> sering berarti proses: pelestarian.</li><li><strong>ke-an</strong> sering berarti keadaan atau hal: kemiskinan.</li><li><strong>-isasi</strong> berarti proses menjadi: modernisasi.</li><li><strong>ter-</strong> bisa berarti paling, tidak sengaja, atau sudah dalam keadaan.</li></ul>"
   },
   {
    "h": "Jebakan umum",
    "html": "<ul><li>Negatif ganda: <em>bukan tidak mungkin</em> berarti mungkin.</li><li>Kata mutlak seperti <em>semua</em> dan <em>pasti</em> pada simpulan, padahal teks hanya bilang <em>cenderung</em>.</li><li>Pilihan yang benar menurut pengetahuan umum tetapi tidak ada di teks.</li></ul>"
   }
  ],
  "quiz": [
   {
    "q": "<div class=\"stimulus\">Algoritma media sosial cenderung <b>mengamplifikasi</b> unggahan yang memancing emosi karena unggahan semacam itu lebih sering ditanggapi. Akibatnya, pengguna mengira pendapat paling keras adalah pendapat paling umum. Sejumlah peneliti menyarankan fitur jeda sebelum membagikan. Uji awal menunjukkan hasil menjanjikan, tetapi dilakukan pada kelompok kecil selama dua minggu.</div>Kata <b>mengamplifikasi</b> pada teks paling dekat maknanya dengan …",
    "o": [
     "menyaring isi",
     "menerjemahkan",
     "meredam",
     "memperluas jangkauan",
     "menghapus"
    ],
    "k": 3,
    "why": "Unggahan jadi lebih sering terlihat."
   },
   {
    "q": "<div class=\"stimulus\">Algoritma media sosial cenderung <b>mengamplifikasi</b> unggahan yang memancing emosi karena unggahan semacam itu lebih sering ditanggapi. Akibatnya, pengguna mengira pendapat paling keras adalah pendapat paling umum. Sejumlah peneliti menyarankan fitur jeda sebelum membagikan. Uji awal menunjukkan hasil menjanjikan, tetapi dilakukan pada kelompok kecil selama dua minggu.</div>Simpulan yang paling dapat dipertanggungjawabkan tentang fitur jeda adalah …",
    "o": [
     "Fitur itu pasti menghentikan hoaks.",
     "Manfaatnya masih perlu diuji lebih luas dan lebih lama.",
     "Fitur itu tidak berguna.",
     "Semua media sosial sudah memakainya.",
     "Pengguna menolak fitur tersebut."
    ],
    "k": 1,
    "why": "Ujinya kecil dan singkat."
   },
   {
    "q": "<div class=\"stimulus\">Algoritma media sosial cenderung <b>mengamplifikasi</b> unggahan yang memancing emosi karena unggahan semacam itu lebih sering ditanggapi. Akibatnya, pengguna mengira pendapat paling keras adalah pendapat paling umum. Sejumlah peneliti menyarankan fitur jeda sebelum membagikan. Uji awal menunjukkan hasil menjanjikan, tetapi dilakukan pada kelompok kecil selama dua minggu.</div>Frasa <b>unggahan semacam itu</b> merujuk pada unggahan yang …",
    "o": [
     "sudah dijeda",
     "berasal dari peneliti",
     "jarang ditanggapi",
     "mewakili pendapat umum",
     "memancing emosi"
    ],
    "k": 4,
    "why": "Rujukan ke kalimat yang sama."
   },
   {
    "q": "Temuan itu masih bersifat … sehingga belum layak menjadi dasar kebijakan. Kata yang tepat adalah …",
    "o": [
     "definitif",
     "mutlak",
     "tentatif",
     "imperatif",
     "normatif"
    ],
    "k": 2,
    "why": "Tentatif berarti masih sementara."
   },
   {
    "q": "<b>Mitigasi : bencana</b> sepadan dengan …",
    "o": [
     "vaksinasi : penyakit",
     "diagnosis : dokter",
     "panen : petani",
     "banjir : hujan",
     "obat : apotek"
    ],
    "k": 0,
    "why": "Upaya mengurangi dampak suatu ancaman."
   },
   {
    "q": "“Bukan tidak mungkin harga pangan naik bulan depan.” Makna kalimat itu adalah …",
    "o": [
     "Harga pangan pasti naik.",
     "Harga pangan tidak mungkin naik.",
     "Harga pangan pasti turun.",
     "Harga pangan mungkin naik bulan depan.",
     "Harga pangan sudah naik."
    ],
    "k": 3,
    "why": "Dua penyangkalan saling meniadakan."
   },
   {
    "q": "Imbuhan pada kata <b>pelestarian</b> menyatakan …",
    "o": [
     "orang yang lestari",
     "proses melestarikan",
     "tempat yang lestari",
     "alat untuk melestarikan",
     "sifat paling lestari"
    ],
    "k": 1,
    "why": "pe-an menyatakan proses."
   },
   {
    "q": "Lawan kata <b>ambigu</b> dalam kalimat “Aturan yang ambigu memicu sengketa” adalah …",
    "o": [
     "longgar",
     "ketat",
     "lama",
     "rumit",
     "jelas"
    ],
    "k": 4,
    "why": "Ambigu berarti bermakna ganda."
   }
  ]
 },
 "snbt-pbm": {
  "sections": [
   {
    "h": "Apa yang diuji",
    "html": "<p>Pemahaman Bacaan dan Menulis memintamu menyunting teks: ejaan, tanda baca, pilihan kata, kalimat efektif, kata penghubung, dan keterpaduan paragraf.</p>"
   },
   {
    "h": "Kalimat efektif",
    "html": "<ul><li>Ada subjek dan predikat yang jelas. <em>Bagi</em> atau <em>dalam</em> di depan subjek membuat subjek hilang.</li><li>Hemat: hindari <em>adalah merupakan</em>, <em>agar supaya</em>, <em>para hadirin</em>.</li><li>Paralel: <em>mendata, memilah, dan mengolah</em>, bukan <em>mendata, pemilahan</em>.</li><li>Logis: <em>waktu dan tempat kami persilakan</em> tidak logis.</li></ul>"
   },
   {
    "h": "Ejaan dan tanda baca",
    "html": "<ul><li>Preposisi <em>di, ke, dari</em> dipisah: <em>di rumah</em>. Awalan digabung: <em>ditulis</em>.</li><li>Koma dipakai jika anak kalimat mendahului induk kalimat.</li><li>Koma setelah penghubung antarkalimat: <em>Oleh karena itu, …</em></li><li>Gabungan kata berimbuhan di awal dan akhir ditulis serangkai: <em>pertanggungjawaban</em>.</li><li>Bentuk baku: analisis, apotek, risiko, izin, praktik, objek, jadwal.</li></ul>"
   },
   {
    "h": "Kata penghubung",
    "html": "<table><tr><th>Hubungan</th><th>Antarkalimat</th><th>Dalam kalimat</th></tr><tr><td>Sebab akibat</td><td>Oleh karena itu</td><td>sehingga, karena</td></tr><tr><td>Pertentangan</td><td>Namun, Akan tetapi</td><td>tetapi, sedangkan</td></tr><tr><td>Tambahan</td><td>Selain itu</td><td>serta, dan</td></tr><tr><td>Penegasan</td><td>Bahkan</td><td>malah</td></tr></table>"
   },
   {
    "h": "Kepaduan paragraf",
    "html": "<p>Temukan gagasan utama, lalu uji tiap kalimat: apakah menjelaskan gagasan itu? Kalimat yang hanya setopik longgar adalah kalimat sumbang. Untuk mengurutkan, cari kalimat tanpa kata rujukan sebagai pembuka.</p>"
   }
  ],
  "quiz": [
   {
    "q": "<div class=\"stimulus\">(1) Sampah makanan menyumbang porsi besar timbulan sampah rumah tangga. (2) Sebagian besar darinya sebenarnya masih layak dikonsumsi. (3) ____, keluarga perlu merencanakan belanja sebelum pergi ke pasar. (4) Daftar belanja membantu mencegah pembelian berlebih. (5) Harga cabai sering berubah menjelang hari raya.</div>Kata penghubung paling tepat untuk mengisi bagian kosong pada kalimat (3) adalah …",
    "o": [
     "Meskipun demikian",
     "Sebaliknya",
     "Sementara itu",
     "Oleh karena itu",
     "Padahal"
    ],
    "k": 3,
    "why": "Kalimat (3) adalah akibat dari (1) dan (2)."
   },
   {
    "q": "<div class=\"stimulus\">(1) Sampah makanan menyumbang porsi besar timbulan sampah rumah tangga. (2) Sebagian besar darinya sebenarnya masih layak dikonsumsi. (3) ____, keluarga perlu merencanakan belanja sebelum pergi ke pasar. (4) Daftar belanja membantu mencegah pembelian berlebih. (5) Harga cabai sering berubah menjelang hari raya.</div>Kalimat yang merusak kepaduan paragraf adalah …",
    "o": [
     "(1)",
     "(5)",
     "(2)",
     "(3)",
     "(4)"
    ],
    "k": 1,
    "why": "Harga cabai tidak membahas sampah makanan."
   },
   {
    "q": "<div class=\"stimulus\">(1) Sampah makanan menyumbang porsi besar timbulan sampah rumah tangga. (2) Sebagian besar darinya sebenarnya masih layak dikonsumsi. (3) ____, keluarga perlu merencanakan belanja sebelum pergi ke pasar. (4) Daftar belanja membantu mencegah pembelian berlebih. (5) Harga cabai sering berubah menjelang hari raya.</div>Kata <b>darinya</b> pada kalimat (2) merujuk pada …",
    "o": [
     "rumah tangga",
     "timbulan",
     "keluarga",
     "daftar belanja",
     "sampah makanan"
    ],
    "k": 4,
    "why": "Rujukan ke subjek kalimat (1)."
   },
   {
    "q": "Perbaikan paling tepat untuk “Bagi siswa yang terlambat diharapkan melapor” adalah …",
    "o": [
     "Bagi siswa yang terlambat, diharapkan untuk melapor.",
     "Untuk siswa terlambat diharapkan agar melapor.",
     "Siswa yang terlambat diharapkan melapor.",
     "Kepada siswa yang terlambat agar supaya melapor.",
     "Siswa terlambat, bagi mereka diharapkan melapor."
    ],
    "k": 2,
    "why": "Menghapus bagi memunculkan subjek."
   },
   {
    "q": "Penulisan yang seluruhnya benar terdapat pada …",
    "o": [
     "Di rumah sakit itu obat ditebus di apotek.",
     "Dirumah sakit itu obat di tebus di apotik.",
     "Di rumah sakit itu obat di tebus di apotek.",
     "Di rumahsakit itu obat ditebus diapotek.",
     "Di rumah sakit itu obat ditebus di apotik."
    ],
    "k": 0,
    "why": "Preposisi dipisah, awalan digabung, bentuk baku apotek."
   },
   {
    "q": "Kalimat yang memakai tanda koma dengan tepat adalah …",
    "o": [
     "Acara dipindahkan, jika hujan turun.",
     "Dia belajar keras, sehingga, lulus.",
     "Ayah membeli, buku dan pena.",
     "Jika hujan turun, acara dipindahkan.",
     "Kami, akan berangkat besok."
    ],
    "k": 3,
    "why": "Anak kalimat di depan diikuti koma."
   },
   {
    "q": "“Kegiatan itu meliputi mendata warga, … bantuan, dan melaporkan hasil.” Kata yang menjaga kesejajaran adalah …",
    "o": [
     "penyaluran",
     "menyalurkan",
     "disalurkan",
     "salurkan",
     "tersalurnya"
    ],
    "k": 1,
    "why": "Sejajar dengan mendata dan melaporkan."
   },
   {
    "q": "Gabungan kata yang ditulis benar adalah …",
    "o": [
     "pertanggung jawaban",
     "per tanggung jawaban",
     "pertanggung-jawaban",
     "pertanggungan jawab",
     "pertanggungjawaban"
    ],
    "k": 4,
    "why": "Diapit awalan dan akhiran sehingga serangkai."
   }
  ]
 },
 "snbt-pk": {
  "sections": [
   {
    "h": "Apa yang diuji",
    "html": "<p>Pengetahuan Kuantitatif memakai matematika dasar dengan cara yang tidak langsung. Hampir selalu ada jalan pintas: identitas aljabar, sifat bilangan, atau perbandingan. Kalau hitunganmu jadi sangat panjang, cari pola lain.</p>"
   },
   {
    "h": "Bilangan dan pangkat",
    "html": "<ul><li>$a^m a^n=a^{m+n}$, $(a^m)^n=a^{mn}$, $a^{-n}=\\frac{1}{a^n}$.</li><li>Banyak kelipatan $k$ dari 1 sampai $N$ adalah $\\lfloor N/k\\rfloor$.</li><li>Habis dibagi $a$ atau $b$: jumlahkan lalu kurangi kelipatan KPK.</li></ul>"
   },
   {
    "h": "Aljabar",
    "html": "<ul><li>$(a+b)^2=a^2+2ab+b^2$, $a^2-b^2=(a-b)(a+b)$.</li><li>Untuk $ax^2+bx+c=0$: jumlah akar $-b/a$, hasil kali $c/a$, diskriminan $b^2-4ac$.</li><li>Akar kembar berarti diskriminan nol.</li></ul>"
   },
   {
    "h": "Barisan dan geometri",
    "html": "<ul><li>Aritmetika: $U_n=a+(n-1)b$. Geometri: $U_n=ar^{n-1}$, $S_n=a\\frac{r^n-1}{r-1}$.</li><li>Segitiga siku-siku: $a^2+b^2=c^2$, tripel 3-4-5, 5-12-13, 8-15-17.</li></ul>"
   },
   {
    "h": "Soal kecukupan data",
    "html": "<p>Jangan menghitung sampai selesai. Tanyakan: apakah pernyataan ini menghasilkan <strong>tepat satu</strong> jawaban? Uji (1) sendiri, (2) sendiri, baru gabungan. Untuk membantah, cari dua contoh yang memenuhi tetapi jawabannya berbeda.</p>"
   }
  ],
  "quiz": [
   {
    "q": "Jika $2^x=3$, nilai $8^x+4^x$ adalah …",
    "o": [
     "18",
     "27",
     "36",
     "30",
     "45"
    ],
    "k": 2,
    "why": "$(2^x)^3+(2^x)^2=27+9$."
   },
   {
    "q": "Fungsi $f(x)=ax+b$ dengan $a>0$ memenuhi $f(f(x))=4x+9$. Nilai $f(5)$ adalah …",
    "o": [
     "13",
     "11",
     "15",
     "29",
     "19"
    ],
    "k": 0,
    "why": "$a^2=4$ dan $ab+b=9$, jadi $a=2$, $b=3$."
   },
   {
    "q": "Jika $x+\\dfrac1x=5$, nilai $x^2+\\dfrac{1}{x^2}$ adalah …",
    "o": [
     "25",
     "27",
     "21",
     "23",
     "10"
    ],
    "k": 3,
    "why": "Kuadratkan: $25-2$."
   },
   {
    "q": "Apakah bilangan bulat $n$ habis dibagi 12?<br>(1) $n$ habis dibagi 6.<br>(2) $n$ habis dibagi 4.",
    "o": [
     "(1) saja cukup.",
     "(1) dan (2) bersama cukup, tetapi sendiri tidak.",
     "(2) saja cukup.",
     "Masing-masing cukup.",
     "Keduanya tidak cukup."
    ],
    "k": 1,
    "why": "Gabungan berarti habis dibagi KPK(6,4)=12."
   },
   {
    "q": "Keliling segitiga siku-siku 30 cm dan sisi miringnya 13 cm. Luasnya … cm².",
    "o": [
     "60",
     "32,5",
     "45",
     "78",
     "30"
    ],
    "k": 4,
    "why": "$a+b=17$, $2ab=289-169$, luas $=\\frac{ab}{2}=30$."
   },
   {
    "q": "Barisan geometri memiliki $U_2=6$ dan $U_5=48$. Jumlah enam suku pertamanya …",
    "o": [
     "192",
     "186",
     "189",
     "93",
     "381"
    ],
    "k": 2,
    "why": "$r=2$, $a=3$, $S_6=3\\times63$."
   },
   {
    "q": "Banyak bilangan dari 1 sampai 200 yang habis dibagi 3 atau 5, tetapi tidak habis dibagi 15, adalah …",
    "o": [
     "80",
     "93",
     "106",
     "67",
     "79"
    ],
    "k": 0,
    "why": "$66+40-2\\times13=80$."
   },
   {
    "q": "Persamaan $x^2-kx+k+3=0$ memiliki akar kembar. Jumlah semua nilai $k$ yang mungkin adalah …",
    "o": [
     "6",
     "-2",
     "8",
     "4",
     "-12"
    ],
    "k": 3,
    "why": "$k^2-4k-12=0$, jumlah akarnya 4."
   }
  ]
 },
 "snbt-ilmu": {
  "sections": [
   {
    "h": "Apa yang diuji",
    "html": "<p>Literasi Ilmu Pengetahuan memberi teks, tabel, atau grafik tentang sains dan sosial, lalu meminta kamu menafsirkan, menilai rancangan penelitian, dan menarik simpulan. Hafalan membantu, tetapi jawabannya harus cocok dengan data yang diberikan.</p>"
   },
   {
    "h": "Membaca percobaan",
    "html": "<ul><li><strong>Variabel bebas</strong>: yang sengaja diubah.</li><li><strong>Variabel terikat</strong>: yang diukur.</li><li><strong>Variabel kontrol</strong>: yang dijaga sama.</li><li><strong>Kelompok kontrol</strong>: pembanding tanpa perlakuan.</li></ul><p>Percobaan yang baik mengubah satu hal saja dan diulang beberapa kali.</p>"
   },
   {
    "h": "Membaca tabel dan grafik",
    "html": "<ol><li>Baca judul, satuan, dan rentang sumbu.</li><li>Cari tren, titik puncak, dan perubahan arah.</li><li>Nilai “optimum” hanya berlaku di antara titik yang diuji.</li><li>Jangan memperpanjang tren di luar data.</li></ol>"
   },
   {
    "h": "Bekal sains",
    "html": "<ul><li>Enzim punya suhu optimum. Suhu terlalu tinggi mengubah bentuknya (denaturasi).</li><li>Laju fotosintesis dipengaruhi cahaya, karbon dioksida, dan suhu; salah satunya bisa menjadi pembatas.</li><li>Tekanan zat padat $P=F/A$.</li></ul>"
   },
   {
    "h": "Bekal sosial",
    "html": "<ul><li>Penawaran turun dengan permintaan tetap membuat harga cenderung naik.</li><li>Harga maksimum di bawah harga pasar memicu kelangkaan.</li><li>Upah riil kira-kira kenaikan upah dikurangi inflasi.</li><li><strong>Fakta</strong> bisa diperiksa. <strong>Opini</strong> sering ditandai <em>seharusnya</em>, <em>lebih baik</em>.</li></ul>"
   }
  ],
  "quiz": [
   {
    "q": "<div class=\"stimulus\">Aktivitas suatu enzim diukur pada pH yang sama.<table><tr><th>Suhu (°C)</th><td>20</td><td>30</td><td>40</td><td>50</td><td>60</td></tr><tr><th>Produk (mg/menit)</th><td>12</td><td>25</td><td>41</td><td>18</td><td>3</td></tr></table></div>Simpulan yang paling sesuai dengan data adalah …",
    "o": [
     "Aktivitas selalu naik seiring suhu.",
     "Suhu optimum pasti tepat 40,0 °C.",
     "Enzim tidak bekerja di bawah 20 °C.",
     "Aktivitas pada 70 °C pasti nol.",
     "Di antara suhu yang diuji, aktivitas tertinggi pada 40 °C lalu turun tajam."
    ],
    "k": 4,
    "why": "Data hanya mencakup 20 sampai 60 °C dengan jeda 10."
   },
   {
    "q": "<div class=\"stimulus\">Aktivitas suatu enzim diukur pada pH yang sama.<table><tr><th>Suhu (°C)</th><td>20</td><td>30</td><td>40</td><td>50</td><td>60</td></tr><tr><th>Produk (mg/menit)</th><td>12</td><td>25</td><td>41</td><td>18</td><td>3</td></tr></table></div>Variabel kontrol yang disebutkan pada percobaan itu adalah …",
    "o": [
     "suhu",
     "jumlah produk",
     "pH",
     "laju reaksi",
     "waktu pengamatan yang berubah"
    ],
    "k": 2,
    "why": "pH dijaga sama."
   },
   {
    "q": "<div class=\"stimulus\">Aktivitas suatu enzim diukur pada pH yang sama.<table><tr><th>Suhu (°C)</th><td>20</td><td>30</td><td>40</td><td>50</td><td>60</td></tr><tr><th>Produk (mg/menit)</th><td>12</td><td>25</td><td>41</td><td>18</td><td>3</td></tr></table></div>Untuk menentukan suhu optimum lebih teliti, langkah terbaik adalah …",
    "o": [
     "menguji suhu antara 30 dan 50 °C dengan jeda kecil",
     "menambah uji pada 80 dan 90 °C",
     "mengganti enzim",
     "mengubah pH tiap suhu",
     "mengulang hanya suhu 20 °C"
    ],
    "k": 0,
    "why": "Puncak ada di sekitar 40 °C."
   },
   {
    "q": "<div class=\"stimulus\">Aktivitas suatu enzim diukur pada pH yang sama.<table><tr><th>Suhu (°C)</th><td>20</td><td>30</td><td>40</td><td>50</td><td>60</td></tr><tr><th>Produk (mg/menit)</th><td>12</td><td>25</td><td>41</td><td>18</td><td>3</td></tr></table></div>Penurunan tajam di atas 40 °C paling mungkin karena …",
    "o": [
     "substrat berubah menjadi enzim",
     "pH menjadi netral",
     "energi gerak partikel hilang",
     "bentuk enzim mulai rusak sehingga substrat sulit berikatan",
     "enzim berkembang biak"
    ],
    "k": 3,
    "why": "Denaturasi."
   },
   {
    "q": "<div class=\"stimulus\">Di sebuah daerah, harga pupuk naik dan hujan ekstrem merusak sebagian kebun kopi. Minat minum kopi tidak berubah. Beberapa warga berpendapat pemerintah seharusnya menetapkan harga jual tertinggi.</div>Jika tidak ada campur tangan, harga kopi di daerah itu cenderung …",
    "o": [
     "turun karena penawaran berkurang",
     "naik karena penawaran berkurang",
     "tetap karena permintaan tetap",
     "turun karena biaya naik",
     "naik karena permintaan melonjak"
    ],
    "k": 1,
    "why": "Biaya naik dan panen turun menekan penawaran."
   },
   {
    "q": "<div class=\"stimulus\">Di sebuah daerah, harga pupuk naik dan hujan ekstrem merusak sebagian kebun kopi. Minat minum kopi tidak berubah. Beberapa warga berpendapat pemerintah seharusnya menetapkan harga jual tertinggi.</div>Akibat yang paling mungkin jika harga tertinggi ditetapkan jauh di bawah harga pasar adalah …",
    "o": [
     "kopi menumpuk tidak terjual",
     "produksi melonjak",
     "biaya pupuk turun",
     "permintaan hilang",
     "kopi menjadi langka"
    ],
    "k": 4,
    "why": "Pembeli bertambah, penjual enggan memasok."
   },
   {
    "q": "<div class=\"stimulus\">Di sebuah daerah, harga pupuk naik dan hujan ekstrem merusak sebagian kebun kopi. Minat minum kopi tidak berubah. Beberapa warga berpendapat pemerintah seharusnya menetapkan harga jual tertinggi.</div>Bagian yang merupakan opini adalah …",
    "o": [
     "Harga pupuk naik.",
     "Hujan ekstrem merusak sebagian kebun.",
     "Pemerintah seharusnya menetapkan harga jual tertinggi.",
     "Minat minum kopi tidak berubah.",
     "Kebun kopi ada di daerah tersebut."
    ],
    "k": 2,
    "why": "Kata seharusnya menandai pendapat."
   },
   {
    "q": "Upah seorang pekerja naik 4% ketika inflasi 6%. Daya belinya kira-kira …",
    "o": [
     "turun 2%",
     "naik 2%",
     "naik 10%",
     "tetap",
     "turun 10%"
    ],
    "k": 0,
    "why": "Upah riil ≈ 4% − 6%."
   }
  ]
 },
 "snbt-inggris": {
  "sections": [
   {
    "h": "Question types",
    "html": "<p>Literasi Bahasa Inggris asks for the main idea, stated details, inference, vocabulary in context, reference, tone, and purpose. Soal meminta kamu memahami teks, bukan menerjemahkan semuanya.</p>"
   },
   {
    "h": "Reading strategy",
    "html": "<ol><li>Baca pertanyaan lebih dulu.</li><li>Baca kalimat pertama dan terakhir tiap paragraf untuk ide pokok.</li><li>Tandai kata pembalik: <em>however, yet, although, instead</em>. Pendapat penulis sering muncul setelahnya.</li><li>Untuk detail, cari kata kunci atau sinonimnya.</li></ol>"
   },
   {
    "h": "Inference and tone",
    "html": "<p>Inference harus bisa dibuktikan dari teks, hanya selangkah lebih jauh. Tone: <em>neutral, critical, supportive, cautious, skeptical, optimistic</em>. Teks ilmiah biasanya <em>cautious</em>: memakai <em>may, appears, suggests</em>.</p>"
   },
   {
    "h": "Reference and vocabulary",
    "html": "<p><em>It, they, this, such</em> biasanya merujuk ke kata benda terdekat yang cocok jumlahnya. Untuk kosakata, perhatikan contoh, lawan kata, dan hubungan sebab akibat di sekitarnya.</p>"
   },
   {
    "h": "Traps",
    "html": "<ul><li>Terlalu luas atau terlalu sempit untuk main idea.</li><li>Kata mutlak: <em>always, never, only, all</em>.</li><li>Mengulang kata dari teks tetapi maksudnya dibalik.</li></ul>"
   }
  ],
  "quiz": [
   {
    "q": "<div class=\"stimulus\">Many students trade sleep for extra study time before an exam. The trade is often a poor one. During sleep, the brain replays what it learned during the day, and this replay appears to strengthen memories. In several experiments, people who slept after studying a list of word pairs recalled more of them than people who stayed awake for the same number of hours. Sleep is not magic, however. It cannot fix material that was never understood, and a short nap does not replace a full night. Researchers therefore suggest spreading study sessions over several days, so that each one is followed by sleep. <i>Such</i> a schedule may feel slower, but it usually leaves more behind.</div>What is the main idea of the passage?",
    "o": [
     "Naps can fully replace a night of sleep.",
     "Word pairs are the best way to study.",
     "Sleeping after study helps memory, so trading sleep for study is often unwise.",
     "Sleep allows people to learn material they never understood.",
     "Students should stop studying before exams."
    ],
    "k": 2,
    "why": "The passage argues against cutting sleep."
   },
   {
    "q": "<div class=\"stimulus\">Many students trade sleep for extra study time before an exam. The trade is often a poor one. During sleep, the brain replays what it learned during the day, and this replay appears to strengthen memories. In several experiments, people who slept after studying a list of word pairs recalled more of them than people who stayed awake for the same number of hours. Sleep is not magic, however. It cannot fix material that was never understood, and a short nap does not replace a full night. Researchers therefore suggest spreading study sessions over several days, so that each one is followed by sleep. <i>Such</i> a schedule may feel slower, but it usually leaves more behind.</div>The word “replays” is closest in meaning to …",
    "o": [
     "goes over again",
     "erases",
     "invents",
     "delays",
     "ignores"
    ],
    "k": 0,
    "why": "The brain goes through the material again."
   },
   {
    "q": "<div class=\"stimulus\">Many students trade sleep for extra study time before an exam. The trade is often a poor one. During sleep, the brain replays what it learned during the day, and this replay appears to strengthen memories. In several experiments, people who slept after studying a list of word pairs recalled more of them than people who stayed awake for the same number of hours. Sleep is not magic, however. It cannot fix material that was never understood, and a short nap does not replace a full night. Researchers therefore suggest spreading study sessions over several days, so that each one is followed by sleep. <i>Such</i> a schedule may feel slower, but it usually leaves more behind.</div>The phrase “<i>Such</i> a schedule” refers to …",
    "o": [
     "studying all night",
     "a short nap",
     "the experiments with word pairs",
     "study spread over several days, each followed by sleep",
     "the exam timetable"
    ],
    "k": 3,
    "why": "It points to the previous sentence."
   },
   {
    "q": "<div class=\"stimulus\">Many students trade sleep for extra study time before an exam. The trade is often a poor one. During sleep, the brain replays what it learned during the day, and this replay appears to strengthen memories. In several experiments, people who slept after studying a list of word pairs recalled more of them than people who stayed awake for the same number of hours. Sleep is not magic, however. It cannot fix material that was never understood, and a short nap does not replace a full night. Researchers therefore suggest spreading study sessions over several days, so that each one is followed by sleep. <i>Such</i> a schedule may feel slower, but it usually leaves more behind.</div>Which can be inferred from the passage?",
    "o": [
     "Everyone needs exactly the same hours of sleep.",
     "Cramming all night may leave a student remembering less.",
     "Memory only works while asleep.",
     "People who stay awake remember nothing.",
     "Experiments prove sleep has no limits."
    ],
    "k": 1,
    "why": "Those who slept recalled more."
   },
   {
    "q": "<div class=\"stimulus\">Many students trade sleep for extra study time before an exam. The trade is often a poor one. During sleep, the brain replays what it learned during the day, and this replay appears to strengthen memories. In several experiments, people who slept after studying a list of word pairs recalled more of them than people who stayed awake for the same number of hours. Sleep is not magic, however. It cannot fix material that was never understood, and a short nap does not replace a full night. Researchers therefore suggest spreading study sessions over several days, so that each one is followed by sleep. <i>Such</i> a schedule may feel slower, but it usually leaves more behind.</div>The author’s attitude toward sleep as a study aid is …",
    "o": [
     "completely skeptical",
     "indifferent",
     "sarcastic",
     "uncritically enthusiastic",
     "supportive but careful"
    ],
    "k": 4,
    "why": "“Sleep is not magic” shows care."
   },
   {
    "q": "<div class=\"stimulus\">Many students trade sleep for extra study time before an exam. The trade is often a poor one. During sleep, the brain replays what it learned during the day, and this replay appears to strengthen memories. In several experiments, people who slept after studying a list of word pairs recalled more of them than people who stayed awake for the same number of hours. Sleep is not magic, however. It cannot fix material that was never understood, and a short nap does not replace a full night. Researchers therefore suggest spreading study sessions over several days, so that each one is followed by sleep. <i>Such</i> a schedule may feel slower, but it usually leaves more behind.</div>Why does the author mention that a short nap does not replace a full night?",
    "o": [
     "To recommend avoiding naps.",
     "To disprove the experiments.",
     "To set a limit on the claim about sleep.",
     "To introduce a new topic about health.",
     "To show that students sleep too much."
    ],
    "k": 2,
    "why": "It qualifies the argument."
   },
   {
    "q": "<div class=\"stimulus\">Many students trade sleep for extra study time before an exam. The trade is often a poor one. During sleep, the brain replays what it learned during the day, and this replay appears to strengthen memories. In several experiments, people who slept after studying a list of word pairs recalled more of them than people who stayed awake for the same number of hours. Sleep is not magic, however. It cannot fix material that was never understood, and a short nap does not replace a full night. Researchers therefore suggest spreading study sessions over several days, so that each one is followed by sleep. <i>Such</i> a schedule may feel slower, but it usually leaves more behind.</div>All of the following are stated or implied EXCEPT …",
    "o": [
     "sleep can repair misunderstanding",
     "the brain revisits learning during sleep",
     "spacing study sessions is advised",
     "some experiments used word pairs",
     "a slower-feeling schedule may work better"
    ],
    "k": 0,
    "why": "The passage says the opposite."
   },
   {
    "q": "<div class=\"stimulus\">Many students trade sleep for extra study time before an exam. The trade is often a poor one. During sleep, the brain replays what it learned during the day, and this replay appears to strengthen memories. In several experiments, people who slept after studying a list of word pairs recalled more of them than people who stayed awake for the same number of hours. Sleep is not magic, however. It cannot fix material that was never understood, and a short nap does not replace a full night. Researchers therefore suggest spreading study sessions over several days, so that each one is followed by sleep. <i>Such</i> a schedule may feel slower, but it usually leaves more behind.</div>Which finding would most strengthen the author’s argument?",
    "o": [
     "Students like studying at night.",
     "Some people need coffee to stay awake.",
     "Exams are becoming longer.",
     "Students who spaced study and slept scored higher than equal-hours crammers.",
     "Word lists are easy to print."
    ],
    "k": 3,
    "why": "Same hours, better result with sleep."
   }
  ]
 },
 "snbt-pm": {
  "sections": [
   {
    "h": "Apa yang diuji",
    "html": "<p>Penalaran Matematika menyajikan cerita sehari-hari. Bagian tersulit adalah mengubah cerita menjadi model, bukan menghitungnya.</p>"
   },
   {
    "h": "Langkah memodelkan",
    "html": "<ol><li>Tulis yang ditanyakan dan satuannya.</li><li>Daftar data, buang yang tidak dipakai.</li><li>Beri nama variabel, susun persamaan atau tabel.</li><li>Hitung, lalu cek apakah jawabannya masuk akal.</li></ol>"
   },
   {
    "h": "Uang dan persen",
    "html": "<ul><li>Naik $p\\%$ berarti dikali $1+\\frac{p}{100}$.</li><li>Naik lalu turun dengan persen sama selalu menghasilkan angka lebih kecil.</li><li>Perhatikan batas diskon dan tarif minimum.</li></ul>"
   },
   {
    "h": "Laju, ukuran, skala",
    "html": "<ul><li>Pekerjaan = banyak pekerja × laju × waktu.</li><li>1 m³ = 1.000 liter. Tabung $V=\\pi r^2t$.</li><li>Pada peta 1 : n, panjang asli = panjang peta × n. Luas dikali $n^2$.</li></ul>"
   },
   {
    "h": "Data dan peluang",
    "html": "<ul><li>Rata-rata gabungan = jumlah semua nilai dibagi banyak orang, bukan rata-rata dari rata-rata.</li><li>“Paling sedikit satu” lebih mudah dihitung sebagai 1 dikurangi peluang tidak ada sama sekali.</li></ul>"
   }
  ],
  "quiz": [
   {
    "q": "Tarif ojek: Rp8.000 ditambah Rp3.500 per km. Ada diskon 25% dengan potongan paling besar Rp10.000. Bayaran untuk 12 km adalah …",
    "o": [
     "Rp37.500",
     "Rp50.000",
     "Rp40.000",
     "Rp42.000",
     "Rp31.500"
    ],
    "k": 2,
    "why": "Tarif 50.000; 25% = 12.500, dibatasi 10.000."
   },
   {
    "q": "Paket A: Rp50.000 + Rp500 per menit. Paket B: Rp110.000 + Rp200 per menit. Untuk 300 menit, pilihan termurah adalah …",
    "o": [
     "B, lebih hemat Rp30.000",
     "A, lebih hemat Rp30.000",
     "B, lebih hemat Rp60.000",
     "A, lebih hemat Rp60.000",
     "keduanya sama"
    ],
    "k": 0,
    "why": "A = 200.000, B = 170.000."
   },
   {
    "q": "Tangki tabung berjari-jari 0,7 m dan tinggi 2 m sudah terisi seperempat. Keran mengalirkan 14 liter per menit. Waktu sampai penuh … menit. ($\\pi=\\frac{22}{7}$)",
    "o": [
     "220",
     "55",
     "132",
     "165",
     "180"
    ],
    "k": 3,
    "why": "Volume 3.080 L, sisa 2.310 L."
   },
   {
    "q": "Rata-rata nilai 30 siswa kelas A adalah 72. Setelah digabung 20 siswa kelas B, rata-ratanya 75. Rata-rata kelas B adalah …",
    "o": [
     "78",
     "79,5",
     "76,5",
     "81",
     "73,5"
    ],
    "k": 1,
    "why": "$(75\\times50-72\\times30)/20$."
   },
   {
    "q": "Kotak berisi 4 bola merah dan 6 biru. Diambil dua bola sekaligus. Peluang paling sedikit satu merah …",
    "o": [
     "1/3",
     "2/5",
     "16/25",
     "8/15",
     "2/3"
    ],
    "k": 4,
    "why": "$1-\\frac{6}{10}\\times\\frac59$."
   },
   {
    "q": "Harga tas Rp250.000 naik 20%, lalu diskon 20%. Harga akhirnya …",
    "o": [
     "Rp250.000",
     "Rp260.000",
     "Rp240.000",
     "Rp200.000",
     "Rp225.000"
    ],
    "k": 2,
    "why": "$250.000\\times1{,}2\\times0{,}8$."
   },
   {
    "q": "Pada peta 1 : 25.000, lahan berbentuk persegi panjang berukuran 4 cm × 6 cm. Luas aslinya … hektare.",
    "o": [
     "150",
     "15",
     "600",
     "60",
     "1.500"
    ],
    "k": 0,
    "why": "1.000 m × 1.500 m = 1.500.000 m²."
   },
   {
    "q": "Lima mesin menghasilkan 400 barang dalam 8 jam. Untuk 900 barang dalam 6 jam diperlukan … mesin.",
    "o": [
     "12",
     "9",
     "18",
     "15",
     "20"
    ],
    "k": 3,
    "why": "Tiap mesin 10 barang per jam; 900 ÷ 60."
   }
  ]
 },
 "snbt-deduktif": {
  "sections": [
   {
    "h": "Apa yang diuji",
    "html": "<p>Penalaran deduktif menarik simpulan yang <strong>pasti benar</strong> jika premisnya benar. Anggap premis benar walau terdengar aneh, dan jangan menambah pengetahuan dari luar soal.</p>"
   },
   {
    "h": "Implikasi",
    "html": "<p>Untuk “jika p maka q” ($p\\to q$):</p><ul><li><strong>Modus ponens</strong>: p benar, maka q benar.</li><li><strong>Modus tollens</strong>: q salah, maka p salah.</li><li><strong>Silogisme</strong>: $p\\to q$ dan $q\\to r$ memberi $p\\to r$.</li><li>Setara dengan kontraposisi $\\sim q\\to\\sim p$, juga dengan $\\sim p\\lor q$.</li></ul><p>Jebakan: dari q benar <em>tidak</em> bisa disimpulkan p benar. Dari p salah <em>tidak</em> bisa disimpulkan q salah.</p>"
   },
   {
    "h": "Kuantor dan negasi",
    "html": "<table><tr><th>Pernyataan</th><th>Negasinya</th></tr><tr><td>Semua A adalah B</td><td>Ada A yang bukan B</td></tr><tr><td>Ada A yang B</td><td>Semua A bukan B</td></tr><tr><td>p dan q</td><td>tidak p atau tidak q</td></tr><tr><td>p atau q</td><td>tidak p dan tidak q</td></tr><tr><td>jika p maka q</td><td>p dan tidak q</td></tr></table><p>“Hanya A yang B” berarti “jika B maka A”.</p>"
   },
   {
    "h": "Soal posisi dan urutan",
    "html": "<ol><li>Gambar kotak bernomor.</li><li>Isi syarat yang posisinya pasti.</li><li>Masukkan pasangan yang harus menempel.</li><li>Kalau masih bercabang, tulis semua kemungkinan. Jawaban “pasti benar” harus benar di semuanya.</li></ol>"
   },
   {
    "h": "Soal benar dan salah",
    "html": "<p>Kalau diketahui hanya satu pernyataan yang benar, coba tiap kemungkinan jawaban satu per satu, hitung banyak pernyataan benar, lalu pilih yang cocok dengan syarat.</p>"
   }
  ],
  "quiz": [
   {
    "q": "Jika hujan, lapangan basah. Jika lapangan basah, latihan pindah ke aula. Hari ini latihan tidak pindah ke aula. Simpulan yang pasti benar adalah …",
    "o": [
     "Hari ini hujan.",
     "Lapangan basah.",
     "Latihan dibatalkan.",
     "Hari ini tidak hujan.",
     "Tidak ada yang dapat disimpulkan."
    ],
    "k": 3,
    "why": "Silogisme lalu modus tollens."
   },
   {
    "q": "Semua anggota klub debat rajin membaca. Sebagian siswa kelas 12 anggota klub debat. Simpulan yang sah adalah …",
    "o": [
     "Semua siswa kelas 12 rajin membaca.",
     "Sebagian siswa kelas 12 rajin membaca.",
     "Semua yang rajin membaca anggota klub debat.",
     "Tidak ada siswa kelas 12 yang rajin membaca.",
     "Yang bukan anggota klub tidak rajin membaca."
    ],
    "k": 1,
    "why": "Siswa yang anggota klub pasti rajin membaca."
   },
   {
    "q": "Negasi dari “Semua peserta membawa kartu dan datang tepat waktu” adalah …",
    "o": [
     "Semua peserta tidak membawa kartu dan terlambat.",
     "Ada peserta yang tidak membawa kartu dan terlambat.",
     "Tidak ada peserta yang membawa kartu.",
     "Semua peserta tidak membawa kartu atau terlambat.",
     "Ada peserta yang tidak membawa kartu atau tidak datang tepat waktu."
    ],
    "k": 4,
    "why": "Semua menjadi ada, dan menjadi atau."
   },
   {
    "q": "Pernyataan yang setara dengan “Jika nilaimu minimal 75, kamu lulus” adalah …",
    "o": [
     "Jika kamu lulus, nilaimu minimal 75.",
     "Jika nilaimu kurang dari 75, kamu tidak lulus.",
     "Jika kamu tidak lulus, nilaimu kurang dari 75.",
     "Nilaimu minimal 75 dan kamu tidak lulus.",
     "Kamu lulus hanya jika nilaimu 75."
    ],
    "k": 2,
    "why": "Kontraposisi."
   },
   {
    "q": "A, B, C, D, dan E duduk di kursi 1 sampai 5 dari kiri. C di tengah, D paling kiri, dan A tepat di kiri B. Yang duduk di kursi 2 adalah …",
    "o": [
     "E",
     "A",
     "B",
     "C",
     "D"
    ],
    "k": 0,
    "why": "D di 1, C di 3, sehingga A dan B di 4 dan 5."
   },
   {
    "q": "Hanya siswa yang mendaftar yang boleh ikut lomba. Dito ikut lomba. Simpulan yang pasti benar adalah …",
    "o": [
     "Semua pendaftar ikut lomba.",
     "Dito satu-satunya pendaftar.",
     "Siswa yang tidak ikut belum mendaftar.",
     "Dito sudah mendaftar.",
     "Dito akan menang."
    ],
    "k": 3,
    "why": "Ikut berarti mendaftar."
   },
   {
    "q": "Jika server mati, aplikasi tidak bisa dibuka. Aplikasi tidak bisa dibuka. Simpulan yang tepat adalah …",
    "o": [
     "Server pasti mati.",
     "Belum dapat dipastikan bahwa server mati.",
     "Server pasti hidup.",
     "Ponsel pengguna pasti rusak.",
     "Aplikasi sudah dihapus."
    ],
    "k": 1,
    "why": "Dari q benar tidak bisa ditarik p."
   },
   {
    "q": "Satu dari tiga kotak berisi hadiah. Label A: “Hadiah di sini.” Label B: “Hadiah tidak di sini.” Label C: “Hadiah tidak di A.” Tepat satu label benar. Hadiah ada di …",
    "o": [
     "kotak A",
     "kotak C",
     "kotak A atau C",
     "tidak dapat ditentukan",
     "kotak B"
    ],
    "k": 4,
    "why": "Jika di B, hanya label C yang benar."
   }
  ]
 },
 "snbt-kuantitatif": {
  "sections": [
   {
    "h": "Apa yang diuji",
    "html": "<p>Penalaran Kuantitatif memakai angka dalam konteks: rasio, persen, laju, campuran, dan kecukupan data. Kuncinya memilih besaran yang tetap.</p>"
   },
   {
    "h": "Rasio dan persen",
    "html": "<ul><li>Rasio $a:b$ ditulis $ak$ dan $bk$.</li><li>Untung dan rugi dihitung dari <strong>modal</strong>, diskon dari <strong>harga jual</strong>.</li><li>$a\\%$ dari $b$ sama dengan $b\\%$ dari $a$.</li></ul>"
   },
   {
    "h": "Pekerja dan laju",
    "html": "<ul><li>Total kerja = pekerja × hari. Hitung yang sudah selesai, lalu sisanya.</li><li>Kerja bersama: $\\frac1t=\\frac1a+\\frac1b$.</li><li>Kecepatan rata-rata = total jarak ÷ total waktu. Untuk jarak sama: $\\frac{2v_1v_2}{v_1+v_2}$.</li></ul>"
   },
   {
    "h": "Campuran",
    "html": "<p>Saat menambah air, banyak zat terlarut <strong>tetap</strong>. Hitung zatnya dulu, baru volume akhir.</p>"
   },
   {
    "h": "Kecukupan data",
    "html": "<p>Cukup artinya jawaban tunggal. Periksa (1) sendiri, (2) sendiri, lalu gabungan. Tidak perlu menghitung angkanya sampai akhir.</p>"
   }
  ],
  "quiz": [
   {
    "q": "Uang Ani dan Budi berbanding 3 : 5. Setelah Budi memberi Ani Rp20.000, uang mereka sama. Jumlah uang mereka adalah …",
    "o": [
     "Rp80.000",
     "Rp160.000",
     "Rp100.000",
     "Rp200.000",
     "Rp320.000"
    ],
    "k": 1,
    "why": "$3k+20.000=5k-20.000$, jadi $8k=160.000$."
   },
   {
    "q": "Proyek direncanakan 20 hari oleh 12 pekerja. Setelah 8 hari, pekerjaan berhenti 4 hari. Agar selesai tepat waktu, tambahan pekerja yang diperlukan … orang.",
    "o": [
     "4",
     "18",
     "8",
     "3",
     "6"
    ],
    "k": 4,
    "why": "Sisa 144 orang-hari dalam 8 hari perlu 18 orang."
   },
   {
    "q": "Ke dalam 200 mL larutan gula 10% ditambahkan air sampai kadarnya 8%. Air yang ditambahkan … mL.",
    "o": [
     "40",
     "25",
     "50",
     "250",
     "20"
    ],
    "k": 2,
    "why": "Gula 20 g; volume akhir 250 mL."
   },
   {
    "q": "Budi pergi dengan 60 km/jam dan pulang lewat jalan yang sama dengan 40 km/jam. Kecepatan rata-ratanya … km/jam.",
    "o": [
     "48",
     "50",
     "52",
     "45",
     "55"
    ],
    "k": 0,
    "why": "$2\\cdot60\\cdot40/100$."
   },
   {
    "q": "Berapa umur Sari?<br>(1) Umur Sari dua kali umur Tono.<br>(2) Jumlah umur mereka 36 tahun.",
    "o": [
     "(1) saja cukup.",
     "(2) saja cukup.",
     "Masing-masing cukup.",
     "(1) dan (2) bersama cukup, tetapi sendiri tidak.",
     "Keduanya tidak cukup."
    ],
    "k": 3,
    "why": "Dua persamaan, dua peubah."
   },
   {
    "q": "Sebuah barang dijual Rp150.000 dengan untung 25%. Modalnya …",
    "o": [
     "Rp112.500",
     "Rp120.000",
     "Rp125.000",
     "Rp187.500",
     "Rp100.000"
    ],
    "k": 1,
    "why": "$150.000/1{,}25$."
   },
   {
    "q": "P adalah 30% dari 80 dan Q adalah 80% dari 30. Hubungan yang benar adalah …",
    "o": [
     "P > Q",
     "P < Q",
     "P = 2Q",
     "tidak dapat ditentukan",
     "P = Q"
    ],
    "k": 4,
    "why": "Keduanya 24."
   },
   {
    "q": "Keran A mengisi bak dalam 6 jam, keran B dalam 3 jam. Jika dibuka bersama, bak penuh dalam … jam.",
    "o": [
     "4,5",
     "3",
     "2",
     "9",
     "1,5"
    ],
    "k": 2,
    "why": "$\\frac16+\\frac13=\\frac12$."
   }
  ]
 },
 "snbt-aljabar": {
  "sections": [
   {
    "h": "Persamaan kuadrat",
    "html": "<p>Untuk $ax^2+bx+c=0$ dengan akar $p,q$: $p+q=-\\frac ba$ dan $pq=\\frac ca$. Bentuk lain cukup disusun dari keduanya:</p><ul><li>$p^2+q^2=(p+q)^2-2pq$</li><li>$\\frac pq+\\frac qp=\\frac{p^2+q^2}{pq}$</li></ul><p>Titik puncak parabola ada di $x=-\\frac{b}{2a}$.</p>"
   },
   {
    "h": "Pertidaksamaan dan nilai mutlak",
    "html": "<ul><li>Dikali bilangan negatif, tanda berbalik.</li><li>$|x|<a$ berarti $-a<x<a$.</li><li>$|x|>a$ berarti $x<-a$ atau $x>a$.</li></ul>"
   },
   {
    "h": "Fungsi",
    "html": "<ul><li>Komposisi dikerjakan dari dalam.</li><li>Jika diketahui $f(x-2)$, cari x yang membuat isi kurung sama dengan yang ditanya.</li><li>Invers $\\frac{ax+b}{cx+d}$ adalah $\\frac{-dx+b}{cx-a}$.</li></ul>"
   },
   {
    "h": "Barisan dan deret",
    "html": "<ul><li>$U_n=a+(n-1)b$, dan $U_m+U_n=2U_{(m+n)/2}$.</li><li>Untuk n ganjil, $S_n=n\\times$ suku tengah.</li><li>Geometri tak hingga dengan $|r|<1$: $S=\\frac{a}{1-r}$.</li></ul>"
   },
   {
    "h": "Sistem persamaan",
    "html": "<p>Cek dulu apakah yang ditanya bisa didapat dengan menjumlahkan atau mengurangkan persamaan tanpa mencari tiap peubah.</p>"
   }
  ],
  "quiz": [
   {
    "q": "Akar-akar $x^2-6x+2=0$ adalah $p$ dan $q$. Nilai $\\frac pq+\\frac qp$ adalah …",
    "o": [
     "18",
     "32",
     "16",
     "3",
     "14"
    ],
    "k": 2,
    "why": "$(36-4)/2$."
   },
   {
    "q": "Jika $f(x-2)=3x+1$, nilai $f(4)$ adalah …",
    "o": [
     "19",
     "13",
     "7",
     "16",
     "22"
    ],
    "k": 0,
    "why": "Ambil $x=6$."
   },
   {
    "q": "Banyak bilangan bulat yang memenuhi $|2x-3|<7$ adalah …",
    "o": [
     "7",
     "5",
     "4",
     "6",
     "8"
    ],
    "k": 3,
    "why": "$-2<x<5$."
   },
   {
    "q": "Pada barisan aritmetika, $U_3+U_7=30$. Jumlah sembilan suku pertama adalah …",
    "o": [
     "150",
     "135",
     "120",
     "270",
     "90"
    ],
    "k": 1,
    "why": "$U_5=15$, $S_9=9\\times15$."
   },
   {
    "q": "Jika $g(x)=\\dfrac{2x+1}{x-3}$, maka $g^{-1}(x)$ adalah …",
    "o": [
     "$\\dfrac{3x-1}{x+2}$",
     "$\\dfrac{x-3}{2x+1}$",
     "$\\dfrac{3x+1}{x+2}$",
     "$\\dfrac{2x-1}{x+3}$",
     "$\\dfrac{3x+1}{x-2}$"
    ],
    "k": 4,
    "why": "Pakai rumus invers fungsi pecahan."
   },
   {
    "q": "Harga 2 pensil dan 3 buku Rp19.000. Harga 4 pensil dan 1 buku Rp13.000. Harga 1 pensil dan 1 buku …",
    "o": [
     "Rp6.000",
     "Rp8.000",
     "Rp7.000",
     "Rp5.000",
     "Rp9.000"
    ],
    "k": 2,
    "why": "Pensil 2.000, buku 5.000."
   },
   {
    "q": "Nilai minimum $f(x)=x^2-8x+21$ adalah …",
    "o": [
     "5",
     "21",
     "4",
     "13",
     "-5"
    ],
    "k": 0,
    "why": "Puncak di $x=4$."
   },
   {
    "q": "Bola dijatuhkan dari 8 m dan selalu memantul setengah tinggi sebelumnya. Panjang lintasan sampai berhenti … m.",
    "o": [
     "16",
     "20",
     "32",
     "24",
     "12"
    ],
    "k": 3,
    "why": "$8+2(4+2+1+\\dots)=24$."
   }
  ]
 },
 "snbt-geometri": {
  "sections": [
   {
    "h": "Rumus bidang",
    "html": "<ul><li>Segitiga $\\frac12at$, trapesium $\\frac12(a+b)t$, lingkaran $\\pi r^2$, keliling $2\\pi r$.</li><li>Daerah diarsir biasanya luas besar dikurangi luas kecil.</li></ul>"
   },
   {
    "h": "Pythagoras dan kesebangunan",
    "html": "<p>Tripel yang sering muncul: 3-4-5, 5-12-13, 8-15-17, 7-24-25. Segitiga sebangun punya perbandingan sisi yang sama, misalnya tinggi benda dan panjang bayangan.</p>"
   },
   {
    "h": "Skala dimensi",
    "html": "<p>Panjang dikali $k$, luas dikali $k^2$, volume dikali $k^3$. Pada tabung $V=\\pi r^2t$: jari-jari berpengaruh kuadrat, tinggi hanya sekali.</p>"
   },
   {
    "h": "Sudut",
    "html": "<ul><li>Jumlah sudut segitiga $180^\\circ$.</li><li>Jarum panjang bergerak $6^\\circ$ per menit, jarum pendek $0{,}5^\\circ$ per menit.</li></ul>"
   },
   {
    "h": "Bangun ruang",
    "html": "<p>Kubus rusuk s: diagonal sisi $s\\sqrt2$, diagonal ruang $s\\sqrt3$. Untuk keliling tetap, persegi memberi luas terbesar.</p>"
   }
  ],
  "quiz": [
   {
    "q": "Lingkaran terbesar dibuat di dalam persegi bersisi 14 cm. Luas daerah persegi di luar lingkaran … cm². ($\\pi=\\frac{22}{7}$)",
    "o": [
     "154",
     "56",
     "44",
     "42",
     "21"
    ],
    "k": 3,
    "why": "$196-154$."
   },
   {
    "q": "Tangga 13 m bersandar di tembok dengan kaki 5 m dari tembok. Kaki lalu digeser menjauh sampai ujung atas setinggi 5 m. Kaki bergeser … m.",
    "o": [
     "5",
     "7",
     "12",
     "2",
     "8"
    ],
    "k": 1,
    "why": "Tinggi awal 12; jarak baru 12, semula 5."
   },
   {
    "q": "Jari-jari tabung dijadikan dua kali dan tingginya setengah. Volumenya menjadi …",
    "o": [
     "tetap",
     "4 kali semula",
     "setengah semula",
     "8 kali semula",
     "2 kali semula"
    ],
    "k": 4,
    "why": "$4\\times\\frac12$."
   },
   {
    "q": "Kolam 10 m × 6 m dikelilingi jalan selebar 1 m. Luas jalan … m².",
    "o": [
     "32",
     "96",
     "36",
     "16",
     "40"
    ],
    "k": 2,
    "why": "$12\\times8-60$."
   },
   {
    "q": "Tiang 2 m berbayangan 3 m. Pada saat sama, pohon berbayangan 18 m. Tinggi pohon … m.",
    "o": [
     "12",
     "27",
     "15",
     "9",
     "13"
    ],
    "k": 0,
    "why": "$18\\times\\frac23$."
   },
   {
    "q": "Sudut terkecil antara kedua jarum jam pukul 03.30 adalah …",
    "o": [
     "90°",
     "105°",
     "60°",
     "75°",
     "80°"
    ],
    "k": 3,
    "why": "Jarum pendek di 105°, panjang di 180°."
   },
   {
    "q": "Panjang diagonal ruang kubus berusuk 6 cm adalah … cm.",
    "o": [
     "$6\\sqrt2$",
     "$6\\sqrt3$",
     "12",
     "18",
     "$3\\sqrt3$"
    ],
    "k": 1,
    "why": "$s\\sqrt3$."
   },
   {
    "q": "Persegi panjang berkeliling 40 cm. Luas terbesar yang mungkin … cm².",
    "o": [
     "96",
     "400",
     "40",
     "120",
     "100"
    ],
    "k": 4,
    "why": "Persegi bersisi 10."
   }
  ]
 },
 "snbt-data": {
  "sections": [
   {
    "h": "Ukuran pusat dan sebaran",
    "html": "<ul><li>Rata-rata × banyak data = jumlah data. Pakai ini untuk data yang ditambah atau dibuang.</li><li>Median dicari setelah data diurutkan.</li><li>Semua data ditambah c: rata-rata naik c, sebaran tetap.</li></ul>"
   },
   {
    "h": "Kaidah pencacahan",
    "html": "<ul><li>Urutan penting (ketua, sekretaris): permutasi.</li><li>Urutan tidak penting (tim): kombinasi $\\binom nr=\\frac{n!}{r!(n-r)!}$.</li></ul>"
   },
   {
    "h": "Peluang",
    "html": "<ul><li>Kejadian berurutan tanpa pengembalian: penyebut berkurang.</li><li>Peluang bersyarat: batasi dulu ke kelompok yang diketahui, baru hitung bagiannya.</li></ul>"
   },
   {
    "h": "Hasil tes positif",
    "html": "<p>Tes yang akurat pun bisa banyak salah positif kalau penyakitnya jarang. Buat tabel 1.000 orang: berapa sakit, berapa positif benar, berapa positif salah.</p>"
   },
   {
    "h": "Membaca perubahan",
    "html": "<p>Persentase perubahan dibagi nilai <strong>awal</strong>. Naik 25% lalu turun 20% kembali ke semula.</p>"
   }
  ],
  "quiz": [
   {
    "q": "Rata-rata 5 nilai adalah 80. Setelah satu nilai dibuang, rata-ratanya 82. Nilai yang dibuang …",
    "o": [
     "78",
     "76",
     "68",
     "82",
     "72"
    ],
    "k": 4,
    "why": "$400-328$."
   },
   {
    "q": "Median data 7, 3, 9, 4, 8, 10 adalah …",
    "o": [
     "7",
     "8",
     "7,5",
     "6",
     "9"
    ],
    "k": 2,
    "why": "Urut: 3, 4, 7, 8, 9, 10."
   },
   {
    "q": "Dua dadu dilempar sekali. Peluang jumlah mata paling sedikit 10 adalah …",
    "o": [
     "1/6",
     "1/12",
     "5/18",
     "1/4",
     "1/3"
    ],
    "k": 0,
    "why": "Ada 6 dari 36."
   },
   {
    "q": "Dari 8 orang dipilih ketua, sekretaris, dan bendahara. Banyak susunan …",
    "o": [
     "56",
     "24",
     "512",
     "336",
     "168"
    ],
    "k": 3,
    "why": "$8\\times7\\times6$."
   },
   {
    "q": "Penjualan Januari 200, Februari 250, Maret 200. Pernyataan yang benar …",
    "o": [
     "Naik 25% lalu turun 25%.",
     "Naik 25% lalu turun 20%.",
     "Naik 20% lalu turun 25%.",
     "Naik 50% lalu turun 50%.",
     "Rata-rata penjualan 225."
    ],
    "k": 1,
    "why": "50/200 dan 50/250."
   },
   {
    "q": "Dari 1.000 orang, 10 sakit. Tes positif pada 9 orang sakit dan juga pada 99 orang sehat. Peluang orang yang hasilnya positif benar-benar sakit …",
    "o": [
     "9/10",
     "1/11",
     "1/100",
     "1/2",
     "1/12"
    ],
    "k": 4,
    "why": "$9/(9+99)$."
   },
   {
    "q": "Semua nilai dalam satu kelas ditambah 5. Yang benar …",
    "o": [
     "Rata-rata dan simpangan baku naik 5.",
     "Rata-rata tetap.",
     "Rata-rata naik 5, simpangan baku tetap.",
     "Median tetap.",
     "Jangkauan naik 5."
    ],
    "k": 2,
    "why": "Pergeseran tidak mengubah sebaran."
   },
   {
    "q": "Kotak berisi 5 bola merah dan 3 putih. Diambil dua tanpa pengembalian. Peluang keduanya merah …",
    "o": [
     "5/14",
     "25/64",
     "5/8",
     "5/32",
     "15/56"
    ],
    "k": 0,
    "why": "$\\frac58\\times\\frac47$."
   }
  ]
 },
 "snbt-percobaan": {
  "sections": [
   {
    "h": "Bagian percobaan",
    "html": "<ul><li><strong>Bebas</strong>: diubah peneliti.</li><li><strong>Terikat</strong>: diukur.</li><li><strong>Kontrol</strong>: dijaga sama.</li><li><strong>Kelompok kontrol</strong>: tanpa perlakuan, sebagai pembanding.</li></ul>"
   },
   {
    "h": "Simpulan yang sah",
    "html": "<p>Simpulan hanya berlaku untuk bahan, rentang, dan lama yang diuji. Hindari kata <em>selalu</em> dan <em>membuktikan</em>. Nilai di antara dua titik uji boleh diperkirakan, nilai di luar rentang tidak.</p>"
   },
   {
    "h": "Ancaman kesahihan",
    "html": "<ul><li>Ada perbedaan lain antar kelompok (cahaya, suhu).</li><li>Sampel terlalu sedikit.</li><li>Pembagian tidak acak.</li><li>Pengukur tahu kelompoknya.</li></ul>"
   },
   {
    "h": "Bekal biologi",
    "html": "<p><strong>Osmosis</strong>: air bergerak dari larutan encer ke larutan pekat lewat membran. Tanah yang asin membuat akar sulit menyerap air.</p>"
   },
   {
    "h": "Menghitung perubahan",
    "html": "<p>Penurunan relatif = (awal − akhir) ÷ awal × 100%. Sertakan satuan dan bandingkan dengan kelompok kontrol.</p>"
   }
  ],
  "quiz": [
   {
    "q": "<div class=\"stimulus\">Empat kelompok berisi 10 bibit disiram larutan garam berbeda selama 14 hari. Air, cahaya, dan tanah sama.<table><tr><th>Garam (g/L)</th><td>0</td><td>2</td><td>4</td><td>6</td></tr><tr><th>Tinggi rata-rata (cm)</th><td>12,4</td><td>11,8</td><td>8,1</td><td>4,0</td></tr></table></div>Variabel bebas percobaan ini adalah …",
    "o": [
     "tinggi tanaman",
     "jumlah cahaya",
     "jenis tanah",
     "lama percobaan",
     "kadar garam"
    ],
    "k": 4,
    "why": "Itu yang diubah."
   },
   {
    "q": "<div class=\"stimulus\">Empat kelompok berisi 10 bibit disiram larutan garam berbeda selama 14 hari. Air, cahaya, dan tanah sama.<table><tr><th>Garam (g/L)</th><td>0</td><td>2</td><td>4</td><td>6</td></tr><tr><th>Tinggi rata-rata (cm)</th><td>12,4</td><td>11,8</td><td>8,1</td><td>4,0</td></tr></table></div>Simpulan yang paling tepat adalah …",
    "o": [
     "Garam selalu mematikan tanaman.",
     "Semua tanaman tidak tahan garam.",
     "Pada rentang yang diuji, makin tinggi kadar garam makin rendah tinggi rata-rata.",
     "Garam 2 g/L mempercepat pertumbuhan.",
     "Tanaman berhenti tumbuh pada 6 g/L."
    ],
    "k": 2,
    "why": "Sesuai data tanpa berlebihan."
   },
   {
    "q": "<div class=\"stimulus\">Empat kelompok berisi 10 bibit disiram larutan garam berbeda selama 14 hari. Air, cahaya, dan tanah sama.<table><tr><th>Garam (g/L)</th><td>0</td><td>2</td><td>4</td><td>6</td></tr><tr><th>Tinggi rata-rata (cm)</th><td>12,4</td><td>11,8</td><td>8,1</td><td>4,0</td></tr></table></div>Fungsi kelompok 0 g/L adalah …",
    "o": [
     "pembanding tanpa perlakuan",
     "menambah sampel garam",
     "variabel terikat",
     "mengganti air",
     "menentukan lama uji"
    ],
    "k": 0,
    "why": "Kelompok kontrol."
   },
   {
    "q": "<div class=\"stimulus\">Empat kelompok berisi 10 bibit disiram larutan garam berbeda selama 14 hari. Air, cahaya, dan tanah sama.<table><tr><th>Garam (g/L)</th><td>0</td><td>2</td><td>4</td><td>6</td></tr><tr><th>Tinggi rata-rata (cm)</th><td>12,4</td><td>11,8</td><td>8,1</td><td>4,0</td></tr></table></div>Yang paling mengancam kesimpulan adalah jika ternyata …",
    "o": [
     "semua pot berwarna sama.",
     "penyiraman dilakukan pagi hari.",
     "tinggi diukur dengan penggaris yang sama.",
     "kelompok 6 g/L diletakkan di tempat yang lebih gelap.",
     "bibit berasal dari satu induk."
    ],
    "k": 3,
    "why": "Cahaya menjadi penyebab lain."
   },
   {
    "q": "<div class=\"stimulus\">Empat kelompok berisi 10 bibit disiram larutan garam berbeda selama 14 hari. Air, cahaya, dan tanah sama.<table><tr><th>Garam (g/L)</th><td>0</td><td>2</td><td>4</td><td>6</td></tr><tr><th>Tinggi rata-rata (cm)</th><td>12,4</td><td>11,8</td><td>8,1</td><td>4,0</td></tr></table></div>Penjelasan paling mungkin untuk hasil itu adalah …",
    "o": [
     "garam menambah klorofil",
     "larutan pekat di tanah menyulitkan akar menyerap air",
     "air menjadi lebih mudah masuk akar",
     "cahaya berkurang karena garam",
     "bibit berfotosintesis lebih cepat"
    ],
    "k": 1,
    "why": "Osmosis."
   },
   {
    "q": "<div class=\"stimulus\">Empat kelompok berisi 10 bibit disiram larutan garam berbeda selama 14 hari. Air, cahaya, dan tanah sama.<table><tr><th>Garam (g/L)</th><td>0</td><td>2</td><td>4</td><td>6</td></tr><tr><th>Tinggi rata-rata (cm)</th><td>12,4</td><td>11,8</td><td>8,1</td><td>4,0</td></tr></table></div>Perkiraan tinggi rata-rata pada 3 g/L adalah …",
    "o": [
     "lebih dari 12,4 cm",
     "kurang dari 4,0 cm",
     "tepat 11,8 cm",
     "0 cm",
     "antara 8,1 dan 11,8 cm"
    ],
    "k": 4,
    "why": "Berada di antara titik 2 dan 4."
   },
   {
    "q": "<div class=\"stimulus\">Empat kelompok berisi 10 bibit disiram larutan garam berbeda selama 14 hari. Air, cahaya, dan tanah sama.<table><tr><th>Garam (g/L)</th><td>0</td><td>2</td><td>4</td><td>6</td></tr><tr><th>Tinggi rata-rata (cm)</th><td>12,4</td><td>11,8</td><td>8,1</td><td>4,0</td></tr></table></div>Cara terbaik meningkatkan keandalan hasil adalah …",
    "o": [
     "memakai satu bibit per kelompok",
     "mengubah cahaya tiap kelompok",
     "menambah bibit, membagi acak, dan mengulang percobaan",
     "mengganti jenis tanaman tiap pot",
     "mengukur hanya bibit tertinggi"
    ],
    "k": 2,
    "why": "Sampel dan pengacakan."
   },
   {
    "q": "<div class=\"stimulus\">Empat kelompok berisi 10 bibit disiram larutan garam berbeda selama 14 hari. Air, cahaya, dan tanah sama.<table><tr><th>Garam (g/L)</th><td>0</td><td>2</td><td>4</td><td>6</td></tr><tr><th>Tinggi rata-rata (cm)</th><td>12,4</td><td>11,8</td><td>8,1</td><td>4,0</td></tr></table></div>Penurunan tinggi rata-rata dari 0 ke 6 g/L sekitar …",
    "o": [
     "68%",
     "32%",
     "84%",
     "8%",
     "210%"
    ],
    "k": 0,
    "why": "$8{,}4/12{,}4$."
   }
  ]
 },
 "snbt-kalimat": {
  "sections": [
   {
    "h": "Kata hubung",
    "html": "<table><tr><th>Maksud</th><th>Kata</th></tr><tr><td>Pertentangan</td><td>tetapi, sedangkan, namun</td></tr><tr><td>Sebab</td><td>karena, sebab</td></tr><tr><td>Akibat</td><td>sehingga, maka</td></tr><tr><td>Berpasangan</td><td>tidak hanya … tetapi juga, bukan … melainkan</td></tr></table>"
   },
   {
    "h": "Antarkalimat",
    "html": "<p><em>Namun, Meskipun demikian, Oleh karena itu, Selain itu</em> diletakkan di awal kalimat dan diikuti koma. <em>Tetapi, sehingga, sedangkan</em> tidak dipakai untuk membuka kalimat baku.</p>"
   },
   {
    "h": "Tanda baca",
    "html": "<ul><li>Koma memisahkan rincian, termasuk sebelum <em>dan</em> pada tiga unsur atau lebih.</li><li>Titik dua dipakai sebelum rincian setelah pernyataan lengkap.</li><li>Tanda hubung untuk kata ulang: <em>anak-anak</em>.</li></ul>"
   },
   {
    "h": "Peluluhan huruf",
    "html": "<p>Awalan <em>me-</em> meluluhkan k, t, s, p: <em>mengirim, menulis, menyapu, memukul</em>. Gugus konsonan tidak luluh: <em>memproduksi, mentransfer</em>. Kata satu suku diberi <em>menge-</em>: <em>mengecat</em>.</p>"
   },
   {
    "h": "Di sebagai awalan atau kata depan",
    "html": "<p>Diikuti kata kerja: serangkai (<em>dibaca</em>). Diikuti tempat atau waktu: terpisah (<em>di perpustakaan</em>).</p>"
   }
  ],
  "quiz": [
   {
    "q": "“Ia rajin berlatih, … hasilnya belum memuaskan.” Kata yang tepat …",
    "o": [
     "sehingga",
     "karena",
     "tetapi",
     "bahkan",
     "lalu"
    ],
    "k": 2,
    "why": "Pertentangan dalam satu kalimat."
   },
   {
    "q": "“Hujan deras mengguyur kota. …, pertandingan tetap dilanjutkan.” Isian yang tepat …",
    "o": [
     "Meskipun demikian",
     "Oleh karena itu",
     "Sehingga",
     "Selain itu",
     "Bahkan"
    ],
    "k": 0,
    "why": "Pertentangan antarkalimat."
   },
   {
    "q": "Penggunaan tanda koma yang tepat …",
    "o": [
     "Bu Sinta membeli beras telur, dan minyak.",
     "Bu Sinta, membeli beras, telur dan, minyak.",
     "Bu Sinta membeli, beras, telur, dan minyak.",
     "Bu Sinta membeli beras, telur, dan minyak.",
     "Bu Sinta membeli beras, telur, dan, minyak."
    ],
    "k": 3,
    "why": "Rincian dipisah koma."
   },
   {
    "q": "“Pemerintah akhirnya … penyaluran bantuan itu.” Bentuk yang tepat …",
    "o": [
     "memberhentikan",
     "menghentikan",
     "perhentian",
     "terhenti",
     "pemberhentian"
    ],
    "k": 1,
    "why": "Memberhentikan dipakai untuk orang dari jabatan."
   },
   {
    "q": "Bentuk kata yang baku …",
    "o": [
     "merubah",
     "merobah",
     "mengrubah",
     "mengobah",
     "mengubah"
    ],
    "k": 4,
    "why": "Kata dasarnya ubah."
   },
   {
    "q": "Bentuk kata yang baku …",
    "o": [
     "mensukseskan",
     "mensuksekan",
     "menyukseskan",
     "menyuksekan",
     "mesukseskan"
    ],
    "k": 2,
    "why": "Huruf s luluh."
   },
   {
    "q": "Penulisan yang benar …",
    "o": [
     "Surat itu ditandatangani di ruang kepala sekolah.",
     "Surat itu di tandatangani di ruang kepala sekolah.",
     "Surat itu ditanda tangani diruang kepala sekolah.",
     "Surat itu ditandatangani diruang kepala sekolah.",
     "Surat itu di tanda tangani di ruang kepala sekolah."
    ],
    "k": 0,
    "why": "Awalan dan akhiran membuat gabungan serangkai."
   },
   {
    "q": "“Dia tidak hanya pandai, … juga ramah.” Kata yang tepat …",
    "o": [
     "melainkan",
     "sedangkan",
     "namun",
     "tetapi",
     "serta"
    ],
    "k": 3,
    "why": "Pasangan tidak hanya … tetapi juga."
   }
  ]
 },
 "snbt-tone": {
  "sections": [
   {
    "h": "Reference",
    "html": "<p>Find the nearest noun that agrees in number, then read the sentence with that noun in place of the pronoun. <em>This</em> can point to a whole idea, not just one word.</p>"
   },
   {
    "h": "Tone words",
    "html": "<table><tr><th>Word</th><th>Arti</th></tr><tr><td>critical</td><td>menilai dan menunjukkan kelemahan</td></tr><tr><td>cautious, measured</td><td>berhati-hati, tidak berlebihan</td></tr><tr><td>skeptical</td><td>meragukan</td></tr><tr><td>optimistic</td><td>penuh harapan</td></tr><tr><td>neutral, objective</td><td>memaparkan tanpa memihak</td></tr></table>"
   },
   {
    "h": "Purpose",
    "html": "<p><em>to inform, to argue, to question, to compare, to persuade, to warn</em>. Lihat kalimat rekomendasi di akhir paragraf: biasanya di situ tujuan penulis.</p>"
   },
   {
    "h": "Concessions",
    "html": "<p>Kalimat seperti “This does not mean …” membatasi pendapat. Penulis memakainya supaya tidak menggeneralisasi berlebihan.</p>"
   },
   {
    "h": "Paraphrase",
    "html": "<p>Jawaban benar jarang mengulang kata yang sama. Cari maknanya, misalnya “less kind” berarti tidak mendukung.</p>"
   }
  ],
  "quiz": [
   {
    "q": "<div class=\"stimulus\">City planners often promise that widening a road will end traffic jams. The evidence is less kind. Within a few years, many widened roads are as crowded as before. New space makes driving more attractive, so people who once took the bus, travelled at other hours, or stayed home begin to use it. This does not mean that roads should never be widened; some bottlenecks are dangerous and deserve repair. It means that planners who expect widening alone to solve congestion are likely to be disappointed. They would do better to pair it with reliable public transport.</div>What is the author’s main purpose?",
    "o": [
     "To argue that roads should never be widened.",
     "To describe how roads are built.",
     "To advertise a bus company.",
     "To praise city planners.",
     "To question the belief that widening roads alone ends congestion."
    ],
    "k": 4,
    "why": "The last sentences state the position."
   },
   {
    "q": "<div class=\"stimulus\">City planners often promise that widening a road will end traffic jams. The evidence is less kind. Within a few years, many widened roads are as crowded as before. New space makes driving more attractive, so people who once took the bus, travelled at other hours, or stayed home begin to use it. This does not mean that roads should never be widened; some bottlenecks are dangerous and deserve repair. It means that planners who expect widening alone to solve congestion are likely to be disappointed. They would do better to pair it with reliable public transport.</div>The tone of the passage is best described as …",
    "o": [
     "angry and dismissive",
     "enthusiastic",
     "critical but measured",
     "indifferent",
     "humorous"
    ],
    "k": 2,
    "why": "It criticises while allowing exceptions."
   },
   {
    "q": "<div class=\"stimulus\">City planners often promise that widening a road will end traffic jams. The evidence is less kind. Within a few years, many widened roads are as crowded as before. New space makes driving more attractive, so people who once took the bus, travelled at other hours, or stayed home begin to use it. This does not mean that roads should never be widened; some bottlenecks are dangerous and deserve repair. It means that planners who expect widening alone to solve congestion are likely to be disappointed. They would do better to pair it with reliable public transport.</div>The word “it” in “begin to use it” refers to …",
    "o": [
     "the new road space",
     "the bus",
     "the evidence",
     "home",
     "the traffic jam"
    ],
    "k": 0,
    "why": "People use the added space."
   },
   {
    "q": "<div class=\"stimulus\">City planners often promise that widening a road will end traffic jams. The evidence is less kind. Within a few years, many widened roads are as crowded as before. New space makes driving more attractive, so people who once took the bus, travelled at other hours, or stayed home begin to use it. This does not mean that roads should never be widened; some bottlenecks are dangerous and deserve repair. It means that planners who expect widening alone to solve congestion are likely to be disappointed. They would do better to pair it with reliable public transport.</div>The word “This” in “This does not mean” refers to …",
    "o": [
     "the promise made by planners",
     "public transport",
     "dangerous bottlenecks",
     "the finding that widened roads fill up again",
     "staying at home"
    ],
    "k": 3,
    "why": "It points to the whole previous idea."
   },
   {
    "q": "<div class=\"stimulus\">City planners often promise that widening a road will end traffic jams. The evidence is less kind. Within a few years, many widened roads are as crowded as before. New space makes driving more attractive, so people who once took the bus, travelled at other hours, or stayed home begin to use it. This does not mean that roads should never be widened; some bottlenecks are dangerous and deserve repair. It means that planners who expect widening alone to solve congestion are likely to be disappointed. They would do better to pair it with reliable public transport.</div>“They” in the final sentence refers to …",
    "o": [
     "people who take the bus",
     "planners who expect widening alone to work",
     "widened roads",
     "bottlenecks",
     "traffic jams"
    ],
    "k": 1,
    "why": "Nearest plural subject of the idea."
   },
   {
    "q": "<div class=\"stimulus\">City planners often promise that widening a road will end traffic jams. The evidence is less kind. Within a few years, many widened roads are as crowded as before. New space makes driving more attractive, so people who once took the bus, travelled at other hours, or stayed home begin to use it. This does not mean that roads should never be widened; some bottlenecks are dangerous and deserve repair. It means that planners who expect widening alone to solve congestion are likely to be disappointed. They would do better to pair it with reliable public transport.</div>“The evidence is less kind” suggests that the evidence …",
    "o": [
     "is unfriendly to drivers",
     "is difficult to read",
     "agrees with planners",
     "has not been collected",
     "does not support the promise"
    ],
    "k": 4,
    "why": "Less kind means unfavourable."
   },
   {
    "q": "<div class=\"stimulus\">City planners often promise that widening a road will end traffic jams. The evidence is less kind. Within a few years, many widened roads are as crowded as before. New space makes driving more attractive, so people who once took the bus, travelled at other hours, or stayed home begin to use it. This does not mean that roads should never be widened; some bottlenecks are dangerous and deserve repair. It means that planners who expect widening alone to solve congestion are likely to be disappointed. They would do better to pair it with reliable public transport.</div>Why does the author mention dangerous bottlenecks?",
    "o": [
     "To prove widening always works.",
     "To change the topic to safety.",
     "To avoid overstating the case against widening.",
     "To criticise bus drivers.",
     "To show the evidence is false."
    ],
    "k": 2,
    "why": "It is a concession."
   },
   {
    "q": "<div class=\"stimulus\">City planners often promise that widening a road will end traffic jams. The evidence is less kind. Within a few years, many widened roads are as crowded as before. New space makes driving more attractive, so people who once took the bus, travelled at other hours, or stayed home begin to use it. This does not mean that roads should never be widened; some bottlenecks are dangerous and deserve repair. It means that planners who expect widening alone to solve congestion are likely to be disappointed. They would do better to pair it with reliable public transport.</div>With which statement would the author most likely agree?",
    "o": [
     "A city should improve buses alongside any road expansion.",
     "Wider roads are the only solution.",
     "Public transport increases congestion.",
     "Bottlenecks should be ignored.",
     "Driving should be banned."
    ],
    "k": 0,
    "why": "“Pair it with reliable public transport.”"
   }
  ]
 }
};
