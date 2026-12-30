// Study notes as data. Every piece of text gets a number and its highlighting here, once,
// so the page (lesson.js) and the PDF (sheet.js) always show the same thing.

// What each color means. The five main colors of APST, always in this order.
export const PENS = [
  { k: 'key', name: 'Key word', color: '#8fcdab', soft: '#c3e4d1' },
  { k: 'idea', name: 'Main idea', color: '#8cc6e0', soft: '#c1e0ee' },
  { k: 'eq', name: 'Equation', color: '#b7a5e6', soft: '#d9cff2' },
  { k: 'oops', name: 'Common mistake', color: '#f0a6bc', soft: '#f8d0dc' },
  { k: 'exam', name: 'On the exam', color: '#f6bd90', soft: '#fbdcc4' },
];

// '**Bold** and H_{2}O' becomes pieces: { t: text, b: bold, v: 'sub', 'sup', or 'sup sub' for a small number inside a small number }
export function runs(s) {
  const out = [], deep = []; let b = false;
  for (const m of String(s ?? '').matchAll(/\*\*|([_^])\{|\}|(?:(?!\*\*|[_^]\{|\})[^])+/g)) {
    if (m[0] === '**') b = !b; else if (m[1]) deep.push(m[1] === '_' ? 'sub' : 'sup'); else if (m[0] === '}' && deep.length) deep.pop(); else out.push({ t: m[0], b, v: deep.join(' ') });
  }
  return out;
}
export const plain = (rs) => rs.map((r) => r.t).join('');
// Gives characters a to b the mark c. Pieces are split where a mark starts or ends.
export function paint(rs, a, b, c, own = false) {
  const out = []; let at = 0;
  for (const r of rs) {
    const s = at, e = at += r.t.length, x = Math.max(a, s), y = Math.min(b, e);
    if (x >= y) { out.push(r); continue; }
    if (x > s) out.push({ ...r, t: r.t.slice(0, x - s) });
    out.push({ ...r, t: r.t.slice(x - s, y - s), ...(own ? { pen: c } : { c }) });
    if (y < e) out.push({ ...r, t: r.t.slice(y - s) });
  }
  return out;
}

const norm = (t) => t.toLowerCase().replace(/[.,:;]$/, '').replace(/ \(.*\)$/, '').replace(/s$/, '');
const VERB = /\b(is|are|isn’t|aren’t|was|were|has|have|can|can’t|don’t|doesn’t|do|does|must|never|always|only|not|no|goes|go|makes|means|stays|needs)\b/i;
// Bold words that only add stress, and labels such as “Why it works:”. They stay bold, with no color.
const STRESS = new Set('larger fewer one between most first after before do already and or net directions amounts numbers changing closer slowly fast shape everyone half potentially developed developing right left angle west season spring land sun iron south sign separately environment external dot on every both why add open material object 1/r sharper longer source position time uses opposite other within new soon your rules size central or opposite closed inside outward center changes attract heat water distance depth charge average percent recent larger do most as surface lower models positive negative constant narrow cause isolated height temperature 2.1 5.6 0 o i l r g q a r⊥ dm dq 2t 4a and cause harm same number in all directions any moment one organism at work other people before words a second loop less energy no work as vectors after mixing takes in gives out acid gives base takes stays the same as written and direction'.split(' '));
const LABEL = /^(why|how|what|when|where|in|on|with|for|if|results|main|traits|check|two|several|common|better|reducing|choosing|reading|finding|combining|measuring|drawing|adding|it’s|both|too|good|both|real|small|large|same|at|as|and|to|before|after|once|any|no|some|tests|fixes?|effects|benefits|drawbacks|accidents|solutions?|limits|direction|elevators|orbits|flips|energy|mindset|ethics|adults|play|conflict|helping|culture|coasting|constancies|sunglasses|sprawl|odd|units|crossed|star|extra|allowed|its|very|joined|rotational collisions|belts|right conditions|staying|many|thin|like dissolves)\b/i;
// What a bold phrase is: a key word, an equation, a main idea, or nothing special.
function kind(t, terms) {
  if (terms.has(norm(t))) return 'key';
  if (STRESS.has(t.toLowerCase()) || (t.split(' ').length <= 4 && LABEL.test(t) && !VERB.test(t))) return '';
  if (/[=∝≈<>≤≥]/.test(t)) return 'eq';
  if (t.split(/\s+/).length <= 3 && !VERB.test(t)) return 'key';
  return t.endsWith(':') ? '' : 'idea';
}
// The first sentence, or the first part of it when it runs long.
function lead(t) {
  const end = (re) => { const m = t.match(re); return m ? m.index + 1 : t.length; };
  const n = end(/[.!?]”?(?= [A-Z“ΔΨ0-9])/); if (n <= 150) return n < t.length && t[n] === '”' ? n + 1 : n;
  const c = end(/[,;:](?= )/); return c < 150 ? c - 1 : n;
}
const letters = /[\p{L}\p{N}]/u;
// Where a whole word or phrase starts in a text (a plural s is fine), or -1.
function find(text, term) {
  const low = text.toLowerCase(), want = term.toLowerCase();
  for (let i = low.indexOf(want); i >= 0; i = low.indexOf(want, i + 1)) { const e = i + want.length; if (!letters.test(low[i - 1] ?? ' ') && (!letters.test(low[e] ?? ' ') || /^s(?![\p{L}\p{N}])/u.test(low.slice(e)))) return i; }
  return -1;
}

