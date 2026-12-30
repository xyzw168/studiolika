# Studiolika

Web belajar statis (HTML, CSS, JavaScript) dengan akun Firebase.

## Penting kalau mengubah berkas

Service worker menyimpan semua berkas di perangkat supaya pindah menu cepat.
Setiap habis mengubah apa pun di `index.html`, `pages/`, atau `assets/`, jalankan:

    node tools/build_sw.mjs
    node --test

Lalu commit `sw.js` bersama perubahannya. Kalau lupa, pengunjung tetap melihat versi lama.
