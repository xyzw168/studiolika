// Teknologi Rekayasa Otomasi Undip, semester 1. Ringkasan buatan sendiri, bukan bahan resmi dosen.
import {lesson} from '../make-lesson.js';

const L = (...a) => lesson(1, ...a);

export default [
L('tro-or', 'Olahraga', 'Kebugaran dan Latihan Aman', 10, [
  ['Komponen kebugaran', '<p>Daya tahan jantung-paru, kekuatan otot, daya tahan otot, kelentukan, dan komposisi tubuh.</p>'],
  ['Urutan latihan', '<p>Pemanasan, inti, pendinginan. Naikkan beban bertahap dan beri waktu pemulihan. Berhenti jika nyeri dada, pusing berat, atau sesak tidak wajar.</p>'],
], ['Kenapa pemanasan penting?', ['Suhu otot naik.', 'Sendi lebih siap bergerak.', 'Risiko cedera turun.']],
[['Pemanasan', 'Menyiapkan tubuh'], ['Pendinginan', 'Menurunkan intensitas bertahap'], ['Aerobik', 'Lari, renang, sepeda'], ['Kekuatan', 'Push up, squat'], ['Kelentukan', 'Peregangan'], ['FITT', 'Frekuensi, intensitas, waktu, tipe']],
[['Latihan untuk daya tahan jantung-paru', 'lari santai', ['angkat beban maksimal sekali', 'duduk lama', 'peregangan jari', 'menahan napas'], 'Aerobik.'],
 ['Urutan yang benar', 'pemanasan, inti, pendinginan', ['inti, pemanasan, pendinginan', 'pendinginan, inti, pemanasan', 'inti saja', 'pemanasan saja'], 'Urutan baku.'],
 ['Huruf T pertama pada FITT', 'time (durasi)', ['temperature', 'target otot', 'teknik', 'tinggi badan'], 'Frequency, Intensity, Time, Type.'],
 ['Saat nyeri dada ketika latihan', 'berhenti dan cari bantuan', ['tambah kecepatan', 'tahan napas', 'lanjut sampai selesai', 'ganti sepatu'], 'Tanda bahaya.'],
 ['Push up terutama melatih', 'otot dada dan lengan', ['otot betis', 'penglihatan', 'otot leher saja', 'kelentukan hamstring'], 'Gerakan dorong.'],
 ['Peningkatan beban latihan sebaiknya', 'bertahap', ['mendadak', 'tiap menit dua kali lipat', 'tanpa istirahat', 'acak'], 'Mencegah cedera.']]),

L('tro-iot', 'Internet of Things', 'Perangkat, Jaringan, dan Protokol', 16, [
  ['Lapisan IoT', '<p>Perangkat (sensor, aktuator, mikrokontroler), jaringan (Wi-Fi, BLE, LoRa, seluler), dan aplikasi (server, dasbor).</p>'],
  ['Protokol', '<p><strong>MQTT</strong> memakai pola publish/subscribe lewat <em>broker</em> dan ringan. <strong>HTTP</strong> memakai pola minta-jawab.</p>'],
  ['Keamanan', '<p>Ganti kata sandi bawaan, pakai enkripsi (TLS), dan perbarui firmware.</p>'],
], ['Sensor suhu ingin mengirim data ke banyak dasbor. Pakai pola apa?', ['Perangkat publish ke sebuah topik.', 'Broker meneruskan.', 'Semua dasbor yang subscribe menerima: MQTT cocok.']],
[['Sensor', 'Membaca besaran fisik'], ['Aktuator', 'Menggerakkan sesuatu'], ['Broker', 'Perantara pesan MQTT'], ['Topik', 'Alamat pesan MQTT'], ['LoRa', 'Jarak jauh, data kecil'], ['TLS', 'Enkripsi koneksi']],
[['Perantara pada MQTT disebut', 'broker', ['router saja', 'compiler', 'sensor', 'relay'], 'Mengatur publish dan subscribe.'],
 ['Contoh aktuator', 'motor servo', ['sensor suhu', 'LDR', 'mikrofon', 'termokopel'], 'Menghasilkan gerak.'],
 ['Untuk jarak jauh dan hemat daya dengan data kecil', 'LoRa', ['HDMI', 'USB', 'Bluetooth audio', 'kabel jumper'], 'Jangkauan jauh.'],
 ['MQTT memakai pola', 'publish/subscribe', ['hanya siaran TV', 'tanpa alamat', 'manual', 'kompilasi'], 'Ciri utama.'],
 ['ADC berfungsi', 'mengubah analog ke digital', ['mengubah digital ke suara', 'menaikkan tegangan', 'menyimpan file', 'memutar motor'], 'Agar mikrokontroler bisa membaca sensor analog.'],
 ['Langkah keamanan paling dasar', 'ganti sandi bawaan', ['matikan enkripsi', 'bagikan token', 'pakai sandi 1234', 'jangan perbarui'], 'Sandi bawaan mudah ditebak.']]),

L('tro-ing1', 'Bahasa Inggris 1', 'Introducing Yourself dan Simple Tenses', 12, [
  ['Perkenalan akademik', '<p>“My name is … . I am a student of Automation Engineering Technology at Diponegoro University.”</p>'],
  ['Simple present dan past', '<p>Present untuk fakta dan kebiasaan: “The system <em>runs</em> every day.” Past untuk yang sudah selesai: “We <em>tested</em> it yesterday.”</p>'],
], ['Pilih bentuk benar: “Water (boil) at 100 °C at sea level.”', ['Ini fakta umum.', 'Pakai simple present.', 'Water boils.']],
[['major', 'jurusan'], ['lecturer', 'dosen'], ['assignment', 'tugas'], ['Present he/she', 'V + s/es'], ['Past regular', 'V + ed'], ['engineering', 'teknik/rekayasa']],
[['She ___ automation.', 'studies', ['study', 'studying', 'studys', 'is study'], 'Orang ketiga tunggal.'],
 ['We ___ the circuit last week.', 'built', ['build', 'builds', 'building', 'will build'], 'Lampau.'],
 ['Arti “assignment”', 'tugas', ['ujian akhir', 'jadwal', 'nilai', 'kelas'], 'Kosakata kampus.'],
 ['___ you a new student?', 'Are', ['Is', 'Do', 'Does', 'Am'], 'You + are.'],
 ['They do not ___ on Sunday.', 'work', ['works', 'worked', 'working', 'to work'], 'Setelah do not pakai V1.'],
 ['“Lecturer” berarti', 'dosen', ['mahasiswa', 'rektorat', 'penonton', 'teknisi'], 'Pengajar.']]),

L('tro-alpro-prak', 'Algoritma dan Pemrograman', 'Praktikum: Dasar Bahasa C', 18, [
  ['Kerangka', '<p><code>#include &lt;stdio.h&gt;</code> lalu <code>int main(void) { ... return 0; }</code>. Keluaran dengan <code>printf</code>, masukan dengan <code>scanf("%d", &amp;x)</code>.</p>'],
  ['Kontrol', '<p><code>if/else</code> untuk percabangan, <code>for</code> dan <code>while</code> untuk perulangan. Indeks array mulai dari 0.</p>'],
  ['Kesalahan umum', '<p>Lupa <code>&amp;</code> pada scanf, memakai <code>=</code> padahal maksudnya <code>==</code>, dan akses array di luar batas.</p>'],
], ['Berapa kali badan <code>for (i = 0; i &lt; 5; i++)</code> berjalan?', ['i = 0, 1, 2, 3, 4.', 'Saat i = 5 syarat salah.', 'Lima kali.']],
[['%d', 'bilangan bulat'], ['%f', 'bilangan pecahan'], ['==', 'membandingkan'], ['Indeks awal', '0'], ['&x', 'alamat variabel x'], ['compile', 'ubah kode jadi program']],
[['Operator pembanding sama dengan', '==', ['=', '!=', '=>', ':='], '= adalah penugasan.'],
 ['<code>int a[4];</code> indeks terakhir', '3', ['4', '0', '5', '1'], 'Mulai dari 0.'],
 ['Hasil <code>7 / 2</code> pada int', '3', ['3.5', '4', '2', '1'], 'Pembagian bulat.'],
 ['Hasil <code>7 % 2</code>', '1', ['0', '3', '2', '3.5'], 'Sisa bagi.'],
 ['Fungsi untuk menampilkan teks', 'printf', ['scanf', 'return', 'include', 'sizeof'], 'Keluaran standar.'],
 ['<code>scanf</code> untuk int yang benar', 'scanf("%d", &x);', ['scanf("%d", x);', 'scanf(x);', 'scanf("%f", &x);', 'scanf("x");'], 'Butuh alamat.']]),

L('tro-elan', 'Elektronika Analog', 'Dioda, Transistor, dan Op-Amp', 20, [
  ['Dioda', '<p>Menghantar saat bias maju; dioda silikon turun tegangan sekitar 0,7 V. Dipakai sebagai penyearah. Dioda zener menjaga tegangan saat bias mundur.</p>'],
  ['Transistor BJT', '<p>Di daerah aktif $I_C=\\beta I_B$ dan $I_E=I_B+I_C$. Sebagai saklar dipakai daerah cutoff dan saturasi.</p>'],
  ['Op-amp ideal', '<p>Arus masukan nol dan, dengan umpan balik negatif, kedua masukan bertegangan sama. Inverting: $V_o=-\\frac{R_f}{R_{in}}V_{in}$. Non-inverting: $V_o=(1+\\frac{R_f}{R_1})V_{in}$.</p>'],
], ['Penguat inverting $R_f=100$ kΩ, $R_{in}=10$ kΩ, masukan 0,2 V. Keluarannya?', ['Penguatan $=-100/10=-10$.', '$V_o=-10\\times0{,}2$.', '$V_o=-2$ V.']],
[['Dioda Si', 'jatuh ≈ 0,7 V'], ['Zener', 'penstabil tegangan'], ['$I_C$', '$\\beta I_B$'], ['Saklar BJT', 'cutoff dan saturasi'], ['Inverting', '$-R_f/R_{in}$'], ['Non-inverting', '$1+R_f/R_1$']],
[['$\\beta=100$, $I_B=20$ µA. $I_C$ =', '2 mA', ['0,2 mA', '20 mA', '120 µA', '5 µA'], '$100\\times20$ µA.'],
 ['Komponen penyearah AC ke DC', 'dioda', ['resistor', 'saklar', 'induktor saja', 'potensiometer'], 'Satu arah.'],
 ['Non-inverting $R_f=9$ kΩ, $R_1=1$ kΩ. Penguatan', '10', ['9', '-9', '1', '8'], '$1+9$.'],
 ['Transistor sebagai saklar tertutup berada di daerah', 'saturasi', ['cutoff', 'aktif', 'breakdown', 'mengambang'], 'Menghantar penuh.'],
 ['Arus masukan op-amp ideal', 'nol', ['maksimum', 'sama dengan keluaran', '1 A', 'negatif besar'], 'Impedansi tak hingga.'],
 ['Zener bekerja sebagai penstabil saat', 'bias mundur di tegangan zener', ['bias maju kecil', 'tanpa arus', 'dibalik tiap detik', 'suhu nol'], 'Daerah breakdown.']]),

L('tro-elan-prak', 'Elektronika Analog', 'Praktikum: Penyearah dan Filter', 16, [
  ['Penyearah', '<p>Setengah gelombang memakai 1 dioda; gelombang penuh jembatan memakai 4 dioda, dua di antaranya menghantar tiap setengah siklus.</p>'],
  ['Kapasitor perata', '<p>Riak kira-kira $V_r\\approx\\frac{I}{fC}$, dengan $f$ frekuensi riak (100 Hz untuk gelombang penuh dari 50 Hz).</p>'],
  ['Kode resistor', '<p>Hitam 0, cokelat 1, merah 2, jingga 3, kuning 4, hijau 5, biru 6, ungu 7, abu 8, putih 9.</p>'],
], ['Resistor cokelat-hitam-merah nilainya?', ['Cokelat 1, hitam 0.', 'Merah = pengali $10^2$.', '1000 Ω = 1 kΩ.']],
[['Jembatan', '4 dioda'], ['Frekuensi riak penuh', '2 × frekuensi sumber'], ['C lebih besar', 'riak mengecil'], ['Merah', '2'], ['Hijau', '5'], ['Breadboard', 'rangkai tanpa solder']],
[['Penyearah jembatan memakai dioda sebanyak', '4', ['1', '2', '3', '6'], 'Konfigurasi jembatan.'],
 ['Sumber 50 Hz disearahkan penuh, riaknya', '100 Hz', ['50 Hz', '25 Hz', '200 Hz', '0 Hz'], 'Dua pulsa per siklus.'],
 ['Menambah kapasitansi perata membuat riak', 'mengecil', ['membesar', 'tetap', 'berfrekuensi nol', 'negatif'], '$V_r\\approx I/fC$.'],
 ['Resistor kuning-ungu-cokelat', '470 Ω', ['47 Ω', '4,7 kΩ', '740 Ω', '47 kΩ'], '47 × 10.'],
 ['Kapasitor elektrolit harus dipasang', 'sesuai polaritas', ['bebas', 'terbalik', 'tanpa catu', 'seri dengan probe'], 'Terbalik bisa rusak.'],
 ['$I=0{,}1$ A, $f=100$ Hz, $C=1000$ µF. Riak ≈', '1 V', ['0,1 V', '10 V', '0,01 V', '100 V'], '$0{,}1/(100\\times0{,}001)$.']]),

L('tro-rl', 'Rangkaian Listrik', 'Hukum Ohm, Kirchhoff, dan Thevenin', 18, [
  ['Dasar', '<p>$V=IR$, $P=VI$. Seri: $R_t=R_1+R_2$. Paralel: $\\frac1{R_t}=\\frac1{R_1}+\\frac1{R_2}$.</p>'],
  ['Kirchhoff', '<p>KCL: jumlah arus masuk simpul sama dengan yang keluar. KVL: jumlah tegangan dalam satu loop nol.</p>'],
  ['Thevenin', '<p>Rangkaian linear dilihat dari dua terminal bisa diganti sumber $V_{th}$ seri $R_{th}$. Daya beban maksimum saat $R_L=R_{th}$.</p>'],
], ['Sumber 12 V dengan dua resistor seri 2 kΩ dan 4 kΩ. Tegangan pada 4 kΩ?', ['Pembagi tegangan: $V=12\\times\\frac{4}{2+4}$.', '$=8$ V.', 'Arusnya 2 mA.']],
[['Ohm', '$V=IR$'], ['KCL', 'arus masuk = keluar'], ['KVL', 'jumlah tegangan loop nol'], ['Daya', '$P=VI=I^2R$'], ['Pembagi tegangan', '$V\\cdot R_2/(R_1+R_2)$'], ['Daya maksimum', '$R_L=R_{th}$']],
[['Dua resistor 6 Ω paralel', '3 Ω', ['12 Ω', '6 Ω', '1,5 Ω', '36 Ω'], 'Setengahnya.'],
 ['12 V pada 4 Ω. Arusnya', '3 A', ['48 A', '8 A', '0,33 A', '16 A'], '$I=V/R$.'],
 ['Arus masuk simpul 5 A dan 2 A, keluar 3 A dan $x$', '4 A', ['10 A', '0 A', '6 A', '7 A'], 'KCL.'],
 ['10 V, arus 0,5 A. Dayanya', '5 W', ['20 W', '10,5 W', '0,05 W', '50 W'], '$VI$.'],
 ['Saat menghitung $R_{th}$, sumber tegangan ideal diganti', 'hubung singkat', ['rangkaian terbuka', 'resistor 1 kΩ', 'sumber arus', 'kapasitor'], 'Sumber dimatikan.'],
 ['Resistor seri punya besaran yang sama yaitu', 'arus', ['tegangan', 'daya selalu', 'hambatan', 'energi selalu'], 'Satu jalur.']]),

L('tro-rl-prak', 'Rangkaian Listrik', 'Praktikum: Ukur dan Bandingkan', 14, [
  ['Alur praktikum', '<p>Hitung dulu secara teori, rangkai dengan catu mati, cek ulang, nyalakan, ukur, lalu bandingkan dan jelaskan selisih.</p>'],
  ['Sumber selisih', '<p>Toleransi resistor (misal 5%), hambatan kabel dan sambungan, serta ketelitian alat.</p>'],
], ['Teori 2,00 mA, terukur 1,94 mA. Berapa galatnya?', ['Selisih 0,06 mA.', '0,06 / 2,00.', 'Galat 3%, masih wajar untuk resistor 5%.']],
[['Toleransi emas', '±5%'], ['Toleransi perak', '±10%'], ['Galat', 'selisih / teori × 100%'], ['Sebelum menyalakan', 'cek rangkaian'], ['Catu daya', 'atur batas arus'], ['Data', 'catat beserta satuan']],
[['Resistor 1 kΩ gelang emas boleh bernilai', '950 sampai 1050 Ω', ['900 sampai 1100 Ω', '999 sampai 1001 Ω', '500 sampai 1500 Ω', 'tepat 1000 Ω'], '±5%.'],
 ['Saat merangkai, catu daya sebaiknya', 'mati', ['menyala', 'maksimum', 'dihubung singkat', 'dibalik'], 'Aman.'],
 ['Teori 10 V, ukur 9,5 V. Galat', '5%', ['0,5%', '95%', '10%', '9,5%'], '$0{,}5/10$.'],
 ['Fungsi batas arus pada catu daya', 'melindungi saat salah rangkai', ['menaikkan daya', 'mengukur frekuensi', 'menyimpan data', 'membuat sinyal'], 'Membatasi kerusakan.'],
 ['Besaran wajib ditulis bersama', 'satuan', ['warna', 'nama alat saja', 'harga', 'jam kuliah'], 'Tanpa satuan tidak bermakna.'],
 ['Selisih kecil teori dan ukur biasanya karena', 'toleransi komponen', ['hukum Ohm salah', 'arus hilang', 'KVL tidak berlaku', 'listrik acak'], 'Komponen nyata tak ideal.']]),
{
 "id": "kul-limit-kekontinuan",
 "path": "kuliah",
 "subject": "Matematika 1",
 "title": "Limit dan Kekontinuan",
 "minutes": 15,
 "sections": [
  {
   "h": "Gagasan limit",
   "html": "<p>$\\lim_{x \\to a} f(x)=L$ berarti nilai $f(x)$ dapat dibuat sedekat mungkin ke $L$ dengan mengambil $x$ cukup dekat ke $a$, tanpa harus $x=a$. Secara formal: untuk setiap $\\varepsilon \\gt 0$ ada $\\delta \\gt 0$ sehingga $0 \\lt |x-a| \\lt \\delta$ mengakibatkan $|f(x)-L| \\lt \\varepsilon$.</p><p>Limit ada jika limit kiri dan limit kanan ada dan sama.</p>"
  },
  {
   "h": "Teknik menghitung",
   "html": "<ul><li>Coba substitusi langsung untuk fungsi yang kontinu.</li><li>Bentuk $\\frac{0}{0}$: faktorkan atau kalikan dengan sekawan.</li><li>Trigonometri: $\\lim_{x \\to 0}\\dfrac{\\sin x}{x}=1$, dengan $x$ dalam radian.</li><li>Di tak hingga, bagi dengan pangkat tertinggi pada penyebut.</li></ul>"
  },
  {
   "h": "Kekontinuan",
   "html": "<p>Fungsi $f$ <strong>kontinu</strong> di $a$ jika ketiga syarat terpenuhi:</p><ol><li>$f(a)$ terdefinisi.</li><li>$\\lim_{x \\to a} f(x)$ ada.</li><li>Nilai limit sama dengan $f(a)$.</li></ol><p>Diskontinuitas yang <em>dapat dihapus</em> terjadi bila limit ada tetapi $f(a)$ tidak ada atau berbeda. Diskontinuitas loncatan terjadi bila limit kiri dan kanan berbeda.</p>"
  }
 ],
 "example": {
  "q": "Tentukan nilai $f(2)$ agar $f(x)=\\dfrac{x^2-x-2}{x-2}$ (untuk $x \\neq 2$) kontinu di $x=2$.",
  "steps": [
   "Substitusi langsung menghasilkan $\\frac{0}{0}$.",
   "Faktorkan: $\\dfrac{(x-2)(x+1)}{x-2}=x+1$ untuk $x \\neq 2$.",
   "Limitnya $2+1=3$.",
   "Jadi definisikan $f(2)=3$."
  ]
 },
 "cards": [
  [
   "Kapan limit di $a$ ada?",
   "Limit kiri dan kanan ada dan sama"
  ],
  [
   "$\\lim_{x \\to 0}\\dfrac{\\sin x}{x}$",
   "$1$ (x dalam radian)"
  ],
  [
   "Tiga syarat kontinu di $a$",
   "$f(a)$ ada, limit ada, keduanya sama"
  ],
  [
   "Cara umum mengatasi bentuk $\\frac{0}{0}$ aljabar",
   "Faktorkan atau kalikan sekawan"
  ],
  [
   "Diskontinuitas dapat dihapus",
   "Limit ada, tetapi nilai fungsi tidak ada atau berbeda"
  ],
  [
   "Diskontinuitas loncatan",
   "Limit kiri tidak sama dengan limit kanan"
  ]
 ],
 "quiz": [
  {
   "q": "Nilai $\\lim_{x \\to 2} (x^2+3x)$ adalah ...",
   "o": [
    "$6$",
    "$8$",
    "$10$",
    "$12$",
    "$14$"
   ],
   "k": 2,
   "why": "Polinomial kontinu, substitusi: $4+6=10$."
  },
  {
   "q": "Nilai $\\lim_{x \\to 3} \\dfrac{x^2-9}{x-3}$ adalah ...",
   "o": [
    "$0$",
    "$3$",
    "tidak ada",
    "$6$",
    "$9$"
   ],
   "k": 3,
   "why": "Faktorkan menjadi $x+3$, sehingga limitnya $6$."
  },
  {
   "q": "Nilai $\\lim_{x \\to 0} \\dfrac{\\sin 5x}{2x}$ adalah ...",
   "o": [
    "$\\frac{5}{2}$",
    "$\\frac{2}{5}$",
    "$1$",
    "$5$",
    "$0$"
   ],
   "k": 0,
   "why": "$\\dfrac{\\sin 5x}{2x}=\\dfrac{5}{2} \\cdot \\dfrac{\\sin 5x}{5x}$, limitnya $\\dfrac{5}{2}$."
  },
  {
   "q": "Nilai $\\lim_{x \\to \\infty} \\dfrac{3x^2+x}{6x^2-5}$ adalah ...",
   "o": [
    "$0$",
    "$\\frac{1}{2}$",
    "$1$",
    "$2$",
    "$\\infty$"
   ],
   "k": 1,
   "why": "Bagi dengan $x^2$: hasilnya $3/6=1/2$."
  },
  {
   "q": "Diketahui $f(x)=x+k$ untuk $x \\lt 2$ dan $f(x)=x^2$ untuk $x \\ge 2$. Agar $f$ kontinu di $x=2$, nilai $k$ adalah ...",
   "o": [
    "$-2$",
    "$0$",
    "$1$",
    "$4$",
    "$2$"
   ],
   "k": 4,
   "why": "Limit kiri $2+k$ harus sama dengan $f(2)=4$, sehingga $k=2$."
  },
  {
   "q": "Nilai $\\lim_{x \\to 0} \\dfrac{\\sqrt{x+4}-2}{x}$ adalah ...",
   "o": [
    "$0$",
    "$\\frac{1}{4}$",
    "$\\frac{1}{2}$",
    "$2$",
    "$4$"
   ],
   "k": 1,
   "why": "Kalikan sekawan: bentuknya menjadi $\\dfrac{1}{\\sqrt{x+4}+2}$, limitnya $\\dfrac{1}{4}$."
  }
 ],
 "sem": 1
},

{
 "id": "kul-dasar-algoritma",
 "path": "kuliah",
 "subject": "Algoritma dan Pemrograman",
 "title": "Dasar Algoritma",
 "minutes": 14,
 "sections": [
  {
   "h": "Apa itu algoritma",
   "html": "<p><strong>Algoritma</strong> adalah urutan langkah yang jelas untuk menyelesaikan masalah. Algoritma yang baik punya masukan yang terdefinisi (boleh nol), minimal satu keluaran, langkah yang tidak ambigu dan dapat dikerjakan, serta pasti berhenti. Algoritma dapat ditulis sebagai pseudocode atau diagram alir sebelum dijadikan program.</p>"
  },
  {
   "h": "Tiga struktur kendali",
   "html": "<ul><li><strong>Urutan</strong>: langkah dijalankan satu per satu.</li><li><strong>Percabangan</strong>: if/else memilih langkah berdasarkan kondisi.</li><li><strong>Perulangan</strong>: for atau while mengulang langkah selama syarat berlaku.</li></ul><p>Untuk memeriksa kebenaran, lakukan <em>tracing</em>: catat nilai variabel di setiap langkah dan uji kasus batas.</p>"
  },
  {
   "h": "Efisiensi",
   "html": "<p>Notasi Big-O menggambarkan batas atas pertumbuhan jumlah operasi terhadap ukuran masukan $n$.</p><table><tr><th>Algoritma</th><th>Kasus terburuk</th></tr><tr><td>Pencarian linear</td><td>$O(n)$</td></tr><tr><td>Pencarian biner (data terurut)</td><td>$O(\\log n)$</td></tr><tr><td>Bubble sort</td><td>$O(n^2)$</td></tr><tr><td>Merge sort</td><td>$O(n \\log n)$</td></tr></table>"
  }
 ],
 "example": {
  "q": "Rancang algoritma untuk mencari nilai terbesar dari daftar $n$ bilangan (n minimal 1), lalu uji pada 4, 9, 2.",
  "steps": [
   "Simpan elemen pertama sebagai maks.",
   "Untuk setiap elemen berikutnya, jika elemen itu lebih besar dari maks, ganti maks.",
   "Keluarkan maks.",
   "Tracing: maks = 4, lalu 9, tetap 9 saat bertemu 2. Hasil 9.",
   "Setiap elemen diperiksa sekali, jadi kompleksitasnya $O(n)$."
  ]
 },
 "cards": [
  [
   "Algoritma",
   "Urutan langkah jelas dan berhingga untuk menyelesaikan masalah"
  ],
  [
   "Tiga struktur kendali",
   "Urutan, percabangan, perulangan"
  ],
  [
   "Tracing",
   "Menelusuri nilai variabel langkah demi langkah"
  ],
  [
   "Syarat pencarian biner",
   "Data sudah terurut"
  ],
  [
   "Kompleksitas pencarian linear",
   "$O(n)$"
  ],
  [
   "Kompleksitas merge sort",
   "$O(n \\log n)$"
  ]
 ],
 "quiz": [
  {
   "q": "Sifat algoritma yang menjamin prosesnya tidak berjalan selamanya adalah ...",
   "o": [
    "memiliki masukan",
    "memiliki keluaran",
    "berhingga",
    "ditulis dalam bahasa pemrograman",
    "memakai percabangan"
   ],
   "k": 2,
   "why": "Algoritma harus berhenti setelah sejumlah langkah berhingga."
  },
  {
   "q": "Awalnya s = 0. Untuk i dari 1 sampai 4, jalankan s = s + 2 &times; i. Nilai akhir s adalah ...",
   "o": [
    "8",
    "10",
    "16",
    "18",
    "20"
   ],
   "k": 4,
   "why": "Nilai s berturut-turut 2, 6, 12, 20."
  },
  {
   "q": "Awalnya n = 20 dan c = 0. Selama n lebih dari 1: n menjadi hasil bagi bulat n oleh 2, lalu c bertambah 1. Nilai akhir c adalah ...",
   "o": [
    "4",
    "3",
    "5",
    "10",
    "20"
   ],
   "k": 0,
   "why": "n berubah 20, 10, 5, 2, 1. Ada 4 kali pengulangan."
  },
  {
   "q": "Banyak perbandingan maksimum pencarian biner pada 1000 data terurut (satu perbandingan tiga arah per elemen tengah) adalah sekitar ...",
   "o": [
    "3",
    "10",
    "100",
    "500",
    "1000"
   ],
   "k": 1,
   "why": "Ruang cari dibagi dua tiap langkah, dan $2^{10}=1024$ sudah mencakup 1000."
  },
  {
   "q": "Perulangan luar i dari 1 sampai n, dan perulangan dalam j dari i sampai n, masing-masing dengan satu operasi konstan. Kompleksitas waktunya adalah ...",
   "o": [
    "$O(1)$",
    "$O(\\log n)$",
    "$O(n)$",
    "$O(n^2)$",
    "$O(2^n)$"
   ],
   "k": 3,
   "why": "Jumlah operasi $n(n+1)/2$, sehingga $O(n^2)$."
  },
  {
   "q": "Bubble sort menaik dijalankan satu putaran penuh dari kiri ke kanan pada [5, 1, 4, 2]. Hasilnya adalah ...",
   "o": [
    "[1, 2, 4, 5]",
    "[1, 5, 4, 2]",
    "[1, 4, 5, 2]",
    "[1, 4, 2, 5]",
    "[5, 4, 2, 1]"
   ],
   "k": 3,
   "why": "Tukar 5 dengan 1, lalu 5 dengan 4, lalu 5 dengan 2: [1, 4, 2, 5]."
  }
 ],
 "sem": 1
},

{
 "id": "kul-fisika",
 "path": "kuliah",
 "subject": "Fisika",
 "title": "Usaha dan Energi",
 "minutes": 15,
 "sections": [
  {
   "h": "Usaha",
   "html": "<p>Usaha oleh gaya tetap: $W=Fs\\cos\\theta$, satuan joule. Gaya tegak lurus perpindahan tidak melakukan usaha.</p>"
  },
  {
   "h": "Energi",
   "html": "<p>Energi kinetik $E_k=\\frac12mv^2$. Energi potensial gravitasi dekat permukaan $E_p=mgh$.</p>"
  },
  {
   "h": "Kekekalan",
   "html": "<p>Tanpa gaya nonkonservatif, $E_k+E_p$ tetap. Teorema usaha-energi: $W_{total}=\\Delta E_k$.</p>"
  }
 ],
 "example": {
  "q": "Benda jatuh bebas dari 5 m ($g=10$). Kelajuan di tanah?",
  "steps": [
   "$mgh=\\frac12mv^2$.",
   "$v^2=2\\cdot10\\cdot5=100$.",
   "$v=10$ m/s."
  ]
 },
 "cards": [
  [
   "$W$",
   "$Fs\\cos\\theta$"
  ],
  [
   "$E_k$",
   "$\\frac12mv^2$"
  ],
  [
   "$E_p$",
   "$mgh$"
  ],
  [
   "Satuan energi",
   "joule"
  ],
  [
   "Daya",
   "$P=W/t$"
  ],
  [
   "Teorema usaha-energi",
   "$W=\\Delta E_k$"
  ]
 ],
 "quiz": [
  {
   "q": "Gaya 10 N searah perpindahan 3 m. Usahanya",
   "o": [
    "30 J",
    "13 J",
    "3,3 J",
    "7 J",
    "300 J"
   ],
   "k": 0,
   "why": "$10\\times3$."
  },
  {
   "q": "Massa 2 kg berkelajuan 3 m/s. $E_k$",
   "o": [
    "9 J",
    "6 J",
    "18 J",
    "3 J",
    "12 J"
   ],
   "k": 0,
   "why": "$\\frac12\\cdot2\\cdot9$."
  },
  {
   "q": "Jika kelajuan jadi dua kali, $E_k$ menjadi",
   "o": [
    "dua kali",
    "setengah",
    "tetap",
    "empat kali",
    "delapan kali"
   ],
   "k": 3,
   "why": "Sebanding $v^2$."
  },
  {
   "q": "Gaya tegak lurus perpindahan menghasilkan usaha",
   "o": [
    "maksimum",
    "negatif",
    "sama dengan $Fs$",
    "nol",
    "tak hingga"
   ],
   "k": 3,
   "why": "$\\cos90^\\circ=0$."
  },
  {
   "q": "Usaha 600 J dalam 20 s. Dayanya",
   "o": [
    "30 W",
    "12.000 W",
    "580 W",
    "620 W",
    "3 W"
   ],
   "k": 0,
   "why": "$600/20$."
  },
  {
   "q": "Massa 1 kg pada ketinggian 4 m ($g=10$). $E_p$",
   "o": [
    "4 J",
    "40 J",
    "14 J",
    "400 J",
    "2,5 J"
   ],
   "k": 1,
   "why": "$1\\cdot10\\cdot4$."
  }
 ],
 "sem": 1
},

];
