// Courses, units and starter material.
// Unit names, multiple-choice weightings and 2027 exam dates were checked against
// apcentral.collegeboard.org and apstudents.collegeboard.org on 26 December 2026.
// Update `exam` every autumn when the College Board posts the next calendar.

export const SUBJECTS = {
  bio: {
    name: 'AP Biology', short: 'Biology', color: '#1c5f45', pastel: '#8fcdab', soft: '#e6f1eb', exam: '2027-05-03',
    blurb: 'From molecules to ecosystems.', ask: 'How do enzymes lower activation energy?',
    units: [['Chemistry of Life', '8–11%'], ['Cells', '10–13%'], ['Cellular Energetics', '12–16%'], ['Cell Communication and Cell Cycle', '10–15%'], ['Heredity', '8–11%'], ['Gene Expression and Regulation', '12–16%'], ['Natural Selection', '13–20%'], ['Ecology', '10–15%']],
  },
  chem: {
    name: 'AP Chemistry', short: 'Chemistry', color: '#4a3580', pastel: '#b7a5e6', soft: '#edeaf5', exam: '2027-05-06',
    blurb: 'Matter, energy and the reactions that reshape them.', ask: 'Why is water polar?',
    units: [['Atomic Structure and Properties', '7–9%'], ['Compound Structure and Properties', '7–9%'], ['Properties of Substances and Mixtures', '18–22%'], ['Chemical Reactions', '7–9%'], ['Kinetics', '7–9%'], ['Thermochemistry', '7–9%'], ['Equilibrium', '7–9%'], ['Acids and Bases', '11–15%'], ['Thermodynamics and Electrochemistry', '7–9%']],
  },
  env: {
    name: 'AP Environmental Science', short: 'Environmental', color: '#12566e', pastel: '#8cc6e0', soft: '#e4eff3', exam: '2027-05-13',
    blurb: 'How natural systems work, and how we change them.', ask: 'What causes algal blooms?',
    units: [['The Living World: Ecosystems', '6–8%'], ['The Living World: Biodiversity', '6–8%'], ['Populations', '10–15%'], ['Earth Systems and Resources', '10–15%'], ['Land and Water Use', '10–15%'], ['Energy Resources and Consumption', '10–15%'], ['Atmospheric Pollution', '7–10%'], ['Aquatic and Terrestrial Pollution', '7–10%'], ['Global Change', '15–20%']],
  },
  psy: {
    name: 'AP Psychology', short: 'Psychology', color: '#8a2f4d', pastel: '#f0a6bc', soft: '#f6e9ed', exam: '2027-05-14',
    blurb: 'The science of mind, brain and behavior.', ask: 'What’s negative reinforcement?',
    units: [['Biological Bases of Behavior', '15–25%'], ['Cognition', '15–25%'], ['Development and Learning', '15–25%'], ['Social Psychology and Personality', '15–25%'], ['Mental and Physical Health', '15–25%']],
  },
  phy: {
    name: 'AP Physics 1', short: 'Physics', color: '#8f4312', pastel: '#f6bd90', soft: '#f7ebe2', exam: '2027-05-05',
    blurb: 'The rules of motion, forces and energy.', ask: 'Why do satellites stay up?',
    units: [['Kinematics', '10–15%'], ['Force and Translational Dynamics', '18–23%'], ['Work, Energy, and Power', '18–23%'], ['Linear Momentum', '10–15%'], ['Torque and Rotational Dynamics', '10–15%'], ['Energy and Momentum of Rotating Systems', '5–8%'], ['Oscillations', '5–8%'], ['Fluids', '10–15%']],
  },
};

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

