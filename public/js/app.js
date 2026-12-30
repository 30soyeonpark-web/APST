import { SUBJECTS, PHYSICS } from './content.js';
import { CHECKED, SOURCES } from './syllabus.js';
import { pastOf, typesOf, filterPast, groupsOf, needsRetry, tally, RETRY, SAMPLE } from './past.js';
import { inline, parseLessons, parsePractice } from './lesson.js';
import { parseExamples } from './notes.js';
import { page as notePage, mountNotes, leave as leaveNotes } from './notebook.js';
import { burst } from './play.js';
import { openPaper } from './printout.js';
import { icon, logo, mark } from './art.js';
import { emblem, dial } from './emblem.js';
import { aboutHTML, mountAbout } from './about.js';
import { hundred, TINTS } from './dots.js';
import { mountFront } from './front.js';
import { play, change, isPlaying, sound, quiet, hush } from './chime.js';
import { toyHTML, mount, TOY_OF } from './toys.js';
import { openBook } from './book.js';
import { MODELS, mountModel } from './model.js';
import mockExam from './mock.js';
import { plan } from './study.js';
import { account, start, withProvider, logIn, signUp, sendReset, setPassword, logOut, deleteAccount } from './auth.js';
import { S, save, wipe, studied, streak, dayKey, daysTo, setSubject, addCards, gaps, rate, isDone, setDone, setTried } from './store.js';

const swatch = (k) => `<i class="swatch" style="background:${SUBJECTS[k].pastel}"></i>`;
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const date = (iso, o) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', o);
const sub = () => SUBJECTS[S.subject];
// S.subject is the last course they studied. It only counts as chosen once they pick or open one in this visit.
let on = ''; try { on = sessionStorage.getItem('apst.on') ?? ''; } catch { /* asks again on every page load */ }
const chosen = () => Boolean(S.subject && on === S.subject);
const mark1 = (k) => { on = k; try { if (k) sessionStorage.setItem('apst.on', k); else sessionStorage.removeItem('apst.on'); } catch { /* kept until the page closes */ } };
const enter = (k) => { mark1(k); setSubject(k); };
const unitOf = (n, s = sub()) => s.units.find((u) => u.n === Number(n));
const counted = (s) => s.units.filter((u) => !u.extra); // research methods isn't one of the College Board's units
const unitName = (n) => unitOf(n)?.title;
const NAV = [['home', 'Units', 'book'], ['practice', 'Practice', 'quiz'], ['mock', 'Mock exam', 'clock'], ['cards', 'Cards', 'cards'], ['exams', 'Exam facts', 'info']];

// What is on screen right now. Nothing here needs to outlive the visit.
const ui = { view: '', at: [], review: null, drafts: {}, picks: {}, out: {}, shown: {}, search: '', pending: '', form: {}, next: '', unit: null, past: { year: 0, unit: '', show: 'all', type: '' }, picked: '', ask: 'all', opened: {}, sure: '', noclock: false, missed: true };
let ready = false, broken = '', selection = '';
const top0 = () => scrollTo({ top: 0, behavior: 'instant' });
const bar = (pct) => `<i class="bar"><i style="width:${pct}%"></i></i>`;
const dueCards = () => S.cards.filter((c) => c.subject === S.subject && c.due <= Date.now());
const unitSelect = (id, value = '', all = 'All units') => `<label for="${id}">Unit<select id="${id}">${all ? `<option value="">${all}</option>` : ''}${sub().units.map((u) => `<option value="${u.n}" ${value === u.n ? 'selected' : ''}>${u.n}. ${esc(u.title)}</option>`).join('')}</select></label>`;

/* ---------- Lesson and practice files, loaded one unit at a time ---------- */
const files = {};
function load(kind, k, n) {
  const key = `${kind}/${k}-${n}`;
  if (files[key]) return files[key].data;
  files[key] = { data: null, failed: false };
  import(`../${key}.js`).then((m) => { files[key].data = { lessons: parseLessons, examples: parseExamples, practice: parsePractice, mock: parsePractice }[kind](m.default); })
    .catch((e) => { console.error(e); files[key].failed = true; })
    .finally(() => { if (['learn', 'practice', 'mock'].includes(ui.view)) { const y = scrollY; draw(); scrollTo({ top: y, behavior: 'instant' }); } });
  return null;
}
const loading = (kind, k, n) => files[`${kind}/${k}-${n}`]?.failed ? '<div class="err" role="alert"><span>This page didn’t load. Check your connection.</span><button class="btn" data-a="reload">Try again</button></div>' : '<div class="wait" role="status"><i class="spin"></i><div>Loading…</div></div>';

/* ---------- Home: the units of one course ---------- */
const doneIn = (k, u) => u.topics.filter((t) => isDone(k, t.id)).length;
const allTopics = (s = sub()) => s.units.flatMap((u) => u.topics);
function home() {
  const s = sub(), k = S.subject, due = dueCards().length, left = daysTo(s.exam.date), n = streak(), topics = allTopics();
  const next = topics.find((t) => !isDone(k, t.id)), count = topics.filter((t) => isDone(k, t.id)).length;
  const exam = left > 1 ? `${left} days until the exam` : left === 1 ? 'The exam is tomorrow' : left === 0 ? 'The exam is today' : '';
  const more = [exam, n ? `<span class="small-only">${n} day streak</span>` : ''].filter(Boolean).join('. ');
  return `<section class="today"><div><h1 tabindex="-1">${esc(s.name)}</h1><p>${counted(s).length} units${s.units.some((u) => u.extra) ? ' plus research methods' : ''}, ${topics.length} topics, in the same order as the College Board’s course outline.</p>${more ? `<p>${more}</p>` : ''}${next ? `<a class="btn lg" href="#learn/${k}/${next.id}">${count ? 'Continue with' : 'Start with'} ${next.id}</a>` : '<a class="btn lg" href="#practice">Practice questions</a>'}</div>${toyHTML(...TOY_OF(k))}</section>
  ${thisWeek(due)}
  <section><h2>Choose a unit</h2><div class="tiles">${s.units.map((u) => { const d = doneIn(k, u), all = u.topics.length; return `<a class="unit" href="#learn/${k}/${u.n}">${dial(d / all, d === all ? icon('ok', 22) : u.n, 56)}<b>${esc(u.title)}</b><span>${d === all ? 'Unit complete' : d ? `${d} of ${all} topics done` : `${all} topics`}<em>${u.extra ? '25% of multiple choice' : `${u.weight} of the exam`}</em></span></a>`; }).join('')}</div></section>
`;
}

/* ---------- Choose a course ---------- */
const WHY = { practice: 'to see its practice questions', mock: 'to take its mock exam', cards: 'to review its cards', plan: 'to see your study plan' };
const share = (k) => { const all = allTopics(SUBJECTS[k]); return all.filter((t) => isDone(k, t.id)).length / all.length; };
function choosePage() {
  const k = S.subject, next = k && allTopics().find((t) => !isDone(k, t.id)), started = k && (share(k) || S.days.length);
  const gate = (x) => { const s = SUBJECTS[x], done = share(x); return `<li><button class="gate" data-a="subject" data-k="${x}" style="--p:${s.pastel};--c:${s.color}">${emblem(x, 76)}<b>${esc(s.name)}</b><span>${done ? `${Math.max(1, Math.round(done * 100))}% done` : `Exam ${date(s.exam.date, { month: 'long', day: 'numeric' })}`}</span>${done ? bar(done * 100) : ''}</button></li>`; };
  return `<div class="unit-top"><div><h1 tabindex="-1">Choose a course</h1><p class="sub">Pick one ${WHY[ui.view] ?? 'to see its lessons'}. You can switch any time.</p></div></div>
  ${started ? `<button class="resume" data-a="subject" data-k="${k}" data-to="${ui.view === 'home' && next ? `learn/${k}/${next.id}` : ''}" style="--p:${sub().pastel};--c:${sub().color}">${dial(share(k), emblem(k, 34), 64)}<span><b>Continue ${esc(sub().name)}</b>${ui.view === 'home' && next ? `Next: ${next.id} ${esc(next.title)}` : 'Pick up where you left off'}</span>${icon('ar', 24)}</button>` : ''}
  <ul class="gates">${Object.keys(SUBJECTS).map(gate).join('')}</ul>`;
}

