// Real College Board questions. They are the College Board's copyright, so APST never copies them:
// this file only says what each one is about, in our own words, and links to the official PDF.
import { PAST } from './pastlist.js';
export { SAMPLE } from './pastlist.js';

export const RETRY = 0.6; // a score under 60% goes in "Try again"
export const pastOf = (k) => PAST[k] ?? [];
export const typesOf = (all) => [...new Set(all.map((q) => q.type))];
export const needsRetry = (q, tried) => tried[q.id]?.s != null && tried[q.id].s / q.points < RETRY;
export function filterPast(all, f, tried) {
  const show = { all: () => true, todo: (q) => !tried[q.id], done: (q) => Boolean(tried[q.id]), again: (q) => needsRetry(q, tried) }[f.show];
  return all.filter((q) => (!f.year || q.year === f.year) && (!f.type || q.type === f.type) && (f.unit === '' || q.units.includes(f.unit)) && show(q));
}
// A Map keeps the list's own order, newest first. A plain object would sort "2024" ahead of "2026".
export const groupsOf = (list) => [...list.reduce((m, q) => m.set(q.group, [...(m.get(q.group) ?? []), q]), new Map())];
export const tally = (all, tried) => ({ all: all.length, done: all.filter((q) => tried[q.id]).length });
