export default String.raw`
# 5.1 | Describe reaction rate and what makes it change
**Rate** is how fast a concentration changes with time. Reactants fall and products rise, in the ratio of the balanced equation.
@graph Time (s) | Concentration (M)
~N₂O₅ (reactant): 0,1 1,0.7 2,0.49 3,0.34 5,0.17 8,0.06
~NO₂ (product): 0,0 1,0.6 2,1.02 3,1.32 5,1.66 8,1.88
~O₂ (product): 0,0 1,0.15 2,0.255 3,0.33 5,0.415 8,0.47
= rate = −(1/a) Δ[A]/Δt = (1/b) Δ[B]/Δt | for a A → b B
? In 2 N₂O₅ → 4 NO₂ + O₂, N₂O₅ disappears at 0.30 M/s. How fast does NO₂ appear?
Ratio: 4 NO₂ for every 2 N₂O₅
0.30 × 2 = 0.60 M/s
@table To go faster | Why
Raise concentration (or gas pressure) | More collisions
Raise temperature | More particles have enough energy
More surface area | More places for collisions
Add a catalyst | Lower activation energy
! The slope is steepest at the start, when reactants are most concentrated. Rate usually falls as they’re used up.
: Reaction rate | The change in concentration per unit of time.

# 5.2 | Find a rate law from initial-rate data
A **rate law** shows how rate depends on concentrations.
= rate = k[A]^{m}[B]^{n} | k = rate constant, m and n = orders found by **experiment**
The **overall order** is m + n. If [A] doubles and the rate doesn’t change, the order is 0. If it doubles, the order is 1. If it goes up 4 times, the order is 2.
@table Trial | [A] (M) | [B] (M) | Rate (M/s)
1 | 0.10 | 0.10 | 0.020
2 | 0.20 | 0.10 | 0.040
3 | 0.10 | 0.20 | 0.080
? Use the table to find the rate law and k.
Trials 1 and 2: [A] doubles, rate doubles, so first order in A
Trials 1 and 3: [B] doubles, rate goes up 4 times, so second order in B
rate = k[A][B]²
k = 0.020 / (0.10 × 0.10²) = 20 M⁻²s⁻¹

**Units of k** tell you the overall order: zero M/s, first 1/s, second 1/(M·s), third 1/(M²·s).
! Never use the coefficients of the overall equation as orders. They must come from data (or from an elementary step).
: Rate law | An equation that relates rate to reactant concentrations.
: Reaction order | The exponent of a concentration in the rate law.
: Rate constant | k in the rate law. It changes with temperature, not with concentration.

# 5.3 | Use graphs and integrated rate laws to follow concentration over time
Which graph is a **straight line** tells you the order.
@table Order | Straight-line graph | Slope | Equation
0 | [A] against t | −k | [A]_{t} = [A]₀ − kt
1 | ln[A] against t | −k | ln[A]_{t} = ln[A]₀ − kt
2 | 1/[A] against t | +k | 1/[A]_{t} = 1/[A]₀ + kt
@graph Time (min) | Concentration (M)
~First-order decay: 0,0.8 5,0.4 10,0.2 15,0.1 20,0.05
. 5 0.4 1 half-life
. 10 0.2 2 half-lives
. 15 0.1 3
= t_{½} = 0.693 / k | half-life for a **first-order** reaction. It’s constant
**Radioactive decay is always first order.**
? A first-order reaction has k = 0.0462 min⁻¹. How long until 12.5% of the reactant is left?
t_{½} = 0.693 / 0.0462 = 15.0 min
12.5% = (½)³, so 3 half-lives
45.0 min
! Constant half-life works only for first order. In second order, each half-life is longer than the last.
: Integrated rate law | An equation that gives concentration at any time.
: Half-life | The time for half of a reactant to be used up.

# 5.4 | Write rate laws for elementary reactions
An **elementary reaction** happens in a single step, exactly as written. Only for these can you use coefficients as orders.
@table Elementary step | Molecules that collide | Rate law
A → products | 1 (unimolecular) | rate = k[A]
A + B → products | 2 (bimolecular) | rate = k[A][B]
2 A → products | 2 (bimolecular) | rate = k[A]²
@fig 400 120 Two particles meeting is common. Three at once is very rare
o 50 45 13 g
o 125 45 13 b
a 66 45 80 45 K
a 110 45 96 45 K
o 270 30 13 g
o 345 30 13 b
o 308 90 13 p
a 284 38 294 46 K
a 332 38 320 46 K
a 308 74 308 62 K
t 88 92 common
t 220 92 very rare

Steps with three particles colliding at once are very unlikely, so mechanisms almost never have them.
? What is the rate law for the elementary step NO + O₃ → NO₂ + O₂?
One of each, in a single step
rate = k[NO][O₃]
! If a question gives only an overall equation, don’t assume it’s elementary. The word has to be there, or the reaction has to be a step in a mechanism.
: Elementary reaction | A reaction that happens in one step.
: Molecularity | The number of particles that collide in an elementary step.

# 5.5 | Explain which collisions lead to a reaction
For a collision to work, particles need **enough energy** (at least the activation energy, E_{a}) and the **right orientation**.
@fig 400 160 A collision works only if the right parts meet
o 40 45 12 g
o 60 45 12 g
o 110 45 12 R
o 130 45 16 b
a 74 45 94 45 K
t 90 90 right orientation:\can react
o 260 45 12 g
o 280 45 12 g
o 334 45 16 b
o 358 45 12 R
a 294 45 314 45 K
t 308 90 wrong orientation:\bounces off
@graph Energy of particles | Number of particles
~Lower temperature: 0,0 1,5 2,8 3,6.4 4,3.8 5,1.8 6,0.8 8,0.1
~Higher temperature: 0,0 1,2.6 2,5.2 3,6 4,5.2 5,3.9 6,2.6 8,0.9 9,0.4
| 6 E_{a}

Everything to the right of E_{a} can react. Heating puts **more of the particles** past that line, so the rate goes up a lot.
? Why does a 10 °C rise often about double a rate, when particles move only about 2% faster?
Collisions become only slightly more frequent.
But a much larger fraction of particles now has at least E_{a}.
The larger fraction is the main reason.
! Raising temperature doesn’t lower the activation energy. It gives more particles enough energy to pass it.
: Activation energy | The least energy a collision needs in order to react.
: Orientation | How particles are turned when they collide.

# 5.6 | Read a reaction energy profile
@graph Reaction progress | Potential energy (kJ/mol)
~Energy: 0,50 1.5,53 3,100 4,120 5,98 6.5,23 8,20
. 4 120 transition state
. 0.3 50 reactants
. 7.8 20 products
- **E_{a}** = transition state − reactants. Here, 120 − 50 = 70 kJ/mol.
- **ΔE** = products − reactants. Here, 20 − 50 = −30 kJ/mol, so energy is released.
- **Reverse E_{a}** = transition state − products. Here, 120 − 20 = 100 kJ/mol.

The **transition state** (activated complex) is the unstable top of the hill, where old bonds are partly broken and new ones partly made.
= k = Ae^{−E_{a}/RT} | The Arrhenius equation: a larger E_{a} or lower T gives a smaller k. Calculations with it aren’t on the exam
? Reaction X has E_{a} = 40 kJ/mol and Y has 90 kJ/mol. At the same temperature and with similar orientation, which is faster?
More particles have at least 40 kJ/mol than 90 kJ/mol.
X is faster.
! ΔE doesn’t decide the speed. A reaction that releases lots of energy can be very slow if E_{a} is high.
: Transition state | The highest-energy arrangement between reactants and products.
: Reaction energy profile | A graph of energy as a reaction goes from reactants to products.

# 5.7 | Break a reaction into steps and find intermediates and catalysts
A **mechanism** is the set of elementary steps that add up to the overall reaction.
@table Species | In the steps | In the overall equation?
Intermediate | Made first, then used up | No
Catalyst | Used first, then made again | No
? Step 1: NO₂ + NO₂ → NO₃ + NO. Step 2: NO₃ + CO → NO₂ + CO₂. Find the overall reaction and the intermediate.
Add: 2 NO₂ + NO₃ + CO → NO₃ + NO + NO₂ + CO₂
Cancel NO₃ and one NO₂: NO₂ + CO → NO + CO₂
NO₃ is made in step 1 and used in step 2.
Intermediate: NO₃
@fig 390 120 An intermediate is made in one step and used in the next
r 10 35 100 44 b reactants
r 145 35 100 44 y intermediate
r 280 35 100 44 g products
a 112 57 142 57 K
a 247 57 277 57 K
t 127 100 step 1
t 262 100 step 2

Finding the intermediate in an experiment is good evidence for a mechanism. But evidence can only support a mechanism, not prove it.
! Order tells you which is which. Appears first as a **product**: intermediate. Appears first as a **reactant** and comes back: catalyst.
: Reaction mechanism | The series of elementary steps that make up a reaction.
: Intermediate | A substance made in one step and used up in a later one.

# 5.8 | Use the slow step to get a rate law
The slowest step limits the whole reaction, like the slowest person in a line. It’s the **rate-determining step**.
@fig 400 130 The narrow part sets the flow
f b M20 25H150L175 55H225L250 25H380V105H250L225 75H175L150 105H20Z
t 80 65 fast
t 200 24 slow step
t 315 65 fast
a 182 65 218 65 K

If the **first** step is slow, the rate law comes right from its reactants.
? Step 1 (slow): NO₂ + F₂ → NO₂F + F. Step 2 (fast): NO₂ + F → NO₂F. What’s the rate law?
Use step 1, since it’s the slow one.
rate = k[NO₂][F₂]

**Is a mechanism reasonable?** It has to pass two tests: the steps add up to the overall equation, and its rate law matches the experiment.
? Experiments show rate = k[NO₂]² for NO₂ + CO → NO + CO₂. Which step should be slow?
A step with 2 NO₂ gives k[NO₂]².
Slow step: NO₂ + NO₂ → NO₃ + NO
CO isn’t in the rate law, because it reacts after the slow step.
! Reactants that enter only after the slow step don’t appear in the rate law.
: Rate-determining step | The slowest step in a mechanism, which sets the overall rate.

# 5.9 | Find a rate law when a fast equilibrium comes first
If the slow step comes **after** a fast reversible one, its rate law may contain an intermediate. Rate laws should use only starting reactants, so replace it.
@flow
Write the rate law of the slow step | it has an intermediate in it
Set the fast step’s forward rate = reverse rate | because it’s at equilibrium
Solve for the intermediate |
Substitute | and combine the constants into one k
? Step 1 (fast): NO + Br₂ ⇌ NOBr₂. Step 2 (slow): NOBr₂ + NO → 2 NOBr. Find the rate law.
Slow step: rate = k₂[NOBr₂][NO]
Fast step: k₁[NO][Br₂] = k₋₁[NOBr₂], so [NOBr₂] = (k₁/k₋₁)[NO][Br₂]
Substitute: rate = k₂(k₁/k₋₁)[NO][Br₂][NO]
rate = k[NO]²[Br₂]
@table If the slow step is | Then
First | Write the rate law from its reactants
Later | Use the fast equilibrium to replace the intermediate
! Second order in NO here doesn’t mean that two NO molecules collide in the slow step.
* Quick check: add up the reactants of every step up to and including the slow one, minus intermediates that cancel. Here that’s NO + Br₂ + NO.
: Pre-equilibrium | A fast reversible step that comes before the slow step.

# 5.10 | Read an energy profile with more than one step
Each elementary step has its own hill. The valleys between hills are **intermediates**.
@graph Reaction progress | Potential energy
~Energy: 0,30 1,33 2,62 2.7,70 3.3,60 4,48 4.7,58 5.5,95 6.1,102 6.8,85 8,20 9,15
. 2.7 70 TS 1
. 4 48 intermediate
. 6.1 102 TS 2
- **Two hills** means two steps.
- The step with the largest climb (its own E_{a}) is the slow one. Here, step 1 climbs 40 and step 2 climbs 54, so **step 2 is slow**.
- The overall change is products − reactants: 15 − 30 = −15, so energy is released.
? A profile has 3 peaks. How many steps and intermediates are there?
Peaks = steps = 3
Valleys between them = 2 intermediates
! Peaks are transition states, not intermediates. An intermediate sits in a **valley** and can sometimes be detected.
: Multistep energy profile | An energy graph with one peak for each step of a mechanism.

# 5.11 | Explain how catalysts speed up reactions
A **catalyst** gives the reaction a different path with a **lower activation energy** (or makes good collisions more likely). It isn’t used up overall.
@graph Reaction progress | Potential energy
~Without catalyst: 0,40 1.5,43 3,88 4,105 5,86 6.5,23 8,20
~With catalyst: 0,40 1.5,42 3,62 4,70 5,60 6.5,22 8,20

The start and end don’t move, so **ΔE stays the same**. Forward and reverse both speed up, so equilibrium is reached sooner but isn’t shifted.
@table Type | How it works | Example
Acid-base | Gives or takes a proton, making a new intermediate | H⁺ in making esters
Surface | Reactants stick to a solid, which weakens bonds and lines them up | Pt in a car’s catalytic converter
Enzyme | Substrate binds in the active site | Catalase breaking down H₂O₂
? Step 1: H₂O₂ + I⁻ → H₂O + IO⁻. Step 2: H₂O₂ + IO⁻ → H₂O + O₂ + I⁻. Which is the catalyst?
I⁻ is used in step 1 and made again in step 2.
I⁻ is the catalyst, and IO⁻ is an intermediate.
! A catalyst doesn’t give the particles more energy, and it doesn’t make more product at equilibrium.
: Catalyst | A substance that speeds up a reaction without being used up, by offering a path with lower activation energy.
: Surface catalysis | Catalysis in which reactants bind to the surface of a solid.
`;
