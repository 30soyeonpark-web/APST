export default String.raw`
# 1.1 | Convert between grams, moles and particles
Atoms are too small to count one by one, so chemists count in **moles**. One mole is 6.022 × 10²³ particles, just as one dozen is 12.
The average mass of one atom in amu and the mass of one mole in grams are the **same number**. One carbon atom averages 12.01 amu, and one mole of carbon has a mass of 12.01 g.
@fig 400 120 Always go through moles
r 5 35 110 46 g grams
r 145 35 110 46 y moles
r 285 35 110 46 b particles
b 119 58 141 58 K
b 259 58 281 58 K
t 130 104 molar mass
t 270 104 6.022 × 10²³
= n = m / M | moles = mass in grams ÷ molar mass in g/mol
= particles = n × 6.022 × 10²³ | Avogadro’s number, N_{A}, is on the exam’s formula sheet
? How many molecules are in 9.01 g of water?
Molar mass of H₂O: 2(1.008) + 16.00 = 18.02 g/mol
n = 9.01 / 18.02 = 0.500 mol
0.500 × 6.022 × 10²³ = 3.01 × 10²³ molecules
! Check what’s being counted. One mole of H₂O molecules has 3 moles of atoms: 2 of H and 1 of O.
: Mole | The amount of a substance that has 6.022 × 10²³ particles.
: Molar mass | The mass of one mole of a substance, in grams per mole.

# 1.2 | Read a mass spectrum and calculate average atomic mass
**Isotopes** are atoms of one element with different numbers of neutrons, so they have different masses. A **mass spectrometer** sorts them and shows how common each one is.
@bars Mass spectrum of chlorine (percent of atoms)
Mass 35 | 75.8 | 75.8%
Mass 37 | 24.2 | 24.2%
= average atomic mass = Σ (isotope mass × fraction) | This weighted average is the number on the periodic table
? Chlorine is 75.8% ³⁵Cl (34.97 amu) and 24.2% ³⁷Cl (36.97 amu). Find its average atomic mass.
0.758 × 34.97 = 26.51
0.242 × 36.97 = 8.95
26.51 + 8.95 = 35.46 amu

You can also work backward. The average is always closest to the **most common** isotope, so you can identify an element by comparing the average with the periodic table.
! Don’t average the masses evenly. (35 + 37) ÷ 2 = 36 ignores that ³⁵Cl is three times as common.
: Isotopes | Atoms of the same element with different numbers of neutrons.
: Mass spectrum | A graph of the mass (m/z) and relative abundance of each isotope in a sample.

# 1.3 | Find percent composition, empirical formulas and molecular formulas
A pure compound always has the same elements in the same mass ratio. That’s the **law of definite proportions**.
= % by mass = (mass of element ÷ mass of compound) × 100
The **empirical formula** is the simplest whole-number ratio of atoms. The **molecular formula** is the real number of atoms in a molecule. Glucose is C₆H₁₂O₆, and its empirical formula is CH₂O.
@flow From percent to formula
Assume 100 g | so each percent becomes grams
Change grams to moles | divide by molar mass
Divide by the smallest | this gives the ratio
Multiply if needed | 1 : 1.5 becomes 2 : 3
? A compound is 40.0% C, 6.7% H and 53.3% O, with a molar mass of 180 g/mol. Find both formulas.
C: 40.0/12.01 = 3.33. H: 6.7/1.008 = 6.65. O: 53.3/16.00 = 3.33
Divide by 3.33: 1 : 2 : 1, so CH₂O, with a mass of 30 g/mol
180 / 30 = 6
Empirical CH₂O, molecular C₆H₁₂O₆
! Don’t round 1.5 or 1.33 to a whole number. Multiply all of them by 2 or 3.
: Empirical formula | The simplest whole-number ratio of atoms in a compound.
: Molecular formula | The actual number of each kind of atom in a molecule.

# 1.4 | Use mass data to find what’s in a mixture
A **pure substance** has a fixed composition. A **mixture** doesn’t, because its parts can be in any proportion. Elemental analysis can show how much of each part is present, and how pure a sample is.
@fig 400 160 A pure compound has one kind of unit. A mixture can have any proportion
r 20 15 160 100 w
r 220 15 160 100 w
o 45 40 9 g
o 60 40 9 o
o 105 45 9 g
o 120 45 9 o
o 60 88 9 g
o 75 88 9 o
o 125 90 9 g
o 140 90 9 o
o 245 40 9 g
o 260 40 9 o
o 305 45 9 b
o 345 40 9 b
o 260 90 9 g
o 275 90 9 o
o 330 88 9 b
t 100 140 pure compound
t 300 140 mixture
? A 10.0 g mixture of NaCl and sand is stirred in water and filtered. The dry sand has a mass of 6.2 g. What is the percent NaCl by mass?
NaCl = 10.0 − 6.2 = 3.8 g
(3.8 / 10.0) × 100 = 38%
? A sample of NaCl should be 39.3% Na by mass, but it measures 35.0% Na. The impurity has no sodium. How pure is it?
(35.0 / 39.3) × 100
89.1% NaCl
* If the measured percent is off, ask what impurity would push it that way. One with less of the element lowers it.
: Pure substance | Matter with a fixed composition, made of one kind of element or compound.
: Mixture | Two or more substances together, in proportions that can vary.

# 1.5 | Write electron configurations and use Coulomb’s law to explain them
An atom has a tiny positive **nucleus** (protons and neutrons) with electrons around it in shells and subshells. **Coulomb’s law** explains how strongly the nucleus holds each electron.
= F ∝ q₁q₂ / r² | bigger charges pull harder, and more distance weakens the pull a lot
@table Subshell | s | p | d | f
Most electrons | 2 | 6 | 10 | 14

**Filling order:** 1s 2s 2p 3s 3p 4s 3d 4p 5s
@fig 380 200 Electrons fill from the lowest energy up. This is nitrogen, 1s²2s²2p³
r 60 150 50 32 w ↑↓
r 60 95 50 32 w ↑↓
r 160 60 50 32 w ↑
r 210 60 50 32 w ↑
r 260 60 50 32 w ↑
tr 48 166 1s
tr 48 111 2s
t 235 42 2p
a 20 185 20 30 K
t 34 16 energy
- **Aufbau:** fill lower energy first.
- **Pauli:** at most 2 electrons in one orbital, with opposite spins.
- **Hund:** electrons spread out in equal-energy orbitals before pairing.
? Write the configuration of sulfur (16 electrons) and of the S²⁻ ion.
S: 1s²2s²2p⁶3s²3p⁴
S²⁻ gains 2 electrons: 1s²2s²2p⁶3s²3p⁶

**Core** electrons are in inner shells. **Valence** electrons are in the outermost shell, and they do the chemistry.
! Transition metals lose their **s** electrons first. Fe is [Ar]4s²3d⁶, and Fe²⁺ is [Ar]3d⁶.
: Electron configuration | A list of which subshells an atom’s electrons occupy.
: Valence electrons | Electrons in the outermost shell, which take part in bonding.
: Coulomb’s law | The force between charges grows with the charges and falls with the square of the distance.

# 1.6 | Read a photoelectron spectrum
**Photoelectron spectroscopy (PES)** shines high-energy light on atoms and measures the energy needed to remove each electron. Each peak is one **subshell**.
- **Position** shows binding energy. A bigger value means the electron is held more tightly, so it’s closer to the nucleus.
- **Height** shows how many electrons are in the subshell.
@fig 400 210 PES spectrum of neon. Height shows the number of electrons
l 40 160 385 160 K 3
r 80 120 12 40 G
r 220 120 12 40 G
r 300 40 12 120 G
t 86 104 1s²
t 226 104 2s²
t 306 24 2p⁶
t 86 178 84.0
t 226 178 4.68
t 306 178 2.08
t 212 200 binding energy (MJ/mol), high to low
? A spectrum has peaks with relative heights 2, 2, 6, 2 and 1. Which element is it?
The peaks are 1s² 2s² 2p⁶ 3s² 3p¹
2 + 2 + 6 + 2 + 1 = 13 electrons
Aluminum

Compare two elements: the 1s peak of an atom with **more protons** is at a higher binding energy, because its nucleus pulls harder.
! Check the direction of the axis. Most AP spectra put high binding energy on the **left**.
: Photoelectron spectroscopy | A method that measures the energy needed to remove electrons from each subshell.
: Binding energy | The energy needed to remove an electron from an atom.

# 1.7 | Explain trends in the periodic table with charge, shells and shielding
Every trend comes from how strongly the nucleus pulls on the outer electrons. Three ideas explain it: **nuclear charge**, **distance (shells)** and **shielding** by core electrons.
@fig 400 210 Trends across and down the table
r 110 50 200 110 g
a 120 32 300 32 G
t 210 14 ionization energy, electronegativity increase
a 92 60 92 155 R
t 46 90 radius\increases
a 300 178 120 178 R
t 210 198 radius increases
a 328 155 328 60 G
t 364 90 ionization\energy up
@table | Across a period (left to right) | Down a group
Protons | More, same shell | More, but more shells and shielding
Pull on valence electrons | Stronger | Weaker
Atomic radius | Smaller | Larger
Ionization energy | Higher | Lower
Electronegativity | Higher | Lower

Ions: **cations are smaller** than their atoms, and **anions are larger**. For ions with the same number of electrons, more protons means smaller: Mg²⁺ < Na⁺ < F⁻ < O²⁻.
**Successive ionization energies** jump sharply after the last valence electron. If the big jump is between the 2nd and 3rd, the atom has 2 valence electrons.
? Why does chlorine have a smaller radius than sodium?
Both have valence electrons in the third shell with similar shielding.
Chlorine has 17 protons and sodium has 11.
Chlorine’s greater effective nuclear charge pulls its electrons closer.
! “Because of the trend” or “because it wants a full shell” earns no points. Explain with charge and distance.
: Effective nuclear charge | The net pull a valence electron feels after core electrons shield some of the nucleus.
: Ionization energy | The energy needed to remove an electron from a gaseous atom or ion.
: Electronegativity | How strongly an atom attracts shared electrons in a bond.

# 1.8 | Use valence electrons to predict ions and ionic formulas
Elements in the same group have the same number of valence electrons, so they react in similar ways and form similar compounds.
@table Group | 1 | 2 | 13 (Al) | 15 | 16 | 17
Usual ion | 1+ | 2+ | 3+ | 3− | 2− | 1−
Example | Na⁺ | Mg²⁺ | Al³⁺ | N³⁻ | O²⁻ | Cl⁻

Metals tend to **lose** electrons and nonmetals tend to **gain** them. The formula of an ionic compound makes the total charge zero.
@fig 380 130 Magnesium gives one electron to each of two chlorine atoms
o 70 62 32 y Mg
a 108 48 200 32 R
a 108 76 200 92 R
o 235 30 26 g Cl
o 235 94 26 g Cl
t 154 24 e⁻
t 154 104 e⁻
tl 280 62 MgCl₂
? What is the formula of aluminum oxide?
Al forms Al³⁺, and O forms O²⁻.
2 Al³⁺ (+6) balances 3 O²⁻ (−6)
Al₂O₃
* If you know NaCl, you can predict KCl, NaBr and KBr. Elements in one group swap into the same formula.
! Ionic formulas show the simplest ratio. There’s no separate “molecule” of NaCl.
: Ion | An atom or group of atoms with a charge.
: Ionic compound | A compound of cations and anions held together by electrostatic attraction.
`;
