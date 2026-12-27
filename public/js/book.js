// The sample book on the front page: one opened spread per course.
import { SUBJECTS as ALL } from './content.js';
import { sound } from './chime.js';

export const EXAMPLES = {
  bio: {
    title: 'Enzymes and activation energy', unit: 3,
    lead: 'Enzymes hold substrates in a way that makes the reaction easier to start.',
    points: [
      { key: 'The substrate binds the active site,', text: 'forming an enzyme–substrate complex.' },
      { key: 'The transition state is stabilized,', text: 'so less energy is needed to reach it.' },
      { key: 'ΔG stays the same,', text: 'because the reactants and products don’t change.' }],
    tip: 'Say the enzyme lowers activation energy. Don’t say it adds energy to the reaction.',
  },
  chem: {
    title: 'Why water is polar', unit: 2,
    lead: 'Water has polar bonds, and its bent shape keeps them from canceling.',
    points: [
      { key: 'Oxygen is more electronegative than hydrogen,', text: 'so it pulls the shared electrons closer.' },
      { key: 'Two lone pairs on oxygen', text: 'push the bonds into a bent shape, about 104.5°.' },
      { key: 'The bond dipoles add up,', text: 'leaving oxygen partly negative and hydrogen partly positive.' }],
    tip: 'Give both reasons: polar bonds and shape. CO₂ has polar bonds too, but it’s linear, so it’s nonpolar.',
  },
  env: {
    title: 'What causes algal blooms', unit: 8,
    lead: 'Extra nitrogen and phosphorus wash into the water and feed the algae.',
    points: [
      { key: 'Runoff carries nutrients', text: 'from fertilizer, animal waste and sewage.' },
      { key: 'Algae grow fast', text: 'and block sunlight from the plants below.' },
      { key: 'Bacteria decompose the dead algae,', text: 'using up dissolved oxygen, so fish die.' }],
    tip: 'Name what uses the oxygen: the bacteria breaking down dead algae.',
  },
  psy: {
    title: 'Negative reinforcement', unit: 3,
    lead: 'It makes a behavior more likely by taking away something unpleasant.',
    points: [
      { key: 'Negative', text: 'means something is removed.' },
      { key: 'Reinforcement', text: 'means the behavior happens more often.' },
      { key: 'Example:', text: 'buckling your seat belt stops the beeping, so you buckle up sooner next time.' }],
    tip: 'It isn’t punishment. Punishment makes a behavior less likely.',
  },
  phy: {
    title: 'Why satellites stay up', unit: 2,
    lead: 'A satellite is always falling, but it moves sideways fast enough to keep missing Earth.',
    points: [
      { key: 'Gravity is the only force on it,', text: 'and it points toward Earth’s center.' },
      { key: 'Gravity is the centripetal force,', text: 'so GMm/r² = mv²/r.' },
      { key: 'Solve for speed:', text: 'v = √(GM/r). The satellite’s mass cancels.' }],
    tip: 'Don’t draw a separate “centripetal force” on a free-body diagram. Here, it’s gravity.',
  },
};

