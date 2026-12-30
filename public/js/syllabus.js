// Official facts from College Board, checked December 27, 2026. Update them every year.
// Units, topics and weights: "Course at a Glance" for each course on apcentral.collegeboard.org.
// Exam format and date: each course's page on apstudents.collegeboard.org.
// Scores: apstudents.collegeboard.org/about-ap-scores/score-distributions (2026).
export const CHECKED = 'December 27, 2026';
export const SOURCES = {
  dates: 'https://apstudents.collegeboard.org/exam-dates',
  scores: 'https://apstudents.collegeboard.org/about-ap-scores/score-distributions',
};
const am = '8 a.m.', pm = '12 p.m.';
// scores: percent of students who got a 5, 4, 3, 2 and 1 in 2026, then the official "3 or higher".
const course = (id, name, short, slug, exam, scores, units) => ({ id, name, short, exam: { ...exam, page: `https://apstudents.collegeboard.org/courses/${slug}/assessment`, past: `https://apcentral.collegeboard.org/courses/${exam.central ?? slug}/exam/past-exam-questions` }, scores,
  units: units.map(([n, title, weight, topics, extra]) => ({ n, title, weight, extra: Boolean(extra), topics: topics.split('; ').map((t, i) => ({ id: `${n}.${i + 1}`, title: t })) })) });
const hybrid = 'Multiple choice in the Bluebook app, free response handwritten on paper', digital = 'All of it in the Bluebook app';
const physics = { length: '3 hours', mcq: 42, mcqTime: '1 h 25 min', mcqShare: 50, frq: 4, frqTime: '1 h 35 min', frqShare: 50, how: hybrid, calculator: true, sheet: true };

