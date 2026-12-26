// One small science toy per course. Move the mouse over it or click it.
// Each toy shows the idea behind that course's sample question.
import { sound } from './chime.js';

const INK = '#17191c', TAU = Math.PI * 2;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const touch = matchMedia('(hover: none)');
const near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

const KINDS = {
  // Cells divide when clicked and drift away from the mouse.
  bio(s) {
    const cell = (x, y, r) => ({ x, y, r, vx: 0, vy: 0, grow: r, turn: Math.random() * TAU });
    const fresh = () => [[0.3, 0.42], [0.66, 0.34], [0.5, 0.7]].map(([x, y]) => cell(s.w * x, s.h * y, 25));
    let cells = fresh();
    s.hint('Click a cell to divide it');
    return {
      tap(p) {
        if (cells.length >= 16) { cells = fresh(); s.hint('Fresh dish. Click a cell to divide it'); return sound('tap', 0); }
        const c = cells.reduce((a, b) => (near(b, p) - b.r < near(a, p) - a.r ? b : a)), a = Math.random() * TAU, r = Math.max(11, c.r * 0.86);
        cells.splice(cells.indexOf(c), 1);
        for (const d of [1, -1]) { const n = cell(c.x + Math.cos(a) * 9 * d, c.y + Math.sin(a) * 9 * d, r); n.vx = Math.cos(a) * 95 * d; n.vy = Math.sin(a) * 95 * d; n.grow = r * 0.7; cells.push(n); }
        s.hint(`${cells.length} cells. Mitosis copies the DNA first`); sound('tap', cells.length - 3);
      },
      step(dt, t) {
        cells.forEach((c, i) => {
          c.vx += Math.cos(t * 0.6 + c.turn) * 7 * dt; c.vy += Math.sin(t * 0.7 + c.turn) * 7 * dt;
          if (s.mouse) { const d = near(c, s.mouse); if (d < 80 && d > c.r * 0.9) { c.vx += ((c.x - s.mouse.x) / d) * 90 * dt; c.vy += ((c.y - s.mouse.y) / d) * 90 * dt; } }
          for (const o of cells.slice(i + 1)) { const d = near(c, o) || 1, gap = c.r + o.r + 3 - d; if (gap > 0) { const x = ((c.x - o.x) / d) * gap * 0.5, y = ((c.y - o.y) / d) * gap * 0.5; c.x += x; c.y += y; o.x -= x; o.y -= y; } }
          c.vx *= 1 - 1.8 * dt; c.vy *= 1 - 1.8 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.grow += (c.r - c.grow) * 6 * dt;
          c.x = Math.max(c.r + 4, Math.min(s.w - c.r - 4, c.x)); c.y = Math.max(c.r + 4, Math.min(s.h - c.r - 4, c.y));
        });
      },
      paint(g) { for (const c of cells) { s.dot(c.x, c.y, c.grow, 'rgb(255 255 255/.55)', s.deep, 2.5); s.dot(c.x + c.grow * 0.15, c.y - c.grow * 0.1, c.grow * 0.36, s.deep); } },
    };
  },

  // Water turns so that the opposite charge faces the mouse.
  chem(s) {
    const all = [];
    const cols = Math.max(3, Math.round(s.w / 82)), rows = 3;
    for (let i = 0; i < cols * rows; i++) all.push({ x: s.w * ((i % cols) + 0.5 + ((i / cols | 0) % 2 ? 0.16 : -0.16)) / cols, y: s.h * ((i / cols | 0) + 0.5) / rows, a: Math.random() * TAU });
    let plus = true, spot = { x: s.w / 2, y: s.h / 2 };
    const say = () => s.hint(plus ? 'Oxygen turns to the + charge. Click to flip it' : 'Hydrogen turns to the − charge. Click to flip it');
    say();
    return {
      tap(p) { plus = !plus; spot = { ...p }; say(); sound('tap', plus ? 4 : 1); },
      step(dt, t) {
        const to = s.mouse ?? { x: s.w * (0.5 + 0.34 * Math.cos(t * 0.5)), y: s.h * (0.5 + 0.3 * Math.sin(t * 0.8)) };
        spot.x += (to.x - spot.x) * Math.min(1, 9 * dt); spot.y += (to.y - spot.y) * Math.min(1, 9 * dt);
        for (const m of all) { let d = Math.atan2(spot.y - m.y, spot.x - m.x) + (plus ? 0 : Math.PI) - m.a; d = Math.atan2(Math.sin(d), Math.cos(d)); m.a += d * Math.min(1, 6 * dt); }
      },
      paint(g) {
        for (const m of all) {
          for (const k of [-0.91, 0.91]) s.dot(m.x + Math.cos(m.a + Math.PI + k) * 15, m.y + Math.sin(m.a + Math.PI + k) * 15, 8, '#fff', s.deep, 2);
          s.dot(m.x, m.y, 13, s.deep);
        }
        s.dot(spot.x, spot.y, 15, INK); s.text(plus ? '+' : '−', spot.x, spot.y + 1, 22, '#fff');
      },
    };
  },

  // Fertilizer feeds algae, the algae take the light and oxygen drops, and the fish slow down.
  env(s) {
    const top = s.h * 0.3; let food = [], algae = [];
    const fish = [0.25, 0.6, 0.85].map((x, i) => ({ x: s.w * x, y: s.h * (0.56 + i * 0.14), way: i % 2 ? 1 : -1 }));
    const start = 'Click to add fertilizer';
    s.hint(start);
    return {
      tap(p) { for (let i = 0; i < 6; i++) food.push({ x: Math.max(8, Math.min(s.w - 8, p.x + (Math.random() - 0.5) * 60)), y: Math.min(p.y, top - 10) - Math.random() * 22, v: 60 + Math.random() * 60 }); sound('drop', algae.length); },
      step(dt, t) {
        food = food.filter((f) => { f.y += f.v * dt; if (f.y < top) return true; algae.push({ x: f.x, r: 0, age: 0, max: 9 + Math.random() * 10 }); return false; });
        algae = algae.filter((a) => { a.age += dt; a.r += ((a.age < 7 ? a.max : 0) - a.r) * 1.6 * dt; return a.age < 11; }).slice(-60);
        const bloom = Math.min(1, algae.reduce((n, a) => n + a.r * 2, 0) / s.w);
        s.hint(bloom > 0.55 ? 'Algae bloom. Oxygen is low, so the fish slow down' : algae.length ? 'Algae are growing' : start);
        for (const f of fish) { f.x += f.way * (46 * (1 - bloom * 0.92)) * dt; if (f.x < 18) f.way = 1; if (f.x > s.w - 18) f.way = -1; if (s.mouse && s.mouse.y > top && near(f, s.mouse) < 46) f.way = Math.sign(f.x - s.mouse.x) || 1; }
        s.bloom = bloom; s.t = t;
      },
      paint(g) {
        g.fillStyle = 'rgb(255 255 255/.5)'; g.fillRect(0, top, s.w, s.h - top);
        g.fillStyle = `rgb(60 110 40/${0.34 * (s.bloom || 0)})`; g.fillRect(0, top, s.w, s.h - top);
        for (const f of fish) {
          g.save(); g.translate(f.x, f.y + Math.sin((s.t || 0) * 2 + f.y) * 3); g.scale(f.way, 1); g.fillStyle = s.deep;
          g.beginPath(); g.ellipse(0, 0, 14, 8, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-11, 0); g.lineTo(-21, -8); g.lineTo(-21, 8); g.fill();
          g.restore(); s.dot(f.x + f.way * 7, f.y + Math.sin((s.t || 0) * 2 + f.y) * 3 - 2, 1.8, '#fff');
        }
        for (const a of algae) s.dot(a.x, top + 2, a.r, '#5d9a4c');
        for (const f of food) s.dot(f.x, f.y, 3.5, INK);
      },
    };
  },

  // An alarm that stops when clicked: taking away the noise is the reinforcement.
  psy(s) {
    let quiet = 0, times = 0, waves = [], next = 0;
    const loud = 'Beep! Click to make it stop';
    s.hint(loud);
    return {
      tap() {
        if (quiet > 0) return s.hint('It’s already quiet. Wait for the next beep');
        quiet = 3.2; times++; waves = []; sound('hush');
        s.hint(times === 1 ? 'Quiet. The noise was taken away' : `Stopped ${times} times. That’s negative reinforcement`);
      },
      step(dt) {
        if (quiet > 0) { quiet -= dt; if (quiet <= 0) s.hint(loud); return; }
        next -= dt; if (next <= 0) { next = 0.55; waves.push(0); }
        waves = waves.map((w) => w + dt * 0.62).filter((w) => w < 1);
      },
      paint(g, t) {
        const on = quiet <= 0, x = s.w / 2 + (on && !calm.matches ? Math.sin(t * 46) * 2.2 : 0), y = s.h / 2;
        for (const w of waves) s.dot(s.w / 2, y, 38 + w * s.w * 0.4, null, s.deep, 3, 1 - w);
        s.dot(x, y, 38, on ? s.deep : 'rgb(255 255 255/.7)', s.deep, 3);
        g.strokeStyle = on ? '#fff' : s.deep; g.fillStyle = g.strokeStyle; g.lineWidth = 3; g.lineJoin = g.lineCap = 'round';
        g.beginPath(); g.moveTo(x - 14, y + 9); g.quadraticCurveTo(x - 9, y + 4, x - 9, y - 4); g.arc(x, y - 5, 9, Math.PI, 0); g.quadraticCurveTo(x + 9, y + 4, x + 14, y + 9); g.closePath(); g.stroke(); s.dot(x, y + 15, 3, g.strokeStyle);
      },
    };
  },

  // Each click launches a satellite sideways. Gravity does the rest.
  phy(s) {
    const c = { x: s.w / 2, y: s.h / 2 }, R = Math.min(24, s.h * 0.13), GM = 260000; let sats = [];
    const launch = (p, push) => {
      const dx = p.x - c.x, dy = p.y - c.y, r = Math.max(R + 14, Math.hypot(dx, dy)), a = Math.atan2(dy, dx), v = Math.sqrt(GM / r) * push;
      sats.push({ x: c.x + Math.cos(a) * r, y: c.y + Math.sin(a) * r, vx: -Math.sin(a) * v, vy: Math.cos(a) * v, trail: [] }); sats = sats.slice(-5);
    };
    launch({ x: c.x + s.h * 0.36, y: c.y }, 1);
    s.hint('Click to launch a satellite');
    return {
      tap(p) { launch(p, 0.9 + Math.random() * 0.2); const close = near(p, c) < s.h * 0.3; s.hint(close ? 'Close orbit, so it moves faster' : 'Wide orbit, so it moves slower'); sound('tap', close ? 4 : 0); },
      step(dt) {
        for (let k = 0; k < 4; k++) for (const o of sats) { const dx = c.x - o.x, dy = c.y - o.y, r = Math.max(R, Math.hypot(dx, dy)), f = GM / (r * r * r); o.vx += dx * f * dt / 4; o.vy += dy * f * dt / 4; o.x += o.vx * dt / 4; o.y += o.vy * dt / 4; }
        for (const o of sats) { o.trail.push([o.x, o.y]); if (o.trail.length > 46) o.trail.shift(); }
      },
      paint(g) {
        if (s.mouse) { g.setLineDash([4, 7]); s.dot(c.x, c.y, Math.max(R + 14, near(s.mouse, c)), null, s.deep, 1.5); g.setLineDash([]); }
        s.dot(c.x, c.y, R, s.deep); s.dot(c.x - R * 0.3, c.y - R * 0.25, R * 0.3, 'rgb(255 255 255/.3)');
        for (const o of sats) { o.trail.forEach(([x, y], i) => s.dot(x, y, 2, s.deep, null, 0, i / 90)); s.dot(o.x, o.y, 6, '#fff', INK, 2.5); }
      },
    };
  },
};

