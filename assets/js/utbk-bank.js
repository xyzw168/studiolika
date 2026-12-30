// Soal tambahan try out, ditulis mengikuti pola UTBK. Bukan soal resmi SNPMB.
// Penulisan: m(soal, jawaban benar, [empat pengecoh], pembahasan, bacaan).
function m(q, right, wrong, why, s) {
  const o = [...wrong];
  const k = [...q].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 100003, 7) % 5;
  o.splice(k, 0, right);
  return {q, o, k, why, ...(s && {s})};
}
const set = (s, ...list) => list.map(q => ({...q, s}));

const pu = [
  m('Data lima hari: makin banyak pengunjung perpustakaan, makin banyak buku dipinjam. Senin 80 orang (64 buku), Selasa 100 (80), Rabu 120 (96). Jika Kamis 150 orang dan polanya tetap, buku yang dipinjam adalah', '120', ['110', '126', '130', '140'], 'Buku selalu 80% dari pengunjung: $0{,}8\\times150=120$.'),
  m('Sebuah desa memasang lampu jalan, lalu laporan pencurian turun. Temuan yang paling <strong>memperlemah</strong> dugaan bahwa lampu penyebabnya adalah', 'ronda malam mulai digiatkan pada minggu yang sama', ['lampu menyala sepanjang malam', 'warga senang dengan lampu baru', 'biaya listrik desa naik', 'lampu dipasang di jalan utama'], 'Ada penyebab lain yang muncul bersamaan.'),
  m('Semua peserta lomba wajib mendaftar. Sebagian pendaftar tidak hadir. Simpulan yang pasti benar adalah', 'setiap peserta lomba sudah mendaftar', ['semua pendaftar menjadi peserta', 'sebagian peserta tidak hadir', 'semua yang hadir menang', 'tidak ada peserta yang hadir'], 'Hanya premis pertama yang menjamin sesuatu tentang peserta.'),
  m('Jika server diperbarui, aplikasi tidak bisa diakses. Jika aplikasi tidak bisa diakses, nilai belum bisa dilihat. Nilai sudah bisa dilihat. Simpulannya', 'server tidak sedang diperbarui', ['server sedang diperbarui', 'aplikasi tidak bisa diakses', 'nilai belum diunggah', 'tidak dapat disimpulkan'], 'Rantai implikasi lalu modus tollens.'),
  m('Harga sebuah tas naik 20%, lalu diberi diskon 25%. Dibanding harga awal, harga akhirnya', 'turun 10%', ['turun 5%', 'naik 5%', 'tetap', 'turun 15%'], '$1{,}2\\times0{,}75=0{,}9$.'),
  m('Perbandingan uang Ani dan Budi $3:5$. Selisihnya Rp40.000. Jumlah uang mereka adalah', 'Rp160.000', ['Rp100.000', 'Rp120.000', 'Rp150.000', 'Rp200.000'], 'Satu bagian Rp20.000, total 8 bagian.'),
];