/* ---------- Study plan: the topics that are left, spread over the weeks that are left ---------- */
const TASKS = 2; // free-response questions a week
const STEPS = ['Exam week. Skim your key words, redo anything marked “Try again”, and sleep well.', 'Take another mock exam. Go over every mistake until you can explain it.', 'Take a full mock exam. Then study your weakest units again.', 'Answer past exam questions from the units you find hardest.'];
function weekPlan() {
  const k = S.subject, topics = allTopics().map((t) => t.id), p = plan({ exam: sub().exam.date, topics, done: topics.filter((t) => isDone(k, t)), kept: S.plan[k] });
  if (p && S.plan[k]?.week !== p.week.week) { S.plan[k] = p.week; save(); }
  return p;
}
const span = (w) => `${date(w.from, { month: 'short', day: 'numeric' })} to ${date(w.to, { month: 'short', day: 'numeric' })}`;
const checkRow = (t) => `<li class="${isDone(S.subject, t.id) ? 'on' : ''}"><input type="checkbox" id="tick-${t.id}" data-topic="${t.id}" aria-label="I know ${esc(t.title)}" ${isDone(S.subject, t.id) ? 'checked' : ''}><a href="#learn/${S.subject}/${t.id}"><b>${t.id} ${esc(t.title)}</b></a></li>`;
function thisWeek(due) {
  const k = S.subject, p = weekPlan(), cards = due ? `<li><a href="#cards"><b>Review ${plural(due, 'flashcard')}</b><span>A few minutes a day keeps old units fresh.</span></a></li>` : '';
  if (!p) return cards ? `<section class="week"><ul class="checks">${cards}</ul></section>` : '';
  const w = p.weeks[0], all = allTopics(), list = w.ids.map((id) => all.find((t) => t.id === id)), d = list.filter((t) => isDone(k, t.id)).length;
  const wrote = Object.entries(S.tried).filter(([id, x]) => id.startsWith(`${k}-`) && x.d >= w.from).length, unit = list.length ? list.find((t) => !isDone(k, t.id))?.id.split('.')[0] ?? list[0].id.split('.')[0] : '';
  const write = `<li class="${wrote >= TASKS ? 'on' : ''}"><a href="#practice/${k}/${unit || sub().units[0].n}/frq"><b>Answer ${TASKS} free-response questions</b><span>${wrote >= TASKS ? 'Done this week' : wrote ? `${wrote} of ${TASKS} done` : unit ? `Start with the past exam questions in Unit ${unit}.` : 'Start with the past exam questions.'}</span></a></li>`;
  return `<section class="week"><div class="top"><div><h2>This week</h2><span class="sub">${list.length ? (d === list.length ? 'You’ve finished this week’s topics' : `${d} of ${list.length} topics done`) : span(w)}</span></div><a class="btn line" href="#plan">See the whole plan</a></div>
  ${w.step === null ? '' : `<p>${STEPS[Math.min(w.step, 3)]}</p>${w.step && w.step < 3 ? '<div><a class="btn" href="#mock">Take a mock exam</a></div>' : ''}`}
  <ul class="checks">${list.slice(0, 8).map(checkRow).join('')}${list.length > 8 ? `<li><a href="#plan"><b>And ${list.length - 8} more topics</b></a></li>` : ''}${write}${cards}</ul></section>`;
}
function planPage() {
  const s = sub(), p = weekPlan(), all = allTopics(), left = all.filter((t) => !isDone(S.subject, t.id)).length;
  const head = `<div><a class="btn line" href="#home">${icon('back', 20)}All units</a></div><div class="unit-top"><div><p class="sub">${esc(s.name)}</p><h1 tabindex="-1">Study plan</h1></div></div>`;
  if (!p) return `${head}<section class="box"><p>This year’s exam was on ${date(s.exam.date, { month: 'long', day: 'numeric', year: 'numeric' })}. You can still study any unit.</p></section>`;
  return `${head}<p>The exam is on ${date(s.exam.date, { weekday: 'long', month: 'long', day: 'numeric' })}. ${left ? `You have ${plural(left, 'topic')} left and ${plural(p.weeks.length, 'week')}, so the plan shares them out and keeps the last weeks for mock exams.` : 'You’ve finished every topic, so the rest of your time is for practice.'} Check off topics and it changes by itself each Monday.</p>
  <ol class="weeks">${p.weeks.map((w, i) => `<li class="${i ? '' : 'now'}"><div><b>${i ? `Week ${i + 1}` : 'This week'}</b><span>${span(w)}</span></div><div>${w.step === null ? `<ul>${w.ids.map((id) => `<li class="${isDone(S.subject, id) ? 'on' : ''}">${topicLink(id)}</li>`).join('')}</ul><p class="sub">Plus ${TASKS} free-response questions</p>` : `<p>${STEPS[Math.min(w.step, 3)]}</p>${w.step && w.step < 3 ? '<p><a href="#mock">Go to mock exams</a></p>' : ''}`}</div></li>`).join('')}</ol>`;
}

/* ---------- Lessons ---------- */
const tick = (id, label) => `<label class="know"><input type="checkbox" id="tick-${id}" data-topic="${id}" ${isDone(S.subject, id) ? 'checked' : ''}><span>${label}</span></label>`;
function learn() {
  const k = S.subject, at = ui.at[1] ?? String(sub().units[0].n), n = Number(at.split('.')[0]), u = unitOf(n), data = load('lessons', k, n);
  if (!at.includes('.')) {
    const d = doneIn(k, u), later = sub().units[sub().units.indexOf(u) + 1], terms = data ? Object.values(data).flatMap((t) => t.terms).length : 0;
    return `<div><a class="btn line" href="#home">${icon('back', 20)}All units</a></div>
    <div class="unit-top"><div><p class="sub">${esc(sub().name)}, Unit ${n}</p><h1 tabindex="-1">${esc(u.title)}</h1><p class="sub">${u.weight}${u.extra ? '' : ' of the multiple-choice section'}</p></div><div class="acts"><button class="btn line" data-a="pdf" data-u="${n}">${icon('save', 20)}Download this unit</button><a class="btn" href="#practice/${k}/${n}">${icon('quiz', 22)}Practice this unit</a></div></div>
    <div class="tally" aria-live="polite">${bar((d / u.topics.length) * 100)}<b>${d === u.topics.length ? 'You’ve finished this unit' : `${d} of ${u.topics.length} topics done`}</b></div>
    ${data ? `<ol class="checks">${u.topics.map((t) => `<li class="${isDone(k, t.id) ? 'on' : ''}"><input type="checkbox" id="tick-${t.id}" data-topic="${t.id}" aria-label="I know ${esc(t.title)}" ${isDone(k, t.id) ? 'checked' : ''}><a href="#learn/${k}/${t.id}"><b>${t.id} ${esc(t.title)}</b><span>${inline(data[t.id]?.goal ?? '')}</span></a></li>`).join('')}</ol>
    ${terms ? `<section class="next"><p><b>${terms} key words in this unit</b><br>Turn them into flashcards.</p><button class="btn line" data-a="unit-cards" data-u="${n}">Add to my cards</button></section>` : ''}
    <section class="next"><p><b>${plural(unitPast(k, n), 'College Board question')} on this unit</b><br>Real exam questions, with official answers.</p><button class="btn line" data-a="past-unit" data-u="${n}">See the questions</button></section>` : loading('lessons', k, n)}
    ${later ? `<div><a class="btn line" href="#learn/${k}/${later.n}">Next: Unit ${later.n}, ${esc(later.title)}${icon('ar', 20)}</a></div>` : ''}`;
  }
  const all = allTopics(), i = all.findIndex((t) => t.id === at), t = all[i], body = data?.[at], prev = all[i - 1], next = all[i + 1], page = body && notePage(k, body, load('examples', k, n)?.[at]);
  return `<div class="lesson ${page ? `${page.off} ${page.cover}` : ''}"><article><a class="crumb" href="#learn/${k}/${n}">${icon('back', 18)}Unit ${n}: ${esc(u.title)}</a><h1 tabindex="-1">${at} ${esc(t.title)}</h1>
  ${data ? page ? `${page.goal}${page.tools}<div class="read">${page.read}</div>${page.words ? `<section class="words"><h2>Key words</h2><dl>${page.words}</dl></section>` : ''}${page.examples}` : '<p>This lesson is still being written.</p>' : loading('lessons', k, n)}
  <div class="end">${tick(at, 'I know this topic')}<a class="btn line" href="#practice/${k}/${n}">Practice Unit ${n}</a></div>
  <nav class="pn" aria-label="Topics">${prev ? `<a href="#learn/${k}/${prev.id}"><span>Previous</span><b>${prev.id} ${esc(prev.title)}</b></a>` : '<i></i>'}${next ? `<a class="nx" href="#learn/${k}/${next.id}"><span>Next</span><b>${next.id} ${esc(next.title)}</b></a>` : ''}</nav></article>
  <aside class="toc" aria-label="Topics in this unit"><b>Unit ${n}</b>${u.topics.map((x) => `<a href="#learn/${k}/${x.id}" class="${isDone(k, x.id) ? 'on' : ''}" ${x.id === at ? 'aria-current="page"' : ''}>${x.id} ${esc(x.title)}</a>`).join('')}</aside></div>`;
}

