// Lays out study notes on Letter pages: one topic, or a whole unit with a cover. It returns lists of drawings for pdf.js.
import { notes, own, runs, PENS } from './notes.js';
import { cut } from './lesson.js';
import { PAGE, drawingsOf, oval, pathOf, place, rect, smaller } from './pdf.js';

const [W, H] = PAGE, X = 58, WIDE = W - X * 2, TOP = 62, END = H - 56, INK = '#17191c', MUTE = '#565c63', LINE = '#d9dcde';
const SOFT = Object.fromEntries(PENS.map((p) => [p.k, p.soft])), FULL = Object.fromEntries(PENS.map((p) => [p.k, p.color]));
const RING = ['M52.5 3.1A47 47 0 0 1 93.9 33.2L70.8 40.3A23 23 0 0 0 52.8 27.2Z', 'M95.4 37.8A47 47 0 0 1 79.6 86.5L65.7 66.8A23 23 0 0 0 72.6 45.6Z', 'M75.6 89.4A47 47 0 0 1 24.4 89.4L38.8 70.1A23 23 0 0 0 61.2 70.1Z', 'M20.4 86.5A47 47 0 0 1 4.6 37.8L27.4 45.6A23 23 0 0 0 34.3 66.8Z', 'M6.1 33.2A47 47 0 0 1 47.5 3.1L47.2 27.2A23 23 0 0 0 29.2 40.3Z'];
const HUES = ['#8fcdab', '#b7a5e6', '#8cc6e0', '#f0a6bc', '#f6bd90'];
const ring = (x, y, w, on, apart = 0) => RING.flatMap((d, i) => { const a = ((36 + i * 72 - 90) * Math.PI) / 180; return place([{ k: 'p', d: pathOf(d), fill: on === 'white' ? '#ffffff' : on ? HUES[i] : '#ffffff', stroke: on ? '' : INK, w: 2 }], x + Math.cos(a) * apart, y + Math.sin(a) * apart, w / 100); });

