// A line drawing for each course. It moves when the pointer is over its button: see "Course drawings" in style.css.
const A = {
  bio: '<g class="m-turn"><path d="M20 6C20 19 44 19 44 32S20 45 20 58"/><path d="M44 6C44 19 20 19 20 32S44 45 44 58"/><path class="thin" d="M22.500 11H41.500M27 17H37M27 26H37M21.500 32H42.500M27 38H37M27 47H37M22.500 53H41.500"/></g>',
  chem: '<path d="M25 7H39M28 7V24L14.500 49.500A5 5 0 0 0 19 57H45A5 5 0 0 0 49.500 49.500L36 24V7"/><path class="thin" d="M20 40Q26 36.500 32 40T44 40"/><circle class="m-up" cx="27" cy="49" r="2.500"/><circle class="m-up d1" cx="36" cy="48" r="3.500"/><circle class="m-up d2" cx="32" cy="50" r="2"/>',
  env: '<path d="M16 58H48"/><g class="m-sway"><path d="M32 58V30"/><path d="M32 42C17 42 12 32 12 22C25 22 32 29 32 42Z"/><path d="M32 32C32 18 40 10 53 9C53 24 45 32 32 32Z"/><path class="thin" d="M20 30L32 42M44 18L32 32"/></g>',
  psy: '<path d="M25 58V49H19A5 5 0 0 1 14 44V37L9.500 34.500L15 24C16.500 13 25 6 35 6C47 6 55 15 55 27C55 36 51 41 46 45V58"/><path class="m-draw" pathLength="100" d="M35 27A3 3 0 0 1 38 30A6 6 0 0 1 32 34A9 9 0 0 1 26 26A10 10 0 0 1 36 17A12 12 0 0 1 46 28"/>',
  phy: '<path d="M14 8H50"/><path class="thin dash" d="M13 41A36 36 0 0 0 51 41"/><g class="m-swing"><path d="M32 8V42"/><circle cx="32" cy="48" r="7"/></g>',
  phy2: '<path d="M32 5C43 19 43 45 32 59C21 45 21 19 32 5Z"/><path class="m-draw" pathLength="100" d="M3 20H30L61 46"/><path class="m-draw" pathLength="100" d="M3 32H61"/><path class="m-draw" pathLength="100" d="M3 44H30L61 18"/>',
  phycm: '<path d="M9 7V56H58"/><path d="M12 52C28 50 29 14 54 12"/><g class="m-ride"><path class="thin" d="M20 45L43 21"/><circle cx="31" cy="33" r="4.500"/></g>',
  phyem: '<path d="M4 32H12C12 14 24 14 24 32S17 50 17 38S30 14 33 32S26 50 26 38S39 14 42 32S35 50 35 38S50 14 50 32H60"/><path class="thin dash m-flow" d="M10 26C10 4 54 4 54 26M10 40C10 62 54 62 54 40"/>',
};
export const emblem = (k, s = 64) => `<svg class="emblem" width="${s}" height="${s}" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${A[k]}</svg>`;
// A ring that fills up. What goes in the middle is up to the page.
export const dial = (share, inner = '', s = 48) => `<span class="dial" style="width:${s}px;height:${s}px"><svg viewBox="0 0 48 48" width="${s}" height="${s}" aria-hidden="true"><circle cx="24" cy="24" r="21"/>${share > 0 ? `<circle class="fill" cx="24" cy="24" r="21" pathLength="100" stroke-dasharray="${Math.max(3, Math.min(100, share * 100))} 200" transform="rotate(-90 24 24)"/>` : ''}</svg><b>${inner}</b></span>`;
