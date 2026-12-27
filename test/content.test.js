// Checks every lesson and practice question: nothing missing, nothing malformed, nothing off the edge of a picture.
import test from 'node:test';
import assert from 'node:assert/strict';
import { COURSES } from '../public/js/syllabus.js';
import { parseLessons, parsePractice, lessonHTML, width } from '../public/js/lesson.js';

const only = process.env.ONLY, root = new URL('../public/', import.meta.url); // ONLY=bio-1 checks one unit
// Finds shapes and labels that would be cut off by the edge of their picture.
function cutOff(src) {
  const bad = []; let W = 0, H = 0, on = false;
  for (const l of src.split('\n')) {
    const m = l.match(/^@fig (\d+) (\d+)/); if (m) { [W, H] = [Number(m[1]), Number(m[2])]; on = true; continue; }
    if (!l.trim() || /^(#|##|!|\*|:|=|\?|-|@|q|f \d) |^@/.test(l)) { on = false; continue; } if (!on) continue;
    const [k, ...p] = l.trim().split(/\s+/), n = p.map(Number), out = (x0, y0, x1, y1) => { if (x0 < -1 || y0 < -1 || x1 > W + 1 || y1 > H + 1) bad.push(l); };
    const wide = (t) => Math.max(0, ...t.split('\\').map((r) => width(r.trim())));
    if (k === 'o') { out(n[0] - n[2], n[1] - n[2], n[0] + n[2], n[1] + n[2]); }
    else if (k === 'e') out(n[0] - n[2], n[1] - n[3], n[0] + n[2], n[1] + n[3]);
    else if (k === 'r') { out(n[0], n[1], n[0] + n[2], n[1] + n[3]); const t = p.slice(5).join(' '); if (t && wide(t) > n[2] + 2) bad.push(`label too wide: ${l}`); }
    else if ('ld'.includes(k) || k === 'b') out(Math.min(n[0], n[2]), Math.min(n[1], n[3]), Math.max(n[0], n[2]), Math.max(n[1], n[3]));
    else if (k === 'a') { const w = wide(p.slice(5).join(' ')), dx = n[2] - n[0], dy = n[3] - n[1], side = Math.abs(dx) > Math.abs(dy) * 0.6; out(side && dx < 0 ? n[2] - 7 - w : Math.min(n[0], n[2] - (side ? 0 : w / 2)), Math.min(n[1], n[3]) - (w && !side && dy < 0 ? 21 : 0), side && dx > 0 ? n[2] + 7 + w : Math.max(n[0], n[2] + (side ? 0 : w / 2)), Math.max(n[1], n[3]) + (w && !side && dy > 0 ? 21 : 0)); }
    else if (k[0] === 't') { const t = p.slice(2).join(' '), w = wide(t), h = (t.split('\\').length * 16) / 2; out(k === 'tl' ? n[0] : k === 'tr' ? n[0] - w : n[0] - w / 2, n[1] - h + 2, k === 'tr' ? n[0] : k === 'tl' ? n[0] + w : n[0] + w / 2, n[1] + h - 2); }
  }
  return bad;
}
for (const c of COURSES) for (const u of c.units) {
  const id = `${c.id}-${u.n}`; if (only && !id.startsWith(only)) continue;
  test(`${c.name} Unit ${u.n}`, async () => {
    const src = (await import(new URL(`lessons/${id}.js`, root))).default, lessons = parseLessons(src);
    assert.deepEqual(Object.keys(lessons), u.topics.map((t) => t.id));
    for (const t of Object.values(lessons)) {
      assert.ok(t.goal?.length > 15, `${t.id} goal`); assert.ok(t.blocks.some((b) => b.kind === 'pic'), `${t.id} has no picture`); assert.ok(t.terms.length, `${t.id} has no key words`);
      assert.ok(t.terms.every((x) => x.term && x.definition), `${t.id} key words`); assert.ok(lessonHTML(t).replace(/<[^>]+>/g, '').length > 600, `${t.id} is too short`);
      assert.doesNotMatch(lessonHTML(t).replace(/<[^>]+>/g, ' '), /\*\*|[_^]\{|\bundefined\b|\bNaN\b/, `${t.id} has leftover marks`);
    }
    const raw = (await import(new URL(`practice/${id}.js`, root))).default, { mcq, frq } = parsePractice(raw), ids = new Set(u.topics.map((t) => t.id));
    assert.ok(mcq.length >= 6, `${mcq.length} multiple choice`); assert.ok(frq.length >= 1);
    for (const q of mcq) { assert.ok(ids.has(q.topic), `${q.topic}: ${q.question}`); assert.equal(new Set(q.options).size, 4, q.question); assert.ok(q.why.length > 20, q.question); assert.equal(q.options[q.answer], q.right); }
    for (const q of frq) { assert.ok(q.topics.every((t) => ids.has(t)), q.title); assert.ok(q.stem.length && q.parts.length >= 3, q.title); for (const p of q.parts) assert.ok(p.earns.length && p.earns.length <= p.points + 1 && p.model.length, `${q.title}: ${p.task}`); }
    assert.deepEqual([...cutOff(src), ...cutOff(raw)], []);
    assert.doesNotMatch(src + raw, /—/, 'long dash');
  });
}
