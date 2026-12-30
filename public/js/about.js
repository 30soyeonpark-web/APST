// The About page. The logo comes apart as the student scrolls, and each piece explains one part of the site with something to try.
import { SUBJECTS } from './content.js';
import { icon, logo, mark } from './art.js';
import { sound } from './chime.js';
import { PENS } from './notes.js';
import { pastOf } from './past.js';
import { burst } from './play.js';
import { both, between, mountRing, spin, turn, MID } from './ring.js';
import { plan } from './study.js';

const KEYS = ['bio', 'chem', 'env', 'psy', 'phy'], L = 'ABCD', plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const nice = (d) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
const total = Object.values(SUBJECTS).reduce((n, s) => n + s.units.reduce((m, u) => m + u.topics.length, 0), 0), real = Object.keys(SUBJECTS).reduce((n, k) => n + pastOf(k).length, 0);

/* ---------- What the five pieces are ---------- */
const PARTS = [
  { icon: 'book', name: 'Course outline', where: 'in one long PDF per course', title: 'The outline becomes lessons', text: `The College Board’s outline is written for teachers. APST turns it into ${total} short pages, one per topic, each with the main idea, a picture, key words and worked examples.` },
  { icon: 'quiz', name: 'Scoring guides', where: 'in a separate PDF for each exam', title: 'Every answer has a reason', text: 'Practice questions keep the answer hidden until you want it. Cross out what you know is wrong, then choose.' },
  { icon: 'frq', name: 'Past questions', where: 'in a different file for each year', title: `${real} real exam questions, sorted`, text: 'Pick a course, unit and year. The question opens in the College Board’s own PDF, with its scoring guide beside it.' },
  { icon: 'bars', name: 'Score data', where: 'on a statistics page', title: 'How students really scored', text: 'Each dot is 1 out of every 100 students who took the exam in 2026.' },
  { icon: 'info', name: 'Exam dates', where: 'on a calendar page', title: 'The date becomes a plan', text: 'Move the slider to the week you’d start. APST splits up the topics and leaves time at the end for mock exams.' },
];
const BARS = '<svg width="256" height="256" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20H20M6.500 16V11M12 16V5M17.500 16V8.500"/></svg>';
const art = (p) => (p.icon === 'bars' ? BARS : icon(p.icon, 256, '#000')).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');

/* ---------- The five toys: what they show, and what a click does ---------- */
const LINES = ['Enzymes are proteins that speed up reactions.', 'The substrate fits into the active site.', 'Enzymes lower the activation energy.', 'They don’t change ΔG, so don’t say they add energy.', 'On the exam, name what changed and say why.'], OURS = [1, 0, 2, 3, 4];
const ASK = { q: 'Why is carbon dioxide, CO₂, a nonpolar molecule?', a: 1, options: [['Its bonds are nonpolar', 'Oxygen pulls harder on the shared electrons than carbon does, so each bond is polar.'], ['Its bond dipoles cancel', 'Both bonds are polar, but CO₂ is linear, so they pull equally in opposite directions.'], ['It has no lone pairs', 'Each oxygen has two lone pairs.'], ['It has a bent shape', 'CO₂ is linear. Water is the bent one, and that’s why water is polar.']] };
// 100 dots from five percentages, so the counts always add up to 100.
export function dots(scores) { const n = scores.slice(0, 5).map(Math.floor), left = 100 - n.reduce((a, b) => a + b, 0); scores.slice(0, 5).map((v, i) => [v - n[i], i]).sort((a, b) => b[0] - a[0]).slice(0, left).forEach(([, i]) => n[i]++); return n; }
const chips = (act, on) => `<div class="chips" role="group" aria-label="Course">${Object.entries(SUBJECTS).map(([k, s]) => `<button data-do="${act}" data-k="${k}" aria-pressed="${k === on}" style="--p:${s.pastel}">${esc(s.short)}</button>`).join('')}</div>`;
const TINTS = [PENS[0], PENS[1], PENS[2], PENS[4], PENS[3]].map((p) => p.color); // scores 5 to 1

