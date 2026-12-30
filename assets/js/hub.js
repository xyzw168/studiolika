// Menu folder untuk Materi dan Latihan. Tiap lapisan adalah halaman sendiri:
// daftar jenjang -> folder mapel (?jalur=) -> daftar materi (?jalur=&mapel=).
import {mountShell} from './shell.js';
import {read, account} from './progress.js';
import {MATKUL, PRODI} from './prodi.js';
import {PATHS, pathFor, subjects, inPath, quizHref, cardsHref} from './lessons.js';
import {stepsOf, TONES} from './ui.js';
import {subjectIcon, icon} from './icons.js';
import {url} from './paths.js';
import * as prefs from './prefs.js';

const SKS = (m, l) => `${m.sks} SKS${m.prac ? `, praktikum 2 SKS` : ''}, ${l} modul`;

const GROUPS = [['SMA', ['10', '11', '12']], ['Persiapan ujian', ['snbt', 'tka', 'skd']], ['Perguruan tinggi', ['kuliah']]];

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
  const course = path === 'kuliah' && MATKUL.find(m => m.name === subject);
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
    const exams = drill ? `<div class="exams">
      <a class="panel banner" href="${url('pages/tryout-snbt.html')}"><div><h2>Try out SNBT</h2><p>160 soal, 7 subtes, waktu seperti UTBK.</p></div><span class="pill solid">Buka</span></a>
      <a class="panel banner" href="${url('pages/tka.html')}"><div><h2>Try out TKA</h2><p>3 mapel wajib dan 2 pilihan.</p></div><span class="pill solid">Buka</span></a></div>` : '';
    return exams + GROUPS.map(([label, keys], g) => `<h2>${label}</h2><div class="folders">${keys.map((k, i) => k === 'tka'
      ? folder(url('pages/tka.html'), TONES[(g + i) % TONES.length], icon('test', true), 'TKA', 'Wajib dan pilihan', false)
      : folder(link(k), TONES[(g + i) % TONES.length], icon(k === 'snbt' ? 'target' : k === 'skd' ? 'flag' : 'cap', true), k === 'kuliah' ? PRODI : PATHS[k].name,
        `${inPath(k).length} materi${k === mine ? ', tujuanmu' : ''}`, k === mine)).join('')}</div>`).join('');
  }

  // Kuliah disusun seperti KRS: pilih semester, lalu daftar mata kuliahnya.
  function courses() {
    const tabs = [1, 2].map(n => `<a href="${link('kuliah')}&amp;sem=${n}"${n === sem ? ' aria-current="page"' : ''}>Semester ${n}</a>`).join('');
    return `<div class="tabs">${tabs}</div><div class="courses">${MATKUL.filter(m => m.sem === sem).map((m, i) => {
      const list = inPath('kuliah').filter(l => l.subject === m.name);
      return `<a class="course ${TONES[i % TONES.length]}" href="${link('kuliah', m.name)}"><span class="ic">${subjectIcon(m.name)}</span>
        <span class="name"><strong>${m.name}</strong><small>${SKS(m, list.length)}</small>
        <span class="bar" role="img" aria-label="${done(list)} dari ${list.length} modul tuntas"><b style="width:${done(list) / list.length * 100}%"></b></span></span></a>`;
    }).join('')}</div>`;
  }

  function shelf() {
    if (path === 'kuliah') return courses();
    return `<div class="folders">${subjects(path).map(subjectFolder).join('')}</div>`;
  }

  const back = subject ? link(path) + (course ? `&sem=${sem}` : '') : path ? link() : null;
  document.title = `${subject || (path ? PATHS[path].name : title)} | Studiolika`;
  $('#hub').innerHTML = `
    ${back ? `<a class="back" href="${back}">Kembali</a>` : ''}
    <h1>${subject || (path === 'kuliah' ? PRODI : path ? `${title} ${PATHS[path].name}` : title)}</h1>
    ${course ? `<p class="total">Semester ${sem}, kode ${course.code}${course.prac ? ` dan ${course.prac}` : ''}</p>`
      : subject ? `<p class="total">${PATHS[path].name}</p>` : path === 'kuliah' ? '<p class="total">Undip. Ringkasan buatan Studiolika, cek juga RPS dosenmu.</p>' : ''}
    <input id="find" class="find" type="search" placeholder="Cari materi" aria-label="Cari materi">
    <div id="view" class="view"></div>`;
  const view = () => subject ? rows(inPath(path).filter(l => l.subject === subject)) : path ? shelf() : home();
  function paint() {
    const words = $('#find').value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!words.length) { $('#view').innerHTML = view(); return; }
    const scope = path ? inPath(path) : Object.keys(PATHS).flatMap(inPath);
    const found = scope.filter(l => (!subject || l.subject === subject) && words.every(w => `${l.title} ${l.subject}`.toLowerCase().includes(w)));
    $('#view').innerHTML = found.length ? rows(found) : '<p>Tidak ketemu. Coba kata lain.</p>';
  }
  $('#find').addEventListener('input', paint);
  paint();
}
