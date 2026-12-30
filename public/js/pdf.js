// Makes a PDF file in the browser, with no library. A page is a list of drawings:
//   { k: 't', f: font, s: size, x, y, t: text, c: color, a: angle, halo: width of a white edge }
//   { k: 'p', d: [['M', x, y], ['L', x, y], ['C', ...six numbers], ['Z']], fill, stroke, w: line width, dash }
//   { k: 'a', x, y, w, h, url }       a link
// x and y are in points from the top left corner. The same list becomes a picture for the preview and for printing.
export const PAGE = [612, 792]; // US Letter

/* ---------- Fonts ---------- */
export function readFont(buffer) {
  const v = new DataView(buffer), tables = {}, n = v.getUint16(4);
  for (let i = 0; i < n; i++) { const o = 12 + i * 16; tables[String.fromCharCode(...new Uint8Array(buffer, o, 4))] = v.getUint32(o + 8); }
  const em = v.getUint16(tables.head + 18), count = v.getUint16(tables.hhea + 34), glyphs = v.getUint16(tables.maxp + 4), map = new Map();
  const box = [0, 1, 2, 3].map((i) => Math.round((v.getInt16(tables.head + 36 + i * 2) * 1000) / em)), up = v.getInt16(tables.hhea + 4), down = v.getInt16(tables.hhea + 6);
  const adv = Array.from({ length: glyphs }, (_, g) => (v.getUint16(tables.hmtx + Math.min(g, count - 1) * 4) * 1000) / em);
  const c = tables.cmap; let at = 0;
  for (let i = 0; i < v.getUint16(c + 2); i++) { const o = c + v.getUint32(c + 8 + i * 8); if (v.getUint16(o) === 4) at = o; }
  const seg = v.getUint16(at + 6) / 2;
  for (let i = 0; i < seg; i++) {
    const end = v.getUint16(at + 14 + i * 2), from = v.getUint16(at + 16 + seg * 2 + i * 2), delta = v.getInt16(at + 16 + seg * 4 + i * 2), ro = at + 16 + seg * 6 + i * 2, off = v.getUint16(ro);
    for (let ch = from; ch <= end && ch !== 0xffff; ch++) { let g = off ? v.getUint16(ro + off + (ch - from) * 2) : ch; if (off && !g) continue; g = (g + delta) & 0xffff; if (g) map.set(ch, g); }
  }
  return { bytes: new Uint8Array(buffer), map, adv, box, up: Math.round((up * 1000) / em), down: Math.round((down * 1000) / em) };
}
export const FONTS = ['text', 'bold', 'head', 'extra'];
// Letters no font has: small letters are drawn from the normal ones.
const LOW = { ᵢ: 'i', ᵣ: 'r', ᵧ: 'γ', ₒ: 'o', ₓ: 'x', ₖ: 'k', ₚ: 'p', ₛ: 's' };
export const plainer = (t) => t.replace(/[ᵢᵣᵧₒₓₖₚₛ]/g, (c) => `\u0001${LOW[c]}`);
export class Fonts {
  constructor(files) { this.f = Object.fromEntries(FONTS.map((k, i) => [k, readFont(files[i])])); }
  // Splits a text into pieces that one font can draw. Unknown letters are reported by the tests.
  split(t, f) {
    const out = [];
    for (const ch of t) { const cp = ch.codePointAt(0); if (cp === 0x200b) continue; const k = this.f[f].map.has(cp) ? f : this.f.text.map.has(cp) ? 'text' : this.f.extra.map.has(cp) ? 'extra' : f, last = out.at(-1); if (last?.f === k) last.t += ch; else out.push({ f: k, t: ch }); }
    return out;
  }
  has(ch) { const cp = ch.codePointAt(0); return ['text', 'bold', 'extra'].some((k) => this.f[k].map.has(cp)); }
  width(t, f, s) { let w = 0; for (const p of this.split(t, f)) { const { map, adv } = this.f[p.f]; for (const ch of p.t) w += adv[map.get(ch.codePointAt(0)) ?? 0]; } return (w * s) / 1000; }
}

