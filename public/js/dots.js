// 100 students as dots. Used on Exam facts and on the About page.
import { PENS } from './notes.js';

export const TINTS = [PENS[0], PENS[1], PENS[2], PENS[4], PENS[3]].map((p) => p.color); // scores 5 to 1
// Five percentages as whole dots that always add up to 100.
export function dots(scores) { const n = scores.slice(0, 5).map(Math.floor), left = 100 - n.reduce((a, b) => a + b, 0); scores.slice(0, 5).map((v, i) => [v - n[i], i]).sort((a, b) => b[0] - a[0]).slice(0, left).forEach(([, i]) => n[i]++); return n; }
export const hundred = (scores) => `<div class="hundred" aria-hidden="true">${dots(scores).flatMap((c, i) => Array(c).fill(i)).map((c, i) => `<i class="s${5 - c}" style="--h:${TINTS[c]};--d:${i * 6}ms"></i>`).join('')}</div>`;
