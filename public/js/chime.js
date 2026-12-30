// The logo's colors, movement and sound. The movement itself is in style.css (.logo-play).
// Sound is made in the browser, so there is no audio file, and it only ever plays on a click.

// An instrument is a list of layers: [pitch multiple, loudness, share of the ring time].
const marimba = { ring: 0.5, layers: [[1, 1, 1], [2, 0.18, 0.6], [4, 0.12, 0.18]] };
const glass = { ring: 0.9, layers: [[1, 0.8, 1], [2.76, 0.22, 0.5], [5.4, 0.08, 0.2]] };
const warm = { ring: 0.7, attack: 0.03, type: 'triangle', layers: [[1, 0.9, 1], [2, 0.15, 0.7]] };
const kalimba = { ring: 0.6, layers: [[1, 1, 1], [3, 0.14, 0.25], [6.2, 0.07, 0.1]] };
const musicBox = { ring: 1, layers: [[1, 0.7, 1], [2, 0.3, 0.7], [3, 0.1, 0.4]] };
const drops = { ring: 0.28, slide: 1.5, layers: [[1, 1.1, 1], [2, 0.1, 0.5]] };

// Five colors, five notes (one per piece) and a closing chord, as piano keys (60 is middle C).
export const LOOKS = [
  { name: 'Courses', colors: ['#8fcdab', '#b7a5e6', '#8cc6e0', '#f0a6bc', '#f6bd90'], notes: [72, 74, 76, 79, 81], chord: [72, 79, 84, 88], voice: marimba },
  { name: 'Ocean', colors: ['#a5dfe0', '#8accdc', '#8db8e6', '#a9b6ee', '#b5e3cf'], notes: [79, 83, 86, 88, 91], chord: [79, 86, 91, 95], voice: glass },
  { name: 'Sunset', colors: ['#f9cf93', '#f8b59a', '#f3a1a6', '#e6a0c4', '#c6a6e0'], notes: [81, 77, 74, 72, 69], chord: [65, 72, 77, 81], voice: warm },
  { name: 'Meadow', colors: ['#c3dd92', '#9fd3a0', '#f3dd8c', '#8ecfb8', '#dbe5a0'], notes: [67, 71, 69, 74, 79], chord: [67, 74, 79, 83], voice: kalimba },
  { name: 'Berry', colors: ['#f2a9cf', '#d3a5e8', '#aeabee', '#f4a7b2', '#e2bdf0'], notes: [76, 79, 83, 81, 88], chord: [76, 79, 83, 88], voice: musicBox },
  { name: 'Citrus', colors: ['#f7e08a', '#f9c78a', '#cfe38f', '#f9ad95', '#a8dcb2'], notes: [74, 81, 78, 83, 86], chord: [74, 81, 86, 90], voice: drops },
];
export const LENGTH = 1300;

function note(ctx, voice, key, at, level, stretch = 1) {
  const pitch = 440 * 2 ** ((key - 69) / 12);
  for (const [ratio, amount, share] of voice.layers) {
    const osc = ctx.createOscillator(), gain = ctx.createGain(), end = at + voice.ring * share * stretch;
    osc.type = voice.type || 'sine';
    osc.frequency.setValueAtTime(pitch * ratio / (voice.slide || 1), at);
    if (voice.slide) osc.frequency.exponentialRampToValueAtTime(pitch * ratio, at + 0.05);
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(level * amount, at + (voice.attack || 0.006));
    gain.gain.exponentialRampToValueAtTime(0.0001, end);
    osc.connect(gain).connect(ctx.destination);
    osc.start(at);
    osc.stop(end + 0.02);
  }
}

// Times match the animation: a piece locks in every 0.11s, then the ring bounces at about 0.8s.
export function score(ctx, look, start = 0) {
  look.notes.forEach((k, i) => note(ctx, look.voice, k, start + 0.18 + i * 0.11, 0.16));
  look.chord.forEach((k, i) => note(ctx, look.voice, k, start + 0.82 + i * 0.012, 0.085, 2.2));
}

