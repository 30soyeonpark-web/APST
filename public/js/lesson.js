// Turns the plain-text lesson and practice files into pages.
//
// Lessons (lessons/<course>-<unit>.js)
//   # 1.1 | what the student should be able to do     starts a topic
//   ## Heading      - bullet      = equation | what it means      : key term | definition
//   ! common mistake      * exam tip      ? worked example, with its steps on the next lines
//   @fig @graph @grid @table @flow @cycle @bars             a picture, which ends at an empty line (@grid is a graph with numbers to read)
// Practice (practice/<course>-<unit>.js)
//   q 1.1 | question   + right answer   - wrong answer   = why
//   f 1.1, 1.2 | title   (scenario lines)   a 2 | task   * what earns a point   = full answer
// In any text: **bold**, _{subscript} and ^{superscript}.
import { notes, own, runs } from './notes.js';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const inline = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/_\{(.+?)\}/g, '<sub>$1</sub>').replace(/\^\{(.+?)\}/g, '<sup>$1</sup>');
export const flat = (t) => t.replace(/\*\*/g, '').replace(/[_^]\{(.+?)\}/g, '$1');
// Cells are split at a bar with spaces around it, so the bars in k|q₁q₂| stay.
export const cut = (t, n = 0) => { const p = t.split(/(?:^|(?<=\s))\|(?=\s|$)/).map((x) => x.trim()); return n ? [...p.slice(0, n - 1), p.slice(n - 1).join(' | ')] : p; };

