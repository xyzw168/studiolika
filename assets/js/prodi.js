// Kurikulum D4 Teknologi Rekayasa Otomasi Undip, semester 1 dan 2 (otomasi.undip.ac.id/kurikulum-v2).
const m = (sem, code, name, sks, prac = null) => ({sem, code, name, sks, prac});

export const PRODI = 'Teknologi Rekayasa Otomasi';
export const MATKUL = [
  m(1, 'UUW00005', 'Olahraga', 1),
  m(1, 'UUW00006', 'Internet of Things', 2),
  m(1, 'UUW00012', 'Bahasa Inggris 1', 1),
  m(1, 'VTE2624101', 'Matematika 1', 2),
  m(1, 'VTE2624102', 'Fisika', 2),
  m(1, 'VTE2624103', 'Algoritma dan Pemrograman', 2, 'VTE2624106'),
  m(1, 'VTE2624104', 'Elektronika Analog', 2, 'VTE2624107'),
  m(1, 'VTE2624105', 'Rangkaian Listrik', 2, 'VTE2624108'),
  m(2, 'UUW00013', 'Bahasa Inggris 2', 1),
  m(2, 'VTE2624201', 'Matematika 2', 2),
  m(2, 'VTE2624202', 'Mekanika dan Fluida', 2),
  m(2, 'VTE2624203', 'Elektronika Digital', 2, 'VTE2624207'),
  m(2, 'VTE2624204', 'Instrumentasi dan Pengukuran', 2, 'VTE2624208'),
  m(2, 'VTE2624205', 'Mesin-Mesin Listrik', 2),
  m(2, 'VTE2624206', 'CAD dan CAM', 2),
  m(2, 'VTE2624209', 'Teknologi Mekanik', 2),
];