export function wear(look) {
  look.colors.forEach((c, i) => document.documentElement.style.setProperty(`--l${i}`, c));
}

// One switch for every sound on the site, remembered in this browser.
export const quiet = { on: false };
try { quiet.on = localStorage.getItem('apst.quiet') === '1'; } catch { /* it can't be remembered here */ }
export function hush(on) { quiet.on = on; if (on) audio?.close().catch(() => {}); try { localStorage.setItem('apst.quiet', on ? '1' : '0'); } catch { /* same */ } if (!on) sound('right'); }

let shared = null;
const SCALE = [67, 69, 72, 74, 76, 79, 81, 84, 86, 88, 91];
const SOUNDS = {
  tap: (c, t, n) => note(c, kalimba, SCALE[((n % SCALE.length) + SCALE.length) % SCALE.length], t, 0.12),
  drop: (c, t) => [79, 76, 72].forEach((k, i) => note(c, drops, k, t + i * 0.07, 0.1)),
  hush: (c, t) => [72, 65].forEach((k, i) => note(c, warm, k, t + i * 0.12, 0.12)),
  flip: (c, t) => paper(c, t, 0.13, 0.1),
  swipe: (c, t, n) => { paper(c, t, 0.16, 0.06); note(c, kalimba, SCALE[((n % SCALE.length) + SCALE.length) % SCALE.length], t + 0.05, 0.07); },
  page: (c, t) => paper(c, t, 0.42, 0.16),
  right: (c, t) => [79, 84].forEach((k, i) => note(c, marimba, k, t + i * 0.09, 0.13)),
  wrong: (c, t) => [67, 64].forEach((k, i) => note(c, warm, k, t + i * 0.12, 0.09)),
  done: (c, t) => [72, 76, 79, 84].forEach((k, i) => note(c, marimba, k, t + i * 0.1, 0.13, i === 3 ? 2 : 1)),
};
// Paper: soft noise that rises and falls in pitch.
function paper(ctx, at, length, level) {
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate), d = buffer.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource(), band = ctx.createBiquadFilter(), gain = ctx.createGain();
  src.buffer = buffer; band.type = 'bandpass'; band.Q.value = 0.7;
  band.frequency.setValueAtTime(900, at); band.frequency.linearRampToValueAtTime(3600, at + length * 0.55); band.frequency.linearRampToValueAtTime(1300, at + length);
  gain.gain.setValueAtTime(0, at); gain.gain.linearRampToValueAtTime(level, at + length * 0.45); gain.gain.linearRampToValueAtTime(0, at + length);
  src.connect(band).connect(gain).connect(ctx.destination); src.start(at);
}
export function sound(name, n = 0) {
  if (quiet.on) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  shared ??= new Audio();
  shared.resume().then(() => SOUNDS[name](shared, shared.currentTime + 0.01, n)).catch(() => {});
}

let audio = null, now = 0;
const playing = new WeakMap();

export function play(el) {
  if (playing.has(el)) { clearTimeout(playing.get(el)); el.classList.remove('logo-play'); void el.getBoundingClientRect(); }
  el.classList.add('logo-play');
  playing.set(el, setTimeout(() => { el.classList.remove('logo-play'); playing.delete(el); }, LENGTH));
}

export const isPlaying = (el) => playing.has(el);

// A click: the next set of colors, moving and with its own sound.
export function change(el) {
  now = (now + 1) % LOOKS.length;
  wear(LOOKS[now]);
  play(el);
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio || quiet.on) return;
  audio?.close().catch(() => {}); // a second click starts over instead of piling up
  audio = new Audio();
  const mine = audio, look = LOOKS[now];
  mine.resume().then(() => score(mine, look, mine.currentTime + 0.02)).catch(() => {});
}