const ppu = [
  m('Makna kata <em>mitigasi</em> dalam "mitigasi bencana" adalah', 'upaya mengurangi dampak', ['upaya memperkirakan waktu', 'proses pemulihan ekonomi', 'pendataan korban', 'penyaluran bantuan'], 'Mitigasi berarti mengurangi risiko dan dampak.'),
  m('Antonim kata <em>sporadis</em> adalah', 'kerap', ['jarang', 'tersebar', 'mendadak', 'sementara'], 'Sporadis = tidak tentu dan jarang.'),
  m('Sinonim kata <em>komprehensif</em> adalah', 'menyeluruh', ['terperinci satu bagian', 'mendesak', 'sederhana', 'berurutan'], 'Komprehensif berarti lengkap dan luas.'),
  m('Kata <em>anomali</em> paling tepat diartikan', 'penyimpangan dari yang biasa', ['kesamaan pola', 'kenaikan bertahap', 'hasil rata-rata', 'perkiraan awal'], 'Anomali adalah ketidaknormalan.'),
  m('Imbuhan <em>pe-an</em> pada kata <em>pemutakhiran</em> menyatakan', 'proses', ['tempat', 'alat', 'pelaku', 'hasil jamak'], 'Pemutakhiran adalah proses membuat mutakhir.'),
  m('Kata baku yang tepat adalah', 'analisis', ['analisa', 'analisys', 'analisir', 'analissis'], 'KBBI mencatat "analisis".'),
  ...set('Sampah plastik yang terurai menjadi serpihan sangat kecil disebut mikroplastik. Serpihan ini telah ditemukan di air laut, garam, bahkan air minum. Karena ukurannya kecil, mikroplastik sulit disaring dan mudah masuk ke rantai makanan.',
    m('Gagasan utama bacaan tersebut adalah', 'mikroplastik tersebar luas dan sulit disingkirkan', ['garam berbahaya bagi tubuh', 'air laut tidak bisa diminum', 'plastik cepat hilang di alam', 'penyaringan air sudah sempurna'], 'Seluruh kalimat mengarah ke sebaran dan sulitnya penyaringan.'),
    m('Kata <em>serpihan ini</em> merujuk pada', 'mikroplastik', ['air laut', 'garam', 'rantai makanan', 'sampah organik'], 'Rujukannya istilah di kalimat pertama.'),
    m('Makna <em>terurai</em> dalam bacaan adalah', 'terpecah menjadi bagian kecil', ['larut sampai lenyap', 'tersusun rapi', 'dikumpulkan', 'didaur ulang'], 'Konteksnya "menjadi serpihan sangat kecil".'),
    m('Simpulan yang didukung bacaan', 'manusia dapat menelan mikroplastik', ['mikroplastik hanya ada di laut', 'semua plastik beracun mematikan', 'air minum bebas plastik', 'ikan tidak memakan plastik'], 'Ditemukan di air minum dan rantai makanan.'),
    m('Sinonim <em>rantai</em> dalam "rantai makanan" adalah', 'rangkaian', ['belenggu', 'gelang', 'pengikat', 'kalung'], 'Maknanya urutan yang berkaitan.'),
    m('Judul yang paling sesuai', 'Mikroplastik di Sekitar Kita', ['Cara Membuat Garam', 'Sejarah Plastik', 'Manfaat Air Minum', 'Laut yang Indah'], 'Judul mencakup topik utama.')),
];

