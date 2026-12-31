// TKA SMA/MA: 3 mapel wajib dan 2 pilihan. Jumlah soal dan waktu menurut jadwal TKA 2026.
import {LESSONS} from './lessons.js';
import {oldBank as utbk} from './utbk-data.js';
import {lesson} from './make-lesson.js';

const from = (...ids) => ids.flatMap(id => LESSONS.find(l => l.id === id).quiz.map(q => ({...q, from: id})));
const extra = (name, list) => lesson(0, name, name, name, 1, [], ['', []], [], list).quiz;

const fisika = extra('fisika', [
  ['Mobil dari diam dipercepat 2 m/s² selama 5 s. Jarak tempuhnya', '25 m', ['10 m', '50 m', '20 m', '12,5 m'], '$s=\\frac12at^2$.'],
  ['Satuan SI gaya', 'newton', ['joule', 'watt', 'pascal', 'coulomb'], '$F=ma$.'],
  ['Frekuensi gelombang 5 Hz, panjang gelombang 2 m. Cepat rambatnya', '10 m/s', ['2,5 m/s', '7 m/s', '0,4 m/s', '20 m/s'], '$v=\\lambda f$.'],
  ['Cermin yang selalu membentuk bayangan maya diperkecil', 'cembung', ['cekung', 'datar', 'lensa cembung', 'prisma'], 'Cermin cembung.'],
  ['Kalor untuk menaikkan 2 kg air sebesar 10 °C ($c=4200$)', '84.000 J', ['42.000 J', '8.400 J', '420.000 J', '2.100 J'], '$Q=mc\\Delta T$.'],
  ['Momentum benda 3 kg berkelajuan 4 m/s', '12 kg m/s', ['7 kg m/s', '24 kg m/s', '48 kg m/s', '0,75 kg m/s'], '$p=mv$.'],
  ['Muatan sejenis akan', 'tolak-menolak', ['tarik-menarik', 'saling netral', 'diam selalu', 'menyatu'], 'Hukum Coulomb.'],
]);
const kimia = extra('kimia', [
  ['pH larutan HCl 0,01 M', '2', ['1', '12', '0,01', '7'], '$[H^+]=10^{-2}$.'],
  ['Ikatan pada NaCl', 'ion', ['kovalen nonpolar', 'logam', 'hidrogen', 'kovalen koordinasi'], 'Logam dengan nonlogam.'],
  ['Unsur golongan 18 disebut', 'gas mulia', ['halogen', 'alkali', 'alkali tanah', 'transisi'], 'Stabil.'],
  ['Katalis mempercepat reaksi dengan', 'menurunkan energi aktivasi', ['menaikkan entalpi', 'menambah hasil akhir', 'menaikkan energi aktivasi', 'menghabiskan diri'], 'Jalur reaksi lain.'],
  ['Rumus umum alkana', '$C_nH_{2n+2}$', ['$C_nH_{2n}$', '$C_nH_{2n-2}$', '$C_nH_n$', '$C_nH_{2n+1}OH$'], 'Hidrokarbon jenuh.'],
  ['Reaksi yang melepas kalor disebut', 'eksoterm', ['endoterm', 'isoterm', 'adiabatik saja', 'netral'], '$\\Delta H$ negatif.'],
  ['Larutan 0,5 mol zat dalam 2 L. Molaritasnya', '0,25 M', ['1 M', '4 M', '0,5 M', '2,5 M'], '$M=n/V$.'],
]);
const biologi = extra('biologi', [
  ['Organel tempat fotosintesis', 'kloroplas', ['mitokondria', 'ribosom', 'lisosom', 'nukleolus'], 'Mengandung klorofil.'],
  ['Sel darah yang membawa oksigen', 'eritrosit', ['leukosit', 'trombosit', 'plasma', 'limfosit'], 'Mengandung hemoglobin.'],
  ['Enzim pemecah amilum di mulut', 'amilase', ['pepsin', 'lipase', 'tripsin', 'renin'], 'Ada di air liur.'],
  ['Pertukaran gas di paru-paru terjadi di', 'alveolus', ['bronkus', 'trakea', 'laring', 'diafragma'], 'Dinding tipis.'],
  ['Peran dekomposer', 'menguraikan sisa makhluk hidup', ['menghasilkan makanan dari cahaya', 'memangsa herbivor', 'menyerbuki bunga', 'menambat panas'], 'Mengembalikan hara.'],
  ['Unit penyaring pada ginjal', 'nefron', ['neuron', 'vili', 'alveolus', 'sarkomer'], 'Filtrasi darah.'],
  ['Pembelahan yang menghasilkan sel kelamin', 'meiosis', ['mitosis', 'amitosis', 'tunas', 'fragmentasi'], 'Kromosom jadi setengah.'],
]);

const sub = (id, name, group, count, mins, pool) => ({id, name, group, count, seconds: mins * 60, pool});

export const TKA = [
  sub('bindo', 'Bahasa Indonesia', 'Wajib', 30, 75, () => utbk('lip')),
  sub('mtk', 'Matematika', 'Wajib', 25, 75, () => [...utbk('pm').slice(0, 13), ...utbk('pk').slice(0, 12)]),
  sub('bing', 'Bahasa Inggris', 'Wajib', 30, 75, () => [...utbk('lbe'), ...from('big10-tenses', 'big12-conditional')]),
  sub('mtl', 'Matematika Tingkat Lanjut', 'Pilihan', 25, 60, () => from('mat11-komposisi', 'mat11-matriks', 'mtk12-turunan', 'mat12-integral', 'mat10-trigono')),
  sub('fis', 'Fisika', 'Pilihan', 25, 60, () => [...from('fis10-besaran', 'fis11-newton', 'fis12-listrik-dinamis'), ...fisika]),
  sub('kim', 'Kimia', 'Pilihan', 25, 60, () => [...from('kim10-atom', 'kim11-stoikiometri', 'kim12-redoks'), ...kimia]),
  sub('bio', 'Biologi', 'Pilihan', 25, 60, () => [...from('bio10-hayati', 'bio11-sel', 'bio12-genetika-mendel'), ...biologi]),
];

export const tkaBank = id => { const s = TKA.find(x => x.id === id); return s.pool().slice(0, s.count); };
