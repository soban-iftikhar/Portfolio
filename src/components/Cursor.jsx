import { useEffect, useRef } from 'react';
import { calm } from '../lib/hooks.js';

/* A light trail and an isometric marker that follow the pointer. The real cursor stays.
   Skipped on touch and when reduced motion is on, and it only draws while something moves. */
const N = 16, HOT = 'a,button,label,input,textarea,.nd[data-s]';

export default function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    if (calm() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const x = c.getContext('2d'), tail = Array.from({ length: N }, () => ({ x: 0, y: 0 })), pulses = [];
    let to = null, raf = 0, size = 11, want = 11, last = 0, seen = null, W = 0, H = 0;
    const fit = () => { const d = Math.min(devicePixelRatio, 2); W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); };
    // Dialogs open above the page, so the canvas has to be raised again after one opens.
    const raise = () => { const d = [...document.querySelectorAll('dialog[open]')].at(-1); if (d !== seen) { seen = d; c.hidePopover(); c.showPopover(); } };
    const diamond = (px, py, r) => { x.beginPath(); x.moveTo(px, py - r / 2); x.lineTo(px + r, py); x.lineTo(px, py + r / 2); x.lineTo(px - r, py); x.closePath(); };
    const draw = now => {
      const k = Math.min(2, (now - last) / 16.7 || 1), css = getComputedStyle(document.documentElement); last = now;
      const key = css.getPropertyValue('--key'), gold = '#e3b54c';
      let far = 0;
      tail.forEach((q, i) => { const p = i ? tail[i - 1] : to, e = 1 - Math.pow(i ? .5 : .42, k); q.x += (p.x - q.x) * e; q.y += (p.y - q.y) * e; far = Math.max(far, Math.abs(to.x - q.x) + Math.abs(to.y - q.y)); });
      size += (want - size) * (1 - Math.pow(.8, k));
      x.clearRect(0, 0, W, H); x.lineCap = 'round';
      for (let i = 1; i < N; i++) { const a = tail[i - 1], b = tail[i], f = 1 - i / N; x.globalAlpha = f * .6; x.strokeStyle = key; x.lineWidth = 1 + f * 4; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
      x.globalAlpha = .9; x.lineWidth = 1.5; x.strokeStyle = want > 11 ? gold : key; diamond(tail[1].x, tail[1].y, size); x.stroke();
      for (let i = pulses.length; i--;) { const p = pulses[i], t = (now - p.t) / 520; if (t >= 1) { pulses.splice(i, 1); continue; } x.globalAlpha = 1 - t; x.strokeStyle = gold; diamond(p.x, p.y, 10 + 46 * (1 - (1 - t) ** 3)); x.stroke(); }
      raf = far > .4 || pulses.length || Math.abs(want - size) > .1 ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(draw); } };
    const move = e => {
      if (e.pointerType !== 'mouse') return;
      if (!to) tail.forEach(q => { q.x = e.clientX; q.y = e.clientY; });
      to = { x: e.clientX, y: e.clientY }; want = e.target.closest?.(HOT) ? 19 : 11; raise(); wake();
      const s = e.target.closest?.('.spot');
      if (s) { const r = s.getBoundingClientRect(); s.style.setProperty('--x', e.clientX - r.left + 'px'); s.style.setProperty('--y', e.clientY - r.top + 'px'); }
    };
    const down = e => { if (to && e.pointerType === 'mouse') { pulses.push({ x: e.clientX, y: e.clientY, t: performance.now() }); wake(); } };
    const out = () => { to = null; cancelAnimationFrame(raf); raf = 0; x.clearRect(0, 0, W, H); };
    fit(); c.showPopover?.();
    addEventListener('resize', fit); addEventListener('pointermove', move, { passive: true }); addEventListener('pointerdown', down, { passive: true }); document.documentElement.addEventListener('pointerleave', out);
    return () => { out(); removeEventListener('resize', fit); removeEventListener('pointermove', move); removeEventListener('pointerdown', down); document.documentElement.removeEventListener('pointerleave', out); };
  }, []);
  return <canvas ref={ref} className="cursor" popover="manual" aria-hidden="true" />;
}