/* ---------- Practice ---------- */
const L = 'ABCDEFGHIJ'; // psychology free response has 6 parts
const topicLink = (id) => { const t = allTopics().find((x) => x.id === id); return t ? `<a href="#learn/${S.subject}/${id}">${id} ${esc(t.title)}</a>` : ''; };
const KINDS = [['mcq', 'Multiple choice'], ['frq', 'Free response'], ['official', 'College Board questions']];
const kinds = (k, n, now) => `<div class="seg2" role="group" aria-label="Type of question">${KINDS.map(([a, t]) => `<a href="#practice/${k}/${a === 'official' ? a : `${n}/${a}`}" ${a === now ? 'aria-current="true"' : ''}>${t}</a>`).join('')}</div>`;
function practice() {
  if (ui.at[1] === 'official') return official();
  const k = S.subject, n = ui.at[1] === undefined ? ui.unit ?? sub().units[0].n : Number(ui.at[1]), kind = ui.at[2] === 'frq' ? 'frq' : 'mcq', data = load('practice', k, n);
  ui.unit = n;
  const head = `<div class="top"><div><h1 tabindex="-1">Practice questions</h1><span class="sub">${esc(sub().name)}</span></div></div>
  <div class="pick"><div class="form">${unitSelect('practice-unit', n, '')}</div>${kinds(k, n, kind)}</div>`;
  if (!data) return head + loading('practice', k, n);
  const note = `<p class="fine">These are original questions written for APST in the style of the exam. </p><section class="next"><p><b>Ready for real exam questions?</b><br>${plural(unitPast(k, n), 'College Board question')} on this unit, with official answers.</p><button class="btn line" data-a="past-unit" data-u="${n}">See the questions</button></section>`;
  if (kind === 'mcq') return `${head}<p>Choose an answer, then press Show answer when you’re ready to check. Tap the ✕ to cross out a choice you know is wrong.</p><ol class="qs">${data.mcq.map((q, i) => {
    const id = `${k}-${n}-m${i}`, pick = ui.picks[id], open = ui.shown[id];
    return `<li class="q" id="${id}"><p class="sub">Question ${i + 1}</p><h2>${inline(q.question)}</h2>${q.pic}<div class="opts" role="group" aria-label="Choices">${q.options.map((o, j) => { const good = open && j === q.answer, bad = open && j === pick && j !== q.answer; const gone = ui.out[id]?.includes(j); return `<div class="optrow ${gone ? 'gone' : ''}"><button class="opt ${good ? 'good' : bad ? 'bad' : ''}" data-a="choose" data-id="${id}" data-i="${j}" aria-pressed="${pick === j}" ${open ? 'disabled' : ''}><strong>${L[j]}</strong><span>${inline(o)}</span>${good ? `${icon('ok', 24, '#17683f')}<span class="vh">Right answer</span>` : bad ? `${icon('no', 24, '#a3243b')}<span class="vh">Your choice</span>` : ''}</button>${open ? '' : `<button class="x" data-a="cross" data-id="${id}" data-i="${j}" aria-pressed="${Boolean(gone)}" aria-label="Cross out ${L[j]}">${icon('no', 20)}</button>`}</div>`; }).join('')}</div>
    <div class="acts"><button class="btn ${open ? 'line' : ''}" data-a="reveal" data-id="${id}" aria-expanded="${Boolean(open)}">${open ? 'Hide answer' : 'Show answer'}</button></div>
    ${open ? `<div class="why" role="status"><p><b>${pick === undefined ? `The answer is ${L[q.answer]}.` : pick === q.answer ? `Correct. The answer is ${L[q.answer]}.` : `Not quite. The answer is ${L[q.answer]}.`}</b> ${inline(q.why)}</p><p>Study it: ${topicLink(q.topic)}</p></div>` : ''}</li>`;
  }).join('')}</ol>${note}`;
  return head + written(k, n, data.frq);
}
// Free response for one unit: real past exam questions first, then ones written for APST in the same style. One opens at a time.
function written(k, n, frq) {
  const real = pastOf(k).filter((q) => q.kind === 'frq' && q.units.includes(n)).map((q) => ({ id: q.id, real: true, title: esc(q.about), points: q.points, tag: q.label, body: () => pastBody(q) }));
  const ours = frq.map((q, i) => { const id = `${k}-${n}-f${i}`, points = q.parts.reduce((a, p) => a + p.points, 0); return { id, title: inline(q.title), points, tag: 'Exam style', body: () => askBody(q, id, points) }; });
  const all = [...real, ...ours], done = all.filter((q) => S.tried[q.id]).length, show = all.filter((q) => ({ all: true, real: q.real, ours: !q.real, todo: !S.tried[q.id] })[ui.ask]);
  const row = (q) => { const got = S.tried[q.id], open = ui.opened[q.id]; return `<li class="ask-row ${open ? 'open' : ''} ${got ? 'on' : ''}" id="${q.id}"><h3><button data-a="ask-open" data-id="${q.id}" aria-expanded="${Boolean(open)}"><b>${all.indexOf(q) + 1}</b><span>${q.title}<small>${esc(q.tag)}, ${plural(q.points, 'point')}</small></span>${got ? `<em class="${needsRetry(q, S.tried) ? 'again' : 'good'}">${got.s == null ? 'Done' : `${got.s} of ${q.points}`}</em>` : ''}${icon(open ? 'less' : 'down', 20)}</button></h3>${open ? `<div class="ask-body">${q.body()}</div>` : ''}</li>`; };
  const group = (title, text, list) => (list.length ? `<section class="year"><h2>${title}</h2><p class="fine">${text}</p><ul class="asks">${list.map(row).join('')}</ul></section>` : '');
  return `<div class="tally" aria-live="polite">${bar((done / all.length) * 100)}<b>${done} of ${all.length} done</b></div>
  <div class="chips" role="group" aria-label="Show">${[['all', `All ${all.length}`], ['real', `Past exams (${real.length})`], ['ours', `Exam style (${ours.length})`], ['todo', 'Not done']].map(([v, t]) => `<button data-a="ask" data-id="ask-${v}" data-v="${v}" aria-pressed="${ui.ask === v}">${t}</button>`).join('')}</div>
  ${group('From past exams', 'Real College Board questions that use this unit. They open on its website, with the official scoring guide.', show.filter((q) => q.real))}
  ${group('In the style of the exam', 'Written for APST to match the way the College Board asks and gives points.', show.filter((q) => !q.real))}
  ${show.length ? '' : '<section class="box"><p>You’ve done every question in this unit.</p></section>'}`;
}
// The student's own score for any free-response question.
const mine = (id, points, extra = '') => { const got = S.tried[id]; return `<label class="mine" for="s-${id}">My score<select id="s-${id}" data-past="${id}" data-pts="${points}"><option value="">Not done yet</option>${Array.from({ length: points + 1 }, (_, i) => points - i).map((v) => `<option value="${v}" ${got?.s === v ? 'selected' : ''}>${v} of ${points}</option>`).join('')}<option value="x" ${got && got.s == null ? 'selected' : ''}>Done, no score</option></select>${extra}</label>`; };
const pastBody = (q) => `<p class="fine">About ${q.min} minutes. Know first: ${q.topics.map(topicLink).join(', ')}</p>${q.note ? `<p class="fine">${esc(q.note)}</p>` : ''}<div class="acts">${out(q.open, `Open question <span>page ${q.page}</span>`, 'btn')}${out(q.key, `Scoring guide <span>page ${q.keyPage}</span>`)}${q.sample ? out(q.sample, 'Student answers') : ''}</div>${mine(q.id, q.points)}`;
function askBody(q, id, points) {
  const open = ui.shown[id];
  return `${q.stem.map((x) => `<p>${inline(x)}</p>`).join('')}${q.pic}${q.parts.map((p, j) => `<div class="part"><label for="${id}-${j}">(${L[j].toLowerCase()}) ${inline(p.task)} <span class="sub">${plural(p.points, 'point')}</span></label><textarea id="${id}-${j}" data-draft rows="3" maxlength="3000" placeholder="Write here or on paper">${esc(ui.drafts[`${id}-${j}`])}</textarea>${open ? `<div class="why"><p><b>What earns ${p.points === 1 ? 'the point' : 'the points'}</b></p><ul>${p.earns.map((x) => `<li>${inline(x)}</li>`).join('')}</ul>${p.model.map((x) => `<p><b>Full answer:</b> ${inline(x)}</p>`).join('')}</div>` : ''}</div>`).join('')}
  <div class="acts"><button class="btn ${open ? 'line' : ''}" data-a="reveal" data-id="${id}" aria-expanded="${Boolean(open)}">${open ? 'Hide answer' : 'Show answer'}</button></div>${open ? mine(id, points) : ''}<p class="fine">Study it: ${q.topics.map(topicLink).join(', ')}</p>`;
}

