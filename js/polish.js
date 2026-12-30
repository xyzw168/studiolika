// Hal-hal kecil yang berlaku di semua halaman.
import {calm} from './motion.js';

export function toast(text, undo) {
  let box = document.querySelector('#toasts');
  if (!box) {
    box = Object.assign(document.createElement('div'), {id: 'toasts'});
    box.setAttribute('role', 'status');
    document.body.append(box);
  }
  const note = Object.assign(document.createElement('div'), {className: 'toast'});
  note.append(Object.assign(document.createElement('span'), {textContent: text}));
  if (undo) {
    const button = Object.assign(document.createElement('button'), {type: 'button', textContent: 'Urungkan'});
    button.addEventListener('click', () => { undo(); note.remove(); });
    note.append(button);
  }
  box.replaceChildren(note);
  setTimeout(() => note.remove(), undo ? 6000 : 2600);
}

// Pengganti confirm() bawaan browser.
export function ask(text, yes) {
  const dialog = Object.assign(document.createElement('dialog'), {className: 'ask-box'});
  dialog.innerHTML = `<form method="dialog"><p></p><div class="row"><button class="pill ghost" value="">Batal</button><button class="pill solid" value="ok">${yes}</button></div></form>`;
  dialog.querySelector('p').textContent = text;
  document.body.append(dialog);
  dialog.showModal();
  return new Promise(done => dialog.addEventListener('close', () => { done(dialog.returnValue === 'ok'); dialog.remove(); }));
}

let ready = false;
export function polish(base) {
  if (ready) return;
  ready = true;
  const head = document.head, root = document.documentElement;

  const skip = Object.assign(document.createElement('a'), {className: 'skip', href: '#isi', textContent: 'Lompat ke isi'});
  document.querySelector('main').id = 'isi';
  document.body.prepend(skip);

  // Warna bar browser di HP ikut tema.
  const theme = head.appendChild(Object.assign(document.createElement('meta'), {name: 'theme-color'}));
  const paint = () => { theme.content = getComputedStyle(root).getPropertyValue('--well').trim(); };
  new MutationObserver(paint).observe(root, {attributeFilter: ['data-theme']});
  paint();

  // Kembali ke halaman sebelumnya kalau memang datang dari web ini.
  document.addEventListener('click', e => {
    const back = e.target.closest('a.back');
    if (!back || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const from = document.referrer && new URL(document.referrer);
    if (from && from.origin === location.origin && from.href !== location.href && history.length > 1) {
      e.preventDefault();
      history.back();
    }
  });

  const up = Object.assign(document.createElement('button'), {type: 'button', className: 'to-top', hidden: true});
  up.setAttribute('aria-label', 'Kembali ke atas');
  up.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
  up.addEventListener('click', () => scrollTo({top: 0, behavior: calm() ? 'auto' : 'smooth'}));
  document.body.append(up);
  addEventListener('scroll', () => { up.hidden = scrollY < 600; }, {passive: true});

  // Cahaya mengikuti penunjuk di atas kartu, dan riak saat tombol ditekan.
  document.addEventListener('pointermove', e => {
    const card = e.target.closest?.('.chapter, .tile, .memo, .drill, .stat');
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - box.left}px`);
    card.style.setProperty('--y', `${e.clientY - box.top}px`);
  }, {passive: true});
  document.addEventListener('pointerdown', e => {
    const button = e.target.closest('.pill, .chip, .mode');
    if (!button || calm() || !button.animate) return;
    const box = button.getBoundingClientRect(), size = Math.max(box.width, box.height) * 2;
    const wave = Object.assign(document.createElement('i'), {className: 'ripple'});
    wave.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - box.left - size / 2}px;top:${e.clientY - box.top - size / 2}px`;
    button.append(wave);
    wave.animate([{scale: 0, opacity: .25}, {scale: 1, opacity: 0}], {duration: 500, easing: 'ease-out'}).onfinish = () => wave.remove();
  });
}