const pbm = [
  m('Penulisan kata depan yang benar terdapat pada', 'Berkas itu disimpan di lemari.', ['Berkas itu di simpan dilemari.', 'Ia pergi kepasar.', 'Buku itu dibeli di toko dandi antar.', 'Mereka datang dari mana mana.'], '"di lemari" kata depan, "disimpan" imbuhan.'),
  m('Kalimat tentang kegiatan kelas yang paling efektif adalah', 'Para siswa sedang belajar di kelas.', ['Para siswa-siswa sedang belajar di kelas.', 'Di dalam kelas para siswa mereka belajar.', 'Siswa-siswa banyak sekali pada belajar.', 'Para siswa sedang lagi belajar di kelas.'], 'Tidak ada pemborosan atau jamak ganda.'),
  m('"Hujan turun deras, ___ pertandingan tetap dilanjutkan." Konjungsi yang tepat', 'tetapi', ['sehingga', 'karena', 'apabila', 'bahkan'], 'Dua klausa bertentangan.'),
  m('Penggunaan huruf kapital yang benar', 'Kami berlibur ke Danau Toba pada bulan Juni.', ['Kami berlibur ke danau Toba pada bulan juni.', 'Kami berlibur ke Danau toba pada Bulan Juni.', 'kami berlibur ke Danau Toba pada bulan Juni.', 'Kami Berlibur ke Danau Toba pada bulan Juni.'], 'Nama geografi dan bulan berkapital.'),
  m('Tanda koma yang tepat', 'Oleh karena itu, kita perlu hemat air.', ['Oleh karena itu kita, perlu hemat air.', 'Oleh, karena itu kita perlu hemat air.', 'Oleh karena, itu kita perlu hemat air.', 'Oleh karena itu kita perlu, hemat air.'], 'Ungkapan penghubung antarkalimat diikuti koma.'),
  m('Kata berimbuhan yang tepat: "Panitia akan ___ jadwal."', 'menyosialisasikan', ['mensosialisasikan', 'mesosialisasikan', 'menyosialkan', 'mensosialkan'], 'Huruf s luluh: menyosialisasikan.'),
  ...set('(1) Membaca nyaring membantu anak mengenal bunyi bahasa. (2) Kegiatan ini juga memperkaya kosakata. (3) Harga buku anak makin beragam. (4) Selain itu, kedekatan orang tua dan anak ikut terbangun. (5) ___, membaca nyaring layak dijadikan kebiasaan.',
    m('Kalimat yang tidak padu adalah kalimat', '(3)', ['(1)', '(2)', '(4)', '(5)'], 'Harga buku tidak membahas manfaat.'),
    m('Kata yang tepat untuk melengkapi kalimat (5)', 'Dengan demikian', ['Sebaliknya', 'Meskipun begitu', 'Sementara itu', 'Padahal'], 'Kalimat (5) adalah simpulan.'),
    m('Kalimat topik paragraf yang paling tepat', 'Membaca nyaring memberi banyak manfaat bagi anak.', ['Buku anak kini semakin mahal.', 'Orang tua selalu sibuk bekerja.', 'Anak lebih suka gawai.', 'Bahasa terdiri atas bunyi.'], 'Semua kalimat padu membahas manfaat.'),
    m('Frasa <em>kegiatan ini</em> pada kalimat (2) merujuk pada', 'membaca nyaring', ['mengenal bunyi', 'membeli buku', 'mendekatkan keluarga', 'menambah kosakata'], 'Merujuk subjek kalimat (1).'),
    m('Kata <em>memperkaya</em> bermakna', 'membuat lebih banyak', ['membuat orang jadi kaya', 'mengurangi', 'mengulang', 'menyederhanakan'], 'Menambah perbendaharaan.'),
    m('Jika kalimat (4) diawali kata lain yang semakna, yang tepat', 'Di samping itu', ['Namun', 'Akibatnya', 'Misalnya', 'Walaupun'], '"Selain itu" setara "di samping itu".')),
];

const pk = [
  m('Jika $3x-7=20$, nilai $2x+1$ adalah', '19', ['17', '9', '21', '27'], '$x=9$.'),
  m('Rata-rata 5 bilangan 12. Setelah satu bilangan ditambahkan, rata-ratanya 13. Bilangan itu', '18', ['13', '15', '17', '20'], '$13\\times6-12\\times5=18$.'),
  m('Jika $2^{x}=32$, maka $x^2-x$ adalah', '20', ['5', '10', '25', '30'], '$x=5$.'),
  m('Keliling persegi panjang 36 cm dan panjangnya dua kali lebar. Luasnya', '$72\\ \\text{cm}^2$', ['$36\\ \\text{cm}^2$', '$54\\ \\text{cm}^2$', '$81\\ \\text{cm}^2$', '$162\\ \\text{cm}^2$'], 'Lebar 6, panjang 12.'),
  m('Faktor prima terbesar dari 84 adalah', '7', ['2', '3', '12', '21'], '$84=2^2\\cdot3\\cdot7$.'),
  m('Operasi $a\\star b = a^2-2b$. Nilai $4\\star(3\\star2)$', '6', ['10', '16', '11', '26'], '$3\\star2=5$, lalu $16-10=6$.'),
  m('Gradien garis melalui $(1,2)$ dan $(4,11)$', '3', ['2', '4', '9', '$\\frac13$'], '$(11-2)/(4-1)=3$.'),
  m('Dari angka 1, 2, 3, 4 dibuat bilangan dua angka berbeda. Banyaknya', '12', ['8', '16', '6', '24'], '$4\\times3$.'),
  m('Jika $x>0$ dan $x^2=49$, bandingkan $P=2x$ dan $Q=15$', '$P<Q$', ['$P>Q$', '$P=Q$', '$P=2Q$', 'tidak dapat ditentukan'], '$P=14$.'),
  m('Sudut segitiga berbanding $2:3:4$. Sudut terbesar', '$80^\\circ$', ['$60^\\circ$', '$90^\\circ$', '$100^\\circ$', '$40^\\circ$'], '$\\frac49\\times180=80$.'),
  m('Bilangan $n$ habis dibagi 6 dan 8. Bilangan positif terkecil $n$', '24', ['14', '48', '16', '12'], 'KPK 6 dan 8.'),
  m('Jika $f(x)=2x^2-3$, nilai $f(-2)$', '5', ['-11', '1', '11', '-7'], '$2\\cdot4-3=5$.'),
];

