import { SUBJECTS, QUIZ, FRQ } from './content.js';
import { icon, logo, mark } from './art.js';
import { play, change, isPlaying, sound, quiet, hush } from './chime.js';
import { toyHTML, mount, TOY_LABELS } from './toys.js';
import { openBook, EXAMPLES } from './book.js';
import { MODELS, mountModel } from './model.js';
import { usage, resets } from './usage.js';
import { CHECKLISTS } from './checklists.js';
import { account, start, withProvider, logIn, signUp, sendReset, setPassword, logOut, deleteAccount } from './auth.js';
import { ask, loadUsage } from './ai.js';
import { S, save, wipe, uid, studied, streak, week, dayKey, daysTo, setSubject, addCards, gaps, rate, record } from './store.js';

function swatch(k) { return `<i class="swatch" style="background:${SUBJECTS[k].pastel}"></i>`; }

const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const arr = (v) => (Array.isArray(v) ? v : []);
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const sub = () => SUBJECTS[S.subject];
const NAV = [['home', 'Home', 'home'], ['guides', 'Checklists', 'list'], ['tutor', 'Tutor', 'chat'], ['cards', 'Cards', 'cards'], ['quiz', 'Quizzes', 'quiz'], ['frq', 'FRQs', 'frq']];

// What is on screen right now. Nothing here needs to outlive the visit.
const ui = { view: '', chat: null, review: null, quiz: null, frq: null, guide: null, busy: null, error: null, drafts: {}, search: '', pending: null, form: {}, next: '' };
let ready = false, broken = '';
let selection = '';
const top0 = () => scrollTo({ top: 0, behavior: 'instant' });

/* ---------- Asking the tutor ---------- */
async function run(place, task, data, done) {
  if (ui.busy) return toast('One moment. The tutor is still working.');
  const ctrl = new AbortController();
  ui.busy = { place, ctrl }; ui.error = null; draw();
  try {
    const result = await ask(task, { subject: S.subject, ...data }, ctrl.signal);
    if (ctrl.signal.aborted) return; // stopped, or the student moved to another subject
    ui.busy = null; done(result);
  } catch (e) {
    if (ctrl.signal.aborted) return;
    ui.busy = null;
    if (!e.code) console.error(e);
    ui.error = { place, code: e.code, message: e.code ? e.message : 'The tutor’s answer didn’t come through properly. Try again.', retry: () => run(place, task, data, done) };
  }
  if (!save()) toast('This browser’s storage is full or blocked, so new work won’t be saved.');
  draw();
}
const stop = () => { ui.busy?.ctrl.abort(); ui.busy = null; };
const waiting = (place, text) => ui.busy?.place === place ? `<div class="wait" role="status"><i class="spin"></i><div>${text}<button class="link" data-a="stop">Stop</button></div></div>` : '';
const problem = (place) => ui.error?.place === place ? `<div class="err" role="alert"><span>${esc(ui.error.message)}</span>${['not_set_up', 'limit'].includes(ui.error.code) ? '' : '<button class="btn" data-a="retry">Try again</button>'}</div>` : '';
// Parts that write something new only show once the AI is connected.
const needsAI = (html, what) => (account.ai ? html : `<p class="fine">${what} once the AI is connected.</p>`);
const off = () => (ui.busy ? 'disabled' : '');

/* ---------- Shared pieces ---------- */
const unitSelect = (id, value = 0) => `<label for="${id}">Topic<select id="${id}"><option value="0">All units</option>${sub().units.map((u, i) => `<option value="${i + 1}" ${value == i + 1 ? 'selected' : ''}>${i + 1}. ${esc(u[0])}</option>`).join('')}</select></label>`;
const bar = (pct) => `<i class="bar"><i style="width:${pct}%"></i></i>`;
const dueCards = () => S.cards.filter((c) => c.subject === S.subject && c.due <= Date.now());
const myMisses = () => S.misses.filter((m) => m.subject === S.subject);
const unitName = (n) => sub().units[n - 1]?.[0];

