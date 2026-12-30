// A lesson page as a notebook: highlights in five colors, the student's own pens, hiding key words, and the book of examples.
import { inline, runsHTML, topicHTML } from './lesson.js';
import { PENS, notes, own, plain, recolor } from './notes.js';
import { flipper } from './flip.js';
import { icon } from './art.js';
import { S, setPens } from './store.js';
import { sound } from './chime.js';
import { burst } from './play.js';

const pen = Object.fromEntries(PENS.map((p) => [p.k, p]));
const remember = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch { /* it can't be remembered here */ } return null; };
const off = new Set(remember('apst.off') ?? []); // highlight colors the student switched off
const at = { id: '', color: '', cover: false, seen: {}, book: null, steps: {}, spread: {} };
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

/* ---------- The page ---------- */
export function page(k, topic, examples) {
  const id = `${k}/${topic.id}`;
  if (at.id !== id) Object.assign(at, { id, cover: false, color: '' });
  const t = topicHTML(topic, S.pens[id]), has = PENS.filter((p) => t.list.some((x) => x.rs.some((r) => r.c === p.k)));
  return {
    goal: `<p class="goal" data-t="${t.goal.n}">${t.goal.html}</p>`,
    tools: `<div class="kit"><div class="legend" role="group" aria-label="What the highlights mean. Press one to show or hide it">${has.map((p) => `<button data-note="show" data-h="${p.k}" aria-pressed="${!off.has(p.k)}"><i></i>${p.name}</button>`).join('')}</div>
    <div class="kit-acts"><button data-note="pens" aria-expanded="${Boolean(at.color)}">${icon('pen', 20)}Highlighter</button><button data-note="cover" aria-pressed="${at.cover}">${icon(at.cover ? 'eye' : 'hide', 20)}${at.cover ? 'Show key words' : 'Hide key words'}</button><button data-a="pdf" data-topicid="${topic.id}">${icon('save', 20)}Download</button></div></div>`,
    read: t.read,
    words: t.words,
    examples: examples?.length ? `<section class="more" id="examples"><div class="top"><h2>More examples</h2><span class="sub">Try each one, then open the steps</span></div><div class="exbook" data-book="${id}"></div></section>` : '',
    off: [...off].map((h) => `no-${h}`).join(' '), cover: at.cover ? 'cover' : '',
  };
}
const tray = () => `<div class="tray" role="toolbar" aria-label="Highlighter colors"><p>${at.color === 'erase' ? 'Drag over a highlight to erase it' : matchMedia('(pointer: coarse)').matches ? 'Select words, then tap a color' : 'Drag over any words'}</p><div class="pens">${PENS.map((p) => `<button data-note="pen" data-c="${p.k}" aria-pressed="${at.color === p.k}" aria-label="${p.name}, ${p.k === 'key' ? 'green' : p.k === 'idea' ? 'blue' : p.k === 'eq' ? 'purple' : p.k === 'oops' ? 'pink' : 'orange'}" title="${p.name}" style="--h:${p.color}"><i></i></button>`).join('')}<button class="rub" data-note="pen" data-c="erase" aria-pressed="${at.color === 'erase'}" aria-label="Eraser" title="Eraser"><i></i></button></div><button class="btn line" data-note="done">Done</button></div>`;