const lip = [
  ...set('Lahan gambut terbentuk dari sisa tumbuhan yang membusuk sangat lambat karena terendam air. Dalam keadaan basah, gambut menyimpan karbon dalam jumlah besar. Ketika dikeringkan untuk perkebunan, lapisan gambut bersentuhan dengan udara sehingga terurai lebih cepat dan melepaskan karbon dioksida. Gambut kering juga mudah terbakar, dan apinya dapat menjalar di bawah permukaan sehingga sulit dipadamkan. Karena itu, pembasahan kembali menjadi salah satu cara pemulihan yang banyak dianjurkan.',
    m('Pembusukan di lahan gambut berlangsung lambat karena', 'bahan tumbuhan terendam air', ['suhu udara sangat panas', 'tidak ada tumbuhan', 'tanahnya berbatu', 'sering terbakar'], 'Disebut pada kalimat pertama.'),
    m('Akibat langsung pengeringan gambut menurut bacaan', 'karbon dioksida terlepas lebih banyak', ['air tanah makin asin', 'gambut bertambah tebal', 'api padam lebih cepat', 'tumbuhan membusuk lebih lambat'], 'Udara mempercepat penguraian.'),
    m('Api di lahan gambut sulit dipadamkan sebab', 'dapat menjalar di bawah permukaan', ['menyala hanya malam hari', 'airnya terlalu banyak', 'jauh dari pemukiman', 'gambut tidak mengandung karbon'], 'Kebakaran bawah permukaan tidak terlihat.'),
    m('Tujuan penulis adalah', 'menjelaskan risiko pengeringan gambut dan pemulihannya', ['mengajak membuka kebun baru', 'menceritakan liburan ke rawa', 'membandingkan dua jenis kayu', 'mempromosikan alat pemadam'], 'Isi berpusat pada risiko dan solusi.'),
    m('Pernyataan yang sesuai bacaan', 'gambut basah berfungsi sebagai penyimpan karbon', ['gambut kering lebih aman', 'pembasahan memperparah kebakaran', 'gambut berasal dari batuan', 'karbon hanya lepas saat hujan'], 'Kalimat kedua.'),
    m('Jika sebuah lahan gambut dibasahi kembali, kemungkinan yang paling masuk akal', 'risiko kebakaran menurun', ['pelepasan karbon meningkat', 'penguraian makin cepat', 'lahan berubah menjadi gurun', 'api menjalar lebih jauh'], 'Gambut basah tidak mudah terbakar.')),
  ...set('Sebuah survei di satu sekolah mencatat bahwa siswa yang tidur kurang dari enam jam rata-rata memperoleh nilai ulangan lebih rendah daripada siswa yang tidur tujuh sampai delapan jam. Peneliti mengingatkan bahwa temuan ini belum membuktikan hubungan sebab akibat, karena siswa yang kurang tidur mungkin juga menanggung lebih banyak pekerjaan di rumah. Untuk memastikan pengaruh tidur, diperlukan penelitian yang mengendalikan faktor-faktor lain.',
    m('Temuan survei tersebut adalah', 'kurang tidur berkaitan dengan nilai lebih rendah', ['kurang tidur pasti menurunkan nilai', 'semua siswa tidur delapan jam', 'pekerjaan rumah menaikkan nilai', 'tidur tidak berkaitan dengan nilai'], 'Survei menunjukkan kaitan, bukan kepastian sebab.'),
    m('Alasan peneliti berhati-hati', 'ada faktor lain yang mungkin berpengaruh', ['datanya palsu', 'sekolahnya tidak ada', 'nilai tidak bisa diukur', 'siswa menolak tidur'], 'Faktor pengganggu: pekerjaan di rumah.'),
    m('Penelitian lanjutan yang paling tepat', 'membandingkan siswa dengan beban serupa tetapi jam tidur berbeda', ['menanyai guru favorit siswa', 'mengurangi jumlah responden', 'hanya meneliti siswa berprestasi', 'menghapus data nilai rendah'], 'Faktor lain dikendalikan.'),
    m('Kata <em>mengendalikan</em> dalam bacaan berarti', 'menjaga agar tidak ikut memengaruhi hasil', ['memerintah siswa', 'menambah pengaruh', 'menghitung biaya', 'mengabaikan data'], 'Istilah dalam rancangan penelitian.'),
    m('Sikap penulis terhadap temuan', 'menerima dengan catatan', ['menolak sepenuhnya', 'mengejek peneliti', 'yakin tanpa syarat', 'tidak peduli'], 'Temuan disampaikan beserta keterbatasannya.')),
  ...set('Di banyak kota, pasar tradisional mulai menerima pembayaran digital. Bagi pedagang, cara ini mengurangi kesulitan menyediakan uang kembalian dan memudahkan pencatatan. Namun, sebagian pedagang lanjut usia masih ragu karena khawatir uang tidak masuk atau tidak tahu cara memeriksanya. Pendampingan langsung di lapak terbukti lebih membantu mereka daripada selebaran petunjuk.',
    m('Manfaat pembayaran digital bagi pedagang', 'pencatatan lebih mudah', ['harga barang turun', 'pembeli berkurang', 'lapak menjadi luas', 'tidak perlu berjualan'], 'Disebut di kalimat kedua.'),
    m('Penyebab keraguan pedagang lanjut usia', 'belum yakin cara memastikan uang masuk', ['tidak punya barang dagangan', 'pasar ditutup', 'pembeli menolak', 'uang kembalian berlimpah'], 'Kalimat ketiga.'),
    m('Saran yang paling sejalan dengan bacaan', 'adakan pendampingan di lapak', ['bagikan selebaran saja', 'larang uang tunai', 'ganti pedagang lama', 'tutup pasar sementara'], 'Kalimat terakhir.'),
    m('Kata <em>namun</em> menandai', 'pertentangan', ['sebab', 'urutan waktu', 'simpulan', 'penambahan'], 'Manfaat dipertentangkan dengan keraguan.'),
    m('Judul yang tepat', 'Pembayaran Digital di Pasar: Peluang dan Hambatan', ['Sejarah Uang Logam', 'Resep Jajanan Pasar', 'Cara Membuat Selebaran', 'Kota Tanpa Pasar'], 'Mencakup manfaat dan kendala.')),
  ...set('Terumbu karang hidup bersama alga kecil di dalam jaringannya. Alga itu menghasilkan makanan bagi karang dan memberinya warna. Ketika suhu air laut naik terlalu lama, karang mengeluarkan alga tersebut sehingga tampak putih. Karang yang memutih belum tentu mati; bila suhu segera kembali normal, alga dapat kembali.',
    m('Warna karang berasal dari', 'alga di dalam jaringannya', ['pasir dasar laut', 'sinar bulan', 'kadar garam', 'ikan di sekitarnya'], 'Kalimat kedua.'),
    m('Pemutihan karang dipicu oleh', 'kenaikan suhu air yang berkepanjangan', ['air yang terlalu tawar', 'ikan yang berlebihan', 'ombak kecil', 'alga yang terlalu banyak'], 'Kalimat ketiga.'),
    m('Pernyataan yang benar tentang karang memutih', 'masih mungkin pulih', ['pasti sudah mati', 'tidak pernah punya alga', 'berubah menjadi batu biasa', 'hanya terjadi di air dingin'], 'Kalimat terakhir.'),
    m('Hubungan karang dan alga bersifat', 'saling menguntungkan', ['saling memangsa', 'tanpa hubungan', 'merugikan karang', 'merugikan alga'], 'Alga memberi makan, karang memberi tempat.'),
    m('Kata <em>tersebut</em> pada "alga tersebut" menunjuk', 'alga kecil di jaringan karang', ['rumput laut pantai', 'ikan karang', 'suhu laut', 'warna putih'], 'Rujukan ke kalimat pertama.'),
    m('Gagasan utama', 'suhu laut memengaruhi hubungan karang dan alga', ['karang dapat dipindahkan ke darat', 'alga merusak semua karang', 'laut selalu dingin', 'warna karang tidak penting'], 'Inti seluruh bacaan.')),
];

