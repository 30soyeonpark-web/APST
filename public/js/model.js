// The model on the front page: one set of balls and sticks that rebuilds itself into
// a different shape for each course. Drag to turn it, tap to send a pulse through it.
import { sound } from './chime.js';

const TAU = Math.PI * 2, COUNT = 128;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lerp = (a, b, k) => a + (b - a) * k;

// Light and shade that turns a flat circle into a ball. Drawn once, then reused.
let shade = null;
export function ballShade() {
  if (shade) return shade;
  shade = document.createElement('canvas'); shade.width = shade.height = 128;
  const g = shade.getContext('2d');
  g.beginPath(); g.arc(64, 64, 64, 0, TAU); g.clip();
  const low = g.createRadialGradient(50, 44, 20, 64, 64, 66);
  low.addColorStop(0, 'rgb(20 24 30/0)'); low.addColorStop(0.6, 'rgb(20 24 30/.03)'); low.addColorStop(1, 'rgb(20 24 30/.24)');
  g.fillStyle = low; g.fillRect(0, 0, 128, 128);
  const high = g.createRadialGradient(44, 38, 0, 44, 38, 46);
  high.addColorStop(0, 'rgb(255 255 255/.62)'); high.addColorStop(0.35, 'rgb(255 255 255/.2)'); high.addColorStop(1, 'rgb(255 255 255/0)');
  g.fillStyle = high; g.fillRect(0, 0, 128, 128);
  return shade;
}

