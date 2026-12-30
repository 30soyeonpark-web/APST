// The mock exam pages. app.js passes in its helpers (h), so this file only knows about the exam itself.
import { S, save, studied } from './store.js';
import { PACES, begin, clock, grade, minutes, weakest } from './study.js';
import { pastOf, groupsOf } from './past.js';
import { inline } from './lesson.js';
import { icon } from './art.js';
import { burst } from './play.js';

const L = 'ABCD';
const PDF = 'https://apcentral.collegeboard.org/media/pdf/';
// The only full past exams on the College Board's public site.
const REAL = {
  psy: ['ap-psychology-practice-exam-2012.pdf', 'The course has changed since then. It has 100 questions with five choices, and some topics are no longer on the exam.'],
  phycm: ['ap-physics-c-mechanics-practice-exam-2012.pdf', 'The physics is the same, but the format was shorter: 35 multiple-choice questions in 45 minutes, then 3 free-response questions.'],
  phyem: ['ap-physics-c-em-practice-exam-2012.pdf', 'The physics is the same, but the format was shorter: 35 multiple-choice questions in 45 minutes, then 3 free-response questions.'],
};

export default function mock(h) {
  const { ui, esc, plural, bar, out, sub, load, loading, draw, sound, topicLink } = h;
  let timer = 0;
  const now = () => S.mock[S.subject], exam = () => sub().exam;
  // Units are mixed, like on the real exam, but always in the same order, so saved answers still match.
  const mixed = {};
  const data = () => {
    const all = load('mock', S.subject, 1)?.mcq; if (!all) return null;
    return mixed[S.subject] ??= all.map((q, i) => [Math.imul(i + 11, 2654435761) >>> 0, q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
  };
  // Free-response sets in today's format: 2025 and later.
  const sets = () => groupsOf(pastOf(S.subject).filter((q) => q.kind === 'frq' && q.year >= 2025));
  const set = (m = now()) => (sets().find(([g]) => g === m.set) ?? sets()[0])[1];
  const sure = (key) => { if (ui.sure === key) { ui.sure = ''; return true; } ui.sure = key; draw(); return false; };
  const startClock = (m, time) => { m.ends = m.pace ? Date.now() + minutes(time) * m.pace * 60_000 : 0; };

  /* ---------- Moving through the exam ---------- */
  function next(m) {
    m.at = 0; m.ends = 0; ui.sure = '';
    if (m.stage === 'mcq') m.stage = m.mode === 'full' ? 'break' : 'done';
    else if (m.stage === 'frq') m.stage = 'score';
    else m.stage = 'done';
    if (m.stage === 'done') { const r = grade(m, exam(), data(), set(m)); m.result = r; (S.results[S.subject] ??= []).push(r); S.results[S.subject] = S.results[S.subject].slice(-10); ui.missed = true; }
    studied(); save(); sound('done'); draw(); h.top(); if (m.stage === 'done') burst(document.querySelector('.score .huge'), 44);
  }
  // Checks the time on every tick, so a laptop that slept still ends on time.
  function tick() {
    const m = S.subject && now(), el = document.getElementById('clock');
    if (ui.view !== 'mock' || !m?.ends || !['mcq', 'frq'].includes(m.stage)) return;
    const left = m.ends - Date.now();
    if (left <= 0) { if (m.stage === 'mcq' && !data()) return; const was = m.stage; next(m); h.toast(was === 'mcq' ? 'Time’s up. Section 1 is finished.' : 'Time’s up. Put your pencil down.'); return; }
    if (el) { el.textContent = clock(left); el.classList.toggle('low', left < 5 * 60_000); }
  }
  const run = () => { timer ||= setInterval(tick, 500); };

  /* ---------- Pages ---------- */
  const head = (text) => `<div class="top"><div><h1 tabindex="-1">Mock exam</h1><span class="sub">${text ?? esc(sub().name)}</span></div></div>`;
  function intro() {
    const e = exam(), past = S.results[S.subject] ?? [], all = sets(), real = REAL[S.subject];
    return `${head()}
    <p>The same number of questions, the same time and the same order as the real ${esc(sub().name)} exam.</p>
    <div class="two"><section class="box soft"><h2>Section 1: Multiple choice</h2><p><b>${e.mcq} questions, ${e.mcqTime}</b><br>${e.mcqShare}% of the score</p><p>New questions written for APST, shared out between the units like the real exam. You see one at a time, and APST marks them for you.</p></section>
    <section class="box soft"><h2>Section 2: Free response</h2><p><b>${e.frq} questions, ${e.frqTime}</b><br>${e.frqShare}% of the score</p><p>Real College Board questions. They open on its website, you write your answers on paper, then you mark them with the official scoring guide.</p></section></div>
    <form class="form setup" data-f="mock"><div class="two"><label for="m-mode">What to take<select id="m-mode"><option value="full">The full exam (${esc(e.length)})</option><option value="mcq">Only Section 1</option><option value="frq">Only Section 2</option></select></label>
    <label for="m-set">Free-response questions<select id="m-set">${all.map(([g]) => `<option value="${esc(g)}">${esc(g)} exam</option>`).join('')}</select></label>
    <label for="m-pace">Time<select id="m-pace">${PACES.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label></div>
    <p class="fine">Get paper, a pencil${e.calculator ? ', a calculator' : ''}${e.sheet ? ' and the reference sheet from the course guide' : ''}. The clock keeps going if you leave the page, and your answers are saved.</p><div><button class="btn lg">Start</button></div></form>
    ${past.length ? `<section><h2>Your past mock exams</h2><table class="data"><thead><tr><th scope="col">Date</th><th scope="col">Multiple choice</th><th scope="col">Free response</th><th scope="col">Total</th></tr></thead><tbody>${[...past].reverse().map((r) => `<tr><th scope="row">${h.date(r.d, { month: 'long', day: 'numeric' })}</th><td data-l="Multiple choice">${r.mc ? `${r.mc[0]} of ${r.mc[1]}` : 'Not taken'}</td><td data-l="Free response">${r.fr ? `${r.fr[0]} of ${r.fr[1]} points` : 'Not taken'}</td><td data-l="Total"><b>${r.pct}%</b></td></tr>`).join('')}</tbody></table></section>` : ''}
    ${real ? `<section class="box"><h2>A full past exam from 2012</h2><p>The College Board also has one complete old exam online, with its answers. ${real[1]}</p><div class="acts">${out(PDF + real[0], 'Open the 2012 exam')}</div></section>` : ''}`;
  }
  const strip = (m, name, count) => `<div class="mockbar"><div><b>${name}</b><span class="sub">Question ${m.at + 1} of ${count}</span></div>${m.pace ? `<div class="time">${ui.noclock ? '' : `<b id="clock" role="timer">${clock(m.ends - Date.now())}</b>`}<button class="link" data-a="mock-clock">${ui.noclock ? 'Show time' : 'Hide'}</button></div>` : '<span class="sub">No timer</span>'}</div>${bar(((m.at + 1) / count) * 100)}`;
  const map = (m, count, state) => `<div class="qmap" role="group" aria-label="All questions">${Array.from({ length: count }, (_, i) => `<button data-a="mock-to" data-id="to${i}" data-i="${i}" class="${state(i) ? 'on' : ''} ${m.flags.includes(i) && m.stage === 'mcq' ? 'flag' : ''}" ${i === m.at ? 'aria-current="true"' : ''} aria-label="Question ${i + 1}${state(i) ? ', answered' : ''}${m.flags.includes(i) ? ', marked' : ''}">${i + 1}</button>`).join('')}</div>`;
  const steps = (m, count, mid = '') => `<div class="acts steps3"><button class="btn line" data-a="mock-step" data-id="back" data-i="-1" ${m.at ? '' : 'disabled'}>Back</button>${mid}<button class="btn" data-a="mock-step" data-id="next" data-i="1" ${m.at < count - 1 ? '' : 'disabled'}>Next</button></div>`;
  const quit = () => `<button class="link" data-a="mock-quit">${ui.sure === 'quit' ? 'Tap again to stop and lose this exam' : 'Stop this exam'}</button>`;
  function choice(m) {
    const all = data(); if (!all) return head() + loading('mock', S.subject, 1);
    const q = all[m.at], pick = m.picks[m.at], done = Object.keys(m.picks).length, on = m.flags.includes(m.at);
    return `${strip(m, 'Section 1', all.length)}<section class="q one"><h1 class="asked" tabindex="-1">${inline(q.question)}</h1>${q.pic}<div class="opts" role="group" aria-label="Choices">${q.options.map((o, j) => `<div class="optrow ${m.out?.[m.at]?.includes(j) ? 'gone' : ''}"><button class="opt" data-a="mock-pick" data-id="o" data-i="${j}" aria-pressed="${pick === j}"><b>${L[j]}</b><span>${inline(o)}</span></button><button class="x" data-a="mock-cross" data-id="x" data-i="${j}" aria-pressed="${Boolean(m.out?.[m.at]?.includes(j))}" aria-label="Cross out ${L[j]}">${icon('no', 20)}</button></div>`).join('')}</div></section>
    ${steps(m, all.length, `<button class="btn line" data-a="mock-flag" data-id="flag" aria-pressed="${on}">${on ? 'Marked' : 'Mark for later'}</button>`)}
    <section class="box"><h2>${done} of ${all.length} answered</h2>${m.flags.length ? `<p>${plural(m.flags.length, 'question')} marked for later</p>` : ''}${map(m, all.length, (i) => m.picks[i] !== undefined)}<div class="acts"><button class="btn ${done === all.length ? '' : 'line'}" data-a="mock-next">${ui.sure === 'next' ? `${plural(all.length - done, 'question')} left blank. Tap again to finish` : 'Finish Section 1'}</button>${quit()}</div><p class="fine">There’s no penalty for guessing, so answer every question.</p></section>`;
  }
  const pause = () => `<section class="box done"><h1 tabindex="-1">Section 1 is finished</h1><p class="big-p">Take a break of up to 10 minutes, like on exam day. The clock is stopped.</p><p>Next: ${plural(exam().frq, 'free-response question')} in ${exam().frqTime}. Get your paper ready.</p><div class="acts"><button class="btn lg" data-a="mock-frq">Start Section 2</button></div></section>`;
  function written(m) {
    const all = set(m), q = all[m.at];
    return `${strip(m, 'Section 2', all.length)}<section class="q one"><p class="sub">${esc(q.label)}, ${esc(q.type)}</p><h1 class="asked" tabindex="-1">${esc(q.about)}</h1><p><b>${plural(q.points, 'point')}.</b> Try to finish in about ${q.min} minutes.</p><div class="acts">${out(q.open, `Open question ${m.at + 1} <span>page ${q.page}</span>`, 'btn')}</div><p class="fine">It opens on the College Board’s website. If the PDF opens at the first page, scroll to page ${q.page}. Write your answer on paper.</p></section>
    ${steps(m, all.length)}<section class="box">${map(m, all.length, () => false)}<div class="acts"><button class="btn ${m.at === all.length - 1 ? '' : 'line'}" data-a="mock-next">${ui.sure === 'next' ? 'Tap again to finish' : 'Finish Section 2'}</button>${quit()}</div></section>`;
  }
  function scoring(m) {
    const all = set(m), left = all.filter((q) => m.scores[q.id] === undefined).length;
    return `${head('Mark your answers')}<p>Open each scoring guide and give yourself a point only for what’s really on your paper.</p><ul class="pasts">${all.map((q, i) => `<li class="past ${m.scores[q.id] === undefined ? '' : 'on'}"><div class="what"><p class="sub">Question ${i + 1}, ${esc(q.type)}</p><h3>${esc(q.about)}</h3></div><div class="acts">${out(q.key, `Scoring guide <span>page ${q.keyPage}</span>`, 'btn')}${out(q.open, `Question <span>page ${q.page}</span>`)}${q.sample ? out(q.sample, 'Student answers') : ''}</div><label class="mine" for="ms-${q.id}">My score<select id="ms-${q.id}" data-mock="${q.id}"><option value="">Choose</option>${Array.from({ length: q.points + 1 }, (_, v) => q.points - v).map((v) => `<option value="${v}" ${m.scores[q.id] === v ? 'selected' : ''}>${v} of ${q.points}</option>`).join('')}</select></label></li>`).join('')}</ul><div class="acts"><button class="btn lg" data-a="mock-next">${ui.sure === 'next' ? `${plural(left, 'question')} not marked. Tap again to count ${left === 1 ? 'it' : 'them'} as 0` : 'See my results'}</button></div>`;
  }
  function results(m) {
    const all = data(), r = m.result, e = exam(), k = S.subject, before = (S.results[k] ?? []).slice(0, -1).filter((x) => Boolean(x.mc) === Boolean(r.mc) && Boolean(x.fr) === Boolean(r.fr)).at(-1);
    if (r.mc && !all) return head() + loading('mock', k, 1);
    const weak = weakest(r.units), show = r.mc ? all.map((q, i) => ({ q, i, pick: m.picks[i] })).filter((x) => !ui.missed || x.pick !== x.q.answer) : [];
    const parts = [r.mc && ['Multiple choice', `${r.mc[0]} of ${r.mc[1]}`, r.mc, e.mcqShare], r.fr && ['Free response', `${r.fr[0]} of ${r.fr[1]} points`, r.fr, e.frqShare]].filter(Boolean);
    return `${head('Your results')}<section class="goalbox score"><p><b class="huge">${r.pct}%</b>${before ? `<span>${r.pct > before.pct ? `Up from ${before.pct}% last time` : r.pct < before.pct ? `${before.pct}% last time` : 'Same as last time'}</span>` : ''}</p>${parts.map(([n, t, p, share]) => `<div class="tally"><span><b>${n}</b>, ${t}${parts.length > 1 ? ` (counts ${share}%)` : ''}${bar((p[0] / p[1]) * 100)}</span></div>`).join('')}</section>
    <p class="fine">The College Board doesn’t publish how many points this year’s exam needs for a 3, 4 or 5, so APST won’t guess. Use the percent to see if you’re improving.</p>
    ${weak.length ? `<section><h2>Study these first</h2><div class="tiles">${weak.map((u) => `<a class="unit" href="#learn/${k}/${u.n}"><strong>${u.n}</strong><b>${esc(h.unitName(u.n))}</b><span>${bar((u.right / u.all) * 100)}${u.right} of ${u.all} right</span></a>`).join('')}</div></section>` : ''}
    ${r.mc ? `<section><h2>Check your answers</h2><div class="chips" role="group" aria-label="Show"><button data-a="mock-show" data-id="s1" data-v="1" aria-pressed="${ui.missed}">Missed (${r.mc[1] - r.mc[0]})</button><button data-a="mock-show" data-id="s0" data-v="" aria-pressed="${!ui.missed}">All (${r.mc[1]})</button></div><ol class="qs">${show.map(({ q, i, pick }) => `<li class="q"><p class="sub">Question ${i + 1}</p><h3>${inline(q.question)}</h3>${q.pic}<div class="why"><p><b>${pick === undefined ? 'You left this blank.' : pick === q.answer ? 'You got this right.' : `You chose ${L[pick]}: ${inline(q.options[pick])}.`}</b></p><p><b>The answer is ${L[q.answer]}: ${inline(q.options[q.answer])}.</b> ${inline(q.why)}</p><p>Study it: ${topicLink(q.topic)}</p></div></li>`).join('') || '<li class="q"><p>Nothing missed. Well done.</p></li>'}</ol></section>` : ''}
    <div class="acts"><button class="btn" data-a="mock-again">Back to mock exams</button><a class="btn line" href="#plan">See my study plan</a></div>`;
  }
  const view = () => { run(); const m = now(); return !m ? intro() : { mcq: choice, break: pause, frq: written, score: scoring, done: results }[m.stage](m); };

  const actions = {
    'mock-pick'(b) { const m = now(), i = Number(b.dataset.i); if (m.picks[m.at] === i) delete m.picks[m.at]; else { m.picks[m.at] = i; if (m.out?.[m.at]) m.out[m.at] = m.out[m.at].filter((x) => x !== i); } ui.sure = ''; sound('tap', i + 2); save(); draw(); },
    'mock-step'(b) { now().at += Number(b.dataset.i); ui.sure = ''; save(); draw(); h.top(); },
    'mock-to'(b) { now().at = Number(b.dataset.i); ui.sure = ''; save(); draw(); h.top(); },
    'mock-flag'() { const m = now(); m.flags = m.flags.includes(m.at) ? m.flags.filter((x) => x !== m.at) : [...m.flags, m.at]; save(); draw(); },
    'mock-clock'() { ui.noclock = !ui.noclock; draw(); },
    'mock-next'() {
      const m = now(), clean = m.stage === 'mcq' ? Object.keys(m.picks).length === data().length : m.stage === 'score' && set(m).every((q) => m.scores[q.id] !== undefined);
      if (clean || sure('next')) next(m);
    },
    'mock-frq'() { const m = now(); m.stage = 'frq'; m.at = 0; startClock(m, exam().frqTime); save(); draw(); h.top(); },
    'mock-cross'(b) { const m = now(), i = Number(b.dataset.i), list = (m.out ??= {})[m.at] ??= [], at = list.indexOf(i); if (at < 0) { list.push(i); if (m.picks[m.at] === i) delete m.picks[m.at]; } else list.splice(at, 1); sound('tap', 6 - list.length); save(); draw(); },
    'mock-quit'() { if (!sure('quit')) return; delete S.mock[S.subject]; save(); draw(); h.top(); },
    'mock-again'() { delete S.mock[S.subject]; save(); draw(); h.top(); },
    'mock-show'(b) { ui.missed = Boolean(b.dataset.v); draw(); },
  };
  const form = () => { const v = (id) => document.getElementById(id).value, m = begin(v('m-mode'), v('m-set'), Number(v('m-pace'))); startClock(m, m.stage === 'mcq' ? exam().mcqTime : exam().frqTime); S.mock[S.subject] = m; ui.sure = ''; studied(); save(); sound('flip'); draw(); h.top(); };
  const change = (t) => { const m = now(); if (t.value === '') delete m.scores[t.dataset.mock]; else m.scores[t.dataset.mock] = Number(t.value); ui.sure = ''; save(); draw(); };
  const key = (e) => {
    const m = S.subject && now(); if (!m || !['mcq', 'frq'].includes(m.stage)) return;
    const n = m.stage === 'mcq' ? 'abcd'.indexOf(e.key.toLowerCase()) : -1, count = m.stage === 'mcq' ? data()?.length : set(m).length;
    if (n >= 0) actions['mock-pick']({ dataset: { i: n } });
    else if (e.key === 'ArrowRight' && m.at < count - 1) actions['mock-step']({ dataset: { i: 1 } });
    else if (e.key === 'ArrowLeft' && m.at) actions['mock-step']({ dataset: { i: -1 } });
  };
  return { view, actions, form, change, key };
}
