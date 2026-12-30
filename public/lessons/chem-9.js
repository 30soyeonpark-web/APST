export default String.raw`
# 9.1 | Predict whether entropy goes up or down
**Entropy (S)** measures how spread out matter and energy are. More ways to arrange the particles and their energy means higher entropy.
@fig 400 150 Entropy rises from solid to liquid to gas
r 15 15 105 90 w
r 147 15 105 90 w
r 280 15 105 90 w
o 32 92 9 b
o 52 92 9 b
o 72 92 9 b
o 32 73 9 b
o 52 73 9 b
o 72 73 9 b
o 164 92 9 b
o 186 94 9 b
o 212 91 9 b
o 234 90 9 b
o 176 73 9 b
o 206 73 9 b
o 298 38 9 b
o 362 30 9 b
o 330 62 9 b
o 370 88 9 b
o 302 92 9 b
o 338 94 9 b
t 67 128 low S
t 200 128 medium S
t 332 128 high S
## Entropy increases (ΔS > 0) when
- A solid melts, or a liquid boils
- More moles of gas form
- A gas expands to a larger volume
- Temperature rises
- A solid dissolves (usually)
? Predict the sign of ΔS for 2 H₂(g) + O₂(g) → 2 H₂O(l).
3 moles of gas become 0 moles of gas.
ΔS is negative.
! Count moles of **gas** first. They matter far more than moles of solid or liquid.
* Heating makes the Maxwell-Boltzmann curve wider, so energy is spread among more levels. That’s why entropy rises.
: Entropy | A measure of how dispersed matter and energy are, S.

# 9.2 | Calculate ΔS° from standard entropies
= ΔS° = Σ nS°(products) − Σ nS°(reactants) | S° in J/(mol·K)
Unlike ΔH°_{f}, the standard entropy S° of an element is **not zero**. Every substance above 0 K has some entropy.
@table Substance | S° (J/(mol·K))
N₂(g) | 192
H₂(g) | 131
NH₃(g) | 193
H₂O(l) | 70
H₂O(g) | 189
? Find ΔS° for N₂(g) + 3 H₂(g) → 2 NH₃(g).
Products: 2(193) = 386
Reactants: 192 + 3(131) = 585
386 − 585 = −199 J/(mol·K)
The negative sign makes sense, since 4 moles of gas become 2.
? Which has the higher S°, H₂O(l) or H₂O(g)? Explain.
Gas particles are far apart and move freely, so matter and energy are more dispersed.
H₂O(g), 189 compared with 70
! Entropy is in **joules**, and enthalpy is usually in **kilojoules**. You’ll need to convert in the next topic.
: Standard entropy | The entropy of one mole of a substance at standard conditions, S°.

# 9.3 | Use Gibbs free energy to decide if a process is favored
= ΔG° = ΔH° − TΔS° | T in kelvin. Change ΔS° to kJ first
= ΔG° = Σ nΔG°_{f}(products) − Σ nΔG°_{f}(reactants)
If **ΔG° < 0**, the process is **thermodynamically favored** (it can happen without outside energy).
@table ΔH | ΔS | Favored
− | + | At all temperatures
+ | − | At no temperature
− | − | At low temperatures
+ | + | At high temperatures
@graph Temperature (K) | ΔG° (kJ/mol)
ΔH +, ΔS + (ice melting): 200,1.6 273,0 350,-1.7
. 273 0 favored above 273 K
? For CaCO₃ → CaO + CO₂, ΔH° = +178 kJ/mol and ΔS° = +161 J/(mol·K). Above what temperature is it favored?
Set ΔG° = 0: T = ΔH°/ΔS°
T = 178 / 0.161
About 1,110 K
! “Favored” replaces the word “spontaneous.” It doesn’t mean fast.
* If signs of ΔH and ΔS **match**, temperature decides. If they’re **opposite**, it doesn’t.
: Gibbs free energy | G. The sign of ΔG shows whether a process is thermodynamically favored.
: Thermodynamically favored | Able to happen without continuous outside energy, with ΔG° < 0.

# 9.4 | Explain why some favored reactions don’t seem to happen
A reaction can be favored (ΔG° < 0) and still be too slow to notice, because its **activation energy is high**. It’s under **kinetic control**.
@graph Reaction progress | Free energy
~Diamond to graphite: 0,30 1.5,32 3,85 4,100 5,82 6.5,29 8,27
. 0.3 30 diamond
. 4 100 very high E_{a}

Diamond turning into graphite has ΔG° = −2.9 kJ/mol, so it’s favored. But the activation energy is so high that diamonds last for billions of years.
@table Question | Look at
Will it happen? | ΔG° (thermodynamics)
How fast? | E_{a} (kinetics)
? A mixture of H₂ and O₂ can sit for years at room temperature, though ΔG° = −474 kJ/mol for making 2 mol of water. Why? What would start it?
The reaction is favored, but its activation energy is high.
Few collisions have enough energy.
A spark or a catalyst such as platinum starts it.
! Don’t say “nothing happens, so it isn’t favored.” And don’t say a catalyst makes ΔG° more negative. It only lowers E_{a}.
: Kinetic control | When a favored reaction is very slow because of a high activation energy.

# 9.5 | Connect ΔG° with K
= ΔG° = −RT ln K | R = 8.314 J/(mol·K)
= K = e^{−ΔG°/RT}
@table ΔG° | K | At equilibrium
Negative | Greater than 1 | Mostly products
Zero | 1 | Similar amounts
Positive | Less than 1 | Mostly reactants
@graph ΔG° (kJ/mol) | log K
At 298 K: -40,7 0,0 40,-7
. 0 0 K = 1
? Find K at 298 K if ΔG° = −11.4 kJ/mol.
ln K = 11,400 / (8.314 × 298) = 4.60
K = e^{4.60}
About 99
? Is ΔG° positive or negative for a weak acid ionizing in water?
K_{a} is less than 1.
ln K is negative, so ΔG° is positive.
**Why they’re linked:** a system moves toward its lowest free energy. If products have much lower free energy than reactants, that lowest point is close to all products, so K is large.
! Use **joules** for ΔG° here, because R is in joules. And use ln, not log.
* Quick check: opposite signs. If ln K is positive, ΔG° is negative.
: Standard free energy change | ΔG°, the free energy change at standard conditions, related to K by ΔG° = −RT ln K.

# 9.6 | Explain dissolving with enthalpy and entropy
Whether a salt dissolves depends on ΔG° = ΔH° − TΔS°. Three things happen.
@table Step | Enthalpy | Entropy
Break up the solid’s ions | Takes in energy | Increases a lot
Separate water molecules | Takes in energy | Increases
Water surrounds the ions | Gives out energy | Decreases, because water gets organized
@fig 400 170 Energy goes in to separate, and comes out when ions are hydrated
l 20 120 110 120 K 4
l 150 30 250 30 K 4
l 290 105 380 105 K 4
a 100 110 160 42 R
a 240 42 300 96 G
t 65 140 solid + water
t 200 14 separated
t 335 126 solution
tr 118 68 in
tl 282 62 out

NH₄NO₃ dissolves even though it’s **endothermic** (cold packs), because the entropy increase is large enough to make ΔG° negative.
? A salt has ΔH°_{soln} = +25 kJ/mol and ΔS°_{soln} = +108 J/(mol·K). Is it soluble at 298 K?
ΔG° = 25 − 298(0.108) = 25 − 32.2
−7.2 kJ/mol, so dissolving is favored
! Entropy doesn’t always rise when salts dissolve. Small ions with large charges can organize so much water that ΔS° is negative.
: Enthalpy of solution | The heat taken in or given out when a substance dissolves.
: Hydration | Water molecules surrounding and attracting an ion.

# 9.7 | Use a favored reaction to drive an unfavored one
An unfavored reaction (ΔG° > 0) can be **driven** by coupling it with a very favored one, as long as they share an **intermediate** and the total ΔG° is negative.
@table Reaction | ΔG° (kJ/mol)
Cu₂S → 2 Cu + S | +86
S + O₂ → SO₂ | −300
**Total:** Cu₂S + O₂ → 2 Cu + SO₂ | −214

Sulfur is made in the first and used in the second, which links them.
@fig 380 150 ATP pays for an unfavored step in your cells
r 10 30 150 40 p Build: ΔG° = +14
r 10 90 150 40 g ATP: ΔG° = −31
a 170 75 220 75 K
r 230 55 140 44 y Total: −17

**Other ways to supply energy:** electricity (electrolysis, charging a battery) and light (photosynthesis).
? Reaction 1: A → B, ΔG° = +25. Reaction 2: B → C, ΔG° = −40. Can A be turned into C?
A → C: +25 − 40 = −15 kJ/mol
Yes. B is used up as fast as it forms, which pulls the first reaction forward.
! Coupling doesn’t change the ΔG° of either reaction. Only the **sum** is negative.
: Coupled reactions | Reactions that share an intermediate, so a favored one drives an unfavored one.

# 9.8 | Name the parts of electrochemical cells
In both kinds of cell, **oxidation happens at the anode** and **reduction happens at the cathode** (An Ox, Red Cat). Electrons travel in the wire from **anode to cathode**.
@fig 400 230 A galvanic cell: Zn + Cu²⁺ → Zn²⁺ + Cu
r 30 110 130 95 b
r 240 110 130 95 b
r 75 60 26 115 s Zn
r 300 60 26 115 o Cu
p K 3 M88 60V25H313V60
a 160 25 240 25 R
t 200 44 e⁻
p y 12 M130 160V88H270V160
p V 5 M130 160V88H270V160
t 200 78 salt bridge
t 88 218 anode (−)
t 313 218 cathode (+)
t 50 128 Zn²⁺
t 350 128 Cu²⁺
@table | Galvanic (voltaic) | Electrolytic
ΔG° | Negative, favored | Positive, not favored
E°_{cell} | Positive | Negative
Energy | Chemical → electrical | Electrical → chemical
Example | Battery in use | Charging a battery, plating metal

**Salt bridge:** its ions move to keep both sides neutral. **Anions go to the anode**, and cations go to the cathode. Without it, current stops.
**Mass:** a metal anode that’s being oxidized gets lighter, and metal builds up on the cathode.
! Electrons never swim through the solution or the salt bridge. Ions move there, and electrons move in the wire.
: Anode | The electrode where oxidation happens.
: Cathode | The electrode where reduction happens.
: Salt bridge | A link with ions that keeps both half-cells electrically neutral.
: Electrolytic cell | A cell that uses electricity to force an unfavored reaction.

# 9.9 | Calculate cell potential and relate it to ΔG°
= E°_{cell} = E°_{reduction}(cathode) − E°_{reduction}(anode)
= ΔG° = −nFE° | n = moles of electrons, F = 96,485 C/mol, 1 V = 1 J/C
@table Half-reaction | E° (V)
Ag⁺ + e⁻ → Ag | +0.80
Cu²⁺ + 2 e⁻ → Cu | +0.34
Zn²⁺ + 2 e⁻ → Zn | −0.76

A more positive E° means a stronger pull on electrons, so that half-reaction is the **reduction** in a galvanic cell. Flip the other one.
? Find E° and ΔG° for a galvanic cell of Zn and Ag.
Cathode Ag, anode Zn: 0.80 − (−0.76) = 1.56 V
Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag, so n = 2
ΔG° = −(2)(96,485)(1.56) = −301,000 J
−301 kJ/mol
@fig 380 130 Three ways to say “favored”
r 10 40 105 44 g ΔG° < 0
r 138 40 105 44 g E° > 0
r 266 40 105 44 g K > 1
b 118 62 135 62 K
b 246 62 263 62 K
t 190 108 they always go together
! **Never multiply E°** by a coefficient. Voltage doesn’t depend on amount. ΔG° does, through n.
: Cell potential | The voltage of a cell, Ecell.
: Standard reduction potential | The tendency of a half-reaction to gain electrons, in volts.
: Faraday’s constant | The charge of one mole of electrons, 96,485 C.

# 9.10 | Predict how concentration changes a cell’s voltage
E° is for standard conditions (1 M, 1 atm). In a real cell, concentrations change, and the voltage does too. The farther from equilibrium, the higher the voltage.
= E = E° − (RT / nF) ln Q | the Nernst equation, on the formula sheet
@table Compare | Voltage
Q < 1 (more reactant ions) | E > E°
Q = 1 | E = E°
Q > 1 (more product ions) | E < E°
Q = K | E = 0, a dead battery
@graph Time in use | Cell voltage (V)
~Battery: 0,1.12 2,1.11 4,1.1 6,1.08 8,1.04 9.2,0.9 9.8,0.4 10,0
. 10 0 Q = K
? For Zn + Cu²⁺ → Zn²⁺ + Cu, what happens to E if [Cu²⁺] is raised to 2 M with [Zn²⁺] at 1 M?
Q = [Zn²⁺]/[Cu²⁺] = 0.5, less than 1
ln Q is negative, so E rises above E°.

**Concentration cell:** the same metal on both sides with different ion concentrations. E° = 0, but it still makes voltage. Electrons flow toward the **more concentrated** side, where metal ions are reduced.
! You usually only need to say **up or down and why**, using Q compared with K, not a long calculation.
: Nernst equation | Gives cell voltage at concentrations that aren’t standard.
: Concentration cell | A cell with the same half-reaction on both sides at different concentrations.

# 9.11 | Calculate amounts in electrolysis with Faraday’s law
Current is how much charge passes each second. From current and time you can count electrons, and then atoms.
= I = q / t | I in amperes (C/s), q in coulombs, t in **seconds**
@flow
current × time | gives charge in coulombs
÷ 96,485 C/mol | gives moles of electrons
÷ electrons per ion | gives moles of metal
× molar mass | gives grams
? How many grams of Cu plate out when 3.00 A runs through CuSO₄ for 40.0 minutes?
q = 3.00 × 2,400 s = 7,200 C
7,200 / 96,485 = 0.0746 mol e⁻
Cu²⁺ + 2 e⁻ → Cu, so 0.0373 mol Cu
0.0373 × 63.55 = 2.37 g
@bars Moles of metal from 6 mol of electrons
Ag⁺ (1 e⁻ each) | 100 | 6 mol
Cu²⁺ (2 e⁻ each) | 50 | 3 mol
Al³⁺ (3 e⁻ each) | 33 | 2 mol
! Change minutes or hours to **seconds**, and don’t forget the ion’s charge.
* Track units: A = C/s. If the units cancel to grams, your setup is right.
: Electrolysis | Using electric current to drive an unfavored reaction.
: Faraday’s law | The amount of substance made in electrolysis is proportional to the charge that passes.
: Ampere | The unit of current, one coulomb per second.
`;
