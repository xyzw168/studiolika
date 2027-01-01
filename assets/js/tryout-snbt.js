// Try out UTBK: pilih jurusan, pilih try out, kerjakan, lalu kartu hasil.
import {runExam, minutes} from './exam.js';
import {SUBTESTS, TRYOUTS, bank, score} from './utbk-data.js';
import {PTN, JENJANG, PRODI_LIST, checkChoices} from './ptn.js';
import {card} from './hasil.js';
import {account, today} from './progress.js';
import {url} from './paths.js';
import {get, set} from './prefs.js';

const choices = () => get('sl_prodi', []);
const history = () => get('sl_hasil', []);
const safe = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const options = (list, now, blank) => `<option value="">${blank}</option>${list.map(([v, t]) => `<option value="${v}"${v === now ? ' selected' : ''}>${t}</option>`).join('')}`;

function pickProdi(box, done) {
  const saved = choices();
  box.innerHTML = `
    <form class="panel prodi" novalidate>
      <h2>Pilih program studi</h2>
      <div class="note warn"><strong>Perhatikan</strong><ul><li>Urutan pilihan menunjukkan prioritas.</li><li>Maksimal 4 pilihan. S1 paling banyak dua.</li><li>Kalau isi 4 pilihan, wajib ada D3.</li></ul></div>
      ${[0, 1, 2, 3].map(i => `<fieldset><legend>Pilihan ${i + 1}${i ? ' (boleh kosong)' : ''}</legend>
        <label>PTN<select name="ptn${i}">${options(PTN.map(p => [p, p]), saved[i]?.ptn, 'Pilih PTN')}</select></label>
        <label>Jenjang<select name="jenjang${i}">${options(Object.entries(JENJANG), saved[i]?.jenjang, 'Pilih jenjang')}</select></label>
        <label>Program studi<input name="prodi${i}" list="prodi-list" maxlength="80" autocomplete="off" placeholder="Pilih atau ketik" value="${safe(saved[i]?.prodi)}"></label>
      </fieldset>`).join('')}
      <datalist id="prodi-list">${PRODI_LIST.map(p => `<option value="${p}">`).join('')}</datalist>
      <p class="hint">Daftar ini hanya sebagian. Cek snpmb.id untuk prodi yang benar-benar dibuka.</p>
      <p class="error" role="alert"></p>
      <button type="submit" class="pill solid">Lanjut pilih try out</button>
    </form>`;
  box.querySelector('form').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target.elements;
    const list = [0, 1, 2, 3].map(i => ({ptn: f[`ptn${i}`].value, jenjang: f[`jenjang${i}`].value, prodi: f[`prodi${i}`].value.trim()}))
      .filter(c => c.ptn || c.jenjang || c.prodi);
    const error = checkChoices(list);
    if (error) { box.querySelector('.error').textContent = error; return; }
    set('sl_prodi', list);
    done();
  });
}

const SAVE = 'sl_utbk_p02';
const META = '3 jam 15 menit, 160 soal';
const banner = (label, name, no, tone = '') => `<div class="to-banner ${tone}"><small>${label}</small><strong>${name}</strong>${no ? `<b>${no}</b>` : ''}<img src="${url('assets/img/maskot.webp')}" width="600" height="600" alt=""></div>`;

// Status dibaca dari data di perangkat ini saja.
function status() {
  if (get(SAVE, null)) return ['Sedang dikerjakan', 'live'];
  return history().length ? ['Sudah dikerjakan', ''] : ['Tersedia', ''];
}

function menu(box, start) {
  const past = history();
  const [state, tone] = status();
  box.innerHTML = `
    ${get(SAVE, null) || past.length ? '' : `<div class="panel to-progress"><div class="dial" style="--p:0"><div><strong>0%</strong></div></div>
      <div><span class="to-status">Belum dimulai</span><h2>${TRYOUTS[0].name}</h2><p>Subtes 1 dari ${SUBTESTS.length}, ${SUBTESTS[0].name}</p></div>
      <button type="button" class="pill solid" id="begin">Mulai</button></div>`}
    <h2 class="to-title">Pilih paket</h2>
    <div class="to-shelf">
      <article class="to-card">${banner('SNBT 2027', 'Try out UTBK', '#1')}
        <div class="to-info"><span class="to-status ${tone}">${state}</span><h3>${TRYOUTS[0].name}</h3><p>${META}</p><p>Bisa dikerjakan kapan saja.</p>
          <button type="button" class="pill solid" id="open">Lihat detail</button></div></article>
      <article class="to-card">${banner('SNBT 2027', 'Try out UTBK', '#2')}
        <div class="to-info"><span class="to-status">Akan datang</span><h3>Try Out #2</h3><p>${META}</p><p>Soalnya belum jadi.</p>
          <button type="button" class="pill ghost" disabled>Belum tersedia</button></div></article>
    </div>
    ${past.length ? `<div class="panel past"><h2>Sudah dikerjakan</h2>${past.map((r, i) => `<button type="button" class="row-item" data-past="${i}"><span class="name"><strong>${safe(r.tryout)}</strong><small>${r.date}</small><span class="bar" role="img" aria-label="Skor ${Number(r.average) || 0} dari 1000"><b style="width:${(Number(r.average) || 0) / 10}%"></b></span></span><b>${r.average}</b></button>`).join('')}</div>` : ''}
    <h2 class="to-title">Try out TKA</h2>
    <div class="to-shelf">
      <article class="to-card">${banner('SMA dan SMK', 'Try out TKA', '', 'tka')}
        <div class="to-info"><h3>Tes Kemampuan Akademik</h3><p>Pilih mapel wajib dan pilihanmu.</p>
          <a class="pill solid" href="tka.html">Buka TKA</a></div></article>
    </div>
    <div class="panel"><div class="split"><h2>Jurusan pilihanmu</h2><button type="button" class="pill ghost" id="edit">Ubah</button></div>
      <ol class="chosen">${choices().map(c => `<li><strong>${safe(c.prodi)}</strong><small>${safe(JENJANG[c.jenjang])}, ${safe(c.ptn)}</small></li>`).join('')}</ol></div>`;
  box.querySelector('#begin')?.addEventListener('click', () => start.full(SUBTESTS.map(s => s.id)));
  box.querySelector('#open').addEventListener('click', () => detail(box, start));
  box.querySelector('#edit').addEventListener('click', () => pickProdi(box, () => menu(box, start)));
  box.querySelectorAll('[data-past]').forEach(b => b.addEventListener('click', () => sheet(box, past[b.dataset.past], () => menu(box, start))));
}

