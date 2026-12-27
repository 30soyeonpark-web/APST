// The look of each course, and the first flashcards. Units, topics and exam facts are in syllabus.js.
import { COURSES } from './syllabus.js';

const LOOK = {
  bio: { color: '#1c5f45', pastel: '#8fcdab', soft: '#e6f1eb', blurb: 'From molecules to ecosystems' },
  chem: { color: '#4a3580', pastel: '#b7a5e6', soft: '#edeaf5', blurb: 'Matter, energy and reactions' },
  env: { color: '#12566e', pastel: '#8cc6e0', soft: '#e4eff3', blurb: 'Natural systems and how we change them' },
  psy: { color: '#8a2f4d', pastel: '#f0a6bc', soft: '#f6e9ed', blurb: 'Mind, brain and behavior' },
  phy: { color: '#8f4312', pastel: '#f6bd90', soft: '#f7ebe2', blurb: 'Motion, forces, energy and fluids. Uses algebra' },
  phy2: { color: '#6d5200', pastel: '#f0cf7c', soft: '#f8f0dc', blurb: 'Heat, electricity, magnetism, light and modern physics. Uses algebra' },
  phycm: { color: '#8a3322', pastel: '#f2ab98', soft: '#f8e8e4', blurb: 'Motion, forces, energy and rotation. Uses calculus' },
  phyem: { color: '#5c4a3a', pastel: '#d9bfa4', soft: '#f3ece5', blurb: 'Electric and magnetic fields and circuits. Uses calculus' },
};
export const SUBJECTS = Object.fromEntries(COURSES.map((c) => [c.id, { ...c, ...LOOK[c.id] }]));
export const PHYSICS = ['phy', 'phy2', 'phycm', 'phyem'];

// [unit, term, definition]
export const CARDS = {
  bio: [
    [1, 'Hydrogen bond', 'A weak attraction between a partly positive hydrogen and a partly negative atom, usually O or N. It gives water its cohesion and high specific heat.'],
    [2, 'Water potential', 'The tendency of water to move, Ψ = Ψₛ + Ψₚ. Water moves from higher to lower water potential.'],
    [3, 'Active site', 'The pocket on an enzyme where the substrate binds. Its shape and charge make the enzyme specific.'],
    [3, 'Chemiosmosis', 'H⁺ ions move down their gradient across a membrane, and that flow powers ATP synthase to make ATP.'],
    [4, 'Signal transduction', 'The relay that turns a signal at a receptor into a response in the cell, often amplified by a phosphorylation cascade.'],
    [5, 'Independent assortment', 'Homologous pairs line up randomly in metaphase I, so genes on different chromosomes are inherited independently.'],
    [6, 'Operon', 'A group of bacterial genes controlled by one promoter and operator, so they are switched on or off together.'],
    [7, 'Genetic drift', 'Random change in allele frequencies. It has the strongest effect in small populations.'],
  ],
  chem: [
    [1, 'First ionization energy', 'The energy needed to remove the outermost electron from a gaseous atom. It generally rises across a period and falls down a group.'],
    [2, 'Lattice energy', 'The strength of attraction in an ionic solid. It grows with larger ion charges and smaller ion radii.'],
    [3, 'London dispersion forces', 'Attractions between temporary dipoles. They exist in every substance and grow with the number of electrons.'],
    [4, 'Limiting reactant', 'The reactant that runs out first and sets the maximum amount of product.'],
    [5, 'Rate-determining step', 'The slowest elementary step in a mechanism. It limits the overall rate.'],
    [6, 'Enthalpy of formation', 'The enthalpy change when one mole of a compound forms from its elements in their standard states.'],
    [7, 'Reaction quotient Q', 'The same ratio as K, using current concentrations. If Q < K, the reaction proceeds toward products.'],
    [8, 'Buffer', 'A mix of a weak acid and its conjugate base that resists pH change when small amounts of acid or base are added.'],
  ],
  env: [
    [1, '10% rule', 'On average, about 10% of the energy at one trophic level reaches the next. The rest is mostly lost as heat.'],
    [2, 'Ecosystem services', 'Benefits people get from ecosystems, grouped as provisioning, regulating, cultural and supporting.'],
    [3, 'Carrying capacity', 'The largest population an environment can support over time with its available resources.'],
    [4, 'Coriolis effect', 'The apparent deflection of moving air and water caused by Earth’s rotation: right in the Northern Hemisphere, left in the Southern.'],
    [5, 'Tragedy of the commons', 'Individuals acting in their own interest overuse a shared resource until it is depleted.'],
    [7, 'Photochemical smog', 'Smog formed when NOₓ and volatile organic compounds react in sunlight, producing ground-level ozone.'],
    [8, 'Eutrophication', 'Extra nutrients cause algal blooms. When the algae die, decomposers use up dissolved oxygen and aquatic life can die.'],
    [9, 'Ocean acidification', 'Oceans absorb CO₂, which forms carbonic acid and lowers pH, making it harder for organisms to build carbonate shells.'],
  ],
  psy: [
    [1, 'Action potential', 'A brief electrical charge that travels down an axon once the neuron reaches threshold. It is all-or-none.'],
    [1, 'Agonist', 'A substance that increases a neurotransmitter’s effect, for example by mimicking it at the receptor.'],
    [2, 'Availability heuristic', 'Judging how likely something is by how easily examples come to mind.'],
    [2, 'Retroactive interference', 'New learning makes it harder to recall older information.'],
    [3, 'Negative reinforcement', 'Removing something unpleasant to make a behavior more likely. It is not punishment.'],
    [3, 'Object permanence', 'Knowing that things still exist when out of sight. Piaget placed it in the sensorimotor stage.'],
    [4, 'Fundamental attribution error', 'Overestimating personality and underestimating the situation when explaining other people’s behavior.'],
    [5, 'Diathesis-stress model', 'Disorders develop when a predisposition combines with stressful conditions.'],
  ],
  phy: [
    [1, 'Displacement', 'Change in position, a vector from start to finish. It can be zero even when the distance travelled is large.'],
    [2, 'Newton’s third law', 'When A pushes on B, B pushes back on A with an equal and opposite force. The two forces act on different objects.'],
    [2, 'Centripetal force', 'The net force toward the center of a circular path, F = mv²/r. It is not a new force; gravity, tension or friction can provide it.'],
    [3, 'Work–energy theorem', 'The net work done on an object equals its change in kinetic energy.'],
    [4, 'Impulse', 'Average force multiplied by time. It equals the change in momentum.'],
    [5, 'Rotational inertia', 'Resistance to changes in rotation. It is larger when mass sits farther from the axis.'],
    [7, 'Period of a spring–mass system', 'T = 2π√(m/k). It does not depend on amplitude.'],
    [8, 'Buoyant force', 'The upward force on an object in a fluid, equal to the weight of the fluid it displaces.'],
  ],
};
