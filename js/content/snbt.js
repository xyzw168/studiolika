export default [
  {
    id: 'snbt-induktif',
    path: 'snbt',
    subject: 'Penalaran Umum',
    title: 'Penalaran Induktif: Pola, Data, dan Sebab Akibat',
    minutes: 16,
    sections: [
      {h: 'Dari khusus ke umum', html: '<p>Penalaran induktif menarik kesimpulan umum dari sejumlah pengamatan khusus. Kesimpulannya bersifat <strong>mungkin benar</strong>, bukan pasti benar. Semakin banyak dan beragam datanya, semakin kuat kesimpulannya. Karena itu pilih kesimpulan yang tidak melampaui data. Waspadai kata mutlak seperti <em>semua</em>, <em>pasti</em>, atau <em>satu-satunya</em>.</p>'},
      {h: 'Korelasi bukan sebab akibat', html: '<p>Dua hal yang naik bersama belum tentu saling menyebabkan. Periksa tiga kemungkinan:</p><ul><li>ada faktor ketiga yang memengaruhi keduanya;</li><li>arah sebabnya terbalik;</li><li>terjadi kebetulan karena sampel kecil.</li></ul><p>Klaim sebab akibat paling kuat datang dari percobaan dengan kelompok pembanding yang dibagi secara acak.</p>'},
      {h: 'Memperkuat dan memperlemah', html: '<p>Cari dulu klaimnya, lalu buktinya, lalu celah di antara keduanya.</p><ul><li><strong>Memperkuat</strong>: menutup celah, misalnya menyingkirkan penyebab lain.</li><li><strong>Memperlemah</strong>: menunjukkan penyebab lain, sampel yang bias, atau akibat tetap muncul tanpa penyebab yang diduga.</li></ul><p>Pada soal pola bilangan, periksa selisih, rasio, selisih tingkat dua, dan pola selang-seling.</p>'},
      {h: 'Jebakan yang sering muncul', html: '<p>Pilihan yang terdengar bijak belum tentu didukung data. Perhatikan cakupan: survei di satu sekolah tidak cukup untuk berbicara tentang seluruh negeri. Perhatikan juga kekuatan kata, sebab <em>kemungkinan</em> lebih aman daripada <em>pasti</em>. Untuk analogi, rumuskan dulu hubungan pasangan pertama dalam satu kalimat, lalu uji kalimat yang sama pada tiap pilihan. Jika dua pilihan masih cocok, buat kalimatnya lebih spesifik.</p>'}
    ],
    example: {q: 'Tentukan suku berikutnya dari 2, 6, 12, 20, 30, ...', steps: ['Selisih antarsuku: 4, 6, 8, 10.', 'Selisih bertambah 2, jadi selisih berikutnya 12.', 'Suku berikutnya 30 + 12 = 42.']},
    cards: [
      ['Induktif', 'Menarik kesimpulan umum dari kasus khusus; bersifat peluang.'],
      ['Faktor perancu', 'Variabel ketiga yang memengaruhi dugaan sebab dan akibat.'],
      ['Sampel representatif', 'Sampel yang mencerminkan keragaman populasinya.'],
      ['Cara memperlemah klaim sebab', 'Tunjukkan penyebab lain yang masuk akal.'],
      ['Analogi', 'Menyimpulkan berdasarkan kemiripan hubungan antara dua hal.'],
      ['Ciri kesimpulan induktif yang aman', 'Terbatas pada cakupan data dan tidak memakai kata mutlak.']
    ],
    quiz: [
      {q: 'Suku berikutnya dari 3, 7, 15, 31, 63, ... adalah', o: ['95', '111', '125', '127', '129'], k: 3, why: 'Polanya dikali 2 lalu ditambah 1: 2(63) + 1 = 127.'},
      {q: 'Perhatikan barisan 5, 20, 10, 17, 15, 14, 20, ... Suku berikutnya adalah', o: ['11', '12', '17', '23', '25'], k: 0, why: 'Dua barisan selang-seling: 5, 10, 15, 20 (tambah 5) dan 20, 17, 14 (kurang 3). Berikutnya 11.'},
      {q: 'Dokter : Pasien = Guru : ...', o: ['Sekolah', 'Buku', 'Murid', 'Kelas', 'Pelajaran'], k: 2, why: 'Hubungannya adalah pemberi layanan dan penerima layanan.'},
      {q: 'Dari 40 siswa yang dipilih acak di sebuah sekolah, 30 siswa sarapan setiap hari. Kesimpulan yang paling tepat adalah', o: ['Semua siswa sekolah itu sarapan.', 'Sebagian besar siswa sekolah itu kemungkinan sarapan setiap hari.', 'Sebagian besar remaja di Indonesia sarapan setiap hari.', 'Sarapan membuat siswa berprestasi.', 'Tepat 30 siswa di sekolah itu sarapan.'], k: 1, why: '30 dari 40 adalah 75 persen dari sampel acak, sehingga boleh diperkirakan untuk sekolah itu saja.'},
      {q: 'Di suatu kota pantai, pada bulan ketika penjualan es krim naik, kasus orang tenggelam juga naik. Penjelasan yang paling masuk akal adalah', o: ['Es krim menyebabkan orang tenggelam.', 'Orang tenggelam membuat es krim laris.', 'Penjual es krim berenang lebih sering.', 'Data tenggelam pasti salah.', 'Cuaca panas meningkatkan pembelian es krim dan jumlah orang yang berenang.'], k: 4, why: 'Cuaca panas adalah faktor ketiga yang memengaruhi keduanya.'},
      {q: 'Siswa yang ikut bimbingan belajar rata-rata bernilai lebih tinggi. Disimpulkan bahwa bimbingan menaikkan nilai. Pernyataan yang paling memperlemah kesimpulan itu adalah', o: ['Bimbingan diadakan tiga kali seminggu.', 'Peserta bimbingan sudah bernilai lebih tinggi sebelum mendaftar.', 'Pengajar bimbingan berpengalaman.', 'Sebagian peserta datang naik sepeda.', 'Nilai diukur dengan tes tertulis.'], k: 1, why: 'Perbedaan sudah ada sebelum bimbingan, sehingga bimbingan belum tentu penyebabnya.'},
      {q: 'Sebuah pabrik mengklaim pupuk barunya meningkatkan hasil panen. Temuan yang paling memperkuat klaim itu adalah', o: ['Petak yang dipilih acak untuk diberi pupuk baru menghasilkan lebih banyak daripada petak pembanding dengan tanah, air, dan bibit yang sama.', 'Kemasan pupuk baru lebih menarik.', 'Banyak petani membeli pupuk itu.', 'Panen tahun ini lebih tinggi, dan curah hujan juga jauh lebih baik.', 'Pemilik pabrik memakai pupuk itu di kebunnya.'], k: 0, why: 'Pembagian acak dan kondisi yang sama menyingkirkan penyebab lain.'},
      {q: 'Suku berikutnya dari 1, 2, 6, 15, 31, ... adalah', o: ['46', '47', '52', '56', '63'], k: 3, why: 'Selisihnya 1, 4, 9, 16 (kuadrat), selanjutnya 25. Jadi 31 + 25 = 56.'}
    ]
  },
  {
    id: 'snbt-deduktif',
    path: 'snbt',
    subject: 'Penalaran Umum',
    title: 'Penalaran Deduktif: Logika dan Penarikan Kesimpulan',
    minutes: 16,
    sections: [
      {h: 'Implikasi dan kontraposisi', html: '<p>Deduktif menghasilkan kesimpulan yang <strong>pasti</strong> jika premisnya dianggap benar, walau premis itu terdengar aneh. Pernyataan "jika P maka Q" ($P \\to Q$) setara dengan kontraposisinya, "jika bukan Q maka bukan P". Konvers ($Q \\to P$) dan invers tidak otomatis benar.</p>'},
      {h: 'Aturan inferensi', html: '<ul><li><strong>Modus ponens</strong>: $P \\to Q$, P benar, maka Q.</li><li><strong>Modus tollens</strong>: $P \\to Q$, Q salah, maka P salah.</li><li><strong>Silogisme</strong>: $P \\to Q$ dan $Q \\to R$, maka $P \\to R$.</li></ul><p>Negasi "jika P maka Q" adalah "P dan bukan Q". Negasi "semua A adalah B" adalah "ada A yang bukan B".</p>'},
      {h: 'Kata kuantor', html: '<p><strong>Semua</strong> berarti tanpa kecuali. <strong>Sebagian</strong> atau <strong>ada</strong> berarti minimal satu. Gambarkan himpunan untuk mengujinya. Dari dua premis "sebagian" biasanya tidak dapat ditarik kesimpulan pasti. Untuk soal urutan atau penempatan, tulis posisi yang sudah pasti lebih dulu, lalu uji sisanya.</p>'},
      {h: 'Jebakan yang sering muncul', html: '<p>Kesalahan terbanyak adalah <strong>membenarkan akibat</strong>: dari "jika hujan, jalan basah" dan "jalan basah" lalu menyimpulkan hujan. Padahal jalan bisa basah karena disiram. Kesalahan lain adalah <strong>menyangkal sebab</strong>: tidak hujan, lalu dianggap jalan pasti kering. Jangan memakai pengetahuan dari luar premis; yang dinilai adalah apakah kesimpulan mengikuti premis, bukan apakah kalimatnya sesuai kenyataan.</p>'}
    ],
    example: {q: 'Jika hujan, lapangan basah. Lapangan tidak basah. Apa kesimpulannya?', steps: ['Misalkan P: hujan, Q: lapangan basah.', 'Diketahui P menyebabkan Q dan Q salah.', 'Dengan modus tollens, P salah: tidak hujan.']},
    cards: [
      ['Kontraposisi dari P maka Q', 'Jika bukan Q maka bukan P (setara).'],
      ['Konvers', 'Jika Q maka P (belum tentu benar).'],
      ['Modus tollens', 'P maka Q, bukan Q, jadi bukan P.'],
      ['Negasi semua A adalah B', 'Ada A yang bukan B.'],
      ['Negasi P maka Q', 'P dan bukan Q.'],
      ['Negasi P dan Q', 'Bukan P atau bukan Q.']
    ],
    quiz: [
      {q: 'Semua mamalia menyusui anaknya. Paus adalah mamalia. Kesimpulannya', o: ['Semua yang menyusui adalah paus.', 'Sebagian paus bukan mamalia.', 'Paus menyusui anaknya.', 'Paus adalah ikan.', 'Tidak dapat disimpulkan.'], k: 2, why: 'Paus termasuk mamalia, jadi sifat semua mamalia berlaku padanya.'},
      {q: 'Jika Rani belajar, ia lulus kuis. Rani tidak lulus kuis. Kesimpulan yang sah adalah', o: ['Rani tidak belajar.', 'Rani belajar.', 'Rani sakit.', 'Kuisnya sulit.', 'Tidak ada kesimpulan.'], k: 0, why: 'Modus tollens.'},
      {q: 'Pernyataan yang setara dengan "Jika lampu menyala, ada arus listrik" adalah', o: ['Jika ada arus listrik, lampu menyala.', 'Jika lampu tidak menyala, tidak ada arus listrik.', 'Lampu menyala dan tidak ada arus.', 'Jika tidak ada arus listrik, lampu tidak menyala.', 'Lampu tidak menyala atau tidak ada arus.'], k: 3, why: 'Itu kontraposisinya.'},
      {q: 'Negasi dari "Semua peserta membawa kartu ujian" adalah', o: ['Semua peserta tidak membawa kartu ujian.', 'Ada peserta yang tidak membawa kartu ujian.', 'Ada peserta yang membawa kartu ujian.', 'Tidak ada peserta.', 'Sebagian peserta membawa dua kartu.'], k: 1, why: 'Cukup satu contoh penyangkal untuk menggugurkan kata semua.'},
      {q: 'Jika listrik padam, pompa mati. Jika pompa mati, bak tidak terisi. Ternyata bak terisi. Kesimpulannya', o: ['Listrik padam.', 'Pompa mati.', 'Pompa rusak.', 'Bak bocor.', 'Listrik tidak padam.'], k: 4, why: 'Silogisme: listrik padam maka bak tidak terisi. Bak terisi, maka listrik tidak padam.'},
      {q: 'Semua anggota klub robotik bisa memrogram. Sebagian siswa kelas XII adalah anggota klub robotik. Kesimpulan yang pasti benar adalah', o: ['Semua siswa kelas XII bisa memrogram.', 'Semua yang bisa memrogram anggota klub.', 'Sebagian siswa kelas XII bisa memrogram.', 'Sebagian anggota klub tidak bisa memrogram.', 'Tidak ada siswa kelas XI di klub.'], k: 2, why: 'Siswa XII yang menjadi anggota klub pasti bisa memrogram.'},
      {q: 'Lima orang antre: A, B, C, D, E. C berada di urutan ketiga. A tepat di depan C. E di urutan terakhir. B berada di depan D. Siapa di urutan pertama?', o: ['A', 'B', 'C', 'D', 'E'], k: 1, why: 'A di urutan 2, C 3, E 5. Sisa urutan 1 dan 4 untuk B dan D; karena B di depan D, B pertama.'},
      {q: 'Negasi dari "Jika harga turun, penjualan naik" adalah', o: ['Jika harga naik, penjualan turun.', 'Jika penjualan naik, harga turun.', 'Harga tidak turun dan penjualan naik.', 'Jika harga tidak turun, penjualan tidak naik.', 'Harga turun dan penjualan tidak naik.'], k: 4, why: 'Negasi implikasi adalah P dan bukan Q.'}
    ]
  },
  {
    id: 'snbt-kuantitatif',
    path: 'snbt',
    subject: 'Penalaran Umum',
    title: 'Penalaran Kuantitatif: Angka dalam Konteks',
    minutes: 16,
    sections: [
      {h: 'Rasio dan persen', html: '<p>Ubah cerita menjadi hubungan antarbesaran. Persentase selalu punya <strong>basis</strong>. Perubahan persen dihitung dengan $\\frac{\\text{baru}-\\text{lama}}{\\text{lama}} \\times 100$. Naik 20 persen lalu turun 20 persen tidak kembali ke awal, karena $1{,}2 \\times 0{,}8 = 0{,}96$.</p>'},
      {h: 'Perbandingan dan laju', html: '<p>Pada perbandingan senilai, kedua besaran dikali faktor yang sama. Pada perbandingan berbalik nilai, hasil kalinya tetap, misalnya banyak pekerja dan lama pekerjaan. Kecepatan rata-rata adalah total jarak dibagi total waktu, bukan rata-rata dua kecepatan.</p>'},
      {h: 'Cukup atau tidaknya data', html: '<p>Sebelum menghitung, tanyakan:</p><ul><li>Apa yang ditanya?</li><li>Informasi apa yang tersedia?</li><li>Apakah jawabannya tunggal?</li></ul><p>Perkirakan hasil untuk menyingkirkan pilihan yang tidak masuk akal. Jangan menganggap sesuatu diketahui jika tidak tertulis.</p>'},
      {h: 'Kebiasaan yang membantu', html: '<p>Tulis satuan di setiap langkah agar tidak mencampur menit dengan jam atau rupiah dengan persen. Bila soal hanya memberi perbandingan, gunakan satu pengali, misalnya $3k$ dan $5k$. Bila hanya memberi persentase, boleh mengambil angka contoh 100 sebagai nilai awal. Setelah mendapat hasil, baca kembali pertanyaannya: sering yang diminta adalah selisih, tambahan, atau sisa, bukan angka yang pertama kali kamu hitung.</p>'}
    ],
    example: {q: 'Harga Rp200.000 diskon 25 persen, lalu dikenai pajak 10 persen dari harga setelah diskon. Berapa yang dibayar?', steps: ['Setelah diskon: 75% dari 200.000 = 150.000.', 'Pajak: 10% dari 150.000 = 15.000.', 'Total Rp165.000.']},
    cards: [
      ['Perubahan persen', 'Selisih dibagi nilai lama, dikali 100.'],
      ['Naik p% lalu turun p%', 'Hasil akhir lebih kecil dari awal (p bukan nol).'],
      ['Berbalik nilai', 'Hasil kali kedua besaran tetap.'],
      ['Kecepatan rata-rata', 'Total jarak dibagi total waktu.'],
      ['Rata-rata gabungan', 'Jumlah seluruh nilai dibagi jumlah seluruh data.'],
      ['Peluang', 'Banyak kejadian diinginkan dibagi banyak kejadian mungkin yang sama peluangnya.']
    ],
    quiz: [
      {q: 'Perbandingan siswa laki-laki dan perempuan 3 : 5. Jika jumlah siswa 40, banyak siswa perempuan adalah', o: ['15', '18', '20', '24', '25'], k: 4, why: '5/8 dari 40 = 25.'},
      {q: 'Jumlah pengunjung naik dari 80 menjadi 100. Persentase kenaikannya', o: ['20%', '25%', '30%', '40%', '80%'], k: 1, why: '20/80 = 25%.'},
      {q: '6 pekerja menyelesaikan pekerjaan dalam 10 hari. Dengan laju kerja sama, 15 pekerja memerlukan', o: ['4 hari', '5 hari', '6 hari', '8 hari', '25 hari'], k: 0, why: '6 x 10 = 60 hari-orang; 60/15 = 4.'},
      {q: 'Harga naik 20 persen lalu turun 20 persen. Dibanding harga awal, harga akhir', o: ['Sama', 'Naik 4%', 'Turun 4%', 'Turun 2%', 'Naik 2%'], k: 2, why: '1,2 x 0,8 = 0,96.'},
      {q: 'Perjalanan pergi 60 km dengan 30 km/jam, pulang lewat jalan sama dengan 60 km/jam. Kecepatan rata-ratanya', o: ['35 km/jam', '40 km/jam', '45 km/jam', '48 km/jam', '50 km/jam'], k: 1, why: 'Total 120 km, waktu 2 + 1 = 3 jam, hasilnya 40 km/jam.'},
      {q: 'Rata-rata nilai 4 siswa adalah 70. Setelah satu siswa bergabung, rata-ratanya 73. Nilai siswa baru adalah', o: ['73', '76', '80', '85', '88'], k: 3, why: '5 x 73 - 4 x 70 = 365 - 280 = 85.'},
      {q: 'Sebuah kotak berisi 3 bola merah dan 2 bola biru. Diambil dua bola sekaligus secara acak. Peluang keduanya merah adalah', o: ['1/5', '1/4', '3/10', '2/5', '9/25'], k: 2, why: 'C(3,2)/C(5,2) = 3/10.'},
      {q: 'Berapa nilai x? (1) x kuadrat = 16. (2) x lebih kecil dari 0.', o: ['Pernyataan (1) saja cukup.', 'Pernyataan (2) saja cukup.', 'Masing-masing pernyataan saja cukup.', 'Kedua pernyataan bersama tetap tidak cukup.', 'Kedua pernyataan bersama cukup, tetapi satu saja tidak.'], k: 4, why: '(1) memberi x = 4 atau -4; ditambah (2) hanya x = -4.'}
    ]
  },
  {
    id: 'snbt-ppu',
    path: 'snbt',
    subject: 'Pengetahuan dan Pemahaman Umum',
    title: 'Makna Kata, Hubungan Makna, dan Isi Bacaan',
    minutes: 15,
    sections: [
      {h: 'Makna dalam konteks', html: '<p>Arti kata ditentukan kalimat di sekitarnya. Ganti kata yang ditanyakan dengan tiap pilihan, lalu baca ulang. Pilihan yang menjaga maksud kalimat adalah jawabannya, meski bukan sinonim yang paling sering dipakai.</p>'},
      {h: 'Hubungan makna dan bentuk kata', html: '<ul><li><strong>Sinonim</strong>: bermakna mirip, misalnya <em>lazim</em> dan <em>umum</em>.</li><li><strong>Antonim</strong>: berlawanan, misalnya <em>langka</em> dan <em>melimpah</em>.</li><li><strong>Imbuhan</strong>: <em>pe-an</em> sering menyatakan proses, <em>ke-an</em> sering menyatakan keadaan.</li></ul><p>Kata baku penting diingat: <em>analisis</em>, <em>apotek</em>, <em>praktik</em>, <em>risiko</em>.</p>'},
      {h: 'Ide pokok dan sikap penulis', html: '<p>Ide pokok adalah gagasan yang dijelaskan oleh seluruh kalimat lain. Ia sering berada di awal atau akhir paragraf. Sikap penulis terlihat dari pilihan kata: <em>patut diapresiasi</em> (mendukung), <em>sayangnya</em> (mengkritik), atau penyajian data tanpa penilaian (netral).</p>'},
      {h: 'Latihan yang efektif', html: '<p>Saat menemukan kata baru, catat artinya beserta satu kalimat contoh, lalu tambahkan sinonim dan antonimnya. Cara ini lebih awet daripada menghafal daftar kata. Ketika membaca artikel, rangkum tiap paragraf dalam satu kalimat pendek. Jika dua pilihan jawaban tampak benar, pilih yang paling lengkap didukung bacaan dan tidak menambahkan gagasan yang tidak pernah disebut penulis.</p>'}
    ],
    example: {q: 'Apa makna "menekan" dalam kalimat "Koperasi berupaya menekan biaya distribusi"?', steps: ['Objeknya adalah biaya.', 'Tujuan koperasi terhadap biaya tentu membuatnya lebih kecil.', 'Jadi menekan berarti mengurangi.']},
    cards: [
      ['Sinonim mitigasi', 'Pengurangan dampak atau risiko.'],
      ['Antonim sporadis', 'Sering atau teratur (sporadis berarti jarang dan tidak tentu).'],
      ['Signifikan', 'Berarti atau penting; dalam statistik, tidak mudah dijelaskan oleh kebetulan.'],
      ['Ide pokok', 'Gagasan utama yang menaungi seluruh paragraf.'],
      ['Baku: resiko atau risiko?', 'Risiko.'],
      ['Ambigu', 'Dapat ditafsirkan lebih dari satu cara.']
    ],
    quiz: [
      {q: 'Sinonim kata "valid" adalah', o: ['baru', 'sah', 'rumit', 'umum', 'ragu'], k: 1, why: 'Valid berarti sah atau berlaku.'},
      {q: 'Antonim kata "langka" adalah', o: ['jarang', 'unik', 'mahal', 'melimpah', 'kuno'], k: 3, why: 'Langka berarti sedikit sekali; lawannya melimpah.'},
      {q: 'Penulisan kata baku yang tepat terdapat pada', o: ['analisa, apotik', 'analisis, apotik', 'analisis, apotek', 'analisa, apotek', 'analisys, apotek'], k: 2, why: 'Bentuk bakunya analisis dan apotek.'},
      {q: 'Dalam kalimat "Kebijakan itu menuai kritik dari warga", kata "menuai" bermakna', o: ['memperoleh', 'memotong', 'menolak', 'menanam', 'menghapus'], k: 0, why: 'Menuai kritik berarti mendapatkan kritik.'},
      {q: 'Bacaan: "Perpustakaan desa kini tidak hanya meminjamkan buku. Di sana warga belajar mengolah hasil panen, anak-anak mengikuti kelas dongeng, dan pelaku usaha berlatih memasarkan produk." Ide pokok bacaan itu adalah', o: ['Anak-anak menyukai dongeng.', 'Warga mengolah hasil panen.', 'Buku tidak lagi dibaca.', 'Pelaku usaha perlu modal.', 'Perpustakaan desa berkembang menjadi pusat kegiatan belajar warga.'], k: 4, why: 'Kalimat lain merupakan contoh dari gagasan tersebut.'},
      {q: 'Bacaan: "Penanaman seribu bibit di pesisir patut diapresiasi. Sayangnya, tanpa perawatan, banyak bibit berpeluang mati sebelum akarnya kuat." Sikap penulis adalah', o: ['menolak penanaman sepenuhnya', 'mendukung disertai catatan kritis', 'tidak peduli', 'memuji tanpa syarat', 'netral tanpa penilaian'], k: 1, why: '"Patut diapresiasi" menunjukkan dukungan, "sayangnya" menunjukkan catatan.'},
      {q: 'Imbuhan pe-an pada kata "pelestarian" menyatakan makna', o: ['tempat', 'alat', 'orang yang melakukan', 'proses atau upaya', 'paling'], k: 3, why: 'Pelestarian adalah proses atau upaya melestarikan.'},
      {q: 'Bacaan: "Gawai memudahkan akses belajar. Namun, notifikasi yang terus muncul dapat memecah perhatian. Karena itu, pelajar perlu mengatur waktu bebas notifikasi." Simpulan yang paling sesuai adalah', o: ['Gawai harus dilarang.', 'Notifikasi selalu berisi pelajaran.', 'Manfaat gawai dalam belajar perlu disertai pengelolaan gangguan.', 'Belajar tanpa gawai mustahil.', 'Pelajar tidak mampu fokus.'], k: 2, why: 'Simpulan itu mencakup manfaat, gangguan, dan saran tanpa berlebihan.'}
    ]
  },
  {
    id: 'snbt-pbm',
    path: 'snbt',
    subject: 'Pemahaman Bacaan dan Menulis',
    title: 'Ejaan, Kalimat Efektif, dan Kepaduan Paragraf',
    minutes: 16,
    sections: [
      {h: 'Ejaan yang sering diuji', html: '<ul><li><em>di</em> sebagai kata depan dipisah (<em>di rumah</em>); sebagai awalan disambung (<em>ditulis</em>).</li><li>Huruf kapital untuk nama diri, awal kalimat, hari, dan bulan.</li><li>Koma dipakai setelah konjungsi antarkalimat seperti <em>Oleh karena itu,</em> dan untuk memisahkan anak kalimat yang mendahului induk kalimat.</li></ul>'},
      {h: 'Kalimat efektif', html: '<p>Kalimat efektif hemat, jelas, dan lengkap. Minimal ada subjek dan predikat.</p><ul><li>Jangan awali subjek dengan kata depan: "Bagi siswa diharapkan" menghilangkan subjek.</li><li>Hindari pemborosan: <em>agar supaya</em>, <em>para siswa-siswa</em>.</li><li>Jaga kesejajaran: jika rincian pertama berawalan <em>pe-an</em>, rincian lain juga.</li></ul>'},
      {h: 'Kepaduan paragraf', html: '<p>Pilih konjungsi sesuai hubungan gagasan: <em>namun</em> (pertentangan), <em>oleh karena itu</em> (akibat), <em>selain itu</em> (tambahan), <em>misalnya</em> (contoh). Kalimat sumbang adalah kalimat yang tidak mendukung gagasan utama. Saat mengurutkan, letakkan pengenalan topik lebih dulu, lalu penjelasan, lalu simpulan.</p>'},
      {h: 'Cara menyunting cepat', html: '<p>Periksa kalimat secara berurutan: cari predikat, lalu subjeknya, kemudian konjungsi, ejaan, dan tanda baca. Kalimat yang diawali anak kalimat tetap membutuhkan induk kalimat; "Karena jalan licin." saja belum lengkap. Untuk memilih judul, pastikan judul mencerminkan seluruh paragraf, singkat, dan tidak berupa kalimat panjang. Baca ulang hasil suntingan untuk memastikan maknanya tidak berubah.</p>'}
    ],
    example: {q: 'Perbaiki: "Dalam penelitian ini membahas kebiasaan membaca."', steps: ['Predikatnya "membahas".', 'Frasa "Dalam penelitian ini" diawali kata depan sehingga bukan subjek.', 'Hapus "Dalam": "Penelitian ini membahas kebiasaan membaca."']},
    cards: [
      ['di- atau di?', 'Awalan disambung (dibaca); kata depan dipisah (di kelas).'],
      ['Koma dan konjungsi antarkalimat', 'Diberi koma sesudahnya: Namun, ...'],
      ['Kalimat efektif', 'Hemat, jelas, logis, lengkap, dan sejajar.'],
      ['Konjungsi akibat', 'Oleh karena itu, dengan demikian, akibatnya.'],
      ['Kalimat sumbang', 'Kalimat yang keluar dari gagasan utama.'],
      ['Partikel pun', 'Umumnya dipisah (saya pun); disambung pada kata seperti meskipun dan walaupun.']
    ],
    quiz: [
      {q: 'Penulisan yang benar adalah', o: ['Buku itu di baca dirumah.', 'Buku itu dibaca dirumah.', 'Buku itu dibaca di rumah.', 'Buku itu di baca di rumah.', 'Buku itu dibaca Di rumah.'], k: 2, why: 'dibaca (awalan) disambung; di rumah (kata depan) dipisah.'},
      {q: 'Penulisan huruf kapital yang tepat adalah', o: ['Kami berangkat pada hari Senin, 3 Mei.', 'Kami berangkat pada Hari senin, 3 mei.', 'kami berangkat pada hari Senin, 3 Mei.', 'Kami berangkat pada hari senin, 3 Mei.', 'Kami Berangkat pada hari Senin, 3 mei.'], k: 0, why: 'Nama hari dan bulan berkapital; kata hari tidak.'},
      {q: 'Kalimat yang efektif adalah', o: ['Para siswa-siswa hadir.', 'Ia belajar agar supaya lulus.', 'Bagi semua peserta harap tenang suasananya.', 'Semua peserta diharapkan hadir tepat waktu.', 'Demi untuk kebaikan, kami saling tolong-menolong satu sama lain.'], k: 3, why: 'Hemat dan memiliki subjek serta predikat yang jelas.'},
      {q: '"Hujan turun sejak pagi. ..., pertandingan tetap dilaksanakan." Konjungsi yang tepat adalah', o: ['Oleh karena itu', 'Selain itu', 'Misalnya', 'Akibatnya', 'Meskipun demikian'], k: 4, why: 'Hubungannya pertentangan.'},
      {q: 'Tanda koma dipakai dengan tepat pada', o: ['Saya tidak datang, karena sakit.', 'Karena sakit, saya tidak datang.', 'Dia membeli buku, dan, pena.', 'Ibu, memasak di dapur.', 'Oleh karena itu kami, pulang.'], k: 1, why: 'Anak kalimat yang mendahului induk kalimat dipisah koma.'},
      {q: 'Kalimat yang rinciannya sejajar adalah', o: ['Program ini meliputi pendataan, melatih, dan evaluasi.', 'Program ini meliputi mendata, pelatihan, dan dievaluasi.', 'Program ini meliputi data, melatih, dan mengevaluasi.', 'Program ini meliputi pendataan, pelatihan, dan pengevaluasian.', 'Program ini meliputi didata, dilatih, dan evaluasi.'], k: 3, why: 'Ketiga rincian berbentuk nomina pe-an.'},
      {q: '(1) Kompos membantu memperbaiki struktur tanah. (2) Bahan bakunya mudah diperoleh dari sampah dapur. (3) Harga telepon genggam makin beragam. (4) Karena itu, membuat kompos layak dicoba di rumah. Kalimat sumbang adalah', o: ['(1)', '(2)', '(3)', '(4)', 'Tidak ada'], k: 2, why: 'Kalimat (3) tidak membahas kompos.'},
      {q: 'Urutkan: (1) Langkah pertama adalah memilah sampah dari rumah. (2) Setelah dipilah, sampah organik dapat dijadikan kompos. (3) Sampah rumah tangga dapat dikelola secara sederhana. (4) Dengan cara itu, volume sampah yang dibuang berkurang.', o: ['(1)-(2)-(3)-(4)', '(3)-(1)-(2)-(4)', '(3)-(2)-(1)-(4)', '(4)-(3)-(1)-(2)', '(1)-(3)-(2)-(4)'], k: 1, why: 'Topik, langkah pertama, lanjutan, lalu hasil.'}
    ]
  },
  {
    id: 'snbt-pk',
    path: 'snbt',
    subject: 'Pengetahuan Kuantitatif',
    title: 'Bilangan, Aljabar, dan Geometri Dasar',
    minutes: 18,
    sections: [
      {h: 'Bilangan', html: '<p>Bilangan prima punya tepat dua faktor positif. FPB diambil dari faktor prima bersama berpangkat terkecil, KPK dari semua faktor prima berpangkat terbesar. Ingat sifat pangkat: $a^m \\cdot a^n = a^{m+n}$ dan $(a^m)^n = a^{mn}$.</p>'},
      {h: 'Aljabar', html: '<p>Identitas yang sering dipakai:</p><ul><li>$(a+b)^2 = a^2+2ab+b^2$</li><li>$a^2-b^2=(a-b)(a+b)$</li></ul><p>Untuk persamaan kuadrat $ax^2+bx+c=0$, jumlah akar $-\\frac{b}{a}$ dan hasil kali akar $\\frac{c}{a}$. Saat pertidaksamaan dikali bilangan negatif, tandanya dibalik.</p>'},
      {h: 'Geometri', html: '<p>Jumlah sudut segitiga $180^\\circ$. Teorema Pythagoras: $a^2+b^2=c^2$. Luas lingkaran $\\pi r^2$, kelilingnya $2\\pi r$. Jika panjang sisi bangun sebangun dikali $k$, luasnya dikali $k^2$ dan volumenya $k^3$.</p>'},
      {h: 'Strategi hitung', html: '<p>Cari bentuk yang bisa disederhanakan sebelum mengalikan angka besar. Faktorkan, coret faktor yang sama, atau gunakan identitas. Pada soal sisa pembagian, amati sisa bilangan pokok atau pola berulang pangkatnya. Pada geometri, gambar sketsa dan tulis ukuran yang diketahui, tetapi jangan menilai besar sudut atau panjang hanya dari tampilan gambar. Untuk pertidaksamaan, uji satu angka dari daerah jawabanmu.</p>'}
    ],
    example: {q: 'Jika $x+y=7$ dan $xy=10$, tentukan $x^2+y^2$.', steps: ['Gunakan $(x+y)^2 = x^2+2xy+y^2$.', '$x^2+y^2 = 49 - 20$.', 'Hasilnya 29.']},
    cards: [
      ['Selisih dua kuadrat', '$a^2-b^2=(a-b)(a+b)$'],
      ['Jumlah akar', '$-b/a$'],
      ['FPB kali KPK dua bilangan asli', 'Sama dengan hasil kali kedua bilangan.'],
      ['Tripel Pythagoras umum', '3-4-5, 5-12-13, 8-15-17'],
      ['Sisi sebangun skala k', 'Luas skala $k^2$.'],
      ['$a^0$ untuk a bukan nol', '1']
    ],
    quiz: [
      {q: 'FPB dari 36 dan 48 adalah', o: ['4', '6', '8', '12', '24'], k: 3, why: '36 = 2^2 x 3^2 dan 48 = 2^4 x 3, FPB = 4 x 3 = 12.'},
      {q: 'Nilai $2^5 \\cdot 2^3 \\div 2^6$ adalah', o: ['2', '4', '8', '16', '64'], k: 1, why: '$2^{5+3-6}=2^2=4$.'},
      {q: 'Penyelesaian $-3x + 6 > 0$ adalah', o: ['$x < 2$', '$x > 2$', '$x < -2$', '$x > -2$', '$x < 6$'], k: 0, why: '-3x > -6, dibagi -3 sehingga tanda dibalik: x < 2.'},
      {q: 'Nilai $101^2 - 99^2$ adalah', o: ['4', '200', '400', '800', '404'], k: 2, why: '(101-99)(101+99) = 2 x 200 = 400.'},
      {q: 'Segitiga siku-siku dengan sisi siku 9 dan 12 memiliki keliling', o: ['30', '32', '34', '35', '36'], k: 4, why: 'Sisi miring 15, keliling 9 + 12 + 15 = 36.'},
      {q: 'Akar-akar $x^2-5x+3=0$ adalah p dan q. Nilai $p^2+q^2$ adalah', o: ['13', '19', '22', '25', '31'], k: 1, why: '(p+q)^2 - 2pq = 25 - 6 = 19.'},
      {q: 'Jari-jari lingkaran diperbesar 50 persen. Luasnya bertambah', o: ['50%', '100%', '125%', '150%', '225%'], k: 2, why: 'Luas menjadi 1,5^2 = 2,25 kali, bertambah 125%.'},
      {q: 'Sisa pembagian $7^{10}$ oleh 6 adalah', o: ['1', '2', '3', '4', '5'], k: 0, why: '7 bersisa 1 jika dibagi 6, sehingga pangkatnya juga bersisa 1.'}
    ]
  },
  {
    id: 'snbt-ilmu',
    path: 'snbt',
    subject: 'Literasi Ilmu Pengetahuan',
    title: 'Membaca Teks Sains dan Sosial-Humaniora',
    minutes: 18,
    sections: [
      {h: 'Membaca percobaan sains', html: '<p>Kenali <strong>variabel bebas</strong> (yang diubah), <strong>variabel terikat</strong> (yang diukur), dan <strong>variabel kontrol</strong> (yang dibuat sama). Hipotesis adalah dugaan yang dapat diuji. Kesimpulan hanya boleh sejauh kondisi yang diuji. Pengulangan membantu mengurangi pengaruh kebetulan.</p>'},
      {h: 'Membaca data sosial-humaniora', html: '<p>Teks sosial, ekonomi, atau sejarah sering memuat survei, argumen, dan sudut pandang. Tanyakan:</p><ul><li>Siapa yang diteliti dan bagaimana dipilih?</li><li>Mana fakta, mana pendapat?</li><li>Apa kepentingan penulis atau sumbernya?</li></ul><p>Survei sukarela mudah bias karena yang menjawab cenderung yang paling peduli.</p>'},
      {h: 'Strategi menjawab', html: '<p>Baca pertanyaan, lalu telusuri bagian bacaan yang relevan. Bedakan informasi <strong>tersurat</strong>, simpulan <strong>tersirat</strong> yang didukung teks, dan opini luar yang tidak disebut. Pada tabel atau angka, perhatikan satuan dan basis persentase.</p>'},
      {h: 'Menilai kekuatan simpulan', html: '<p>Simpulan yang baik menyebut batasnya, misalnya "pada suhu yang diuji" atau "di antara responden". Kata <em>berhubungan</em> tidak sama dengan <em>menyebabkan</em>. Dalam teks sejarah, bandingkan lebih dari satu sumber karena setiap penulis punya sudut pandang. Dalam teks ekonomi, bedakan perubahan pada penawaran, yaitu dari sisi penjual, dengan perubahan permintaan dari sisi pembeli. Perhatikan pula urutan waktu kejadian.</p>'}
    ],
    example: {q: 'Tanaman sejenis diberi air 50, 100, dan 150 mL per hari, sedangkan cahaya dan tanahnya sama. Tingginya diukur. Tentukan variabelnya.', steps: ['Yang sengaja diubah adalah volume air: variabel bebas.', 'Yang diukur adalah tinggi: variabel terikat.', 'Jenis tanaman, cahaya, dan tanah disamakan: variabel kontrol.']},
    cards: [
      ['Variabel bebas', 'Faktor yang sengaja diubah peneliti.'],
      ['Variabel terikat', 'Hasil yang diukur.'],
      ['Kelompok kontrol', 'Pembanding tanpa perlakuan yang diuji.'],
      ['Bias seleksi', 'Peserta terpilih tidak mewakili populasi.'],
      ['Fakta dan opini', 'Fakta dapat diperiksa; opini adalah penilaian.'],
      ['Sumber primer (sejarah)', 'Sumber dari pelaku atau masa peristiwa, misalnya surat sezaman.']
    ],
    quiz: [
      {q: 'Bacaan: "Dina memasukkan gula yang sama banyak ke air bersuhu 10, 40, dan 70 derajat Celsius dengan volume sama tanpa diaduk, lalu mencatat waktu larutnya." Variabel bebasnya adalah', o: ['waktu larut', 'massa gula', 'volume air', 'suhu air', 'jenis gelas'], k: 3, why: 'Suhu adalah faktor yang sengaja diubah.'},
      {q: 'Bacaan: "Waktu larut gula: 10 derajat 300 detik, 40 derajat 180 detik, 70 derajat 90 detik." Simpulan yang didukung data adalah', o: ['Pada rentang yang diuji, makin tinggi suhu air, makin singkat waktu larut.', 'Semua zat larut lebih cepat dalam air panas.', 'Pada 100 derajat gula larut dalam 0 detik.', 'Suhu tidak berpengaruh.', 'Gula bertambah berat di air panas.'], k: 0, why: 'Data menunjukkan tren turun; klaim lain melampaui data.'},
      {q: 'Bacaan: "Sebuah situs sekolah membuka jajak pendapat sukarela tentang jam masuk. Dari 60 pengisi, 48 ingin jam masuk diundur. Sekolah memiliki 900 siswa." Kelemahan utama untuk menyimpulkan pendapat seluruh siswa adalah', o: ['Topiknya tidak penting.', 'Persentase tidak bisa dihitung.', 'Pengisi memilih sendiri sehingga belum tentu mewakili seluruh siswa.', 'Jawabannya terlalu seragam sehingga pasti palsu.', 'Situs sekolah tidak boleh dipakai.'], k: 2, why: 'Sampel sukarela rentan bias seleksi.'},
      {q: 'Dari bacaan jajak pendapat: 48 dari 60 pengisi ingin jam masuk diundur. Pernyataan yang benar adalah', o: ['80 persen dari seluruh siswa setuju.', '80 persen pengisi setuju.', '48 persen pengisi setuju.', '720 siswa pasti setuju.', 'Siswa yang tidak mengisi menolak.'], k: 1, why: '48/60 = 80 persen, hanya berlaku untuk pengisi.'},
      {q: 'Bacaan: "Harga cabai naik setelah hujan berkepanjangan merusak banyak tanaman, sementara jumlah pembeli tidak berubah." Penjelasan ekonomi yang sesuai adalah', o: ['Permintaan naik.', 'Permintaan turun.', 'Penawaran naik.', 'Harga naik tanpa sebab.', 'Penawaran berkurang.'], k: 4, why: 'Tanaman rusak membuat barang yang tersedia berkurang.'},
      {q: 'Untuk meneliti kehidupan warga sebuah kota pada 1945, yang termasuk sumber primer adalah', o: ['buku pelajaran terbitan tahun ini', 'film fiksi modern', 'ringkasan di blog', 'catatan harian warga yang ditulis pada 1945', 'ulasan atas sebuah buku sejarah'], k: 3, why: 'Catatan itu dibuat pelaku pada masa peristiwa.'},
      {q: 'Bacaan: "Dua kelompok biji disimpan pada suhu dan cahaya sama. Kelompok A diberi air, kelompok B dibiarkan kering. Setelah lima hari hanya biji A berkecambah." Simpulan yang tepat adalah', o: ['Air diperlukan agar biji tersebut berkecambah pada kondisi itu.', 'Cahaya menentukan perkecambahan.', 'Suhu menentukan perbedaan hasil.', 'Semua biji hanya butuh air untuk tumbuh dewasa.', 'Biji B pasti sudah mati.'], k: 0, why: 'Satu-satunya faktor yang dibedakan adalah air.'},
      {q: 'Bacaan: "Di sebuah pasar, pedagang yang dulu hanya menerima uang tunai mulai memakai pembayaran digital. Pedagang muda cepat beradaptasi, sedangkan sebagian pedagang lanjut usia masih ragu dan meminta pendampingan." Simpulan tersirat yang paling tepat adalah', o: ['Pembayaran digital harus dihapus.', 'Pedagang lanjut usia tidak mau berubah.', 'Penerapan teknologi perlu memperhatikan perbedaan kesiapan pengguna.', 'Uang tunai sudah tidak berlaku.', 'Semua pedagang muda lebih kaya.'], k: 2, why: 'Perbedaan adaptasi dan permintaan pendampingan mendukung simpulan itu.'}
    ]
  },
  {
    id: 'snbt-inggris',
    path: 'snbt',
    subject: 'Literasi Bahasa Inggris',
    title: 'Reading Comprehension: Ide Pokok, Inferensi, dan Kosakata',
    minutes: 18,
    sections: [
      {h: 'Ide pokok dan detail', html: '<p>Untuk <em>main idea</em>, baca kalimat pertama dan terakhir tiap paragraf, lalu pilih jawaban yang mencakup seluruh teks, tidak terlalu luas dan tidak terlalu sempit. Untuk <em>detail</em>, cari kata kunci atau parafrasenya. Pilihan yang menyalin kata dari teks belum tentu benar.</p>'},
      {h: 'Inferensi dan sikap', html: '<p><em>Inference</em> adalah simpulan yang tidak ditulis langsung tetapi didukung bukti. Hindari jawaban dengan kata mutlak seperti <em>always</em> atau <em>never</em> bila teks tidak mendukungnya. Sikap penulis dapat berupa <em>supportive</em>, <em>critical</em>, <em>cautious</em>, atau <em>neutral</em>.</p>'},
      {h: 'Kosakata dan rujukan', html: '<p>Tebak arti kata dari petunjuk konteks: contoh, lawan kata, atau penjelasan. Penanda penting:</p><ul><li><em>however</em>, <em>although</em>: pertentangan;</li><li><em>therefore</em>, <em>as a result</em>: akibat;</li><li><em>moreover</em>: tambahan.</li></ul><p>Untuk kata ganti seperti <em>it</em> atau <em>they</em>, cari kata benda sebelumnya yang cocok jumlah dan maknanya.</p>'},
      {h: 'Mengelola waktu membaca', html: '<p>Baca pertanyaannya lebih dulu agar tahu apa yang dicari. Tidak semua kata harus dipahami; pahami subjek, kata kerja utama, dan penanda hubungan antarkalimat. Perhatikan kata negatif seperti <em>not</em>, <em>hardly</em>, atau <em>except</em> karena dapat membalik makna. Sebelum memilih, tunjuk kalimat dalam teks yang menjadi buktimu. Jika tidak ada, jawaban itu kemungkinan hanya berasal dari pengetahuanmu sendiri.</p>'}
    ],
    example: {q: 'What does "scarce" mean in "Water was scarce, so each family received only one bucket a day"?', steps: ['Petunjuk: tiap keluarga hanya mendapat satu ember.', 'Artinya air terbatas.', 'Scarce berarti langka atau sedikit (limited).']},
    cards: [
      ['however', 'namun (pertentangan)'],
      ['therefore', 'oleh karena itu (akibat)'],
      ['scarce', 'langka, sedikit'],
      ['imply', 'menyiratkan'],
      ['reluctant', 'enggan'],
      ['infer', 'menyimpulkan dari bukti']
    ],
    quiz: [
      {q: 'Text: "Many cities are planting trees along their streets. The trees give shade, which can lower the temperature of pavements. They also make walking more pleasant." What is the main idea?', o: ['Pavements are dangerous.', 'Trees are expensive.', 'People dislike walking.', 'Street trees offer benefits to cities.', 'All cities must ban cars.'], k: 3, why: 'Seluruh teks membahas manfaat pohon di tepi jalan.'},
      {q: 'Text: "Many cities are planting trees along their streets. The trees give shade, which can lower the temperature of pavements." The word "which" refers to', o: ['the shade', 'the cities', 'the streets', 'the temperature', 'the pavements'], k: 0, why: 'Yang dapat menurunkan suhu trotoar adalah naungan.'},
      {q: 'Text: "Rafi used to be reluctant to speak in class. He would look down and hope the teacher did not call his name." The word "reluctant" is closest in meaning to', o: ['eager', 'unwilling', 'careless', 'proud', 'ready'], k: 1, why: 'Ia menunduk dan berharap tidak dipanggil, berarti enggan.'},
      {q: 'Text: "The library extended its opening hours last month. Since then, the evening seats have been almost full, mostly with students who have part-time jobs during the day." What can be inferred?', o: ['The library charges a fee.', 'No one visits in the morning.', 'The longer hours help some students who are busy during the day.', 'All students have jobs.', 'The library will close soon.'], k: 2, why: 'Kursi malam penuh oleh pelajar yang bekerja di siang hari.'},
      {q: 'Text: "Online courses are flexible. However, many learners stop before finishing, often because nobody reminds or encourages them." According to the text, why do many learners quit?', o: ['The courses are too short.', 'The courses are not flexible.', 'They cannot use computers.', 'The lessons are too expensive.', 'They often lack reminders and encouragement.'], k: 4, why: 'Dinyatakan setelah kata because.'},
      {q: 'Text: "Electric buses produce no exhaust on the road, which is good news for city air. Still, their overall impact depends partly on how the electricity is generated." The attitude of the writer is best described as', o: ['angry', 'positive but cautious', 'completely negative', 'indifferent', 'humorous'], k: 1, why: 'Ada dukungan (good news) disertai catatan (still).'},
      {q: 'Text: "A farmer noticed that bees visited her orchard more often after she let wildflowers grow between the trees. She now mows that strip less frequently." Why does she mow less frequently?', o: ['To keep the wildflowers that seem to attract bees', 'To sell the grass', 'Because her mower is broken', 'To keep bees away', 'Because trees need no care'], k: 0, why: 'Ia mempertahankan bunga liar karena lebah lebih sering datang.'},
      {q: 'Text: "Sleep is not wasted time. While we rest, the brain processes what we learned during the day. Students who trade sleep for extra study may therefore gain less than they expect." Which statement would the writer most likely support?', o: ['Studying all night is the best method.', 'The brain stops working during sleep.', 'Sleep should be replaced by study.', 'Enough sleep is part of effective learning.', 'Students never need to study.'], k: 3, why: 'Teks menekankan peran tidur dalam mengolah materi.'}
    ]
  },
  {
    id: 'snbt-pm',
    path: 'snbt',
    subject: 'Penalaran Matematika',
    title: 'Memodelkan Masalah Sehari-hari',
    minutes: 18,
    sections: [
      {h: 'Dari cerita ke model', html: '<p>Tentukan yang ditanyakan, beri nama variabel, tulis hubungan antarbesaran, selesaikan, lalu periksa apakah hasilnya masuk akal. Jumlah orang, misalnya, harus bulat. Kebutuhan bus dibulatkan ke atas, sedangkan banyak barang yang bisa dibeli dibulatkan ke bawah.</p>'},
      {h: 'Fungsi dan optimasi sederhana', html: '<p>Biaya dengan ongkos tetap dan ongkos per satuan berbentuk linear: $B = a + bx$. Titik impas terjadi saat pendapatan sama dengan biaya. Untuk fungsi kuadrat $f(x)=ax^2+bx+c$ dengan $a<0$, nilai maksimum ada di $x=-\\frac{b}{2a}$.</p>'},
      {h: 'Membaca data', html: '<p>Rata-rata peka terhadap nilai ekstrem. <strong>Median</strong> adalah nilai tengah data terurut, dan <strong>modus</strong> nilai yang paling sering muncul. Pada grafik, baca skala sumbu sebelum membandingkan. Skala peta 1 : n berarti 1 cm mewakili n cm sebenarnya.</p>'},
      {h: 'Memeriksa model', html: '<p>Uji model dengan angka mudah, misalnya $x=0$ harus menghasilkan biaya tetap saja. Bandingkan dua paket dengan menyusun persamaan atau pertidaksamaan, bukan menebak dari satu contoh. Pada barisan aritmetika, bedakan isi baris ke-n, yaitu $U_n$, dengan total sampai baris ke-n, yaitu $S_n$. Pada perubahan debit, jumlahkan laju masuk dan kurangi laju keluar sebelum menghitung waktu.</p>'}
    ],
    example: {q: 'Usaha stiker: modal tetap Rp120.000, biaya per lembar Rp2.000, harga jual Rp5.000. Berapa lembar agar impas?', steps: ['Biaya: 120.000 + 2.000x. Pendapatan: 5.000x.', 'Samakan: 3.000x = 120.000.', 'x = 40 lembar.']},
    cards: [
      ['Titik impas', 'Pendapatan sama dengan total biaya.'],
      ['Puncak parabola', '$x=-b/(2a)$'],
      ['Median', 'Nilai tengah data yang sudah diurutkan.'],
      ['Skala 1 : n', '1 cm di peta = n cm di lapangan.'],
      ['Barisan aritmetika', '$U_n = a+(n-1)b$'],
      ['Deret aritmetika', '$S_n = \\frac{n}{2}(a+U_n)$']
    ],
    quiz: [
      {q: 'Satu bus memuat 40 orang. Untuk mengangkut 170 orang sekaligus diperlukan minimal', o: ['3 bus', '4 bus', '5 bus', '6 bus', '7 bus'], k: 2, why: '170/40 = 4,25 dibulatkan ke atas menjadi 5.'},
      {q: 'Ongkos ojek Rp8.000 ditambah Rp2.500 per km. Untuk 6 km, ongkosnya', o: ['Rp15.000', 'Rp23.000', 'Rp21.000', 'Rp48.000', 'Rp63.000'], k: 1, why: '8.000 + 6 x 2.500 = 23.000.'},
      {q: 'Peta berskala 1 : 50.000. Jarak di peta 8 cm berarti jarak sebenarnya', o: ['400 m', '1,6 km', '8 km', '40 km', '4 km'], k: 4, why: '8 x 50.000 = 400.000 cm = 4 km.'},
      {q: 'Data uang saku (ribu rupiah): 10, 12, 12, 15, 61. Pernyataan yang benar adalah', o: ['Median 12 dan rata-rata 22.', 'Median 15 dan rata-rata 22.', 'Median 12 dan rata-rata 12.', 'Median 22 dan rata-rata 12.', 'Modus 61.'], k: 0, why: 'Jumlah 110, rata-rata 22; nilai tengahnya 12.'},
      {q: 'Kursi baris pertama 20, tiap baris berikutnya bertambah 3. Jumlah kursi 10 baris pertama adalah', o: ['230', '305', '320', '335', '470'], k: 3, why: 'U10 = 47, S10 = 5 x (20 + 47) = 335.'},
      {q: 'Keuntungan (ribu rupiah) penjualan x kotak kue adalah $U(x) = -x^2 + 40x - 100$. Keuntungan maksimum adalah', o: ['200', '300', '400', '700', '1.500'], k: 1, why: 'x = 20, U = -400 + 800 - 100 = 300.'},
      {q: 'Paket A: biaya Rp50.000 per bulan ditambah Rp500 per menit. Paket B: Rp1.000 per menit tanpa biaya bulanan. Paket A lebih murah jika pemakaian', o: ['kurang dari 50 menit', 'tepat 100 menit', 'lebih dari 100 menit', 'kurang dari 100 menit', 'lebih dari 50 menit saja'], k: 2, why: '50.000 + 500m < 1.000m berarti m > 100.'},
      {q: 'Sebuah tangki berisi 600 liter. Keran keluar mengalirkan 15 liter per menit dan bersamaan keran masuk mengisi 5 liter per menit. Tangki kosong setelah', o: ['30 menit', '40 menit', '50 menit', '60 menit', '120 menit'], k: 3, why: 'Laju bersih berkurang 10 liter per menit; 600/10 = 60.'}
    ]
  }
];
