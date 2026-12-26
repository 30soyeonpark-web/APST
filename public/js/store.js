// Everything a student saves, kept in this browser only.
import { CARDS, SUBJECTS } from './content.js';

const KEY = 'apst.v1';
const blank = () => ({ subject: null, days: [], chats: [], cards: [], seeded: [], progress: {}, misses: [], guides: {}, notes: {} });

export let S = blank();
try { S = { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* start fresh */ }

export function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch { return false; } }
export function wipe() { S = blank(); try { localStorage.removeItem(KEY); } catch { /* nothing saved */ } }
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// Days are the student's local dates, so a streak never breaks because of time zones.
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const shift = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export function studied() { const t = dayKey(); if (!S.days.includes(t)) S.days = [...S.days, t].slice(-400); }
export function streak(now = new Date(), days = S.days) {
  let d = days.includes(dayKey(now)) ? now : shift(now, -1), n = 0;
  while (days.includes(dayKey(d))) { n++; d = shift(d, -1); }
  return n;
}
export function week(now = new Date()) {
  const mon = shift(now, -((now.getDay() + 6) % 7));
  return ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((l, i) => ({ l, on: S.days.includes(dayKey(shift(mon, i))) }));
}
export function daysTo(iso, now = new Date()) {
  const [y, m, d] = iso.split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
}

export function setSubject(k) {
  S.subject = k;
  if (!S.seeded.includes(k)) { S.seeded.push(k); addCards(k, CARDS[k].map(([unit, term, definition]) => ({ unit, term, definition }))); }
  save();
}
export function addCards(subject, cards) {
  const have = new Set(S.cards.filter((c) => c.subject === subject).map((c) => c.term.toLowerCase()));
  const fresh = cards.filter((c) => c.term && c.definition && !have.has(c.term.toLowerCase()) && have.add(c.term.toLowerCase()));
  S.cards.push(...fresh.map((c) => ({ id: uid(), subject, unit: c.unit | 0, term: c.term, definition: c.definition, due: 0, gap: 0, marks: [], note: '' })));
  save();
  return fresh.length;
}

// Spaced repetition: each rating sets how many days until the card returns.
export function gaps(card) {
  const g = card.gap || 0;
  const hard = g ? Math.max(g + 1, Math.round(g * 1.2)) : 1;
  const good = Math.max(hard + (g ? 1 : 2), Math.round(g * 2.5));
  return [0, hard, good, Math.max(good + 2, g ? Math.round(g * 3.5) : 7)];
}
export function rate(card, r, now = new Date()) {
  card.gap = gaps(card)[r];
  card.due = r ? shift(now, card.gap).getTime() : 0;
}

// The last ten answers in each unit are what the progress bar shows.
export function record(subject, unit, ok) {
  if (!SUBJECTS[subject].units[unit - 1]) return;
  const p = (S.progress[subject] ??= {});
  p[unit] = [...(p[unit] ?? []), ok ? 1 : 0].slice(-10);
}
export const last = (subject, unit) => S.progress[subject]?.[unit] ?? [];