/* ---------- Real College Board questions: opened on their site, chosen and tracked here ---------- */
const out = (href, text, cls = 'btn line') => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${text}</a>`;
const pickBtns = (key, label, list) => `<div class="filter"><b id="f-${key}">${label}</b><div class="chips" role="group" aria-labelledby="f-${key}">${list.map(([v, text]) => `<button data-a="past" data-id="${key}-${v}" data-k="${key}" data-v="${v}" aria-pressed="${String(ui.past[key]) === String(v)}">${text}</button>`).join('')}</div></div>`;
function pastCard(q) {
  const got = S.tried[q.id], mc = q.kind === 'mcq', again = got && needsRetry(q, S.tried), open = ui.shown[q.id], scores = mc ? [[1, 'I got it right'], [0, 'I got it wrong']] : Array.from({ length: q.points + 1 }, (_, i) => [q.points - i, `${q.points - i} of ${q.points}`]);
  return `<li class="past ${got ? 'on' : ''} ${ui.picked === q.id ? 'picked' : ''}" id="${q.id}" tabindex="-1"><div class="what"><p class="sub">${esc(q.label)}${mc ? '' : `, ${esc(q.type)}`}</p><h3>${mc ? topicLink(q.topics[0]) : esc(q.about)}</h3>
  ${mc ? '' : `<p class="sub">${plural(q.points, 'point')}, about ${q.min} minutes</p><p class="fine">Know first: ${q.topics.map(topicLink).join(', ')}</p>`}${q.note ? `<p class="fine">${esc(q.note)}</p>` : ''}</div>
  <div class="acts">${out(q.open, `Open question <span>page ${q.page}</span>`, 'btn')}${mc ? `<button class="btn line" data-a="reveal" data-id="${q.id}" aria-expanded="${Boolean(open)}">${open ? 'Hide answer' : 'Show answer'}</button>` : out(q.key, `Scoring guide <span>page ${q.keyPage}</span>`)}${q.sample ? out(q.sample, 'Student answers') : ''}</div>
  ${mc && open ? `<p class="key" role="status"><b>The answer is ${q.answer}.</b> ${out(q.key, `See the official answer key, page ${q.keyPage}`, '')}</p>` : ''}
  <label class="mine" for="s-${q.id}">${mc ? 'My answer' : 'My score'}<select id="s-${q.id}" data-past="${q.id}" data-pts="${mc ? 1 : q.points}"><option value="">Not done yet</option>${scores.map(([v, text]) => `<option value="${v}" ${got?.s === v ? 'selected' : ''}>${text}</option>`).join('')}${mc ? '' : `<option value="x" ${got && got.s == null ? 'selected' : ''}>Done, no score</option>`}</select>${got ? `<span class="${again ? 'again' : 'good'}">${again ? 'Try this one again' : `${icon('ok', 20, '#17683f')}Done`}</span>` : ''}</label></li>`;
}
const unitPast = (k, n) => pastOf(k).filter((q) => q.units.includes(n)).length;
function official() {
  const k = S.subject, all = pastOf(k), f = ui.past, list = filterPast(all, f, S.tried), t = tally(all, S.tried), years = [...new Set(all.map((q) => q.year))];
  const groups = groupsOf(list), some = f.year || f.unit !== '' || f.type || f.show !== 'all';
  return `<div class="top"><div><h1 tabindex="-1">Practice questions</h1><span class="sub">${esc(sub().name)}</span></div></div>
  <div class="pick">${kinds(k, ui.unit ?? sub().units[0].n, 'official')}</div>
  <section class="goalbox"><div class="tally" aria-live="polite">${bar((t.done / t.all) * 100)}<b>${t.done === t.all ? 'You’ve done every question here' : `${t.done} of ${t.all} done`}</b></div>
  <ol class="how"><li><b>Open the question</b> and answer it on paper.</li><li><b>Open the scoring guide</b> and grade yourself.</li><li><b>Save your score</b> here.</li></ol></section>
  <section class="sift" aria-label="Choose questions">${pickBtns('year', 'Year', [[0, 'All'], ...years.map((y) => [y, y === SAMPLE ? 'Sample exam' : y])])}${pickBtns('show', 'Show', [['all', 'All'], ['todo', 'Not done'], ['done', 'Done'], ['again', 'Try again']])}
  <div class="pick"><div class="form">${unitSelect('past-unit', f.unit)}</div><div class="form"><label for="past-type">Type of question<select id="past-type"><option value="">All types</option>${typesOf(all).map((x) => `<option ${x === f.type ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></label></div></div>
  <div class="acts"><button class="btn" data-a="past-pick" ${list.length ? '' : 'disabled'}>Pick one for me</button>${some ? '<button class="btn line" data-a="past-clear">Clear choices</button>' : ''}<span class="sub" role="status">${plural(list.length, 'question')}</span></div></section>
  ${groups.map(([g, qs]) => `<section class="year"><h2>${esc(g)}</h2><ul class="pasts">${qs.map(pastCard).join('')}</ul></section>`).join('') || `<section class="box"><p>${f.show === 'again' ? `Nothing to try again. Questions you score under ${RETRY * 100}% show up here.` : 'No questions match. Change your choices above.'}</p></section>`}
  <section class="prose"><h2>About these questions</h2><p>These are the College Board’s own questions, so they open on its website as PDFs. This list has every free-response question it posts for free, from the last three years, plus the sample exam in the course guide. APST isn’t affiliated with the College Board.</p><p>If a PDF opens at the first page, scroll to the page number on the button. The course guide is a big file, so give it a few seconds.</p><p>The rest of the College Board’s multiple-choice questions are only in ${out('https://apclassroom.collegeboard.org/', 'AP Classroom', '')}. Log in with your College Board account, and ask your teacher to unlock the topic questions and progress checks.</p><p>${out(sub().exam.past, 'See the College Board’s page for this course', '')}</p></section>`;
}

/* ---------- Exam facts ---------- */
const pc = (v) => `${v.toFixed(1)}%`;
const examRows = () => Object.entries(SUBJECTS).map(([k, s]) => `<tr><th scope="row"><div>${swatch(k)}<a href="#exams/${k}">${esc(s.name)}</a></div></th><td data-l="Units">${counted(s).length}</td><td data-l="2027 exam">${date(s.exam.date, { weekday: 'short', month: 'long', day: 'numeric' })}, ${s.exam.time}</td><td data-l="Questions">${s.exam.mcq + s.exam.frq}</td><td data-l="Got a 3 or higher">${pc(s.scores[5])}</td></tr>`).join('');
const examTable = () => `<table class="courses"><thead><tr><th scope="col">Course</th><th scope="col">Units</th><th scope="col">2027 exam</th><th scope="col">Questions</th><th scope="col">Got a 3 or higher in 2026</th></tr></thead><tbody>${examRows()}</tbody></table>`;
const examHead = (k) => `<div class="top"><div><h1 tabindex="-1">Exam facts</h1><span class="sub">Dates, times, questions and scores from the College Board</span></div></div>
  <div class="chips" role="group" aria-label="Choose a course">${Object.entries(SUBJECTS).map(([x, c]) => `<a href="#exams/${x}" style="--p:${c.pastel}" ${x === k ? 'aria-current="true"' : ''}>${esc(c.short)}</a>`).join('')}</div>`;
const allExams = () => `${examHead('')}<section><h2>All eight exams</h2>${examTable()}</section><p class="fine">Choose a course above for its format, scores and units.</p>`;
function exams() {
  const k = Object.hasOwn(SUBJECTS, ui.at[0] ?? '') ? ui.at[0] : chosen() ? S.subject : ''; if (!k) return allExams();
  const s = SUBJECTS[k], e = s.exam, [a5, a4, a3, a2, a1, pass] = s.scores, link = (u) => (!locked() ? `<a href="#learn/${k}/${u.n}">${esc(u.title)}</a>` : esc(u.title));
  const rows = [['Date', date(e.date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })], ['Start time', `${e.time === '8 a.m.' ? 'Morning session, 8 a.m.' : 'Afternoon session, 12 p.m. (noon)'} local time at most schools`], ['Length', e.length], ['Total questions', `${e.mcq + e.frq}`], ['Multiple choice', `${e.mcq} questions, ${e.mcqTime}, ${e.mcqShare}% of the score`], ['Free response', `${e.frq} questions, ${e.frqTime}, ${e.frqShare}% of the score`], ['How you take it', e.how], ['Calculator', e.calculator ? 'Allowed' : 'Not needed, and not listed as allowed'], ['Reference sheet', e.sheet ? 'Given to you during the exam' : 'None']];
  const score = [[5, a5], [4, a4], [3, a3], [2, a2], [1, a1]];
  return `${examHead(k)}
  <section class="exam" style="--p:${s.pastel};--c:${s.color}"><h2>${esc(s.name)}</h2><div class="examgrid"><dl class="facts">${rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
  <div><h3>Scores students got in 2026</h3><div class="scores">${score.map(([n, v], i) => `<button data-a="only" data-n="${n}" aria-pressed="false" aria-label="Score ${n}, ${pc(v)} of students"><b>${n}</b><i style="width:${(v / 36) * 100}%;--h:${TINTS[i]}"></i><span>${pc(v)}</span></button>`).join('')}</div>${hundred(s.scores)}<p class="fine">Each dot is about 1 of every 100 students. Choose a score to find its dots.</p><p class="pass"><b>${pc(pass)}</b> got a 3 or higher. <b>${pc(a5 + a4)}</b> got a 4 or 5. <b>${pc(a5)}</b> got a 5.</p></div></div>
  <h3>Units and how much each one counts</h3><table class="data units"><thead><tr><th scope="col">Unit</th><th scope="col">Name</th><th scope="col">Topics</th><th scope="col">Share of multiple choice</th></tr></thead><tbody>${counted(s).map((u) => `<tr><th scope="row">${u.n}</th><td data-l="Name">${link(u)}</td><td data-l="Topics">${u.topics.length}</td><td data-l="Share">${u.weight}</td></tr>`).join('')}</tbody></table>${s.units.some((u) => u.extra) ? '<p class="fine">Research methods are tested inside every unit: about 25% of multiple choice, and both free-response questions.</p>' : ''}</section>
  <section><h2>All eight exams</h2>${examTable()}</section>
  <section class="prose"><h2>Where this comes from</h2><p>Everything here was checked on ${CHECKED} against the College Board’s own pages: <a href="${SOURCES.dates}" target="_blank" rel="noopener">exam dates</a>, <a href="${SOURCES.scores}" target="_blank" rel="noopener">score distributions</a> and the <a href="${e.page}" target="_blank" rel="noopener">${esc(s.name)} exam page</a>. Start times can be different in some places. Your AP coordinator tells you exactly when and where to go.</p><p>A 3 is usually called passing, but each college decides which scores earn credit.</p></section>`;
}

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
    if (!r.queue.length) return `<section class="box done"><div class="logo-play">${mark(96)}</div><h1 tabindex="-1">Review complete</h1><p class="big-p">You reviewed ${plural(r.done, 'card')}. Your streak is ${plural(streak(), 'day')}.</p><div class="acts"><button class="btn" data-a="end-review">Back to cards</button><a class="btn white" href="#practice">Practice questions</a></div></section>`;
    const c = S.cards.find((x) => x.id === r.queue[0]), g = gaps(c), when = (n) => (n ? plural(n, 'day') : 'this session');
    return `<div class="top"><div><h1 tabindex="-1">Review</h1><span class="sub">${plural(r.queue.length, 'card')} left</span></div><button class="btn line" data-a="end-review">End session</button></div>${bar((r.done / (r.done + r.queue.length)) * 100)}
    <section class="deck" data-left="${Math.min(3, r.queue.length)}"><div class="sheet"><div class="face ${r.turn ? 'turned' : ''}" ${r.flip ? '' : 'data-a="flip"'}>${r.flip ? `<small>${esc(c.term)}</small><p class="def">${marked(c)}</p><div class="acts"><button class="link" data-a="mark">Highlight selected text</button>${c.marks.length ? '<button class="link" data-a="unmark">Clear highlights</button>' : ''}</div><div class="note"><label for="note">Your note</label><textarea id="note" rows="1" maxlength="500" placeholder="Add a memory trick or example">${esc(c.note)}</textarea></div>` : `<small>${esc(unitName(c.unit) || sub().name)}</small><p class="term">${esc(c.term)}</p>`}</div></div></section>
    ${r.flip ? `<div class="rate" role="group" aria-label="How well did you know it?">${['Again', 'Hard', 'Good', 'Easy'].map((t, i) => `<button data-a="rate" data-r="${i}"><b>${t}</b><span>${when(g[i])}</span></button>`).join('')}</div>` : '<button class="btn lg" data-a="flip">Show answer</button>'}`;
  }
  const mine = S.cards.filter((c) => c.subject === S.subject), due = dueCards().length;
  return `<div class="top"><div><h1 tabindex="-1">Flashcards</h1><span class="sub">${esc(sub().name)}, ${plural(mine.length, 'card')}</span></div></div>
  <div class="two"><section class="box sun"><h2>${due ? `${plural(due, 'card')} ready` : 'Nothing due right now'}</h2><p>${due ? 'Rate each one honestly. Cards you know come back later, and cards you miss come back sooner.' : 'Your cards come back when it’s time to see them again. You can still practice early.'}</p><button class="btn" data-a="${due ? 'review' : 'review-all'}" ${mine.length ? '' : 'disabled'}>${due ? 'Review now' : 'Practice anyway'}</button></section>
  <section class="box soft"><h2>Add cards from a unit</h2><p>Every key word from that unit’s lessons, with its definition.</p><div class="form">${unitSelect('card-unit', null, '')}</div><button class="btn" data-a="unit-cards">Add these cards</button></section></div>
  <details class="box"><summary><b>Write your own card</b></summary><form class="form" data-f="own-card" style="margin-top:16px"><label for="own-t">Term<input type="text" id="own-t" maxlength="120" required value="${esc(ui.drafts['own-t'])}"></label><label for="own-d">Definition<textarea id="own-d" maxlength="600" required>${esc(ui.drafts['own-d'])}</textarea></label>${unitSelect('own-u')}<div><button class="btn">Add card</button></div></form></details>
  <section><div class="top"><h2>All cards</h2><div style="flex:0 1 300px"><label class="vh" for="search">Search cards</label><input type="search" id="search" placeholder="Search cards" value="${esc(ui.search)}"></div></div><ul class="rows" id="rows">${cardRows()}</ul></section>`;
}
const cardRows = () => {
  const q = ui.search.toLowerCase(), list = S.cards.filter((c) => c.subject === S.subject && (!q || (c.term + c.definition).toLowerCase().includes(q)));
  return list.map((c) => `<li><b>${esc(c.term)}</b><span>${esc(c.definition)}</span><span>${c.due > Date.now() ? `In ${plural(Math.max(1, Math.ceil((c.due - Date.now()) / 864e5)), 'day')}` : 'Ready'}</span><button class="x" data-a="del-card" data-id="${c.id}" aria-label="Delete ${esc(c.term)}">${icon('trash', 19)}</button></li>`).join('') || `<li>${q ? 'No cards match that search.' : 'No cards yet. Choose a unit above to add its key words.'}</li>`;
};