const lbe = [
  ...set('Many cities are planting trees along busy streets. Shade from the trees can make sidewalks noticeably cooler on hot days, which encourages people to walk. Trees, however, need water and regular pruning. Cities that plant without budgeting for care often lose many young trees within a few years.',
    m('What is the main idea of the passage?', 'Street trees are helpful but need continuing care.', ['Trees should never be planted near roads.', 'Walking is bad on hot days.', 'Cities have too much water.', 'Pruning kills young trees.'], 'Benefits are stated, then a condition.'),
    m('According to the passage, shade encourages people to', 'walk', ['drive more', 'stay indoors', 'cut trees', 'move away'], 'Stated in the second sentence.'),
    m('The word "noticeably" is closest in meaning to', 'clearly', ['slightly unclear', 'secretly', 'rarely', 'suddenly'], 'Something noticeable is easy to perceive.'),
    m('Why do many young trees die?', 'Their care is not funded.', ['Sidewalks are too cool.', 'People walk too much.', 'They give no shade.', 'Streets are empty.'], 'Planting without a care budget.')),
  ...set('Reading on a screen and reading on paper are not always the same experience. Some studies report that readers remember long, complex texts slightly better on paper, possibly because they can flip back and locate ideas by their position on a page. For short messages, the difference appears to be small.',
    m('The passage mainly discusses', 'how reading medium may affect memory', ['how paper is produced', 'why screens are expensive', 'how to write messages', 'why books are disappearing'], 'Screen versus paper and recall.'),
    m('It can be inferred that for a long textbook chapter, paper may be', 'somewhat helpful for recall', ['completely useless', 'worse than a short message', 'the only possible choice', 'harmful to the eyes'], 'Slight advantage for complex texts.'),
    m('The word "locate" means', 'find', ['forget', 'print', 'delete', 'shorten'], 'Locate ideas = find them.'),
    m('The author\'s tone is', 'cautious', ['angry', 'mocking', 'certain without doubt', 'sad'], '"Some studies", "possibly", "appears".')),
  ...set('A small bakery began selling yesterday\'s bread at half price in the evening. At first the owner worried that customers would stop buying fresh bread. Instead, morning sales stayed steady, and the amount of bread thrown away fell sharply.',
    m('What did the owner fear?', 'Fresh bread sales would drop.', ['Ovens would break.', 'Flour would run out.', 'Staff would leave.', 'Prices would double.'], 'Second sentence.'),
    m('What was the result of the discount?', 'Less bread was wasted.', ['Morning sales collapsed.', 'The shop closed.', 'Bread became stale faster.', 'Customers came only at noon.'], 'Waste fell sharply.'),
    m('"Instead" signals', 'a result contrary to the fear', ['an example', 'a cause', 'a definition', 'a time order'], 'The fear did not happen.'),
    m('The word "steady" is closest to', 'unchanged', ['falling', 'doubling', 'irregular', 'slow to start'], 'Stable level of sales.')),
];

