// Checks the list of College Board questions: real links, real topics, and buttons that sort and count correctly.
import test from 'node:test';
import assert from 'node:assert/strict';
import { COURSES } from '../public/js/syllabus.js';
import { pastOf, typesOf, filterPast, groupsOf, needsRetry, tally, SAMPLE } from '../public/js/past.js';

for (const c of COURSES) test(`${c.name}: College Board questions`, () => {
  const all = pastOf(c.id), topics = new Set(c.units.flatMap((u) => u.topics.map((t) => t.id)));
  assert.equal(new Set(all.map((q) => q.id)).size, all.length);
  assert.deepEqual([...new Set(all.map((q) => q.year))], [2026, 2025, 2024, SAMPLE]);
  for (const q of all) {
    assert.ok(q.topics.length && q.topics.every((t) => topics.has(t)), `${q.id}: ${q.topics}`);
    assert.ok(q.points > 0 && q.page > 0 && q.keyPage > 0, q.id);
    for (const link of [q.open, q.key, q.sample ?? q.open]) assert.match(link, /^https:\/\/apcentral\.collegeboard\.org\/media\/pdf\/ap[\w-]+\.pdf(#page=\d+)?$/);
    assert.ok(q.about && q.about.length < 80 && !q.about.includes('\u2014'), `${q.id}: ${q.about}`);
    if (q.kind === 'mcq') assert.match(q.answer, /^[A-D]$/); else assert.ok(q.min > 0, q.id);
  }
  for (const u of c.units) assert.ok(all.some((q) => q.units.includes(u.n)), `Unit ${u.n} has no questions`);
});
test('choosing questions by year, unit, type and progress', () => {
  const all = pastOf('bio'), any = { year: 0, unit: '', show: 'all', type: '' }, [a, b, c] = all, tried = { [a.id]: { s: 2 }, [b.id]: { s: 8 }, [c.id]: { s: null } };
  assert.equal(filterPast(all, any, {}).length, all.length);
  assert.ok(filterPast(all, { ...any, year: 2025 }, {}).every((q) => q.year === 2025));
  assert.ok(filterPast(all, { ...any, unit: 3 }, {}).every((q) => q.units.includes(3)));
  assert.equal(filterPast(all, { ...any, type: 'Multiple choice' }, {}).length, 15);
  assert.deepEqual(filterPast(all, { ...any, show: 'done' }, tried), [a, b, c]);
  assert.deepEqual(filterPast(all, { ...any, show: 'again' }, tried), [a]);
  assert.equal(filterPast(all, { ...any, show: 'todo' }, tried).length, all.length - 3);
  assert.deepEqual([a, b, c].map((q) => needsRetry(q, tried)), [true, false, false]);
  assert.deepEqual(tally(all, tried), { all: all.length, done: 3 });
  assert.deepEqual(groupsOf(all).map(([g]) => g), ['2026', '2025', '2024', 'Sample exam, multiple choice', 'Sample exam, free response']);
  assert.ok(typesOf(all).includes('Multiple choice'));
});