/* ---------- About and privacy ---------- */
const about = () => aboutHTML(chosen());
const privacy = () => `<article class="prose"><h1 tabindex="-1">Privacy and data</h1><p>APST has no ads and no tracking. It’s for students aged 13 and up.</p>${account.on ? '<h2>Your account</h2><p>We keep your email address and, if you use Google or Apple to log in, the name and picture they share. If you choose a password, it’s stored in a scrambled form that we can’t read. Accounts run on Supabase, a database service.</p><h2>Your study data</h2><p>The topics you check off, your scores, mock exams, cards, notes and streak are saved to your account and in this browser. No other student can see them. The people who run APST can reach the database when they need to fix a problem.</p>' : '<h2>What stays on this device</h2><p>The topics you check off, your scores, mock exams, cards, notes and streak are saved in this browser. They don’t sync, and clearing your browser data removes them.</p>'}<p>What you type under a practice question stays on the page. It isn’t saved or sent anywhere.</p><h2>Delete your data</h2><p>This removes your study data${account.on ? ' from your account and this browser' : ' from this browser'}. It can’t be undone.${account.user ? ' To remove the account too, go to <a href="#account">your account</a>.' : ''}</p>${locked() ? '<p><a href="#login">Log in</a> to delete your data.</p>' : `<div><button class="btn line danger" data-a="wipe">${ui.wipe ? 'Tap again to delete everything' : 'Delete my study data'}</button></div>`}</article>`;

