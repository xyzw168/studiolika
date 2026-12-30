// Menu folder untuk Materi dan Latihan. Tiap lapisan adalah halaman sendiri:
// daftar jenjang -> folder mapel (?jalur=) -> daftar materi (?jalur=&mapel=).
import {mountShell} from './shell.js';
import {read, account} from './progress.js';
import {PATHS, RUMPUN, pathFor, subjects, inPath, quizHref, cardsHref} from './lessons.js';
import {stepsOf, TONES} from './ui.js';
import {subjectIcon, icon} from './icons.js';
import {url} from './paths.js';
import * as prefs from './prefs.js';

const GROUPS = [['SMA', ['10', '11', '12']], ['Persiapan ujian', ['snbt', 'skd']], ['Perguruan tinggi', ['kuliah']]];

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
    const tryout = drill ? `<a class="panel banner" href="${url('pages/tryout-snbt.html')}"><div><h2>Try out SNBT</h2><p>160 soal, 7 subtes, waktu seperti UTBK.</p></div><span class="pill solid">Buka</span></a>` : '';
    return tryout + GROUPS.map(([label, keys], g) => `<h2>${label}</h2><div class="folders">${keys.map((k, i) =>
      folder(link(k), TONES[(g + i) % TONES.length], icon(k === 'snbt' ? 'target' : k === 'skd' ? 'flag' : 'cap', true), PATHS[k].name,
        `${inPath(k).length} materi${k === mine ? ', tujuanmu' : ''}`, k === mine)).join('')}</div>`).join('');
  }

  function shelf() {
    const names = subjects(path);
    if (path !== 'kuliah') return `<div class="folders">${names.map(subjectFolder).join('')}</div>`;
    const chosen = prefs.get('sl_rumpun', null);
    const order = Object.entries(RUMPUN).sort(([a], [b]) => (b === 'Wajib umum') - (a === 'Wajib umum') || (b === chosen) - (a === chosen));
    return `<p class="hint">Matkul tiap prodi berbeda. Di sini dikelompokkan per rumpun; atur rumpunmu di <a href="${url('pages/profil.html')}">Profil</a>.</p>`
      + order.map(([rumpun, matkul]) => `<h2>${rumpun}${rumpun === chosen ? ' (rumpunmu)' : ''}</h2>
        <div class="folders">${names.filter(n => matkul.includes(n)).map(subjectFolder).join('')}</div>`).join('');
  }

  const back = subject ? link(path) : path ? link() : null;
  document.title = `${subject || (path ? PATHS[path].name : title)} | Studiolika`;
  $('#hub').innerHTML = `
    ${back ? `<a class="back" href="${back}">Kembali</a>` : ''}
    <h1>${subject || (path ? `${title} ${PATHS[path].name}` : title)}</h1>
    ${subject ? `<p class="total">${PATHS[path].name}</p>` : ''}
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
