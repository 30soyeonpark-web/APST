import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { inflateSync } from 'node:zlib';
import { SUBJECTS } from '../public/js/content.js';
import { cut, inline, parseLessons, topicHTML } from '../public/js/lesson.js';
import { notes, own, parseExamples, plain, recolor, runs, PENS } from '../public/js/notes.js';
import { Fonts, FONTS, PAGE, makePDF, pageSVG } from '../public/js/pdf.js';
import { layout } from '../public/js/sheet.js';

const units = Object.entries(SUBJECTS).flatMap(([k, s]) => s.units.map((u) => ({ k, s, u })));
const lessons = (k, n) => import(`../public/lessons/${k}-${n}.js`).then((m) => parseLessons(m.default));
const source = (k, n) => import(`../public/examples/${k}-${n}.js`).then((m) => m.default);
const fonts = new Fonts(await Promise.all(FONTS.map(async (f) => { const b = await readFile(new URL(`../public/fonts/pdf/${f}.ttf`, import.meta.url)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length); })));

test('every topic has at least two more examples, with steps, an answer and right arithmetic', async () => {
  const { sqrt, sin, cos, tan, asin, atan, log10, log, exp, PI, abs } = Math, deg = PI / 180;
  const tools = { sqrt, sin: (d) => sin(d * deg), cos: (d) => cos(d * deg), tan: (d) => tan(d * deg), asin: (x) => asin(x) / deg, atan: (x) => atan(x) / deg, log: log10, ln: log, exp, pi: PI, abs };
  let count = 0;
  for (const { k, u } of units) {
    const text = await source(k, u.n), all = parseExamples(text);
    assert.deepEqual(Object.keys(all).sort(), u.topics.map((t) => t.id).sort(), `${k} unit ${u.n}`);
    for (const [id, list] of Object.entries(all)) { assert.ok(list.length >= 2, `${k} ${id}`); for (const e of list) { count++; assert.ok(e.q && e.steps.length && e.answer, `${k} ${id}: ${e.q}`); assert.doesNotMatch([e.q, ...e.steps, e.answer].join(' '), /—|'|"/, `${k} ${id}`); } }
    for (const l of text.split('\n').filter((x) => x.startsWith('~ '))) { const [sum, want] = l.slice(2).split(' = '), got = new Function(...Object.keys(tools), `return ${sum}`)(...Object.values(tools)); assert.ok(abs(got - want) <= Math.max(1e-9, abs(want) * 0.015), `${k} ${u.n}: ${l}, got ${got}`); }
  }
  assert.ok(count > 900, `${count} examples`);
});

test('every topic is highlighted, and the words stay the same', async () => {
  const none = [];
  for (const { k, u } of units) for (const [id, t] of Object.entries(await lessons(k, u.n))) {
    const list = notes(t), used = new Set(list.flatMap((x) => x.rs.map((r) => r.c).filter(Boolean)));
    if (!used.size) none.push(`${k} ${id}`);
    for (const c of used) assert.ok(PENS.some((p) => p.k === c), `${k} ${id}: ${c}`);
    const { goal, read, words } = topicHTML(t, []); assert.ok(goal && read, `${k} ${id}`); assert.doesNotMatch(goal.html + read + words, /undefined|\bNaN\b|\[object/, `${k} ${id}`);
  }
  assert.deepEqual(none, []);
});

test('pictures, tables and examples in lessons are never empty', async () => {
  for (const { k, u } of units) for (const [id, t] of Object.entries(await lessons(k, u.n))) for (const b of t.blocks) {
    if (b.kind === 'pic') assert.ok(b.src.length > 1, `${k} ${id}: ${b.src[0]}`);
    if (b.kind === 'example') assert.ok(b.items.length > 1, `${k} ${id}: ${b.items[0]}`);
  }
});

test('bars that mean absolute value stay inside equations', async () => {
  assert.deepEqual(cut('F = k|q₁q₂| ÷ r² | Coulomb’s law'), ['F = k|q₁q₂| ÷ r²', 'Coulomb’s law']);
  assert.deepEqual(cut('|ε| = |ΔΦ ÷ Δt| | Faraday’s law'), ['|ε| = |ΔΦ ÷ Δt|', 'Faraday’s law']);
  assert.deepEqual(cut('Exosphere | | Fades into space'), ['Exosphere', '', 'Fades into space']);
  assert.deepEqual(cut('a | b | c', 2), ['a', 'b | c']);
  const t = (await lessons('phyem', 8))['8.1'], eq = notes(t).find((x) => x.part === 'eq'); assert.equal(plain(eq.rs), 'F = k|q₁q₂| ÷ r²');
});

test('text pieces read the same as before, also with nested letters', () => {
  for (const s of ['plain', 'a **b** c', 'k = Ae^{−E_{a}/RT}', 'H_{2}O and **x^{2}**', 'v_{0} < 3 & "ok"']) assert.equal(plain(runs(s)), s.replace(/\*\*|[_^]\{|\}/g, ''), s);
  assert.equal(inline('H_{2}O'), 'H<sub>2</sub>O');
});

test('a student’s highlights can be added, changed and erased', () => {
  const text = 'Enzymes speed up reactions'; let saved = recolor([], 2, text, 0, 7, 'key'); assert.deepEqual(saved, [[2, 0, 'Enzymes', 'key']]);
  saved = recolor(saved, 2, text, 0, 7, 'eq'); assert.deepEqual(saved, [[2, 0, 'Enzymes', 'eq']]);
  saved = recolor(saved, 2, text, 2, 4, ''); assert.deepEqual(saved.map((x) => x[2]).join('|'), 'En|mes');
  const list = own([{ n: 2, rs: runs(text) }], saved); assert.equal(list[0].rs.filter((r) => r.pen === 'eq').map((r) => r.t).join('|'), 'En|mes');
  const changed = own([{ n: 2, rs: runs('A new sentence') }], saved); assert.equal(changed[0].rs.some((r) => r.pen), false); // the lesson was edited later
});

test('every unit can be downloaded: all letters exist and nothing leaves the page', async () => {
  for (const { k, s, u } of units) {
    const body = await lessons(k, u.n), examples = parseExamples(await source(k, u.n)), topics = u.topics.map((t) => ({ ...t, body: body[t.id] }));
    for (const [answers, color] of [['near', true], ['end', false]]) {
      const doc = layout({ course: { ...s, id: k }, unit: u, topics, examples, answers, color, whole: true, fonts }), at = `${k} unit ${u.n}`;
      assert.ok(doc.pages.length > 2, at); assert.equal(doc.outline.length, topics.length + (answers === 'end' ? 1 : 0), at);
      doc.pages.forEach((p, i) => { for (const o of p) {
        if (o.k === 't') { for (const ch of o.t) assert.ok(fonts.has(ch), `${at} page ${i + 1}: no letter ${ch} (${ch.codePointAt(0).toString(16)}) in “${o.t}”`); assert.ok(Number.isFinite(o.x) && Number.isFinite(o.y), `${at} page ${i + 1}: ${o.t}`); if (!o.a) assert.ok(o.x >= -1 && o.x + fonts.width(o.t, o.f, o.s) <= PAGE[0] + 1 && o.y > 0 && o.y < PAGE[1], `${at} page ${i + 1}: “${o.t}” at ${o.x}, ${o.y}`); }
        if (o.k === 'p') for (const c of [o.fill, o.stroke]) if (c) assert.match(c, /^(#[0-9a-f]{3}|#[0-9a-f]{6}|white)$/i, `${at}: color ${c}`);
      } });
    }
  }
});

test('the PDF file is built correctly', async () => {
  const s = SUBJECTS.bio, u = s.units[0], body = await lessons('bio', u.n), t = u.topics[0], doc = layout({ course: { ...s, id: 'bio' }, unit: u, topics: [{ ...t, body: body[t.id] }], examples: parseExamples(await source('bio', u.n)), fonts });
  const file = Buffer.from(await (await makePDF(doc.pages, fonts, doc)).arrayBuffer()), raw = file.toString('latin1');
  assert.match(raw, /^%PDF-1\.\d/); assert.match(raw, /%%EOF\s*$/); assert.equal((raw.match(/\/Type ?\/Page\b(?!s)/g) ?? []).length, doc.pages.length);
  const at = Number(raw.match(/startxref\s+(\d+)/)[1]); assert.equal(raw.slice(at, at + 4), 'xref');
  const rows = raw.slice(at).match(/\d{10} \d{5} n/g); rows.forEach((r, i) => assert.match(raw.slice(Number(r.slice(0, 10)), Number(r.slice(0, 10)) + 12), new RegExp(`^${i + 1} 0 obj`)));
  let drawn = 0; for (const m of raw.matchAll(/\/FlateDecode[^>]*>>\s*stream\r?\n/g)) { const out = inflateSync(file.subarray(m.index + m[0].length), { finishFlush: 2 }).toString('latin1'); if (/ Tj|\] TJ/.test(out)) { drawn++; assert.doesNotMatch(out, /NaN|undefined/); } } assert.equal(drawn, doc.pages.length);
  assert.doesNotMatch(doc.pages.map((p) => pageSVG(p)).join(''), /NaN|undefined/);
});
