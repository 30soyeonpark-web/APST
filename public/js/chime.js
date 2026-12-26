// The logo's movement and sound. The movement itself is in style.css (.logo-play).
// Sound is made in the browser, so there is no audio file, and it only ever plays on a click.

const NOTES = [523.25, 587.33, 659.25, 783.99, 880]; // one per course
const CHORD = [523.25, 783.99, 1046.5, 1318.51];     // when the 5 is finished
export const LENGTH = 1700;

function pluck(ctx, out, freq, at, level, ring) {
  for (const [ratio, amount, length] of [[1, 1, ring], [2, 0.18, ring * 0.6], [4, 0.12, 0.09]]) {
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.frequency.value = freq * ratio;
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(level * amount, at + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(gain).connect(out);
    osc.start(at);
    osc.stop(at + length + 0.02);
  }
}

// Times match the animation: a piece locks in every 0.11s, and the 5 is done at about 1.1s.
export function score(ctx, start = 0) {
  NOTES.forEach((f, i) => pluck(ctx, ctx.destination, f, start + 0.18 + i * 0.11, 0.16, 0.5));
  CHORD.forEach((f, i) => pluck(ctx, ctx.destination, f, start + 1.08 + i * 0.012, 0.09, 1.3));
}

let audio = null;
const playing = new WeakMap();

export function play(el, sound = false) {
  if (!el || (playing.has(el) && !sound)) return;
  clearTimeout(playing.get(el));
  el.classList.remove('logo-play');
  void el.getBoundingClientRect(); // lets the animation start again from the beginning
  el.classList.add('logo-play');
  playing.set(el, setTimeout(() => { el.classList.remove('logo-play'); playing.delete(el); }, LENGTH));
  if (!sound) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  audio?.close().catch(() => {}); // a second click starts over instead of piling up
  audio = new Audio();
  const mine = audio;
  mine.resume().then(() => score(mine, mine.currentTime + 0.02)).catch(() => {});
}
