import {mountShell, icon} from './shell.js';
import {read, account, today} from './progress.js';
import {PATHS, pathFor, pickNext, subjects, inPath, quizHref, cardsHref} from './lessons.js';
import {streak, activeDays, level} from './insights.js';
import {follow, countUp} from './motion.js';
import {stepsOf, subjectFolders, lessonCards} from './ui.js';
import {wrong, tasks, setTasks, exam, setExam, daysUntil} from './library.js';
import * as prefs from './prefs.js';
import {url} from './paths.js';
import {toast} from './polish.js';

mountShell('home');
const state = read();
const now = today();
const $ = sel => document.querySelector(sel);
const percent = l => stepsOf(state, l).percent;
const minutes = Math.floor((state.seconds[now] || 0) / 60);
const days = streak(state, now);
const hour = new Date().getHours();
const greet = hour < 11 ? 'Selamat pagi' : hour < 15 ? 'Selamat siang' : hour < 18 ? 'Selamat sore' : 'Selamat malam';
const name = account()?.name.split(' ')[0];

const lines = [
  days > 1 ? `${days} hari beruntun. Keren!` : 'Sedikit tiap hari sudah cukup.',
  'Coba kartu hafalan, cuma 3 menit.',
  'Salah di kuis itu bagian dari belajar.',
  'Istirahat juga penting, ya.',
];
let line = 0;

const tile = ([tone, ic, title, note, href]) =>
  `<a class="tile ${tone}" href="${href}">${icon(ic)}<span><strong>${title}</strong><small>${note}</small></span></a>`;

function paintPath() {
  const path = pathFor(prefs.get('sl_path', null), account()?.kelas);
  const next = path && pickNext(path, state.last, percent);
  $('#hero').innerHTML = `
    <div class="hello">
      <h1 id="greet"></h1>
      ${next ? `
      <p>${percent(next) ? 'Lanjutkan' : 'Mulai dari'} <strong>${next.title}</strong> (${next.subject}, ${PATHS[path].name}).</p>
      <div class="row">
        <a class="pill solid" href="${next.href}">${stepsOf(state, next).read ? 'Baca ulang' : 'Buka materi'}</a>
        <a class="pill ghost" href="${quizHref(next)}">Kerjakan kuis</a>
      </div>` : '<p>Pilih dulu kamu belajar untuk apa. Materinya menyesuaikan.</p>'}
    </div>
    <div class="buddy">
      <p class="bubble" role="status">${lines[line % lines.length]}</p>
      <button type="button" class="mascot" aria-label="Sapa maskot"><img src="assets/img/maskot.webp" width="600" height="600" alt=""></button>
    </div>`;
  $('#greet').textContent = `${greet}${name ? `, ${name}` : ''}!`;
  const mascot = $('.mascot');
  follow($('#hero'), mascot);
  mascot.addEventListener('click', () => {
    $('.bubble').textContent = lines[++line % lines.length];
    mascot.classList.remove('hop');
    void mascot.offsetWidth;
    mascot.classList.add('hop');
  });

  $('#path').innerHTML = `<a class="panel banner" href="${url('pages/profil.html')}">
    <div><h2>${path ? `Tujuanmu: ${PATHS[path].name}` : 'Kamu lagi di mana?'}</h2><p>${path ? PATHS[path].note : 'Pilih tujuan belajar di Profil.'}</p></div>
    <span class="pill ${path ? 'ghost' : 'solid'}">${path ? 'Ubah' : 'Pilih'}</span></a>`;

  for (const el of document.querySelectorAll('[data-path-only]')) el.hidden = !path;
  if (!path) return;
  const tiles = [
    ['green', 'test', 'Kuis cepat', `${next.quiz.length} soal ${next.subject}`, quizHref(next)],
    ['lilac', 'cards', 'Kartu hafalan', 'Balik kartu, ingat inti', cardsHref(next)],
    ['pink', 'target', 'Tantangan harian', prefs.get('sl_harian', '') === now ? 'Sudah dikerjakan hari ini' : '5 soal baru tiap hari', url(`pages/kuis.html?id=harian&jalur=${path}`)],
    ...(path === 'skd' ? [['peach', 'chart', 'Try out SKD', '110 soal, 100 menit', url('pages/tryout-skd.html')]] : []),
    ...(['snbt', 'um'].includes(path) ? [['peach', 'chart', 'Try out UTBK', 'Berwaktu, dibahas di akhir', url('pages/tryout-snbt.html')]] : []),
    ...(['tka', '12'].includes(path) ? [['peach', 'chart', 'Try out TKA', 'Wajib dan pilihan', url('pages/tka.html')]] : []),
  ];
  $('#quick').innerHTML = tiles.map(tile).join('');
  $('#subjects').innerHTML = subjectFolders(state, path, subjects(path));
  const list = inPath(path), start = list.indexOf(next);
  const soon = [...list.slice(start), ...list.slice(0, start)].filter(l => percent(l) < 100).slice(0, 4);
  $('#chapters').innerHTML = lessonCards(state, soon.length ? soon : list.slice(0, 4));
}