function toys(root) {
  const at = { pen: 0, lines: [], out: [], pick: -1, k: 'env', q: null, score: Object.keys(SUBJECTS)[Math.floor(Math.random() * 8)], plan: Object.keys(SUBJECTS)[Math.floor(Math.random() * 8)], start: 0 }, box = (i) => root.querySelector(`.toybox[data-i="${i}"]`);
  const draw = [
    () => `<div class="penrow" role="group" aria-label="Highlighter colors">${PENS.map((p, i) => `<button data-do="pen" data-n="${i}" aria-pressed="${at.pen === i}" style="--h:${p.color}"><i></i>${p.name}</button>`).join('')}</div>
      <p class="lines">${LINES.map((t, i) => `<button data-do="line" data-n="${i}" ${at.lines[i] === undefined ? '' : `class="on" style="--h:${PENS[at.lines[i]].soft}"`} aria-pressed="${at.lines[i] !== undefined}">${t}</button>`).join(' ')}</p>
      <div class="row"><button class="btn line" data-do="ours">${at.lines.filter((x) => x !== undefined).length === 5 ? 'Clear the colors' : 'Show how APST colors it'}</button><a href="#learn/bio/3.1">Open this lesson</a></div>`,
    () => `<p class="ask1">${ASK.q}</p><ul class="cross">${ASK.options.map(([t], i) => `<li class="${at.out.includes(i) ? 'gone' : ''} ${at.pick >= 0 && i === ASK.a ? 'good' : at.pick === i ? 'bad' : ''}"><button data-do="answer" data-n="${i}" ${at.pick >= 0 ? 'disabled' : ''}><b>${L[i]}</b><span>${t}</span></button><button class="x" data-do="cross" data-n="${i}" aria-pressed="${at.out.includes(i)}" aria-label="Cross out ${L[i]}" ${at.pick >= 0 ? 'disabled' : ''}>${icon('no', 20)}</button></li>`).join('')}</ul>
      <div class="row" role="status">${at.pick < 0 ? '<span>Tap the ✕ to cross a choice out.</span>' : `<span><b>${at.pick === ASK.a ? 'Right.' : `Not quite. It’s ${L[ASK.a]}.`}</b> ${ASK.options[at.pick][1]}${at.pick === ASK.a ? '' : ` ${ASK.options[ASK.a][1]}`}</span><button class="link" data-do="again">Try again</button>`}</div>`,
    () => `${chips('course', at.k)}<div class="reel"><div class="strip">${(at.strip ?? [pastOf(at.k)[0]]).map((q) => `<div><b>${esc(q.label)}</b><span>${esc(q.about)}</span></div>`).join('')}</div></div>
      <div class="row"><button class="btn" data-do="draw">${at.q ? 'Pick another' : 'Pick one for me'}</button>${at.q ? `<a href="${esc(at.q.open)}" target="_blank" rel="noopener">Open the question</a><a href="${esc(at.q.key)}" target="_blank" rel="noopener">Scoring guide</a>` : `<span>${plural(pastOf(at.k).length, 'question')} in ${esc(SUBJECTS[at.k].short)}</span>`}</div>`,
    () => { const s = SUBJECTS[at.score], n = dots(s.scores); return `${chips('score', at.score)}<div class="hundred" aria-hidden="true">${n.flatMap((c, i) => Array(c).fill(i)).map((c, i) => `<i style="--h:${TINTS[c]};--d:${i * 6}ms"></i>`).join('')}</div>
      <ul class="key5">${n.map((c, i) => `<li><i style="--h:${TINTS[i]}"></i><b>${5 - i}</b>${c}</li>`).join('')}</ul><div class="row"><span role="status">In ${esc(s.name)}, about <b>${n[0] + n[1] + n[2]} of 100</b> got a 3 or higher.</span><a href="#exams/${at.score}">See the exam</a></div>`; },
    () => { const p = weeks(at.plan, at.start); return `${chips('plan', at.plan)}${p ? `<label class="slide"><span>Start the week of <b>${p.from}</b></span><input type="range" data-do="start" min="0" max="${p.max}" value="${at.start}" aria-valuetext="${p.from}"></label><div class="bars1" aria-hidden="true">${p.bars}</div><div class="row"><span role="status">${p.text}</span></div>` : '<p>The 2027 exam has passed. New dates come out each year.</p>'}`; },
  ];
  const show = (i) => { const el = box(i), b = document.activeElement, keep = el.contains(b) ? [b.dataset.do, b.dataset.n ?? b.dataset.k] : null; el.innerHTML = draw[i](); const on = el.querySelector('.chips [aria-pressed=true]'); if (on) on.parentElement.scrollLeft = on.offsetLeft - 60; if (keep) [...el.querySelectorAll(`[data-do="${keep[0]}"]`)].find((x) => (x.dataset.n ?? x.dataset.k) === keep[1])?.focus({ preventScroll: true }); };
  const does = {
    pen(b) { at.pen = Number(b.dataset.n); sound('tap', at.pen + 2); show(0); },
    line(b) { const i = Number(b.dataset.n); at.lines[i] = at.lines[i] === at.pen ? undefined : at.pen; sound(at.lines[i] === undefined ? 'tap' : 'swipe', at.pen + 2); show(0); box(0).querySelectorAll('.lines button')[i].classList.add('fresh'); },
    ours() { const full = at.lines.filter((x) => x !== undefined).length === 5; at.lines = full ? [] : [...OURS]; sound(full ? 'tap' : 'swipe', 5); show(0); if (!full) box(0).querySelectorAll('.lines button').forEach((x, i) => { x.classList.add('fresh'); x.style.animationDelay = `${i * 0.12}s`; }); },
    cross(b) { const i = Number(b.dataset.n); at.out = at.out.includes(i) ? at.out.filter((x) => x !== i) : [...at.out, i]; sound('tap', 6 - at.out.length); show(1); },
    answer(b) { at.pick = Number(b.dataset.n); sound(at.pick === ASK.a ? 'right' : 'wrong'); show(1); if (at.pick === ASK.a) burst(box(1).querySelector('.good'), 18); },
    again() { at.pick = -1; at.out = []; sound('flip'); show(1); },
    course(b) { at.k = b.dataset.k; at.q = at.strip = null; sound('tap', 4); show(2); },
    draw() {
      const all = pastOf(at.k).filter((q) => q.kind === 'frq' && q !== at.q), pick = () => all[Math.floor(Math.random() * all.length)], from = at.q ?? pastOf(at.k)[0]; at.q = pick(); at.strip = [from, ...Array.from({ length: 9 }, pick), at.q]; sound('page'); show(2);
      const s = box(2).querySelector('.strip'); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) s.animate([{ transform: 'none' }, { transform: 'translateY(calc(var(--one) * -10))' }], { duration: 1300, easing: 'cubic-bezier(.12,.75,.15,1.02)' }).finished.then(() => sound('tap', 7)).catch(() => {}); s.style.transform = 'translateY(calc(var(--one) * -10))';
    },
    score(b) { at.score = b.dataset.k; sound('swipe', 5); show(3); },
    plan(b) { at.plan = b.dataset.k; at.start = 0; sound('tap', 5); show(4); },
    start(b) { const v = Number(b.value); if (v === at.start) return; at.start = v; const p = weeks(at.plan, v), el = box(4); el.querySelector('.slide span b').textContent = p.from; b.setAttribute('aria-valuetext', p.from); el.querySelector('.bars1').innerHTML = p.bars; el.querySelector('[role=status]').innerHTML = p.text; sound('tap', 10 - v); },
  };
  draw.forEach((_, i) => show(i));
  root.addEventListener('click', (e) => { const b = e.target.closest('button[data-do]'); if (b) does[b.dataset.do](b); });
  root.addEventListener('input', (e) => { if (e.target.dataset.do) does[e.target.dataset.do](e.target); });
}
// The plan if the student starts some weeks from now, as columns from this week to exam week.
function weeks(k, start) {
  const s = SUBJECTS[k], topics = s.units.flatMap((u) => u.topics.map((t) => t.id)), now = new Date(), whole = plan({ exam: s.exam.date, topics, done: [], now }); if (!whole) return null;
  const max = Math.max(0, whole.weeks.length - 3), from = new Date(now.getFullYear(), now.getMonth(), now.getDate() + start * 7), p = plan({ exam: s.exam.date, topics, done: [], now: from }), learn = p.weeks.filter((w) => w.ids.length), most = Math.max(...learn.map((w) => w.ids.length)), rest = p.weeks.length - learn.length, monday = new Date(`${p.weeks[0].from}T12:00:00`);
  const bars = [...Array(start).fill('<i class="off"></i>'), ...p.weeks.map((w) => (w.ids.length ? `<i style="height:${Math.max(16, Math.min(100, (w.ids.length / 16) * 100))}%"></i>` : '<i class="rest"></i>'))].join('');
  return { max, bars, from: start ? nice(monday) : `${nice(monday)}, this week`, text: `<b>${plural(most, 'topic')} a week</b>${learn.length > 1 ? ` for ${plural(learn.length, 'week')}` : ''}, then ${plural(rest, 'week')} for mock exams and review. The exam is ${nice(new Date(`${s.exam.date}T12:00:00`))}.` };
}

