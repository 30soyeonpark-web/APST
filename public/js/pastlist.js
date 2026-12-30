// Every AP question the College Board has posted for free: the last three years of free-response questions, plus the
// sample exam in each course guide. The questions themselves are the College Board's copyright and are never copied here.
// Each line is ours: page in the question PDF | page in the scoring PDF | APST topics | what it's about, in our own words.
import { COURSES } from './syllabus.js';

export const SAMPLE = 1; // the "year" of a course guide's sample exam
const FILES = 'https://apcentral.collegeboard.org/media/pdf/';
// Question types in exam order: [name, points, suggested minutes]
const long = 'Experiment results', env = [['Design an investigation', 10, 22], ['Analyze a problem', 10, 22], ['Analyze a problem with math', 10, 22]];
const phys = [['Mathematical routines', 10, 25], ['Translation between representations', 12, 30], ['Experimental design', 10, 25], ['Qualitative/quantitative translation', 8, 20]], lab = phys[2], quant = phys[3];
const old = ['Older exam question', 15, 15], psych = [['Article analysis (AAQ)', 7, 25], ['Evidence-based (EBQ)', 7, 45]];
const TYPES = {
  bio: [[long, 9, 25], [`${long} with a graph`, 9, 25], ['Scientific investigation', 4, 10], ['Conceptual analysis', 4, 10], ['Model or visual', 4, 10], ['Analyze data', 4, 10]],
  chem: [...Array(3).fill(['Long answer', 10, 23]), ...Array(4).fill(['Short answer', 4, 9])],
  env, psy: psych, phy: phys, phy2: phys, phycm: phys, phyem: phys,
};
const OLD = 'From the older exam, so the points and time are different from today’s exam. The science is the same.';

function year(k, y, file, lines, { set = 0, types = TYPES[k], note } = {}) {
  const tail = set ? `-set-${set}` : '', yy = String(y).slice(2), group = `${y}${set ? `, Set ${set}` : ''}`;
  return lines.map((line, i) => {
    const [page, keyPage, topics, about] = line.split('|'), [type, points, min] = types[i], n = i + 1;
    return { id: `${k}-${yy}${set ? `s${set}` : ''}-${n}`, year: y, group, label: `${group}, Question ${n}`, kind: 'frq', type, points, min, about, topics: topics.split(' '), page: Number(page), keyPage: Number(keyPage), open: `${FILES}ap${yy}-frq-${file}${tail}.pdf#page=${page}`, key: `${FILES}ap${yy}-sg-${file}${tail}.pdf#page=${keyPage}`, sample: `${FILES}ap${yy}-apc-${file}-q${n}${tail}.pdf`, note };
  });
}
// The sample exam in the course guide. Multiple choice: "page topic answer". Free response: page | key page | topics | about | type.
function guide(k, file, keyPage, mcq, frq) {
  const pdf = `${FILES}ap-${file}-course-and-exam-description.pdf#page=`, s = COURSES.find((c) => c.id === k), name = Object.fromEntries(s.units.flatMap((u) => u.topics.map((t) => [t.id, t.title]))), base = { year: SAMPLE, page: 0 };
  return [
    ...mcq.trim().split(/\s*,\s*/).map((line, i) => { const [page, topic, answer] = line.split(' '); return { ...base, id: `${k}-ex-m${i + 1}`, group: 'Sample exam, multiple choice', label: `Sample exam, Question ${i + 1}`, kind: 'mcq', type: 'Multiple choice', points: 1, min: 0, about: name[topic], topics: [topic], answer, page: Number(page), keyPage, open: pdf + page, key: pdf + keyPage }; }),
    ...frq.map((line, i) => { const [page, kp, topics, about, t] = line.split('|'), [type, points, min] = TYPES[k][t ? Number(t) - 1 : i]; return { ...base, id: `${k}-ex-f${i + 1}`, group: 'Sample exam, free response', label: `Sample exam, Free response ${i + 1}`, kind: 'frq', type, points, min, about, topics: topics.split(' '), page: Number(page), keyPage: Number(kp), open: pdf + page, key: pdf + kp }; }),
  ];
}