// Each shape gives its balls [x, y, z, size, color] and the pairs that a stick joins. Up is +y.
function dna() {
  const balls = [], sticks = [], n = 21, base = ['#8cc6e0', '#f6bd90', '#f0a6bc', '#b7a5e6'];
  for (let i = 0; i < n; i++) {
    const a = i * 0.52, y = (i / (n - 1) - 0.5) * 2.75, c = Math.cos(a), s = Math.sin(a), k = (i * 7 + (i >> 1)) % 4;
    balls.push([c * 0.62, y, s * 0.62, 0.1, '#1c5f45'], [-c * 0.62, y, -s * 0.62, 0.1, '#8fcdab'], [c * 0.22, y, s * 0.22, 0.075, base[k]], [-c * 0.22, y, -s * 0.22, 0.075, base[(k + 2) % 4]]);
    const j = i * 4; sticks.push([j, j + 2], [j + 2, j + 3], [j + 3, j + 1]); if (i) sticks.push([j - 4, j], [j - 3, j + 1]);
  }
  return { balls, sticks, tilt: 0.12, lean: 0.36 };
}
function salt() {
  const balls = [], sticks = [], at = (x, y, z) => x * 16 + y * 4 + z;
  for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) {
    const big = (x + y + z) % 2;
    balls.push([(x - 1.5) * 0.56, (y - 1.5) * 0.56, (z - 1.5) * 0.56, big ? 0.19 : 0.115, big ? '#b7a5e6' : '#4a3580']);
    if (x) sticks.push([at(x - 1, y, z), at(x, y, z)]); if (y) sticks.push([at(x, y - 1, z), at(x, y, z)]); if (z) sticks.push([at(x, y, z - 1), at(x, y, z)]);
  }
  return { balls, sticks, tilt: 0.42, lean: 0 };
}
function tree() {
  const balls = [], sticks = [], leaf = ['#8fcdab', '#a9d8a0', '#6fb893', '#8cc6e0'];
  const grow = (p, dir, len, level, from) => {
    const q = p.map((v, i) => v + dir[i] * len), me = balls.length, end = level === 4;
    balls.push([...q, end ? 0.15 + (me % 3) * 0.02 : 0.085 - level * 0.012, end ? leaf[me % 4] : '#12566e']); sticks.push([from, me]);
    if (end) return;
    const kids = level === 0 ? 4 : level === 3 ? 1 : 3;
    for (let i = 0; i < kids; i++) {
      const a = (i / kids) * TAU + level * 1.3 + me * 0.4, w = level === 3 ? 0.35 : 0.85;
      const d = [dir[0] * 0.75 + Math.cos(a) * w, dir[1] * 0.75 + 0.22, dir[2] * 0.75 + Math.sin(a) * w], m = Math.hypot(...d);
      grow(q, d.map((v) => v / m), len * (level === 0 ? 0.72 : 0.76), level + 1, me);
    }
  };
  balls.push([0, -1.4, 0, 0.12, '#12566e']); grow([0, -1.4, 0], [0, 1, 0], 0.95, 0, 0);
  return { balls, sticks, tilt: 0.1, lean: 0 };
}
function neuron() {
  const balls = [[-0.85, 0.35, 0, 0.3, '#f0a6bc']], sticks = [], add = (from, x, y, z, r, c) => { balls.push([x, y, z, r, c]); sticks.push([from, balls.length - 1]); return balls.length - 1; };
  for (let i = 0; i < 8; i++) { // dendrites
    const a = 0.75 + (i / 8) * 4.9, z = Math.sin(i * 2.4) * 0.55, x = Math.cos(a), y = Math.sin(a);
    const one = add(0, -0.85 + x * 0.52, 0.35 + y * 0.52, z * 0.5, 0.07, '#8a2f4d');
    for (const w of [-0.34, 0.34]) { const two = add(one, -0.85 + Math.cos(a + w) * 0.86, 0.35 + Math.sin(a + w) * 0.86, z + w * 0.4, 0.05, '#8a2f4d'); add(two, -0.85 + Math.cos(a + w * 1.35) * 1.1, 0.35 + Math.sin(a + w * 1.35) * 1.1, z * 1.3 + w * 0.7, 0.036, '#f0a6bc'); }
  }
  let last = 0;
  for (let i = 0; i < 9; i++) { const t = i / 8; last = add(last, -0.42 + t * 1.75, 0.2 - t * 0.62 + Math.sin(t * 5) * 0.09, Math.sin(t * 4) * 0.12, i % 2 ? 0.055 : 0.13, i % 2 ? '#8a2f4d' : '#f6bd90'); }
  for (let i = 0; i < 5; i++) { const a = -1.3 + i * 0.55, one = add(last, 1.33 + Math.cos(a) * 0.3, -0.5 + Math.sin(a) * 0.32, (i - 2) * 0.15, 0.05, '#8a2f4d'); add(one, 1.33 + Math.cos(a) * 0.52, -0.5 + Math.sin(a) * 0.56, (i - 2) * 0.26, 0.09, '#b7a5e6'); }
  return { balls, sticks, tilt: 0.1, lean: 0 };
}
// Fifteen pendulums, each a little shorter than the last. They drift out of step and back again.
function pendulums() {
  const balls = [], sticks = [], n = 15, tint = ['#f6bd90', '#f3a184', '#8f4312'];
  for (let i = 0; i < n; i++) { const z = (i / (n - 1) - 0.5) * 2.5; balls.push([0, 1.15, z, 0.045, '#8f4312'], [0, 0, z, 0.13, tint[i % 3]]); sticks.push([i * 2, i * 2 + 1]); if (i) sticks.push([i * 2 - 2, i * 2]); }
  const move = (t) => { for (let i = 0; i < n; i++) { const len = 2.15 - i * 0.085, a = 0.5 * Math.cos(TAU * t * (14 + i) / 36), b = balls[i * 2 + 1]; b[0] = Math.sin(a) * len; b[1] = 1.15 - Math.cos(a) * len; } };
  move(0);
  return { balls, sticks, move, tilt: 0.2, lean: 0, from: 0.95 };
}

export const MODELS = { bio: ['DNA', dna], chem: ['Salt crystal', salt], env: ['Tree', tree], psy: ['Neuron', neuron], phy: ['Pendulums', pendulums] };