/* ---------- Pictures ---------- */
const INKS = { g: '#8fcdab', b: '#8cc6e0', o: '#f6bd90', p: '#f0a6bc', v: '#b7a5e6', y: '#fbe7a1', s: '#dfe2e4', w: '#ffffff', G: '#1c5f45', B: '#12566e', O: '#8f4312', P: '#8a2f4d', V: '#4a3580', S: '#7b8289', K: '#17191c', R: '#b3261e', 0: 'none' };
const ink = (c) => { if (!(c in INKS)) throw new Error(`Unknown color ${c}`); return INKS[c]; };
const dark = (c) => 'GBOPVSKR'.includes(c);
// SVG has no sub or sup, so shift small text up and down.
const svgText = (t) => esc(t).replace(/\*\*/g, '').replace(/([_^])\{(.+?)\}/g, (_, k, x) => `<tspan dy="${k === '_' ? 4 : -5}" font-size="10">${x}</tspan><tspan dy="${k === '_' ? -4 : 5}">\u200b</tspan>`);
export const width = (t, size = 14) => flat(t).length * size * 0.5;
export function text(x, y, t, anchor = 'middle', fill = '', size = 14) {
  const rows = t.split('\\'), top = y - ((rows.length - 1) * (size + 2)) / 2 + size * 0.35;
  return rows.map((r, i) => `<text x="${x}" y="${(top + i * (size + 2)).toFixed(1)}" text-anchor="${anchor}" font-size="${size}"${fill ? ` fill="${fill}"` : ''}>${svgText(r.trim())}</text>`).join('');
}
const r1 = (v) => Number(v.toFixed(1));
function arrow(x1, y1, x2, y2, c, w = 2.5, both = false) {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 9;
  const head = (x, y, b) => `M${r1(x - h * Math.cos(b + 0.45))} ${r1(y - h * Math.sin(b + 0.45))}L${x} ${y}L${r1(x - h * Math.cos(b - 0.45))} ${r1(y - h * Math.sin(b - 0.45))}`;
  return `<path d="M${x1} ${y1}L${x2} ${y2}${head(x2, y2, a)}${both ? head(x1, y1, a + Math.PI) : ''}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const SHAPES = {
  // circle: o x y r color label
  o: ([x, y, r, c], t) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ink(c)}" ${dark(c) ? '' : 'stroke="#17191c" stroke-width="1.5"'}/>${t ? text(x, y, t, 'middle', dark(c) ? '#fff' : '') : ''}`,
  // ellipse: e x y rx ry color label
  e: ([x, y, a, b, c], t) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${ink(c)}" ${dark(c) ? '' : 'stroke="#17191c" stroke-width="1.5"'}/>${t ? text(x, y, t, 'middle', dark(c) ? '#fff' : '') : ''}`,
  // box: r x y width height color label
  r: ([x, y, w, h, c], t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(6, h / 4, w / 4)}" fill="${ink(c)}" ${dark(c) ? '' : 'stroke="#17191c" stroke-width="1.5"'}/>${t ? text(x + w / 2, y + h / 2, t, 'middle', dark(c) ? '#fff' : '') : ''}`,
  // arrow with its label past the tip: a x1 y1 x2 y2 color label
  a: ([x1, y1, x2, y2, c], t) => { const dx = x2 - x1, dy = y2 - y1, m = Math.hypot(dx, dy), side = Math.abs(dx) > Math.abs(dy) * 0.6; return arrow(x1, y1, x2, y2, ink(c)) + (t ? text(r1(x2 + (dx / m) * (side ? 7 : 0)), r1(y2 + (dy / m) * (side ? 5 : 14)), t, side ? (dx > 0 ? 'start' : 'end') : 'middle', dark(c) ? ink(c) : '') : ''); },
  // two-headed arrow with its label beside the middle: b x1 y1 x2 y2 color label
  b: ([x1, y1, x2, y2, c], t) => arrow(x1, y1, x2, y2, ink(c), 1.8, true) + (t ? (Math.abs(x2 - x1) > Math.abs(y2 - y1) ? text((x1 + x2) / 2, (y1 + y2) / 2 - 12, t) : text((x1 + x2) / 2 + 8, (y1 + y2) / 2, t, 'start')) : ''),
  l: ([x1, y1, x2, y2, c, w = 2.5]) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${ink(c)}" stroke-width="${w}" stroke-linecap="round"/>`,
  d: ([x1, y1, x2, y2, c, w = 1.8]) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${ink(c)}" stroke-width="${w}" stroke-dasharray="5 5" stroke-linecap="round"/>`,
  // text: t (middle), tl (starts here), tr (ends here)
  t: ([x, y], t) => text(x, y, t), tl: ([x, y], t) => text(x, y, t, 'start'), tr: ([x, y], t) => text(x, y, t, 'end'),
};
const COUNT = { o: 4, e: 5, r: 5, a: 5, b: 5, l: 6, d: 6, t: 2, tl: 2, tr: 2 };
function shape(line) {
  const p = line.trim().split(/\s+/), k = p.shift();
  if (k === 'p' || k === 'f') { const c = p.shift(), w = k === 'p' ? p.shift() : 0, d = p.join(' '); if (!/^M/.test(d)) throw new Error(`Bad path: ${line}`); return k === 'p' ? `<path d="${esc(d)}" fill="none" stroke="${ink(c)}" stroke-width="${Number(w)}" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="${esc(d)}" fill="${ink(c)}"/>`; }
  if (!SHAPES[k]) throw new Error(`Unknown shape: ${line}`);
  let n = COUNT[k]; if (k === 'l' || k === 'd') n = p.length;
  const v = p.slice(0, n).map((x) => (Number.isFinite(Number(x)) ? Number(x) : x));
  const c = { o: 3, e: 4, r: 4, a: 4, b: 4, l: 4, d: 4 }[k]; if (c !== undefined) v[c] = p[c];
  if (v.length < (c ?? 1) + 1 || v.slice(0, c ?? 2).some((x) => typeof x !== 'number')) throw new Error(`Bad shape: ${line}`);
  return SHAPES[k](v, p.slice(n).join(' '));
}
const svg = (w, h, alt, body) => `<svg viewBox="0 0 ${w} ${h}" style="max-width:${Math.round(w * 1.45)}px" role="img" aria-label="${esc(flat(alt))}" font-size="14" font-weight="600" fill="#17191c">${body}</svg>`;

