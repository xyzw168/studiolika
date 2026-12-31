// Kartu hasil try out. Sengaja memakai identitas Studiolika dan diberi tanda bukan sertifikat resmi.
import {url} from './paths.js';
import {JENJANG} from './ptn.js';

const safe = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const long = iso => new Date(iso).toLocaleDateString('id-ID', {day: 'numeric', month: 'long', year: 'numeric'});

export function card(r) {
  const line = (name, value, sub) => `<div${sub ? ' class="sub"' : ''}><span>${name}</span><b>${value ?? ''}</b></div>`;
  const s = r.scores;
  return `<article class="kartu">
    <header><strong>Studiolika</strong><h2>Kartu Hasil Try Out</h2><p>Latihan UTBK SNBT, ${safe(r.tryout)}</p></header>
    <div class="kartu-id">
      <dl><dt>Nama</dt><dd>${safe(r.name)}</dd><dt>Asal sekolah</dt><dd>${safe(r.school) || '-'}</dd><dt>Nomor peserta</dt><dd>${safe(r.number)}</dd><dt>Mode</dt><dd>${r.mode === 'asli' ? 'Ujian Asli' : 'Latihan Cepat'}</dd></dl>
      <img src="${url('assets/img/maskot.webp')}" width="600" height="600" alt="">
    </div>
    <p>Telah mengikuti ${safe(r.tryout)} pada ${long(r.at)} dengan hasil sebagai berikut:</p>
    <div class="kartu-score">
      <div class="kartu-avg"><small>Rata-rata</small><strong>${r.average}</strong><small>${r.right} dari ${r.total} benar</small></div>
      <div><h3>Tes Potensi Skolastik</h3>
        ${line('Penalaran Umum', s.pu)}${line('Pengetahuan dan Pemahaman Umum', s.ppu)}${line('Pemahaman Bacaan dan Menulis', s.pbm)}${line('Pengetahuan Kuantitatif', s.pk)}
        <h3>Tes Literasi</h3>
        ${line('Literasi Ilmu Pengetahuan', s.lip)}${line('Saintek', s.saintek, true)}${line('Soshum', s.soshum, true)}
        ${line('Literasi Bahasa Inggris', s.lbe)}${line('Penalaran Matematika', s.pm)}
      </div>
    </div>
    ${r.choices.length ? `<h3>Pilihan program studi</h3><ol>${r.choices.map(c => `<li><strong>${safe(c.prodi)}</strong>, ${safe(JENJANG[c.jenjang])}, ${safe(c.ptn)}</li>`).join('')}</ol>` : ''}
    <footer>Perkiraan skor 200 sampai 1000 dari jumlah benar, bukan IRT. Bukan sertifikat resmi SNPMB dan tidak bisa dipakai untuk pendaftaran.</footer>
  </article>`;
}
