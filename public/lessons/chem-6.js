export default String.raw`
# 6.1 | Decide whether a process is endothermic or exothermic
Always name the **system** (what you’re studying) and the **surroundings** (everything else). Energy moves between them, but it’s never created or destroyed.
@fig 400 170 Follow the heat arrow
r 45 40 110 70 b system
a 25 75 43 75 R
a 100 10 100 38 R
a 175 75 157 75 R
t 100 134 endothermic\heat goes in, ΔH > 0
r 245 40 110 70 o system
a 243 75 222 75 R
a 300 38 300 10 R
a 357 75 380 75 R
t 300 134 exothermic\heat goes out, ΔH < 0
@table | Endothermic | Exothermic
Surroundings feel | Colder | Hotter
Examples | Melting, boiling, cold pack | Freezing, burning, hand warmer

**Dissolving** can be either. It takes energy to separate solute particles and solvent particles, and it releases energy when they attract each other. The balance decides.
? Dissolving NH₄NO₃ makes the water colder. Is it endothermic or exothermic?
The water is part of the surroundings, and it lost heat.
The dissolving process took that heat in.
Endothermic
! The thermometer measures the surroundings (the water). If its temperature **drops**, the reaction is **endo**thermic.
: System | The part of the universe being studied.
: Endothermic | Taking in heat from the surroundings.
: Exothermic | Giving heat to the surroundings.

# 6.2 | Draw and read energy diagrams
@graph Progress of an exothermic reaction | Potential energy
~Energy: 0,60 1.5,62 3,90 4,100 5,84 6.5,24 8,20
. 0.3 60 reactants
. 7.8 20 products
@graph Progress of an endothermic reaction | Potential energy
~Energy: 0,20 1.5,23 3,85 4,100 5,92 6.5,63 8,60
. 0.3 20 reactants
. 7.8 60 products
- **Exothermic:** products are lower. The lost potential energy leaves as heat.
- **Endothermic:** products are higher. The system took energy in.
- The gap between reactants and products is **ΔE**, which on the AP exam you can treat as the enthalpy change.
? Reactants are at 80 kJ/mol, products at 130 kJ/mol. Find the energy change and the type.
130 − 80 = +50 kJ/mol
Endothermic
! The height of the hill (E_{a}) has nothing to do with whether a reaction is endothermic. Compare only the start and end.
: Energy diagram | A graph of the energy of reactants and products.

# 6.3 | Explain heat transfer with moving particles
**Temperature** measures the average kinetic energy of particles. **Heat** is energy that moves because of a temperature difference, always from **hot to cold**.
@fig 400 160 Heat flows until both sides have the same temperature
r 20 30 75 70 o 80 °C
r 95 30 75 70 b 20 °C
a 70 116 122 116 R
a 185 65 225 65 K
r 240 30 75 70 y 50 °C
r 315 30 75 70 y 50 °C
t 95 142 heat flows
t 315 142 thermal equilibrium

(Here the two blocks are the same material and mass. Otherwise the final temperature isn’t halfway.)
At the contact surface, fast particles collide with slow ones and pass on kinetic energy. At **thermal equilibrium**, the average kinetic energies are equal, so there’s no net heat flow.
? A hot metal block is dropped in cool water. Describe what happens to the particles.
Metal atoms vibrate with more kinetic energy than the water molecules have.
Collisions pass energy to the water.
This continues until both have the same average kinetic energy, which means the same temperature.
! Heat isn’t something an object contains. And cold doesn’t flow. Only energy flows, from hot to cold.
: Heat | Energy transferred because of a temperature difference.
: Thermal equilibrium | The state in which objects in contact have the same temperature.

# 6.4 | Calculate heat with q = mcΔT and use calorimetry
= q = mcΔT | q = heat in J, m = mass in g, c = specific heat in J/(g·°C), ΔT = final − initial
**Specific heat** is the energy needed to warm 1 g by 1 °C. Water’s is large, **4.18 J/(g·°C)**, so water warms slowly.
@bars Specific heat (J/(g·°C))
Water | 100 | 4.18
Aluminum | 21.5 | 0.90
Copper | 9.3 | 0.39

In a **calorimeter**, one thing loses the heat that the other gains:
= q_{lost} + q_{gained} = 0 | so −q_{metal} = q_{water}, and q_{reaction} = −q_{solution}
? A 50.0 g metal at 100.0 °C goes into 100.0 g of water at 20.0 °C. The final temperature is 23.0 °C. Find the metal’s specific heat.
Water: q = (100.0)(4.18)(3.0) = 1,254 J
Metal: −1,254 = (50.0)(c)(23.0 − 100.0)
c = 1,254 / 3,850 = 0.33 J/(g·°C)
? Dissolving 0.050 mol of a salt warms 100. g of solution by 6.0 °C. Find ΔH in kJ/mol (c = 4.18).
q_{solution} = (100.)(4.18)(6.0) = 2,508 J, so q_{reaction} = −2.51 kJ
−2.51 / 0.050 = −50. kJ/mol
! If the solution gets warmer, the reaction is exothermic and ΔH is **negative**. Don’t forget to flip the sign.
* A coffee-cup calorimeter loses some heat to the air. That makes ΔT too small, so the size of ΔH comes out too small.
: Specific heat | The heat needed to raise 1 g of a substance by 1 °C.
: Calorimetry | Measuring heat from the temperature change of a known mass.

# 6.5 | Calculate energy in phase changes and read a heating curve
During a phase change, temperature **stays the same**. The energy overcomes attractions between particles instead of speeding them up.
@graph Heat added (kJ) | Temperature (°C)
Heating curve of water: 0,-20 1,0 7,0 14,100 54,100 56,130
. 4 0 melting
. 34 100 boiling
= q = nΔH_{fus} | melting. For water, ΔH_{fus} = 6.01 kJ/mol
= q = nΔH_{vap} | boiling. For water, ΔH_{vap} = 40.7 kJ/mol
Boiling takes much more than melting, because the particles must be pulled completely apart. Freezing and condensing give the same amounts back, with a negative sign.
? How much heat turns 36.0 g of water at 100 °C into steam?
36.0 / 18.02 = 2.00 mol
2.00 × 40.7
81.4 kJ
? How much heat warms 18.0 g of ice at 0 °C into water at 50 °C?
Melt: 1.00 mol × 6.01 = 6.01 kJ
Warm: (18.0)(4.18)(50) = 3,762 J = 3.76 kJ
9.77 kJ
! Use q = mcΔT on the slopes and q = nΔH on the flat parts. Never mix them, and watch J and kJ.
: Heat of fusion | The energy needed to melt one mole of a solid.
: Heat of vaporization | The energy needed to vaporize one mole of a liquid.

# 6.6 | Use ΔH as a conversion factor
**Enthalpy change (ΔH)** is the heat of a reaction at constant pressure. The value goes with the equation **as written**, per “mole of reaction.”
2 H₂(g) + O₂(g) → 2 H₂O(l)  ΔH = −572 kJ/mol_{rxn}
@table Amount reacting | Heat released
2 mol H₂ | 572 kJ
1 mol O₂ | 572 kJ
1 mol H₂ | 286 kJ
4 mol H₂ | 1,144 kJ
@fig 390 110 From grams to heat
r 5 30 100 44 g grams
r 145 30 100 44 y moles
r 285 30 100 44 o heat (kJ)
a 107 52 142 52 K
a 247 52 282 52 K
t 124 96 molar mass
t 264 96 ΔH ÷ coefficient
? How much heat is released when 10.0 g of H₂ burns?
10.0 / 2.016 = 4.96 mol H₂
4.96 × (572 / 2)
1,420 kJ released
If you reverse the equation, the sign of ΔH flips: splitting 2 mol of H₂O(l) takes in 572 kJ.
! Negative ΔH already means “released.” Say “1,420 kJ released” or “ΔH = −1,420 kJ,” not “−1,420 kJ released.”
: Enthalpy change | Heat absorbed or released by a process at constant pressure, ΔH.

# 6.7 | Estimate ΔH from bond enthalpies
Breaking bonds **takes in** energy. Forming bonds **gives out** energy.
= ΔH ≈ Σ (bonds broken) − Σ (bonds formed)
? Use bond enthalpies to estimate ΔH for H₂ + Cl₂ → 2 HCl. H–H = 436, Cl–Cl = 243, H–Cl = 431 kJ/mol.
Broken: 436 + 243 = 679
Formed: 2 × 431 = 862
679 − 862 = −183 kJ/mol
@fig 380 200 Energy goes in to break bonds, and more comes out when new ones form
l 30 130 120 130 B 4
l 140 40 240 40 K 4
l 260 170 350 170 G 4
a 112 122 150 50 R
a 230 50 285 160 G
t 75 150 H₂ + Cl₂
t 190 24 separate atoms
t 305 188 2 HCl
tr 118 82 +679
tl 272 100 −862

If stronger bonds form than were broken, the reaction is exothermic. The result is an estimate, because tables list **average** bond enthalpies.
! This is the only ΔH formula that goes **reactants minus products** (broken − formed). Draw Lewis diagrams so you count double and triple bonds correctly.
: Bond enthalpy | The energy needed to break one mole of a certain bond in the gas state.

# 6.8 | Calculate ΔH from enthalpies of formation
The **standard enthalpy of formation (ΔH°_{f})** is the enthalpy change when 1 mol of a compound forms from its elements in their standard states.
= ΔH° = Σ nΔH°_{f}(products) − Σ nΔH°_{f}(reactants)
An **element in its standard state** has ΔH°_{f} = 0, such as O₂(g), Fe(s) and C(graphite).
@table Substance | ΔH°_{f} (kJ/mol)
CH₄(g) | −75
CO₂(g) | −394
H₂O(l) | −286
O₂(g) | 0
? Find ΔH° for CH₄ + 2 O₂ → CO₂ + 2 H₂O(l).
Products: −394 + 2(−286) = −966
Reactants: −75 + 2(0) = −75
−966 − (−75) = −891 kJ/mol
! Multiply by coefficients, and check the state. ΔH°_{f} is −286 for H₂O(l), and −242 for H₂O(g).
* The symbol ° means standard conditions: 1 atm (or 1 bar) for gases and 1 M for solutions.
: Standard enthalpy of formation | The enthalpy change to make one mole of a compound from its elements in their standard states.
: Standard state | The most stable form of a substance at 1 atm, usually at 25 °C.

# 6.9 | Add reactions with Hess’s law
Enthalpy change depends only on the start and end, not on the path. So if reactions add up to a new one, their ΔH values add up too.
@table If you | Then ΔH
Reverse the reaction | Changes sign
Multiply the coefficients | Is multiplied by the same number
Add reactions | Is added
@fig 380 200 Both paths have the same total ΔH
r 20 20 120 36 y C + O₂
r 240 80 130 36 o CO + ½ O₂
r 20 150 120 36 g CO₂
a 142 40 238 86 K
a 260 118 142 164 K
a 60 58 60 148 K
t 218 44 −111
t 226 156 −283
tl 68 104 −394
? Find ΔH for C + ½ O₂ → CO, given C + O₂ → CO₂ (−394 kJ) and CO + ½ O₂ → CO₂ (−283 kJ).
Keep the first: C + O₂ → CO₂, −394
Reverse the second: CO₂ → CO + ½ O₂, +283
Add and cancel CO₂ and ½ O₂
−394 + 283 = −111 kJ
! Before you add numbers, check that everything you don’t want really cancels, with matching states.
* Start with substances that appear in only **one** of the given reactions. They tell you which to flip or multiply.
: Hess’s law | The enthalpy change of a reaction is the sum of the enthalpy changes of its steps.
`;
