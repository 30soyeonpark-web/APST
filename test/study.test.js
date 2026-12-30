// Checks the weekly plan and the mock exam scoring.
import test from 'node:test';
import assert from 'node:assert/strict';
import { begin, clock, grade, minutes, monday, plan, weakest } from '../public/js/study.js';
import { dayKey } from '../public/js/store.js';

const topics = Array.from({ length: 30 }, (_, i) => `${1 + Math.floor(i / 10)}.${(i % 10) + 1}`), exam = '2027-05-03';
const all = (p) => p.weeks.flatMap((w) => w.ids);

test('the plan covers every topic once, in order, before the review weeks', () => {
  const p = plan({ exam, topics, done: [], now: new Date(2027, 0, 6) });
  assert.deepEqual(all(p), topics);
  assert.deepEqual(p.weeks.slice(-4).map((w) => w.step), [3, 2, 1, 0].map((s) => (p.weeks.at(-1 - s).ids.length ? null : s)));
  assert.equal(p.weeks.slice(-3).every((w) => !w.ids.length), true);
  assert.equal(p.weeks[0].from, '2027-01-04'); assert.equal(p.weeks.at(-1).from, '2027-05-03');
});
test('no week is much heavier than another', () => {
  for (const day of [new Date(2026, 8, 1), new Date(2027, 1, 14), new Date(2027, 3, 1)]) {
    const sizes = plan({ exam, topics, done: [], now: day }).weeks.map((w) => w.ids.length), top = Math.max(...sizes);
    assert.equal(sizes[0], top, String(day)); assert.ok(top <= Math.ceil(topics.length / sizes.filter(Boolean).length) + 1, `${day}: ${sizes}`);
  }
});
test('close to the exam, everything left goes into the time left', () => {
  assert.deepEqual(all(plan({ exam, topics, done: topics.slice(0, 25), now: new Date(2027, 4, 1) })), topics.slice(25));
  assert.deepEqual(all(plan({ exam, topics, done: [], now: new Date(2027, 4, 3) })), topics);
});
test('this week’s list stays the same when a topic is checked off early', () => {
  const now = new Date(2027, 0, 6), first = plan({ exam, topics, done: [], now }), ids = first.week.ids;
  const later = plan({ exam, topics, done: ids, kept: first.week, now });
  assert.deepEqual(later.week.ids, ids); assert.deepEqual(all(later), topics);
  assert.notDeepEqual(plan({ exam, topics, done: ids, kept: first.week, now: new Date(2027, 0, 11) }).week.ids, ids);
});
test('there is no plan after the exam, and only review once all topics are done', () => {
  assert.equal(plan({ exam, topics, done: [], now: new Date(2027, 4, 4) }), null);
  assert.equal(all(plan({ exam, topics, done: topics, now: new Date(2027, 0, 6) })).length, 0);
});
test('weeks start on Monday', () => { assert.equal(dayKey(monday(new Date(2027, 0, 3))), '2026-12-28'); assert.equal(dayKey(monday(new Date(2027, 0, 4))), '2027-01-04'); });
test('times are read and shown correctly', () => {
  assert.deepEqual(['1 h 25 min', '3 h', '70 min', '1 h 30 min'].map(minutes), [85, 180, 70, 90]);
  assert.deepEqual([5_400_000, 61_000, 59_001, 0, -5].map(clock), ['1:30:00', '1:01', '1:00', '0:00', '0:00']);
});
test('each section counts for its share of the score', () => {
  const qs = [{ topic: '1.1', answer: 0 }, { topic: '1.2', answer: 1 }, { topic: '2.1', answer: 2 }, { topic: '2.2', answer: 3 }], set = [{ id: 'a', points: 6 }, { id: 'b', points: 4 }], e = { mcqShare: 60, frqShare: 40 };
  const m = { ...begin('full', '2026', 1), picks: { 0: 0, 1: 1, 2: 0 }, scores: { a: 6, b: 2 } }, r = grade(m, e, qs, set);
  assert.deepEqual([r.mc, r.fr, r.units, r.pct], [[2, 4], [8, 10], { 1: [2, 2], 2: [0, 2] }, 62]);
  assert.equal(grade({ ...m, mode: 'mcq' }, e, qs, set).pct, 50); assert.equal(grade({ ...m, mode: 'frq' }, e, qs, set).pct, 80);
  assert.deepEqual(weakest(r.units), [{ n: 2, right: 0, all: 2 }]);
});