const RAW = {
  bio: [
    ...year('bio', 2026, 'biology', [
      '3|2|4.2 4.3 1.6|Signals that make leaf pores close, with and without a working receptor',
      '6|5|6.5 6.4 5.1|How small RNAs turn down gene expression in mice',
      '8|8|3.5 3.2|What cyanide from bacteria does to a cell’s ATP',
      '10|10|5.1 5.2|Chromosome mistakes in meiosis, and cells with three sets',
      '12|12|7.2 7.10|Lizard toe pads before and after big storms',
      '14|14|8.7 8.6|Birds of prey in protected land and in farmland']),
    ...year('bio', 2025, 'biology', [
      '3|2|6.4 2.1|How new proteins get into the endoplasmic reticulum',
      '5|5|4.2 4.3 2.3|How male moths respond to a female’s pheromones',
      '7|8|8.6 8.7|Invasive grass, wildfires and the saguaro cactus',
      '8|9|7.10 7.4 8.7|New species after land split an ocean in two',
      '9|10|3.1 3.2|Enzymes in a pathway that builds an amino acid',
      '10|11|5.1 6.7|A fruit fly gene that helps chromosomes separate correctly']),
    ...year('bio', 2024, 'biology', [
      '5|2|5.1 5.2 4.5|What lowers crossing over near a yeast chromosome’s centromere',
      '8|5|3.5 3.3 1.3|Temperature and respiration in toad liver cells',
      '9|7|2.6 2.5|Do red blood cells take in less glucose as they age?',
      '10|8|8.7 8.5 8.6|An invasive oat, aphids and native grass in California',
      '11|9|7.10 7.9 6.3|How cod got their antifreeze genes',
      '13|11|6.4|How fast ribosomes read different codons']),
    ...guide('bio', 'biology', 223, '211 4.1 A, 211 5.1 B, 211 6.6 D, 212 8.3 B, 212 8.3 C, 213 8.3 A, 213 8.2 D, 213 3.2 D, 214 7.6 D, 214 2.7 C, 215 6.3 B, 215 1.3 C, 215 7.10 B, 216 4.4 A, 216 3.4 B', [
      '217|226|7.2 6.7 7.4 1.7|Mosquitoes that insect sprays no longer kill|1',
      '220|229|4.2 4.3 4.6|A chemical that makes cancer cells divide|2',
      '222|232|7.9 7.10|A family tree of mollusks|5']),
  ],
  chem: [
    ...year('chem', 2026, 'chemistry', [
      '3|2|1.5 1.7 6.4 7.11|Dissolving potassium chloride: ion size, heat and solubility',
      '5|4|2.7 4.9 5.3 9.9 9.11|Chromate and dichromate: shape, redox, metal plating and reaction rate',
      '9|6|8.3 8.5 7.4|Nitrous acid: pH, equilibrium and a titration',
      '12|8|2.2 7.4 9.3|Phosphorus gas: bond length, Kp and when the reaction is favorable',
      '13|9|2.1 2.7 3.1|Bond polarity, bond angles and boiling points',
      '14|10|3.13 3.7 3.8|Finding a concentration from absorbed light',
      '16|11|6.8 4.5 2.3|Sodium oxide: enthalpy of formation, heat released and lattice energy']),
    ...year('chem', 2025, 'chemistry', [
      '3|2|1.2 8.2 7.11 8.11|Magnesium: isotopes, pH and whether a solid forms',
      '6|4|1.3 8.5 5.2 3.10|Vitamin C: formula, titration and reaction rate',
      '8|6|2.5 6.4 6.9 7.4 9.3|White phosphorus: Lewis diagram, heat, Hess’s law and equilibrium',
      '11|8|2.7 3.1 6.5|Hydrogen bonding, and the heat of a phase change',
      '12|9|2.7 3.1 3.4|Molecule shape, London dispersion forces and gas pressure',
      '13|10|9.8 9.9 4.9|A zinc and aluminum galvanic cell',
      '15|11|8.3 5.7 5.11|A weak base, Ka and Kb, and spotting a catalyst']),
    ...year('chem', 2024, 'chemistry', [
      '5|2|8.5 8.6 6.4|Lactic acid: a titration curve, then the heat of the reaction',
      '9|4|4.5 5.5 9.3 8.9|Maleic acid and baking soda: limiting reactant, entropy and a buffer',
      '12|6|2.4 4.9 9.8 9.11|Silver jewelry: alloys, tarnish and electroplating',
      '15|7|6.4 6.3|Specific heat of a metal cube',
      '17|8|7.3 7.8 7.9|Hydrogen and iodine: K, Q and shifts in equilibrium',
      '19|9|5.3 5.2 2.5|A second-order reaction, and a Lewis diagram',
      '21|10|3.7 3.9|Making a salt solution for chromatography']),
    ...guide('chem', 'chemistry', 223, '216 1.5 C, 216 2.7 C, 217 3.9 C, 217 4.5 C, 218 4.6 A, 218 5.1 D, 219 6.4 B, 219 7.7 D, 219 7.9 B, 220 7.12 C, 220 8.1 C, 220 9.9 B, 220 4.2 A, 221 3.4 C, 221 5.2 B', [
      '221|225|1.6|Reading a photoelectron spectrum|4',
      '222|227|4.5 4.7 2.7 9.3|Sulfur: burning it, gas volume, molecule shape and entropy|1']),
  ],
  env: [
    ...year('env', 2026, 'environmental-science', [
      '3|2|9.5 9.6 3.1 2.1|Climate change, mountain birds and coral bleaching',
      '6|5|6.2 6.5 8.5 5.15|US energy use since 1950, and nutrient pollution',
      '8|8|9.9 9.10 1.10 3.8|Saving the ocelots of Texas']),
    ...year('env', 2025, 'environmental-science', [
      '3|2|9.8 3.2 1.11 2.1|Nonnative yard plants, insects and chickadees',
      '6|4|4.9 1.2 5.13 5.17|El Niño, floods, droughts and forest fires',
      '9|7|7.1 7.6 7.7 6.13|Air pollution, gas mileage and saving energy at school'], { set: 1 }),
    ...year('env', 2025, 'environmental-science', [
      '3|2|9.5 8.4 2.2|Rising seas, shore birds and wetlands',
      '5|5|4.1 1.2 9.10 5.6|The Serengeti: plates, grassland, a new highway and pests',
      '8|8|5.9 6.5 7.8 3.8|A surface mine and a coal power plant'], { set: 2 }),
    ...year('env', 2024, 'environmental-science', [
      '2|2|8.1 8.2|Oxygen levels in a polluted stream',
      '4|5|5.7 3.3 3.2 5.15|Meat, insects as food, and protecting streams and soil',
      '6|8|6.6 6.5 8.6 9.4|Nuclear power, natural gas and planting trees'], { set: 1 }),
    ...year('env', 2024, 'environmental-science', [
      '2|2|2.7 5.2 2.2|How a forest grows back, and what clearcutting does to a lake',
      '4|4|5.7 5.10 9.10|Land use since 1700, overgrazing and bringing back bobcats',
      '6|7|5.5 5.17 6.9 1.2|Drought, forest fires and a shrinking reservoir'], { set: 2 }),
    ...guide('env', 'environmental-science', 242, '235 3.9 C, 235 7.4 A, 236 1.9 C, 236 1.10 C, 236 2.6 D, 237 8.9 B, 237 9.5 B, 237 9.5 C, 237 5.6 C, 238 4.1 D, 238 6.6 D, 238 6.6 A, 239 6.6 B, 239 2.3 B, 240 4.9 D', [
      '240|245|9.4 9.5 9.7 9.3|Arctic and global temperatures since 1900|2',
      '241|249|4.3 5.4 8.10 5.12|Turning a lawn into a vegetable garden|3']),
  ],
  psy: [
    ...year('psy', 2026, 'psychology', [
      '3|2|4.7 5.1 0.7|Does missing a phone call make students anxious?',
      '6|7|2.4 2.6 0.7|What helps you remember something you just learned?']),
    ...year('psy', 2025, 'psychology', [
      '3|2|2.7 2.6 0.7|How false details change what people remember from a video',
      '6|8|4.3 0.7|Do people do better when others are around?'], { set: 1 }),
    ...year('psy', 2025, 'psychology', [
      '3|2|4.7 3.7 0.7|Do dogs react when a person cries?',
      '6|9|4.3 0.7|What makes people more likely to help in an emergency?'], { set: 2 }),
    ...[[1, ['2|2|3.4 3.6 2.4 1.6 1.4|A boy at a science museum: apply seven terms', '3|5|2.6 4.6 4.5 0.2|Does the color of the paper change what students remember?']], [2, ['2|2|2.1 4.6 4.3 2.7 4.1|A championship basketball game: apply seven terms', '3|5|4.7 4.5 5.1 2.8 0.2|Do motivational statements lower test anxiety?']]].flatMap(([set, lines]) => year('psy', 2024, 'psychology', lines, { set, types: [['Older: concept application', 7, 25], ['Older: research design', 7, 25]], note: 'From the older exam. Use it to practice terms and research methods. Today’s exam asks an AAQ and an EBQ.' })),
    ...guide('psy', 'psychology', 175, '158 3.7 B, 159 5.4 D, 159 3.6 B, 160 2.4 D, 160 2.2 B, 160 2.2 C, 161 2.2 C, 161 1.6 C, 161 3.8 B, 161 5.4 A, 162 3.1 B, 162 4.2 C, 163 4.2 A, 163 4.2 C, 163 3.4 A, 164 5.5 C, 164 2.2 C, 165 3.4 A, 165 1.1 B, 165 1.1 B, 166 1.1 D', [
      '166|176|2.3 3.4 0.7|Does a daily multivitamin protect memory as people age?',
      '169|181|1.5 0.7|Should schools start later in the morning?']),
  ],
  phy: [
    ...year('phy', 2026, 'physics-1', [
      '3|2|1.5 8.4|Water from a fountain: projectile motion and flow rate',
      '5|6|4.3 4.1 2.1 3.1|Two disks collide: momentum arrows and position graphs',
      '8|10|2.7 3.4 3.2|Measuring friction on a sliding block',
      '11|14|6.2 6.1 5.4|Pulling strings to spin two toys']),
    ...year('phy', 2025, 'physics-1', [
      '3|2|4.3 4.4 3.1|A block drops onto a moving cart',
      '5|5|3.4 3.3 2.8|A block slides down a ramp into a spring',
      '8|8|5.3 5.5|Balancing a meterstick',
      '11|13|8.3 2.5|A block let go underwater, in fresh water and salt water']),
    ...year('phy', 2024, 'physics-1', [
      '4|2|3.4 2.9 2.2|A block on a curved track: energy charts and forces',
      '7|4|2.8 7.3 4.2|Finding a spring constant, then a cart on a spring',
      '11|8|5.3 5.5 5.6|A beam held up by a string',
      '14|11|7.2 3.2 2.6|A pendulum on Earth and on another planet',
      '16|13|4.4 4.3 2.1|Two blocks collide'], { types: [['Older: short answer', 7, 13], [lab[0], 12, 25], [quant[0], 12, 25], ['Older: paragraph', 7, 13], ['Older: short answer', 7, 13]], note: OLD }),
    ...guide('phy', 'physics-1', 201, '183 2.4 B, 184 2.5 D, 185 3.2 B, 185 1.3 B, 186 1.3 C, 186 5.3 B, 187 7.4 B, 188 8.3 A, 188 4.3 D, 189 3.4 A, 190 4.1 B, 190 7.2 D, 191 2.9 D, 192 6.3 B, 192 8.4 A', [
      '193|203|5.3 5.6 2.5|A disk rolls down a ramp',
      '195|205|7.2 7.3 7.4 2.8|A block moves back and forth on a spring',
      '197|208|8.2 8.4|Finding a liquid’s density, then water leaving a hole',
      '200|210|4.1 4.3|A collision when one block is much heavier']),
  ],
  phy2: [
    ...year('phy2', 2026, 'physics-2', [
      '3|2|9.1 9.2 9.5 9.3|Heating a gas with a small sphere inside',
      '5|4|15.3 15.1 15.2|An atom’s energy levels and the photons it gives off',
      '7|6|12.2 10.5|Measuring a magnetic field with moving charges',
      '10|9|10.5 10.7 10.4|A charge moves across equipotential lines']),
    ...year('phy2', 2025, 'physics-2', [
      '3|2|12.3 12.1 12.4|Magnetic fields and forces from long wires',
      '6|4|9.2 9.4 9.1|Gas under a piston in a water bath',
      '8|8|11.8 10.6 11.3|Measuring a time constant and a capacitance',
      '11|11|14.8|Bright bands from two slits']),
    ...year('phy2', 2024, 'physics-2', [
      '5|2|15.5 15.1|The photoelectric effect with two metals',
      '7|5|9.2 9.5|Counting gas molecules, and how well a wall conducts heat',
      '11|9|11.5 11.4 11.6|A battery and four resistors',
      '14|13|12.2 10.7 10.3|Two charged particles in a magnetic field'], { types: [['Older: paragraph', 10, 20], [lab[0], 12, 25], [quant[0], 12, 25], ['Older: short answer', 10, 20]], note: OLD }),
    ...guide('phy2', 'physics-2', 210, '195 9.1 A, 195 14.5 B, 196 10.6 D, 196 15.7 A, 197 13.4 C, 197 10.5 C, 198 11.4 B, 198 11.8 C, 199 9.5 B, 199 12.3 C, 200 15.4 D, 200 12.4 B, 201 14.6 A, 202 11.8 C, 202 13.3 A', [
      '203|211|12.4 11.4 12.3|A wire loop in a growing magnetic field',
      '205|213|13.3 14.2 14.3|Light leaves a curved piece of glass',
      '207|215|11.3 11.5 11.2|Is this resistor ohmic?',
      '209|217|15.5 15.1|Light knocks electrons out of a metal']),
  ],
  phycm: [
    ...year('phycm', 2026, 'physics-c-mech', [
      '3|2|2.9 2.5 2.7|A cube stuck to the wall of a sliding box',
      '5|4|4.3 1.5 2.1|A projectile breaks into two pieces',
      '8|7|3.4 2.8 2.7|Measuring friction and a spring constant',
      '11|10|6.2 6.1 5.3|Turning a wheel with a short or long crank']),
    ...year('phycm', 2025, 'physics-c-mech', [
      '3|2|4.3 4.2 4.4|Two blocks collide and stick: momentum and impulse',
      '5|4|7.4 7.3 2.8|A block between two springs',
      '9|7|3.4 2.7 3.2|Measuring g with a swinging box, then friction',
      '12|10|6.5 6.1 3.4|A disk and a ring roll up a ramp']),
    ...year('phycm', 2024, 'physics-c-mech', [
      '5|2|3.4 4.4 2.10|A spring launches a block across a rough patch into another block',
      '9|7|2.9 2.5|A falling cylinder with air drag',
      '13|11|5.5 5.3 5.4 5.6|A leaning rod held by a string'], { set: 1, types: [old, old, old], note: OLD }),
    ...year('phycm', 2024, 'physics-c-mech', [
      '5|2|3.4 4.4 7.4|A block slides down a ramp, hits a block, then a spring',
      '9|6|2.9 2.5|A falling sphere with air drag',
      '13|10|5.5 5.3 5.4 5.6|A disk with a lump of clay, held by a string'], { set: 2, types: [old, old, old], note: OLD }),
    ...guide('phycm', 'physics-c-mechanics', 193, '177 3.4 D, 178 1.3 C, 178 4.2 B, 178 6.4 D, 179 7.2 B, 180 2.4 B, 180 2.7 B, 181 3.4 C, 182 5.3 B, 182 5.6 D, 183 3.2 D, 184 7.3 A, 185 6.6 D, 185 6.3 C, 186 4.2 C', [
      '187|194|3.3 3.4 3.1|Force and speed from a potential energy graph',
      '188|196|2.7 2.10 2.2|Two race cars go around a curve',
      '190|199|4.2 4.4 3.4|Carts, a spring and an impulse',
      '192|201|5.4 5.6 6.1 3.4|Which shape rolls down a ramp first?']),
  ],
  phyem: [
    ...year('phyem', 2026, 'physics-c-em', [
      '3|2|12.4 12.3 12.2|The magnetic field in and around two thick wires',
      '5|4|8.4 9.2|Electric field and potential from two charged rods',
      '8|7|13.6 13.5 13.4|Measuring an inductor’s inductance',
      '11|9|13.2 13.1|A loop in a changing magnetic field']),
    ...year('phyem', 2025, 'physics-c-em', [
      '3|2|8.6 9.2 10.3 10.4|A capacitor made of two tubes',
      '5|4|13.2 13.1 11.4|A loop spins in a magnetic field',
      '7|6|11.3|Measuring resistivity',
      '9|8|12.2 12.4|Charges move near two long wires']),
    ...year('phyem', 2024, 'physics-c-em', [
      '5|2|9.2 9.1 8.1|A positive rod and a negative sphere: reading equipotential lines',
      '10|7|13.5 11.5|Two resistors in parallel, measured with an inductor',
      '13|10|13.1 13.2 13.3|Pulling a rectangular loop through magnetic fields'], { set: 1, types: [old, old, old], note: OLD }),
    ...year('phyem', 2024, 'physics-c-em', [
      '5|2|9.2 9.1 8.1|A negative rod and a positive sphere: reading equipotential lines',
      '10|7|13.5 11.5|Two resistors in series, measured with an inductor',
      '13|10|13.1 13.2 13.3|Pulling a square loop through magnetic fields'], { set: 2, types: [old, old, old], note: OLD }),
    ...guide('phyem', 'physics-c-electricity-and-magnetism', 168, '151 13.2 D, 151 11.4 A, 152 8.1 B, 153 12.4 C, 153 9.2 B, 154 10.4 C, 154 13.5 D, 155 9.3 B, 155 8.6 A, 156 11.7 D, 156 13.2 D, 157 8.5 B, 158 12.3 A, 158 11.5 C, 159 8.3 B', [
      '160|169|9.2 9.3 8.4|A charged ring and a small sphere',
      '162|171|13.1 13.2 12.4|A small loop moves through a solenoid',
      '164|173|12.3 12.4|The force between two wires',
      '166|175|11.8 11.7 10.3|A capacitor charged by a steady current']),
  ],
};
export const PAST = Object.fromEntries(Object.entries(RAW).map(([k, list]) => [k, list.map((q) => ({ ...q, units: [...new Set(q.topics.map((t) => Number(t.split('.')[0])))] }))]));
