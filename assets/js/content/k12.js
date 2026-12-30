export default [
  {
    id: 'mtk12-turunan',
    path: '12',
    subject: 'Matematika',
    title: 'Turunan Fungsi',
    minutes: 15,
    sections: [
      {h: 'Apa itu turunan', html: '<p>Turunan mengukur <strong>laju perubahan sesaat</strong> suatu fungsi. Secara geometri, $f\'(a)$ adalah gradien garis singgung kurva $y=f(x)$ di $x=a$. Definisinya:</p><p>$f\'(x)=\\lim_{h \\to 0}\\dfrac{f(x+h)-f(x)}{h}$</p><p>Bayangkan dua titik pada kurva yang makin berdekatan: garis yang melalui keduanya mendekati garis singgung.</p>'},
      {h: 'Aturan dasar', html: '<ul><li>Konstanta: turunan $c$ adalah $0$.</li><li>Pangkat: turunan $ax^n$ adalah $anx^{n-1}$.</li><li>Jumlah dan selisih diturunkan suku demi suku.</li><li>Hasil kali: $(uv)\'=u\'v+uv\'$.</li><li>Hasil bagi: $\\left(\\dfrac{u}{v}\\right)\'=\\dfrac{u\'v-uv\'}{v^2}$, dengan $v \\neq 0$.</li></ul>'},
      {h: 'Aturan rantai', html: '<p>Untuk fungsi di dalam fungsi, turunkan bagian luar lalu kalikan dengan turunan bagian dalam: jika $y=u^n$ maka $y\'=n\\,u^{n-1}\\,u\'$.</p><p>Contoh: $y=(x^2+1)^3$ memberi $y\'=3(x^2+1)^2\\cdot 2x$.</p>'},
      {h: 'Kegunaan turunan', html: '<ul><li>Fungsi <strong>naik</strong> saat $f\'(x)$ positif dan <strong>turun</strong> saat $f\'(x)$ negatif.</li><li>Titik stasioner terjadi saat $f\'(x)=0$. Jika tanda $f\'$ berubah dari positif ke negatif, titik itu maksimum lokal; sebaliknya minimum lokal.</li><li>Garis singgung di $(a, f(a))$: $y-f(a)=f\'(a)(x-a)$.</li></ul>'},
    ],
    example: {q: 'Tentukan titik maksimum dan minimum lokal $f(x)=x^3-3x^2-9x+4$.', steps: [
      'Turunkan: $f\'(x)=3x^2-6x-9=3(x-3)(x+1)$.',
      'Titik stasioner saat $f\'(x)=0$, yaitu $x=-1$ atau $x=3$.',
      'Uji tanda: $f\'$ positif di kiri $-1$, negatif di antara $-1$ dan $3$, positif di kanan $3$.',
      '$f(-1)=9$ dan $f(3)=-23$. Jadi maksimum lokal di $(-1, 9)$ dan minimum lokal di $(3, -23)$.',
    ]},
    cards: [
      ['Arti geometri $f\'(a)$', 'Gradien garis singgung kurva di $x=a$'],
      ['Turunan $ax^n$', '$anx^{n-1}$'],
      ['Turunan $uv$', '$u\'v+uv\'$'],
      ['Turunan $\\dfrac{u}{v}$', '$\\dfrac{u\'v-uv\'}{v^2}$'],
      ['Turunan $u^n$ (aturan rantai)', '$n\\,u^{n-1}\\,u\'$'],
      ['Syarat titik stasioner', '$f\'(x)=0$'],
    ],
    quiz: [
      {q: 'Jika $f(x)=5x^3$, nilai $f\'(2)$ adalah ...', o: ['$30$', '$40$', '$60$', '$75$', '$120$'], k: 2, why: '$f\'(x)=15x^2$, sehingga $f\'(2)=15 \\cdot 4=60$.'},
      {q: 'Turunan dari $y=3x^4-2x^2+7x-5$ adalah ...', o: ['$12x^3-4x+7$', '$12x^3-4x+2$', '$12x^3-2x+7$', '$7x^3-4x+7$', '$12x^4-4x^2+7x$'], k: 0, why: 'Turunkan tiap suku: $12x^3-4x+7$. Turunan konstanta $-5$ adalah $0$.'},
      {q: 'Turunan dari $y=(2x-3)^5$ adalah ...', o: ['$5(2x-3)^4$', '$2(2x-3)^4$', '$10(2x-3)^5$', '$10(2x-3)^4$', '$5(2x)^4$'], k: 3, why: 'Aturan rantai: $5(2x-3)^4 \\cdot 2=10(2x-3)^4$.'},
      {q: 'Gradien garis singgung kurva $y=x^2-4x+1$ di titik dengan $x=5$ adalah ...', o: ['$4$', '$6$', '$10$', '$14$', '$16$'], k: 1, why: '$y\'=2x-4$. Di $x=5$ nilainya $6$.'},
      {q: 'Jika $y=(x^2+1)(x-2)$, nilai $y\'$ di $x=1$ adalah ...', o: ['$-4$', '$-2$', '$2$', '$4$', '$0$'], k: 4, why: '$y\'=2x(x-2)+(x^2+1)$. Di $x=1$: $-2+2=0$.'},
      {q: 'Tinggi bola setelah $t$ detik adalah $h(t)=40t-5t^2$ meter. Tinggi maksimum bola adalah ...', o: ['80 m', '40 m', '100 m', '120 m', '160 m'], k: 0, why: '$h\'(t)=40-10t=0$ memberi $t=4$. Maka $h(4)=160-80=80$ m.'},
    ],
  },
  {
    id: 'mtk12-peluang',
    path: '12',
    subject: 'Matematika',
    title: 'Peluang',
    minutes: 14,
    sections: [
      {h: 'Ruang sampel dan peluang', html: '<p><strong>Ruang sampel</strong> $S$ adalah himpunan semua hasil yang mungkin, sedangkan <strong>kejadian</strong> $A$ adalah bagian dari $S$. Jika setiap hasil sama mungkin, maka $P(A)=\\dfrac{n(A)}{n(S)}$.</p><p>Nilai peluang selalu dari $0$ (mustahil) sampai $1$ (pasti). Peluang komplemen: $P(A^c)=1-P(A)$.</p>'},
      {h: 'Cara mencacah', html: '<ul><li><strong>Aturan perkalian:</strong> jika tahap pertama punya $a$ cara dan tahap kedua $b$ cara, seluruhnya ada $a \\times b$ cara.</li><li><strong>Permutasi</strong> (urutan diperhatikan): $P(n,r)=\\dfrac{n!}{(n-r)!}$.</li><li><strong>Kombinasi</strong> (urutan tidak diperhatikan): $C(n,r)=\\dfrac{n!}{r!\\,(n-r)!}$.</li></ul><p>Memilih ketua dan wakil memakai permutasi; memilih dua anggota tim memakai kombinasi.</p>'},
      {h: 'Kejadian majemuk', html: '<ul><li>Gabungan: $P(A \\cup B)=P(A)+P(B)-P(A \\cap B)$.</li><li>Saling bebas: $P(A \\cap B)=P(A) \\cdot P(B)$.</li><li>Bersyarat: $P(B|A)=\\dfrac{P(A \\cap B)}{P(A)}$, sehingga $P(A \\cap B)=P(A) \\cdot P(B|A)$.</li></ul><p>Pengambilan tanpa pengembalian membuat peluang tahap kedua berubah.</p>'},
    ],
    example: {q: 'Dari 5 orang, termasuk Andi, dipilih ketua, sekretaris, dan bendahara secara acak. Berapa peluang Andi menjadi ketua?', steps: [
      'Jabatan berbeda, jadi urutan diperhatikan: $n(S)=P(5,3)=5 \\cdot 4 \\cdot 3=60$.',
      'Andi jadi ketua, dua jabatan lain diisi dari 4 orang: $n(A)=4 \\cdot 3=12$.',
      '$P(A)=\\dfrac{12}{60}=\\dfrac{1}{5}$.',
    ]},
    cards: [
      ['Peluang jika semua hasil sama mungkin', '$P(A)=\\dfrac{n(A)}{n(S)}$'],
      ['Peluang komplemen', '$1-P(A)$'],
      ['Kapan memakai permutasi?', 'Saat urutan diperhatikan'],
      ['Rumus kombinasi $C(n,r)$', '$\\dfrac{n!}{r!\\,(n-r)!}$'],
      ['Dua kejadian saling bebas', '$P(A \\cap B)=P(A) \\cdot P(B)$'],
      ['Peluang gabungan', '$P(A)+P(B)-P(A \\cap B)$'],
    ],
    quiz: [
      {q: 'Sebuah dadu dilempar sekali. Peluang muncul bilangan prima adalah ...', o: ['$\\frac{1}{6}$', '$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{5}{6}$'], k: 2, why: 'Bilangan primanya $2, 3, 5$, sehingga peluangnya $3/6=1/2$.'},
      {q: 'Tiga koin seimbang dilempar sekaligus. Peluang muncul tepat dua sisi angka adalah ...', o: ['$\\frac{1}{8}$', '$\\frac{3}{8}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{5}{8}$'], k: 1, why: 'Ada $8$ hasil. Tepat dua angka: AAG, AGA, GAA, yaitu $3$ hasil.'},
      {q: 'Banyak cara memilih 2 wakil dari 6 siswa (tanpa jabatan) adalah ...', o: ['$8$', '$12$', '$30$', '$15$', '$36$'], k: 3, why: '$C(6,2)=\\dfrac{6 \\cdot 5}{2}=15$.'},
      {q: 'Dua dadu dilempar bersamaan. Peluang jumlah mata dadu sama dengan $8$ adalah ...', o: ['$\\frac{5}{36}$', '$\\frac{1}{6}$', '$\\frac{1}{9}$', '$\\frac{7}{36}$', '$\\frac{2}{9}$'], k: 0, why: 'Pasangannya $(2,6), (3,5), (4,4), (5,3), (6,2)$: ada $5$ dari $36$.'},
      {q: 'Kotak berisi 5 bola merah dan 3 bola biru. Dua bola diambil satu per satu tanpa pengembalian. Peluang keduanya merah adalah ...', o: ['$\\frac{25}{64}$', '$\\frac{5}{8}$', '$\\frac{1}{4}$', '$\\frac{2}{7}$', '$\\frac{5}{14}$'], k: 4, why: '$\\dfrac{5}{8} \\cdot \\dfrac{4}{7}=\\dfrac{20}{56}=\\dfrac{5}{14}$.'},
      {q: 'Sebuah dadu dilempar dua kali. Peluang muncul angka $6$ paling sedikit sekali adalah ...', o: ['$\\frac{1}{3}$', '$\\frac{11}{36}$', '$\\frac{1}{36}$', '$\\frac{25}{36}$', '$\\frac{1}{6}$'], k: 1, why: 'Pakai komplemen: $1-\\left(\\dfrac{5}{6}\\right)^2=1-\\dfrac{25}{36}=\\dfrac{11}{36}$.'},
    ],
  },
  {
    id: 'fis12-listrik-dinamis',
    path: '12',
    subject: 'Fisika',
    title: 'Listrik Dinamis',
    minutes: 15,
    sections: [
      {h: 'Arus dan hambatan', html: '<p><strong>Arus listrik</strong> adalah banyaknya muatan yang mengalir tiap detik: $I=\\dfrac{Q}{t}$ (ampere). Arah arus konvensional dari potensial tinggi ke rendah, berlawanan dengan arah gerak elektron.</p><p>Hukum Ohm: $V=IR$. Hambatan kawat bergantung pada bahan, panjang, dan luas penampang: $R=\\rho\\dfrac{L}{A}$.</p>'},
      {h: 'Seri dan paralel', html: '<table><tr><th>Sifat</th><th>Seri</th><th>Paralel</th></tr><tr><td>Arus</td><td>sama</td><td>terbagi</td></tr><tr><td>Tegangan</td><td>terbagi</td><td>sama</td></tr><tr><td>Hambatan pengganti</td><td>$R_1+R_2+\\dots$</td><td>$\\dfrac{1}{R_p}=\\dfrac{1}{R_1}+\\dfrac{1}{R_2}+\\dots$</td></tr></table>'},
      {h: 'Hukum Kirchhoff dan GGL', html: '<ul><li>Hukum I: jumlah arus masuk suatu titik cabang sama dengan jumlah arus keluar.</li><li>Hukum II: jumlah aljabar perubahan tegangan dalam satu loop tertutup sama dengan nol.</li><li>Baterai dengan GGL $\\varepsilon$ dan hambatan dalam $r$: $I=\\dfrac{\\varepsilon}{R+r}$.</li></ul>'},
      {h: 'Daya dan energi', html: '<p>Daya listrik: $P=VI=I^2R=\\dfrac{V^2}{R}$. Energi: $W=Pt$. Tagihan rumah memakai satuan kWh, yaitu daya dalam kilowatt dikali waktu dalam jam.</p>'},
    ],
    example: {q: 'Baterai ber-GGL $12$ V dengan hambatan dalam $1\\ \\Omega$ dihubungkan ke resistor $5\\ \\Omega$. Hitung arus, tegangan jepit, dan daya pada resistor.', steps: [
      'Arus: $I=\\dfrac{12}{5+1}=2$ A.',
      'Tegangan jepit: $V=IR=2 \\cdot 5=10$ V.',
      'Daya resistor: $P=I^2R=4 \\cdot 5=20$ W.',
    ]},
    cards: [
      ['Definisi kuat arus', '$I=\\dfrac{Q}{t}$, muatan per satuan waktu'],
      ['Hukum Ohm', '$V=IR$'],
      ['Pada rangkaian seri, besaran apa yang sama?', 'Arus'],
      ['Pada rangkaian paralel, besaran apa yang sama?', 'Tegangan'],
      ['Hukum I Kirchhoff', 'Arus masuk sama dengan arus keluar pada titik cabang'],
      ['Tiga bentuk rumus daya', '$VI$, $I^2R$, $\\dfrac{V^2}{R}$'],
    ],
    quiz: [
      {q: 'Muatan $12$ C melewati penampang kawat dalam $4$ s. Kuat arusnya adalah ...', o: ['$0{,}33$ A', '$3$ A', '$8$ A', '$16$ A', '$48$ A'], k: 1, why: '$I=Q/t=12/4=3$ A.'},
      {q: 'Resistor $10\\ \\Omega$ diberi tegangan $5$ V. Arus yang mengalir adalah ...', o: ['$50$ A', '$15$ A', '$5$ A', '$2$ A', '$0{,}5$ A'], k: 4, why: '$I=V/R=5/10=0{,}5$ A.'},
      {q: 'Resistor $2\\ \\Omega$, $3\\ \\Omega$, dan $5\\ \\Omega$ disusun seri pada sumber $20$ V tanpa hambatan dalam. Arusnya adalah ...', o: ['$2$ A', '$4$ A', '$5$ A', '$10$ A', '$0{,}5$ A'], k: 0, why: '$R_s=10\\ \\Omega$, sehingga $I=20/10=2$ A.'},
      {q: 'Hambatan pengganti dari $6\\ \\Omega$ dan $12\\ \\Omega$ yang disusun paralel adalah ...', o: ['$18\\ \\Omega$', '$9\\ \\Omega$', '$4\\ \\Omega$', '$2\\ \\Omega$', '$0{,}25\\ \\Omega$'], k: 2, why: '$R_p=\\dfrac{6 \\cdot 12}{6+12}=4\\ \\Omega$.'},
      {q: 'Resistor $4\\ \\Omega$ dipasang seri dengan susunan paralel $6\\ \\Omega$ dan $3\\ \\Omega$, lalu dihubungkan ke sumber $18$ V tanpa hambatan dalam. Arus pada resistor $6\\ \\Omega$ adalah ...', o: ['$3$ A', '$2$ A', '$1{,}5$ A', '$1$ A', '$0{,}5$ A'], k: 3, why: 'Paralel $6$ dan $3$ bernilai $2\\ \\Omega$, total $6\\ \\Omega$, arus total $3$ A. Tegangan bagian paralel $3 \\cdot 2=6$ V, maka arus pada $6\\ \\Omega$ adalah $1$ A.'},
      {q: 'Lampu berlabel $220$ V, $100$ W dipasang pada tegangan $110$ V. Jika hambatannya dianggap tetap, daya lampu menjadi ...', o: ['$100$ W', '$25$ W', '$50$ W', '$200$ W', '$12{,}5$ W'], k: 1, why: '$P=V^2/R$. Tegangan menjadi setengah, maka daya menjadi seperempat: $25$ W.'},
    ],
  },
  {
    id: 'bio12-genetika-mendel',
    path: '12',
    subject: 'Biologi',
    title: 'Genetika Mendel',
    minutes: 14,
    sections: [
      {h: 'Istilah dasar', html: '<ul><li><strong>Gen</strong>: unit pewarisan sifat; <strong>alel</strong>: bentuk alternatif suatu gen.</li><li><strong>Genotipe</strong>: susunan alel; <strong>fenotipe</strong>: sifat yang tampak.</li><li><strong>Homozigot</strong>: dua alel sama (TT, tt); <strong>heterozigot</strong>: berbeda (Tt).</li><li>Alel <strong>dominan</strong> tetap tampak pada heterozigot; alel <strong>resesif</strong> tampak bila berpasangan sesamanya.</li></ul>'},
      {h: 'Dua hukum Mendel', html: '<p><strong>Hukum segregasi:</strong> sepasang alel berpisah saat pembentukan gamet, sehingga tiap gamet membawa satu alel.</p><p><strong>Hukum asortasi bebas:</strong> pasangan alel dari gen berbeda terbagi ke gamet secara bebas. Ini berlaku untuk gen pada kromosom berbeda atau yang letaknya sangat berjauhan; gen yang bertaut dapat menyimpang.</p>'},
      {h: 'Pola persilangan', html: '<table><tr><th>Persilangan</th><th>Rasio fenotipe</th></tr><tr><td>Tt &times; Tt (dominan penuh)</td><td>3 : 1</td></tr><tr><td>Tt &times; tt (uji silang)</td><td>1 : 1</td></tr><tr><td>Mm &times; Mm (intermediet)</td><td>1 : 2 : 1</td></tr><tr><td>AaBb &times; AaBb</td><td>9 : 3 : 3 : 1</td></tr></table><p>Jumlah jenis gamet adalah $2^n$, dengan $n$ banyaknya pasangan gen heterozigot.</p>'},
    ],
    example: {q: 'Pada persilangan AaBb &times; Aabb (dominan penuh, gen bebas), berapa peluang keturunan berfenotipe A dominan dan b resesif?', steps: [
      'Pisahkan tiap gen. Aa &times; Aa: peluang fenotipe A dominan $\\dfrac{3}{4}$.',
      'Bb &times; bb: peluang bb $\\dfrac{1}{2}$.',
      'Gen bebas, jadi kalikan: $\\dfrac{3}{4} \\cdot \\dfrac{1}{2}=\\dfrac{3}{8}$.',
    ]},
    cards: [
      ['Genotipe', 'Susunan alel suatu individu'],
      ['Fenotipe', 'Sifat yang tampak'],
      ['Hukum segregasi', 'Pasangan alel berpisah saat pembentukan gamet'],
      ['Uji silang', 'Persilangan dengan homozigot resesif untuk mengetahui genotipe'],
      ['Rasio F2 dihibrid dominan penuh', '9 : 3 : 3 : 1'],
      ['Jumlah jenis gamet', '$2^n$, n = jumlah pasangan heterozigot'],
    ],
    quiz: [
      {q: 'Gamet yang dapat dihasilkan individu bergenotipe Tt adalah ...', o: ['Tt saja', 'TT dan tt', 'T saja', 'T dan t', 't saja'], k: 3, why: 'Alel T dan t berpisah, sehingga tiap gamet membawa salah satunya.'},
      {q: 'Tanaman tinggi (T) dominan terhadap pendek (t). Pada persilangan Tt &times; Tt, persentase keturunan pendek yang diharapkan adalah ...', o: ['25%', '0%', '50%', '75%', '100%'], k: 0, why: 'Hasilnya TT : Tt : tt = 1 : 2 : 1, sehingga tt sebesar 25%.'},
      {q: 'Persilangan Bb &times; bb dengan dominan penuh menghasilkan rasio fenotipe dominan : resesif ...', o: ['3 : 1', '2 : 1', '1 : 1', '1 : 3', '1 : 0'], k: 2, why: 'Keturunannya Bb dan bb dalam jumlah seimbang.'},
      {q: 'Warna bunga bersifat intermediet: MM merah, Mm merah muda, mm putih. Dari persilangan Mm &times; Mm diperoleh 200 tanaman. Jumlah bunga merah muda yang diharapkan adalah ...', o: ['50', '100', '150', '200', '75'], k: 1, why: 'Peluang Mm adalah setengah, jadi 100 tanaman.'},
      {q: 'Banyak jenis gamet dari individu bergenotipe AaBbCCDd (semua gen bebas) adalah ...', o: ['3', '4', '6', '16', '8'], k: 4, why: 'Ada tiga pasangan heterozigot (Aa, Bb, Dd), sehingga $2^3=8$.'},
      {q: 'Persilangan AaBb &times; AaBb (dominan penuh, gen bebas) menghasilkan 320 keturunan. Jumlah yang diharapkan berfenotipe A dominan dan b resesif adalah ...', o: ['20', '40', '60', '120', '180'], k: 2, why: 'Peluangnya $\\dfrac{3}{4} \\cdot \\dfrac{1}{4}=\\dfrac{3}{16}$, sehingga $320 \\cdot \\dfrac{3}{16}=60$.'},
    ],
  },
  {
   "id": "mat12-integral",
   "path": "12",
   "subject": "Matematika",
   "title": "Integral",
   "minutes": 18,
   "sections": [
    {
     "h": "Integral tak tentu",
     "html": "<p>Integral adalah kebalikan turunan. Untuk $n\\neq-1$: $\\int ax^n\\,dx=\\frac{a}{n+1}x^{n+1}+C$. Konstanta $C$ wajib ditulis.</p>"
    },
    {
     "h": "Integral tentu",
     "html": "<p>$\\int_a^b f(x)\\,dx=F(b)-F(a)$ dengan $F$ antiturunan $f$. Konstanta $C$ saling menghapus.</p>"
    },
    {
     "h": "Luas daerah",
     "html": "<p>Jika $f(x)\\ge0$ pada $[a,b]$, luas di bawah kurva adalah $\\int_a^b f(x)\\,dx$. Luas antara dua kurva: integral dari kurva atas dikurangi kurva bawah.</p>"
    }
   ],
   "example": {
    "q": "Hitung $\\int_1^3 2x\\,dx$.",
    "steps": [
     "Antiturunan $2x$ adalah $x^2$.",
     "Masukkan batas: $3^2-1^2$.",
     "Hasilnya $8$."
    ]
   },
   "cards": [
    [
     "$\\int x^n dx$",
     "$\\frac{x^{n+1}}{n+1}+C$"
    ],
    [
     "$\\int k\\,dx$",
     "$kx+C$"
    ],
    [
     "$\\int \\cos x\\,dx$",
     "$\\sin x+C$"
    ],
    [
     "$\\int \\sin x\\,dx$",
     "$-\\cos x+C$"
    ],
    [
     "$\\int_a^b f$",
     "$F(b)-F(a)$"
    ],
    [
     "Luas dua kurva",
     "$\\int (atas-bawah)\\,dx$"
    ]
   ],
   "quiz": [
    {
     "q": "$\\int 3x^2\\,dx$",
     "o": [
      "$6x+C$",
      "$x^3+C$",
      "$3x^3+C$",
      "$x^2+C$",
      "$\\frac{3}{2}x^2+C$"
     ],
     "k": 1,
     "why": "Pangkat naik satu lalu dibagi 3."
    },
    {
     "q": "$\\int (4x+1)\\,dx$",
     "o": [
      "$4x^2+x+C$",
      "$4+C$",
      "$2x^2+C$",
      "$x^2+x+C$",
      "$2x^2+x+C$"
     ],
     "k": 4,
     "why": "Integralkan suku demi suku."
    },
    {
     "q": "$\\int_0^2 x\\,dx$",
     "o": [
      "$2$",
      "$1$",
      "$4$",
      "$0$",
      "$8$"
     ],
     "k": 0,
     "why": "$\\frac{1}{2}x^2$ dari 0 ke 2."
    },
    {
     "q": "$\\int \\sin x\\,dx$",
     "o": [
      "$\\cos x+C$",
      "$\\sin x+C$",
      "$-\\sin x+C$",
      "$\\tan x+C$",
      "$-\\cos x+C$"
     ],
     "k": 4,
     "why": "Turunan $-\\cos x$ adalah $\\sin x$."
    },
    {
     "q": "Luas di bawah $y=3$ dari $x=1$ sampai $x=5$",
     "o": [
      "$15$",
      "$8$",
      "$3$",
      "$18$",
      "$12$"
     ],
     "k": 4,
     "why": "Persegi panjang $3\\times4$."
    },
    {
     "q": "Jika $F'(x)=2x$ dan $F(0)=5$, maka $F(x)$",
     "o": [
      "$x^2$",
      "$2x+5$",
      "$x^2-5$",
      "$x^2+5$",
      "$5x^2$"
     ],
     "k": 3,
     "why": "$F=x^2+C$ dengan $C=5$."
    }
   ]
  },
  {
   "id": "kim12-redoks",
   "path": "12",
   "subject": "Kimia",
   "title": "Redoks dan Sel Volta",
   "minutes": 18,
   "sections": [
    {
     "h": "Oksidasi dan reduksi",
     "html": "<p><strong>Oksidasi:</strong> melepas elektron, biloks naik. <strong>Reduksi:</strong> menerima elektron, biloks turun. Oksidator mengalami reduksi, reduktor mengalami oksidasi.</p>"
    },
    {
     "h": "Sel volta",
     "html": "<p>Sel volta mengubah energi kimia menjadi listrik secara spontan. Di <strong>anode</strong> (negatif) terjadi oksidasi, di <strong>katode</strong> (positif) terjadi reduksi. Elektron mengalir dari anode ke katode.</p>"
    },
    {
     "h": "Potensial sel",
     "html": "<p>$E^\\circ_{sel}=E^\\circ_{katode}-E^\\circ_{anode}$. Reaksi spontan bila $E^\\circ_{sel}>0$.</p>"
    }
   ],
   "example": {
    "q": "Diketahui $E^\\circ$ Zn = $-0{,}76$ V dan Cu = $+0{,}34$ V. Berapa $E^\\circ_{sel}$?",
    "steps": [
     "$E^\\circ$ lebih besar menjadi katode: Cu.",
     "Zn menjadi anode.",
     "$0{,}34-(-0{,}76)=1{,}10$ V."
    ]
   },
   "cards": [
    [
     "Oksidasi",
     "Lepas elektron, biloks naik."
    ],
    [
     "Reduksi",
     "Terima elektron, biloks turun."
    ],
    [
     "Anode sel volta",
     "Negatif, tempat oksidasi."
    ],
    [
     "Katode sel volta",
     "Positif, tempat reduksi."
    ],
    [
     "$E^\\circ_{sel}$",
     "$E^\\circ_{katode}-E^\\circ_{anode}$"
    ],
    [
     "Spontan",
     "$E^\\circ_{sel}>0$"
    ]
   ],
   "quiz": [
    {
     "q": "Biloks S dalam $H_2SO_4$",
     "o": [
      "$+6$",
      "$+4$",
      "$+2$",
      "$-2$",
      "$+8$"
     ],
     "k": 0,
     "why": "$2(+1)+x+4(-2)=0$."
    },
    {
     "q": "Dalam reaksi $Zn + Cu^{2+}\\to Zn^{2+}+Cu$, reduktornya",
     "o": [
      "$Cu^{2+}$",
      "$Zn$",
      "$Zn^{2+}$",
      "$Cu$",
      "air"
     ],
     "k": 1,
     "why": "Zn melepas elektron."
    },
    {
     "q": "Pada sel volta, reduksi terjadi di",
     "o": [
      "katode",
      "anode",
      "jembatan garam",
      "kabel",
      "voltmeter"
     ],
     "k": 0,
     "why": "Katode = reduksi."
    },
    {
     "q": "Elektron pada sel volta mengalir dari",
     "o": [
      "katode ke anode",
      "larutan ke udara",
      "katode ke jembatan garam",
      "jembatan garam ke anode",
      "anode ke katode"
     ],
     "k": 4,
     "why": "Anode melepas elektron."
    },
    {
     "q": "Reaksi sel spontan jika $E^\\circ_{sel}$",
     "o": [
      "negatif",
      "positif",
      "nol",
      "kurang dari $-1$",
      "tak terdefinisi"
     ],
     "k": 1,
     "why": "Nilai positif berarti spontan."
    },
    {
     "q": "Biloks Mn dalam $KMnO_4$",
     "o": [
      "$+5$",
      "$+2$",
      "$+7$",
      "$+4$",
      "$+6$"
     ],
     "k": 2,
     "why": "$(+1)+x+4(-2)=0$."
    }
   ]
  },
  {
   "id": "bin12-editorial",
   "path": "12",
   "subject": "Bahasa Indonesia",
   "title": "Teks Editorial",
   "minutes": 12,
   "sections": [
    {
     "h": "Apa itu editorial?",
     "html": "<p>Editorial atau tajuk rencana berisi <strong>sikap redaksi</strong> media terhadap isu yang sedang hangat, lengkap dengan alasan dan saran.</p>"
    },
    {
     "h": "Struktur",
     "html": "<ul><li><strong>Tesis:</strong> isu dan sikap.</li><li><strong>Argumentasi:</strong> alasan dan bukti.</li><li><strong>Penegasan ulang:</strong> simpulan, saran, atau rekomendasi.</li></ul>"
    },
    {
     "h": "Fakta vs opini",
     "html": "<p>Fakta dapat diperiksa (angka, tanggal, peristiwa). Opini berisi penilaian, sering memakai <em>sebaiknya</em>, <em>seharusnya</em>, <em>menurut kami</em>, <em>tampaknya</em>.</p>"
    }
   ],
   "example": {
    "q": "\"Harga beras naik 10 persen. Pemerintah seharusnya segera bertindak.\" Mana opininya?",
    "steps": [
     "Kalimat pertama bisa diperiksa dengan data.",
     "Kalimat kedua memakai \"seharusnya\".",
     "Opininya kalimat kedua."
    ]
   },
   "cards": [
    [
     "Editorial",
     "Sikap redaksi terhadap isu aktual."
    ],
    [
     "Tesis",
     "Pengenalan isu dan posisi."
    ],
    [
     "Argumentasi",
     "Alasan beserta bukti."
    ],
    [
     "Penegasan ulang",
     "Simpulan dan saran."
    ],
    [
     "Fakta",
     "Dapat dibuktikan."
    ],
    [
     "Penanda opini",
     "seharusnya, sebaiknya, menurut kami."
    ]
   ],
   "quiz": [
    {
     "q": "Editorial mewakili pandangan",
     "o": [
      "narasumber",
      "pembaca",
      "pemasang iklan",
      "redaksi media",
      "satu tokoh cerita"
     ],
     "k": 3,
     "why": "Tajuk rencana adalah suara redaksi."
    },
    {
     "q": "Kalimat opini adalah",
     "o": [
      "Jalan itu panjangnya 3 km.",
      "Jalan itu sebaiknya segera diperbaiki.",
      "Jalan itu dibangun 2015.",
      "Ada 12 lubang di jalan itu.",
      "Jalan itu ditutup hari Senin."
     ],
     "k": 1,
     "why": "\"Sebaiknya\" menandai saran."
    },
    {
     "q": "Data pendukung sikap redaksi berada di",
     "o": [
      "judul",
      "tesis",
      "penegasan ulang",
      "salam pembuka",
      "argumentasi"
     ],
     "k": 4,
     "why": "Alasan dan bukti ada di argumentasi."
    },
    {
     "q": "Urutan struktur editorial",
     "o": [
      "tesis, argumentasi, penegasan ulang",
      "orientasi, komplikasi, resolusi",
      "argumentasi, tesis, koda",
      "abstrak, metode, hasil",
      "penegasan, orientasi, tesis"
     ],
     "k": 0,
     "why": "Tiga bagian berurutan."
    },
    {
     "q": "Topik editorial biasanya",
     "o": [
      "dongeng lama",
      "resep makanan",
      "cerita pribadi",
      "petunjuk alat",
      "isu aktual"
     ],
     "k": 4,
     "why": "Editorial menanggapi isu hangat."
    },
    {
     "q": "Bagian penutup editorial berisi",
     "o": [
      "pengenalan tokoh",
      "daftar pustaka",
      "simpulan dan rekomendasi",
      "konflik cerita",
      "daftar bahan"
     ],
     "k": 2,
     "why": "Penegasan ulang menutup dengan saran."
    }
   ]
  },
  {
   "id": "big12-conditional",
   "path": "12",
   "subject": "Bahasa Inggris",
   "title": "Conditional Sentences",
   "minutes": 14,
   "sections": [
    {
     "h": "Tipe 1",
     "html": "<p>Kemungkinan nyata di masa depan. <em>If + simple present, will + V1.</em> Contoh: If it rains, I will stay home.</p>"
    },
    {
     "h": "Tipe 2",
     "html": "<p>Pengandaian yang tidak nyata saat ini. <em>If + V2, would + V1.</em> Untuk to be, lazim memakai <em>were</em>: If I were you, I would apply.</p>"
    },
    {
     "h": "Tipe 3",
     "html": "<p>Penyesalan atas masa lalu. <em>If + had + V3, would have + V3.</em> Contoh: If she had studied, she would have passed.</p>"
    }
   ],
   "example": {
    "q": "If I ___ (have) more time, I would learn Japanese.",
    "steps": [
     "Induk kalimat memakai would + V1.",
     "Itu tipe 2.",
     "Klausa if memakai V2: had."
    ]
   },
   "cards": [
    [
     "Tipe 1",
     "If + V1/s, will + V1"
    ],
    [
     "Tipe 2",
     "If + V2, would + V1"
    ],
    [
     "Tipe 3",
     "If + had V3, would have V3"
    ],
    [
     "Zero conditional",
     "Fakta umum: If + present, present."
    ],
    [
     "If I were",
     "Bentuk baku pengandaian diri."
    ],
    [
     "unless",
     "Sama dengan if ... not."
    ]
   ],
   "quiz": [
    {
     "q": "If he ___ hard, he will pass.",
     "o": [
      "studied",
      "had studied",
      "will study",
      "study",
      "studies"
     ],
     "k": 4,
     "why": "Tipe 1, subjek he."
    },
    {
     "q": "If I ___ rich, I would travel the world.",
     "o": [
      "am",
      "were",
      "will be",
      "had been",
      "be"
     ],
     "k": 1,
     "why": "Tipe 2."
    },
    {
     "q": "If they had left earlier, they ___ the bus.",
     "o": [
      "would have caught",
      "will catch",
      "would catch",
      "caught",
      "had caught"
     ],
     "k": 0,
     "why": "Tipe 3."
    },
    {
     "q": "If you heat ice, it ___.",
     "o": [
      "would melt",
      "melted",
      "would have melted",
      "melting",
      "melts"
     ],
     "k": 4,
     "why": "Fakta umum."
    },
    {
     "q": "\"If she had called, I would have come.\" Artinya",
     "o": [
      "Dia menelepon.",
      "Dia akan menelepon.",
      "Saya sudah datang.",
      "Saya akan datang besok.",
      "Dia tidak menelepon."
     ],
     "k": 4,
     "why": "Tipe 3 berlawanan dengan kenyataan."
    },
    {
     "q": "You will be late unless you ___ now.",
     "o": [
      "left",
      "leave",
      "will leave",
      "had left",
      "do not leave"
     ],
     "k": 1,
     "why": "Unless sudah bermakna \"jika tidak\"."
    }
   ]
  }
];