function diagram(d) {
  if (!d || d.type === 'none') return '';
  let body = '';
  if (d.type === 'flow' || d.type === 'cycle') {
    const n = arr(d.nodes).slice(0, 8); if (n.length < 2) return '';
    body = `<ul class="flow">${n.map((x) => `<li><b>${esc(x.label)}</b>${esc(x.detail)}</li>`).join('')}</ul>${d.type === 'cycle' ? `<p class="loop">↺ Then back to “${esc(n[0].label)}”</p>` : ''}`;
  } else if (d.type === 'compare') {
    const c = arr(d.columns).slice(0, 3); if (c.length < 2) return '';
    body = `<div class="cmp">${c.map((x) => `<div><b>${esc(x.heading)}</b><ul>${arr(x.items).map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</div>`;
  } else if (d.type === 'graph') {
    const lines = arr(d.series).slice(0, 3).map((s) => ({ name: s.name, pts: arr(s.points).map((p) => [Number(p.x), Number(p.y)]).filter((p) => p.every(Number.isFinite)) })).filter((s) => s.pts.length > 1);
    const all = lines.flatMap((s) => s.pts); if (!all.length) return '';
    const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(0, ...ys), y1 = Math.max(...ys, y0 + 1e-9);
    const X = (v) => 44 + ((v - x0) / (x1 - x0 || 1)) * 292, Y = (v) => 186 - ((v - y0) / (y1 - y0 || 1)) * 164;
    const tick = (v) => esc(Number(v.toPrecision(3)));
    const ink = ['#1c5f45', '#8f4312', '#4a3580'];
    const curves = lines.map((s, i) => `<polyline fill="none" stroke="${ink[i]}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" points="${s.pts.map((p) => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}"/>${lines.length > 1 ? `<rect x="44" y="${238 + i * 22}" width="13" height="13" rx="4" fill="${ink[i]}"/><text x="64" y="${249 + i * 22}">${esc(String(s.name).slice(0, 38))}</text>` : ''}`).join('');
    body = `<svg viewBox="0 0 350 ${232 + (lines.length > 1 ? lines.length * 22 + 4 : 0)}" role="img" aria-label="${esc(`Graph of ${d.yLabel} against ${d.xLabel}`)}" font-size="14" font-weight="600" fill="#17191c"><rect x="44" y="12" width="302" height="174" rx="6" fill="#fff"/><path d="M44 12V186H346" fill="none" stroke="#17191c" stroke-width="2"/>${curves}<text x="39" y="188" text-anchor="end">${tick(y0)}</text><text x="39" y="26" text-anchor="end">${tick(y1)}</text><text x="44" y="203">${tick(x0)}</text><text x="336" y="203" text-anchor="middle">${tick(x1)}</text><text x="195" y="222" text-anchor="middle">${esc(d.xLabel)}</text><text transform="translate(13 99) rotate(-90)" text-anchor="middle">${esc(d.yLabel)}</text></svg>`;
  }
  return body && `<div class="dia">${d.title ? `<h4>${esc(d.title)}</h4>` : ''}${body}</div>`;
}
const answer = (a) => `<div class="ans"><p class="lead">${esc(a.lead)}</p>${arr(a.points).length ? `<ul>${a.points.map((p) => `<li><b>${esc(p.key)}</b> ${esc(p.text)}</li>`).join('')}</ul>` : ''}${arr(a.steps).length ? `<ol>${a.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}${diagram(a.diagram)}${a.tip ? `<div class="tip"><b>AP Tip</b><span>${esc(a.tip)}</span></div>` : ''}</div>`;
const plain = (a) => [a.lead, ...arr(a.points).map((p) => `${p.key} ${p.text}`), ...arr(a.steps), a.tip].filter(Boolean).join('\n');

/* ---------- Home: the units of one course ---------- */
const unitList = (u) => CHECKLISTS[S.subject][u - 1];
const ticked = (u) => arr(S.checks[`${S.subject}-${u}`]).filter((i) => i < unitList(u).length);
const setTick = (u, i, on) => { const k = `${S.subject}-${u}`; S.checks[k] = arr(S.checks[k]).filter((x) => x !== i); if (on) S.checks[k].push(i); studied(); save(); };
const unitTiles = () => `<div class="tiles">${sub().units.map((x, i) => { const u = i + 1, all = unitList(u).length, n = ticked(u).length; return `<button class="unit" data-a="open-guide" data-u="${u}"><strong>${u}</strong><b>${esc(x[0])}</b><span>${bar((n / all) * 100)}${n === all ? 'Unit complete' : n ? `${n} of ${all} done` : `${all} things to know`}</span></button>`; }).join('')}</div>`;
function home() {
  const due = dueCards().length, k = S.subject, left = daysTo(sub().exam), n = streak(), units = sub().units.map((x, i) => i + 1);
  const count = units.reduce((a, u) => a + ticked(u).length, 0), next = units.find((u) => ticked(u).length && ticked(u).length < unitList(u).length) ?? units.find((u) => !ticked(u).length);
  const exam = left > 1 ? `${left} days until the exam` : left === 1 ? 'The exam is tomorrow' : left === 0 ? 'The exam is today' : '';
  const more = [exam, n ? `<span class="small-only">${n} day streak</span>` : ''].filter(Boolean).join('. ');
  return `<section class="today"><div><h1 tabindex="-1">${esc(sub().name)}</h1><p>Each unit has a checklist of what you need to know. Check off what you’ve got, and ask the tutor about the rest.</p>${more ? `<p>${more}</p>` : ''}${next ? `<button class="btn lg" data-a="open-guide" data-u="${next}">${count ? 'Continue' : 'Start'} Unit ${next}</button>` : `<a class="btn lg" href="#quiz">Take a quiz</a>`}</div>${toyHTML(k, TOY_LABELS[k])}</section>
  <section><h2>Choose a unit</h2>${unitTiles()}</section>
  ${due ? `<section class="next"><p><b>${plural(due, 'flashcard')} to review</b><br>A few minutes a day keeps old units fresh.</p><button class="btn line" data-a="review">Review cards</button></section>` : ''}`;
}

/* ---------- Tutor ---------- */
const chatNow = () => S.chats.find((c) => c.id === ui.chat);
const composer = (c) => `<form class="ask" data-f="tutor"><label class="vh" for="q">Your question</label><textarea id="q" rows="1" maxlength="3000" placeholder="${!account.ai ? 'You can type your own questions once the AI is connected' : c ? 'Ask a follow-up' : `Ask anything about ${esc(sub().name)}`}" ${account.ai ? '' : 'disabled'}>${esc(ui.drafts.q)}</textarea><button class="send" aria-label="Ask" ${off() || (account.ai ? '' : 'disabled')}>${icon('up', 24)}</button></form>`;
const FINE = '<p class="fine">AI can make mistakes. Check important facts with your teacher or textbook.</p>';
const LEFT = () => {
  if (!account.ai || usage.left === null) return '';
  const { left, limit } = usage;
  return `<p class="quota ${left <= 3 ? 'low' : ''}" title="Questions, quizzes, cards, FRQs and grading each use one">${bar((left / limit) * 100)}<span><b>${left} of ${limit}</b> AI requests left today${left <= 3 ? `. Resets at ${resets()}` : ''}</span></p>`;
};
const under = () => `<div class="under">${FINE}${LEFT()}</div>`;
function tutor() {
  const c = chatNow(), done = c?.msgs.some((m) => m.a), mine = S.chats.filter((x) => x.subject === S.subject);
  const tries = !account.ai ? [sub().ask] : { bio: ['How do enzymes lower activation energy?', 'Compare mitosis and meiosis', 'How does the lac operon work?'], chem: ['Why is water polar?', 'Find the pH of 0.025 M HNO₃', 'What does Kₑq tell me?'], env: ['What causes algal blooms?', 'Explain the nitrogen cycle', 'How does the rule of 70 work?'], psy: ['What’s negative reinforcement?', 'Compare classical and operant conditioning', 'How does an action potential fire?'], phy: ['Why do satellites stay up?', 'A 3 kg block slides down a 30° ramp. Find its acceleration', 'Graph velocity for a ball thrown up'] }[S.subject];
  if (!c) return `<section class="hello"><p class="sub">${esc(sub().name)} tutor</p><h1 tabindex="-1">What are you working on?</h1>${composer()}${account.ai ? under() : '<p class="fine"><b>Live answers aren’t on yet.</b> The site owner still has to add an AI key. Until then, here’s a written example.</p>'}
  <h2>${account.ai ? 'Or start with one of these' : 'Try this one'}</h2><div class="tries">${tries.map((t) => `<button data-a="ask" data-q="${esc(t)}">${esc(t)}${icon('ar', 22)}</button>`).join('')}</div>
  ${mine.length ? `<h2>Your chats</h2><div class="history">${mine.map((x) => `<div><button data-a="open-chat" data-id="${x.id}">${esc(x.title)}</button><button class="x" data-a="del-chat" data-id="${x.id}" aria-label="Delete ${esc(x.title)}">${icon('trash', 19)}</button></div>`).join('')}</div>` : ''}</section>`;
  return `<div class="top"><div><h1 tabindex="-1">${esc(c.title)}</h1><span class="sub">${c.unit && unitName(c.unit) ? `Unit ${c.unit}: ${esc(unitName(c.unit))}` : esc(sub().name)}</span></div>${c.from ? `<button class="btn line" data-a="open-guide" data-u="${c.from.u}">${icon('back', 20)}Unit ${c.from.u} checklist</button>` : `<button class="btn line" data-a="new-chat">${icon('plus', 20)}New chat</button>`}</div>
  <div class="thread">${c.msgs.map((m) => (m.role === 'user' ? `<div class="ub">${esc(m.content)}</div>` : `${m.example ? '<p class="fine tag">Written example, not a live AI answer</p>' : ''}${answer(m.a)}`)).join('')}${c.msgs.at(-1)?.role === 'user' && !ui.busy && ui.error?.place !== 'tutor' && account.ai ? '<div><button class="btn line" data-a="resume">Get an answer</button></div>' : ''}${waiting('tutor', 'Working through it…')}${problem('tutor')}
  ${done && account.ai ? `<section class="keep" aria-label="Keep going">${c.from?.i !== undefined && !ticked(c.from.u).includes(c.from.i) ? `<button class="btn" data-a="got-it">${icon('ok', 22)}I know this now</button>` : ''}${[['cards', 'Make flashcards'], ['quiz', 'Quiz me on this'], ['frq', 'Try an FRQ']].map(([a, t]) => `<button class="btn line" data-a="chat-${a}" ${off()}>${icon(a, 22)}${t}</button>`).join('')}</section>${waiting('rail', 'Making it now…')}${problem('rail')}` : ''}</div>
  <div class="composer">${composer(c)}${account.ai ? under() : ''}</div>`;
}
function askTutor(q, from) {
  q = q.trim(); if (!q) return;
  if (ui.busy) return toast('One moment. The tutor is still working.');
  let c = chatNow();
  if (!c) { c = { id: uid(), subject: S.subject, title: q.slice(0, 48), unit: from?.u ?? 0, msgs: [], ...(from && { from }) }; S.chats.unshift(c); S.chats = S.chats.slice(0, 60); ui.chat = c.id; }
  if (c.msgs.at(-1)?.role === 'user') c.msgs.pop(); // the last question never got an answer
  c.msgs.push({ role: 'user', content: q }); ui.drafts.q = '';
  if (!account.ai && q === sub().ask) { const a = EXAMPLES[S.subject]; Object.assign(c, { title: a.title, unit: a.unit }); c.msgs.push({ role: 'assistant', a, example: true }); studied(); save(); draw(); return; }
  run('tutor', 'tutor', { messages: c.msgs.map((m) => ({ role: m.role, content: m.a ? plain(m.a) : m.content })) }, (a) => {
    if (!a?.lead) throw new Error('empty answer');
    if (c.msgs.length === 1) c.title = a.title || c.title;
    c.unit = c.from?.u || a.unit | 0 || c.unit; c.msgs.push({ role: 'assistant', a }); studied();
  });
  $$('.thread .ub').at(-1)?.scrollIntoView({ block: 'start' });
}
const chatText = () => chatNow().msgs.map((m) => (m.a ? plain(m.a) : `Student asked: ${m.content}`)).join('\n\n').slice(-5000);

/* ---------- Flashcards ---------- */
const marked = (c) => {
  const text = c.definition, hit = new Array(text.length).fill(false);
  for (const m of c.marks) { const i = text.indexOf(m); if (i >= 0) hit.fill(true, i, i + m.length); }
  let out = '', open = false;
  for (let i = 0; i < text.length; i++) { if (hit[i] !== open) { out += open ? '</mark>' : '<mark>'; open = hit[i]; } out += esc(text[i]); }
  return out + (open ? '</mark>' : '');
};
function cards() {
  const r = ui.review;
  if (r) {
    if (!r.queue.length) return `<section class="box done"><div class="logo-play">${mark(96)}</div><h1 tabindex="-1">Review complete</h1><p class="big-p">You reviewed ${plural(r.done, 'card')}. Your streak is ${plural(streak(), 'day')}.</p><div class="acts"><button class="btn" data-a="end-review">Back to cards</button><a class="btn white" href="#quiz">Take a quiz</a></div></section>`;
    const c = S.cards.find((x) => x.id === r.queue[0]), g = gaps(c), when = (n) => (n ? plural(n, 'day') : 'this session');
    return `<div class="top"><div><h1 tabindex="-1">Review</h1><span class="sub">${plural(r.queue.length, 'card')} left</span></div><button class="btn line" data-a="end-review">End session</button></div>${bar((r.done / (r.done + r.queue.length)) * 100)}
    <section class="deck"><div class="sheet"><div class="face ${r.turn ? 'turned' : ''}">${r.flip ? `<small>${esc(c.term)}</small><p class="def">${marked(c)}</p><div class="acts"><button class="link" data-a="mark">Highlight selected text</button>${c.marks.length ? '<button class="link" data-a="unmark">Clear highlights</button>' : ''}</div><div class="note"><label for="note">Your note</label><textarea id="note" rows="1" maxlength="500" placeholder="Add a memory trick or example">${esc(c.note)}</textarea></div>` : `<small>${esc(unitName(c.unit) || sub().name)}</small><p class="term">${esc(c.term)}</p>`}</div></div></section>
    ${r.flip ? `<div class="rate" role="group" aria-label="How well did you know it?">${['Again', 'Hard', 'Good', 'Easy'].map((t, i) => `<button data-a="rate" data-r="${i}"><b>${t}</b><span>${when(g[i])}</span></button>`).join('')}</div>` : '<button class="btn lg" data-a="flip">Show answer</button>'}`;
  }
  const mine = S.cards.filter((c) => c.subject === S.subject), due = dueCards().length;
  return `<div class="top"><div><h1 tabindex="-1">Flashcards</h1><span class="sub">${esc(sub().name)}, ${plural(mine.length, 'card')}</span></div></div>
  <div class="two"><section class="box sun"><h2>${due ? `${plural(due, 'card')} ready` : 'Nothing due right now'}</h2><p>${due ? 'Rate each one honestly. Cards you know come back later, and cards you miss come back sooner.' : 'Your cards come back when it’s time to see them again. You can still practice early.'}</p><button class="btn" data-a="${due ? 'review' : 'review-all'}" ${mine.length ? '' : 'disabled'}>${due ? 'Review now' : 'Practice anyway'}</button></section>
  <section class="box"><h2>Make new cards</h2>${needsAI(`<div class="form">${unitSelect('card-unit')}</div><button class="btn" data-a="cards-ai" ${off()}>Write 6 cards for me</button>`, 'The tutor can write cards for you')}${waiting('cards', 'Writing your cards…')}${problem('cards')}</section></div>
  <details class="box"><summary><b>Write your own card</b></summary><form class="form" data-f="own-card" style="margin-top:16px"><label for="own-t">Term<input type="text" id="own-t" maxlength="120" required value="${esc(ui.drafts['own-t'])}"></label><label for="own-d">Definition<textarea id="own-d" maxlength="600" required>${esc(ui.drafts['own-d'])}</textarea></label>${unitSelect('own-u')}<div><button class="btn">Add card</button></div></form></details>
  <section><div class="top"><h2>All cards</h2><div style="flex:0 1 300px"><label class="vh" for="search">Search cards</label><input type="search" id="search" placeholder="Search cards" value="${esc(ui.search)}"></div></div><ul class="rows" id="rows">${cardRows()}</ul></section>`;
}
const cardRows = () => {
  const q = ui.search.toLowerCase(), list = S.cards.filter((c) => c.subject === S.subject && (!q || (c.term + c.definition).toLowerCase().includes(q)));
  return list.map((c) => `<li><b>${esc(c.term)}</b><span>${esc(c.definition)}</span><span>${c.due > Date.now() ? `In ${plural(Math.max(1, Math.ceil((c.due - Date.now()) / 864e5)), 'day')}` : 'Ready'}</span><button class="x" data-a="del-card" data-id="${c.id}" aria-label="Delete ${esc(c.term)}">${icon('trash', 19)}</button></li>`).join('') || '<li>No cards match that search.</li>';
};

/* ---------- Quizzes ---------- */
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function startQuiz(title, qs) {
  const ready = arr(qs).filter((q) => q?.question && q.correct && arr(q.wrong).length).map((q) => ({ ...q, opts: shuffle([q.correct, ...q.wrong.slice(0, 3)]) }));
  if (!ready.length) throw new Error('no questions');
  ui.quiz = { title, qs: ready, i: 0, pick: null, score: 0, missed: [] };
  go('quiz');
}
function quiz() {
  const z = ui.quiz;
  if (!z) {
    const m = myMisses().length;
    return `<div class="top"><div><h1 tabindex="-1">Quizzes</h1><span class="sub">${esc(sub().name)}</span></div></div><div class="two"><section class="box soft"><h2>Make me a quiz</h2>${needsAI(`<div class="form">${unitSelect('quiz-unit')}<label for="quiz-n">Length<select id="quiz-n"><option value="5">5 questions</option><option value="10">10 questions</option></select></label></div><button class="btn" data-a="quiz-ai" ${off()}>Write my quiz</button>`, 'You can get a new quiz on any unit')}${waiting('quiz', 'Writing your questions…')}${problem('quiz')}</section>
    <section class="box sun"><h2>Starter quiz</h2><p>Five ready-made questions from across the course. A good first check.</p><button class="btn" data-a="quiz-starter">Start</button></section>${m ? `<section class="box pink"><h2>${plural(m, 'question')} to retry</h2><p>These are the ones you’ve missed. Get one right and it leaves this list.</p><button class="btn" data-a="quiz-missed">Retry them</button></section>` : ''}</div>`;
  }
  if (z.i >= z.qs.length) {
    const all = z.score === z.qs.length;
    return `<div class="qwrap"><section><h1 tabindex="-1">${z.score} of ${z.qs.length} right</h1><p class="big-p" style="margin:12px 0 24px">${all ? 'Every answer correct. Try another unit next.' : 'The ones you missed are saved for a retry.'}</p>${z.missed.length ? `<ul class="pts">${z.missed.map((q) => `<li>${icon('no', 26, '#a3243b')}<div><b>${esc(q.question)}</b><br>${esc(q.correct)}. ${esc(q.why)}</div></li>`).join('')}</ul>` : ''}</section><aside class="box sun form"><h2>What next?</h2>${z.missed.length ? `${account.ai ? `<button class="btn" data-a="missed-cards" ${off()}>Make cards from these</button>` : '<button class="btn" data-a="quiz-missed">Retry these</button>'}` : ''}<button class="btn white" data-a="end-quiz">Take another quiz</button>${waiting('quiz', 'Writing your cards…')}${problem('quiz')}</aside></div>`;
  }
  const q = z.qs[z.i], picked = z.pick !== null, right = q.opts[z.pick] === q.correct, L = 'ABCD';
  return `<div class="top"><div><h2>${esc(z.title)}</h2><span class="sub">Question ${z.i + 1} of ${z.qs.length}</span></div><button class="btn line" data-a="end-quiz">Exit quiz</button></div>${bar(((z.i + picked) / z.qs.length) * 100)}
  <div class="qwrap"><section><h1 tabindex="-1">${esc(q.question)}</h1><div class="opts">${q.opts.map((o, i) => picked ? `<div class="opt ${o === q.correct ? 'good' : i === z.pick ? 'bad' : ''}"><strong>${L[i]}</strong><span>${esc(o)}</span>${o === q.correct ? icon('ok', 26, '#17683f') + '<span class="vh">Correct answer</span>' : i === z.pick ? icon('no', 26, '#a3243b') + '<span class="vh">Your answer</span>' : ''}</div>` : `<button class="opt" data-a="pick-opt" data-i="${i}"><strong>${L[i]}</strong><span>${esc(o)}</span></button>`).join('')}</div></section>
  <aside class="fb ${picked ? `box ${right ? 'soft' : 'pink'}` : 'hint'}" aria-live="polite">${picked ? `<h2>${right ? 'Correct' : `Incorrect. The answer is ${L[q.opts.indexOf(q.correct)]}.`}</h2><p>${esc(q.why)}</p><div class="acts"><button class="btn" data-a="next-q">${z.i + 1 < z.qs.length ? 'Next question' : 'See my score'}</button>${account.ai ? '<button class="btn white" data-a="explain">Explain more</button>' : ''}</div>` : '<p>Pick an answer. You’ll see why it’s right or wrong straight away.</p>'}</aside></div>`;
}

/* ---------- FRQs ---------- */
function frq() {
  const f = ui.frq;
  if (!f) return `<div class="top"><div><h1 tabindex="-1">Free-response practice</h1><span class="sub">${esc(sub().name)}</span></div></div><div class="two"><section class="box soft"><h2>Write me an FRQ</h2><p>A new question with a realistic scenario and a point-by-point rubric.</p>${needsAI(`<div class="form">${unitSelect('frq-unit')}</div><button class="btn" data-a="frq-ai" ${off()}>Write my question</button>`, 'You can get new questions')}${waiting('frq', 'Writing your question…')}${problem('frq')}</section><section class="box sun"><h2>Starter FRQ</h2><p>${esc(FRQ[S.subject].title)}. Four points, about ten minutes.</p><button class="btn" data-a="frq-starter">Start</button></section></div>`;
  const q = f.q, lines = q.parts.flatMap((p) => p.rubric.map((r) => ({ part: p.label, criterion: r }))), pts = f.grade?.points ?? (f.self ? lines.map((l, i) => ({ ...l, earned: f.self[i] })) : null);
  const got = pts?.filter((p) => p.earned).length;
  return `<div class="top"><div><h1 tabindex="-1">${esc(q.title)}</h1><span class="sub">${unitName(q.unit) ? `Unit ${q.unit}: ${esc(unitName(q.unit))}, ` : ''}${plural(lines.length, 'point')}</span></div><button class="btn line" data-a="end-frq">Exit</button></div>
  ${pts ? `<section class="box ${got === pts.length ? 'soft' : 'sun'}"><div class="huge" style="margin:0"><strong>${got}</strong><span>of ${plural(pts.length, 'point')}</span></div>${f.grade ? `<p class="big-p" style="margin-top:14px">${esc(f.grade.summary)}</p>` : '<p style="margin-top:14px">Compare your answer with each line and tick the points you earned.</p>'}</section><ul class="pts">${pts.map((p, i) => `<li class="${p.earned ? 'on' : ''}">${f.grade ? (p.earned ? icon('ok', 28, '#17683f') : icon('no', 28, '#a3243b')) : `<input type="checkbox" id="self-${i}" data-self="${i}" ${p.earned ? 'checked' : ''}>`}<div><label for="self-${i}"><b>Part ${esc(p.part)}. ${esc(p.criterion)}</b></label>${p.comment ? `<br>${esc(p.comment)}` : ''}</div></li>`).join('')}</ul>` : ''}
  ${f.grade?.model ? `<details class="box"><summary><b>See a full-credit answer</b></summary><p style="margin-top:12px;white-space:pre-wrap">${esc(f.grade.model)}</p></details>` : ''}
  <p class="big-p" style="white-space:pre-wrap">${esc(q.stem)}</p><form class="form" data-f="frq">${q.parts.map((p) => `<div class="part"><label for="frq-${esc(p.label)}">(${esc(p.label)}) ${esc(p.task)} <span class="sub">${plural(p.rubric.length, 'point')}</span></label><textarea id="frq-${esc(p.label)}" data-part="${esc(p.label)}" maxlength="3000">${esc(f.answers[p.label])}</textarea></div>`).join('')}<div class="acts">${account.ai ? `<button class="btn" ${off()}>${f.grade ? 'Grade it again' : 'Grade my answer'}</button>` : ''}${f.grade ? '' : `<button type="button" class="btn ${account.ai ? 'line' : ''}" data-a="self-grade">Check it myself</button>`}</div></form>${waiting('grade', 'Reading your answer…')}${problem('grade')}`;
}
function openFrq(q) {
  const parts = arr(q?.parts).filter((p) => p.task && arr(p.rubric).length).map((p, i) => ({ ...p, label: 'abcde'[i] }));
  if (!q?.stem || !parts.length) throw new Error('empty question');
  ui.frq = { q: { ...q, parts }, answers: {}, grade: null, self: null }; go('frq');
}

/* ---------- Unit checklists ---------- */
function guides() {
  const u = ui.guide;
  if (!u) return `<div class="top"><div><h1 tabindex="-1">Unit checklists</h1><span class="sub">Everything you need to know for ${esc(sub().name)}, unit by unit</span></div></div>${unitTiles()}`;
  const list = unitList(u), done = ticked(u), g = S.guides[`${S.subject}-${u}`], units = sub().units.length;
  return `<div><button class="btn line" data-a="all-guides">${icon('back', 20)}All units</button></div>
  <div class="unit-top"><div><p class="sub">${esc(sub().name)}, Unit ${u}</p><h1 tabindex="-1">${esc(unitName(u))}</h1></div>${account.ai ? `<button class="btn" data-a="study-unit" ${off()}>${icon('chat', 22)}Study this unit with AI</button>` : ''}</div>
  <div class="tally" aria-live="polite">${bar((done.length / list.length) * 100)}<b>${done.length === list.length ? 'You’ve checked off the whole unit' : `${done.length} of ${list.length} done`}</b></div>
  <p>${account.ai ? 'Check a line when you can do it without notes. Stuck on one? Press Ask AI and the tutor teaches it to you.' : 'Check a line when you can do it without notes. The Ask AI buttons start working once the AI is connected.'}</p>
  <ol class="checks">${list.map((x, i) => `<li class="${done.includes(i) ? 'on' : ''}"><label><input type="checkbox" id="tick-${i}" data-check="${i}" ${done.includes(i) ? 'checked' : ''}><span><b>${esc(x.topic)}</b>${esc(x.goal)}</span></label><button class="btn line" data-a="ask-line" data-i="${i}" ${account.ai ? off() : 'disabled'} aria-label="Ask AI about ${esc(x.topic)}">Ask AI</button></li>`).join('')}</ol>
  ${account.ai ? `<section><h2>Test yourself on this unit</h2><div class="acts"><button class="btn" data-a="quiz-ai" data-u="${u}" ${off()}>${icon('quiz', 22)}Quiz me</button><button class="btn line" data-a="frq-ai" data-u="${u}" ${off()}>${icon('frq', 22)}Try an FRQ</button>${g ? '' : `<button class="btn line" data-a="guide-ai" ${off()}>${icon('cards', 22)}Get key terms</button>`}</div>${waiting('guide', 'Writing your key terms…')}${problem('guide')}</section>` : ''}
  ${g ? `<div class="guide"><section class="box"><h2>Key terms</h2><dl>${arr(g.terms).map((t) => `<dt>${esc(t.term)}</dt><dd>${esc(t.definition)}</dd>`).join('')}</dl><div><button class="btn" data-a="terms-cards">Add these to my cards</button></div></section><section class="box"><h2>Common mistakes</h2><ul class="ans" style="list-style:disc;padding-left:20px;display:grid;gap:8px">${arr(g.mistakes).map((m) => `<li style="margin:0">${esc(m)}</li>`).join('')}</ul></section></div>` : ''}
  ${u < units ? `<div><button class="btn line" data-a="open-guide" data-u="${u + 1}">Next: Unit ${u + 1}, ${esc(unitName(u + 1))}${icon('ar', 20)}</button></div>` : ''}`;
}

/* ---------- About and privacy ---------- */
const about = () => `<article class="prose"><h1 tabindex="-1">About APST</h1><p>APST is an AI study companion for five AP sciences: Biology, Chemistry, Environmental Science, Psychology and Physics 1.</p><p>Ask a question and you get a focused answer: the main idea, the points worth knowing, worked steps for math, and an AP Tip on how it’s tested. From any chat you can make flashcards, take a quiz or write a free response and have it graded point by point.</p><h2>How far to trust it</h2><p>The tutor is an AI model and it can be wrong. Its answers are written to follow the topics in the College Board’s Course and Exam Descriptions, but the College Board hasn’t reviewed them. Check anything important with your teacher or textbook. FRQ scores are practice estimates, not official scores.</p><h2>Trademarks</h2><p>AP® and Advanced Placement® are trademarks registered by the College Board, which is not affiliated with, and does not endorse, this site.</p>${S.subject ? '<div><a class="btn" href="#home">Back to studying</a></div>' : '<div><button class="btn" data-a="start">Start studying</button></div>'}</article>`;
const privacy = () => `<article class="prose"><h1 tabindex="-1">Privacy and data</h1><p>APST has no ads and no tracking. It’s for students aged 13 and up.</p>${account.on ? `<h2>Your account</h2><p>We keep your email address and, if you use Google or Apple to log in, the name and picture they share. If you choose a password, it’s stored in a scrambled form that we can’t read. Accounts run on Supabase, a database service.</p><h2>Your study data</h2><p>Your chats, cards, notes, checklists, quiz results and streak are saved to your account and in this browser. No other student can see them. The people who run APST can reach the database when they need to fix a problem.</p>` : '<h2>What stays on this device</h2><p>Your chats, cards, notes, checklists, quiz results and streak are saved in this browser. They don’t sync, and clearing your browser data removes them.</p>'}<h2>What the tutor sends</h2><p>When you use the tutor, the text you type goes to APST’s server and on to Anthropic, the company that makes the AI, to write the answer. Anthropic may keep it for a limited time under its own policies. Don’t include your full name, address, school or anything private.</p><p>${account.on ? 'The number of AI requests you make each day is kept with your account, so the site can stay within its daily limit.' : 'The server counts requests per day using a scrambled code made from your internet address. The code changes daily.'}</p><h2>Delete your data</h2><p>This removes your study data${account.on ? ' from your account and this browser' : ' from this browser'}. It can’t be undone.${account.user ? ' To remove the account too, go to <a href="#account">your account</a>.' : ''}</p>${locked() ? '<p><a href="#login">Log in</a> to delete your data.</p>' : `<div><button class="btn line danger" data-a="wipe">${ui.wipe ? 'Tap again to delete everything' : 'Delete my study data'}</button></div>`}</article>`;

/* ---------- Accounts ---------- */
const field = (id, label, type, auto, extra = '') => `<label for="${id}">${label}<span class="with">${icon(type === 'email' ? 'mail' : 'lock', 18)}<input type="${type}" id="${id}" autocomplete="${auto}" required maxlength="200" ${extra} value="${type === 'email' ? esc(ui.drafts.email) : ''}"></span></label>`;
const pass = (label, auto, forgot) => `<div>${forgot ? `<div class="pwrow"><label for="pw">${label}</label><a href="#forgot">Forgot password?</a></div>` : ''}${field('pw', forgot ? '' : label, 'password', auto, 'minlength="8"')}<label class="tick"><input type="checkbox" data-show> Show password</label></div>`;
const formNote = () => `${account.notice || ui.form.error ? `<p class="err" role="alert">${esc(ui.form.error || account.notice)}</p>` : ''}`;
const ICONS = { google: '<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z"/><path fill="#4285F4" d="M46.980 24.550c0-1.570-.15-3.090-.38-4.550H24v9.020h12.940c-.58 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z"/><path fill="#FBBC05" d="M10.530 28.590c-.48-1.450-.76-2.990-.76-4.590s.27-3.140.76-4.590l-7.980-6.190C.92 16.460 0 20.120 0 24c0 3.880.92 7.540 2.560 10.780l7.970-6.190z"/><path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z"/></svg>', apple: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.152 6.896c-.948 0-2.415-1.078-3.960-1.040-2.040.027-3.910 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.090 1.013 1.454 2.208 3.090 3.792 3.039 1.520-.065 2.090-.987 3.935-.987 1.831 0 2.350.987 3.960.948 1.637-.026 2.676-1.480 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.220-4.857-.026-3.040 2.480-4.494 2.597-4.559-1.429-2.090-3.623-2.324-4.390-2.376-2-.156-3.675 1.090-4.610 1.090zM15.530 3.830c.843-1.012 1.400-2.427 1.245-3.830-1.207.052-2.662.805-3.532 1.818-.780.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>' };
const providers = () => account.providers.length ? `<div class="form">${account.providers.map((p) => `<button class="btn line" data-a="provider" data-p="${p}" ${ui.form.busy ? 'disabled' : ''}>${ICONS[p]}Continue with ${p === 'google' ? 'Google' : 'Apple'}</button>`).join('')}</div><p class="or"><span>or</span></p>` : '';
const go1 = (t) => `<button class="btn" ${ui.form.busy ? 'disabled' : ''}>${ui.form.busy ? 'One moment…' : t}</button>`;
const AUTH = {
  login: () => `<h1 tabindex="-1">Log in</h1><p class="sub">Welcome back to APST</p><div class="card">${formNote()}${providers()}<form class="form" data-f="login">${field('email', 'Email', 'email', 'username', 'placeholder="you@gmail.com"')}${pass('Password', 'current-password', true)}${go1('Log in')}</form></div><p>Don’t have an account? <a href="#signup"><b>Sign up</b></a></p>`,
  signup: () => ui.form.check ? `<h1 tabindex="-1">Check your email</h1><div class="card"><p>We sent a link to <b>${esc(ui.drafts.email)}</b>. Open it in this browser to finish creating your account.</p><p class="sub">Nothing there after a few minutes? Check your spam folder.</p></div><p>Already have an account? <a href="#login"><b>Log in</b></a></p>` : `<h1 tabindex="-1">Create your account</h1><p class="sub">Your checklists, cards and scores, saved on every device</p><div class="card">${formNote()}${providers()}<form class="form" data-f="signup">${field('email', 'Google or Apple email', 'email', 'username', 'placeholder="you@gmail.com"')}${pass('Password (8 characters or more)', 'new-password')}${go1('Create account')}</form></div><p>Already have an account? <a href="#login"><b>Log in</b></a></p><p class="fine">By creating an account you confirm that you’re 13 or older and agree to our <a href="#privacy">privacy page</a>.</p>`,
  forgot: () => ui.form.check ? '<h1 tabindex="-1">Check your email</h1><div class="card"><p>If that address has an account, we sent a link to choose a new password. Open it in this browser.</p></div><p><a href="#login">Back to log in</a></p>' : `<h1 tabindex="-1">Reset your password</h1><p class="sub">We’ll email you a link to choose a new one</p><div class="card">${formNote()}<form class="form" data-f="forgot">${field('email', 'Email', 'email', 'username')}${go1('Send the link')}</form></div><p><a href="#login">Back to log in</a></p>`,
  newpassword: () => `<h1 tabindex="-1">Choose a new password</h1><div class="card">${formNote()}<form class="form" data-f="newpassword">${pass('New password (8 characters or more)', 'new-password')}${go1('Save password')}</form></div>`,
};
const profile = () => account.user ? `<article class="prose"><h1 tabindex="-1">Your account</h1><p>You’re logged in as <b>${esc(account.user.email)}</b>. Your progress is saved to this account, so you can pick up on another device.</p><div><button class="btn" data-a="logout">Log out</button></div><h2>Password</h2>${formNote()}<form class="form narrow" data-f="newpassword">${pass('New password (8 characters or more)', 'new-password')}<div>${go1('Save password')}</div></form><h2>Delete account</h2><p>This removes your account and everything saved in it. It can’t be undone.</p><div><button class="btn line danger" data-a="delete-account">${ui.wipe ? 'Tap again to delete my account' : 'Delete my account'}</button></div></article>` : '<article class="prose"><h1 tabindex="-1">Your account</h1><p>Accounts aren’t switched on for this copy of the site. Your progress is saved in this browser.</p></article>';

/* ---------- Drawing and moving around ---------- */
const VIEWS = { home, tutor, cards, quiz, frq, guides, about, privacy, account: profile };
const OPEN = ['about', 'privacy'];
const locked = () => account.on && !account.user;
function draw() {
  if (AUTH[ui.view]) {
    const keep = document.activeElement?.id;
    $('#auth-form').innerHTML = AUTH[ui.view]();
    if (keep && $('#auth-form').contains(document.getElementById(keep))) document.getElementById(keep).focus();
    return;
  }
  if (!VIEWS[ui.view]) return;
  const k = S.subject, app = $('#app');
  app.dataset.s = k ?? ''; app.style.setProperty('--c', sub()?.color ?? '#17191c'); app.style.setProperty('--s', sub()?.soft ?? '#f3f4f3'); app.style.setProperty('--p', sub()?.pastel ?? '#dfe2e4');
  const keep = document.activeElement?.id, at = document.activeElement?.selectionStart;
  const old = $('#view .toy'), html = VIEWS[ui.view]();
  $('#view').innerHTML = html;
  const toy = $('#view .toy'); if (toy) { if (old?.dataset.toy === toy.dataset.toy) toy.replaceWith(old); else mount(toy, sub().color); }
  if (keep && keep !== 'main') { const el = document.getElementById(keep); if (el && $('#view').contains(el)) { el.focus({ preventScroll: true }); try { el.setSelectionRange(at, at); } catch { /* not a text field */ } } }
  $('#nav').innerHTML = NAV.map(([v, t, i]) => `<a href="#${v}" ${v === ui.view ? 'aria-current="page"' : ''}>${icon(i, 23)}${t}</a>`).join('');
  $('.subj').innerHTML = k ? `${swatch(k)}<div><b>${sub().name}</b><span>Switch course</span></div>` : '<b>Choose a course</b>';
  $('.acct').innerHTML = account.on ? (account.user ? `<a href="#account">${esc(account.user.email)}</a>` : '<a href="#login">Log in</a>') : '';
  const n = streak(); $('.stk').innerHTML = `<div><b>${n ? `${n} day streak` : 'No streak yet'}</b><span>${n ? (S.days.includes(dayKey()) ? 'Done for today' : 'One question keeps it alive') : 'Answer one question to start'}</span></div>`;
}
function go(v) { if (location.hash === `#${v}`) route(); else location.hash = v; }
function route() {
  const v = location.hash.slice(1);
  if (Object.hasOwn(VIEWS, v) || Object.hasOwn(AUTH, v)) {
    if (!OPEN.includes(v) && !ready) { show('app'); $('#view').innerHTML = broken ? `<div class="err" role="alert"><span>${esc(broken)}</span><button class="btn" data-a="reload">Reload</button></div>` : '<div class="wait" role="status"><i class="spin"></i><div>Loading…</div></div>'; return; }
    if (AUTH[v] && (!account.on || (account.user && v !== 'newpassword'))) return swap('home');
    if (v === 'newpassword' && !account.user) return swap('login');
    if (VIEWS[v] && !OPEN.includes(v) && locked()) { ui.next = v; return swap('login'); }
    if (VIEWS[v] && !S.subject && !OPEN.includes(v) && v !== 'account') { history.replaceState(null, '', '#welcome'); show('landing'); return pick(v); }
    const moved = ui.view !== v; ui.view = v; ui.wipe = false;
    if (moved) ui.form = {};
    show(AUTH[v] ? 'auth' : 'app'); draw();
    if (moved) { top0(); $(AUTH[v] ? '#auth h1' : '#view h1')?.focus({ preventScroll: true }); }
  } else { ui.view = ''; show('landing'); const el = v && v !== 'welcome' && document.getElementById(v); if (el) el.scrollIntoView(); else top0(); }
}
function swap(v) { history.replaceState(null, '', `#${v}`); route(); }
function show(id) { for (const x of ['app', 'auth', 'landing']) $(`#${x}`).hidden = x !== id; $(id === 'auth' ? '#view' : '#auth-form').replaceChildren(); } // forms on both share ids
// Accounts are on and nobody is logged in: remember what they wanted, then ask them to join.
function join(want) { try { sessionStorage.setItem('apst.want', JSON.stringify(want)); } catch { /* they can ask again */ } go('signup'); }
function pick(next = 'home') { ui.pending = next; const d = $('#picker'); if (!d.open) d.showModal(); }
let toastTimer;
function toast(text, undo) {
  const t = $('#toast'); t.textContent = text; t.className = 'on';
  if (undo) { const b = document.createElement('button'); b.textContent = 'Undo'; b.onclick = () => { undo(); save(); draw(); t.className = ''; }; t.append(b); }
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.className = ''; }, undo ? 7000 : 3500);
}
const remove = (key, id, text) => { const i = S[key].findIndex((x) => x.id === id); if (i < 0) return; const [x] = S[key].splice(i, 1); save(); draw(); toast(text, () => S[key].splice(i, 0, x)); };
const val = (id) => Number(document.getElementById(id)?.value) || 0;
const makeCards = (place, data) => run(place, 'cards', { count: 6, ...data }, (r) => { const n = addCards(S.subject, arr(r.cards)); toast(n ? `${plural(n, 'card')} added to your deck.` : 'You already have those cards.'); });
const review = (list) => { ui.review = { queue: shuffle(list).map((c) => c.id), done: 0, flip: false }; go('cards'); };

const fresh = () => { stop(); Object.assign(ui, { chat: null, review: null, quiz: null, frq: null, guide: null, error: null, wipe: false, drafts: {}, form: {}, search: '', next: '' }); };

const ACTIONS = {
  start: () => (locked() ? go('signup') : S.subject ? go('home') : pick('home')),
  reload: () => location.reload(),
  pick: () => pick(ui.view || 'home'),
  close: () => $('#picker').close(),
  sound: () => { hush(!quiet.on); speaker(); },
  subject(b) {
    if (!ready) return toast('One moment. The page is still loading.');
    if (locked()) return join({ k: b.dataset.k, q: b.dataset.q || ui.drafts.hero });
    stop();
    if (b.dataset.k !== S.subject) Object.assign(ui, { chat: null, review: null, quiz: null, frq: null, guide: null, error: null, search: '' });
    setSubject(b.dataset.k); $('#picker').close();
    const q = b.dataset.q || ui.drafts.hero; ui.drafts.hero = '';
    if (q) { ui.chat = null; go('tutor'); askTutor(q); } else go(b.dataset.q === undefined && ui.pending && ui.pending !== 'about' && ui.pending !== 'privacy' ? ui.pending : 'home');
    ui.pending = null;
  },
  stop: () => { stop(); draw(); }, resume: () => askTutor(chatNow().msgs.at(-1).content), retry: () => ui.error?.retry(),
  ask: (b) => { ui.chat = null; go('tutor'); askTutor(b.dataset.q); },
  'new-chat': () => { ui.chat = null; ui.error = null; draw(); $('#q').focus(); },
  'open-chat': (b) => { ui.chat = b.dataset.id; ui.error = null; draw(); top0(); },
  'del-chat': (b) => { if (ui.chat === b.dataset.id) ui.chat = null; remove('chats', b.dataset.id, 'Chat deleted.'); },
  'chat-cards': () => makeCards('rail', { context: chatText() }),
  'chat-quiz': () => run('rail', 'quiz', { context: chatText(), count: 5 }, (r) => startQuiz(r.title || 'Your quiz', r.questions)),
  'chat-frq': () => run('rail', 'frq', { unit: chatNow().unit, context: chatText() }, openFrq),
  review: () => review(dueCards()), 'review-all': () => review(S.cards.filter((c) => c.subject === S.subject)),
  'end-review': () => { ui.review = null; draw(); }, flip: () => { if (ui.review && !ui.review.flip) { ui.review.flip = ui.review.turn = true; selection = ''; sound('flip'); draw(); ui.review.turn = false; } },
  rate(b) { const r = ui.review, c = S.cards.find((x) => x.id === r.queue[0]), n = Number(b.dataset.r); rate(c, n); r.queue.shift(); if (n) r.done++; else r.queue.push(c.id); r.flip = false; studied(); save(); sound(r.queue.length ? 'tap' : 'done', n + 3); draw(); },
  mark() { const c = S.cards.find((x) => x.id === ui.review.queue[0]), t = selection.trim(); if (!t || !c.definition.includes(t)) return toast('Select some words in the definition first.'); c.marks.push(t); selection = ''; save(); draw(); },
  unmark() { S.cards.find((x) => x.id === ui.review.queue[0]).marks = []; save(); draw(); },
  'cards-ai': () => makeCards('cards', { unit: val('card-unit') }),
  'del-card': (b) => remove('cards', b.dataset.id, 'Card deleted.'),
  'quiz-ai'(b) { const unit = Number(b.dataset.u) || val('quiz-unit'), n = val('quiz-n') || 5; ui.quiz = null; go('quiz'); run('quiz', 'quiz', { unit, count: n }, (r) => startQuiz(r.title || 'Your quiz', r.questions)); },
  'quiz-starter': () => startQuiz('Starter quiz', shuffle(QUIZ[S.subject]).map(([unit, question, [correct, ...wrong], why]) => ({ unit, question, correct, wrong, why }))),
  'quiz-missed': () => startQuiz('Questions to retry', shuffle(myMisses()).slice(0, 10)),
  'pick-opt'(b) {
    const z = ui.quiz, q = z.qs[z.i]; if (z.pick !== null) return;
    z.pick = Number(b.dataset.i); const ok = q.opts[z.pick] === q.correct;
    record(S.subject, q.unit, ok); studied(); S.misses = S.misses.filter((m) => !(m.subject === S.subject && m.question === q.question));
    sound(ok ? 'right' : 'wrong'); if (ok) z.score++; else { z.missed.push(q); const { opts, ...rest } = q; S.misses.push({ ...rest, subject: S.subject }); S.misses = S.misses.slice(-60); }
    save(); draw(); $('[data-a="next-q"]').focus({ preventScroll: innerWidth > 1100 });
  },
  'next-q': () => { ui.quiz.i++; ui.quiz.pick = null; if (ui.quiz.i === ui.quiz.qs.length) sound('done'); draw(); top0(); $('#view h1').focus({ preventScroll: true }); },
  'end-quiz': () => { ui.quiz = null; ui.error = null; draw(); },
  explain() { const z = ui.quiz, q = z.qs[z.i]; ui.chat = null; go('tutor'); askTutor(`I was asked: “${q.question}” The answer is “${q.correct}”. ${q.opts[z.pick] === q.correct ? '' : `I chose “${q.opts[z.pick]}”. `}Explain why.`); toast('Your quiz is still open under Quizzes.'); },
  'missed-cards': () => makeCards('quiz', { count: Math.max(3, ui.quiz.missed.length), context: ui.quiz.missed.map((q) => `${q.question}\n${q.correct}. ${q.why}`).join('\n\n') }),
  'frq-ai'(b) { const unit = Number(b.dataset.u) || val('frq-unit'); ui.frq = null; go('frq'); run('frq', 'frq', { unit }, openFrq); }, 'frq-starter': () => openFrq(FRQ[S.subject]),
  'end-frq': () => { ui.frq = null; ui.error = null; draw(); },
  'self-grade': () => { ui.frq.self = ui.frq.q.parts.flatMap((p) => p.rubric.map(() => false)); ui.error = null; studied(); save(); draw(); top0(); },
  'open-guide': (b) => { ui.guide = Number(b.dataset.u); ui.error = null; if (ui.view === 'guides') { draw(); top0(); $('#view h1').focus({ preventScroll: true }); } else go('guides'); },
  'ask-line'(b) { const u = ui.guide, i = Number(b.dataset.i), x = unitList(u)[i]; if (ui.busy) return toast('One moment. The tutor is still working.'); ui.chat = null; go('tutor'); askTutor(`Teach me this from Unit ${u}, ${unitName(u)}. ${x.topic}: ${x.goal}. Then ask me one question to check that I understand.`, { u, i }); },
  'study-unit'() { const u = ui.guide, left = unitList(u).filter((x, i) => !ticked(u).includes(i)); ui.chat = null; go('tutor'); askTutor(`I want to study Unit ${u}, ${unitName(u)}. ${left.length ? `I still need to learn: ${left.map((x) => x.topic).join(', ')}. Start with the first one, then we’ll go through the rest one at a time.` : 'I’ve checked off everything. Ask me a hard question to make sure.'}`, { u }); },
  'got-it'() { const { u, i } = chatNow().from; setTick(u, i, true); sound('right'); ui.guide = u; go('guides'); toast(`Checked off: ${unitList(u)[i].topic}`); },
  'all-guides': () => { ui.guide = null; ui.error = null; draw(); },
  'guide-ai'() { const u = ui.guide, k = `${S.subject}-${u}`; run('guide', 'guide', { unit: u }, (g) => { if (!arr(g?.terms).length) throw new Error('empty guide'); S.guides[k] = g; studied(); }); },
  'terms-cards'() { const u = ui.guide, n = addCards(S.subject, arr(S.guides[`${S.subject}-${u}`].terms).map((t) => ({ ...t, unit: u }))); toast(n ? `${plural(n, 'card')} added to your deck.` : 'You already have those cards.'); },
  async provider(b) { ui.form = { busy: true }; draw(); const e = await withProvider(b.dataset.p); if (e) { ui.form = { error: e }; draw(); } },
  async logout() { stop(); const saved = await logOut(); fresh(); go('welcome'); toast(saved ? 'You’re logged out.' : 'You’re logged out. Your latest work hadn’t reached your account, so it’s kept in this browser until you log in again.'); },
  async 'delete-account'() { if (!ui.wipe) { ui.wipe = true; return draw(); } const e = await deleteAccount(); if (e) { ui.wipe = false; draw(); return toast(e); } fresh(); go('welcome'); toast('Your account is deleted.'); },
  wipe() { if (!ui.wipe) { ui.wipe = true; return draw(); } wipe(); fresh(); go('welcome'); toast('Your study data is deleted.'); },
};
// Runs an account form: shows progress, then the error or what comes next.
async function submit(work, done) {
  if (ui.form.busy) return;
  const v = ui.view, pw = $('#pw')?.value;
  account.notice = ''; ui.form = { busy: true }; draw();
  let error; try { error = await work(pw); } catch (e) { console.error(e); error = 'Something went wrong. Try again.'; }
  if (ui.view !== v) return;
  ui.form = typeof error === 'string' ? { error } : { ...error };
  if (!ui.form.error) done?.();
  draw(); if (ui.form.error && $('#pw')) $('#pw').value = pw;
}
const FORMS = {
  login() { submit((pw) => logIn(ui.drafts.email.trim(), pw)); },
  signup() { submit((pw) => signUp(ui.drafts.email.trim(), pw)); },
  forgot() { submit(async () => (await sendReset(ui.drafts.email.trim())) ?? { check: true }); },
  newpassword() { submit((pw) => setPassword(pw), () => { toast('Your password is saved.'); if (ui.view === 'newpassword') go('home'); }); },
  hero(f) { const q = f.q.value.trim(); if (!q) return ACTIONS.start(); f.reset(); if (!ready) return toast('One moment. The page is still loading.'); ui.drafts.hero = q; if (locked()) { const want = { q }; ui.drafts.hero = ''; return join(want); } pick('tutor'); $('#picker-h').textContent = 'Which course is this for?'; },
  tutor: () => askTutor($('#q').value),
  'own-card'() { const n = addCards(S.subject, [{ term: $('#own-t').value.trim(), definition: $('#own-d').value.trim(), unit: val('own-u') }]); if (n) { ui.drafts['own-t'] = ui.drafts['own-d'] = ''; draw(); } toast(n ? 'Card added.' : 'You already have a card for that term.'); },
  frq() { const f = ui.frq; if (!Object.values(f.answers).some((a) => a.trim())) return toast('Write an answer to at least one part first.'); f.grade = null; f.self = null; run('grade', 'grade', { question: f.q, answers: f.answers }, (g) => { if (!arr(g?.points).length) throw new Error('empty grade'); f.grade = g; g.points.forEach((p) => record(S.subject, f.q.unit, p.earned)); studied(); top0(); }); },
};

document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) ACTIONS[b.dataset.a]?.(b); });
document.addEventListener('submit', (e) => { const f = e.target.dataset.f; if (f) { e.preventDefault(); FORMS[f](e.target); } });
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.dataset.part) ui.frq.answers[t.dataset.part] = t.value;
  else if (t.id === 'search') { ui.search = t.value; $('#rows').innerHTML = cardRows(); }
  else if (t.id === 'note') { S.cards.find((x) => x.id === ui.review.queue[0]).note = t.value; save(); }
  else if (['q', 'own-t', 'own-d', 'email'].includes(t.id)) ui.drafts[t.id] = t.value;
  if (t.id === 'q') { t.style.height = 'auto'; t.style.height = `${t.scrollHeight}px`; }
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if ('show' in t.dataset) $('#pw').type = t.checked ? 'text' : 'password';
  if (t.dataset.check) { const all = unitList(ui.guide).length; setTick(ui.guide, Number(t.dataset.check), t.checked); if (t.checked) sound(ticked(ui.guide).length === all ? 'done' : 'tap', ticked(ui.guide).length); draw(); }
  if (t.dataset.self) { ui.frq.self[t.dataset.self] = t.checked; draw(); }
});
// Tapping "Highlight" can clear the selection on phones, so remember the last one.
document.addEventListener('selectionchange', () => { const s = getSelection(); if (!s.isCollapsed && s.anchorNode?.parentElement?.closest('.def')) selection = String(s); });
document.addEventListener('keydown', (e) => {
  if (e.target.id === 'q' && e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); askTutor(e.target.value); return; }
  if (e.target.closest('input,textarea,select,button,a,summary,dialog') || e.metaKey || e.ctrlKey || e.altKey) return;
  const n = '1234'.indexOf(e.key);
  if (ui.view === 'cards' && ui.review?.queue.length) { if (e.key === ' ') { e.preventDefault(); ACTIONS.flip(); } else if (n >= 0 && ui.review.flip) ACTIONS.rate({ dataset: { r: n } }); }
  if (ui.view === 'quiz' && ui.quiz && ui.quiz.i < ui.quiz.qs.length && ui.quiz.pick === null) { const i = n >= 0 ? n : 'abcd'.indexOf(e.key.toLowerCase()); if (e.key.length === 1 && i >= 0 && i < ui.quiz.qs[ui.quiz.i].opts.length) ACTIONS['pick-opt']({ dataset: { i } }); }
});
$('#picker').addEventListener('close', () => { $('#picker-h').textContent = 'Choose a course'; ui.drafts.hero = ''; });

