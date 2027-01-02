<div align="center">

<img src="assets/img/maskot.webp" width="140" alt="Maskot Studiolika">

# Studiolika

**Web belajar untuk SMA, UTBK-SNBT, TKA, SKD kedinasan, dan kuliah.**<br>
Materi, latihan, try out, dan progres belajar dalam satu tempat.

![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?logo=javascript&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-Auth_%2B_Firestore-FFCA28?logo=firebase&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-bisa_dipasang-5A0FC8?logo=pwa&logoColor=white)

[Fitur](#fitur) · [Tampilan](#tampilan) · [Menjalankan](#menjalankan) · [Firebase](#menyiapkan-firebase) · [Struktur](#struktur)

</div>

## Tampilan

| Beranda | Latihan |
| :---: | :---: |
| ![Beranda](docs/beranda.webp) | ![Menu Latihan](docs/latihan.webp) |
| **Try out UTBK** | **Mode gelap** |
| ![Try out UTBK](docs/tryout.webp) | ![Materi SNBT dalam mode gelap](docs/gelap.webp) |

## Fitur

**Belajar**
- 77 materi: kelas 10–12, SNBT, SKD, kuliah umum, dan Teknologi Rekayasa Otomasi (TRO)
- Pilih jalur, lalu beranda dan latihan menyesuaikan
- Rumus rapi, video pendukung, dan visual di materi
- Kuis dengan mode latihan (langsung dibahas) atau mode ujian (pakai waktu)
- Kartu hafalan, tantangan harian, dan ulangan soal yang salah

**Try out**
- **UTBK:** 160 soal, 7 subtes, 195 menit, bisa per subtes
- **SKD:** 110 soal, 100 menit, dengan nilai ambang TWK, TIU, dan TKP
- **TKA:** mapel wajib dan pilihan

**Progres**
- Target harian, hari beruntun, level, dan riwayat skor
- Timer fokus, daftar tugas, hitung mundur ujian, catatan, dan koleksi

**Aplikasi**
- Masuk dengan email atau Google, progres tersimpan di akun
- Bisa dipakai tanpa akun
- Mode terang dan gelap, nyaman di HP maupun laptop
- Bisa dipasang ke layar utama dan dibuka tanpa internet (video tetap perlu internet)

> Soal latihan dan try out dipakai untuk belajar, bukan soal resmi penyelenggara ujian. Skor try out adalah perkiraan, bukan perhitungan IRT.

## Menjalankan

Tidak ada dependensi yang perlu dipasang. Karena memakai ES Modules, web harus dibuka lewat server lokal, bukan klik dua kali berkasnya.

```bash
git clone https://github.com/xyzw168/studiolika.git
cd studiolika
python -m http.server 8000
```

Buka <http://localhost:8000>.

## Menyiapkan Firebase

Lewati bagian ini kalau hanya ingin mencoba tanpa akun.

1. Buat proyek di [Firebase Console](https://console.firebase.google.com).
2. Di **Authentication**, aktifkan **Email/Password** dan **Google**.
3. Buat **Firestore Database**, lalu tempel aturan dari [`firebase/firestore.rules`](firebase/firestore.rules).
4. Salin konfigurasi web proyek ke [`assets/js/firebase-config.js`](assets/js/firebase-config.js).
5. Di **Authentication → Settings → Authorized domains**, tambahkan domain tempat web di-host.

## Struktur

```text
index.html        Beranda
pages/            Halaman materi, latihan, try out, profil, dan lainnya
assets/css/       Gaya tampilan
assets/js/        Logika aplikasi
assets/js/content Isi materi per jalur
firebase/         Aturan keamanan Firestore
tests/            Tes otomatis
tools/            Pembuat service worker dan maskot
sw.js             Service worker (dibuat otomatis)
```

## Mengembangkan

Setiap habis mengubah `index.html`, `pages/`, atau `assets/` (butuh Node.js):

```bash
node tools/build_sw.mjs   # perbarui sw.js
node --test               # jalankan tes
```

Commit `sw.js` bersama perubahannya. Kalau lupa, pengunjung tetap melihat versi lama.

## Kredit

- Huruf [Inter](assets/fonts/LICENSE-inter.txt)
- Ikon [Phosphor](assets/LICENSE-phosphor.txt)
