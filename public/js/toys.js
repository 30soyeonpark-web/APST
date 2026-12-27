// One small science toy per course. Move the mouse over it, click it, or drag it.
import { sound } from './chime.js';
import { ballShade } from './model.js';

const INK = '#17191c', TAU = Math.PI * 2;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const touch = matchMedia('(hover: none)');
const near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const ease = (v) => { const k = clamp(v, 0, 1); return k * k * (3 - 2 * k); };

const KINDS = {
  // Click a cell to watch it divide: chromosomes line up, pull apart, and the cell pinches in two.
  bio(s) {
    const LONG = 2.6, room = () => clamp(Math.sqrt((s.w * s.floor) / cells.length) * 0.27, 13, 34);
    const cell = (x, y, r) => ({ x, y, r, vx: 0, vy: 0, turn: Math.random() * TAU, p: 0, a: 0 });
    let cells = [], told = null;
    const fresh = () => { cells = [[0.24, 0.36], [0.72, 0.3], [0.48, 0.74]].map(([x, y]) => cell(s.w * x, s.floor * y, 30)); };
    fresh(); s.hint('Click a cell to divide it');
    // The outline of two circles that blend into each other, found by walking out from the middle.
    const outline = (g, c, t) => {
      const q = ease((c.p - 0.42) / 0.58), R = c.r * (1 - 0.2 * q), gap = R * 1.05 * q, soft = c.r * 0.95 * Math.sin(Math.PI * Math.min(1, q * 1.02)) + 0.001;
      const inside = (x, y) => { const a = Math.hypot(x - gap, y) - R, b = Math.hypot(x + gap, y) - R, k = Math.max(soft - Math.abs(a - b), 0) / soft; return Math.min(a, b) - k * k * soft * 0.25 * (1 - q); };
      g.beginPath();
      for (let i = 0; i <= 56; i++) {
        const a = (i / 56) * TAU, cx = Math.cos(a), cy = Math.sin(a); let lo = 0, hi = c.r * 2.4;
        for (let n = 0; n < 11; n++) { const m = (lo + hi) / 2; if (inside(cx * m, cy * m) < 0) lo = m; else hi = m; }
        const r = lo * (1 + 0.018 * Math.sin(a * 3 + t * 1.7 + c.turn) + 0.014 * Math.sin(a * 5 - t * 1.3)); g.lineTo(cx * r, cy * r);
      }
      g.closePath(); return gap;
    };
    const strand = (g, x, y, a, l) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(-l * 0.18, -l); g.quadraticCurveTo(l * 0.3, 0, -l * 0.18, l); g.stroke(); g.restore(); };
    return {
      tap(p) {
        if (cells.length >= 12) { fresh(); told = null; s.hint('New dish. Click a cell to divide it'); return sound('tap', 0); }
        const free = cells.filter((c) => !c.p); if (!free.length) return;
        const c = free.reduce((a, b) => (near(b, p) - b.r < near(a, p) - a.r ? b : a)); c.p = 0.001; c.a = Math.random() * Math.PI; told = c; sound('tap', cells.length);
      },
      step(dt, t) {
        const goal = room();
        for (const c of [...cells]) {
          if (c.p) {
            c.p += dt / LONG;
            if (c === told) s.hint(c.p < 0.42 ? 'Copied chromosomes line up' : c.p < 0.7 ? 'The copies pull apart' : 'The cell pinches in two');
            if (c.p >= 1) {
              const R = c.r * 0.8; cells.splice(cells.indexOf(c), 1);
              for (const d of [1, -1]) { const n = cell(c.x + Math.cos(c.a) * R * 1.05 * d, c.y + Math.sin(c.a) * R * 1.05 * d, R); n.vx = Math.cos(c.a) * 26 * d; n.vy = Math.sin(c.a) * 26 * d; cells.push(n); }
              if (c === told) { s.hint(`${cells.length} cells with the same DNA`); sound('tap', cells.length + 1); }
              continue;
            }
          } else c.r += (goal - c.r) * 1.5 * dt;
          c.vx += Math.cos(t * 0.5 + c.turn) * 6 * dt; c.vy += Math.sin(t * 0.6 + c.turn) * 6 * dt;
          if (s.mouse) { const d = near(c, s.mouse); if (d < 90 && d > c.r) { c.vx += ((c.x - s.mouse.x) / d) * 60 * dt; c.vy += ((c.y - s.mouse.y) / d) * 60 * dt; } }
        }
        const wide = (c) => c.r * (1 + 0.6 * ease((c.p - 0.42) / 0.58));
        cells.forEach((c, i) => {
          for (const o of cells.slice(i + 1)) { const d = near(c, o) || 1, gap = wide(c) + wide(o) + 4 - d; if (gap > 0) { const k = Math.min(gap, 90 * dt) * 0.5, x = ((c.x - o.x) / d) * k, y = ((c.y - o.y) / d) * k; c.x += x; c.y += y; o.x -= x; o.y -= y; } }
          c.vx *= 1 - 1.5 * dt; c.vy *= 1 - 1.5 * dt; const m = wide(c) + 4; c.x = clamp(c.x + c.vx * dt, m, s.w - m); c.y = clamp(c.y + c.vy * dt, m, s.floor - m);
        });
      },
      paint(g, t) {
        g.lineCap = 'round';
        for (const c of cells) {
          const on = s.mouse && !c.p && near(c, s.mouse) < c.r;
          g.save(); g.translate(c.x, c.y); g.rotate(c.a);
          const gap = outline(g, c, t), skin = g.createRadialGradient(-c.r * 0.3, -c.r * 0.35, 0, 0, 0, c.r * 1.7);
          skin.addColorStop(0, 'rgb(255 255 255/.92)'); skin.addColorStop(1, 'rgb(255 255 255/.4)'); g.fillStyle = skin; g.fill(); g.strokeStyle = s.deep; g.lineWidth = on ? 3 : 2; g.stroke();
          const line = ease(c.p / 0.34), apart = ease((c.p - 0.42) / 0.36), back = ease((c.p - 0.84) / 0.16), R = c.r;
          for (const d of c.p > 0.42 ? [1, -1] : [1]) {
            const mid = d * (apart * R * 0.35 + gap * 0.92) * (c.p > 0.42 ? 1 : 0), shell = c.p ? Math.max(1 - line * 1.6, back) : 1;
            if (shell > 0) { g.globalAlpha = shell; s.dot(mid, 0, R * 0.5 * (back ? 0.85 : 1), 'rgb(255 255 255/.55)', s.deep, 1.3, shell); }
            g.globalAlpha = 1; g.strokeStyle = s.deep; g.lineWidth = clamp(R * 0.095, 1.6, 3);
            for (let i = 0; i < 4; i++) {
              const a = c.turn + i * 1.57 + t * 0.15 * (1 - line), far = R * (0.14 + 0.13 * ((i * 2) % 3) / 2), sx = Math.cos(a) * far, sy = Math.sin(a) * far, k = line * (1 - back), y = sy + ((i - 1.5) * R * 0.36 - sy) * k, x = mid + sx * (1 - k), l = R * 0.13 * (1 + 0.15 * k);
              strand(g, x + (c.p > 0.42 ? 0 : R * 0.055 * line), y, (a * 1.9 + i) * (1 - k), l); if (c.p && c.p <= 0.42) strand(g, x - R * 0.055 * line, y, Math.PI + a * (1 - k), l);
            }
          }
          g.restore();
        }
      },
    };
  },

  // Water drifts, forms hydrogen bonds, and gathers around the charge at the pointer.
  chem(s) {
    const n = clamp(Math.round((s.w * s.floor) / 3900), 11, 30), cols = Math.ceil(Math.sqrt((n * s.w) / s.floor)), OH = 13, all = [];
    for (let i = 0; i < n; i++) all.push({ x: (s.w * ((i % cols) + 0.5)) / cols, y: (s.floor * (((i / cols) | 0) + 0.5)) / Math.ceil(n / cols), a: Math.random() * TAU, vx: 0, vy: 0, va: 0, k: Math.random() * TAU });
    let plus = true, spot = { x: s.w / 2, y: s.floor / 2 }, ring = 9;
    const say = () => s.hint(plus ? 'Oxygen faces the + charge. Click to flip' : 'Hydrogen faces the − charge. Click to flip');
    const hs = (m) => [-0.91, 0.91].map((k) => ({ x: m.x + Math.cos(m.a + Math.PI + k) * OH, y: m.y + Math.sin(m.a + Math.PI + k) * OH }));
    say();
    return {
      tap() { plus = !plus; ring = 0; say(); sound('tap', plus ? 4 : 1); },
      step(dt, t) {
        ring += dt;
        const to = s.mouse ?? { x: s.w * (0.5 + 0.27 * Math.cos(t * 0.4)), y: s.floor * (0.5 + 0.22 * Math.sin(t * 0.63)) };
        spot.x += (to.x - spot.x) * Math.min(1, 7 * dt); spot.y += (clamp(to.y, 16, s.floor) - spot.y) * Math.min(1, 7 * dt);
        for (const m of all) {
          const d = near(m, spot) || 1, pull = clamp(1 - (d - 36) / 115, 0, 1), ux = (spot.x - m.x) / d, uy = (spot.y - m.y) / d;
          const f = d < 37 ? (d - 37) * 34 : pull * 95; m.vx += (ux * f + Math.cos(t * 0.8 + m.k) * 20) * dt; m.vy += (uy * f + Math.sin(t * 0.7 + m.k * 2) * 20) * dt;
          let turn = Math.atan2(uy, ux) + (plus ? 0 : Math.PI) - m.a; turn = Math.atan2(Math.sin(turn), Math.cos(turn));
          m.va += (turn * 62 * pull * pull + Math.sin(t * 0.5 + m.k * 3) * 2.5) * dt; m.va *= 1 - 5 * dt; m.a += m.va * dt;
          for (const o of all) if (o !== m) { const e = near(m, o) || 1; if (e < 44) { const p = (44 - e) * 13; m.vx += ((m.x - o.x) / e) * p * dt; m.vy += ((m.y - o.y) / e) * p * dt; } }
          m.vx *= 1 - 2.6 * dt; m.vy *= 1 - 2.6 * dt; m.x += m.vx * dt; m.y += m.vy * dt;
          if (m.x < 24) m.vx += (24 - m.x) * 22 * dt; if (m.x > s.w - 24) m.vx -= (m.x - s.w + 24) * 22 * dt; if (m.y < 24) m.vy += (24 - m.y) * 22 * dt; if (m.y > s.floor - 12) m.vy -= (m.y - s.floor + 12) * 22 * dt;
        }
      },
      paint(g) {
        g.strokeStyle = s.deep; g.lineWidth = 1.5; g.setLineDash([2, 4]);
        for (const m of all) for (const p of hs(m)) { let best = null, far = 36; for (const o of all) if (o !== m && near(p, o) < far) { far = near(p, o); best = o; } if (best) { g.globalAlpha = clamp((36 - far) / 12, 0, 0.75); g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(best.x, best.y); g.stroke(); } }
        g.setLineDash([]); g.globalAlpha = 1;
        for (const m of all) { for (const p of hs(m)) s.ball(p.x, p.y, 7.5, '#ffffff'); s.ball(m.x, m.y, 12, s.deep); }
        if (ring < 0.7) s.dot(spot.x, spot.y, 14 + ring * 75, null, INK, 1.5, 1 - ring / 0.7);
        s.ball(spot.x, spot.y, 14, INK); s.text(plus ? '+' : '−', spot.x, spot.y + 1, 19, '#fff');
      },
    };
  },

  // Fertilizer feeds algae. The algae block the light, oxygen falls, and the fish slow down.
  env(s) {
    const top = s.h * 0.3; let food = [], algae = [], bloom = 0, air = 1, bubbles = [];
    const fish = [0.2, 0.42, 0.62, 0.8, 0.34].map((x, i) => ({ x: s.w * x, y: 0, home: top + (s.floor - top) * (0.3 + ((i * 0.37) % 0.62)), way: i % 2 ? 1 : -1, face: i % 2 ? 1 : -1, r: 10 + (i % 3) * 2.2, k: i * 1.7, go: 1 }));
    for (const f of fish) f.y = f.home;
    const weed = Array.from({ length: Math.round(s.w / 24) }, (_, i) => ({ x: i * 24 + 8 + (i % 3) * 5, l: 16 + ((i * 13) % 24) })), wave = (x, t) => top + Math.sin(x * 0.035 + t * 1.3) * 2.4 + Math.sin(x * 0.013 - t * 0.8) * 2;
    const start = 'Click to add fertilizer'; let time = 0; s.hint(start);
    return {
      tap(p) { for (let i = 0; i < 9; i++) food.push({ x: clamp(p.x + (Math.random() - 0.5) * 80, 8, s.w - 8), y: Math.min(p.y, top - 14) - Math.random() * 26, v: 20 + Math.random() * 40 }); sound('drop', 0); },
      step(dt, t) {
        time = t;
        food = food.filter((f) => { f.v += 260 * dt; f.y += f.v * dt; if (f.y < wave(f.x, t)) return true; algae.push({ x: f.x, r: 0, age: 0, max: 8 + Math.random() * 11, k: Math.random() * TAU }); return false; });
        algae = algae.filter((a) => { a.age += dt; a.r += ((a.age < 8 ? a.max : 0) - a.r) * 1.2 * dt; return a.age < 13; }).slice(-60);
        bloom = Math.min(1, algae.reduce((sum, a) => sum + a.r * 2, 0) / s.w); air += ((1 - bloom * 0.9) - air) * 0.7 * dt;
        s.hint(air < 0.45 ? 'Low oxygen. The fish slow down' : bloom > 0.4 ? 'Algae block the light' : algae.length ? 'Algae start to grow' : air < 0.93 ? 'The oxygen is coming back' : start);
        if (air > 0.6 && Math.random() < dt * 1.6) bubbles.push({ x: weed[(Math.random() * weed.length) | 0].x, y: s.h - 18, r: 1.5 + Math.random() * 2 });
        bubbles = bubbles.filter((b) => { b.y -= 34 * dt; b.x += Math.sin(b.y * 0.1) * 8 * dt; return b.y > top + 5; });
        for (const f of fish) {
          f.go += ((0.12 + air * 0.88) - f.go) * 2 * dt; let speed = 40 * f.go;
          if (s.mouse && s.mouse.y > top && near(f, s.mouse) < 62) { f.way = Math.sign(f.x - s.mouse.x) || 1; speed *= 2.4; f.home = clamp(f.home + Math.sign(f.y - s.mouse.y) * 40 * dt, top + 24, s.floor - 6); }
          if (f.x < 26) f.way = 1; if (f.x > s.w - 26) f.way = -1; f.face += (f.way - f.face) * 5 * dt; f.x += f.face * speed * dt; f.y += (f.home - (1 - air) * (f.home - top - 26) * 0.5 + Math.sin(t * 1.2 + f.k) * 5 - f.y) * 1.6 * dt;
        }
      },
      paint(g) {
        const t = time, water = g.createLinearGradient(0, top, 0, s.h);
        s.dot(s.w * 0.84, top * 0.5, clamp(top * 0.24, 12, 22), '#fff3c4');
        water.addColorStop(0, 'rgb(255 255 255/.68)'); water.addColorStop(1, 'rgb(18 86 110/.26)');
        const pond = () => { g.beginPath(); g.moveTo(0, s.h); for (let x = 0; x <= s.w + 6; x += 6) g.lineTo(x, wave(x, t)); g.lineTo(s.w + 6, s.h); g.closePath(); };
        pond(); g.fillStyle = water; g.fill(); g.save(); pond(); g.clip();
        for (let i = 0; i < 4; i++) { const x = s.w * (0.2 + i * 0.24) + Math.sin(t * 0.3 + i) * 12; g.globalAlpha = 0.34 * (1 - bloom); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x, top - 6); g.lineTo(x + 20, top - 6); g.lineTo(x - 22, s.h); g.lineTo(x - 66, s.h); g.fill(); }
        g.globalAlpha = 0.42 * bloom; g.fillStyle = '#3c6e28'; g.fillRect(0, top - 6, s.w, s.h); g.globalAlpha = 1;
        g.lineCap = 'round'; g.lineWidth = 4; g.strokeStyle = '#4d8f72';
        for (const w of weed) { g.beginPath(); g.moveTo(w.x, s.h + 4); g.quadraticCurveTo(w.x + Math.sin(t * 0.9 + w.x) * 4, s.h - w.l * 0.6, w.x + Math.sin(t * 0.9 + w.x) * 9, s.h - w.l - 6); g.stroke(); }
        g.restore();
        for (const b of bubbles) s.dot(b.x, b.y, b.r, 'rgb(255 255 255/.6)', '#fff', 1);
        for (const f of fish) {
          const beat = Math.sin(t * (3 + 9 * f.go) + f.k) * 0.45, r = f.r, look = Math.abs(f.face) < 0.18 ? 0.18 * f.way : f.face;
          g.save(); g.translate(f.x, f.y); g.scale(look, 1); g.fillStyle = s.deep;
          g.beginPath(); g.moveTo(-r * 0.9, 0); g.quadraticCurveTo(-r * 1.5, -r * 0.3 + beat * r, -r * 2, -r * 0.72 + beat * r); g.quadraticCurveTo(-r * 1.65, beat * r * 0.6, -r * 2, r * 0.72 + beat * r); g.quadraticCurveTo(-r * 1.5, r * 0.3 + beat * r, -r * 0.9, 0); g.fill();
          g.beginPath(); g.moveTo(r * 1.35, 0); g.bezierCurveTo(r * 0.8, -r * 0.95, -r * 0.5, -r * 0.8, -r * 1.15, 0); g.bezierCurveTo(-r * 0.5, r * 0.8, r * 0.8, r * 0.95, r * 1.35, 0); g.fill();
          g.fillStyle = 'rgb(255 255 255/.3)'; g.beginPath(); g.ellipse(r * 0.1, r * 0.3, r * 0.75, r * 0.2, 0, 0, TAU); g.fill();
          g.restore(); s.dot(f.x + look * r * 0.78, f.y - r * 0.16, 1.7, '#fff');
        }
        for (const a of algae) { s.dot(a.x, wave(a.x, t) + 2, a.r, '#5d9a4c'); s.dot(a.x - a.r * 0.3, wave(a.x, t) - a.r * 0.25, a.r * 0.45, '#82b86d'); }
        for (const f of food) s.dot(f.x, f.y, 3, INK);
        s.text('Oxygen', 14, 16, 13, INK, 'left', 500); g.lineCap = 'round'; g.lineWidth = 6; g.strokeStyle = 'rgb(255 255 255/.6)'; g.beginPath(); g.moveTo(17, 31); g.lineTo(83, 31); g.stroke(); g.strokeStyle = air < 0.45 ? '#a3243b' : s.deep; g.beginPath(); g.moveTo(17, 31); g.lineTo(17 + 66 * clamp(air, 0.03, 1), 31); g.stroke();
      },
    };
  },

  // The seat belt chime. Buckling up takes the noise away, so people learn to buckle faster.
  psy(s) {
    let shut = false, slide = 0, speed = 0, wait = 0, heard = 0, waves = [], next = 0, times = [];
    const loud = 'Beep beep! Click to buckle up'; s.hint(loud);
    return {
      tap() {
        if (shut) return s.hint('Already quiet. Wait for the beep');
        shut = true; wait = 3.4; times = [...times, clamp(heard, 0.1, 9.9)].slice(-6); sound('hush');
        s.hint(times.length < 3 ? (times.at(-1) < 9 ? `The noise stopped after ${times.at(-1).toFixed(1)} s` : 'You took the noise away') : 'That’s negative reinforcement');
      },
      step(dt) {
        speed += ((shut ? 1 : 0) - slide) * 210 * dt; speed *= 1 - Math.min(0.9, 17 * dt); slide += speed * dt;
        waves = waves.map((v) => v + dt * 0.75).filter((v) => v < 1);
        if (shut) { wait -= dt; if (wait <= 0) { shut = false; heard = 0; next = 0; s.hint(loud); } return; }
        heard += dt; next -= dt; if (next <= 0) { next = 0.62; waves.push(0); }
      },
      paint(g, t) {
        const z = clamp(Math.min(s.w / 290, s.floor / 215), 0.75, 1.5), x = s.w * 0.5 + 34 * z, y = s.floor * 0.5 + 12 * z, on = !shut, shake = on && !calm.matches ? Math.sin(t * 44) * 0.9 : 0;
        for (const v of waves) s.dot(x, y, 30 * z + v * 105 * z, null, s.deep, 2, (1 - v) * 0.7);
        const away = (1 - slide) * 50 * z, a = -2.55, tx = x + Math.cos(a) * (32 * z + away), ty = y + Math.sin(a) * (32 * z + away);
        // The strap
        g.lineCap = 'butt'; const strap = (w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(-24, 26 * z); g.quadraticCurveTo(tx * 0.45, ty * 0.52, tx + Math.cos(a) * 18 * z, ty + Math.sin(a) * 18 * z); g.stroke(); };
        strap(30 * z, s.deep); g.setLineDash([5, 4]); g.globalAlpha = 0.45; strap(23 * z, '#fff'); g.globalAlpha = 1; g.setLineDash([]); strap(20.500 * z, s.deep);
        const box = (w, h, r, c, ox = 0) => { g.fillStyle = c; g.beginPath(); g.roundRect(ox - w / 2, -h / 2, w, h, r); g.fill(); };
        // The metal tongue
        g.save(); g.translate(tx, ty); g.rotate(a + Math.PI); box(20 * z, 40 * z, 5 * z, INK, -10 * z); g.fillStyle = '#c9ced3'; g.beginPath(); g.roundRect(-4 * z, -11 * z, 34 * z, 22 * z, 3 * z); g.fill(); g.fillStyle = '#8b9299'; g.fillRect(12 * z, -4 * z, 8 * z, 8 * z); g.restore();
        // The buckle
        g.save(); g.translate(x + shake, y); g.rotate(a + Math.PI); g.fillStyle = s.deep; g.fillRect(44 * z, -10 * z, s.w, 20 * z);
        box(62 * z, 44 * z, 8 * z, INK, 20 * z); g.fillStyle = 'rgb(255 255 255/.14)'; g.beginPath(); g.roundRect(-8 * z, -19 * z, 56 * z, 14 * z, 5 * z); g.fill(); box(20 * z, 30 * z, 4 * z, on ? '#d8425f' : '#a3243b', 32 * z);
        s.dot(8 * z, 0, 4 * z, on && Math.sin(t * 20) > -0.2 ? '#ffd76a' : '#5b6168'); g.restore();
        if (times.length) { const low = s.floor - 6; s.text('Your time', 14, low - 46, 13, INK, 'left', 500); const top = Math.max(1.5, ...times); times.forEach((v, i) => { const h = clamp((v / top) * 34, 3, 34); g.fillStyle = i === times.length - 1 ? s.deep : 'rgb(255 255 255/.65)'; g.beginPath(); g.roundRect(14 + i * 13, low - h, 9, h, 2.5); g.fill(); }); }
      },
    };
  },

  // Drag to aim a satellite and let go. Gravity does the rest: orbit, crash or escape.
  phy(s) {
    const c = { x: s.w / 2, y: s.floor * 0.5 + 6 }, R = clamp(s.floor * 0.14, 20, 40), GM = 1650 * R * R / 9; let sats = [], bits = [];
    const stars = Array.from({ length: 22 }, (_, i) => [((i * 97) % 100) / 100 * s.w, ((i * 61) % 100) / 100 * s.h, 0.8 + (i % 3) * 0.5]);
    const pull = (o, dt) => { const dx = c.x - o.x, dy = c.y - o.y, r = Math.hypot(dx, dy) || 1, f = GM / (r * r * r); o.vx += dx * f * dt; o.vy += dy * f * dt; o.x += o.vx * dt; o.y += o.vy * dt; return Math.hypot(c.x - o.x, c.y - o.y); };
    const add = (o) => { sats = [...sats, { ...o, trail: [] }].slice(-4); };
    const orbit = (p) => { const dx = p.x - c.x, dy = p.y - c.y, r = clamp(Math.hypot(dx, dy), R * 1.55, s.floor * 0.47), a = Math.atan2(dy, dx), v = Math.sqrt(GM / r); add({ x: c.x + Math.cos(a) * r, y: c.y + Math.sin(a) * r, vx: -Math.sin(a) * v, vy: Math.cos(a) * v }); return r; };
    const aim = (a, b) => ({ x: a.x, y: a.y, vx: (b.x - a.x) * 1.7, vy: (b.y - a.y) * 1.7 });
    const arrow = (g, x, y, dx, dy, color) => { const l = Math.hypot(dx, dy); if (l < 4) return; const a = Math.atan2(dy, dx); g.strokeStyle = g.fillStyle = color; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx, y + dy); g.stroke(); g.beginPath(); g.moveTo(x + dx + Math.cos(a) * 5, y + dy + Math.sin(a) * 5); for (const k of [2.4, -2.4]) g.lineTo(x + dx + Math.cos(a + k) * 6, y + dy + Math.sin(a + k) * 6); g.fill(); };
    orbit({ x: c.x + s.floor * 0.4, y: c.y });
    s.hint(touch.matches ? 'Tap to launch a satellite' : 'Drag to aim, let go to launch');
    return {
      tap(p) { const r = orbit(p); s.hint(r < s.floor * 0.32 ? 'Close orbit, so it moves fast' : 'Wide orbit, so it moves slowly'); sound('tap', r < s.floor * 0.32 ? 5 : 1); },
      fling(a, b) { add(aim(a, b)); s.hint('Gravity bends the path'); sound('tap', 3); },
      step(dt) {
        for (const o of [...sats]) {
          let r = 0; for (let k = 0; k < 6; k++) { r = pull(o, dt / 6); if (r < R + 3) break; }
          o.trail.push([o.x, o.y]); if (o.trail.length > 70) o.trail.shift();
          if (r < R + 3) { for (let i = 0; i < 12; i++) { const a = Math.atan2(o.y - c.y, o.x - c.x) + (Math.random() - 0.5) * 2.2, v = 30 + Math.random() * 70; bits.push({ x: o.x, y: o.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1 }); } sats.splice(sats.indexOf(o), 1); s.hint('Too slow sideways, so it fell in'); } else if (r > s.w * 1.4 + s.h) { sats.splice(sats.indexOf(o), 1); s.hint('Fast enough to escape'); }
        }
        bits = bits.filter((b) => { b.x += b.vx * dt; b.y += b.vy * dt; b.life -= 1.5 * dt; return b.life > 0; });
      },
      paint(g, t) {
        for (const [x, y, r] of stars) s.dot(x, y, r, '#fff', null, 0, 0.75);
        for (const k of [1.5, 1.95]) s.dot(c.x, c.y, R * k, 'rgb(255 255 255/.16)');
        s.ball(c.x, c.y, R, '#b5602a'); g.save(); g.beginPath(); g.arc(c.x, c.y, R, 0, TAU); g.clip(); g.strokeStyle = 'rgb(90 38 8/.3)'; g.lineWidth = R * 0.17; for (const k of [-0.45, 0.05, 0.5]) { g.beginPath(); for (let x = -R; x <= R; x += 4) g.lineTo(c.x + x, c.y + k * R + Math.sin(x * 0.12 + t * 0.7 + k * 9) * R * 0.05 + (x * x) / (R * 7)); g.stroke(); } g.restore();
        for (const o of sats) { g.lineCap = 'round'; for (let i = 1; i < o.trail.length; i++) { g.globalAlpha = (i / o.trail.length) * 0.75; g.strokeStyle = s.deep; g.lineWidth = 1 + (i / o.trail.length) * 1.6; g.beginPath(); g.moveTo(...o.trail[i - 1]); g.lineTo(...o.trail[i]); g.stroke(); } g.globalAlpha = 1; }
        const o = sats.at(-1); if (o) { arrow(g, o.x, o.y, o.vx * 0.2, o.vy * 0.2, INK); const d = near(o, c); arrow(g, o.x, o.y, ((c.x - o.x) / d) * 20, ((c.y - o.y) / d) * 20, '#fff'); }
        for (const q of sats) { const a = Math.atan2(q.vy, q.vx); g.save(); g.translate(q.x, q.y); g.rotate(a); g.fillStyle = s.deep; g.fillRect(-2.5, -11, 5, 22); g.restore(); s.ball(q.x, q.y, 5, '#ffffff'); }
        for (const b of bits) s.dot(b.x, b.y, 2.2, s.deep, null, 0, b.life);
        if (s.press && s.mouse && near(s.press, s.mouse) > 10) { const p = aim(s.press, s.mouse); arrow(g, p.x, p.y, s.mouse.x - s.press.x, s.mouse.y - s.press.y, INK); for (let i = 1; i < 150; i++) { if (pull(p, 0.018) < R) break; if (i % 5 === 0) s.dot(p.x, p.y, 1.8, INK, null, 0, 1 - i / 170); } s.ball(s.press.x, s.press.y, 5, '#ffffff'); }
      },
    };
  },

  // Field lines around charges. Click to add a charge; each one bends the arrows around it.
  phyem(s) {
    let q = [{ x: s.w * 0.36, y: s.floor * 0.5, v: 1 }, { x: s.w * 0.64, y: s.floor * 0.5, v: -1 }], next = 1;
    s.hint('Click to add a charge');
    return {
      tap(p) { q = [...q, { x: p.x, y: clamp(p.y, 16, s.floor), v: next }].slice(-5); s.hint(next > 0 ? 'Arrows point away from positive' : 'Arrows point toward negative'); sound('tap', next > 0 ? 5 : 1); next = -next; },
      step() {},
      paint(g, t) {
        const gap = clamp(s.w / 15, 22, 34), all = s.mouse ? [...q, { ...s.mouse, v: next }] : q;
        for (let x = gap / 2; x < s.w; x += gap) for (let y = gap / 2; y < s.h; y += gap) {
          let ex = 0, ey = 0; for (const c of all) { const dx = x - c.x, dy = y - c.y, r = Math.hypot(dx, dy) + 6; ex += (c.v * dx) / r ** 3; ey += (c.v * dy) / r ** 3; }
          const m = Math.hypot(ex, ey) || 1, a = Math.atan2(ey, ex), l = gap * 0.34, k = clamp(m * 2600, 0.14, 0.95);
          g.save(); g.translate(x, y); g.rotate(a); g.globalAlpha = k; g.strokeStyle = s.deep; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(-l, 0); g.lineTo(l, 0); g.moveTo(l - 4, -3.5); g.lineTo(l, 0); g.lineTo(l - 4, 3.5); g.stroke(); g.restore();
        }
        for (const c of all) { const r = 15 + Math.sin(t * 2 + c.x) * 0.6; s.ball(c.x, c.y, r, c.v > 0 ? '#c2574a' : '#3d7ea6'); s.text(c.v > 0 ? '+' : '−', c.x, c.y + 1, 19, '#fff'); }
      },
    };
  },
};
// Every course opens with a toy. Some physics courses share one.
export const TOY_OF = (k) => { const t = { phy2: 'phyem', phycm: 'phy' }[k] ?? k; return [t, TOY_LABELS[t]]; };