// A smooth curve through the points that never overshoots them.
function curve(p) {
  const n = p.length, s = [], m = [];
  for (let i = 0; i < n - 1; i++) s.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]));
  for (let i = 0; i < n; i++) m.push(i === 0 ? s[0] : i === n - 1 ? s[n - 2] : s[i - 1] * s[i] <= 0 ? 0 : (2 * s[i - 1] * s[i]) / (s[i - 1] + s[i]));
  let d = `M${r1(p[0][0])} ${r1(p[0][1])}`;
  for (let i = 0; i < n - 1; i++) { const h = (p[i + 1][0] - p[i][0]) / 3; d += `C${r1(p[i][0] + h)} ${r1(p[i][1] + m[i] * h)} ${r1(p[i + 1][0] - h)} ${r1(p[i + 1][1] - m[i + 1] * h)} ${r1(p[i + 1][0])} ${r1(p[i + 1][1])}`; }
  return d;
}
// Round numbers for an axis: at most `most` steps between a and b.
const ticks = (a, b, most) => { const raw = (b - a || 1) / most, ten = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 5, 10].map((n) => n * ten).find((n) => n >= raw * 0.999), out = []; for (let i = Math.ceil(a / step - 1e-9); i * step <= b + step * 1e-6; i++) out.push(i * step); return { step, out }; };
function graph(head, lines, grid = false) {
  // Name: x,y x,y    ~Name: is a smooth curve    *Name: is separate points    | x label    . x y label
  const [xl, yl] = cut(head), series = [], marks = [], dots = [];
  for (const l of lines) {
    if (l.startsWith('| ')) { const [, x, t] = l.match(/^\| (\S+) ?(.*)$/); marks.push([Number(x), t]); continue; }
    if (l.startsWith('. ')) { const [, x, y, t] = l.match(/^\. (\S+) (\S+) ?(.*)$/); dots.push([Number(x), Number(y), t]); continue; }
    const m = l.match(/^([~*]?)(.*?): (.+)$/); if (!m) throw new Error(`Bad graph line: ${l}`);
    const pts = m[3].trim().split(/\s+/).map((q) => q.split(',').map(Number)); if (pts.some((q) => q.length !== 2 || q.some((v) => !Number.isFinite(v)))) throw new Error(`Bad points: ${l}`);
    series.push({ kind: m[1], name: m[2].trim(), pts });
  }
  const all = [...series.flatMap((s) => s.pts), ...dots], xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), low = Math.min(...ys), yt = grid && ticks(Math.min(0, low), Math.max(...ys), 8), up = (v) => Math.ceil(v / yt.step - 1e-9) * yt.step, y0 = grid ? -up(-Math.min(0, low)) : Math.min(0, low), y1 = grid ? up(Math.max(...ys)) : Math.max(...ys);
  const ny = grid || /\(/.test(yl), nx = grid ? !/progress/.test(xl) : /\(/.test(xl), L = ny ? 58 : 34, W = 400, T = 24, B = 206, X = (v) => L + ((v - x0) / (x1 - x0 || 1)) * (W - 14 - L), Y = (v) => B - ((v - y0) / (y1 - y0 || 1)) * (B - T);
  const color = ['#1c5f45', '#8f4312', '#4a3580', '#12566e'], num = (v) => String(Number(v.toPrecision(grid ? 6 : 3))).replace('-', '−');
  let g = '';
  if (grid) {
    for (const v of ticks(y0, y1, 8).out) g += `<path d="M${L} ${r1(Y(v))}H${W - 8}" stroke="#dfe2e4" stroke-width="1"/>${text(L - 7, r1(Y(v)), num(v), 'end', '', 13)}`;
    const xt = ticks(x0, x1, 10).out; // short labels fit closer together
    if (nx) for (const v of xt.some((v) => num(v).length > 2) ? ticks(x0, x1, 8).out : xt) g += `<path d="M${r1(X(v))} ${T - 6}V${B}" stroke="#dfe2e4" stroke-width="1"/>${text(r1(X(v)), B + 17, num(v), 'middle', '', 13)}`;
  }
  g += `<path d="M${L} 12V${B}H${W - 8}" fill="none" stroke="#17191c" stroke-width="1.8"/>`;
  if (y0 < 0) g += `<path d="M${L} ${r1(Y(0))}H${W - 8}" stroke="#a9aeb3" stroke-width="1.5"/>`;
  for (const [x, t] of marks) g += `<path d="M${r1(X(x))} ${T - 6}V${B}" stroke="#7b8289" stroke-width="1.5" stroke-dasharray="4 5"/>${t ? text(r1(X(x)), T - 14, t, X(x) > 330 ? 'end' : X(x) < 90 ? 'start' : 'middle', '#43494f', 12.5) : ''}`;
  series.forEach((s, i) => { const p = s.pts.map(([x, y]) => [X(x), Y(y)]); g += s.kind === '*' ? p.map(([x, y]) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="4.5" fill="${color[i]}"/>`).join('') : `<path d="${s.kind === '~' && p.length > 2 ? curve(p) : `M${p.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')}`}" fill="none" stroke="${color[i]}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`; });
  for (const [x, y, t] of dots) { const px = X(x), py = Y(y), end = px + width(t) + 12 > W; g += `<circle cx="${r1(px)}" cy="${r1(py)}" r="4" fill="#17191c"/><g stroke="#fff" stroke-width="4" paint-order="stroke">${text(r1(end ? px - 9 : px + 9), r1(grid ? py - 12 : py < T + 14 ? py + 4 : py - 14), t, end ? 'end' : 'start', '', 13)}</g>`; }
  if (!grid && ny) { g += text(L - 7, Y(y1), num(y1), 'end', '', 13) + text(L - 7, Y(y0), num(y0), 'end', '', 13); if (y0 < 0) g += text(L - 7, Y(0), '0', 'end', '', 13); }
  if (!grid && nx) g += text(L, B + 14, num(x0), y0 < 0 ? 'start' : 'middle', '', 13) + text(W - 14, B + 14, num(x1), 'middle', '', 13);
  g += text((L + W - 14) / 2, B + (nx ? (grid ? 35 : 28) : 18), xl) + `<text transform="translate(${ny ? 14 : 20} ${(T + B) / 2}) rotate(-90)" text-anchor="middle">${svgText(yl)}</text>`;
  let h = B + (nx ? (grid ? 49 : 42) : 32);
  if (series.length > 1) series.forEach((s, i) => { g += `<rect x="${L}" y="${h}" width="13" height="13" rx="4" fill="${color[i]}"/>${text(L + 20, h + 7, s.name, 'start')}`; h += 21; });
  return svg(W, h + 2, `Graph of ${yl} against ${xl}${series.length > 1 ? `: ${series.map((s) => s.name).join(', ')}` : ''}`, g);
}
export const PICTURES = {
  fig(head, lines) { const m = head.match(/^(\d+) (\d+) (.+)$/); if (!m) throw new Error(`Bad figure: ${head}`); return `<figure class="pic">${svg(Number(m[1]), Number(m[2]), m[3], lines.map(shape).join(''))}<figcaption>${inline(m[3])}</figcaption></figure>`; },
  grid: (head, lines) => PICTURES.graph(head, lines, true),
  graph: (head, lines, grid) => { const [x, y, cap] = cut(head); if (!y) throw new Error(`Bad graph: ${head}`); return `<figure class="pic">${graph(`${x} | ${y}`, lines, grid)}${cap ? `<figcaption>${inline(cap)}</figcaption>` : ''}</figure>`; },
  table(head, lines) { const h = cut(head), rows = lines.map((l) => cut(l)); for (const r of rows) if (r.length !== h.length) throw new Error(`Table row has ${r.length} cells, not ${h.length}: ${r.join(' | ')}`); return `<div class="tw"><table class="data"><thead><tr>${h.map((c) => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td data-l="${esc(flat(h[i]))}">${inline(c)}</td>` : `<th scope="row">${inline(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`; },
  flow: (head, lines) => steps(head, lines), cycle: (head, lines) => steps(head, lines, true),
  bars(head, lines) { const rows = lines.map((l) => cut(l)), max = Math.max(...rows.map((r) => Number(r[1]))); if (!(max > 0)) throw new Error(`Bad bars: ${head}`); return `<figure class="pic barset"><figcaption>${inline(head)}</figcaption>${rows.map(([n, v, t]) => `<div><span>${inline(n)}</span><i style="width:${Math.max(0.6, (Number(v) / max) * 100)}%"></i><b>${inline(t || v)}</b></div>`).join('')}</figure>`; },
};
const steps = (head, lines, round) => { if (lines.length < 2) throw new Error(`Too few steps: ${head}`); return `<figure class="steps">${head ? `<figcaption>${inline(head)}</figcaption>` : ''}<ol>${lines.map((l) => { const [a, b] = cut(l, 2); return `<li><b>${inline(a)}</b>${b ? `<span>${inline(b)}</span>` : ''}</li>`; }).join('')}</ol>${round ? `<p>Then it starts again at “${inline(cut(lines[0])[0])}”.</p>` : ''}</figure>`; };
export function picture(lines) {
  const [, kind, head] = lines[0].match(/^@(\w+) ?(.*)$/);
  if (!PICTURES[kind]) throw new Error(`Unknown picture @${kind}`);
  return PICTURES[kind](head, lines.slice(1));
}

/* ---------- Lessons ---------- */
// A picture or example runs until an empty line or the start of something else.
const more = (l) => l?.trim() && !/^(#|##|!|\*|:|=|\?|-) |^@/.test(l);
export function parseLessons(src) {
  const out = {}; let t = null, open = null;
  const lines = src.replace(/\r/g, '').split('\n');
  const push = (kind, v) => { const last = t.blocks.at(-1); if (last?.kind === kind && open === kind) last.items.push(v); else t.blocks.push({ kind, items: [v] }); open = kind; };
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i].trimEnd();
    if (!l) { open = null; continue; }
    if (l.startsWith('# ')) { const [id, goal] = cut(l.slice(2), 2); t = out[id] = { id, goal, blocks: [], terms: [] }; open = null; continue; }
    if (!t) throw new Error(`Text before the first topic: ${l}`);
    if (l[0] === '@' || l.startsWith('? ')) { const b = [l]; while (more(lines[i + 1])) b.push(lines[++i].trimEnd()); t.blocks.push(l[0] === '@' ? { kind: 'pic', html: picture(b), src: b } : { kind: 'example', items: [b[0].slice(2), ...b.slice(1)] }); open = null; continue; }
    if (l.startsWith('## ')) { t.blocks.push({ kind: 'head', items: [l.slice(3)] }); open = null; }
    else if (l.startsWith('- ')) push('list', l.slice(2));
    else if (l.startsWith('= ')) push('eq', cut(l.slice(2), 2));
    else if (l.startsWith(': ')) { const [term, definition] = cut(l.slice(2), 2); t.terms.push({ term: flat(term), definition: flat(definition ?? '') }); }
    else if (l.startsWith('! ')) push('oops', l.slice(2));
    else if (l.startsWith('* ')) push('tip', l.slice(2));
    else push('p', l);
  }
  return out;
}
// Text pieces from notes.js as HTML: bold, small numbers and highlighting.
const small = (t, v) => v.split(' ').reduceRight((x, k) => `<${k}>${x}</${k}>`, esc(t));
export function runsHTML(rs) {
  let out = '';
  for (let i = 0; i < rs.length;) {
    const { c, pen } = rs[i]; let h = '';
    for (; i < rs.length && rs[i].c === c && rs[i].pen === pen; i++) { const r = rs[i], t = r.v ? small(r.t, r.v) : esc(r.t); h += r.b ? `<b>${t}</b>` : t; }
    if (pen) h = `<mark class="pen" data-h="${pen}">${h}</mark>`;
    out += c ? `<mark class="hl" data-h="${c}">${h}</mark>` : h;
  }
  return out;
}
const DRAW = {
  p: (l) => l.map((x) => `<p ${x.id}>${x.html}</p>`).join(''),
  head: ([x]) => `<h2 ${x.id}>${x.html}</h2>`,
  list: (l) => `<ul>${l.map((x) => `<li ${x.id}>${x.html}</li>`).join('')}</ul>`,
  eq: (l) => `<div class="eqs">${l.map((x, i) => (x.part === 'mean' ? '' : `<div><b ${x.id}>${x.html}</b>${l[i + 1]?.part === 'mean' ? `<span ${l[i + 1].id}>${l[i + 1].html}</span>` : ''}</div>`)).join('')}</div>`,
  oops: (l) => `<div class="aside oops"><b>Common mistake</b>${DRAW.p(l)}</div>`,
  tip: (l) => `<div class="aside hint"><b>On the exam</b>${DRAW.p(l)}</div>`,
  example: ([q, ...l]) => `<div class="worked"><b>Worked example</b>${DRAW.p([q])}<ol>${l.map((x) => `<li ${x.id}>${x.html}</li>`).join('')}</ol></div>`,
};
// One topic as HTML: its goal, its lesson and its key words, with the student's own highlights (saved) on top.
export function topicHTML(t, saved = []) {
  const list = own(notes(t), saved).map((x) => ({ ...x, id: `data-t="${x.n}"`, html: runsHTML(x.rs) })), of = (part) => list.filter((x) => x.part === part), defs = of('def');
  return {
    list, goal: of('goal')[0],
    read: t.blocks.map((b) => (b.kind === 'pic' ? b.html : DRAW[b.kind](list.filter((x) => x.block === b)))).join(''),
    words: of('term').map((x, i) => `<div><dt ${x.id}>${x.html}</dt><dd ${defs[i].id}>${defs[i].html}</dd></div>`).join(''),
  };
}
export const lessonHTML = (t) => topicHTML(t).read;

/* ---------- Practice ---------- */
export function parsePractice(src) {
  const mcq = [], frq = []; let q = null, part = null;
  const lines = src.replace(/\r/g, '').split('\n');
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i].trimEnd(); if (!l || l.startsWith('~ ')) continue; // ~ lines check our arithmetic in the tests
    if (l.startsWith('q ')) { const [topic, question] = cut(l.slice(2), 2); q = { topic, question, pic: '', right: '', wrong: [], why: '' }; part = null; mcq.push(q); }
    else if (l.startsWith('f ')) { const [topics, title] = cut(l.slice(2), 2); q = { topics: topics.split(/,\s*/), title, stem: [], pic: '', parts: [] }; part = null; frq.push(q); }
    else if (l[0] === '@') { const b = [l]; while (lines[i + 1]?.trim()) b.push(lines[++i].trimEnd()); q.pic += picture(b); }
    else if (q.parts) {
      const m = l.match(/^a (\d) \| (.+)$/);
      if (m) q.parts.push(part = { points: Number(m[1]), task: m[2], earns: [], model: [] });
      else if (l.startsWith('* ')) part.earns.push(l.slice(2));
      else if (l.startsWith('= ')) part.model.push(l.slice(2));
      else if (!part) q.stem.push(l); else throw new Error(`Stray line: ${l}`);
    } else if (l.startsWith('+ ')) q.right = l.slice(2);
    else if (l.startsWith('- ')) q.wrong.push(l.slice(2));
    else if (l.startsWith('= ')) q.why = l.slice(2);
    else throw new Error(`Stray line: ${l}`);
  }
  // Mix the choices the same way every time, so a question looks the same when a student comes back.
  for (const x of mcq) {
    const all = [x.right, ...x.wrong]; let h = 7; for (const c of x.question) h = (h * 31 + c.codePointAt(0)) >>> 0;
    if (all.every((v) => /^[−-]?[\d.,]+/.test(v))) { const n = (v) => Number(v.replace('−', '-').replace(/,/g, '').match(/^-?[\d.]+/)[0]); all.sort((a, b) => n(a) - n(b)); }
    else for (let i = all.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d) >>> 0; h = Math.imul(h ^ (h >>> 12), 0x297a2d39) >>> 0; const j = (h ^ (h >>> 15)) >>> 0; [all[i], all[j % (i + 1)]] = [all[j % (i + 1)], all[i]]; }
    x.options = all; x.answer = all.indexOf(x.right);
  }
  return { mcq, frq };
}
