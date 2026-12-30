// A book that turns its pages. Used by the sample book on the front page and the examples in every lesson.
import { sound } from './chime.js';

// left(i) and right(i) give the HTML of the two pages of spread i. turned(i) runs after each turn.
export function flipper(spread, { count, left, right, turned = () => {}, start = 0 }) {
  let now = Math.min(start, count - 1), moving = null;
  const lay = (l, r) => { spread.innerHTML = left(l) + right(r); };
  const finish = () => { moving = null; lay(now, now); turned(now, true); };
  // Every spread gets the height of the tallest one, so the page below never jumps.
  function fit() { if (moving || !spread.offsetWidth) return; spread.style.minHeight = ''; let h = 0; for (let i = 0; i < count; i++) { lay(i, i); h = Math.max(h, spread.offsetHeight); } spread.style.minHeight = `${h}px`; lay(now, now); turned(now, true); }
  function turn(to) {
    to = (to + count) % count;
    if (to === now) return;
    if (moving) { moving.onfinish = null; moving.cancel(); }
    const from = now, on = to > from; now = to; turned(now, false); sound('page');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
    if (matchMedia('(max-width: 900px)').matches) { // one page wide: slide instead of flipping
      finish(); spread.animate([{ transform: `translateX(${on ? 36 : -36}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'ease-out' }); return;
    }
    const lo = Math.min(from, to), hi = Math.max(from, to);
    lay(lo, hi);
    const leaf = document.createElement('div'); leaf.className = 'leaf'; leaf.setAttribute('aria-hidden', 'true'); leaf.inert = true; leaf.innerHTML = right(lo) + left(hi); spread.append(leaf);
    moving = leaf.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(-180deg)' }], { duration: 720, easing: 'cubic-bezier(.45,.05,.3,1)', direction: on ? 'normal' : 'reverse', fill: 'both' });
    moving.onfinish = finish;
  }
  let width = 0;
  new ResizeObserver(() => { if (spread.offsetWidth && spread.offsetWidth !== width) { width = spread.offsetWidth; if (moving) { moving.onfinish = null; moving.cancel(); moving = null; } fit(); } }).observe(spread);
  document.fonts?.ready.then(fit);
  lay(now, now); turned(now, true);
  return { turn, by: (n) => turn(now + n), redraw: () => { if (!moving) { lay(now, now); turned(now, true); } }, get now() { return now; } };
}
