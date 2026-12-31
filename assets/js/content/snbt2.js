// Materi tambahan UTBK, ditulis sendiri.
import {lesson} from '../make-lesson.js';

const snbt = (...args) => {
  const {sem, ...rest} = lesson(0, ...args);
  return {...rest, path: 'snbt'};
};

export default [
  snbt('snbt-aljabar', 'Pengetahuan Kuantitatif', 'Aljabar, Fungsi, dan Barisan', 18, [
    ['Persamaan dan pertidaksamaan', '<p>Lakukan operasi yang sama di kedua ruas. Pada pertidaksamaan, tanda <strong>berbalik</strong> saat dikali atau dibagi bilangan negatif. Untuk persamaan kuadrat $ax^2+bx+c=0$, jumlah akar $-\\frac{b}{a}$ dan hasil kali akar $\\frac{c}{a}$, jadi akarnya sering tidak perlu dicari.</p>'],
    ['Fungsi', '<p>$f(x)$ berarti nilai keluaran untuk masukan $x$. Pada komposisi, kerjakan dari dalam: $(f\\circ g)(x)=f(g(x))$. Invers membalik proses: tulis $y=f(x)$, lalu nyatakan $x$ dalam $y$.</p>'],
    ['Barisan', '<p>Aritmetika punya beda tetap: $U_n=a+(n-1)b$ dan $S_n=\\frac{n}{2}(a+U_n)$. Geometri punya rasio tetap: $U_n=ar^{n-1}$.</p>'],
  ], ['Akar-akar $x^2-7x+10=0$ adalah $p$ dan $q$. Berapa $p^2+q^2$?', ['$p+q=7$ dan $pq=10$.', '$p^2+q^2=(p+q)^2-2pq$.', 'Hasilnya $49-20=29$.']], [
    ['Jumlah akar kuadrat', '$-b/a$'], ['Hasil kali akar', '$c/a$'], ['Tanda pertidaksamaan berbalik', 'Saat dikali atau dibagi bilangan negatif.'], ['Suku ke-n aritmetika', '$a+(n-1)b$'], ['Suku ke-n geometri', '$ar^{n-1}$'], ['Komposisi fungsi', 'Kerjakan fungsi dalam dulu.'],
  ], [
    ['Jika $3x-5>10$, maka', '$x>5$', ['$x<5$', '$x>15$', '$x>\\frac{5}{3}$', '$x<15$'], '$3x>15$.'],
    ['Jika $-2x\\le 8$, maka', '$x\\ge -4$', ['$x\\le -4$', '$x\\ge 4$', '$x\\le 4$', '$x\\ge -16$'], 'Dibagi $-2$, tanda berbalik.'],
    ['$f(x)=2x+1$ dan $g(x)=x^2$. Nilai $f(g(3))$ adalah', '19', ['49', '13', '18', '21'], '$g(3)=9$, lalu $f(9)=19$.'],
    ['Invers dari $f(x)=4x-8$ adalah', '$\\frac{x+8}{4}$', ['$\\frac{x-8}{4}$', '$4x+8$', '$\\frac{x}{4}-8$', '$8-4x$'], '$x=(y+8)/4$.'],
    ['Suku ke-10 barisan 5, 9, 13, ... adalah', '41', ['45', '37', '40', '49'], '$5+9\\times4=41$.'],
    ['Suku ke-5 barisan 3, 6, 12, ... adalah', '48', ['24', '36', '96', '30'], '$3\\times2^4=48$.'],
  ]),
  snbt('snbt-geometri', 'Pengetahuan Kuantitatif', 'Geometri dan Pengukuran', 16, [
    ['Bangun datar', '<p>Luas segitiga $\\frac12at$, lingkaran $\\pi r^2$, trapesium $\\frac12(a+b)t$. Keliling lingkaran $2\\pi r$. Teorema Pythagoras $a^2+b^2=c^2$ berlaku pada segitiga siku-siku.</p>'],
    ['Skala', '<p>Jika panjang dikali $k$, luas dikali $k^2$ dan volume dikali $k^3$. Banyak soal bisa selesai dari perbandingan ini saja.</p>'],
    ['Sudut', '<p>Jumlah sudut segitiga $180^\\circ$. Pada dua garis sejajar, sudut sehadap dan berseberangan dalam sama besar.</p>'],
  ], ['Sisi sebuah persegi diperbesar 20%. Luasnya naik berapa persen?', ['Sisi menjadi $1{,}2$ kali.', 'Luas menjadi $1{,}44$ kali.', 'Naik 44%.']], [
    ['Luas trapesium', '$\\frac12(a+b)t$'], ['Pythagoras', '$a^2+b^2=c^2$'], ['Panjang dikali k, luas', 'dikali $k^2$'], ['Panjang dikali k, volume', 'dikali $k^3$'], ['Volume tabung', '$\\pi r^2 t$'], ['Luas lingkaran', '$\\pi r^2$'],
  ], [
    ['Segitiga siku-siku bersisi siku 9 dan 12. Sisi miringnya', '15', ['21', '13', '18', '14'], '$\\sqrt{81+144}=15$.'],
    ['Rusuk kubus dikali 3. Volumenya menjadi', '27 kali', ['3 kali', '9 kali', '6 kali', '81 kali'], '$3^3=27$.'],
    ['Keliling persegi 36 cm. Luasnya', '81 cm²', ['36 cm²', '72 cm²', '144 cm²', '324 cm²'], 'Sisi 9 cm.'],
    ['Dua sudut segitiga $47^\\circ$ dan $68^\\circ$. Sudut ketiga', '$65^\\circ$', ['$55^\\circ$', '$75^\\circ$', '$115^\\circ$', '$45^\\circ$'], '$180-115=65$.'],
    ['Luas trapesium dengan sisi sejajar 6 dan 10 serta tinggi 5 adalah', '40', ['80', '30', '50', '300'], '$\\frac12\\times16\\times5=40$.'],
    ['Volume balok 4 × 5 × 6 adalah', '120', ['60', '148', '100', '240'], '$4\\times5\\times6$.'],
  ]),
  snbt('snbt-data', 'Penalaran Matematika', 'Statistika, Peluang, dan Membaca Data', 18, [
    ['Ukuran pusat', '<p><strong>Rata-rata</strong> mudah tertarik nilai ekstrem. <strong>Median</strong> adalah nilai tengah setelah data diurutkan. <strong>Modus</strong> paling sering muncul. Untuk rata-rata gabungan, jumlahkan total nilai lalu bagi total orang.</p>'],
    ['Peluang', '<p>Peluang = kejadian yang diinginkan dibagi semua kemungkinan yang sama besar. Kejadian "paling sedikit satu" paling mudah lewat lawannya: $1-P(\\text{tidak ada})$.</p>'],
    ['Membaca grafik', '<p>Baca judul, satuan, dan titik awal sumbu. Bedakan kenaikan jumlah dengan kenaikan persen: dari 40 ke 50 naik 10 satuan atau 25%.</p>'],
  ], ['Dua koin dilempar. Berapa peluang muncul paling sedikit satu gambar?', ['Lawannya: tidak ada gambar.', 'Peluangnya $\\frac14$.', 'Jadi $1-\\frac14=\\frac34$.']], [
    ['Median', 'Nilai tengah data yang sudah urut.'], ['Modus', 'Nilai yang paling sering muncul.'], ['Paling sedikit satu', '1 dikurangi peluang tidak ada sama sekali.'], ['Persen kenaikan', 'Selisih dibagi nilai awal.'], ['Rata-rata gabungan', 'Total nilai dibagi total banyak data.'], ['Rata-rata', 'Jumlah nilai dibagi banyak data.'],
  ], [
    ['Median dari 7, 3, 9, 5, 11 adalah', '7', ['9', '5', '6', '8'], 'Urut: 3, 5, 7, 9, 11.'],
    ['Rata-rata 10 siswa 70 dan 30 siswa 80. Rata-rata gabungannya', '77,5', ['75', '76', '78', '79'], '$(700+2400)/40$.'],
    ['Sebuah dadu dilempar. Peluang muncul bilangan prima', '$\\frac12$', ['$\\frac13$', '$\\frac23$', '$\\frac16$', '$\\frac56$'], 'Prima: 2, 3, 5.'],
    ['Penjualan naik dari 80 menjadi 100. Kenaikannya', '25%', ['20%', '80%', '125%', '18%'], '$20/80$.'],
    ['Data 4, 6, 6, 8, 100. Ukuran yang paling tidak terpengaruh nilai 100', 'median', ['rata-rata', 'jumlah', 'jangkauan', 'nilai terbesar'], 'Median tetap 6.'],
    ['Kantong berisi 3 bola merah dan 2 biru. Peluang mengambil biru', '$\\frac25$', ['$\\frac23$', '$\\frac35$', '$\\frac12$', '$\\frac15$'], '2 dari 5.'],
  ]),
  snbt('snbt-percobaan', 'Literasi Ilmu Pengetahuan', 'Membaca Percobaan dan Data Ilmiah', 16, [
    ['Variabel', '<p><strong>Bebas</strong> adalah yang sengaja diubah. <strong>Terikat</strong> adalah yang diukur. <strong>Kontrol</strong> dibuat sama agar perbandingan adil.</p>'],
    ['Simpulan yang sah', '<p>Simpulan hanya boleh sejauh data. Kalau suhu yang diuji 10 sampai 40 derajat, jangan menyimpulkan apa yang terjadi pada 90 derajat.</p>'],
    ['Menilai rancangan', '<p>Percobaan lebih kuat bila ada kelompok pembanding, pengulangan, dan hanya satu variabel yang diubah.</p>'],
  ], ['Tanaman A diberi pupuk dan disimpan di tempat terang. Tanaman B tanpa pupuk di tempat gelap. A lebih tinggi. Bolehkah disimpulkan pupuk penyebabnya?', ['Ada dua hal yang berbeda: pupuk dan cahaya.', 'Pengaruh keduanya tidak bisa dipisahkan.', 'Belum boleh.']], [
    ['Variabel bebas', 'Yang sengaja diubah peneliti.'], ['Variabel terikat', 'Yang diukur sebagai hasil.'], ['Variabel kontrol', 'Yang dibuat sama pada semua kelompok.'], ['Kelompok pembanding', 'Kelompok tanpa perlakuan untuk dibandingkan.'], ['Pengulangan', 'Mengurangi pengaruh kebetulan.'], ['Simpulan sah', 'Tidak melampaui data yang diuji.'],
  ], [
    ['Peneliti menguji pengaruh jumlah air terhadap tinggi tanaman. Variabel bebasnya', 'jumlah air', ['tinggi tanaman', 'jenis tanah', 'umur tanaman', 'warna pot'], 'Itu yang diubah.'],
    ['Pada percobaan yang sama, variabel terikatnya', 'tinggi tanaman', ['jumlah air', 'jenis pot', 'peneliti', 'hari mulai'], 'Itu yang diukur.'],
    ['Tujuan kelompok pembanding adalah', 'melihat hasil tanpa perlakuan', ['menambah jumlah data saja', 'mempercepat percobaan', 'mengganti pengulangan', 'membuat hasil pasti'], 'Jadi efek perlakuan terlihat.'],
    ['Uji dilakukan hanya pada 10 sampai 40 derajat. Pernyataan yang melampaui data', 'pada 90 derajat hasilnya pasti lebih cepat', ['pada 20 derajat ada hasil terukur', 'rentang uji 30 derajat', 'suhu diubah oleh peneliti', 'data dibandingkan antar suhu'], '90 derajat tidak diuji.'],
    ['Cara mengurangi pengaruh kebetulan', 'mengulang percobaan', ['mengubah semua variabel', 'memakai satu sampel', 'menghapus data aneh', 'menebak hasil'], 'Pengulangan menstabilkan hasil.'],
    ['Agar adil, dalam uji pupuk yang harus sama adalah', 'cahaya dan air', ['jumlah pupuk yang diuji', 'hasil pengukuran', 'tinggi akhir', 'simpulan'], 'Keduanya variabel kontrol.'],
  ]),
  snbt('snbt-kalimat', 'Pemahaman Bacaan dan Menulis', 'Kata Hubung, Tanda Baca, dan Kata Berimbuhan', 14, [
    ['Kata hubung', '<p><em>Namun</em> dan <em>oleh karena itu</em> menghubungkan antarkalimat dan diikuti koma. <em>Tetapi</em> dan <em>sehingga</em> bekerja di dalam satu kalimat.</p>'],
    ['Tanda baca', '<p>Pakai koma setelah anak kalimat yang mendahului induk: "Karena hujan, acara ditunda." Sebaliknya tanpa koma: "Acara ditunda karena hujan."</p>'],
    ['Imbuhan', '<p><em>Di</em> sebagai imbuhan ditulis serangkai (ditulis), sebagai kata depan dipisah (di rumah). Awalan <em>me-</em> meluluhkan K, P, T, S: sapu menjadi menyapu.</p>'],
  ], ['Perbaiki: "Dia belajar giat. Sehingga lulus."', ['"Sehingga" tidak boleh membuka kalimat.', 'Gabungkan kedua kalimat.', '"Dia belajar giat sehingga lulus."']], [
    ['Namun', 'Penghubung antarkalimat, diikuti koma.'], ['Sehingga', 'Penghubung dalam kalimat.'], ['di rumah', 'Kata depan, ditulis terpisah.'], ['ditulis', 'Imbuhan, ditulis serangkai.'], ['Peluluhan', 'K, P, T, S luluh setelah me-.'], ['Anak kalimat di depan', 'Diikuti koma.'],
  ], [
    ['Penulisan yang benar', 'Karena sakit, ia pulang.', ['Karena sakit ia, pulang.', 'Ia pulang, karena, sakit.', 'Karena, sakit ia pulang.', 'Ia, pulang karena sakit.'], 'Anak kalimat di depan diberi koma.'],
    ['Bentuk yang benar dari me- + tulis', 'menulis', ['mentulis', 'metulis', 'menyulis', 'mengtulis'], 'T luluh.'],
    ['Kata yang tepat: "Ia rajin, ___ nilainya baik."', 'sehingga', ['namun', 'oleh karena itu', 'walaupun', 'tetapi'], 'Hubungan akibat dalam satu kalimat.'],
    ['Penulisan "di" yang benar', 'Surat itu dikirim di pagi hari.', ['Surat itu di kirim dipagi hari.', 'Surat itu dikirim dipagi hari.', 'Surat itu di kirim di pagi hari.', 'Surat itu dikirim di pagihari.'], 'Imbuhan serangkai, kata depan terpisah.'],
    ['Kalimat efektif', 'Semua peserta harus hadir.', ['Semua para peserta harus hadir.', 'Para peserta-peserta harus hadir.', 'Semua peserta-peserta harus hadir.', 'Banyak para peserta harus hadir.'], 'Tidak ada penanda jamak ganda.'],
    ['Pembuka kalimat yang benar', 'Namun, hasilnya belum pasti.', ['Tetapi, hasilnya belum pasti.', 'Sehingga hasilnya belum pasti.', 'Sedangkan hasilnya belum pasti.', 'Dan, hasilnya belum pasti.'], '"Namun" adalah penghubung antarkalimat.'],
  ]),
  snbt('snbt-tone', 'Literasi Bahasa Inggris', 'Reference, Tone, and Author Purpose', 14, [
    ['Reference', '<p>Words like <em>it</em>, <em>they</em>, and <em>this</em> usually point to something just mentioned. Put your guess back into the sentence and check that it still makes sense.</p>'],
    ['Tone', '<p>Tone is the attitude of the writer. <em>Critical</em> points out problems, <em>supportive</em> agrees, <em>neutral</em> only reports, and <em>cautious</em> agrees with limits.</p>'],
    ['Purpose', '<p>Ask why the text was written: to inform, to persuade, to compare, or to warn. Verbs such as <em>should</em> and <em>must</em> often signal persuasion.</p>'],
  ], ['"Online classes save travel time, although not every student has a stable connection." What is the tone?', ['It gives a benefit.', 'It adds a limit.', 'The tone is cautious.']], [
    ['Cautious', 'Agrees, but with limits.'], ['Neutral', 'Reports without taking a side.'], ['To persuade', 'To make the reader agree or act.'], ['However', 'Signals contrast.'], ['Therefore', 'Signals a result.'], ['Supportive', 'The writer agrees with the idea.'],
  ], [
    ['"The museum is small, but it attracts many visitors." "It" refers to', 'the museum', ['the visitors', 'the size', 'the city', 'the ticket'], 'The subject just mentioned.'],
    ['"Everyone should bring a reusable bottle." The purpose is to', 'persuade', ['narrate', 'entertain', 'describe a place', 'define a word'], '"Should" urges action.'],
    ['"The survey was taken in March by 200 students." The tone is', 'neutral', ['angry', 'sarcastic', 'hopeful', 'critical'], 'Facts only.'],
    ['"However" is used to show', 'contrast', ['cause', 'time order', 'an example', 'addition'], 'It turns the idea.'],
    ['"Therefore" is closest to', 'as a result', ['in contrast', 'for instance', 'meanwhile', 'even so'], 'It marks a consequence.'],
    ['"The plan is promising, yet it still needs testing." The writer is', 'cautiously positive', ['fully opposed', 'indifferent', 'mocking', 'completely certain'], 'Praise with a condition.'],
  ]),
];