// Every piece of text in a topic, in reading order: { n, rs, kind, block }
export function notes(topic) {
  const terms = new Map(topic.terms.map((x) => [norm(x.term), x.term])), used = new Set(), list = []; let n = 0;
  const add = (block, part, text) => { const x = { n: n++, block, part, rs: runs(text) }; list.push(x); return x; };
  add(null, 'goal', topic.goal);
  for (const b of topic.blocks) {
    if (b.kind === 'pic') continue;
    for (const it of b.items) { if (b.kind === 'eq') { add(b, 'eq', it[0]); if (it[1]) add(b, 'mean', it[1]); } else add(b, b.kind, it); }
  }
  const body = list.filter((x) => x.part === 'p' || x.part === 'list'); let ideas = 0;
  for (const x of list) {
    const text = plain(x.rs);
    if (x.part === 'eq') { x.rs = paint(x.rs, 0, text.length, 'eq'); continue; }
    if (x.part === 'oops' || x.part === 'tip') { const main = x.part === 'tip' ? x.rs.some((r) => r.b) : x.rs.some((r) => r.b && r.t.split(' ').length > 2); if (!main) x.rs = paint(x.rs, 0, lead(text), x.part === 'oops' ? 'oops' : 'exam'); else x.rs = x.rs.map((r) => (r.b ? { ...r, c: x.part === 'oops' ? 'oops' : 'exam' } : r)); continue; }
    if (!body.includes(x)) continue;
    let at = 0; const bold = [];
    for (const r of x.rs) { if (r.b && r.t.trim()) { const last = bold.at(-1); if (last?.[1] === at) last[1] += r.t.length; else bold.push([at, at + r.t.length]); } at += r.t.length; }
    for (const [a, b] of bold) { const t = text.slice(a, b), c = kind(t, terms); if (!c) continue; if (c === 'key') used.add(norm(t)); if (c === 'idea') ideas++; x.rs = paint(x.rs, a, b, c); }
  }
  // Key words that no lesson text has in bold: mark the first place each one appears.
  for (const [k, term] of terms) {
    if (used.has(k) || k.length < 3) continue;
    for (const x of body) { const t = plain(x.rs), i = find(t, term); if (i < 0) continue; const e = i + term.length + (/^s(?!\p{L})/u.test(t.slice(i + term.length)) ? 1 : 0); let at = 0, free = true; for (const r of x.rs) { if (r.c && at < e && at + r.t.length > i) free = false; at += r.t.length; } if (!free) continue; x.rs = paint(x.rs, i, e, 'key'); used.add(k); break; }
  }
  // Every topic shows at least one main idea: its first full sentence, around any key words in it.
  if (!ideas) for (const x of body.filter((x) => x.part === 'p')) { const e = lead(plain(x.rs)); if (e < 25) continue; let at = 0; for (const r of [...x.rs]) { if (!r.c && at < e) x.rs = paint(x.rs, at, Math.min(e, at + r.t.length), 'idea'); at += r.t.length; } break; }
  for (const x of topic.terms) { add(null, 'term', x.term); add(null, 'def', x.definition); }
  return list;
}

// The student's own highlights: [text number, first letter, the words, color]. If a lesson changed, they are looked up by their words.
export function own(list, saved = []) {
  for (const [n, at, words, c] of saved) {
    const fits = (x) => x && plain(x.rs).slice(at, at + words.length) === words;
    let x = list[n], i = at; if (!fits(x)) { x = list.find((y) => plain(y.rs).includes(words)); if (!x) continue; i = plain(x.rs).indexOf(words); }
    x.rs = paint(x.rs, i, i + words.length, c, true);
  }
  return list;
}

// Colors (or with no color, cleans) characters a to b of one text, and returns the new list to save.
export function recolor(saved, n, text, a, b, c) {
  const at = new Array(text.length).fill(null), rest = [];
  for (const m of saved) { if (m[0] !== n || text.slice(m[1], m[1] + m[2].length) !== m[2]) { rest.push(m); continue; } at.fill(m[3], m[1], m[1] + m[2].length); }
  while (a < b && text[a] === ' ') a++; while (b > a && text[b - 1] === ' ') b--;
  at.fill(c ?? null, a, b);
  for (let i = 0; i < at.length;) { let j = i; while (j < at.length && at[j] === at[i]) j++; if (at[i]) rest.push([n, i, text.slice(i, j), at[i]]); i = j; }
  return rest.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
}

/* ---------- Extra examples (examples/<course>-<unit>.js) ----------
   # 1.1 starts a topic, ? starts a question, the next lines are its steps and the last line is the answer.
   Lines that start with ~ check our arithmetic in the tests. */
export function parseExamples(src) {
  const out = {}; let list = null, x = null;
  for (const raw of src.replace(/\r/g, '').split('\n')) {
    const l = raw.trimEnd(); if (!l || l.startsWith('~ ')) continue;
    if (l.startsWith('# ')) { list = out[l.slice(2).trim()] = []; x = null; } else if (l.startsWith('? ')) list.push(x = { q: l.slice(2), steps: [], answer: '' });
    else { if (!x) throw new Error(`Text before a question: ${l}`); if (x.answer) x.steps.push(x.answer); x.answer = l; }
  }
  return out;
}
