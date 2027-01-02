// Menu folder untuk Materi dan Latihan. Tiap lapisan adalah halaman sendiri:
// daftar jenjang -> folder mapel (?jalur=) -> daftar materi (?jalur=&mapel=).
import {mountShell} from './shell.js';
import {read, account} from './progress.js';
import {MATKUL} from './prodi.js';
import {PATHS, RUMPUN, COMBINED, pathFor, subjects, inPath, quizHref, cardsHref} from './lessons.js';
import {stepsOf, TONES} from './ui.js';
import {subjectIcon, icon} from './icons.js';
import {url} from './paths.js';
import * as prefs from './prefs.js';

const SKS = (m, l) => `${m.sks} SKS${m.prac ? `, praktikum 2 SKS` : ''}, ${l} modul`;

const GROUPS = [['SMA', ['10', '11', '12']], ['Persiapan ujian', ['snbt', 'tka', 'skd', 'um']], ['Perguruan tinggi', ['kuliah', 'tro']]];

export function hub(kind) {
  const drill = kind === 'tryout';
  const page = drill ? 'pages/tryout.html' : 'pages/materi.html';
  const title = drill ? 'Latihan' : 'Materi';
  mountShell(kind);
  const $ = sel => document.querySelector(sel);
  const state = read();
  const query = new URLSearchParams(location.search);
  const path = pathFor(query.get('jalur'), null);
  const subject = path && subjects(path).find(s => s === query.get('mapel'));
  const mine = pathFor(prefs.get('sl_path', null), account()?.kelas);
  const link = (jalur, mapel) => url(page) + (jalur ? `?jalur=${jalur}${mapel ? `&mapel=${encodeURIComponent(mapel)}` : ''}` : '');
  const course = path === 'tro' && MATKUL.find(m => m.name === subject);
  // Kuliah umum dibagi per rumpun: rumpun -> mata kuliah -> materi.
  const rumpun = path === 'kuliah' ? Object.keys(RUMPUN).find(r => subject ? RUMPUN[r].includes(subject) : r === query.get('rumpun')) : null;
  const inRumpun = name => `${link('kuliah')}&rumpun=${encodeURIComponent(name)}`;
  const sem = course ? course.sem : query.get('sem') === '1' ? 1 : 2;
  const done = list => list.filter(l => stepsOf(state, l).percent === 100).length;
  const folder = (href, tone, svg, name, note, on) => `<a class="folder ${tone}${on ? ' mine' : ''}" href="${href}">
    <span class="paper"><span class="ic">${svg}</span></span><span class="front"><h3>${name}</h3><span>${note}</span></span></a>`;

  function row(l) {
    const s = stepsOf(state, l);
    if (drill) return `<div class="row-item drill-row"><span class="name"><strong>${l.title}</strong><small>${s.best === null ? 'Belum dicoba' : `Skor terbaik ${s.best}`}</small></span>
      <a class="pill solid" href="${quizHref(l)}">${l.quiz.length} soal</a><a class="pill ghost" href="${cardsHref(l)}">Kartu</a></div>`;
    const status = s.percent === 100 ? 'Tuntas' : s.percent ? `${s.percent}%` : `${l.minutes} menit`;
    return `<a class="row-item" href="${l.href}"><span class="name"><strong>${l.title}</strong><span class="bar" role="img" aria-label="${s.percent}% selesai"><b style="width:${s.percent}%"></b></span></span>
      <small>${status}</small>${icon('next')}</a>`;
  }
  const rows = list => `<div class="lesson-list">${list.map(row).join('')}</div>`;

  const subjectFolder = (name, i) => {
    const list = inPath(path).filter(l => l.subject === name);
    return folder(link(path, name), TONES[i % TONES.length], subjectIcon(name), name, `${list.length} materi, ${done(list)} tuntas`);
  };

  function home() {
    const exam = (page, tone, label, name, meta, saved) => `<article class="to-card">
      <div class="to-banner ${tone}"><small>${label}</small><strong>${name}</strong><img src="${url('assets/img/maskot.webp')}" width="600" height="600" alt=""></div>
      <div class="to-info"><span class="to-status ${prefs.get(saved, null) ? 'live' : ''}">${prefs.get(saved, null) ? 'Sedang dikerjakan' : 'Tersedia'}</span><p>${meta}</p>
        <a class="pill solid" href="${url(page)}">${prefs.get(saved, null) ? 'Lanjutkan' : 'Lihat detail'}</a></div></article>`;
    const cards = [
      [['snbt', 'um'], exam('pages/tryout-snbt.html', '', 'SNBT 2027', 'Try out UTBK', '160 soal, 7 subtes, 195 menit', 'sl_utbk_p02')],
      [['tka'], exam('pages/tka.html', 'tka', 'SMA dan SMK', 'Try out TKA', '3 mapel wajib dan 2 pilihan', 'sl_tka')],
      [['skd'], exam('pages/tryout-skd.html', 'skd', 'Sekolah kedinasan', 'Try out SKD', '110 soal, 100 menit', 'sl_skd_run')],
    ].sort((a, b) => b[0].includes(mine) - a[0].includes(mine));
    const exams = drill ? `<h2>Try out</h2><div class="to-shelf">${cards.map(c => c[1]).join('')}</div>` : '';
    const own = mine && !['tro', 'kuliah'].includes(mine)
      ? `<h2>Untuk ${PATHS[mine].name}</h2><div class="folders">${subjects(mine).map((name, i) => {
        const list = inPath(mine).filter(l => l.subject === name);
        return folder(link(mine, name), TONES[i % TONES.length], subjectIcon(name), name, `${list.length} materi, ${done(list)} tuntas`);
      }).join('')}</div>` : '';
    return exams + own + GROUPS.map(([label, keys], g) => `<h2>${label}</h2><div class="folders">${keys.map((k, i) => k === 'tka'
      ? folder(url('pages/tka.html'), TONES[(g + i) % TONES.length], icon('test', true), 'TKA', 'Wajib dan pilihan', false)
      : folder(link(k), TONES[(g + i) % TONES.length], icon(k === 'snbt' ? 'target' : k === 'skd' ? 'flag' : k === 'um' ? 'atom' : k === 'tro' ? 'atom' : 'cap', true), PATHS[k].name,
        `${inPath(k).length} materi${k === mine ? ', tujuanmu' : ''}`, k === mine)).join('')}</div>`).join('');
  }

  // Kuliah disusun seperti KRS: pilih semester, lalu daftar mata kuliahnya.
  function courses() {
    const tabs = [1, 2].map(n => `<a href="${link('tro')}&amp;sem=${n}"${n === sem ? ' aria-current="page"' : ''}>Semester ${n}</a>`).join('');
    return `<div class="tabs">${tabs}</div><div class="courses">${MATKUL.filter(m => m.sem === sem).map((m, i) => {
      const list = inPath('tro').filter(l => l.subject === m.name);
      return `<a class="course ${TONES[i % TONES.length]}" href="${link('tro', m.name)}"><span class="ic">${subjectIcon(m.name)}</span>
        <span class="name"><strong>${m.name}</strong><small>${SKS(m, list.length)}</small>
        <span class="bar" role="img" aria-label="${done(list)} dari ${list.length} modul tuntas"><b style="width:${done(list) / list.length * 100}%"></b></span></span></a>`;
    }).join('')}</div>`;
  }

  const card = (href, tone, svg, name, note) => `<a class="course ${tone}" href="${href}"><span class="ic">${svg}</span>
    <span class="name"><strong>${name}</strong><small>${note}</small></span></a>`;

  function general() {
    if (rumpun) return `<div class="courses">${RUMPUN[rumpun].map((name, i) => {
      const list = inPath('kuliah').filter(l => l.subject === name);
      return card(link('kuliah', name), TONES[i % TONES.length], subjectIcon(name), name, `${list.length} materi, ${done(list)} tuntas`);
    }).join('')}</div>`;
    return `<div class="courses">${Object.entries(RUMPUN).map(([name, matkul], i) =>
      card(inRumpun(name), TONES[i % TONES.length], icon(i ? 'book' : 'flag', true), name, matkul.join(', '))).join('')}</div>`;
  }

  function shelf() {
    if (path === 'tro') return courses();
    if (path === 'kuliah') return general();
    return `<div class="folders">${subjects(path).map(subjectFolder).join('')}</div>`;
  }

  const back = subject ? (rumpun ? inRumpun(rumpun) : link(path) + (course ? `&sem=${sem}` : '')) : rumpun ? link('kuliah') : path ? link() : null;
  document.title = `${subject || (path ? PATHS[path].name : title)} | Studiolika`;
  $('#hub').innerHTML = `
    ${back ? `<a class="back" href="${back}">Kembali</a>` : ''}
    <h1>${subject || rumpun || (path === 'tro' ? 'TRO' : path === 'kuliah' ? PATHS.kuliah.name : path ? `${title} ${PATHS[path].name}` : title)}</h1>
    ${course ? `<p class="total">Semester ${sem}, kode ${course.code}${course.prac ? ` dan ${course.prac}` : ''}</p>`
      : path === 'tro' && !subject ? '<p class="total">Khusus prodi TRO. Ringkasan buatan Studiolika, cek juga RPS dosenmu.</p>'
      : path === 'kuliah' && !subject && !rumpun ? '<p class="total">Matkul dasar yang dipakai banyak prodi. Pilih rumpunmu.</p>'
      : subject ? `<p class="total">${PATHS[path].name}</p>` : ''}
    <input id="find" class="find" type="search" placeholder="Cari materi" aria-label="Cari materi">
    <div id="view" class="view"></div>`;
  const view = () => subject ? rows(inPath(path).filter(l => l.subject === subject)) : path ? shelf() : home();
  function paint() {
    const words = $('#find').value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!words.length) { $('#view').innerHTML = view(); return; }
    const scope = path ? inPath(path) : Object.keys(PATHS).filter(k => !COMBINED[k]).flatMap(inPath);
    const found = scope.filter(l => (!rumpun || RUMPUN[rumpun].includes(l.subject)) && (!subject || l.subject === subject) && words.every(w => `${l.title} ${l.subject}`.toLowerCase().includes(w)));
    $('#view').innerHTML = found.length ? rows(found) : '<p>Tidak ketemu. Coba kata lain.</p>';
  }
  $('#find').addEventListener('input', paint);
  paint();
}
