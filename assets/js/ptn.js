// Pilihan program studi untuk try out. Daftar PTN dan nama prodi hanya sebagian;
// cek daftar resmi di snpmb.id untuk prodi yang benar-benar dibuka.
export const PTN = [
  'Universitas Syiah Kuala', 'Universitas Sumatera Utara', 'Universitas Andalas', 'Universitas Riau', 'Universitas Jambi',
  'Universitas Sriwijaya', 'Universitas Bengkulu', 'Universitas Lampung', 'Universitas Sultan Ageng Tirtayasa', 'Universitas Indonesia',
  'Universitas Negeri Jakarta', 'UPN Veteran Jakarta', 'Institut Teknologi Bandung', 'Universitas Padjadjaran', 'Universitas Pendidikan Indonesia',
  'IPB University', 'Universitas Siliwangi', 'Universitas Jenderal Soedirman', 'Universitas Diponegoro', 'Universitas Negeri Semarang',
  'Universitas Sebelas Maret', 'Universitas Tidar', 'Universitas Gadjah Mada', 'Universitas Negeri Yogyakarta', 'UPN Veteran Yogyakarta',
  'Universitas Airlangga', 'Institut Teknologi Sepuluh Nopember', 'Universitas Brawijaya', 'Universitas Negeri Malang', 'Universitas Negeri Surabaya',
  'Universitas Jember', 'UPN Veteran Jawa Timur', 'Universitas Udayana', 'Universitas Mataram', 'Universitas Nusa Cendana',
  'Universitas Tanjungpura', 'Universitas Lambung Mangkurat', 'Universitas Mulawarman', 'Universitas Hasanuddin', 'Universitas Sam Ratulangi',
  'Universitas Tadulako', 'Universitas Pattimura', 'Universitas Cenderawasih',
  'Politeknik Negeri Jakarta', 'Politeknik Negeri Bandung', 'Politeknik Negeri Semarang', 'Politeknik Negeri Malang',
  'Politeknik Elektronika Negeri Surabaya', 'Politeknik Negeri Medan', 'Politeknik Negeri Ujung Pandang',
].sort();

export const JENJANG = {s1: 'Sarjana (S1)', d4: 'Sarjana Terapan (D4)', d3: 'Diploma Tiga (D3)'};

export const PRODI_LIST = [
  'Akuntansi', 'Administrasi Bisnis', 'Administrasi Publik', 'Agribisnis', 'Agroteknologi', 'Arsitektur', 'Biologi',
  'Farmasi', 'Fisika', 'Gizi', 'Hubungan Internasional', 'Ilmu Hukum', 'Ilmu Komunikasi', 'Ilmu Pemerintahan', 'Informatika',
  'Kedokteran', 'Kedokteran Gigi', 'Kedokteran Hewan', 'Keperawatan', 'Kesehatan Masyarakat', 'Kimia', 'Manajemen', 'Matematika',
  'Pendidikan Guru Sekolah Dasar', 'Perpustakaan', 'Psikologi', 'Sastra Indonesia', 'Sastra Inggris', 'Sejarah', 'Sistem Informasi',
  'Statistika', 'Teknik Elektro', 'Teknik Industri', 'Teknik Kimia', 'Teknik Lingkungan', 'Teknik Mesin', 'Teknik Sipil',
  'Teknologi Pangan', 'Teknologi Rekayasa Otomasi', 'Teknologi Rekayasa Kimia Industri', 'Teknologi Rekayasa Konstruksi Perkapalan',
];

// Aturan kombinasi SNBT 2026 (snpmb.id). list: [{ptn, jenjang, prodi}]; mengembalikan pesan salah atau ''.
export function checkChoices(list) {
  if (!list.length) return 'Isi minimal satu pilihan.';
  if (list.length > 4) return 'Maksimal empat pilihan.';
  if (list.some(c => !c.ptn || !JENJANG[c.jenjang] || !c.prodi.trim())) return 'Lengkapi PTN, jenjang, dan program studi di tiap pilihan yang diisi.';
  if (new Set(list.map(c => `${c.ptn}|${c.jenjang}|${c.prodi.trim().toLowerCase()}`)).size < list.length) return 'Ada pilihan yang kembar.';
  const count = j => list.filter(c => c.jenjang === j).length;
  if (count('s1') > 2) return 'Program sarjana (S1) paling banyak dua.';
  if (list.length === 4 && !count('s1')) return 'Empat pilihan harus memuat satu atau dua program sarjana (S1).';
  if (list.length === 4 && !count('d3')) return 'Empat pilihan harus memuat minimal satu D3.';
  if (list.length === 3 && !count('s1') && !count('d3')) return 'Tiga pilihan vokasi harus memuat minimal satu D3.';
  return '';
}
