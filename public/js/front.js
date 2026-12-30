// The parts of the front page that answer back: four small samples of the site, and the 1 to 5 scale.
import { SUBJECTS } from './content.js';
import { sound } from './chime.js';
import { burst } from './play.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)'), two = (n) => String(n).padStart(2, '0');

export function mountFront(root) {
  const $ = (q) => root.querySelector(q), $$ = (q) => [...root.querySelectorAll(q)], tools = $('.tools'), who = $('.who');
  let left = 4472, going = false; // 1:14:32
  const time = () => { $('.ex .time').textContent = `${Math.floor(left / 3600)}:${two(Math.floor(left / 60) % 60)}:${two(left % 60)} left`; };
  const does = {
    tick(b) { const on = b.classList.toggle('on'), all = $$('.ticks button'); b.setAttribute('aria-pressed', on); const n = all.filter((x) => x.classList.contains('on')).length; sound(n === all.length ? 'done' : 'tap', n + 3); if (n === all.length) burst(b.closest('.ex')); },
    pick(b) { const good = b.dataset.good === '1'; $$('.opts2 button').forEach((x) => { x.className = x === b ? (good ? 'good' : 'bad') : ''; x.setAttribute('aria-pressed', x === b); }); $('.opts2 [role=status]').textContent = good ? 'Right. It makes most of the ATP.' : 'Not this one. Try again.'; sound(good ? 'right' : 'wrong'); if (good) burst(b, 14); },
    flip(b) { const back = b.classList.toggle('back'); b.innerHTML = back ? '<span>The pocket on an enzyme where the <mark>substrate binds</mark>.</span><small>Turn it back</small>' : '<b>Active site</b><small>Turn the card</small>'; if (!calm.matches) b.animate([{ transform: 'perspective(700px) rotateY(-88deg)' }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.3,1.2)' }); sound('flip'); },
    clock(b) { going = !going; b.textContent = going ? 'Pause the clock' : 'Start the clock'; sound('tap', going ? 6 : 3); },
    score(b) { scale(Number(b.dataset.n)); sound('tap', Number(b.dataset.n) * 2); },
  };
  root.addEventListener('click', (e) => { const b = e.target.closest('[data-f2]'); if (b) does[b.dataset.f2](b); });
  setInterval(() => { if (going && !document.hidden && root.offsetParent !== null && left > 0) { left--; time(); } }, 1000); time();
  // How many students got the chosen score, course by course.
  who.innerHTML = `<h3></h3><ul>${Object.values(SUBJECTS).map((s) => `<li style="--h:${s.pastel}"><span>${s.short.replace('&', '&amp;')}</span><i><i></i></i><b></b></li>`).join('')}</ul>`;
  const most = Math.max(...Object.values(SUBJECTS).flatMap((s) => s.scores.slice(0, 5)));
  function scale(n) {
    $$('.scale button').forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.n) === n)); who.querySelector('h3').textContent = `Students who got a ${n} in 2026`;
    Object.values(SUBJECTS).forEach((s, i) => { const v = s.scores[5 - n], li = who.querySelectorAll('li')[i]; li.querySelector('i i').style.width = `${(v / most) * 100}%`; li.querySelector('b').textContent = `${v.toFixed(1)}%`; });
  }
  scale(5);
}
