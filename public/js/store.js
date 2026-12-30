// Everything a student saves. It lives in this browser, and auth.js copies it to their account.
import { CARDS } from './content.js';

const GUEST = 'apst.v1';
let KEY = GUEST;
const blank = () => ({ at: 0, subject: null, days: [], cards: [], seeded: [], done: {}, tried: {}, plan: {}, mock: {}, results: {}, pens: {} });
// Keeps only what the site still uses, so work from the old AI version is dropped.
const tidy = (data) => { const b = blank(); for (const k of Object.keys(b)) if (data?.[k] !== undefined) b[k] = data[k]; return b; };

const read = (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const write = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch { return false; } };
const drop = (key) => { try { localStorage.removeItem(key); } catch { /* nothing saved */ } };
let saved = () => {};

export let S = tidy(read(GUEST));

export const onSave = (fn) => { saved = fn; };
export function save() { S.at = Date.now(); saved(); return write(); }
export function wipe() { S = { ...blank(), at: Date.now() }; saved(); if (KEY === GUEST) drop(KEY); else write(); }

// Each account has its own space, so students who share a computer don't share progress.
export function open(id) {
  KEY = `${GUEST}.${id}`;
  S = tidy(read(KEY));
}
export function replace(data) { S = tidy(data); write(); }
// Work done on this device before the student had an account moves into a new account, once.
export function adoptGuest() {
  const g = read(GUEST);
  if (S.at || !g?.subject) return;
  S = { ...tidy(g), at: Date.now() }; write(); drop(GUEST);
}
// Leaves the account. Pass its id to also remove its copy from this browser.
export function close(id) { if (id) drop(`${GUEST}.${id}`); KEY = GUEST; S = tidy(read(GUEST)); }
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
export function daysTo(iso, now = new Date()) {
  const [y, m, d] = iso.split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
}

export function setSubject(k) {
  S.subject = k;
  if (!S.seeded.includes(k)) { S.seeded.push(k); addCards(k, (CARDS[k] ?? []).map(([unit, term, definition]) => ({ unit, term, definition }))); }
  save();
}
export function addCards(subject, cards) {
  const have = new Set(S.cards.filter((c) => c.subject === subject).map((c) => c.term.toLowerCase()));
  const fresh = cards.filter((c) => c.term && c.definition && !have.has(c.term.toLowerCase()) && have.add(c.term.toLowerCase()));
  S.cards.push(...fresh.map((c) => ({ id: uid(), subject, unit: c.unit ?? null, term: c.term, definition: c.definition, due: 0, gap: 0, marks: [], note: '' })));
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

// Topics the student has checked off.
export const isDone = (k, id) => (S.done[k] ?? []).includes(id);
export function setDone(k, id, on) { const rest = (S.done[k] ?? []).filter((x) => x !== id); S.done[k] = on ? [...rest, id] : rest; studied(); save(); }

// The student's own highlights in a lesson. See recolor in notes.js.
export function setPens(id, list) { if (list.length) S.pens[id] = list; else delete S.pens[id]; save(); }

// College Board questions the student has tried: the points they gave themselves (or null) and the day.
export function setTried(id, value) { if (value) S.tried[id] = value; else delete S.tried[id]; if (value) studied(); save(); }
