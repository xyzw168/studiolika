// Try out UTBK: pilih jurusan, pilih try out, kerjakan, lalu kartu hasil.
import {runExam, minutes} from './exam.js';
import {SUBTESTS, TRYOUTS, bank, score} from './utbk-data.js';
import {PTN, JENJANG, PRODI_LIST, checkChoices} from './ptn.js';
import {card} from './hasil.js';
import {account, today} from './progress.js';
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

function menu(box, {full, single}) {
  const past = history();
  box.innerHTML = `
    <div class="panel"><div class="split"><h2>Pilihanmu</h2><button type="button" class="pill ghost" id="edit">Ubah</button></div>
      <ol class="chosen">${choices().map(c => `<li><strong>${safe(c.prodi)}</strong><small>${safe(JENJANG[c.jenjang])}, ${safe(c.ptn)}</small></li>`).join('')}</ol></div>
    <div class="panel sim">
      <h2>Pilih try out</h2>
      ${TRYOUTS.map(t => `<button type="button" class="sim-full" data-try="${t.id}"><strong>${t.name}</strong><span>7 subtes, 160 soal, 195 menit</span></button>`).join('')}
      <h3>Latihan per subtes</h3>
      <div class="sim-grid">${SUBTESTS.map(s => `<button type="button" data-sub="${s.id}"><strong>${s.code}</strong><span>${s.name}</span><small>${s.count} soal, ${minutes(s.seconds)}</small></button>`).join('')}</div>
      <p class="hint">Soal buatan Studiolika mengikuti pola UTBK, bukan soal resmi.</p>
    </div>
    ${past.length ? `<div class="panel past"><h2>Hasil sebelumnya</h2>${past.map((r, i) => `<button type="button" class="row-item" data-past="${i}"><span class="name"><strong>${safe(r.tryout)}</strong><small>${r.date}</small></span><b>${r.average}</b></button>`).join('')}</div>` : ''}`;
  box.querySelector('#edit').addEventListener('click', () => pickProdi(box, () => menu(box, {full, single})));
  box.querySelectorAll('[data-try]').forEach(b => b.addEventListener('click', () => full(SUBTESTS.map(s => s.id))));
  box.querySelectorAll('[data-sub]').forEach(b => b.addEventListener('click', () => single(b.dataset.sub)));
  box.querySelectorAll('[data-past]').forEach(b => b.addEventListener('click', () => sheet(box, past[b.dataset.past], () => menu(box, {full, single}))));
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
}

runExam({save: 'sl_utbk', quizId: TRYOUTS[0].id, word: 'subtes', subs: SUBTESTS, bank, result,
  title: 'TRY OUT UTBK', subtitle: 'Seleksi Nasional Berdasarkan Tes',
  intro(box, start) { choices().length ? menu(box, start) : pickProdi(box, () => menu(box, start)); }});