// [unit, question, [correct, wrong, wrong, wrong], why]
export const QUIZ = {
  bio: [
    [3, 'Cyanide blocks Complex IV. What happens in the mitochondrion?', ['The proton gradient weakens because H⁺ pumping stops', 'Glycolysis stops because the cell has no glucose', 'ATP synthase starts passing electrons to oxygen', 'NADH is oxidized faster by Complex I'], 'With Complex IV blocked, electrons back up the chain. NADH can’t unload, proton pumping stops, and the gradient that drives ATP synthase fades.'],
    [2, 'A plant cell is placed in pure water. Which change happens first?', ['Water enters and turgor pressure rises', 'Water leaves and the cell plasmolyzes', 'Solutes leave by osmosis', 'The cell bursts like an animal cell'], 'Pure water has the higher water potential, so water moves in. The cell wall pushes back, which raises pressure instead of letting the cell burst.'],
    [6, 'A mutation prevents the lac repressor from binding the operator. What is the result?', ['The lac genes can be transcribed even without lactose', 'The lac genes can never be transcribed', 'RNA polymerase can no longer bind the promoter', 'Lactose is no longer broken down'], 'The repressor normally blocks transcription when lactose is absent. If it can’t bind, nothing blocks RNA polymerase.'],
    [7, 'In a population at Hardy–Weinberg equilibrium, q = 0.3. What fraction is heterozygous?', ['0.42', '0.09', '0.49', '0.21'], 'p = 0.7, so 2pq = 2(0.7)(0.3) = 0.42. The value 0.09 is q² and 0.49 is p².'],
    [8, 'Which change would most directly slow a population’s growth as density rises?', ['Competition for a limited food supply', 'A hard freeze', 'A volcanic eruption', 'An unusually wet spring'], 'Competition is density-dependent: it gets stronger as the population gets denser. The others act regardless of density.'],
  ],
  chem: [
    [3, 'Which has the highest boiling point?', ['H₂O', 'H₂S', 'CH₄', 'HCl'], 'Water molecules form hydrogen bonds with each other, which are stronger than the dipole–dipole and dispersion forces in the others.'],
    [5, 'Doubling [A] makes the rate four times larger. What is the order in A?', ['Second order', 'First order', 'Zero order', 'Fourth order'], 'Rate ∝ [A]ⁿ, and 2ⁿ = 4 gives n = 2.'],
    [7, 'N₂ + 3H₂ ⇌ 2NH₃ is exothermic. What increases the equilibrium yield of NH₃?', ['Lowering the temperature', 'Raising the temperature', 'Adding a catalyst', 'Increasing the volume'], 'Cooling favors the exothermic direction. A catalyst only reaches equilibrium sooner, and a larger volume favors the side with more gas molecules, the reactants.'],
    [8, 'What is the pH of 0.010 M HCl at 25 °C?', ['2.00', '1.00', '0.010', '12.00'], 'HCl is a strong acid, so [H⁺] = 0.010 M and pH = −log(0.010) = 2.00.'],
    [9, 'A reaction has ΔH > 0 and ΔS > 0. When is it thermodynamically favorable?', ['Only at high temperatures', 'Only at low temperatures', 'At all temperatures', 'At no temperature'], 'ΔG = ΔH − TΔS. With both positive, TΔS has to outgrow ΔH, which needs a high T.'],
  ],
  env: [
    [1, 'Producers in a grassland store 20,000 kcal. About how much reaches secondary consumers?', ['200 kcal', '2,000 kcal', '20 kcal', '18,000 kcal'], 'About 10% passes at each step: 20,000 → 2,000 for primary consumers → 200 for secondary consumers.'],
    [3, 'A country’s population grows 2% per year. About how long will it take to double?', ['35 years', '14 years', '50 years', '140 years'], 'The rule of 70: 70 ÷ 2 = 35 years.'],
    [8, 'Why does dissolved oxygen fall after an algal bloom?', ['Decomposers use oxygen while breaking down dead algae', 'Living algae absorb all of the nitrogen', 'Fertilizer reacts directly with oxygen', 'The water cools and holds less oxygen'], 'The drop comes from decomposition: bacteria respire as they break down the dead algae. Colder water would hold more oxygen.'],
    [7, 'Which pollutant is a secondary pollutant?', ['Ground-level ozone', 'Carbon monoxide', 'Sulfur dioxide', 'Lead'], 'Ozone forms in the air when NOₓ and VOCs react in sunlight. The others are released directly, so they are primary.'],
    [9, 'Which human activity is the largest source of the current rise in atmospheric CO₂?', ['Burning fossil fuels', 'Raising cattle', 'Making refrigerants', 'Flooding rice paddies'], 'Fossil fuel combustion releases the most CO₂. Cattle and rice paddies mainly add methane, and refrigerants add fluorinated gases.'],
  ],
  psy: [
    [3, 'Ana takes an aspirin and her headache stops, so she takes aspirin more often. This is an example of', ['Negative reinforcement', 'Positive reinforcement', 'Negative punishment', 'Classical conditioning'], 'Something unpleasant was removed and the behavior increased, which is negative reinforcement.'],
    [1, 'Damage to Broca’s area would most likely cause difficulty with', ['Producing speech', 'Understanding speech', 'Recognizing faces', 'Forming new memories'], 'Broca’s area, in the left frontal lobe, controls speech production. Understanding speech depends on Wernicke’s area.'],
    [2, 'After news of a plane crash, Leo overestimates the danger of flying. Which heuristic is he using?', ['Availability', 'Representativeness', 'Anchoring', 'Framing'], 'Vivid, recent examples come to mind easily, so the event seems more common than it is.'],
    [4, 'In Asch’s line studies, participants gave wrong answers mainly because', ['They conformed to the group', 'They obeyed an authority figure', 'They could not see the lines', 'They were being punished'], 'The group gave the same wrong answer and many went along with it. Obedience to authority was Milgram’s focus.'],
    [5, 'Which approach helps a client identify and challenge distorted thoughts?', ['Cognitive therapy', 'Psychoanalysis', 'Systematic desensitization', 'Person-centered therapy'], 'Cognitive therapy targets the thoughts themselves. Desensitization changes a fear response through gradual exposure.'],
  ],
  phy: [
    [1, 'A ball is thrown straight up. At its highest point, ignoring air resistance,', ['Its velocity is zero and its acceleration is 9.8 m/s² downward', 'Its velocity and acceleration are both zero', 'Its velocity is zero and its acceleration is upward', 'Its acceleration is zero and its velocity is downward'], 'Gravity never switches off. The velocity is zero for an instant, but the acceleration stays 9.8 m/s² downward.'],
    [2, 'A 2.0 kg block on a frictionless surface is pulled with a net force of 6.0 N. What is its acceleration?', ['3.0 m/s²', '12 m/s²', '0.33 m/s²', '4.0 m/s²'], 'a = F/m = 6.0 N ÷ 2.0 kg = 3.0 m/s².'],
    [3, 'A car’s speed doubles. Its kinetic energy', ['Becomes four times as large', 'Doubles', 'Stays the same', 'Becomes eight times as large'], 'K = ½mv². Doubling v multiplies v², and so K, by four.'],
    [4, 'Two carts collide and stick together, with no net external force. What is conserved?', ['Total momentum, but not kinetic energy', 'Kinetic energy, but not momentum', 'Both momentum and kinetic energy', 'Neither'], 'With no net external force, momentum is conserved. Sticking together makes the collision perfectly inelastic, so some kinetic energy is transformed.'],
    [8, 'A block floats with 60% of its volume underwater. Its density compared with the water is', ['0.60 times as large', '0.40 times as large', 'The same', '1.6 times as large'], 'A floating object displaces its own weight of water, so the submerged fraction equals the density ratio, 0.60.'],
  ],
};