const seen = new IntersectionObserver((all) => all.forEach((x) => { x.target.live = x.isIntersecting; if (x.isIntersecting) x.target.wake?.(); }));

export const toyHTML = (k, what) => `<div class="toy" data-toy="${k}"><button aria-label="${what}"><canvas></canvas></button><p class="hint" aria-live="off"></p></div>`;
export const TOY_LABELS = { bio: 'Divide a cell', chem: 'Flip the charge near the water molecules', env: 'Add fertilizer to the pond', psy: 'Stop the alarm', phy: 'Launch a satellite' };

export function mount(el, deep) {
  const button = el.querySelector('button'), canvas = el.querySelector('canvas'), note = el.querySelector('.hint'), g = canvas.getContext('2d');
  const s = {
    deep, mouse: null, w: 0, h: 0,
    hint(t) { if (touch.matches) t = t.replace('Click', 'Tap'); if (note.textContent !== t) note.textContent = t; },
    dot(x, y, r, fill, line, width = 2, alpha = 1) { g.globalAlpha = alpha; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } if (line) { g.strokeStyle = line; g.lineWidth = width; g.stroke(); } g.globalAlpha = 1; },
    text(t, x, y, size, color) { g.fillStyle = color; g.font = `700 ${size}px "Source Sans 3 Variable", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); },
  };
  let toy, last = 0, clock = 0, running = false;
  const size = () => {
    const w = button.clientWidth, h = button.clientHeight; if (!w || !h || (w === s.w && h === s.h)) return;
    const d = Math.min(2, devicePixelRatio || 1); s.w = w; s.h = h; canvas.width = w * d; canvas.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
    s.mouse = null; toy = KINDS[el.dataset.toy](s); toy.step(0.016, 0); paint();
  };
  const paint = () => { g.clearRect(0, 0, s.w, s.h); toy?.paint(g, clock); };
  let until = 0; // with reduced motion, a toy only moves for a moment after a click
  function frame(now) {
    if (!el.isConnected) { grow.disconnect(); seen.unobserve(el); running = false; return; }
    if (!el.live || document.hidden || (calm.matches && now > until)) { running = false; return; }
    const dt = Math.min(0.033, (now - last) / 1000 || 0.016); last = now; clock += dt;
    toy?.step(dt, clock); paint(); requestAnimationFrame(frame);
  }
  el.wake = () => { if (!running && toy) { running = true; last = performance.now(); requestAnimationFrame(frame); } };
  const at = (e) => { const b = canvas.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
  button.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { s.mouse = at(e); el.wake(); } });
  button.addEventListener('pointerleave', () => { s.mouse = null; });
  button.addEventListener('click', (e) => { if (!toy) return; toy.tap(e.detail ? at(e) : { x: s.w * (0.3 + Math.random() * 0.4), y: s.h * 0.25 }); until = performance.now() + 1500; el.wake(); });
  const grow = new ResizeObserver(() => { size(); if (el.live) el.wake(); }); grow.observe(button);
  size(); seen.observe(el);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) document.querySelectorAll('.toy').forEach((x) => x.live && x.wake?.()); });
