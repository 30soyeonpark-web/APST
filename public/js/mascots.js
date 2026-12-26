// Course mascots. Each is drawn as one half on a 200 x 200 grid and mirrored.
const mir = (half, mid = '') => `<g>${half}</g><g transform="matrix(-1 0 0 1 200 0)">${half}</g>${mid}`;
// p = pale, m = mid tone, d = dark
const ART = {
  // Axolotl: regrows whole limbs
  bio: ({ p, m, d }) => mir(
    `<g fill="none" stroke="${m}" stroke-width="9" stroke-linecap="round"><path d="M62 74Q40 62 30 36"/><path d="M54 92Q30 88 12 68"/><path d="M54 110Q32 114 14 106"/></g>
     <g fill="none" stroke="${m}" stroke-width="4.500" stroke-linecap="round"><path d="M46 62l-14 2M40 53l-13 1M35 44l-11-1M50 66l2-15M44 57l4-13M38 47l3-12M38 88l-10 8M29 82l-10 6M22 76l-9 3M41 88l-3-14M32 82l-1-12M23 74l1-11M38 113l-6 10M28 112l-6 9M40 112l-6-10M29 110l-6-10"/></g>
     <path d="M74 150q-18 4-24 20M50 170l-9 3M50 170l-3 9M50 170l5 7" fill="none" stroke="${p}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
    `<path d="M74 118h52l-4 44q-6 26-22 32-16-6-22-32Z" fill="${p}"/><path d="M100 128v58" stroke="${m}" stroke-width="5" stroke-linecap="round"/>
     <path d="M100 50c34 0 56 18 56 44 0 24-24 38-56 38s-56-14-56-38c0-26 22-44 56-44Z" fill="${p}"/>
     <circle cx="68" cy="92" r="7" fill="${d}"/><circle cx="132" cy="92" r="7" fill="${d}"/><path d="M80 112q20 9 40 0" fill="none" stroke="${d}" stroke-width="4.500" stroke-linecap="round"/><path d="M92 66h16M88 76h24" stroke="${m}" stroke-width="4" stroke-linecap="round"/>`),
  // Firefly: makes light by a chemical reaction
  chem: ({ p, m, d, g }) => mir(
    `<path d="M90 42Q80 18 56 14" fill="none" stroke="${p}" stroke-width="5" stroke-linecap="round"/>
     <path d="M72 88L48 78 40 60M68 108L40 110 28 126M74 128L54 142 50 162" fill="none" stroke="${p}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
     <path d="M98 80C64 76 34 100 22 146c26 6 58-10 76-46Z" fill="${m}"/><path d="M94 88C70 92 48 108 34 138" fill="none" stroke="${d}" stroke-width="3" opacity=".45"/>`,
    `<path d="M76 96h48l-3 62q-5 26-21 32-16-6-21-32Z" fill="${p}"/><path d="M78 132h44l-1 26q-5 26-21 32-16-6-21-32Z" fill="${g}"/><path d="M79 146h42M82 162h36M88 177h24" stroke="${d}" stroke-width="3.500" opacity=".55"/>
     <path d="M100 58c22 0 34 12 34 28 0 10-14 16-34 16s-34-6-34-16c0-16 12-28 34-28Z" fill="${p}"/><path d="M100 60v40" stroke="${m}" stroke-width="4"/>
     <path d="M100 34c12 0 20 8 20 18s-8 13-20 13-20-3-20-13 8-18 20-18Z" fill="${p}"/><circle cx="86" cy="50" r="5.500" fill="${d}"/><circle cx="114" cy="50" r="5.500" fill="${d}"/>`),
  // Sea turtle: crosses whole oceans
  env: ({ p, m, d }) => mir(
    `<path d="M66 70C40 50 18 62 8 104c22-4 40-8 54-14Z" fill="${p}"/><path d="M70 150c-18 4-28 16-30 34 18 0 32-8 40-22Z" fill="${p}"/><path d="M50 72 26 88M42 84l-22 12" stroke="${m}" stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M100 14c13 0 20 11 20 25 0 10-6 19-20 19s-20-9-20-19c0-14 7-25 20-25Z" fill="${p}"/><circle cx="88" cy="35" r="4.500" fill="${d}"/><circle cx="112" cy="35" r="4.500" fill="${d}"/>
     <path d="M100 50c32 0 50 24 50 58 0 36-22 66-50 80-28-14-50-44-50-80 0-34 18-58 50-58Z" fill="${p}"/>
     <path d="M100 60c26 0 41 20 41 48 0 30-18 55-41 68-23-13-41-38-41-68 0-28 15-48 41-48Z" fill="${m}"/>
     <g fill="none" stroke="${p}" stroke-width="4.500" stroke-linejoin="round"><path d="M100 78l20 14v26l-20 14-20-14V92Z"/><path d="M100 78V60M120 92l17-9M120 118l16 12M100 132v44M80 118l-16 12M80 92l-17-9"/></g>`),
  // Octopus: famous problem solver
  psy: ({ p, m, d }) => mir(
    `<g fill="none" stroke="${p}" stroke-width="13" stroke-linecap="round"><path d="M62 112C40 116 22 106 24 90c1-10 14-11 16-2"/><path d="M66 122C48 140 24 142 14 130"/><path d="M76 128c-4 26-22 42-40 40-12-2-12-16-2-17"/><path d="M90 132c2 24-4 44-20 54"/></g>
     <g fill="${m}"><circle cx="38" cy="112" r="3"/><circle cx="50" cy="114" r="3"/><circle cx="40" cy="138" r="3"/><circle cx="52" cy="133" r="3"/><circle cx="62" cy="158" r="3"/><circle cx="70" cy="147" r="3"/><circle cx="86" cy="164" r="3"/><circle cx="89" cy="151" r="3"/></g>`,
    `<path d="M100 12c30 0 50 22 50 50 0 18-8 26-8 40 0 22-16 36-42 36s-42-14-42-36c0-14-8-22-8-40 0-28 20-50 50-50Z" fill="${p}"/>
     <g fill="none" stroke="${m}" stroke-width="4.500" stroke-linecap="round"><path d="M100 26v46M100 40q-14-4-22 6t-8 20M100 40q14-4 22 6t8 20M100 58q-10-2-14 8M100 58q10-2 14 8"/></g>
     <path d="M70 98q9-9 18 0-9 9-18 0ZM112 98q9-9 18 0-9 9-18 0Z" fill="${d}"/><path d="M68 90q10-8 21-2M132 90q-10-8-21-2" fill="none" stroke="${d}" stroke-width="3.500" stroke-linecap="round"/>`),
  // Falcon: the fastest animal in a dive
  phy: ({ p, m, d }) => mir(
    `<path d="M92 62C62 44 30 46 6 78c14-2 22 0 28 4-8 2-14 7-18 14 12-3 21-2 28 2-6 3-11 8-14 15 12-4 22-3 30 1-4 4-7 9-8 16 14-8 28-10 40-8Z" fill="${p}"/><path d="M84 74C62 62 42 62 24 72M84 90c-14-7-28-8-40-5M84 106c-9-4-17-4-24-2" fill="none" stroke="${m}" stroke-width="4.500" stroke-linecap="round"/>
     <path d="M90 142 66 188l20-7 14 11V140Z" fill="${m}"/>`,
    `<path d="M100 54c20 6 28 26 26 48-2 24-12 42-26 56-14-14-24-32-26-56-2-22 6-42 26-48Z" fill="${p}"/><g fill="none" stroke="${m}" stroke-width="4" stroke-linecap="round"><path d="M88 96l6 6 6-6 6 6 6-6M90 112l5 5 5-5 5 5 5-5M94 128l6 6 6-6"/></g>
     <path d="M100 18c18 0 28 13 28 30 0 16-12 28-28 36-16-8-28-20-28-36 0-17 10-30 28-30Z" fill="${p}"/><path d="M72 44c2-16 13-26 28-26s26 10 28 26c-8-6-14-7-18-3l-10 9-10-9c-4-4-10-3-18 3Z" fill="${m}"/><circle cx="86" cy="50" r="5.500" fill="${d}"/><circle cx="114" cy="50" r="5.500" fill="${d}"/><path d="M100 54l8 8-8 14-8-14Z" fill="${d}"/>`),
};
export const TONES = {
  bio: { bg: '#1c5f45', p: '#d9efe2', m: '#7fbf9d', d: '#123f2e' },
  chem: { bg: '#4a3580', p: '#e4dcf6', m: '#a48fd6', d: '#2c1e52', g: '#f2c94c' },
  env: { bg: '#12566e', p: '#d5ebf2', m: '#6fb1c6', d: '#0b3746' },
  psy: { bg: '#8a2f4d', p: '#f8dde4', m: '#dd94a9', d: '#561a2e' },
  phy: { bg: '#8f4312', p: '#fae3d0', m: '#e2a272', d: '#552608' },
};
export const mascot = (k, w = 160) => `<svg class="mas" width="${w}" height="${w}" viewBox="0 0 200 200" aria-hidden="true">${ART[k](TONES[k])}</svg>`;
// The mascot on its course colour, used as the picture for that course.
export const badge = (k, w = 48) => `<span class="badge" style="width:${w}px;height:${w}px;background:${TONES[k].bg}">${mascot(k, Math.round(w * 0.82))}</span>`;
export const logo = () => `<span class="logo"><svg width="30" height="30" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="7" fill="currentColor"/><path class="mark" d="M27 10H15l-1.500 10Q24 15.500 27 23q1 8-8 8-5 0-7-3.500" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="square"/></svg>APST</span>`;

const draw=(p,s=22,c='currentColor')=>`<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const P={home:'<path d="M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4Z"/>',chat:'<path d="M4 5 H20 V16 H11 L6 20 V16 H4Z"/>',cards:'<rect x="3" y="8" width="13" height="12" rx="2"/><path d="M8 4 H19 Q21 4 21 6 V15"/>',quiz:'<path d="M4 7 L6 9 L9 5 M4 16 L6 18 L9 14 M13 7 H20 M13 16 H20"/>',frq:'<path d="M5 20 L6 15 L16 5 L19 8 L9 18Z M13 20 H20"/>',book:'<path d="M12 6 Q8 4 3 5 V18 Q8 17 12 19 Q16 17 21 18 V5 Q16 4 12 6Z M12 6 V19"/>',up:'<path d="M12 19 V5 M6 11 L12 5 L18 11"/>',ok:'<path d="M5 12 L10 17 L19 7"/>',no:'<path d="M6 6 L18 18 M18 6 L6 18"/>',ar:'<path d="M5 12 H19 M13 6 L19 12 L13 18"/>',plus:'<path d="M12 5 V19 M5 12 H19"/>',img:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 17 L10 11 L14 15 L17 12 L21 16"/>',menu:'<path d="M4 7 H20 M4 12 H20 M4 17 H20"/>',trash:'<path d="M5 7 H19 M9 7 V4 H15 V7 M7 7 L8 20 H16 L17 7"/>',list:'<path d="M8 6 H20 M8 12 H20 M8 18 H20 M4 6 H4.1 M4 12 H4.1 M4 18 H4.1"/>',back:'<path d="M19 12 H5 M11 6 L5 12 L11 18"/>'};
export const icon=(n,s,c)=>draw(P[n],s,c);
// Electron transport chain, used on the landing page
export const etc=()=>{return `<svg role="img" aria-label="Diagram: complexes I, III and IV pump protons out of the matrix, and they flow back through ATP synthase to make ATP" viewBox="0 0 560 252" font-family="Source Sans 3 Variable,sans-serif" font-weight="600"><rect width="560" height="252" rx="4" fill="#f0f4f2"/><rect y="104" width="560" height="60" fill="#c5ddd1"/><rect y="104" width="560" height="7" fill="#5f9c80"/><rect y="157" width="560" height="7" fill="#5f9c80"/><text x="18" y="28" font-size="14" fill="#1c4a37">Intermembrane space (high H⁺)</text><text x="18" y="240" font-size="14" fill="#1c4a37">Matrix (low H⁺)</text>
${[['I',70],['II',152],['III',234],['IV',316]].map(([t,x])=>t=='II'?`<rect x="${x-24}" y="128" width="48" height="48" rx="5" fill="#1c5f45"/><text x="${x}" y="158" font-size="17" text-anchor="middle" fill="#fff">II</text>`:`<rect x="${x-28}" y="92" width="56" height="84" rx="6" fill="#1c5f45"/><text x="${x}" y="141" font-size="17" text-anchor="middle" fill="#fff">${t}</text><path d="M${x} 88 V64 M${x-7} 71 L${x} 63 L${x+7} 71" stroke="#17191c" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x}" cy="48" r="12" fill="#f2c94c"/><text x="${x}" y="52" font-size="11" text-anchor="middle" fill="#17191c">H⁺</text>`).join('')}
<path d="M452 88 h44 v84 h-44Z" fill="#8f4312"/><circle cx="474" cy="190" r="30" fill="#8f4312"/><path d="M474 72 V166 M467 158 L474 167 L481 158" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="474" cy="56" r="12" fill="#f2c94c"/><text x="474" y="60" font-size="11" text-anchor="middle" fill="#17191c">H⁺</text><text x="474" y="196" font-size="15" text-anchor="middle" fill="#fff">ATP</text><text x="474" y="240" font-size="14" text-anchor="middle" fill="#6e330c">ATP synthase</text><text x="70" y="204" font-size="14" text-anchor="middle" fill="#1c4a37">NADH</text><text x="152" y="204" font-size="14" text-anchor="middle" fill="#1c4a37">FADH₂</text><text x="316" y="204" font-size="14" text-anchor="middle" fill="#1c4a37">O₂ → H₂O</text></svg>`};