/* ---------- The page ---------- */
const still = (i = -1) => `<span class="still" ${i < 0 ? '' : `data-i="${i}"`}>${mark(220)}</span>`;
export const aboutHTML = (again) => `<div class="story"><canvas aria-hidden="true"></canvas>
  <nav class="storybar" aria-label="About"><a href="#welcome" aria-label="APST front page">${logo()}</a><div class="stops">${PARTS.map((p, i) => `<button data-to="${i + 2}" style="--h:${SUBJECTS[KEYS[i]].pastel}" aria-label="${p.title}"></button>`).join('')}</div><div class="enter"><button class="speaker" data-a="sound" aria-label="Sound"></button><button class="btn" data-a="start">${again ? 'Back to studying' : 'Choose a course'}</button></div></nav>
  <section class="act open"><div><h1 tabindex="-1">Everything for your AP science exam, put together</h1><p>APST is a free study guide for all eight AP science exams. Scroll down to take the logo apart and see what each piece does, or pull one off yourself.</p><button class="btn lg line" data-to="1">Take it apart ${icon('down', 20)}</button></div><div class="spot">${still()}</div></section>
  <section class="act apart"><div class="mid"><h2>It’s all free online, but it’s in pieces</h2><p>The College Board shares everything you need for the exam. You just have to find it first.</p></div>${PARTS.map((p, i) => `<button class="bit b${i}" data-to="${i + 2}"><span class="spot">${still(i)}</span><b>${p.name}</b><span>${p.where}</span></button>`).join('')}</section>
  ${PARTS.map((p, i) => `<section class="act scene ${i % 2 ? 'flip' : ''}" style="--p:${SUBJECTS[KEYS[i]].pastel};--c:${SUBJECTS[KEYS[i]].color}"><div class="spot">${still(i)}</div><div class="say"><h2>${p.title}</h2><p>${p.text}</p><div class="toybox" data-i="${i}"></div></div></section>`).join('')}
  <section class="act fin"><div class="spot">${still()}</div><h2>Five pieces, one place</h2><p>It’s free, with no ads and no tracking.</p><button class="btn lg" data-a="start">${again ? 'Back to studying' : 'Choose a course'}</button></section>
  <section class="fair"><div><h2>How far to trust it</h2><p>The units, topics, exam dates and score data come straight from the College Board. The explanations and practice questions were written for APST with the help of AI, to match those topics. The College Board hasn’t reviewed them. If something doesn’t match your teacher or textbook, trust them first.</p></div><div><h2>Official practice</h2><p>Before the exam, also use the College Board’s own material: <a href="https://bluebook.collegeboard.org/students/practice" target="_blank" rel="noopener">practice in Bluebook</a>, and past free-response questions with scoring guidelines, linked on every practice page.</p></div><div><h2>Trademarks</h2><p>AP® and Advanced Placement® are trademarks registered by the College Board, which is not affiliated with, and does not endorse, this site.</p></div></section></div>`;