/* ---------- SVG pictures become drawings ---------- */
const num = /-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g;
export function pathOf(d) {
  const out = []; let x = 0, y = 0, sx = 0, sy = 0, px = 0, py = 0, before = '';
  const curve = (a, b, c, e, f, g) => { out.push(['C', a, b, c, e, f, g]); px = c; py = e; x = f; y = g; };
  for (const m of d.matchAll(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/gi)) {
    const K = m[1].toUpperCase(), rel = K !== m[1], size = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 }[K];
    // An arc's two flags can be written with no space after them.
    const v = K === 'A' ? [...m[2].matchAll(/(-?[\d.]+)[ ,]+(-?[\d.]+)[ ,]+(-?[\d.]+)[ ,]+([01])[ ,]*([01])[ ,]*(-?[\d.]+)[ ,]*(-?[\d.]+)/g)].flatMap((a) => a.slice(1).map(Number)) : (m[2].match(num) ?? []).map(Number);
    if (K === 'Z') { out.push(['Z']); x = sx; y = sy; before = K; continue; }
    for (let i = 0; i < v.length; i += size) {
      const p = v.slice(i, i + size), X = rel ? x : 0, Y = rel ? y : 0;
      if (K === 'M' || K === 'L') { x = p[0] + X; y = p[1] + Y; const first = K === 'M' && !i; if (first) { sx = x; sy = y; } out.push([first ? 'M' : 'L', x, y]); }
      else if (K === 'H') { x = p[0] + X; out.push(['L', x, y]); } else if (K === 'V') { y = p[0] + Y; out.push(['L', x, y]); }
      else if (K === 'C') curve(p[0] + X, p[1] + Y, p[2] + X, p[3] + Y, p[4] + X, p[5] + Y);
      else if (K === 'S') { const c = 'CS'.includes(before) && before ? [2 * x - px, 2 * y - py] : [x, y]; curve(...c, p[0] + X, p[1] + Y, p[2] + X, p[3] + Y); }
      else if (K === 'Q' || K === 'T') { const q = K === 'Q' ? [p[0] + X, p[1] + Y] : 'QT'.includes(before) && before ? [2 * x - px, 2 * y - py] : [x, y], e = K === 'Q' ? [p[2] + X, p[3] + Y] : [p[0] + X, p[1] + Y]; curve(x + (2 / 3) * (q[0] - x), y + (2 / 3) * (q[1] - y), e[0] + (2 / 3) * (q[0] - e[0]), e[1] + (2 / 3) * (q[1] - e[1]), ...e); [px, py] = q; }
      else arc(p, X, Y);
      before = K;
    }
  }
  function arc([rx, ry, turn, large, sweep, ex, ey], X, Y) {
    ex += X; ey += Y; if (!rx || !ry || (ex === x && ey === y)) { x = ex; y = ey; out.push(['L', x, y]); return; }
    const f = (turn * Math.PI) / 180, co = Math.cos(f), si = Math.sin(f), dx = (x - ex) / 2, dy = (y - ey) / 2, a = co * dx + si * dy, b = -si * dx + co * dy, big = Math.sqrt((a / rx) ** 2 + (b / ry) ** 2); if (big > 1) { rx *= big; ry *= big; }
    const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * b * b - ry * ry * a * a) / (rx * rx * b * b + ry * ry * a * a))), cx = (k * rx * b) / ry, cy = (-k * ry * a) / rx, mx = co * cx - si * cy + (x + ex) / 2, my = si * cx + co * cy + (y + ey) / 2;
    const t0 = Math.atan2((b - cy) / ry, (a - cx) / rx); let span = Math.atan2((-b - cy) / ry, (-a - cx) / rx) - t0; if (sweep && span < 0) span += 2 * Math.PI; if (!sweep && span > 0) span -= 2 * Math.PI;
    const n = Math.max(1, Math.ceil(Math.abs(span) / (Math.PI / 2))), s = span / n, h = (4 / 3) * Math.tan(s / 4), at = (u, v) => [mx + co * rx * u - si * ry * v, my + si * rx * u + co * ry * v];
    for (let i = 0; i < n; i++) { const p = t0 + i * s, q = p + s; curve(...at(Math.cos(p) - h * Math.sin(p), Math.sin(p) + h * Math.cos(p)), ...at(Math.cos(q) + h * Math.sin(q), Math.sin(q) - h * Math.cos(q)), ...at(Math.cos(q), Math.sin(q))); }
    x = ex; y = ey;
  }
  return out;
}
const K = 0.5523;
export const oval = (x, y, a, b = a) => [['M', x + a, y], ['C', x + a, y + b * K, x + a * K, y + b, x, y + b], ['C', x - a * K, y + b, x - a, y + b * K, x - a, y], ['C', x - a, y - b * K, x - a * K, y - b, x, y - b], ['C', x + a * K, y - b, x + a, y - b * K, x + a, y], ['Z']];
export const rect = (x, y, w, h, r = 0) => { r = Math.min(r, w / 2, h / 2); if (!r) return [['M', x, y], ['L', x + w, y], ['L', x + w, y + h], ['L', x, y + h], ['Z']]; const c = r * (1 - K); return [['M', x + r, y], ['L', x + w - r, y], ['C', x + w - c, y, x + w, y + c, x + w, y + r], ['L', x + w, y + h - r], ['C', x + w, y + h - c, x + w - c, y + h, x + w - r, y + h], ['L', x + r, y + h], ['C', x + c, y + h, x, y + h - c, x, y + h - r], ['L', x, y + r], ['C', x, y + c, x + c, y, x + r, y], ['Z']]; };
const clean = (t) => t.replace(/&(amp|lt|gt|quot|#39);/g, (_, k) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" })[k]);
// Reads the simple SVG that lesson.js writes: path, circle, ellipse, rect, g, text and tspan.
export function drawingsOf(svg, fonts) {
  const [, w, h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), ops = [], stack = []; let words = null;
  for (const m of svg.matchAll(/<(\/?)([a-z]+)([^>]*?)(\/?)>|([^<]+)/g)) {
    if (m[5] !== undefined) { if (words) words.parts.push({ t: clean(m[5]), s: stack.at(-1).size, dy: words.dy }); continue; }
    const [, end, tag, raw, closed] = m;
    if (end) { stack.pop(); if (tag === 'text') { say(words); words = null; } continue; }
    const a = Object.fromEntries([...raw.matchAll(/([\w-]+)="([^"]*)"/g)].map((x) => [x[1], x[2]])), up = stack.at(-1) ?? {}, n = (k) => Number(a[k] ?? 0);
    const own = { size: Number(a['font-size'] ?? up.size ?? 14), fill: a.fill ?? up.fill ?? '#17191c', halo: a['paint-order'] ? Number(a['stroke-width']) : up.halo };
    const look = { fill: (a.fill ?? up.fill) === 'none' ? '' : a.fill ?? up.fill, stroke: a.stroke && a.stroke !== 'none' ? a.stroke : '', w: Number(a['stroke-width'] ?? 1), dash: a['stroke-dasharray']?.split(/[ ,]+/).map(Number) };
    if (tag === 'path') ops.push({ k: 'p', d: pathOf(a.d), ...look, fill: a.fill ? look.fill : a.stroke ? '' : look.fill });
    else if (tag === 'circle') ops.push({ k: 'p', d: oval(n('cx'), n('cy'), n('r')), ...look }); else if (tag === 'ellipse') ops.push({ k: 'p', d: oval(n('cx'), n('cy'), n('rx'), n('ry')), ...look });
    else if (tag === 'rect') ops.push({ k: 'p', d: rect(n('x'), n('y'), n('width'), n('height'), n('rx')), ...look });
    else if (tag === 'text') { const t = a.transform?.match(/translate\((-?[\d.]+) (-?[\d.]+)\) rotate\((-?[\d.]+)\)/); words = { x: t ? Number(t[1]) : n('x'), y: t ? Number(t[2]) : n('y'), a: t ? Number(t[3]) : 0, anchor: a['text-anchor'] ?? 'start', c: own.fill, halo: own.halo, dy: 0, parts: [] }; }
    else if (tag === 'tspan' && words) words.dy += n('dy');
    if (!closed) stack.push(own);
  }
  function say({ x, y, a, anchor, c, halo, parts }) {
    const all = parts.flatMap((p) => smaller(p.t, p.s, p.dy).flatMap((q) => fonts.split(q.t, 'bold').map((z) => ({ ...q, ...z })))), wide = all.map((p) => fonts.width(p.t, p.f, p.s)), r = (a * Math.PI) / 180; let at = -wide.reduce((p, q) => p + q, 0) * { start: 0, middle: 0.5, end: 1 }[anchor];
    all.forEach((p, i) => { ops.push({ k: 't', f: p.f, s: p.s, t: p.t, c, a, halo, x: x + at * Math.cos(r) - p.dy * Math.sin(r), y: y + at * Math.sin(r) + p.dy * Math.cos(r) }); at += wide[i]; });
  }
  return { w: Number(w), h: Number(h), ops };
}
// Splits off the small letters no font has, and lowers them.
export const smaller = (t, s, dy = 0) => plainer(t).split(/(\u0001.)/).filter(Boolean).map((p) => (p[0] === '\u0001' ? { t: p[1], s: s * 0.68, dy: dy + s * 0.2 } : { t: p, s, dy }));
export function place(ops, x, y, z = 1) {
  return ops.map((o) => {
    if (o.k === 't') return { ...o, x: x + o.x * z, y: y + o.y * z, s: o.s * z, halo: o.halo && o.halo * z };
    if (o.k === 'a') return { ...o, x: x + o.x * z, y: y + o.y * z, w: o.w * z, h: o.h * z };
    return { ...o, w: (o.w ?? 1) * z, dash: o.dash?.map((v) => v * z), d: o.d.map(([c, ...p]) => [c, ...p.map((v, i) => (i % 2 ? y : x) + v * z)]) };
  });
}

/* ---------- A page as a picture, for the preview and for printing ---------- */
const esc = (v) => v.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), r2 = (v) => Math.round(v * 100) / 100;
const FACE = { text: 'Notes', bold: 'Notes bold', head: 'Notes head', extra: 'Notes extra' }; // the same files as in the PDF: see style.css
export const pageSVG = (ops, label = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PAGE[0]} ${PAGE[1]}" role="img" aria-label="${esc(label)}" style="font-kerning:none;font-variant-ligatures:none"><rect width="${PAGE[0]}" height="${PAGE[1]}" fill="#fff"/>${ops.map((o) => {
  if (o.k === 'a') return '';
  if (o.k === 't') return `<text ${o.a ? `transform="translate(${r2(o.x)} ${r2(o.y)}) rotate(${o.a})"` : `x="${r2(o.x)}" y="${r2(o.y)}"`} font-size="${r2(o.s)}" fill="${o.c}" font-family="${FACE[o.f]}"${o.halo ? ` stroke="#fff" stroke-width="${r2(o.halo)}" paint-order="stroke"` : ''}>${esc(o.t).replace(/ /g, '\u00a0')}</text>`;
  return `<path d="${o.d.map(([c, ...p]) => c + p.map(r2).join(' ')).join('')}" fill="${o.fill || 'none'}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${r2(o.w ?? 1)}" stroke-linecap="round" stroke-linejoin="round"` : ''}${o.dash ? ` stroke-dasharray="${o.dash.map(r2).join(' ')}"` : ''}/>`;
}).join('')}</svg>`;

/* ---------- The PDF file ---------- */
const text8 = new TextEncoder(), hex4 = (n) => n.toString(16).padStart(4, '0').toUpperCase(), utf16 = (t) => `<FEFF${[...Array(t.length)].map((_, i) => hex4(t.charCodeAt(i))).join('')}>`;
async function pack(bytes) {
  if (typeof CompressionStream === 'undefined') return [bytes, ''];
  return [new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()), '/Filter/FlateDecode'];
}
const rgb = (c) => { const h = c === 'white' ? 'ffffff' : c.length === 4 ? [...c.slice(1)].map((x) => x + x).join('') : c.slice(1); return [0, 2, 4].map((i) => r2(parseInt(h.slice(i, i + 2), 16) / 255)).join(' '); };
function drawPage(ops, fonts, used) {
  const out = [`1 0 0 -1 0 ${PAGE[1]} cm 1 J 1 j`];
  for (const o of ops) {
    if (o.k === 't') {
      const { map } = fonts.f[o.f], r = ((o.a ?? 0) * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r), codes = [...o.t].map((ch) => { const g = map.get(ch.codePointAt(0)) ?? 0; used[o.f].set(g, ch); return hex4(g); }).join('');
      const at = `BT /${o.f} ${r2(o.s)} Tf ${[c, s, s, -c, o.x, o.y].map(r2).join(' ')} Tm`;
      if (o.halo) out.push(`1 1 1 RG ${r2(o.halo)} w ${at} 1 Tr <${codes}> Tj ET`);
      out.push(`${rgb(o.c)} rg ${at} 0 Tr <${codes}> Tj ET`);
    } else if (o.k === 'p' && (o.fill || o.stroke)) {
      const d = o.d.map(([c, ...p]) => (c === 'Z' ? 'h' : `${p.map(r2).join(' ')} ${{ M: 'm', L: 'l', C: 'c' }[c]}`)).join(' ');
      out.push(`${o.fill ? `${rgb(o.fill)} rg ` : ''}${o.stroke ? `${rgb(o.stroke)} RG ${r2(o.w ?? 1)} w [${(o.dash ?? []).map(r2).join(' ')}] 0 d ` : ''}${d} ${o.fill && o.stroke ? 'B' : o.fill ? 'f' : 'S'}`);
    }
  }
  return out.join('\n');
}
export async function makePDF(pages, fonts, { title, outline = [] }) {
  const parts = [], at = []; let size = 0;
  const put = (v) => { const b = typeof v === 'string' ? text8.encode(v) : v; parts.push(b); size += b.length; };
  const obj = (n, body) => { at[n] = size; put(`${n} 0 obj\n${body}\nendobj\n`); };
  const stream = async (n, bytes, more = '') => { const [b, how] = await pack(bytes); at[n] = size; put(`${n} 0 obj\n<<${more}${how}/Length ${b.length}>>\nstream\n`); put(b); put('\nendstream\nendobj\n'); };
  const used = Object.fromEntries(FONTS.map((k) => [k, new Map()])), F = 4, P = F + FONTS.length * 5, L = P + pages.length * 2; let links = L + (outline.length ? outline.length + 1 : 0);
  put('%PDF-1.7\n%\u00e2\u00e3\u00cf\u00d3\n');
  const list = [];
  for (let i = 0; i < pages.length; i++) {
    const ann = pages[i].filter((o) => o.k === 'a').map((o) => { const n = links++; list.push([n, `<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[${[o.x, PAGE[1] - o.y - o.h, o.x + o.w, PAGE[1] - o.y].map(r2).join(' ')}]${o.page === undefined ? `/A<</S/URI/URI(${o.url.replace(/[()\\]/g, '\\$&')})>>` : `/Dest[${P + o.page * 2} 0 R/XYZ 0 ${r2(PAGE[1] - (o.top ?? 0))} 0]`}>>`]); return `${n} 0 R`; });
    obj(P + i * 2, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${PAGE.join(' ')}]/Contents ${P + i * 2 + 1} 0 R/Resources<</Font<<${FONTS.map((k, j) => `/${k} ${F + j * 5} 0 R`).join('')}>>>>${ann.length ? `/Annots[${ann.join(' ')}]` : ''}>>`);
    await stream(P + i * 2 + 1, text8.encode(drawPage(pages[i], fonts, used)));
  }
  for (const [n, body] of list) obj(n, body);
  for (let j = 0; j < FONTS.length; j++) {
    const k = FONTS[j], f = fonts.f[k], n = F + j * 5, name = `APST${'ABCD'[j]}+${{ text: 'SourceSans3-Regular', bold: 'SourceSans3-SemiBold', head: 'BricolageGrotesque-SemiBold', extra: 'NotoSansMath' }[k]}`.replace('APST', 'APSTX'), map = [...used[k]].sort((a, b) => a[0] - b[0]);
    obj(n, `<</Type/Font/Subtype/Type0/BaseFont/${name}/Encoding/Identity-H/DescendantFonts[${n + 1} 0 R]/ToUnicode ${n + 4} 0 R>>`);
    obj(n + 1, `<</Type/Font/Subtype/CIDFontType2/BaseFont/${name}/CIDSystemInfo<</Registry(Adobe)/Ordering(Identity)/Supplement 0>>/FontDescriptor ${n + 2} 0 R/CIDToGIDMap/Identity/DW 500/W[${map.map(([g]) => `${g}[${Math.round(f.adv[g])}]`).join('')}]>>`);
    obj(n + 2, `<</Type/FontDescriptor/FontName/${name}/Flags 4/FontBBox[${f.box.join(' ')}]/ItalicAngle 0/Ascent ${f.up}/Descent ${f.down}/CapHeight 660/StemV ${k === 'text' ? 80 : 120}/FontFile2 ${n + 3} 0 R>>`);
    await stream(n + 3, f.bytes, `/Length1 ${f.bytes.length}`);
    const rows = map.filter(([g]) => g).map(([g, ch]) => `<${hex4(g)}><${[...Array(ch.length)].map((_, i) => hex4(ch.charCodeAt(i))).join('')}>`), groups = []; for (let i = 0; i < rows.length; i += 100) { const x = rows.slice(i, i + 100); groups.push(`${x.length} beginbfchar\n${x.join('\n')}\nendbfchar`); }
    await stream(n + 4, text8.encode(`/CIDInit/ProcSet findresource begin 12 dict begin begincmap/CIDSystemInfo<</Registry(Adobe)/Ordering(UCS)/Supplement 0>>def/CMapName/Adobe-Identity-UCS def/CMapType 2 def 1 begincodespacerange<0000><FFFF>endcodespacerange\n${groups.join('\n')}\nendcmap CMapName currentdict/CMap defineresource pop end end`));
  }
  if (outline.length) { obj(L, `<</Type/Outlines/First ${L + 1} 0 R/Last ${L + outline.length} 0 R/Count ${outline.length}>>`); outline.forEach((o, i) => obj(L + 1 + i, `<</Title${utf16(o.title)}/Parent ${L} 0 R/Dest[${P + o.page * 2} 0 R/XYZ 0 ${r2(PAGE[1] - o.top)} 0]${i ? `/Prev ${L + i} 0 R` : ''}${i < outline.length - 1 ? `/Next ${L + i + 2} 0 R` : ''}>>`)); }
  obj(1, `<</Type/Catalog/Pages 2 0 R/Lang(en-US)/ViewerPreferences<</DisplayDocTitle true>>${outline.length ? `/Outlines ${L} 0 R` : ''}>>`);
  obj(2, `<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_, i) => `${P + i * 2} 0 R`).join(' ')}]>>`);
  obj(3, `<</Title${utf16(title)}/Author${utf16('APST')}/Creator${utf16('apst.vercel.app')}>>`);
  const start = size, all = at.length; put(`xref\n0 ${all}\n`); for (let i = 0; i < all; i++) put(at[i] === undefined ? `0000000000 65535 f \n` : `${String(at[i]).padStart(10, '0')} 00000 n \n`);
  put(`trailer\n<</Size ${all}/Root 1 0 R/Info 3 0 R>>\nstartxref\n${start}\n%%EOF\n`);
  return new Blob(parts, { type: 'application/pdf' });
}