function detail(box, start) {
  const best = get('sl_sub', {});
  box.innerHTML = `
    <div class="to-detail">
      <button type="button" class="back" id="list">Daftar try out</button>
      ${banner('SNBT 2027', 'Try out UTBK', '#1')}
      <div class="panel"><h2>${TRYOUTS[0].name}</h2><p>7 subtes, ${META}. Soal mengikuti pola UTBK, bukan soal resmi.</p>
        <button type="button" class="pill solid" id="full">Mulai try out lengkap</button></div>
      <div class="panel to-subs"><h3>Atau kerjakan per subtes</h3>
        ${SUBTESTS.map(s => `<button type="button" data-sub="${s.id}"><span><strong>${s.name}</strong><small>${s.count} soal, ${minutes(s.seconds)}${best[s.id] ? `. Skor terbaik ${Number(best[s.id])}` : ''}</small></span><b>${best[s.id] ? 'Ulangi' : 'Mulai'}</b></button>`).join('')}</div>
    </div>`;
  box.querySelector('#list').addEventListener('click', () => menu(box, start));
  box.querySelector('#full').addEventListener('click', () => start.full(SUBTESTS.map(s => s.id)));
  box.querySelectorAll('[data-sub]').forEach(b => b.addEventListener('click', () => start.single(b.dataset.sub)));
  scrollTo(0, 0);
}

function sheet(box, r, back) {
  box.innerHTML = `${card(r)}<div class="row no-print"><button type="button" class="pill solid" id="print">Cetak atau simpan PDF</button><button type="button" class="pill ghost" id="back">Kembali ke awal</button></div>`;
  box.querySelector('#print').addEventListener('click', () => print());
  box.querySelector('#back').addEventListener('click', back);
  scrollTo(0, 0);
}

function result(box, {done, parts, ok, total, number, again}) {
  const right = list => list.filter(([q, a]) => a === q.k).length;
  const scores = {};
  for (const p of parts) {
    const pairs = p.list.map((q, i) => [q, p.mine[i]]);
    scores[p.s.id] = score(right(pairs), pairs.length);
    for (const g of ['saintek', 'soshum']) {
      const some = pairs.filter(([q]) => q.g === g);
      if (some.length) scores[g] = score(right(some), some.length);
    }
  }
  if (done.single) {
    const p = parts[0];
    const best = get('sl_sub', {});
    set('sl_sub', {...best, [p.s.id]: Math.max(scores[p.s.id], best[p.s.id] ?? 0)});
    box.innerHTML = `<div class="panel done"><h2>${p.s.name}</h2><p class="big-score">${scores[p.s.id]}</p><p>${ok} dari ${total} benar. Perkiraan skor 200 sampai 1000.</p>
      <button type="button" class="pill solid" id="again">Kembali ke awal</button></div>`;
    box.querySelector('#again').addEventListener('click', again);
    return;
  }
  const bio = account()?.bio ?? get('sl_bio', {});
  const r = {tryout: TRYOUTS[0].name, at: new Date().toISOString(), date: today(), mode: done.mode, number,
    name: account()?.name || bio.name || 'Peserta', school: bio.school ?? '', choices: choices(), scores,
    average: Math.round(parts.reduce((a, p) => a + scores[p.s.id], 0) / parts.length), right: ok, total};
  set('sl_hasil', [r, ...history()].slice(0, 5));
  sheet(box, r, again);
  const weak = parts.map(p => p.s).sort((a, b) => scores[a.id] - scores[b.id])[0];
  box.insertAdjacentHTML('beforeend', `<a class="panel banner no-print" href="${url(`pages/materi.html?jalur=snbt&mapel=${encodeURIComponent(weak.name)}`)}"><div><h2>Fokus berikutnya: ${weak.name}</h2><p>Skor paling rendah, ${scores[weak.id]}. Buka materinya.</p></div><span class="pill solid">Buka</span></a>`);
}

runExam({save: SAVE, quizId: TRYOUTS[0].id, word: 'subtes', subs: SUBTESTS, bank, result,
  title: 'TRY OUT UTBK', subtitle: 'Seleksi Nasional Berdasarkan Tes',
  intro(box, start) { choices().length ? menu(box, start) : pickProdi(box, () => menu(box, start)); }});