const T = (x, y, t, o = '') => `<text x="${x}" y="${y}" ${o}>${t}</text>`;
const arrow = (x1, y1, x2, y2, c, w = 3) => { const a = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${(x2 - 10 * Math.cos(a + d)).toFixed(1)} ${(y2 - 10 * Math.sin(a + d)).toFixed(1)}`; return `<path d="M${x1} ${y1}L${x2} ${y2}M${p(0.5)}L${x2} ${y2}L${p(-0.5)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const ART = {
  bio: (c, p) => [`Graph: the reaction with an enzyme has a lower energy peak, and the same start and end`, `<path d="M40 20V222H384" fill="none" stroke="#17191c" stroke-width="2"/><path d="M52 150C120 150 130 34 190 34S260 196 372 196" fill="none" stroke="#8d9399" stroke-width="3" stroke-dasharray="7 7"/><path d="M52 150C120 150 140 92 190 92S250 196 372 196" fill="none" stroke="${c}" stroke-width="4.500"/>${arrow(190, 40, 190, 82, '#17191c')}${T(236, 40, 'Without enzyme')}${T(188, 150, 'With enzyme', `fill="${c}" text-anchor="middle"`)}${T(52, 174, 'Reactants')}${T(372, 215, 'Products', 'text-anchor="end"')}${T(212, 244, 'Reaction progress', 'text-anchor="middle"')}<text transform="translate(26 122) rotate(-90)" text-anchor="middle">Energy</text>`],
  chem: (c, p) => ['Diagram: a bent water molecule, with oxygen partly negative and both hydrogens partly positive', `<path d="M200 104L106 176M200 104L294 176" stroke="#17191c" stroke-width="9" stroke-linecap="round"/><circle cx="200" cy="100" r="50" fill="${c}"/><circle cx="106" cy="178" r="31" fill="${p}" stroke="#17191c" stroke-width="2"/><circle cx="294" cy="178" r="31" fill="${p}" stroke="#17191c" stroke-width="2"/><path d="M168 146Q200 172 232 146" fill="none" stroke="#17191c" stroke-width="2"/>${T(200, 184, '104.5°', 'text-anchor="middle"')}${T(200, 110, 'O', 'text-anchor="middle" font-size="30" fill="#fff"')}${T(106, 186, 'H', 'text-anchor="middle" font-size="22"')}${T(294, 186, 'H', 'text-anchor="middle" font-size="22"')}${T(200, 36, 'δ−', 'text-anchor="middle" font-size="22"')}${T(60, 156, 'δ+', 'text-anchor="middle" font-size="22"')}${T(340, 156, 'δ+', 'text-anchor="middle" font-size="22"')}${T(200, 240, 'The electrons spend more time near oxygen', 'text-anchor="middle"')}`],
  env: (c, p) => ['Diagram: nutrients run off a field into a pond, algae cover the surface, and oxygen falls below', `<path d="M0 74H120L176 112H400V250H0Z" fill="#d9c7a3"/><path d="M160 112H400V226H214Q176 200 160 112Z" fill="${p}"/><path d="M160 112H400V130H164Z" fill="#6fa65c"/>${[14, 38, 62, 86].map((x) => `<path d="M${x} 74V52M${x} 62l-8-8M${x} 62l8-8" stroke="#4e7f3f" stroke-width="3" stroke-linecap="round"/>`).join('')}${arrow(96, 88, 158, 128, '#17191c')}${T(14, 32, 'Fertilized field')}${T(100, 148, 'Runoff', 'text-anchor="end"')}${T(282, 100, 'Algae block the light', 'text-anchor="middle"')}<g fill="${c}"><ellipse cx="330" cy="196" rx="19" ry="10"/><path d="M314 196l-15-10v20Z"/></g>${T(282, 162, 'Bacteria use up oxygen', 'text-anchor="middle"')}<circle cx="338" cy="193" r="2" fill="#fff"/>`],
  psy: (c, p) => ['Table: adding or removing something, to make a behavior more or less likely. Negative reinforcement removes something and makes the behavior more likely', `${T(192, 26, 'More likely', 'text-anchor="middle"')}${T(322, 26, 'Less likely', 'text-anchor="middle"')}${T(110, 86, 'Add', 'text-anchor="end"')}${T(110, 190, 'Remove', 'text-anchor="end"')}${[[128, 38, 'Positive', 'reinforcement'], [258, 38, 'Positive', 'punishment'], [128, 142, 'Negative', 'reinforcement'], [258, 142, 'Negative', 'punishment']].map(([x, y, a, b], i) => `<rect x="${x}" y="${y}" width="126" height="98" rx="8" fill="${i === 2 ? c : p}" ${i === 2 ? '' : 'opacity=".45"'}/>${T(x + 63, y + 45, a, `text-anchor="middle" ${i === 2 ? 'fill="#fff"' : ''}`)}${T(x + 63, y + 66, b, `text-anchor="middle" ${i === 2 ? 'fill="#fff"' : ''}`)}`).join('')}`],
  phy: (c, p) => ['Diagram: a satellite in orbit, with gravity pulling it toward Earth and its velocity pointing sideways', `<circle cx="180" cy="136" r="98" fill="none" stroke="#8d9399" stroke-width="2" stroke-dasharray="5 8"/><circle cx="180" cy="136" r="40" fill="${p}" stroke="${c}" stroke-width="3"/>${T(180, 142, 'Earth', 'text-anchor="middle"')}${arrow(180, 38, 298, 38, c, 4)}${arrow(180, 48, 180, 88, '#17191c', 4)}<circle cx="180" cy="38" r="11" fill="${c}"/>${T(306, 43, 'Velocity')}${T(192, 78, 'Gravity')}${T(276, 218, 'Path')}`],
};