export function layout({ course, unit, topics, examples = {}, saved = {}, answers = 'near', color = true, mine = true, whole = false, fonts }) {
  const pages = [], outline = [], P = color ? course.pastel : '#ffffff', C = color ? course.color : INK, S = color ? course.soft : '#ffffff'; let page = null, y = 0, head = '';
  const say = (t, x, at, { f = 'text', s = 10.5, c = INK, a = 0, to = 'start' } = {}) => { const parts = smaller(t, s).flatMap((p) => fonts.split(p.t, f).map((q) => ({ ...p, ...q }))), wide = parts.map((p) => fonts.width(p.t, p.f, p.s)); let px = x - wide.reduce((m, n) => m + n, 0) * { start: 0, middle: 0.5, end: 1 }[to]; return parts.map((p, i) => { const o = { k: 't', f: p.f, s: p.s, t: p.t, c, a, x: px, y: at + p.dy }; px += wide[i]; return o; }); };
  const fresh = (cover = false) => { page = []; pages.push(page); y = TOP; if (!cover && pages.length > 1) { page.push(...say(head, X, 38, { s: 9, c: MUTE }), ...say(course.name, W - X, 38, { s: 9, c: MUTE, to: 'end' }), { k: 'p', d: [['M', X, 45], ['L', W - X, 45]], stroke: LINE, w: 0.7 }); } };

  /* ----- Text that wraps ----- */
  // Pieces of text become lines: { ops, h }. Marks go behind the words.
  function wrap(rs, width, { s = 10.5, lead = 1.48, f = 'text', c = INK } = {}) {
    const words = []; let word = { w: 0, bits: [] };
    const bit = (t, r) => { const deep = r.v ? r.v.split(' ') : [], z = s * 0.7 ** deep.length, dy = deep.reduce((m, k, i) => m + (k === 'sub' ? 0.2 : -0.36) * s * 0.7 ** i, 0); for (const p of smaller(t, z, dy)) for (const q of fonts.split(p.t, r.b && f === 'text' ? 'bold' : f)) { const w = fonts.width(q.t, q.f, p.s); word.bits.push({ ...q, s: p.s, dy: p.dy, w, m: mine && r.pen ? FULL[r.pen] : color && r.c ? SOFT[r.c] : '', c: r.ink ?? c }); word.w += w; } };
    for (const r of rs) for (const t of r.t.split(/( +|(?<=[-–/])(?=\p{L}))/u)) { if (!t) { if (r.t.match(/[-–/]\p{L}/u) && word.bits.length) { words.push(word); word = { w: 0, bits: [] }; } continue; } if (/^ +$/.test(t)) { if (word.bits.length) words.push(word); word = { w: 0, bits: [] }; bit(' ', r); word.gap = true; words.push(word); word = { w: 0, bits: [] }; } else bit(t, r); }
    if (word.bits.length) words.push(word);
    const lines = []; let line = [], w = 0;
    const flush = () => { while (line.at(-1)?.gap) line.pop(); if (line.length) lines.push(line); line = []; w = 0; };
    for (const x of words) { if (w + x.w > width && line.length && !x.gap) flush(); if (x.gap && !line.length) continue; line.push(x); w += x.w; }
    flush();
    const h = s * lead, base = h * 0.5 + s * 0.34;
    return lines.map((l) => {
      const back = [], front = []; let x = 0, run = null;
      for (const b of l.flatMap((q) => q.bits)) {
        if (b.m) { if (run?.m === b.m && Math.abs(run.x + run.w - x) < 0.01) run.w += b.w; else back.push(run = { m: b.m, x, w: b.w }); } else run = null;
        const last = front.at(-1); if (last && last.f === b.f && last.s === b.s && last.y === base + b.dy && last.c === b.c) last.t += b.t; else front.push({ k: 't', f: b.f, s: b.s, t: b.t, c: b.c, x, y: base + b.dy }); x += b.w;
      }
      return { h, w: x, ops: [...back.map((m) => ({ k: 'p', d: rect(m.x - 1.4, base - s * 0.86, m.w + 2.8, s * 1.16, 2.2), fill: m.m })), ...front] };
    });
  }
  const tall = (l) => l.reduce((a, b) => a + b.h, 0);
  const stack = (lines, x = 0, at = 0) => lines.flatMap((l) => { const o = place(l.ops, x, at); at += l.h; return o; });

  /* ----- Placing things on pages ----- */
  // keep: how much room must be left for what follows, so a heading never sits alone at the bottom.
  const put = (ops, h, { x = X, after = 0, keep = 0 } = {}) => { if (y + h + keep > END && y > TOP) fresh(); page.push(...place(ops, x, y)); y += h + after; };
  const lines = (l, { x = X, after = 0, dot } = {}) => l.forEach((q, i) => { const pair = (i === 0 && l.length > 1) || i === l.length - 2; put([...(i || !dot ? [] : dot(q)), ...q.ops], q.h, { x, keep: pair && l.length > 1 ? l[i + 1]?.h ?? 0 : 0, after: i === l.length - 1 ? after : 0 }); });
  const title = (t, keep = 60) => { const l = wrap([{ t }], WIDE, { f: 'head', s: 13.5, lead: 1.3 }); if (y > TOP) y += 8; put(stack(l), tall(l), { after: 5, keep }); };
  const card = (inner, h, { fill, stroke, pad = 11, bar } = {}) => put([{ k: 'p', d: rect(0, 0, WIDE, h + pad * 2, 7), fill, stroke: stroke ?? (color ? '' : '#a9aeb3'), w: 0.9 }, ...(bar ? [{ k: 'p', d: rect(0, 0, 4, h + pad * 2, 0), fill: bar }] : []), ...place(inner, pad + 3, pad)], h + pad * 2, { after: 10 });
  const inside = WIDE - 28;

  const DRAW = {
    p: (l) => l.forEach((x) => lines(wrap(x.rs, WIDE), { after: 6 })),
    head: ([x]) => title(x.rs.map((r) => r.t).join('')),
    list: (l) => { l.forEach((x) => lines(wrap(x.rs, WIDE - 16), { x: X + 16, after: 3, dot: (q) => [{ k: 'p', d: oval(-9, q.h / 2, 1.9), fill: C }] })); y += 4; },
    eq: (l) => { for (let i = 0; i < l.length; i++) { if (l[i].part === 'mean') continue; const a = wrap(l[i].rs.map((r) => ({ ...r, b: true })), WIDE - 18, { s: 13 }), m = l[i + 1]?.part === 'mean' ? wrap(l[i + 1].rs, WIDE - 18, { s: 9.5, c: MUTE }) : [], h = tall(a) + tall(m) + 2; put([{ k: 'p', d: rect(0, 1, 3, h - 2, 1.5), fill: color ? FULL.eq : '#a9aeb3' }, ...stack(a, 14, 0), ...stack(m, 14, tall(a) + 2)], h, { after: 7 }); } },
    aside: (l, name, fill, c) => { const t = l.flatMap((x) => wrap(x.rs, inside, { s: 10.2 })); card([...say(name, 0, 9, { f: 'bold', s: 9.5, c: color ? c : INK }), ...stack(t, 0, 14)], tall(t) + 14, { fill: color ? fill : '#ffffff' }); },
    oops: (l) => DRAW.aside(l, 'Common mistake', '#fdf1f4', '#a3243b'),
    tip: (l) => DRAW.aside(l, 'On the exam', '#fef5ee', '#8f4312'),
    example: ([q, ...l]) => worked('Worked example', q.rs, l.map((x) => x.rs)),
    pic: (b) => { const kind = b.src[0].match(/^@(\w+) ?(.*)$/); (PIC[kind[1]] ?? PIC.fig)(kind[2], b.src.slice(1), b.html); },
  };
  function worked(name, q, steps, open = true) {
    const a = wrap(q, inside, { s: 10.5 }), b = open ? steps.map((r, i) => wrap(i === steps.length - 1 ? r.map((z) => ({ ...z, b: true })) : r, inside - (i === steps.length - 1 ? 0 : 16), { s: 10.2 })) : [], ops = [...say(name, 0, 9, { f: 'bold', s: 9.5, c: C }), ...stack(a, 0, 14)]; let h = 14 + tall(a);
    b.forEach((l, i) => { const last = i === b.length - 1, t = tall(l); h += last ? 7 : 4; if (last) ops.push({ k: 'p', d: rect(-6, h - 3, inside + 12, t + 6, 4), fill: S, stroke: color ? '' : '#a9aeb3', w: 0.7 }); else ops.push(...say(`${i + 1}`, 4, h + l[0].h * 0.5 + 3.2, { f: 'bold', s: 9, c: MUTE, to: 'middle' })); ops.push(...stack(l, last ? 0 : 16, h)); h += t + (last ? 3 : 0); });
    if (!open) { h += 6; for (let i = 0; i < 4; i++) { h += 19; ops.push({ k: 'p', d: [['M', 0, h], ['L', inside, h]], stroke: LINE, w: 0.7 }); } }
    card(ops, h, { fill: '#ffffff', stroke: '#c4c8cb' });
  }
  const caption = (t, w = 380) => { const l = wrap(runs(t), w, { s: 9, c: MUTE }); return { h: tall(l), ops: l.flatMap((q, i) => place(q.ops, (WIDE - q.w) / 2, tall(l.slice(0, i)))) }; };
  const PIC = {
    fig(headline, _, html) {
      const d = drawingsOf(html.match(/<svg[^]*<\/svg>/)[0], fonts), text = html.match(/<figcaption>([^]*?)<\/figcaption>/) ? (/^\d+ \d+ /.test(headline) ? headline.replace(/^\d+ \d+ /, '') : cut(headline)[2]) : '', c = text ? caption(text) : { h: 0, ops: [] };
      const z = Math.min(0.7, 270 / d.w, 172 / d.h); put([...place(d.ops, (WIDE - d.w * z) / 2, 4, z), ...place(c.ops, 0, d.h * z + 9)], d.h * z + 9 + c.h, { after: 11 });
    },
    table(headline, rows) {
      const hd = cut(headline), body = rows.map((r) => cut(r)), n = hd.length, gap = 12, room = WIDE - gap * (n - 1), size = 9.8;
      const need = hd.map((_, i) => Math.max(...[hd, ...body].map((r) => fonts.width(runs(r[i]).map((x) => x.t).join(''), 'bold', size) + 2))), least = hd.map((_, i) => Math.max(...[hd, ...body].flatMap((r) => runs(r[i]).map((x) => x.t).join('').split(' ').map((w) => fonts.width(w, 'bold', size) + 2))));
      let wide = need; const sum = (a) => a.reduce((p, q) => p + q, 0); if (sum(need) > room) { const extra = Math.max(0, room - sum(least)), want = need.map((v, i) => v - least[i]); wide = least.map((v, i) => v + (extra * Math.sqrt(want[i])) / sum(want.map(Math.sqrt))); } else if (sum(need) < room) wide = need.map((v) => v + Math.min(60, (room - sum(need)) / n));
      const row = (r, top) => { const cells = r.map((t, i) => wrap(runs(t).map((x) => ({ ...x, b: x.b || top || !i })), wide[i], { s: size, lead: 1.38 })), h = Math.max(...cells.map(tall)) + 9; let x = 0; return { h, ops: [...cells.flatMap((l, i) => { const o = stack(l, x, 4.5); x += wide[i] + gap; return o; }), { k: 'p', d: [['M', 0, h], ['L', WIDE, h]], stroke: top ? INK : LINE, w: top ? 1 : 0.7 }] }; };
      const a = row(hd, true), all = body.map((r) => row(r)); put(a.ops, a.h, { keep: all[0].h + (all[1]?.h ?? 0) }); for (const r of all) { if (y + r.h > END) { fresh(); put(a.ops, a.h); } put(r.ops, r.h); } y += 12;
    },
    flow(headline, rows, _, round = false) {
      if (headline) { const l = wrap(runs(headline).map((r) => ({ ...r, b: true })), WIDE); put(stack(l), tall(l), { after: 3, keep: Math.min(260, rows.length * 32) }); }
      rows.forEach((r, i) => { const [a, b] = cut(r, 2), l = [...wrap(runs(a).map((x) => ({ ...x, b: true })), WIDE - 30, { s: 10.2 }), ...(b ? wrap(runs(b), WIDE - 30, { s: 10.2 }) : [])], h = tall(l) + 5; put([...(i < rows.length - 1 ? [{ k: 'p', d: [['M', 9, 18], ['L', 9, h + 1]], stroke: color ? P : '#a9aeb3', w: 1.6 }] : []), { k: 'p', d: oval(9, 8.5, 8.2), fill: P, stroke: color ? '' : INK, w: 0.8 }, ...say(String(i + 1), 9, 11.8, { f: 'bold', s: 9.3, to: 'middle' }), ...stack(l, 28, 0)], h); });
      if (round) { const l = wrap([{ t: `Then it starts again at “${runs(cut(rows[0])[0]).map((x) => x.t).join('')}”.` }], WIDE - 30, { s: 9.5, c: MUTE }); put(stack(l, 28), tall(l)); } y += 9;
    },
    cycle: (h, rows) => PIC.flow(h, rows, '', true),
    bars(headline, rows) {
      const all = rows.map((r) => cut(r)), max = Math.max(...all.map((r) => Number(r[1]))), l = wrap(runs(headline).map((r) => ({ ...r, b: true })), WIDE); put(stack(l), tall(l), { after: 4, keep: 60 });
      for (const [n, v, t] of all) { const a = wrap(runs(n), 130, { s: 9.6 }), b = wrap(runs(t || v).map((r) => ({ ...r, b: true })), 140, { s: 9.6 }), h = Math.max(tall(a), 14) + 4, w = Math.max(1.5, (Number(v) / max) * (WIDE - 290)); put([...stack(a, 0, 1), { k: 'p', d: rect(140, 2, w, 11, 2.5), fill: color ? P : '#a9aeb3' }, ...stack(b, 146 + w, 1)], h); } y += 9;
    },
  };

  /* ----- One topic ----- */
  const later = [];
  function topic(t, first) {
    const name = `${t.id} ${t.title}`, k = `${course.id}/${t.id}`, list = own(notes(t.body), mine ? saved[k] : []); head = name;
    if (!page || (whole && pages.length === 1)) fresh();
    if (first) { // the top of the first page
      const l = wrap([{ t: name }], WIDE - 96, { f: 'head', s: 22, lead: 1.16 }), g = wrap(runs(t.body.goal), WIDE - 96, { s: 11 }), h = 62 + tall(l) + tall(g) + 24;
      page.push({ k: 'p', d: rect(0, 0, W, h), fill: P }, ...(color ? [] : [{ k: 'p', d: [['M', X, h], ['L', W - X, h]], stroke: INK, w: 1.4 }]), ...say(`${course.name}, Unit ${unit.n}: ${unit.title}`, X, 46, { s: 10, f: 'bold' }), ...stack(l, X, 56), ...stack(g, X, 62 + tall(l)), ...ring(W - X - 62, 34, 62, color ? 'white' : false)); y = h + 18;
      outline.push({ title: name, page: pages.length - 1, top: 0 });
    } else {
      if (y > H * 0.56) fresh(); else if (y > TOP) y += 20;
      const l = wrap([{ t: name }], WIDE - 28, { f: 'head', s: 16, lead: 1.2 }), g = wrap(runs(t.body.goal), WIDE - 28, { s: 10 }), h = tall(l) + tall(g) + 22; outline.push({ title: name, page: pages.length - 1, top: y - 12 });
      put([{ k: 'p', d: rect(0, 0, WIDE, h, 8), fill: P, stroke: color ? '' : INK, w: 1 }, ...stack(l, 14, 9), ...stack(g, 14, 12 + tall(l))], h, { after: 14 });
    }
    if (color && first) { const has = PENS.filter((p) => list.some((x) => x.rs.some((r) => r.c === p.k))); let x = 0; const ops = has.flatMap((p) => { const o = [{ k: 'p', d: rect(x, 1, 16, 9, 2.5), fill: p.soft }, ...say(p.name, x + 21, 9, { s: 9.2, c: MUTE })]; x += 36 + fonts.width(p.name, 'text', 9.2); return o; }); if (has.length) put(ops, 12, { after: 9 }); }
    for (const b of t.body.blocks) if (b.kind === 'pic') DRAW.pic(b); else DRAW[b.kind](list.filter((x) => x.block === b));
    if (t.body.terms.length) {
      title('Key words', 74); const a = list.filter((x) => x.part === 'term'), d = list.filter((x) => x.part === 'def');
      a.forEach((x, i) => { const l = wrap(x.rs.map((r) => ({ ...r, b: true })), 138, { s: 10 }), m = wrap(d[i].rs, WIDE - 152, { s: 10 }), h = Math.max(tall(l), tall(m)) + 7; put([...stack(l, 0, 3), ...stack(m, 152, 3), { k: 'p', d: [['M', 0, h], ['L', WIDE, h]], stroke: LINE, w: 0.7 }], h); }); y += 12;
    }
    const ex = answers === 'none' ? [] : examples[t.id] ?? [];
    if (ex.length) { title(ex.length > 1 ? 'More examples' : 'One more example', 120); ex.forEach((e, i) => worked(`Example ${i + 1}`, runs(e.q), [...e.steps, e.answer].map(runs), answers === 'near')); if (answers === 'end') later.push([t, ex]); }
  }
  function cover() {
    fresh(true); const at = page; page.push({ k: 'p', d: rect(0, 0, W, 330), fill: P }, ...(color ? [] : [{ k: 'p', d: [['M', X, 330], ['L', W - X, 330]], stroke: INK, w: 1.4 }]), ...ring(W - X - 176, 58, 176, color ? 'white' : false, color ? 7 : 0));
    const l = wrap([{ t: unit.title }], 290, { f: 'head', s: 33, lead: 1.08 }); page.push(...say(course.name, X, 74, { f: 'bold', s: 13 }), ...say(`Unit ${unit.n}`, X, 306 - tall(l) - 10, { f: 'bold', s: 13 }), ...stack(l, X, 306 - tall(l)));
    y = 356; page.push(...say(`${topics.length} topics${unit.extra ? '' : `, ${unit.weight} of the multiple-choice section`}. Check each one off when you know it.`, X, y + 8, { s: 10.5, c: MUTE })); y += 24;
    const step = Math.min(27, (END - y - 6) / topics.length), rows = topics.map((t, i) => ({ t, top: y + i * step })); y = END;
    return () => rows.forEach(({ t, top }, i) => { const n = outline[i].page + 1, b = top + step * 0.66; at.push({ k: 'p', d: rect(X, b - 9.5, 12, 12, 2.5), stroke: '#868c92', w: 1 }, ...say(`${t.id} ${t.title}`, X + 22, b, { s: Math.min(11.5, step * 0.5), f: 'bold' }), ...say(String(n), W - X, b, { s: 10.5, c: MUTE, to: 'end' }), { k: 'p', d: [['M', X, top + step], ['L', W - X, top + step]], stroke: LINE, w: 0.7 }, { k: 'a', x: X, y: top, w: WIDE, h: step, page: outline[i].page, top: outline[i].top }); });
  }
  const contents = whole ? cover() : null;
  topics.forEach((t, i) => topic(t, !whole && !i));
  if (later.length) {
    head = 'Answers'; fresh(); page.splice(0, page.length); page.push(...say('Answers', X, 60, { f: 'head', s: 20 }), ...say(course.name, W - X, 60, { s: 9, c: MUTE, to: 'end' })); y = 78; outline.push({ title: 'Answers', page: pages.length - 1, top: 0 });
    for (const [t, ex] of later) { title(`${t.id} ${t.title}`, 60); ex.forEach((e, i) => { [...e.steps, e.answer].forEach((r, j, all) => { const last = j === all.length - 1, l = wrap(runs(r).map((z) => ({ ...z, b: z.b || last })), WIDE - 70, { s: 10 }); lines(l, { x: X + 70, after: last ? 9 : 1, dot: j ? undefined : (q) => say(`Example ${i + 1}`, -70, q.h * 0.5 + 3.4, { f: 'bold', s: 10, c: C }) }); }); }); y += 4; }
  }
  contents?.();
  const legal = 'AP® is a trademark registered by the College Board, which is not affiliated with, and does not endorse, this site.';
  pages.forEach((p, i) => { if (whole && !i) return p.push(...say(legal, X, H - 30, { s: 7.6, c: MUTE })); p.push(...ring(X, H - 41, 13, color), ...say('APST', X + 18, H - 31, { f: 'bold', s: 9 }), ...say('apst.vercel.app', X + 43, H - 31, { s: 9, c: MUTE }), { k: 'a', x: X, y: H - 44, w: 108, h: 18, url: 'https://apst.vercel.app' }, ...say(`${i + 1} of ${pages.length}`, W - X, H - 31, { s: 9, c: MUTE, to: 'end' })); if (!whole && i === pages.length - 1) p.push(...say(legal, X, H - 17, { s: 7, c: MUTE })); });
  return { pages, outline, title: whole ? `${course.name} Unit ${unit.n}: ${unit.title}` : `${course.name} ${topics[0].id} ${topics[0].title}` };
}
