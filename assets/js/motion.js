// Gerak kecil yang menjawab tindakan. Semua diam kalau pengguna minta gerak dikurangi.
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function countUp(el, ms = 700) {
  const to = Number(el.textContent);
  if (calm() || !Number.isInteger(to) || to <= 0) return;
  const start = performance.now();
  const frame = now => {
    const t = Math.min(1, (now - start) / ms);
    el.textContent = Math.round(to * (1 - (1 - t) ** 3));
    if (t < 1) requestAnimationFrame(frame);
  };
  el.textContent = 0;
  requestAnimationFrame(frame);
}

export function confetti() {
  if (calm() || !document.body.animate) return;
  const colors = ['#e0529a', '#8fbf74', '#a995e8', '#f2b34c'];
  for (let i = 0; i < 70; i++) {
    const bit = document.createElement('i');
    bit.className = 'confetti';
    bit.style.cssText = `left:${Math.random() * 100}vw;background:${colors[i % 4]}`;
    document.body.append(bit);
    bit.animate([{translate: '0 0', rotate: '0deg'},
      {translate: `${Math.random() * 160 - 80}px 105vh`, rotate: `${Math.random() * 900}deg`}],
    {duration: 1400 + Math.random() * 1100, delay: Math.random() * 250, easing: 'cubic-bezier(.3,.4,.7,1)', fill: 'both'})
      .onfinish = () => bit.remove();
  }
}

// Ganti tema dengan lingkaran yang melebar dari tombol.
export function swapTheme(button, change) {
  if (calm() || !document.startViewTransition) return change();
  const root = document.documentElement, box = button.getBoundingClientRect();
  const x = box.left + box.width / 2, y = box.top + box.height / 2;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.classList.add('theming');
  const transition = document.startViewTransition(change);
  transition.ready.then(() => root.animate({clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`]},
    {duration: 520, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)'})).catch(() => {});
  transition.finished.finally(() => root.classList.remove('theming'));
}

// Maskot menoleh ke arah penunjuk.
export function follow(area, target) {
  if (calm() || !matchMedia('(pointer: fine)').matches) return;
  area.addEventListener('pointermove', e => {
    const b = target.getBoundingClientRect();
    const dx = Math.max(-1, Math.min(1, (e.clientX - b.left - b.width / 2) / 420));
    const dy = Math.max(-1, Math.min(1, (e.clientY - b.top - b.height / 2) / 320));
    target.style.transform = `perspective(700px) rotateY(${dx * 18}deg) rotateX(${-dy * 12}deg) translate(${dx * 8}px, ${dy * 5}px)`;
  });
  area.addEventListener('pointerleave', () => { target.style.transform = ''; });
}

// Geser kiri atau kanan di layar sentuh.
export function swipe(el, onSwipe) {
  let from = null;
  el.addEventListener('pointerdown', e => { from = e.pointerType === 'mouse' ? null : [e.clientX, e.clientY]; });
  el.addEventListener('pointerup', e => {
    if (!from) return;
    const dx = e.clientX - from[0], dy = e.clientY - from[1];
    from = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) onSwipe(dx > 0 ? 1 : -1);
  });
}