/* ---------- Highlighting with the student's own pens ---------- */
let host = null, lesson = null, held = null; // held is the last selection: tapping a pen can clear it on phones
const box = (node) => (node?.nodeType === 1 ? node : node?.parentElement)?.closest('[data-t]');
function selected() {
  const s = getSelection(); if (!s.rangeCount || s.isCollapsed) return null;
  const r = s.getRangeAt(0), list = [];
  for (const el of host.querySelectorAll('[data-t]')) {
    if (!r.intersectsNode(el)) continue;
    const full = el.textContent.length, a = document.createRange(); a.selectNodeContents(el);
    let from = 0, to = full;
    if (el.contains(r.startContainer)) { const x = a.cloneRange(); x.setEnd(r.startContainer, r.startOffset); from = x.toString().length; }
    if (el.contains(r.endContainer)) { const x = a.cloneRange(); x.setEnd(r.endContainer, r.endOffset); to = x.toString().length; }
    if (from < to) list.push([Number(el.dataset.t), from, to]);
  }
  return list.length ? list : null;
}
function apply(list, c) {
  const id = at.id, texts = notes(lesson); let saved = S.pens[id] ?? [];
  for (const [n, a, b] of list) saved = recolor(saved, n, plain(texts[n].rs), a, b, c === 'erase' ? null : c);
  setPens(id, saved.slice(0, 600));
  const now = own(notes(lesson), saved);
  for (const el of host.querySelectorAll('[data-t]')) { const html = runsHTML(now[el.dataset.t].rs); if (el.innerHTML !== html) { el.innerHTML = html; el.querySelectorAll('mark').forEach((m) => m.classList.add('on')); } }
  getSelection().removeAllRanges(); held = null; sound('swipe', PENS.findIndex((p) => p.k === c) + 3);
}
function setPen(c) {
  at.color = c; host.dataset.pen = c; host.style.setProperty('--pen', pen[c]?.soft ?? '#e3e6e8');
  document.querySelector('.tray')?.remove(); if (c) document.body.insertAdjacentHTML('beforeend', tray());
  host.querySelector('[data-note="pens"]')?.setAttribute('aria-expanded', String(Boolean(c)));
}
const NOTE = {
  pens: () => { if (at.color) return NOTE.done(); setPen('key'); sound('tap', 4); },
  done: () => { setPen(''); sound('tap', 2); host.querySelector('[data-note="pens"]')?.focus({ preventScroll: true }); },
  pen: (b) => { const c = b.dataset.c, list = selected() ?? held; setPen(c); if (list) apply(list, c); else sound('tap', PENS.findIndex((p) => p.k === c) + 3); document.querySelector(`.tray [data-c="${c}"]`)?.focus({ preventScroll: true }); },
  show: (b) => { const h = b.dataset.h, on = off.has(h); if (on) off.delete(h); else off.add(h); remember('apst.off', [...off]); host.classList.toggle(`no-${h}`, !on); b.setAttribute('aria-pressed', String(on)); sound(on ? 'swipe' : 'tap', PENS.findIndex((p) => p.k === h) + 3); },
  cover: (b) => { at.cover = !at.cover; host.classList.toggle('cover', at.cover); b.setAttribute('aria-pressed', String(at.cover)); b.innerHTML = `${icon(at.cover ? 'eye' : 'hide', 20)}${at.cover ? 'Show key words' : 'Hide key words'}`; cover(); sound(at.cover ? 'swipe' : 'tap', 4); },
};
// While key words are hidden, each one is a button that shows its word.
function cover() {
  host.querySelectorAll('.read .hl[data-h=key]').forEach((m) => { m.classList.remove('seen'); if (at.cover) { m.tabIndex = 0; m.setAttribute('role', 'button'); m.setAttribute('aria-label', 'Hidden key word. Press to show it'); } else for (const a of ['tabindex', 'role', 'aria-label']) m.removeAttribute(a); });
}
function peek(m) { m.classList.toggle('seen'); if (m.classList.contains('seen')) m.removeAttribute('aria-label'); else m.setAttribute('aria-label', 'Hidden key word. Press to show it'); const all = [...host.querySelectorAll('.read .hl[data-h=key]')]; sound(all.every((x) => x.classList.contains('seen')) ? 'done' : 'tap', all.filter((x) => x.classList.contains('seen')).length); }

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-note]'); if (b) return NOTE[b.dataset.note](b);
  const m = host?.isConnected && at.cover && e.target.closest('.read .hl[data-h=key]'); if (m) peek(m);
});
document.addEventListener('keydown', (e) => {
  if (!host?.isConnected) return;
  if (e.key === 'Escape' && at.color) NOTE.done();
  if ((e.key === 'Enter' || e.key === ' ') && at.cover && e.target.matches?.('.hl[role=button]')) { e.preventDefault(); peek(e.target); }
});
document.addEventListener('pointerup', (e) => { if (host?.isConnected && at.color && e.pointerType === 'mouse' && !e.target.closest('.tray')) setTimeout(() => { const list = selected(); if (list) apply(list, at.color); }); });
document.addEventListener('selectionchange', () => { if (!host?.isConnected || !at.color) return; const s = getSelection(); if (!s.isCollapsed && box(s.anchorNode)) held = selected(); });