paintPath();

const missed = wrong().length;
$('#tools').innerHTML = [
  ['peach', 'clock', 'Timer fokus', 'Belajar tanpa gangguan', url('pages/fokus.html')],
  ['pink', 'redo', 'Koleksiku', missed ? `${missed} soal salah menunggu` : 'Catatan dan soal salah', url('pages/koleksi.html')],
].map(tile).join('');

const active = activeDays(state);
const week = [...Array(7)].map((_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - 6 + i);
  const iso = today(d);
  return `<span class="${active.has(iso) ? 'on' : ''}${iso === now ? ' now' : ''}" aria-label="${iso}: ${active.has(iso) ? 'belajar' : 'belum'}"><i></i><small>${d.toLocaleDateString('id-ID', {weekday: 'narrow'})}</small></span>`;
}).join('');

let goal = prefs.get('sl_goal', 20);
const rank = level(state);
function paintGoal() {
  const part = Math.min(100, minutes / goal * 100);
  $('#today').innerHTML = `
    <h2>Target hari ini</h2>
    <div class="dial" style="--p:${part}"><div><strong>${minutes}</strong><small>dari ${goal} menit</small></div></div>
    <label class="goal">Ubah target
      <select>${[10, 20, 30, 45, 60].map(m => `<option value="${m}"${m === goal ? ' selected' : ''}>${m} menit</option>`).join('')}</select>
    </label>
    <p><strong>${days}</strong> hari beruntun</p>
    <div class="week">${week}</div>
    <div class="level"><p><strong>Level ${rank.level}</strong><small>${rank.xp} / ${rank.next} XP</small></p>
      <span class="bar" role="img" aria-label="${rank.percent}% ke level berikutnya"><b style="width:${rank.percent}%"></b></span></div>`;
  $('#today select').addEventListener('change', e => {
    goal = Number(e.target.value);
    prefs.set('sl_goal', goal);
    paintGoal();
    $('#today select').focus();
  });
}
paintGoal();
countUp($('#today .dial strong'));

// Daftar tugas. Teks dari pengguna selalu dipasang lewat textContent.
function paintTasks() {
  const list = tasks();
  $('#todo').replaceChildren(...list.map((task, i) => {
    const item = document.createElement('li');
    const label = document.createElement('label');
    const check = Object.assign(document.createElement('input'), {type: 'checkbox', checked: task.done});
    check.addEventListener('change', () => { list[i].done = check.checked; setTasks(list); paintTasks(); });
    label.append(check, Object.assign(document.createElement('span'), {textContent: task.text}));
    const remove = Object.assign(document.createElement('button'), {type: 'button', className: 'x', textContent: '✕'});
    remove.setAttribute('aria-label', `Hapus ${task.text}`);
    remove.addEventListener('click', () => {
      setTasks(list.filter((_, j) => j !== i));
      paintTasks();
      toast('Tugas dihapus', () => { setTasks(tasks().toSpliced(i, 0, task)); paintTasks(); });
    });
    item.append(label, remove);
    return item;
  }));
}
$('#add').addEventListener('submit', e => {
  e.preventDefault();
  const text = e.target.elements.task.value.trim();
  if (!text) return;
  setTasks([...tasks(), {text, done: false}]);
  e.target.reset();
  paintTasks();
});
paintTasks();

function paintExam() {
  const value = exam();
  const left = value ? daysUntil(value.date, now) : null;
  $('#countdown').textContent = !value ? 'Isi tanggal ujianmu, nanti dihitung mundur.'
    : left > 0 ? `${left} hari lagi menuju ${value.name}.`
    : left === 0 ? `Hari ini ${value.name}. Semangat!` : `${value.name} sudah lewat.`;
  const form = $('#exam');
  form.elements.name.value = value?.name ?? '';
  form.elements.date.value = value?.date ?? '';
}
$('#exam').addEventListener('submit', e => {
  e.preventDefault();
  const {name: title, date} = e.target.elements;
  setExam(date.value ? {name: title.value.trim() || 'ujian', date: date.value} : null);
  paintExam();
});
paintExam();