const KEYS = ['bio', 'chem', 'env', 'psy', 'phy'], SUBJECTS = ALL;
const ASK = { bio: ['How do enzymes lower activation energy?', '3.1'], chem: ['Why is water polar?', '2.7'], env: ['What causes algal blooms?', '8.5'], psy: ['What’s negative reinforcement?', '3.8'], phy: ['Why do satellites stay up?', '2.9'] };
const left = (k) => { const s = SUBJECTS[k], e = EXAMPLES[k]; return `<div class="page left" style="--p:${s.pastel};--c:${s.color}"><p class="chapter">${s.name}</p><h3>${ASK[k][0]}</h3><p class="lead">${e.lead}</p><ul>${e.points.map((x) => `<li><b>${x.key}</b> ${x.text}</li>`).join('')}</ul></div>`; };
const right = (k) => { const s = SUBJECTS[k], [label, art] = ART[k](s.color, s.pastel); return `<div class="page right" style="--p:${s.pastel};--c:${s.color}"><svg viewBox="0 0 400 256" role="img" aria-label="${label}" font-family="Source Sans 3 Variable,sans-serif" font-size="16" font-weight="600" fill="#17191c">${art}</svg><div class="tip"><b>On the exam</b><span>${EXAMPLES[k].tip}</span></div><button class="btn" data-a="subject" data-k="${k}" data-to="learn/${k}/${ASK[k][1]}">Open the full lesson</button></div>`; };

export function openBook(root) {
  let now = 0, moving = null;
  root.innerHTML = `<div class="tabs" role="group" aria-label="Choose a course">${KEYS.map((k, i) => `<button data-i="${i}" style="--p:${SUBJECTS[k].pastel}">${SUBJECTS[k].short}</button>`).join('')}</div><div class="book"><div class="spread"></div></div><div class="turn"><button data-by="-1" aria-label="Previous page">←</button><span aria-live="polite"></span><button data-by="1" aria-label="Next page">→</button></div>`;
  const spread = root.querySelector('.spread'), tabs = [...root.querySelectorAll('.tabs button')], where = root.querySelector('.turn span');
  const mark = () => { tabs.forEach((b, i) => b.setAttribute('aria-pressed', i === now)); where.textContent = `${SUBJECTS[KEYS[now]].short}, ${now + 1} of ${KEYS.length}`; };
  const lay = (l, r) => { spread.innerHTML = left(KEYS[l]) + right(KEYS[r]); };
  const finish = () => { moving = null; lay(now, now); };
  // Every spread gets the height of the tallest one, so the page below never jumps.
  const fit = () => { if (moving) return; spread.style.minHeight = ''; let h = 0; KEYS.forEach((_, i) => { lay(i, i); h = Math.max(h, spread.offsetHeight); }); spread.style.minHeight = `${h}px`; lay(now, now); };

  function turn(to) {
    to = (to + KEYS.length) % KEYS.length;
    if (to === now) return;
    if (moving) { moving.onfinish = null; moving.cancel(); }
    const from = now, on = to > from; now = to; mark(); sound('page');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
    if (matchMedia('(max-width: 900px)').matches) { // one page wide: slide instead of flipping
      finish(); spread.animate([{ transform: `translateX(${on ? 36 : -36}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'ease-out' }); return;
    }
    const lo = Math.min(from, to), hi = Math.max(from, to);
    lay(lo, hi);
    const leaf = document.createElement('div'); leaf.className = 'leaf'; leaf.setAttribute('aria-hidden', 'true'); leaf.innerHTML = right(KEYS[lo]) + left(KEYS[hi]); spread.append(leaf);
    moving = leaf.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(-180deg)' }], { duration: 720, easing: 'cubic-bezier(.45,.05,.3,1)', direction: on ? 'normal' : 'reverse', fill: 'both' });
    moving.onfinish = finish;
  }
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b?.dataset.i) turn(Number(b.dataset.i));
    else if (b?.dataset.by) turn(now + Number(b.dataset.by));
    else if (!b && e.target.closest('.spread') && getSelection().isCollapsed) { const r = spread.getBoundingClientRect(); turn(now + (e.clientX > r.left + r.width / 2 ? 1 : -1)); }
  });
  let width = 0;
  new ResizeObserver(() => { if (root.offsetWidth && root.offsetWidth !== width) { width = root.offsetWidth; if (moving) { moving.cancel(); finish(); } fit(); } }).observe(root);
  document.fonts?.ready.then(() => root.offsetWidth && fit());
  mark(); lay(0, 0);
}