/* ---------- The book of examples ---------- */
function book(root, id, list, name) {
  const open = (i) => at.steps[`${id}/${i}`] ?? 0, total = (x) => x.steps.length + 1, n = list.length;
  root.innerHTML = `<div class="book"><div class="spread"></div></div><div class="turn"><button data-by="-1" aria-label="Previous example">←</button><span aria-live="polite"></span><button data-by="1" aria-label="Next example">→</button></div>`;
  const spread = root.querySelector('.spread'), where = root.querySelector('.turn span');
  const left = (i) => `<div class="page left"><p class="chapter">Example ${i + 1}</p><h3>${inline(list[i].q)}</h3><p class="nudge">Work it out on paper first.</p></div>`;
  const right = (i) => { const x = list[i], o = open(i), all = [...x.steps, x.answer]; return `<div class="page right"><ol class="opening">${all.map((s, j) => `<li class="${j < o ? 'on' : ''} ${j === all.length - 1 ? 'answer' : ''}" ${j < o ? '' : 'aria-hidden="true"'}>${j === all.length - 1 ? '<b>Answer</b>' : ''}${inline(s)}</li>`).join('')}</ol><div class="acts">${o < total(x) ? `<button class="btn" data-step="1">${o === 0 ? (x.steps.length ? 'Show the first step' : 'Show the answer') : o === x.steps.length ? 'Show the answer' : 'Next step'}</button>${x.steps.length && o < x.steps.length ? '<button class="link" data-step="all">Show everything</button>' : ''}` : i < n - 1 ? '<button class="btn" data-by="1">Next example</button>' : `<span class="sub">${n > 1 ? `That’s all ${n} examples in ${name}.` : 'That’s the example for this topic.'}</span>`}</div></div>`; };
  const b = flipper(spread, { count: n, start: at.spread[id] ?? 0, left, right, turned: (i) => { at.spread[id] = i; where.textContent = `Example ${i + 1} of ${n}`; } });
  if (n < 2) root.querySelector('.turn').hidden = true;
  root.addEventListener('click', (e) => {
    const s = e.target.closest('[data-step]'), t = e.target.closest('[data-by]');
    if (t) return b.by(Number(t.dataset.by));
    if (!s) return;
    const i = b.now, x = list[i], key = `${id}/${i}`, was = open(i); at.steps[key] = s.dataset.step === 'all' ? total(x) : was + 1;
    b.redraw(); [...spread.querySelectorAll('.opening li')].slice(was, at.steps[key]).forEach((li, j) => { li.style.animationDelay = `${j * 0.12}s`; li.classList.add('new'); });
    const done = at.steps[key] >= total(x); sound(done ? 'right' : 'tap', at.steps[key] + 1); if (done && list.every((y, j) => open(j) >= total(y))) burst(spread.querySelector('.answer'));
    spread.querySelector('.acts button')?.focus({ preventScroll: true });
  });
}

/* ---------- After the page is drawn ---------- */
let seen = null;
export function mountNotes(view, topic, examples, still) {
  host = view.querySelector('.lesson'); seen?.disconnect();
  if (!host || !topic) { leave(); return; }
  lesson = topic; cover(); setPen(at.color);
  const root = host.querySelector('.exbook'); if (root) book(root, at.id, examples, topic.id);
  // Highlights are drawn as the student reaches them.
  const marks = host.querySelectorAll('.hl');
  if (still || matchMedia('(prefers-reduced-motion: reduce)').matches) { marks.forEach((m) => m.classList.add('on')); return; }
  seen = new IntersectionObserver((all) => { for (const x of all) if (x.isIntersecting) { x.target.classList.add('on'); seen.unobserve(x.target); } }, { rootMargin: '0px 0px -12% 0px' });
  marks.forEach((m) => seen.observe(m));
}
export function leave() { host = lesson = held = null; at.color = ''; document.querySelector('.tray')?.remove(); }
export { plural };
