// The thinking behind the weekly plan and the mock exams, with no page code, so it can be tested on its own.
import { daysTo, dayKey } from './store.js';

const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const monday = (now = new Date()) => add(now, -((now.getDay() + 6) % 7));
// "1 h 25 min" is 85
export const minutes = (t) => { const [, h, m] = t.match(/^(?:(\d+) h)? ?(?:(\d+) min)?$/); return Number(h ?? 0) * 60 + Number(m ?? 0); };

/* ---------- Weekly plan ----------
   Spreads the topics that are left over the weeks that are left, and keeps the last weeks for mock exams and review.
   kept is this week's list as it was on Monday, so finishing early doesn't pile on more work. */
export function plan({ exam, topics, done, kept, now = new Date() }) {
  const left = daysTo(exam, now); if (left < 0) return null;
  const start = monday(now), key = dayKey(start), total = Math.floor(daysTo(exam, start) / 7) + 1, todo = topics.filter((t) => !done.includes(t));
  const review = !todo.length ? total : total >= 8 ? 3 : total >= 4 ? 2 : total >= 2 ? 1 : 0, learn = Math.max(1, total - review);
  const ids = kept?.week === key ? kept.ids.filter((t) => topics.includes(t)) : todo.slice(0, Math.ceil(todo.length / learn));
  const rest = todo.filter((t) => !ids.includes(t)), each = Math.ceil(rest.length / Math.max(1, learn - 1)), weeks = [];
  for (let i = 0; i < total; i++) {
    const from = add(start, i * 7), toEnd = total - 1 - i, list = i ? (i < learn ? rest.slice((i - 1) * each, i * each) : []) : ids;
    // step counts back from the exam: 0 is exam week, 1 is the week before. Weeks with topics to learn have no step.
    weeks.push({ from: dayKey(from), to: dayKey(add(from, 6)), ids: list, step: list.length ? null : toEnd });
  }
  return { left, week: { week: key, ids }, weeks };
}

/* ---------- Mock exam ---------- */
export const PACES = [[1, 'Standard time'], [1.5, 'Time and a half'], [2, 'Double time'], [0, 'No timer']];
export const clock = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), two = (n) => String(n).padStart(2, '0'); return `${h ? `${h}:${two(Math.floor(s / 60) % 60)}` : Math.floor(s / 60)}:${two(s % 60)}`; };
export const begin = (mode, set, pace) => ({ mode, set, pace, stage: mode === 'frq' ? 'frq' : 'mcq', ends: 0, at: 0, picks: {}, flags: [], scores: {}, day: dayKey() });
export function grade(m, exam, questions, set) {
  const out = { d: m.day, set: m.set, mc: null, fr: null, units: {} };
  if (m.mode !== 'frq') {
    out.mc = [0, questions.length];
    questions.forEach((q, i) => { const right = m.picks[i] === q.answer, u = out.units[q.topic.split('.')[0]] ??= [0, 0]; u[1]++; if (right) { u[0]++; out.mc[0]++; } });
  }
  if (m.mode !== 'mcq') out.fr = [set.reduce((a, q) => a + (m.scores[q.id] ?? 0), 0), set.reduce((a, q) => a + q.points, 0)];
  const share = (p) => (p ? p[0] / p[1] : 0);
  // Each section counts for as much as it does on the real exam.
  out.pct = Math.round(out.mc && out.fr ? share(out.mc) * exam.mcqShare + share(out.fr) * exam.frqShare : share(out.mc ?? out.fr) * 100);
  return out;
}
// Units to study first: the lowest scores, only when something was missed.
export const weakest = (units, n = 3) => Object.entries(units).map(([u, [r, t]]) => ({ n: Number(u), right: r, all: t })).filter((u) => u.right < u.all).sort((a, b) => a.right / a.all - b.right / b.all || b.all - a.all).slice(0, n);