/* ---------- Accounts ---------- */
const field = (id, label, type, auto, extra = '') => `<label for="${id}">${label}<span class="with">${icon(type === 'email' ? 'mail' : 'lock', 18)}<input type="${type}" id="${id}" autocomplete="${auto}" required maxlength="200" ${extra} value="${type === 'email' ? esc(ui.drafts.email) : ''}"></span></label>`;
const pass = (label, auto, forgot) => `<div>${forgot ? `<div class="pwrow"><label for="pw">${label}</label><a href="#forgot">Forgot password?</a></div>` : ''}${field('pw', forgot ? '' : label, 'password', auto, 'minlength="8"')}<label class="tick"><input type="checkbox" data-show> Show password</label></div>`;
const formNote = () => `${account.notice || ui.form.error ? `<p class="err" role="alert">${esc(ui.form.error || account.notice)}</p>` : ''}`;
const ICONS = { google: '<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z"/><path fill="#4285F4" d="M46.980 24.550c0-1.570-.15-3.090-.38-4.550H24v9.020h12.940c-.58 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z"/><path fill="#FBBC05" d="M10.530 28.590c-.48-1.450-.76-2.990-.76-4.590s.27-3.140.76-4.590l-7.980-6.190C.92 16.460 0 20.120 0 24c0 3.880.92 7.540 2.560 10.780l7.970-6.190z"/><path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z"/></svg>', apple: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.152 6.896c-.948 0-2.415-1.078-3.960-1.040-2.040.027-3.910 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.090 1.013 1.454 2.208 3.090 3.792 3.039 1.520-.065 2.090-.987 3.935-.987 1.831 0 2.350.987 3.960.948 1.637-.026 2.676-1.480 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.220-4.857-.026-3.040 2.480-4.494 2.597-4.559-1.429-2.090-3.623-2.324-4.390-2.376-2-.156-3.675 1.090-4.610 1.090zM15.530 3.830c.843-1.012 1.400-2.427 1.245-3.830-1.207.052-2.662.805-3.532 1.818-.780.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>' };
const providers = () => account.providers.length ? `<div class="form fast">${account.providers.map((p) => `<button class="btn line lg" data-a="provider" data-p="${p}" ${ui.form.busy ? 'disabled' : ''}>${ICONS[p]}Continue with ${p === 'google' ? 'Google' : 'Apple'}</button>`).join('')}</div><p class="or"><span>or use your email</span></p>` : '';
const go1 = (t) => `<button class="btn" ${ui.form.busy ? 'disabled' : ''}>${ui.form.busy ? 'One moment…' : t}</button>`;
const AUTH = {
  login: () => `<h1 tabindex="-1">Log in</h1><p class="sub">Welcome back to APST</p><div class="card">${formNote()}${providers()}<form class="form" data-f="login">${field('email', 'Email', 'email', 'username', 'placeholder="you@gmail.com"')}${pass('Password', 'current-password', true)}${go1('Log in')}</form></div><p>Don’t have an account? <a href="#signup"><b>Sign up</b></a></p>`,
  signup: () => ui.form.check ? `<h1 tabindex="-1">Check your email</h1><div class="card"><p>We sent a link to <b>${esc(ui.drafts.email)}</b>. Open it in this browser to finish creating your account.</p><p class="sub">Nothing there after a few minutes? Check your spam folder.</p></div><p>Already have an account? <a href="#login"><b>Log in</b></a></p>` : `<h1 tabindex="-1">Create your account</h1><p class="sub">Your progress and cards, saved on every device</p><div class="card">${formNote()}${providers()}<form class="form" data-f="signup">${field('email', 'Google or Apple email', 'email', 'username', 'placeholder="you@gmail.com"')}${pass('Password (8 characters or more)', 'new-password')}${go1('Create account')}</form></div><p>Already have an account? <a href="#login"><b>Log in</b></a></p><p class="fine">By creating an account you confirm that you’re 13 or older and agree to our <a href="#privacy">privacy page</a>.</p>`,
  forgot: () => ui.form.check ? '<h1 tabindex="-1">Check your email</h1><div class="card"><p>If that address has an account, we sent a link to choose a new password. Open it in this browser.</p></div><p><a href="#login">Back to log in</a></p>' : `<h1 tabindex="-1">Reset your password</h1><p class="sub">We’ll email you a link to choose a new one</p><div class="card">${formNote()}<form class="form" data-f="forgot">${field('email', 'Email', 'email', 'username')}${go1('Send the link')}</form></div><p><a href="#login">Back to log in</a></p>`,
  newpassword: () => `<h1 tabindex="-1">Choose a new password</h1><div class="card">${formNote()}<form class="form" data-f="newpassword">${pass('New password (8 characters or more)', 'new-password')}${go1('Save password')}</form></div>`,
};
const profile = () => account.user ? `<article class="prose"><h1 tabindex="-1">Your account</h1><p>You’re logged in as <b>${esc(account.user.email)}</b>. Your progress is saved to this account, so you can pick up on another device.</p><div><button class="btn" data-a="logout">Log out</button></div><h2>Password</h2>${formNote()}<form class="form narrow" data-f="newpassword">${pass('New password (8 characters or more)', 'new-password')}<div>${go1('Save password')}</div></form><h2>Delete account</h2><p>This removes your account and everything saved in it. It can’t be undone.</p><div><button class="btn line danger" data-a="delete-account">${ui.wipe ? 'Tap again to delete my account' : 'Delete my account'}</button></div></article>` : '<article class="prose"><h1 tabindex="-1">Your account</h1><p>Accounts aren’t switched on for this copy of the site. Your progress is saved in this browser.</p></article>';

/* ---------- Drawing and moving around ---------- */
const VIEWS = { home, learn, practice, mock: () => mocks.view(), plan: planPage, cards, exams, about, privacy, account: profile };
const OPEN = ['about', 'privacy', 'exams'];
const MOVED = { guides: 'home', tutor: 'home', quiz: 'practice', frq: 'practice' }; // links from the old site
const locked = () => account.on && !account.user;
const needs = (v) => Boolean(VIEWS[v]) && !OPEN.includes(v) && v !== 'account'; // pages about one course
let leaveAbout = null;
// Progress bars and rings, so a redraw can move them from the old amount to the new one.
const GROWS = '#view .tally .bar i, #view .goalbox .bar i, #view .dial .fill', sizes = () => $$(GROWS).map((x) => x.style.width || x.getAttribute('stroke-dasharray'));
function grow(old) { const now = $$(GROWS); if (old.length !== now.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return; now.forEach((x, i) => { const key = x.style.width ? 'width' : 'strokeDasharray', to = x.style.width || x.getAttribute('stroke-dasharray'); if (old[i] !== to) x.animate([{ [key]: old[i] }, { [key]: to }], { duration: 600, easing: 'cubic-bezier(.3,.8,.3,1)' }); }); }
function draw() {
  if (AUTH[ui.view]) {
    const keep = document.activeElement?.id;
    $('#auth-form').innerHTML = AUTH[ui.view]();
    if (keep && $('#auth-form').contains(document.getElementById(keep))) document.getElementById(keep).focus();
    return;
  }
  if (!VIEWS[ui.view]) return;
  const k = chosen() ? S.subject : null, now = SUBJECTS[k], gate = needs(ui.view) && !k, app = $('#app');
  app.dataset.s = k ?? ''; app.style.setProperty('--c', now?.color ?? '#17191c'); app.style.setProperty('--s', now?.soft ?? '#f3f4f3'); app.style.setProperty('--p', now?.pastel ?? '#e3e6e8');
  const active = document.activeElement, keep = active?.id, at = active?.selectionStart, again = active?.dataset?.a && active.dataset.id ? `[data-a="${active.dataset.a}"][data-id="${active.dataset.id}"]${active.dataset.i ? `[data-i="${active.dataset.i}"]` : ''}` : '';
  // The About page is its own full-width story. It stays as it is until the student leaves.
  const story = ui.view === 'about'; app.classList.toggle('bare', story); if (story && leaveAbout) return; leaveAbout?.(); leaveAbout = null;
  const old = $('#view .toy'), html = gate ? choosePage() : VIEWS[ui.view]();
  const grew = sizes(); $('#view').innerHTML = html; if (story) { leaveAbout = mountAbout($('.story')); speaker(); }
  const topic = !gate && ui.view === 'learn' && ui.at[1]?.includes('.') ? files[`lessons/${ui.at[0]}-${ui.at[1].split('.')[0]}`]?.data?.[ui.at[1]] : null;
  if (topic) mountNotes($('#view'), topic, files[`examples/${ui.at[0]}-${ui.at[1].split('.')[0]}`]?.data?.[ui.at[1]] ?? [], ui.drawn === location.hash && $('#view').dataset.ready === '1'); else leaveNotes();
  if (ui.drawn === location.hash) grow(grew); ui.drawn = location.hash; $('#view').dataset.ready = topic ? '1' : '';
  const toy = $('#view .toy'); if (toy) { if (old?.dataset.toy === toy.dataset.toy) toy.replaceWith(old); else mount(toy, sub().color); }
  if (keep && keep !== 'main') { const el = document.getElementById(keep); if (el && $('#view').contains(el)) { el.focus({ preventScroll: true }); try { el.setSelectionRange(at, at); } catch { /* not a text field */ } } } else if (again) $(`#view ${again}`)?.focus({ preventScroll: true });
  $('#nav').innerHTML = NAV.map(([v, t, i]) => `<a href="#${v}" ${v === ui.view || (v === 'home' && ['learn', 'plan'].includes(ui.view)) ? 'aria-current="page"' : ''}>${icon(i, 23)}${t}</a>`).join('');
  $('.subj').className = `subj ${k ? '' : 'none'}`; $('.subj').innerHTML = `${k ? emblem(k, 30) : '<i class="blank"></i>'}<div><b>${k ? now.name : 'Choose a course'}</b>${k ? '<span>Switch course</span>' : ''}</div>${icon('down', 18)}`;
  $('.acct').innerHTML = account.on ? (account.user ? `<a href="#account">${esc(account.user.email)}</a>` : '<a href="#login">Log in</a>') : '';
  const n = streak(); $('.stk').innerHTML = `<div><b>${n ? `${n} day streak` : 'No streak yet'}</b><span>${n ? (S.days.includes(dayKey()) ? 'Done for today' : 'Finish one topic to keep it') : 'Finish a topic to start one'}</span></div>`;
}
function go(v) { if (location.hash === `#${v}`) route(); else location.hash = v; }
function route() {
  if ($('#picker').open) $('#picker').close(); // the back button leaves the course list too
  const hash = location.hash.slice(1), [v, ...at] = hash.split('/');
  if (Object.hasOwn(MOVED, v)) return swap(MOVED[v]);
  if (Object.hasOwn(VIEWS, v) || Object.hasOwn(AUTH, v)) {
    if (!OPEN.includes(v) && !ready) { show('app'); $('#view').innerHTML = broken ? `<div class="err" role="alert"><span>${esc(broken)}</span><button class="btn" data-a="reload">Reload</button></div>` : '<div class="wait" role="status"><i class="spin"></i><div>Loading…</div></div>'; return; }
    if (AUTH[v] && (!account.on || (account.user && v !== 'newpassword'))) return swap('home');
    if (v === 'newpassword' && !account.user) return swap('login');
    if (VIEWS[v] && !OPEN.includes(v) && locked()) { ui.next = hash; return swap('login'); }
    if (v === 'learn' || v === 'practice') { // a link can open any course, unit or topic
      const k = at[0], s = Object.hasOwn(SUBJECTS, k ?? '') ? SUBJECTS[k] : null;
      if (k && !s) return swap('home');
      if (s && k !== S.subject) { ui.review = null; clearPast(); }
      if (s && (k !== S.subject || !chosen())) enter(k);
      if (s && at[1] && !(v === 'practice' && at[1] === 'official') && !(v === 'learn' && at[1].includes('.') ? allTopics(s).some((t) => t.id === at[1]) : unitOf(at[1], s))) return swap(v === 'learn' ? 'home' : 'practice');
      if (v === 'learn' && !s) return swap('home');
    }
    if (needs(v) && !chosen()) ui.pending = hash;
    const page = !needs(v) || chosen() ? v === 'practice' ? `practice/${at[1] === 'official' ? 'official' : at[2] ?? ''}` : hash : 'choose', moved = ui.page !== page; ui.page = page; ui.view = v; ui.at = at; ui.wipe = false;
    if (moved) ui.form = {};
    show(AUTH[v] ? 'auth' : 'app'); draw();
    if (moved && v !== 'about') { const el = $('#view'); clearTimeout(ui.rise); el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); ui.rise = setTimeout(() => el.classList.remove('enter'), 700); }
    if (moved && !(v === 'exams' && ui.last === 'exams')) { top0(); $(AUTH[v] ? '#auth h1' : '#view h1')?.focus({ preventScroll: true }); }
    ui.last = v;
  } else { ui.view = ui.page = ui.last = ''; show('landing'); const el = hash && hash !== 'welcome' && document.getElementById(hash); if (el) el.scrollIntoView(); else top0(); }
}
function swap(v) { history.replaceState(null, '', `#${v}`); route(); }
function show(id) { if (id !== 'app' && leaveAbout) { leaveAbout(); leaveAbout = null; $('#view').replaceChildren(); } for (const x of ['app', 'auth', 'landing']) $(`#${x}`).hidden = x !== id; $(id === 'auth' ? '#view' : '#auth-form').replaceChildren(); } // forms on both share ids
// Accounts are on and nobody is logged in: remember what they wanted, then ask them to join.
function join(want) { try { sessionStorage.setItem('apst.want', JSON.stringify(want)); } catch { /* they can ask again */ } go('signup'); }
// The list of courses. AP Physics opens a second list, because it is four different exams.
const choice = (k) => { const s = SUBJECTS[k]; return `<button data-a="subject" data-k="${k}" style="--p:${s.pastel};--c:${s.color}" ${chosen() && k === S.subject ? 'aria-current="true"' : ''}>${emblem(k, 44)}<span><b>${esc(s.name)}</b>${PHYSICS.includes(k) ? esc(s.blurb) : `Exam ${date(s.exam.date, { month: 'long', day: 'numeric' })}`}</span></button>`; };
function choices(physics) {
  $('#picker-h').textContent = physics ? 'Which AP Physics?' : 'Choose a course';
  $('#picker>p').textContent = physics ? 'Pick the course on your class schedule. Ask your teacher if you’re not sure.' : 'You can switch any time.';
  $('.picks').innerHTML = (physics ? PHYSICS : Object.keys(SUBJECTS)).map(choice).join('');
}
function pick(next = 'home', physics = false) { ui.pending = next; choices(physics); const d = $('#picker'); if (!d.open) d.showModal(); }
let toastTimer;
function toast(text, undo) {
  const t = $('#toast'); t.textContent = text; t.className = 'on';
  if (undo) { const b = document.createElement('button'); b.textContent = 'Undo'; b.onclick = () => { undo(); save(); draw(); t.className = ''; }; t.append(b); }
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.className = ''; }, undo ? 7000 : 3500);
}
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const remove = (key, id, text) => { const i = S[key].findIndex((x) => x.id === id); if (i < 0) return; const [x] = S[key].splice(i, 1); save(); draw(); toast(text, () => S[key].splice(i, 0, x)); };
const val = (id) => Number(document.getElementById(id)?.value) || 0;
const review = (list) => { ui.review = { queue: shuffle(list).map((c) => c.id), done: 0, flip: false }; go('cards'); };
const clearPast = () => { ui.past = { year: 0, unit: '', show: 'all', type: '' }; ui.picked = ''; ui.unit = null; ui.ask = 'all'; };
const fresh = () => { clearPast(); mark1(''); Object.assign(ui, { review: null, wipe: false, drafts: {}, picks: {}, out: {}, shown: {}, opened: {}, sure: '', form: {}, search: '', next: '' }); };
async function unitCards(n) {
  try { const m = await import(`../lessons/${S.subject}-${n}.js`), all = Object.values(parseLessons(m.default)).flatMap((t) => t.terms), added = addCards(S.subject, all.map((t) => ({ ...t, unit: n }))); draw(); toast(added ? `${plural(added, 'card')} added to your deck.` : 'You already have those cards.'); }
  catch (e) { console.error(e); toast('Those cards didn’t load. Try again.'); }
}

