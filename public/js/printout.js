// The window where a student picks what to download or print: one topic or the whole unit, with a preview of every page.
import { SUBJECTS } from './content.js';
import { parseLessons } from './lesson.js';
import { parseExamples } from './notes.js';
import { layout } from './sheet.js';
import { FONTS, Fonts, makePDF, pageSVG } from './pdf.js';
import { icon } from './art.js';
import { sound } from './chime.js';
import { burst } from './play.js';
import { S } from './store.js';

const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let fonts, box, now = null; // now: what the open window shows
const kept = (() => { try { return JSON.parse(localStorage.getItem('apst.paper')) ?? {}; } catch { return {}; } })();
const want = { answers: ['near', 'end', 'none'].includes(kept.answers) ? kept.answers : 'near', color: kept.color !== false, mine: kept.mine !== false };

const getFonts = () => (fonts ??= Promise.all(FONTS.map(async (f) => { const r = await fetch(new URL(`../fonts/pdf/${f}.ttf`, import.meta.url)); if (!r.ok) throw new Error(`font ${f}: ${r.status}`); return r.arrayBuffer(); })).then((a) => new Fonts(a)).catch((e) => { fonts = null; throw e; }));
async function getUnit(k, n) {
  const [l, e] = await Promise.all([import(`../lessons/${k}-${n}.js`), import(`../examples/${k}-${n}.js`)]), body = parseLessons(l.default), course = SUBJECTS[k], unit = course.units.find((u) => u.n === n);
  return { course: { ...course, id: k }, unit, topics: unit.topics.filter((t) => body[t.id]).map((t) => ({ ...t, body: body[t.id] })), examples: parseExamples(e.default) };
}
const seg = (name, label, list, value) => `<fieldset><legend>${label}</legend><div class="segs">${list.map(([v, t]) => `<label><input type="radio" name="${name}" value="${v}" ${v === value ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset>`;
const hasPens = () => (now.whole ? now.topics : now.topics.filter((t) => t.id === now.id)).some((t) => S.pens[`${now.course.id}/${t.id}`]?.length);

function make() { // lays the pages out again after any choice
  const topics = now.whole ? now.topics : now.topics.filter((t) => t.id === now.id);
  now.doc = layout({ course: now.course, unit: now.unit, topics, examples: now.examples, saved: S.pens, whole: now.whole, fonts: now.fonts, ...want });
  now.page = Math.min(now.page, now.doc.pages.length - 1); paint();
}
function paint(way = 0) {
  const stage = box.querySelector('.sheets'), old = stage.querySelector('.sheet1'), all = now.doc.pages.length, next = document.createElement('div');
  next.className = 'sheet1'; next.innerHTML = pageSVG(now.doc.pages[now.page], `Page ${now.page + 1} of ${all}: ${now.doc.title}`);
  stage.dataset.left = Math.min(2, all - 1 - now.page);
  if (old && way && !calm.matches) {
    const [stay, move] = way > 0 ? [next, old] : [old, next]; stage.append(stay, move); // the sheet on top slides away, or comes back
    const off = { transform: 'translate(-112%,2%) rotate(-7deg)', opacity: 0 }, on = { transform: 'none', opacity: 1 };
    move.animate(way > 0 ? [on, off] : [off, on], { duration: 340, easing: 'cubic-bezier(.4,.1,.3,1)' }).onfinish = () => { old.remove(); };
  } else { old?.remove(); stage.append(next); }
  const [back, fwd] = box.querySelectorAll('.flick button'); back.disabled = !now.page; fwd.disabled = now.page === all - 1; box.querySelector('.flick span').textContent = `Page ${now.page + 1} of ${all}`;
  box.querySelector('.pens-too').hidden = !hasPens();
}
const step = (d) => { const to = now?.doc && now.page + d; if (!now?.doc || to < 0 || to >= now.doc.pages.length) return; now.page = to; sound('swipe'); paint(d); };

function frame() {
  const { course, unit } = now;
  box.innerHTML = `<div class="paper-top"><div><h2 id="paper-h">Download notes</h2><p>${esc(course.name)}, Unit ${unit.n}: ${esc(unit.title)}</p></div><button class="x" data-do="close" aria-label="Close">${icon('no', 22)}</button></div>
  <div class="paper-body"><div class="stage1"><div class="sheets" data-left="2"><div class="sheet1 wait"><i class="spin"></i></div></div>
  <div class="flick"><button data-do="back" aria-label="Page before" disabled>${icon('back', 20)}</button><span role="status">Making your pages…</span><button data-do="next" aria-label="Next page" disabled>${icon('ar', 20)}</button></div></div>
  <form class="wants">${seg('what', 'What do you want?', [['topic', 'One topic'], ['unit', `All of Unit ${unit.n}`]], now.whole ? 'unit' : 'topic')}
  <label class="which" ${now.whole ? 'hidden' : ''}>Topic<select name="id">${now.unit.topics.map((t) => `<option value="${t.id}" ${t.id === now.id ? 'selected' : ''}>${t.id} ${esc(t.title)}</option>`).join('')}</select></label>
  ${seg('answers', 'More examples', [['near', 'With answers'], ['end', 'Answers at the end'], ['none', 'Leave out']], want.answers)}
  ${seg('color', 'Color', [['yes', 'Full color'], ['no', 'Save ink']], want.color ? 'yes' : 'no')}
  <label class="tick pens-too" hidden><input type="checkbox" name="mine" ${want.mine ? 'checked' : ''}> Include my highlights</label>
  <div class="paper-acts"><button type="button" class="btn lg" data-do="save" disabled>${icon('save', 20)}Download PDF</button><button type="button" class="btn lg line" data-do="print" disabled>${icon('print', 20)}Print</button></div><p class="fine">Letter size, ready for a school printer.</p></form></div>`;
}
const DO = {
  close: () => box.close(), back: () => step(-1), next: () => step(1),
  async save(b) {
    const { doc } = now; b.disabled = true;
    try {
      const url = URL.createObjectURL(await makePDF(doc.pages, now.fonts, doc)), a = document.createElement('a');
      a.href = url; a.download = `APST ${doc.title.replace(/[\\/:*?"<>|]+/g, '')}.pdf`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
      sound('done'); burst(b);
      if (!calm.matches) box.querySelector('.sheet1:last-child')?.animate([{ transform: 'none' }, { transform: 'translateY(-14px)', offset: 0.35 }, { transform: 'translateY(26px)', opacity: 0.2, offset: 0.75 }, { transform: 'none', opacity: 1 }], { duration: 700, easing: 'ease-in-out' });
    } catch (e) { console.error(e); box.querySelector('.fine').textContent = 'The PDF didn’t save. Try again, or use Print and choose “Save as PDF”.'; }
    b.disabled = false;
  },
  print() {
    const paper = document.createElement('div'), style = document.createElement('style'); paper.id = 'paper-out'; paper.innerHTML = now.doc.pages.map((p, i) => `<div>${pageSVG(p, `Page ${i + 1}`)}</div>`).join('');
    style.textContent = '@page{size:letter;margin:0}@media print{body>:not(#paper-out){display:none!important}#paper-out{display:block!important}}';
    const title = document.title, done = () => { paper.remove(); style.remove(); document.title = title; };
    document.title = `APST ${now.doc.title}`; document.body.append(paper, style); addEventListener('afterprint', done, { once: true });
    print();
  },
};
function start() {
  box = document.createElement('dialog'); box.id = 'paper'; box.setAttribute('aria-labelledby', 'paper-h'); document.body.append(box);
  box.addEventListener('click', (e) => { if (e.target === box) return box.close(); const b = e.target.closest('[data-do]'); if (b && !b.disabled) DO[b.dataset.do](b); else if (e.target.closest('.sheets')) step(e.offsetX < e.target.closest('.sheets').clientWidth * 0.35 ? -1 : 1); });
  box.addEventListener('submit', (e) => e.preventDefault());
  box.addEventListener('close', () => { now = null; box.replaceChildren(); });
  box.addEventListener('keydown', (e) => { if (e.target.closest('input,select')) return; if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  let from = null; box.addEventListener('pointerdown', (e) => { from = e.target.closest('.sheets') && e.pointerType !== 'mouse' ? e.clientX : null; });
  box.addEventListener('pointerup', (e) => { if (from !== null && Math.abs(e.clientX - from) > 40) step(e.clientX < from ? 1 : -1); from = null; });
  box.addEventListener('change', (e) => {
    const { name, value, checked } = e.target; if (!name || !now) return;
    if (name === 'what') { now.whole = value === 'unit'; now.page = 0; box.querySelector('.which').hidden = now.whole; }
    if (name === 'id') { now.id = value; now.page = 0; }
    if (name === 'answers') want.answers = value; if (name === 'color') want.color = value === 'yes'; if (name === 'mine') want.mine = checked;
    try { localStorage.setItem('apst.paper', JSON.stringify(want)); } catch { /* only for this visit */ }
    sound('tap'); if (now.fonts) make();
  });
  addEventListener('hashchange', () => { if (box.open) box.close(); });
}
// id: the topic to start with. Without one, the whole unit is chosen.
export async function openPaper(k, n, id = '') {
  if (!box) start();
  const unit = SUBJECTS[k].units.find((u) => u.n === n), mine = now = { course: { ...SUBJECTS[k], id: k }, unit, id: id || unit.topics[0].id, whole: !id, page: 0 };
  box.style.setProperty('--p', now.course.pastel); box.style.setProperty('--s', now.course.soft); box.style.setProperty('--c', now.course.color); frame(); if (!box.open) box.showModal();
  try {
    const [f, u] = await Promise.all([getFonts(), getUnit(k, n)]); if (now !== mine) return; // closed or changed while loading
    Object.assign(now, u, { fonts: f }); make(); box.querySelectorAll('.paper-acts .btn').forEach((b) => { b.disabled = false; });
  } catch (e) { console.error(e); if (now === mine) { box.querySelector('.sheet1').innerHTML = ''; box.querySelector('.flick span').textContent = 'These pages didn’t load. Check your connection, then open this again.'; } }
}