/* ---------- Front page ---------- */
const date = (iso, o) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', o);
$$('[data-logo]').forEach((el) => { el.innerHTML = logo(); });
$('.hear').innerHTML = `${mark(132)}<span>${icon('sound', 18)}Change the colors</span>`;
{ // The logo moves by itself. Clicking any logo brings new colors and a new sound.
  const top = $('.nav [data-logo]'), big = $('.hear');
  play(top);
  top.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !isPlaying(top)) play(top); });
  $$('a[data-logo]').forEach((a) => a.addEventListener('click', () => change(top))); // they all lead to the front page
  big.addEventListener('click', () => change(big));
  const seen = new IntersectionObserver((all) => { if (all.some((x) => x.isIntersecting)) { seen.disconnect(); play(big); } }, { threshold: 0.7 });
  seen.observe(big);
}
$('.hero .send').innerHTML = icon('up', 22, '#fff'); openBook($('#sample'));
function speaker() { $$('[data-a="sound"]').forEach((b) => { b.innerHTML = icon(quiet.on ? 'mute' : 'sound', 24); b.setAttribute('aria-pressed', String(!quiet.on)); }); }
speaker();
$('#covers').innerHTML = Object.entries(SUBJECTS).map(([k, s]) => `<li style="--p:${s.pastel}"><h2><button data-a="subject" data-k="${k}" data-q="">${s.name}</button></h2>${toyHTML(k, TOY_LABELS[k])}<button class="try" data-a="subject" data-k="${k}" data-q="${esc(s.ask)}">${s.ask}${icon('ar', 18)}</button></li>`).join('');
$$('#covers .toy').forEach((el) => mount(el, SUBJECTS[el.dataset.toy].color));
$('#courses tbody').innerHTML = Object.entries(SUBJECTS).map(([k, s]) => {
  const most = s.units.reduce((a, u) => (Number(u[1].match(/(\d+)%/)[1]) > Number(a[1].match(/(\d+)%/)[1]) ? u : a));
  return `<tr><th scope="row"><div>${swatch(k)}<span>${s.name}</span></div></th><td data-l="Units">${s.units.length}</td><td data-l="Largest unit">${new Set(s.units.map((u) => u[1])).size === 1 ? `All equal, ${s.units[0][1]} each` : `${most[0]}, ${most[1]}`}</td><td data-l="2027 exam">${date(s.exam, { weekday: 'long', month: 'long', day: 'numeric' })}</td></tr>`;
}).join('');
$('.picks').innerHTML = Object.entries(SUBJECTS).map(([k, s]) => `<button data-a="subject" data-k="${k}">${swatch(k)}<span><b>${s.name}</b>Exam ${date(s.exam, { month: 'long', day: 'numeric' })}</span></button>`).join('');
{ // The model beside the headline. Each shape belongs to a course and suggests a question for it.
  const show = mountModel($('.model canvas'), 'bio'), box = $('.shapes');
  const choose = (k) => { box.parentElement.style.setProperty('--p', SUBJECTS[k].pastel); $$('button', box).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === k))); $('.model .hint').textContent = `${SUBJECTS[k].name}. Drag to turn it`; $('#hero-q').placeholder = SUBJECTS[k].ask; show(k); };
  box.innerHTML = Object.entries(MODELS).map(([k, [name]]) => `<button data-m="${k}">${swatch(k)}${name}</button>`).join('');
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) { choose(b.dataset.m); sound('tap', Object.keys(MODELS).indexOf(b.dataset.m) + 2); } });
  choose('bio');
}

