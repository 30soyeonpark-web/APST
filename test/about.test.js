import test from 'node:test';
import assert from 'node:assert/strict';
import { SUBJECTS } from '../public/js/content.js';
import { both, piece, spin, turn, MID } from '../public/js/ring.js';
globalThis.matchMedia ??= () => ({ matches: false, addEventListener() {} });
const { aboutHTML } = await import('../public/js/about.js'), { dots } = await import('../public/js/dots.js');

test('the 100 dots always add up to 100 and stay within 1 of the real percentages', () => {
  for (const [k, s] of Object.entries(SUBJECTS)) { const n = dots(s.scores); assert.equal(n.length, 5, k); assert.equal(n.reduce((a, b) => a + b, 0), 100, k); n.forEach((v, i) => assert.ok(Math.abs(v - s.scores[i]) < 1.001, `${k} ${5 - i}`)); }
});

test('a logo piece is a closed solid with every side facing out', () => {
  const { v, f } = piece(), at = (i) => [v[i * 6], v[i * 6 + 1], v[i * 6 + 2]], out = (i) => [v[i * 6 + 3], v[i * 6 + 4], v[i * 6 + 5]], key = (i) => at(i).map((x) => Math.round(x * 1e5) + 0).join(), edges = new Map();
  assert.ok(v.length / 6 < 65536);
  for (let i = 0; i < f.length; i += 3) {
    const t = [f[i], f[i + 1], f[i + 2]], [a, b, c] = t.map(at), u = b.map((x, j) => x - a[j]), w = c.map((x, j) => x - a[j]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; if (Math.hypot(...n) < 1e-9) continue;
    assert.ok(n.reduce((s, x, j) => s + x * t.reduce((m, p) => m + out(p)[j], 0), 0) > 0, `side ${i / 3} faces in`);
    for (const [p, q] of [[0, 1], [1, 2], [2, 0]]) { const e = `${key(t[p])}|${key(t[q])}`; edges.set(e, (edges.get(e) ?? 0) + 1); }
  }
  for (const [e, n] of edges) { const [a, b] = e.split('|'); assert.equal(edges.get(`${b}|${a}`) ?? 0, n, `open edge ${e}`); }
  const ys = []; for (let i = 0; i < v.length / 6; i++) ys.push(Math.hypot(v[i * 6], v[i * 6 + 1] + MID)); assert.ok(Math.max(...ys) < 1.0001 && Math.min(...ys) > 0.4889);
});

test('turns combine in the right order', () => {
  const q = both(turn(0, 0, 1, Math.PI / 2), turn(1, 0, 0, Math.PI / 2)), v = spin(q, [0, 1, 0]).map((x) => Math.round(x * 1e6) / 1e6 + 0); assert.deepEqual(v, [0, 0, 1]);
});

test('the About page keeps its trust and trademark notes, and follows the writing rules', () => {
  const html = aboutHTML(false), words = html.replace(/<[^>]+>/g, ' ');
  for (const need of ['written for APST with the help of AI', 'The College Board hasn’t reviewed them', 'https://bluebook.collegeboard.org/students/practice', 'not affiliated with, and does not endorse, this site']) assert.ok(html.includes(need), need);
  assert.doesNotMatch(words, /—|'|undefined|NaN/); assert.equal((html.match(/class="act /g) ?? []).length, 8);
});