export const COURSES = [
  course('bio', 'AP Biology', 'Biology', 'ap-biology', { date: '2027-05-03', time: pm, length: '3 hours', mcq: 60, mcqTime: '1 h 30 min', mcqShare: 50, frq: 6, frqTime: '1 h 30 min', frqShare: 50, how: hybrid, calculator: true, sheet: true }, [15.4, 25.2, 30.5, 20.7, 8.1, 71.1], [
    [1, 'Chemistry of Life', '8–11%', 'Structure of Water and Hydrogen Bonding; Elements of Life; Introduction to Macromolecules; Carbohydrates; Lipids; Nucleic Acids; Proteins'],
    [2, 'Cells', '10–13%', 'Cell Structure and Function; Cell Size; Plasma Membrane; Membrane Permeability; Membrane Transport; Facilitated Diffusion; Tonicity and Osmoregulation; Mechanisms of Transport; Cell Compartmentalization; Origins of Cell Compartmentalization'],
    [3, 'Cellular Energetics', '12–16%', 'Enzymes; Environmental Impacts on Enzyme Function; Cellular Energy; Photosynthesis; Cellular Respiration'],
    [4, 'Cell Communication and Cell Cycle', '10–15%', 'Cell Communication; Introduction to Signal Transduction; Signal Transduction Pathways; Feedback; Cell Cycle; Regulation of Cell Cycle'],
    [5, 'Heredity', '8–11%', 'Meiosis; Meiosis and Genetic Diversity; Mendelian Genetics; Non-Mendelian Genetics; Environmental Effects on Phenotype'],
    [6, 'Gene Expression and Regulation', '12–16%', 'DNA and RNA Structure; DNA Replication; Transcription and RNA Processing; Translation; Regulation of Gene Expression; Gene Expression and Cell Specialization; Mutations; Biotechnology'],
    [7, 'Natural Selection', '13–20%', 'Introduction to Natural Selection; Natural Selection; Artificial Selection; Population Genetics; Hardy–Weinberg Equilibrium; Evidence of Evolution; Common Ancestry; Continuing Evolution; Phylogeny; Speciation; Variations in Populations; Origins of Life on Earth'],
    [8, 'Ecology', '10–15%', 'Responses to the Environment; Energy Flow Through Ecosystems; Population Ecology; Effect of Density on Populations; Community Ecology; Biodiversity; Disruptions in Ecosystems'],
  ]),
  course('chem', 'AP Chemistry', 'Chemistry', 'ap-chemistry', { date: '2027-05-06', time: pm, length: '3 hours 15 minutes', mcq: 60, mcqTime: '1 h 30 min', mcqShare: 50, frq: 7, frqTime: '1 h 45 min', frqShare: 50, how: hybrid, calculator: true, sheet: true }, [16.7, 30.4, 29.7, 17.0, 6.1, 76.9], [
    [1, 'Atomic Structure and Properties', '7–9%', 'Moles and Molar Mass; Mass Spectra of Elements; Elemental Composition of Pure Substances; Composition of Mixtures; Atomic Structure and Electron Configuration; Photoelectron Spectroscopy; Periodic Trends; Valence Electrons and Ionic Compounds'],
    [2, 'Compound Structure and Properties', '7–9%', 'Types of Chemical Bonds; Intramolecular Force and Potential Energy; Structure of Ionic Solids; Structure of Metals and Alloys; Lewis Diagrams; Resonance and Formal Charge; VSEPR and Hybridization'],
    [3, 'Properties of Substances and Mixtures', '18–22%', 'Intermolecular and Interparticle Forces; Properties of Solids; Solids, Liquids, and Gases; Ideal Gas Law; Kinetic Molecular Theory; Deviation from Ideal Gas Law; Solutions and Mixtures; Representations of Solutions; Separation of Solutions and Mixtures; Solubility; Spectroscopy and the Electromagnetic Spectrum; Properties of Photons; Beer–Lambert Law'],
    [4, 'Chemical Reactions', '7–9%', 'Introduction for Reactions; Net Ionic Equations; Representations of Reactions; Physical and Chemical Changes; Stoichiometry; Introduction to Titration; Types of Chemical Reactions; Introduction to Acid-Base Reactions; Oxidation-Reduction (Redox) Reactions'],
    [5, 'Kinetics', '7–9%', 'Reaction Rates; Introduction to Rate Law; Concentration Changes Over Time; Elementary Reactions; Collision Model; Reaction Energy Profile; Introduction to Reaction Mechanisms; Reaction Mechanism and Rate Law; Pre-Equilibrium Approximation; Multistep Reaction Energy Profile; Catalysis'],
    [6, 'Thermochemistry', '7–9%', 'Endothermic and Exothermic Processes; Energy Diagrams; Heat Transfer and Thermal Equilibrium; Heat Capacity and Calorimetry; Energy of Phase Changes; Introduction to Enthalpy of Reaction; Bond Enthalpies; Enthalpy of Formation; Hess’s Law'],
    [7, 'Equilibrium', '7–9%', 'Introduction to Equilibrium; Direction of Reversible Reactions; Reaction Quotient and Equilibrium Constant; Calculating the Equilibrium Constant; Magnitude of the Equilibrium Constant; Properties of the Equilibrium Constant; Calculating Equilibrium Concentrations; Representations of Equilibrium; Introduction to Le Châtelier’s Principle; Reaction Quotient and Le Châtelier’s Principle; Introduction to Solubility Equilibria; Common-Ion Effect'],
    [8, 'Acids and Bases', '11–15%', 'Introduction to Acids and Bases; pH and pOH of Strong Acids and Bases; Weak Acid and Base Equilibria; Acid-Base Reactions and Buffers; Acid-Base Titrations; Molecular Structure of Acids and Bases; pH and pKa; Properties of Buffers; Henderson-Hasselbalch Equation; Buffer Capacity; pH and Solubility'],
    [9, 'Thermodynamics and Electrochemistry', '7–9%', 'Introduction to Entropy; Absolute Entropy and Entropy Change; Gibbs Free Energy and Thermodynamic Favorability; Thermodynamic and Kinetic Control; Free Energy and Equilibrium; Free Energy of Dissolution; Coupled Reactions; Galvanic (Voltaic) and Electrolytic Cells; Cell Potential and Free Energy; Cell Potential Under Nonstandard Conditions; Electrolysis and Faraday’s Law'],
  ]),
  course('env', 'AP Environmental Science', 'Environmental Science', 'ap-environmental-science', { date: '2027-05-13', time: pm, length: '2 hours 40 minutes', mcq: 80, mcqTime: '1 h 30 min', mcqShare: 60, frq: 3, frqTime: '1 h 10 min', frqShare: 40, how: digital, calculator: true, sheet: false }, [14.3, 29.5, 26.7, 14.4, 15.1, 70.5], [
    [1, 'The Living World: Ecosystems', '6–8%', 'Introduction to Ecosystems; Terrestrial Biomes; Aquatic Biomes; The Carbon Cycle; The Nitrogen Cycle; The Phosphorus Cycle; The Hydrologic (Water) Cycle; Primary Productivity; Trophic Levels; Energy Flow and the 10% Rule; Food Chains and Food Webs'],
    [2, 'The Living World: Biodiversity', '6–8%', 'Introduction to Biodiversity; Ecosystem Services; Island Biogeography; Ecological Tolerance; Natural Disruptions to Ecosystems; Adaptations; Ecological Succession'],
    [3, 'Populations', '10–15%', 'Generalist and Specialist Species; K-Selected r-Selected Species; Survivorship Curves; Carrying Capacity; Population Growth and Resource Availability; Age Structure Diagrams; Total Fertility Rate; Human Population Dynamics; Demographic Transition'],
    [4, 'Earth Systems and Resources', '10–15%', 'Plate Tectonics; Soil Formation and Erosion; Soil Composition and Properties; Earth’s Atmosphere; Global Wind Patterns; Watersheds; Solar Radiation and Earth’s Seasons; Earth’s Geography and Climate; El Niño and La Niña'],
    [5, 'Land and Water Use', '10–15%', 'The Tragedy of the Commons; Clearcutting; The Green Revolution; Impacts of Agricultural Practices; Irrigation Methods; Pest Control Methods; Meat Production Methods; Impacts of Overfishing; Impacts of Mining; Impacts of Urbanization; Ecological Footprints; Introduction to Sustainability; Methods to Reduce Urban Runoff; Integrated Pest Management; Sustainable Agriculture; Aquaculture; Sustainable Forestry'],
    [6, 'Energy Resources and Consumption', '10–15%', 'Renewable and Nonrenewable Resources; Global Energy Consumption; Fuel Types and Uses; Distribution of Natural Energy Resources; Fossil Fuels; Nuclear Power; Energy from Biomass; Solar Energy; Hydroelectric Power; Geothermal Energy; Hydrogen Fuel Cell; Wind Energy; Energy Conservation'],
    [7, 'Atmospheric Pollution', '7–10%', 'Introduction to Air Pollution; Photochemical Smog; Thermal Inversion; Atmospheric CO₂ and Particulates; Indoor Air Pollutants; Reduction of Air Pollutants; Acid Rain; Noise Pollution'],
    [8, 'Aquatic and Terrestrial Pollution', '7–10%', 'Sources of Pollution; Human Impacts on Ecosystems; Endocrine Disruptors; Human Impacts on Wetlands and Mangroves; Eutrophication; Thermal Pollution; Persistent Organic Pollutants (POPs); Bioaccumulation and Biomagnification; Solid Waste Disposal; Waste Reduction Methods; Sewage Treatment; Lethal Dose 50% (LD₅₀); Dose Response Curve; Pollution and Human Health; Pathogens and Infectious Diseases'],
    [9, 'Global Change', '15–20%', 'Stratospheric Ozone Depletion; Reducing Ozone Depletion; The Greenhouse Effect; Increases in the Greenhouse Gases; Global Climate Change; Ocean Warming; Ocean Acidification; Invasive Species; Endangered Species; Human Impacts on Biodiversity'],
  ]),
  course('psy', 'AP Psychology', 'Psychology', 'ap-psychology', { date: '2027-05-14', time: pm, length: '2 hours 40 minutes', mcq: 75, mcqTime: '1 h 30 min', mcqShare: 67, frq: 2, frqTime: '1 h 10 min', frqShare: 33, how: digital, calculator: false, sheet: false }, [16.0, 34.2, 24.1, 18.1, 7.6, 74.3], [
    // Not one of the five units: the College Board tests these skills inside every unit (course guide, Science Practices 2 and 3).
    [0, 'Research Methods', 'About 25% of multiple choice, and both free-response questions', 'Choosing a Research Method; Variables, Groups and Experiments; Samples and Generalizing; Ethics in Research; Reading and Describing Data; Correlation, Significance and Effect Size; Answering the AAQ and EBQ', true],
    [1, 'Biological Bases of Behavior', '15–25%', 'Interaction of Heredity and Environment; Overview of the Nervous System; The Neuron and Neural Firing; The Brain; Sleep; Sensation'],
    [2, 'Cognition', '15–25%', 'Perception; Thinking, Problem-Solving, Judgments, and Decision-Making; Introduction to Memory; Encoding Memories; Storing Memories; Retrieving Memories; Forgetting and Other Memory Challenges; Intelligence and Achievement'],
    [3, 'Development and Learning', '15–25%', 'Themes and Methods in Developmental Psychology; Physical Development Across the Lifespan; Gender and Sexual Orientation; Cognitive Development Across the Lifespan; Communication and Language Development; Social-Emotional Development Across the Lifespan; Classical Conditioning; Operant Conditioning; Social, Cognitive, and Neurological Factors in Learning'],
    [4, 'Social Psychology and Personality', '15–25%', 'Attribution Theory and Person Perception; Attitude Formation and Attitude Change; Psychology of Social Situations; Psychodynamic and Humanistic Theories of Personality; Social-Cognitive and Trait Theories of Personality; Motivation; Emotion'],
    [5, 'Mental and Physical Health', '15–25%', 'Introduction to Health Psychology; Positive Psychology; Explaining and Classifying Psychological Disorders; Selection of Categories of Psychological Disorders; Treatment of Psychological Disorders'],
  ]),
  course('phy', 'AP Physics 1', 'Physics 1', 'ap-physics-1-algebra-based', { ...physics, date: '2027-05-05', time: pm, central: 'ap-physics-1' }, [20.5, 24.8, 24.0, 13.8, 16.9, 69.3], [
    [1, 'Kinematics', '10–15%', 'Scalars and Vectors in One Dimension; Displacement, Velocity, and Acceleration; Representing Motion; Reference Frames and Relative Motion; Vectors and Motion in Two Dimensions'],
    [2, 'Force and Translational Dynamics', '18–23%', 'Systems and Center of Mass; Forces and Free-Body Diagrams; Newton’s Third Law; Newton’s First Law; Newton’s Second Law; Gravitational Force; Kinetic and Static Friction; Spring Forces; Circular Motion'],
    [3, 'Work, Energy, and Power', '18–23%', 'Translational Kinetic Energy; Work; Potential Energy; Conservation of Energy; Power'],
    [4, 'Linear Momentum', '10–15%', 'Linear Momentum; Change in Momentum and Impulse; Conservation of Linear Momentum; Elastic and Inelastic Collisions'],
    [5, 'Torque and Rotational Dynamics', '10–15%', 'Rotational Kinematics; Connecting Linear and Rotational Motion; Torque; Rotational Inertia; Rotational Equilibrium and Newton’s First Law in Rotational Form; Newton’s Second Law in Rotational Form'],
    [6, 'Energy and Momentum of Rotating Systems', '5–8%', 'Rotational Kinetic Energy; Torque and Work; Angular Momentum and Angular Impulse; Conservation of Angular Momentum; Rolling; Motion of Orbiting Satellites'],
    [7, 'Oscillations', '5–8%', 'Defining Simple Harmonic Motion (SHM); Frequency and Period of SHM; Representing and Analyzing SHM; Energy of Simple Harmonic Oscillators'],
    [8, 'Fluids', '10–15%', 'Internal Structure and Density; Pressure; Fluids and Newton’s Laws; Fluids and Conservation Laws'],
  ]),
  course('phy2', 'AP Physics 2', 'Physics 2', 'ap-physics-2-algebra-based', { ...physics, date: '2027-05-06', time: am, central: 'ap-physics-2' }, [22.7, 29.5, 22.3, 18.4, 7.1, 74.6], [
    [9, 'Thermodynamics', '15–18%', 'Kinetic Theory of Temperature and Pressure; The Ideal Gas Law; Thermal Energy Transfer and Equilibrium; The First Law of Thermodynamics; Specific Heat and Thermal Conductivity; Entropy and the Second Law of Thermodynamics'],
    [10, 'Electric Force, Field, and Potential', '15–18%', 'Electric Charge and Electric Force; Conservation of Electric Charge and the Process of Charging; Electric Fields; Electric Potential Energy; Electric Potential; Capacitors; Conservation of Electric Energy'],
    [11, 'Electric Circuits', '15–18%', 'Electric Current; Simple Circuits; Resistance, Resistivity, and Ohm’s Law; Electric Power; Compound Direct Current (DC) Circuits; Kirchhoff’s Loop Rule; Kirchhoff’s Junction Rule; Resistor-Capacitor (RC) Circuits'],
    [12, 'Magnetism and Electromagnetism', '12–15%', 'Magnetic Fields; Magnetism and Moving Charges; Magnetism and Current-Carrying Wires; Electromagnetic Induction and Faraday’s Law'],
    [13, 'Geometric Optics', '12–15%', 'Reflection; Images Formed by Mirrors; Refraction; Images Formed by Lenses'],
    [14, 'Waves, Sound, and Physical Optics', '12–15%', 'Properties of Wave Pulses and Waves; Periodic Waves; Boundary Behavior of Waves and Polarization; Electromagnetic Waves; The Doppler Effect; Wave Interference and Standing Waves; Diffraction; Double-Slit Interference and Diffraction Gratings; Thin-Film Interference'],
    [15, 'Modern Physics', '12–15%', 'Quantum Theory and Wave-Particle Duality; The Bohr Model of Atomic Structure; Emission and Absorption Spectra; Blackbody Radiation; The Photoelectric Effect; Compton Scattering; Fission, Fusion, and Nuclear Decay; Types of Radioactive Decay'],
  ]),
  course('phycm', 'AP Physics C: Mechanics', 'Physics C: Mechanics', 'ap-physics-c-mechanics', { ...physics, date: '2027-05-03', time: am }, [22.1, 24.9, 27.1, 15.4, 10.5, 74.1], [
    [1, 'Kinematics', '10–15%', 'Scalars and Vectors; Displacement, Velocity, and Acceleration; Representing Motion; Reference Frames and Relative Motion; Motion in Two or Three Dimensions'],
    [2, 'Force and Translational Dynamics', '20–25%', 'Systems and Center of Mass; Forces and Free-Body Diagrams; Newton’s Third Law; Newton’s First Law; Newton’s Second Law; Gravitational Force; Kinetic and Static Friction; Spring Forces; Resistive Forces; Circular Motion'],
    [3, 'Work, Energy, and Power', '15–25%', 'Translational Kinetic Energy; Work; Potential Energy; Conservation of Energy; Power'],
    [4, 'Linear Momentum', '10–20%', 'Linear Momentum; Change in Momentum and Impulse; Conservation of Linear Momentum; Elastic and Inelastic Collisions'],
    [5, 'Torque and Rotational Dynamics', '10–15%', 'Rotational Kinematics; Connecting Linear and Rotational Motion; Torque; Rotational Inertia; Rotational Equilibrium and Newton’s First Law in Rotational Form; Newton’s Second Law in Rotational Form'],
    [6, 'Energy and Momentum of Rotating Systems', '10–15%', 'Rotational Kinetic Energy; Torque and Work; Angular Momentum and Angular Impulse; Conservation of Angular Momentum; Rolling; Motion of Orbiting Satellites'],
    [7, 'Oscillations', '10–15%', 'Defining Simple Harmonic Motion (SHM); Frequency and Period of SHM; Representing and Analyzing SHM; Energy of Simple Harmonic Oscillators; Simple and Physical Pendulums'],
  ]),
  course('phyem', 'AP Physics C: Electricity and Magnetism', 'Physics C: E&M', 'ap-physics-c-electricity-and-magnetism', { ...physics, date: '2027-05-05', time: pm }, [26.2, 24.0, 24.2, 17.2, 8.4, 74.4], [
    [8, 'Electric Charges, Fields, and Gauss’s Law', '15–25%', 'Electric Charge and Electric Force; Conservation of Electric Charge and the Process of Charging; Electric Fields; Electric Fields of Charge Distributions; Electric Flux; Gauss’s Law'],
    [9, 'Electric Potential', '10–20%', 'Electric Potential Energy; Electric Potential; Conservation of Electric Energy'],
    [10, 'Conductors and Capacitors', '10–15%', 'Electrostatics with Conductors; Redistribution of Charge between Conductors; Capacitors; Dielectrics'],
    [11, 'Electric Circuits', '15–25%', 'Electric Current; Simple Circuits; Resistance, Resistivity, and Ohm’s Law; Electric Power; Compound Direct Current Circuits; Kirchhoff’s Loop Rule; Kirchhoff’s Junction Rule; Resistor Capacitor (RC) Circuits'],
    [12, 'Magnetic Fields and Electromagnetism', '10–20%', 'Magnetic Fields; Magnetism and Moving Charges; Magnetic Fields of Current-Carrying Wires and the Biot-Savart Law; Ampère’s Law'],
    [13, 'Electromagnetic Induction', '10–20%', 'Magnetic Flux; Electromagnetic Induction; Induced Currents and Magnetic Forces; Inductance; Circuits with Resistors and Inductors (LR Circuits); Circuits with Capacitors and Inductors (LC Circuits)'],
  ]),
];
