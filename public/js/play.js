// Small rewards and movement shared by every page.
import { PENS } from './notes.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)');
// Five-color confetti from the middle of an element, for finishing something.
export function burst(el, n = 26) {
  if (!el || calm.matches) return;
  const r = el.getBoundingClientRect(), box = document.createElement('div'); box.className = 'burst'; box.setAttribute('aria-hidden', 'true'); box.style.left = `${r.left + r.width / 2}px`; box.style.top = `${r.top + r.height / 2}px`;
  document.body.append(box); let last;
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i'), a = (i / n) * Math.PI * 2 + Math.random() * 0.4, d = 60 + Math.random() * 110; p.style.background = PENS[i % 5].color; box.append(p);
    last = p.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 40}px) rotate(${Math.random() * 500}deg) scale(1)`, opacity: 1, offset: 0.55 }, { transform: `translate(${Math.cos(a) * d * 1.15}px,${Math.sin(a) * d + 70}px) rotate(${Math.random() * 800}deg) scale(.7)`, opacity: 0 }], { duration: 900 + Math.random() * 400, easing: 'cubic-bezier(.15,.7,.35,1)', fill: 'both' });
  }
  setTimeout(() => box.remove(), 1400);
}