const WALL = [-190, -50, -170, -170, -170, -170, -170, -150]; // how far behind the pieces their shadows fall
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), smooth = (t) => t * t * (3 - 2 * t), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const home = (i) => turn(0, 0, 1, -((i + 0.5) * Math.PI * 2) / 5); // where piece i sits in the ring

export function mountAbout(root) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, acts = [...root.querySelectorAll('.act')], apart = [...root.querySelectorAll('.bit .spot')], stops = [...root.querySelectorAll('.stops button')];
  toys(root);
  const white = [1, 1, 1], tint = [white, hex('#f1f3f3'), ...KEYS.map((k) => mix(white, hex(SUBJECTS[k].pastel), 0.42)), white];
  let spots = [], mids = [], k = 0, f = 0, px = 0, py = 0, tx = 0, ty = 0, whole = false, held = null;
  const rect = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + scrollY + r.height / 2, r: Math.min(r.width, r.height) / 2 }; };
  // The scroll position of each stop (a section taller than the window stops at its top), and the middle of each place a piece can be.
  function measure() { spots = acts.map((a, i) => (i === 1 ? apart.map(rect) : rect(a.querySelector('.spot')))); mids = acts.map((a) => { const r = a.getBoundingClientRect(); return Math.max(0, r.top + scrollY + (innerWidth <= 900 && r.height > innerHeight - 70 ? -62 : r.height / 2 - innerHeight / 2)); }); mids[0] = 0; scrolled(); }
  function scrolled() {
    let i = 0; while (i < mids.length - 1 && scrollY >= mids[i + 1]) i++;
    k = i; f = i === mids.length - 1 ? 0 : smooth(clamp(((scrollY - mids[i]) / (mids[i + 1] - mids[i]) - 0.22) / 0.56, 0, 1));
    const bg = mix(tint[k], tint[Math.min(k + 1, 7)], f); root.style.setProperty('--bg', `rgb(${bg.map((v) => Math.round(v * 255)).join(' ')})`);
    const now = f > 0.5 ? k + 1 : k; stops.forEach((b, j) => { b.classList.toggle('got', now >= j + 2); b.toggleAttribute('aria-current', now === j + 2); }); root.dataset.now = now;
    ring?.back(bg); ring?.depth(WALL[k] + (WALL[Math.min(k + 1, 7)] - WALL[k]) * f); ring?.wake();
    if (now === 7 && f > 0.96 || k === 7) { if (!whole) { whole = true; burst(acts[7].querySelector('.spot'), 40); [0, 1, 2, 3, 4].forEach((j) => setTimeout(() => ring?.hop(j, 0.5), j * 60)); } } else if (now < 6) whole = false;
  }
  // Where piece i belongs on stop n.
  const look = (t) => both(turn(1, 0, 0, py * 0.16), turn(0, 1, 0, px * 0.26 + (calm ? 0 : Math.sin(t * 0.7) * 0.09)));
  function inRing(c, size, i, q, z, loose, extra) { const at = both(q, home(i)), v = spin(at, [0, MID * size * (1 + loose), 0]); return { x: c.x + v[0], y: c.y - v[1], z: z + v[2], s: size, q: at, fog: 0, ink: 0, ...extra }; }
  function pose(n, i, t) {
    const c = spots[n];
    if (n === 0 || n === 7) return inRing(c, c.r * 0.9, i, both(look(t), both(turn(1, 0, 0, n ? -0.16 : -0.42), both(turn(0, 1, 0, n ? 0.12 : 0.42), turn(0, 0, 1, calm || n ? 0 : -t * 0.16)))), 0, 0.02);
    if (n === 1) { const p = c[i], b = calm ? 0 : Math.sin(t * 0.9 + i * 1.7); return { x: p.x, y: p.y + b * 7, z: 30, s: p.r * 1.75, q: both(look(t), both(turn(1, 0, 0, -0.18), both(turn(0, 1, 0, [0.4, -0.35, 0.3, -0.4, 0.3][i] + b * 0.14), turn(0, 0, 1, [0.22, -0.2, -0.12, 0.2, 0.1][i])))), fog: 0, ink: 0.8 }; }
    const j = n - 2, b = calm ? 0 : Math.sin(t * 0.8), side = j % 2 ? 1 : -1;
    if (i === j) return { x: c.x, y: c.y + b * 8, z: 170, s: c.r * 1.02, q: both(look(t), both(turn(1, 0, 0, -0.12), turn(0, 1, 0, side * -0.3 + b * 0.2))), fog: 0, ink: 0.85 };
    return inRing(c, c.r * (innerWidth > 900 ? 1.12 : 1), i, both(look(t), both(turn(0, 1, 0, side * -0.34), turn(0, 0, 1, (j * Math.PI * 2) / 5 + (calm ? 0 : t * 0.05)))), -300, 0.1, { fog: 0.66 });
  }
  function aim(i, out, t) {
    if (!i) { px += (tx - px) * 0.08; py += (ty - py) * 0.08; }
    const a = pose(k, i, t); if (!f) return Object.assign(out, a);
    const b = pose(k + 1, i, t); for (const key of ['x', 'y', 'z', 's', 'fog', 'ink']) out[key] = a[key] + (b[key] - a[key]) * f;
    out.z += Math.sin(f * Math.PI) * 60 * (i % 2 ? 1 : 0.4); out.q = between(a.q, b.q, f);
  }
  const canvas = root.querySelector('canvas'), wide = () => { canvas.style.height = `${innerHeight}px`; canvas.style.marginBottom = `${-innerHeight}px`; measure(); };
  let ring = null; canvas.style.height = `${innerHeight}px`; measure();
  ring = mountRing(canvas, PARTS.map((p, i) => ({ light: SUBJECTS[KEYS[i]].pastel, dark: SUBJECTS[KEYS[i]].color, art: art(p) })), aim, { calm });
  if (!ring) root.classList.add('flat'); wide();

  const to = (n) => scrollTo({ top: mids[n], behavior: calm ? 'instant' : 'smooth' }), touchy = (e) => e.target.closest('a,.act button:not(.bit),input,.toybox,.storybar');
  root.addEventListener('click', (e) => { const b = e.target.closest('[data-to]'); if (b && !moved) { sound('tap', Number(b.dataset.to)); to(Number(b.dataset.to)); } moved = false; });
  let moved = false;
  // Pull a piece off. Let go and it springs back.
  const down = (e) => { if (e.button || !ring || touchy(e)) return; const i = ring.find(e.clientX, e.clientY); if (i < 0) return; held = { i, id: e.pointerId, x: e.clientX, y: e.clientY, far: 0 }; moved = false; if (e.pointerType === 'mouse') e.preventDefault(); ring.hold(i, 0, 0); root.classList.add('holding'); sound('tap', i * 2); };
  const move = (e) => {
    if (e.pointerType === 'mouse') { tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1; }
    if (!held) { if (e.pointerType === 'mouse' && ring) root.classList.toggle('grab', !touchy(e) && ring.find(e.clientX, e.clientY) >= 0); return; }
    if (e.pointerId !== held.id) return; const dx = e.clientX - held.x, dy = e.clientY - held.y; held.far = Math.max(held.far, Math.hypot(dx, dy)); ring.hold(held.i, dx, dy);
  };
  const up = (e) => { if (!held || e.pointerId !== held.id) return; const { i, far } = held; held = null; ring.hold(-1); root.classList.remove('holding'); moved = far > 8; if (far > 40) sound('drop'); else if (e.type === 'pointerup' && far <= 8) ring.hop(i); };
  root.addEventListener('pointerdown', down); addEventListener('pointermove', move, { passive: true }); addEventListener('pointerup', up); addEventListener('pointercancel', up); addEventListener('scroll', scrolled, { passive: true }); addEventListener('resize', wide);
  const grown = new ResizeObserver(measure); grown.observe(root); document.fonts?.ready.then(() => root.isConnected && measure());
  return () => { ring?.stop(); grown.disconnect(); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); removeEventListener('scroll', scrolled); removeEventListener('resize', wide); };
}