// Called when someone logs in or out, or when newer work arrives from another device.
function changed(why) {
  if (why === 'synced') { if (!ui.busy && !ui.review && !ui.quiz && !ui.frq) draw(); return; }
  document.body.classList.toggle('in', Boolean(account.user));
  if (ready && account.ai) loadUsage().then(() => { if (ui.view === 'tutor' && !ui.busy) draw(); });
  if (account.recovering) return go('newpassword');
  if (!ready) return;
  if (!account.user) { if (VIEWS[ui.view] && !OPEN.includes(ui.view)) { fresh(); go('login'); } return; }
  if (!AUTH[ui.view] && !account.returned) return;
  let want = null; try { want = JSON.parse(sessionStorage.getItem('apst.want')); sessionStorage.removeItem('apst.want'); } catch { /* nothing waiting */ }
  account.returned = false; ui.form = {}; ui.chat = null;
  if (want?.k) return ACTIONS.subject({ dataset: { k: want.k, q: want.q || '' } });
  if (want?.q) { swap('welcome'); ui.drafts.hero = want.q; pick('tutor'); $('#picker-h').textContent = 'Which course is this for?'; return; }
  const next = ui.next || 'home'; ui.next = ''; go(next);
}

addEventListener('hashchange', route);
// In the Claude preview, a new version reloads the page. Keep what was open or half typed.
const hot = window.claude?.hot, KEEP = ['drafts', 'frq', 'quiz', 'review', 'chat', 'guide'];
hot?.snapshot?.(() => Object.fromEntries(KEEP.map((k) => [k, ui[k]])));
hot?.ready?.((d) => { for (const k of KEEP) if (d?.[k]) ui[k] = d[k]; if (VIEWS[ui.view]) draw(); });
route();
start(changed).then(() => {
  ready = true;
  document.body.classList.toggle('accounts', account.on);
  if (account.ai) loadUsage().then(() => { if (ui.view === 'tutor' && !ui.busy) draw(); });
  if (account.on) changed();
  if (ui.view) draw(); else if (VIEWS[location.hash.slice(1)] || AUTH[location.hash.slice(1)]) route();
}).catch((e) => { console.error(e); broken = `${e.message} Try again in a minute.`; if (!OPEN.includes(ui.view)) route(); });