const mocks = mockExam({ ui, esc, plural, bar, out, sub, load, loading, draw, sound, topicLink, toast, date, unitName, top: top0 });
// The card that was just rated flies off: right if they knew it, left if it's coming back.
function flyAway(n) {
  const old = $('.sheet'); if (!old || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const at = old.getBoundingClientRect(), copy = old.cloneNode(true); copy.inert = true; copy.removeAttribute('id'); copy.querySelectorAll('[id]').forEach((x) => x.removeAttribute('id')); copy.className = 'sheet off'; Object.assign(copy.style, { left: `${at.left}px`, top: `${at.top}px`, width: `${at.width}px`, height: `${at.height}px` });
  return () => { document.body.append(copy); const d = n ? 1 : -1; copy.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${d * 70}%,${n ? -30 : 40}px) rotate(${d * 13}deg)`, opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.4,0,.7,.4)', fill: 'forwards' }).finished.finally(() => copy.remove()); };
}
const ACTIONS = {
  ...mocks.actions,
  start: () => go(locked() ? 'signup' : 'home'),
  reload: () => location.reload(),
  pick: () => pick('home'), physics: () => pick('home', true),
  close: () => $('#picker').close(),
  sound: () => { hush(!quiet.on); speaker(); },
  subject(b) {
    if (!ready) return toast('One moment. The page is still loading.');
    const k = b.dataset.k, to = b.dataset.to || '';
    if (locked()) { $('#picker').close(); return join({ k, to }); }
    if (k !== S.subject) { Object.assign(ui, { review: null, search: '' }); clearPast(); }
    enter(k); $('#picker').close();
    const next = to || (/^(practice|mock|cards|plan)$/.test(ui.pending) ? ui.pending : 'home'); ui.pending = '';
    go(next);
  },
  review: () => review(dueCards()), 'review-all': () => review(S.cards.filter((c) => c.subject === S.subject)),
  'end-review': () => { ui.review = null; draw(); }, flip: () => { if (ui.review && !ui.review.flip) { ui.review.flip = ui.review.turn = true; selection = ''; sound('flip'); draw(); ui.review.turn = false; } },
  rate(b) { const leave = flyAway(Number(b.dataset.r)), r = ui.review, c = S.cards.find((x) => x.id === r.queue[0]), n = Number(b.dataset.r); rate(c, n); r.queue.shift(); if (n) r.done++; else r.queue.push(c.id); r.flip = false; studied(); save(); sound(r.queue.length ? 'tap' : 'done', n + 3); draw(); leave(); if (!r.queue.length) burst($('.done .mark'), 44); },
  mark() { const c = S.cards.find((x) => x.id === ui.review.queue[0]), t = selection.trim(); if (!t || !c.definition.includes(t)) return toast('Select some words in the definition first.'); c.marks.push(t); selection = ''; save(); draw(); },
  unmark() { S.cards.find((x) => x.id === ui.review.queue[0]).marks = []; save(); draw(); },
  'del-card': (b) => remove('cards', b.dataset.id, 'Card deleted.'),
  pdf: (b) => openPaper(S.subject, Number(b.dataset.u ?? b.dataset.topicid.split('.')[0]), b.dataset.topicid),
  'unit-cards': (b) => unitCards(Number(b.dataset.u ?? val('card-unit'))),
  cross(b) { const { id } = b.dataset, i = Number(b.dataset.i), list = ui.out[id] ??= [], at = list.indexOf(i); if (at < 0) { list.push(i); if (ui.picks[id] === i) ui.picks[id] = undefined; } else list.splice(at, 1); sound('tap', 6 - list.length); draw(); },
  only(b) { const g = b.closest('.examgrid'), n = b.dataset.n, on = g.dataset.only !== n; g.dataset.only = on ? n : ''; g.querySelectorAll('[data-a=only]').forEach((x) => x.setAttribute('aria-pressed', on && x === b)); sound('tap', Number(n) * 2); },
  choose(b) { const i = Number(b.dataset.i); ui.picks[b.dataset.id] = ui.picks[b.dataset.id] === i ? undefined : i; ui.out[b.dataset.id] = ui.out[b.dataset.id]?.filter((x) => x !== i); sound('tap', i + 2); draw(); },
  reveal(b) {
    const id = b.dataset.id, open = !ui.shown[id]; ui.shown[id] = open;
    if (open) { studied(); save(); const [, i] = id.match(/\d-m(\d+)$/) ?? []; if (i === undefined) sound('flip'); else sound(ui.picks[id] === load('practice', S.subject, ui.unit).mcq[i].answer ? 'right' : 'flip'); }
    draw(); if (open) burst($(`#${id} .opt.good[aria-pressed=true]`), 16);
  },
  ask(b) { ui.ask = b.dataset.v; sound('tap'); draw(); },
  'ask-open'(b) { const id = b.dataset.id, open = !ui.opened[id]; ui.opened = open ? { [id]: true } : {}; sound('tap'); draw(); if (open) { const el = document.getElementById(id), y = el.getBoundingClientRect().top; if (y < 0 || y > innerHeight * 0.6) el.scrollIntoView({ block: 'start' }); } },
  past(b) { const { k, v } = b.dataset; ui.past[k] = k === 'year' ? Number(v) : v; ui.picked = ''; sound('tap'); draw(); },
  'past-unit'(b) { clearPast(); ui.past.unit = Number(b.dataset.u); ui.unit = ui.past.unit; location.hash = `#practice/${S.subject}/official`; },
  'past-clear': () => { const n = ui.unit; clearPast(); ui.unit = n; draw(); $('#view h1').focus({ preventScroll: true }); },
  // Chooses from what is showing, and prefers questions that still need work.
  'past-pick'() {
    const list = filterPast(pastOf(S.subject), ui.past, S.tried), left = list.filter((q) => !S.tried[q.id]), from = (left.length ? left : list).filter((q, _, a) => a.length === 1 || q.id !== ui.picked);
    ui.picked = from[Math.floor(Math.random() * from.length)].id; sound('flip'); draw();
    const el = document.getElementById(ui.picked); el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); el.focus({ preventScroll: true });
  },
  async provider(b) { ui.form = { busy: true }; draw(); const e = await withProvider(b.dataset.p); if (e) { ui.form = { error: e }; draw(); } },
  async logout() { const saved = await logOut(); fresh(); go('welcome'); toast(saved ? 'You’re logged out.' : 'You’re logged out. Your latest work hadn’t reached your account, so it’s kept in this browser until you log in again.'); },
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
  mock: () => mocks.form(),
  login() { submit((pw) => logIn(ui.drafts.email.trim(), pw)); },
  signup() { submit((pw) => signUp(ui.drafts.email.trim(), pw)); },
  forgot() { submit(async () => (await sendReset(ui.drafts.email.trim())) ?? { check: true }); },
  newpassword() { submit((pw) => setPassword(pw), () => { toast('Your password is saved.'); if (ui.view === 'newpassword') go('home'); }); },
  'own-card'() { const n = addCards(S.subject, [{ term: $('#own-t').value.trim(), definition: $('#own-d').value.trim(), unit: $('#own-u').value === '' ? null : val('own-u') }]); if (n) { ui.drafts['own-t'] = ui.drafts['own-d'] = ''; draw(); } toast(n ? 'Card added.' : 'You already have a card for that term.'); },
};