const seen = new IntersectionObserver((all) => all.forEach((x) => { x.target.live = x.isIntersecting; if (x.isIntersecting) x.target.wake?.(); }));

export const toyHTML = (k, what) => `<div class="toy" data-toy="${k}"><button aria-label="${what}"><canvas></canvas></button><p class="hint" aria-live="off"></p></div>`;
export const TOY_LABELS = { bio: 'Divide a cell', chem: 'Flip the charge near the water molecules', env: 'Add fertilizer to the pond', psy: 'Buckle the seat belt', phy: 'Launch a satellite', phyem: 'Add an electric charge' };

export function mount(el, deep) {
  const button = el.querySelector('button'), canvas = el.querySelector('canvas'), note = el.querySelector('.hint'), g = canvas.getContext('2d');
  const s = {
    deep, mouse: null, press: null, w: 0, h: 0, floor: 0, // floor: where the caption starts
    ball(x, y, r, color) { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.drawImage(ballShade(), x - r, y - r, r * 2, r * 2); },
    hint(t) { if (touch.matches) t = t.replace('Click', 'Tap'); if (note.textContent !== t) note.textContent = t; },
    dot(x, y, r, fill, line, width = 2, alpha = 1) { g.globalAlpha = alpha; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } if (line) { g.strokeStyle = line; g.lineWidth = width; g.stroke(); } g.globalAlpha = 1; },
    text(t, x, y, size, color, align = 'center', weight = 650) { g.fillStyle = color; g.font = `${weight} ${size}px "Source Sans 3 Variable", sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(t, x, y); },
  };
  let toy, last = 0, clock = 0, running = false;
  const size = () => {
    const w = button.clientWidth, h = button.clientHeight; if (!w || !h || (w === s.w && h === s.h)) return;
    const d = Math.min(2, devicePixelRatio || 1); s.w = w; s.h = h; s.floor = h - 48; canvas.width = w * d; canvas.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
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
  button.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && !e.button) s.press = at(e); });
  button.addEventListener('pointerleave', () => { s.mouse = s.press = null; });
  button.addEventListener('click', (e) => {
    if (!toy) return; const p = e.detail ? at(e) : { x: s.w * (0.3 + Math.random() * 0.4), y: s.h * 0.25 }, from = s.press; s.press = null;
    if (toy.fling && from && near(from, p) > 10) toy.fling(from, p); else toy.tap(p);
    until = performance.now() + 3000; el.wake();
  });
  const grow = new ResizeObserver(() => { size(); if (el.live) el.wake(); }); grow.observe(button);
  size(); seen.observe(el);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) document.querySelectorAll('.toy').forEach((x) => x.live && x.wake?.()); });