// One starter free-response question each. `rubric` has one line per point.
export const FRQ = {
  bio: { unit: 3, title: 'Enzyme activity and temperature', stem: 'A student measures how fast catalase breaks down hydrogen peroxide at five temperatures. The rate rises from 5 °C to 37 °C, then drops to almost zero at 60 °C.', parts: [
    { label: 'a', task: 'Describe how an enzyme speeds up a reaction.', rubric: ['States that the enzyme lowers the activation energy'] },
    { label: 'b', task: 'Explain why the rate rises between 5 °C and 37 °C.', rubric: ['Links higher temperature to more frequent enzyme–substrate collisions'] },
    { label: 'c', task: 'Explain why the rate falls to almost zero at 60 °C.', rubric: ['States that the enzyme denatures, which changes the shape of the active site', 'Explains that the substrate can no longer bind'] }] },
  chem: { unit: 8, title: 'A weak acid in water', stem: 'A 0.10 M solution of a weak acid, HA, has a pH of 3.00 at 25 °C.', parts: [
    { label: 'a', task: 'Write the equation for the reaction of HA with water.', rubric: ['HA + H₂O ⇌ H₃O⁺ + A⁻, with an equilibrium arrow'] },
    { label: 'b', task: 'Calculate Kₐ for HA. Show your work.', rubric: ['Finds [H₃O⁺] = 1.0 × 10⁻³ M from the pH', 'Calculates Kₐ ≈ 1.0 × 10⁻⁵'] },
    { label: 'c', task: 'Some solid NaA is dissolved in the solution. Does the pH rise, fall or stay the same? Justify your answer.', rubric: ['pH rises because added A⁻ shifts the equilibrium toward HA, lowering [H₃O⁺]'] }] },
  env: { unit: 8, title: 'Fertilizer and a farm pond', stem: 'A farm begins using more nitrogen fertilizer. Two months later, a pond downstream turns green, and fish begin to die.', parts: [
    { label: 'a', task: 'Identify how the fertilizer most likely reached the pond.', rubric: ['Identifies runoff from the fields'] },
    { label: 'b', task: 'Explain how the added nitrogen led to the death of the fish.', rubric: ['Links added nutrients to an algal bloom', 'Links decomposition of dead algae to a drop in dissolved oxygen'] },
    { label: 'c', task: 'Propose one realistic change the farmer could make to reduce the problem, and justify it.', rubric: ['Gives a workable solution, such as a vegetated buffer strip or less fertilizer, and says how it cuts nutrients reaching the pond'] }] },
  psy: { unit: 3, title: 'Training a new habit', stem: 'Maya wants to study every day. She gives herself 20 minutes of a favorite show each time she finishes a study session. After three weeks she studies daily, even on days without the show.', parts: [
    { label: 'a', task: 'Identify the type of operant conditioning Maya used, and explain how it applies.', rubric: ['Identifies positive reinforcement', 'Explains that adding something pleasant increased the studying'] },
    { label: 'b', task: 'Explain how a partial reinforcement schedule could make the habit last longer.', rubric: ['States that behavior on a partial schedule is more resistant to extinction'] },
    { label: 'c', task: 'Explain how the overjustification effect could work against Maya’s plan.', rubric: ['Explains that an external reward can reduce intrinsic motivation to study'] }] },
  phy: { unit: 3, title: 'A block on a ramp', stem: 'A 2.0 kg block starts from rest at the top of a frictionless ramp, 0.80 m above the floor. It slides down and then across a rough horizontal floor until it stops. Use g = 10 m/s².', parts: [
    { label: 'a', task: 'Calculate the speed of the block at the bottom of the ramp.', rubric: ['Uses conservation of energy, mgh = ½mv²', 'Finds v = 4.0 m/s'] },
    { label: 'b', task: 'Calculate the work done by friction as the block comes to rest.', rubric: ['Finds W = −16 J, including the negative sign or a clear statement that energy is removed'] },
    { label: 'c', task: 'The mass is doubled. Does the speed at the bottom of the ramp change? Justify your answer.', rubric: ['No change, because mass cancels in mgh = ½mv²'] }] },
};