export function mountModel(canvas, first) {
  const g = canvas.getContext('2d'), made = Object.fromEntries(Object.entries(MODELS).map(([k, [, f]]) => [k, f()]));
  const dots = Array.from({ length: COUNT }, () => ({ x: (Math.random() - 0.5) * 5, y: (Math.random() - 0.5) * 4, z: (Math.random() - 0.5) * 4, vx: 0, vy: 0, vz: 0, r: 0, c: [255, 255, 255], ox: 0, oy: 0, ovx: 0, ovy: 0, sx: 0, sy: 0, sz: 0, s: 1 }));
  let now = made[first], links = now.sticks, linkIn = 0, since = 0, clock = 0, w = 0, h = 0, unit = 1;
  let yaw = 0.5, pitch = now.tilt, lean = now.lean, spin = 0.28, drag = null, mouse = null, pulse = null, live = false, running = false, last = 0, until = 0;

  const size = () => {
    const d = Math.min(2, devicePixelRatio || 1); w = canvas.clientWidth; h = canvas.clientHeight; if (!w || !h) return;
    canvas.width = w * d; canvas.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); unit = Math.min(w / 3.7, h / 3.45);
    if (calm.matches) settle(); place(); paint();
  };
  const goal = (i) => { const m = now.balls, b = m[i % m.length]; return [b, i < m.length ? b[3] : 0]; };
  function settle() { dots.forEach((p, i) => { const [b, r] = goal(i); Object.assign(p, { x: b[0], y: b[1], z: b[2], r, c: rgb(b[4]) }); }); linkIn = 1; pitch = now.tilt; lean = now.lean; }
  function step(dt) {
    clock += dt; since += dt; now.move?.(clock);
    if (!drag) { spin += (0.28 - spin) * Math.min(1, 1.3 * dt); yaw += spin * dt; pitch += (now.tilt - pitch) * Math.min(1, 1.2 * dt); }
    lean += (now.lean - lean) * Math.min(1, 3 * dt);
    linkIn = Math.max(0, Math.min(1, (since - 0.45) / 0.5));
    dots.forEach((p, i) => {
      if (since < i * 0.0035) return;
      const [b, r] = goal(i), k = 52, f = now.move && since > 1.4 ? null : 10.5;
      if (f === null) { p.x = b[0]; p.y = b[1]; p.z = b[2]; p.vx = p.vy = p.vz = 0; } else {
        p.vx += ((b[0] - p.x) * k - p.vx * f) * dt; p.vy += ((b[1] - p.y) * k - p.vy * f) * dt; p.vz += ((b[2] - p.z) * k - p.vz * f) * dt;
        p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      }
      p.r += (r - p.r) * Math.min(1, 7 * dt); const c = rgb(b[4]), m = Math.min(1, 6 * dt); p.c = p.c.map((v, j) => lerp(v, c[j], m));
      // Balls lean away from the pointer and spring back.
      let fx = -p.ox * 90 - p.ovx * 11, fy = -p.oy * 90 - p.ovy * 11;
      if (mouse && !drag) { const dx = p.sx + p.ox - mouse.x, dy = p.sy + p.oy - mouse.y, d = Math.hypot(dx, dy) || 1; if (d < 85) { const q = (1 - d / 85) * 2600; fx += (dx / d) * q; fy += (dy / d) * q; } }
      p.ovx += fx * dt; p.ovy += fy * dt; p.ox += p.ovx * dt; p.oy += p.ovy * dt;
    });
    if (pulse && (pulse.t += dt) > 1.6) pulse = null;
  }
  function place() {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), cl = Math.cos(lean), sl = Math.sin(lean);
    for (const p of dots) {
      let x = p.x * cy + p.z * sy, z = -p.x * sy + p.z * cy, y = p.y * cp - z * sp; z = p.y * sp + z * cp;
      [x, y] = [x * cl - y * sl, x * sl + y * cl];
      p.s = 5.2 / (5.2 - z); p.sz = z; p.sx = w / 2 + x * unit * p.s; p.sy = h / 2 - y * unit * p.s;
    }
  }
  const glow = (p) => { if (!pulse) return 0; const d = Math.hypot(p.x - pulse.x, p.y - pulse.y, p.z - pulse.z), k = 1 - Math.abs(d - pulse.t * 2.6) / 0.42; return k > 0 ? k * k * (3 - 2 * k) : 0; };
  const fog = (c, z, light = 0) => { const k = Math.max(0, Math.min(0.62, (0.9 - z) * 0.27)) * (1 - light); return `rgb(${c.map((v) => Math.round(lerp(v, 255, k))).join(' ')})`; };
  function paint() {
    g.clearRect(0, 0, w, h);
    const all = [];
    for (const p of dots) if (p.r > 0.004) all.push([p.sz, p]);
    if (linkIn) for (const [a, b] of links) all.push([(dots[a].sz + dots[b].sz) / 2 - 0.04, dots[a], dots[b]]);
    all.sort((a, b) => a[0] - b[0]);
    g.lineCap = 'round';
    for (const [z, a, b] of all) {
      if (b) { g.globalAlpha = linkIn; g.strokeStyle = fog([139, 146, 153], z - 0.2); g.lineWidth = 0.034 * unit * a.s; g.beginPath(); g.moveTo(a.sx + a.ox, a.sy + a.oy); g.lineTo(b.sx + b.ox, b.sy + b.oy); g.stroke(); continue; }
      const lit = glow(a), r = a.r * unit * a.s * (1 + lit * 0.55), x = a.sx + a.ox, y = a.sy + a.oy;
      g.globalAlpha = 1; g.fillStyle = fog(a.c, z, lit); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.drawImage(ballShade(), x - r, y - r, r * 2, r * 2);
    }
    g.globalAlpha = 1;
  }
  function frame(t) {
    if (!live || document.hidden || (calm.matches && t > until && !drag)) { running = false; return; }
    const dt = Math.min(0.033, (t - last) / 1000 || 0.016); last = t;
    step(dt / 2); step(dt / 2); place(); paint(); requestAnimationFrame(frame);
  }
  const wake = () => { if (!running && live) { running = true; last = performance.now(); requestAnimationFrame(frame); } };
  const at = (e) => { const b = canvas.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };

  canvas.addEventListener('pointerdown', (e) => { if (e.button) return; const p = at(e); drag = { ...p, x0: p.x, y0: p.y, far: 0 }; canvas.setPointerCapture(e.pointerId); wake(); });
  canvas.addEventListener('pointermove', (e) => {
    const p = at(e); mouse = e.pointerType === 'mouse' ? p : null; wake();
    if (!drag) return;
    const dx = p.x - drag.x, dy = p.y - drag.y; yaw += dx * 0.009; pitch = Math.max(-1.2, Math.min(1.2, pitch + dy * 0.007)); spin = Math.max(-7, Math.min(7, dx * 0.4));
    drag.far = Math.max(drag.far, Math.hypot(p.x - drag.x0, p.y - drag.y0)); drag.x = p.x; drag.y = p.y;
  });
  const drop = (e) => {
    if (!drag) return; const tap = e.type === 'pointerup' && drag.far < 6, p = drag; drag = null; until = performance.now() + 1500;
    if (!tap) return;
    const near = dots.filter((d) => d.r > 0.01).reduce((a, d) => (Math.hypot(d.sx - p.x, d.sy - p.y) - d.sz * 4 < Math.hypot(a.sx - p.x, a.sy - p.y) - a.sz * 4 ? d : a));
    pulse = { x: near.x, y: near.y, z: near.z, t: 0 }; sound('tap', Math.round((1 - p.y / h) * 9)); wake();
  };
  canvas.addEventListener('pointerup', drop); canvas.addEventListener('pointercancel', drop);
  canvas.addEventListener('pointerleave', () => { mouse = null; });
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([x]) => { live = x.isIntersecting; wake(); }).observe(canvas);
  document.addEventListener('visibilitychange', wake);
  return (k) => {
    if (made[k] === now) return;
    now = made[k]; links = now.sticks; linkIn = 0; since = 0; pulse = null; if (now.from) yaw = now.from;
    if (calm.matches) { settle(); place(); paint(); } else wake();
  };
}