const pm = [
  m('Parkir mobil Rp5.000 untuk jam pertama dan Rp3.000 tiap jam berikutnya. Biaya 5 jam', 'Rp17.000', ['Rp15.000', 'Rp20.000', 'Rp25.000', 'Rp14.000'], '$5000+4\\times3000$.'),
  m('Peta berskala $1:250.000$. Jarak dua kota pada peta 8 cm. Jarak sebenarnya', '20 km', ['2 km', '200 km', '32 km', '12,5 km'], '$8\\times250000$ cm $=20$ km.'),
  m('Tandon berbentuk tabung berjari-jari 0,7 m dan tinggi 2 m ($\\pi=\\frac{22}{7}$). Volumenya', '3.080 liter', ['1.540 liter', '4.400 liter', '2.200 liter', '6.160 liter'], '$\\frac{22}{7}\\cdot0{,}49\\cdot2=3{,}08\\ \\text{m}^3$.'),
  m('Tabungan awal Rp500.000 ditambah Rp150.000 tiap bulan. Saldo mencapai Rp2.000.000 setelah', '10 bulan', ['8 bulan', '12 bulan', '13 bulan', '15 bulan'], '$1.500.000/150.000$.'),
  m('Peluang hujan tiap hari $0{,}3$ dan saling bebas. Peluang tidak hujan dua hari berturut-turut', '$0{,}49$', ['$0{,}09$', '$0{,}42$', '$0{,}60$', '$0{,}70$'], '$0{,}7^2$.'),
  m('Paket data A: Rp60.000 untuk 15 GB. Paket B: Rp90.000 untuk 25 GB. Harga per GB yang lebih murah', 'Paket B, Rp3.600', ['Paket A, Rp3.600', 'Paket A, Rp4.000', 'Paket B, Rp4.000', 'sama murah'], 'A: 4.000, B: 3.600.'),
  m('Tangga sepanjang 5 m bersandar ke dinding, kaki tangga 3 m dari dinding. Tinggi yang dicapai', '4 m', ['2 m', '3,5 m', '4,5 m', '8 m'], '$\\sqrt{25-9}=4$.'),
  m('Nilai 4 siswa: 70, 80, 90, dan $x$. Mediannya 82,5. Nilai $x$', '85', ['75', '80', '83', '95'], 'Dua nilai tengah 80 dan $x$: $(80+x)/2=82{,}5$.'),
  m('Sebuah bakteri membelah dua tiap 20 menit. Mulai dari 50, jumlah setelah 2 jam', '3.200', ['300', '600', '1.600', '6.400'], '$50\\cdot2^6$.'),
  m('Untung pedagang $U(n)=4.000n-60.000$ rupiah. Agar untung minimal Rp100.000, barang terjual paling sedikit', '40', ['25', '35', '45', '60'], '$4000n\\ge160000$.'),
  m('Kolam diisi pipa A dalam 6 jam dan pipa B dalam 3 jam. Jika keduanya dibuka, penuh dalam', '2 jam', ['1,5 jam', '3 jam', '4,5 jam', '9 jam'], '$\\frac16+\\frac13=\\frac12$.'),
  m('Penjualan naik dari 240 menjadi 300 unit. Persentase kenaikannya', '25%', ['20%', '60%', '80%', '125%'], '$60/240$.'),
];

export default {pu, ppu, pbm, pk, lip, lbe, pm};