document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) ACTIONS[b.dataset.a]?.(b); });
document.addEventListener('submit', (e) => { const f = e.target.dataset.f; if (f) { e.preventDefault(); FORMS[f](e.target); } });
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.id === 'search') { ui.search = t.value; $('#rows').innerHTML = cardRows(); }
  else if (t.id === 'note') { S.cards.find((x) => x.id === ui.review.queue[0]).note = t.value; save(); }
  else if ('draft' in t.dataset || ['own-t', 'own-d', 'email'].includes(t.id)) ui.drafts[t.id] = t.value;
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if ('show' in t.dataset) $('#pw').type = t.checked ? 'text' : 'password';
  if (t.id === 'practice-unit') go(`practice/${S.subject}/${t.value}${ui.at[2] ? `/${ui.at[2]}` : ''}`);
  if (t.id === 'past-unit') { ui.past.unit = t.value === '' ? '' : Number(t.value); ui.picked = ''; draw(); }
  if (t.id === 'past-type') { ui.past.type = t.value; ui.picked = ''; draw(); }
  if (t.dataset.mock) mocks.change(t);
  if (t.dataset.past) {
    const id = t.dataset.past, all = pastOf(S.subject), points = Number(t.dataset.pts); setTried(id, t.value === '' ? null : { s: t.value === 'x' ? null : Number(t.value), d: dayKey() });
    if (t.value !== '') sound(tally(all, S.tried).done === all.length ? 'done' : t.value !== 'x' && Number(t.value) / points < RETRY ? 'tap' : 'right');
    draw();
  }
  if (t.dataset.topic) { const id = t.dataset.topic, u = unitOf(id.split('.')[0]); setDone(S.subject, id, t.checked); const n = doneIn(S.subject, u); if (t.checked) sound(n === u.topics.length ? 'done' : 'tap', n); draw(); if (t.checked) { const el = document.getElementById(t.id); el?.classList.add('fresh'); burst(el, n === u.topics.length ? 44 : 12); } }
});
// Tapping "Highlight" can clear the selection on phones, so remember the last one.
document.addEventListener('selectionchange', () => { const s = getSelection(); if (!s.isCollapsed && s.anchorNode?.parentElement?.closest('.def')) selection = String(s); });
document.addEventListener('keydown', (e) => {
  if (e.target.closest('input,textarea,select,button,a,summary,dialog') || e.metaKey || e.ctrlKey || e.altKey) return;
  const n = '1234'.indexOf(e.key);
  if (ui.view === 'mock') return mocks.key(e);
  if (ui.view === 'cards' && ui.review?.queue.length) { if (e.key === ' ') { e.preventDefault(); ACTIONS.flip(); } else if (n >= 0 && ui.review.flip) ACTIONS.rate({ dataset: { r: n } }); }
});

/* ---------- Front page ---------- */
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
openBook($('#sample'), Math.floor(Math.random() * 5));
mountFront($('#landing'));
function speaker() { $$('[data-a="sound"]').forEach((b) => { b.innerHTML = icon(quiet.on ? 'mute' : 'sound', 24); b.setAttribute('aria-pressed', String(!quiet.on)); }); }
speaker();
$('#covers').innerHTML = ['bio', 'chem', 'env', 'psy', 'phy'].map((k) => { const s = SUBJECTS[k], how = k === 'phy' ? 'data-a="physics"' : `data-a="subject" data-k="${k}"`; return `<li style="--p:${s.pastel}"><h2><button ${how}>${k === 'phy' ? 'AP Physics' : s.name}</button></h2>${toyHTML(...TOY_OF(k))}<button class="try" ${how}>${k === 'phy' ? 'Choose from 4 courses' : `${counted(s).length} units, ${allTopics(s).length} topics`}${icon('ar', 18)}</button></li>`; }).join('');
$$('#covers .toy').forEach((el) => mount(el, SUBJECTS[el.dataset.toy].color));
$('#courses .put').innerHTML = examTable();
{ // The model beside the headline. Each shape belongs to a course.
  const all = Object.keys(MODELS), first = all[Math.floor(Math.random() * all.length)], show = mountModel($('.model canvas'), first), box = $('.shapes');
  const choose = (k) => { box.parentElement.style.setProperty('--p', SUBJECTS[k].pastel); $$('button', box).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === k))); $('.model .hint').textContent = `${k === 'phy' ? 'AP Physics' : SUBJECTS[k].name}. Drag to turn it`; show(k); };
  box.innerHTML = Object.entries(MODELS).map(([k, [name]]) => `<button data-m="${k}">${swatch(k)}${name}</button>`).join('');
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) { choose(b.dataset.m); sound('tap', Object.keys(MODELS).indexOf(b.dataset.m) + 2); } });
  choose(first);
  // The shapes take turns until the student touches one.
  let turn = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : setInterval(() => { if (!document.hidden && !$('#landing').hidden && scrollY < innerHeight * 0.6) choose(all[(all.indexOf($('[aria-pressed=true]', box).dataset.m) + 1) % all.length]); }, 7000);
  $('.model').addEventListener('pointerdown', () => { clearInterval(turn); turn = 0; });
}

// Called when someone logs in or out, or when newer work arrives from another device.
function changed(why) {
  if (why === 'synced') { if (on && SUBJECTS[on]) S.subject = on; if (!ui.review) draw(); return; }
  document.body.classList.toggle('in', Boolean(account.user));
  if (account.recovering) return go('newpassword');
  if (!ready) return;
  if (!account.user) { if (VIEWS[ui.view] && !OPEN.includes(ui.view)) { fresh(); go('login'); } return; }
  if (!AUTH[ui.view] && !account.returned) return;
  let want = null; try { want = JSON.parse(sessionStorage.getItem('apst.want')); sessionStorage.removeItem('apst.want'); } catch { /* nothing waiting */ }
  account.returned = false; ui.form = {};
  if (Object.hasOwn(SUBJECTS, want?.k ?? '')) return ACTIONS.subject({ dataset: { k: want.k, to: want.to || '' } });
  const next = ui.next || 'home'; ui.next = ''; go(next);
}

addEventListener('hashchange', route);
// In the Claude preview, a new version reloads the page. Keep what was open or half typed.
const hot = window.claude?.hot, KEEP = ['drafts', 'review', 'picks', 'shown'];
hot?.snapshot?.(() => Object.fromEntries(KEEP.map((k) => [k, ui[k]])));
hot?.ready?.((d) => { for (const k of KEEP) if (d?.[k]) ui[k] = d[k]; if (VIEWS[ui.view]) draw(); });
route();
start(changed).then(() => {
  ready = true;
  document.body.classList.toggle('accounts', account.on);
  if (account.on) changed();
  if (ui.view) draw(); else if ([VIEWS, AUTH, MOVED].some((x) => Object.hasOwn(x, location.hash.slice(1).split('/')[0]))) route();
}).catch((e) => { console.error(e); broken = `${e.message} Try again in a minute.`; if (!OPEN.includes(ui.view)) route(); });
