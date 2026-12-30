export default String.raw`
q 5.1 | For N₂ + 3 H₂ → 2 NH₃, H₂ is used at 0.060 M/s. At what rate is NH₃ formed?
+ 0.040 M/s
- 0.060 M/s
- 0.090 M/s
- 0.020 M/s
= 2 NH₃ form for every 3 H₂ used: 0.060 × 2/3 = 0.040 M/s.

q 5.2 | When [X] is tripled and everything else is constant, the rate goes up 9 times. What is the order in X?
+ 2
- 3
- 9
- 1
= Set 3 to the power m equal to 9. That gives m = 2, so it’s second order in X.

q 5.2 | A rate constant has units of M⁻¹s⁻¹. What is the overall order?
+ Second
- Zero
- First
- Third
= rate (M/s) = k × M². So k has units of M/s ÷ M² = 1/(M·s).

q 5.3 | A plot of ln[A] against time is a straight line with a slope of −0.035 s⁻¹. What is the half-life?
+ 20. s
- 29 s
- 0.024 s
- 0.035 s
= ln[A] being linear means first order, with k = 0.035 s⁻¹. t½ = 0.693/0.035 = 20. s.

q 5.5 | Why does raising the temperature speed up a reaction?
+ A larger fraction of particles has at least the activation energy
- The activation energy gets smaller
- The reaction releases more energy
- Particles always collide with the right orientation
= The energy distribution shifts to higher energies, so more collisions can pass Eₐ. Eₐ itself stays the same.

q 5.7 | Step 1: Cl + O₃ → ClO + O₂. Step 2: ClO + O → Cl + O₂. What is the role of ClO?
+ Intermediate
- Catalyst
- Reactant in the overall equation
- Product in the overall equation
= ClO is made in step 1 and used in step 2. Cl is the catalyst, because it’s used first and made again.

q 5.8 | The observed rate law for 2 A + B → C is rate = k[A][B]. Which first step, if slow, fits?
+ A + B → D
- A + A → D
- 2 A + B → C
- B → D
= The slow first step must have one A and one B as reactants to give k[A][B].

q 5.11 | What does a catalyst change?
+ The activation energy of both the forward and the reverse reaction
- The energy difference between reactants and products
- The amount of product at equilibrium
- The energy of the reactant particles
= A catalyst lowers both hills by the same amount. Start and end points stay where they are.

f 5.2, 5.8, 5.9 | Nitric oxide and hydrogen
Data were collected for 2 NO + 2 H₂ → N₂ + 2 H₂O at constant temperature.
@table Trial | [NO] (M) | [H₂] (M) | Initial rate (M/s)
1 | 0.10 | 0.10 | 0.0050
2 | 0.20 | 0.10 | 0.0200
3 | 0.20 | 0.20 | 0.0400

a 2 | Determine the order in each reactant. Justify with data.
* Second order in NO: in trials 1 and 2, [NO] doubles and the rate goes up 4 times
* First order in H₂: in trials 2 and 3, [H₂] doubles and the rate doubles
= From trial 1 to 2, [NO] doubles with [H₂] constant and the rate goes up 4 times, so it’s second order in NO. From trial 2 to 3, [H₂] doubles with [NO] constant and the rate doubles, so it’s first order in H₂.
a 1 | Calculate k, with units.
* 5.0 M⁻²s⁻¹
= k = 0.0050 / (0.10² × 0.10) = 5.0 M⁻²s⁻¹.
a 2 | A student proposes this mechanism. Step 1 (fast): 2 NO ⇌ N₂O₂. Step 2 (slow): N₂O₂ + H₂ → N₂O + H₂O. Step 3 (fast): N₂O + H₂ → N₂ + H₂O. Show that it fits the rate law.
* Slow step: rate = k₂[N₂O₂][H₂], and equilibrium gives [N₂O₂] = (k₁/k₋₁)[NO]²
* Substituting gives rate = k[NO]²[H₂]
= The slow step gives rate = k₂[N₂O₂][H₂]. For the fast equilibrium, k₁[NO]² = k₋₁[N₂O₂], so [N₂O₂] = (k₁/k₋₁)[NO]². Substituting gives rate = k[NO]²[H₂], which matches the data.
a 1 | Identify the intermediates.
* N₂O₂ and N₂O
= N₂O₂ and N₂O. Each is made in one step and used in the next, and neither is in the overall equation.

f 5.1, 5.5 | Making a reaction go faster
Marble chips, CaCO₃, react with excess HCl to make CO₂. Three trials used 5.0 g of marble.
@table Trial | Form of marble | HCl (M) | Temperature (°C) | Time to finish (s)
1 | Chips | 1.0 | 25 | 240
2 | Powder | 1.0 | 25 | 45
3 | Chips | 1.0 | 45 | 70

a 1 | Explain why trial 2 is faster than trial 1.
* Powder has more surface area, so there are more collisions
= Powder has more surface touching the acid, so there are more collisions each second.
a 2 | Explain why trial 3 is faster than trial 1.
* Particles move faster and collide more often
* A larger share of collisions has at least the activation energy
= At a higher temperature particles move faster and collide more often. More importantly, a larger share of the collisions has enough energy to react.
a 1 | Compare the total amounts of CO₂ made in the three trials.
* The same
= They’re the same, because each trial uses 5.0 g of marble and excess acid.

f 5.2 | Finding a rate law from initial rates
Data for 2 A + B → C are in the table.
@table Trial | [A] (M) | [B] (M) | Initial rate (M/s)
1 | 0.10 | 0.10 | 3.0 × 10⁻³
2 | 0.20 | 0.10 | 6.0 × 10⁻³
3 | 0.20 | 0.30 | 5.4 × 10⁻²

a 2 | Determine the order for each reactant. Show how you know.
~ 5.4/0.6 = 9
* First order in A, because doubling [A] doubles the rate
* Second order in B, because tripling [B] makes the rate 9 times as large
= From trial 1 to 2, [A] doubles and the rate doubles, so it’s first order in A. From trial 2 to 3, [B] triples and the rate is 9 times larger, so it’s second order in B.
a 1 | Calculate the rate constant, with units.
~ 0.003/(0.1*0.01) = 3
* 3.0 M⁻²·s⁻¹
= k = 3.0 × 10⁻³/((0.10)(0.10)²) = 3.0 M⁻²·s⁻¹.
a 1 | Predict the rate when [A] = 0.050 M and [B] = 0.20 M.
~ 3*0.05*0.04 = 0.006
* 6.0 × 10⁻³ M/s
= rate = (3.0)(0.050)(0.20)² = 6.0 × 10⁻³ M/s.

f 5.3 | Which graph is a straight line?
The decay of a drug in the blood was measured.
@table Time (h) | [Drug] (μM) | ln [Drug]
0 | 80.0 | 4.38
2 | 56.6 | 4.04
4 | 40.0 | 3.69
6 | 28.3 | 3.34

a 1 | Identify the order of the reaction, and explain how the data show it.
* First order, because ln [drug] falls by equal amounts in equal times
= It’s first order. ln [drug] drops by about 0.35 every 2 hours, so its graph against time is a straight line.
a 1 | Determine the half-life.
* 4 hours
= The concentration falls from 80.0 to 40.0 in 4 hours, so the half-life is 4 h.
a 1 | Calculate the rate constant.
~ 0.693/4 = 0.173
* 0.17 h⁻¹
= k = 0.693/4.0 = 0.17 h⁻¹.
a 1 | Calculate the concentration after 12 hours.
~ 80/8 = 10
* 10 μM
= 12 h is three half-lives: 80 → 40 → 20 → 10 μM.

f 5.3 | Radioactive dating
Carbon-14 decays with first-order kinetics and has a half-life of 5,730 years. A piece of old wood has 30.0% of the carbon-14 of living wood.
a 1 | Calculate the rate constant.
~ 0.693/5730*10000 = 1.209
* 1.21 × 10⁻⁴ per year
= k = 0.693/5,730 = 1.21 × 10⁻⁴ yr⁻¹.
a 2 | Calculate the age of the wood.
~ -ln(0.3)/0.000121 = 9950
* Uses ln([A]/[A]₀) = −kt
* About 9,950 years
= ln(0.300) = −(1.21 × 10⁻⁴)t, so t = 1.204/(1.21 × 10⁻⁴) = 9,950 years.
a 1 | Explain why this method can’t date a rock that is 100 million years old.
* Almost no carbon-14 would be left, or rocks never held living carbon
= After about 17,000 half-lives, none would be left to measure. Most rocks also never took in carbon from the air.

f 5.6, 5.10 | Reading an energy profile
The energy of a two-step reaction is shown.
@grid Reaction progress | Potential energy (kJ/mol)
~Energy: 0,50 1,50 2,130 3,80 4,110 5,10 6,10
. 0.5 50 50
. 2 130 130
. 3 80 80
. 4 110 110
. 5.5 10 10

a 1 | Identify which step is the slow step, and explain.
* The first, because it has the larger activation energy
= The first step. Its activation energy is 130 − 50 = 80 kJ/mol, and that of the second is only 110 − 80 = 30 kJ/mol.
a 1 | Calculate ΔH for the reaction.
~ 10-50 = -40
* −40 kJ/mol
= 10 − 50 = −40 kJ/mol.
a 1 | Describe what the lowest point between the two peaks stands for.
* An intermediate
= It’s an intermediate, made in the first step and used in the second.
a 1 | Describe how a catalyst would change the graph.
* Lower peaks (or a different path) with the same start and end
= The peaks would be lower, because the catalyst gives a different path. The energies of the reactants and products stay the same.

f 5.7, 5.8, 5.4 | Testing a mechanism
The rate law for 2 NO₂ + F₂ → 2 NO₂F is rate = k[NO₂][F₂]. A proposed mechanism is:
Step 1: NO₂ + F₂ → NO₂F + F (slow)
Step 2: NO₂ + F → NO₂F (fast)
a 1 | Show that the steps add to the overall equation.
* Adds both and cancels F
= Adding gives 2 NO₂ + F₂ + F → 2 NO₂F + F. The F cancels, leaving 2 NO₂ + F₂ → 2 NO₂F.
a 1 | Identify the intermediate.
* F
= F, which is made in step 1 and used in step 2.
a 1 | Explain how the mechanism agrees with the rate law.
* The slow step has one NO₂ and one F₂, which matches
= The slow step sets the rate. It uses one NO₂ and one F₂, so rate = k[NO₂][F₂].
a 1 | Another student proposes one step: 2 NO₂ + F₂ → 2 NO₂F. Explain why this doesn’t fit.
* It predicts rate = k[NO₂]²[F₂], or three molecules rarely collide at once
= As an elementary step it would give rate = k[NO₂]²[F₂], which doesn’t match the data.

f 5.9 | A fast first step
2 NO + O₂ → 2 NO₂ has this mechanism:
Step 1: 2 NO ⇌ N₂O₂ (fast, reaches equilibrium)
Step 2: N₂O₂ + O₂ → 2 NO₂ (slow)
a 1 | Write the rate law for the slow step.
* rate = k₂[N₂O₂][O₂]
= rate = k₂[N₂O₂][O₂].
a 1 | Explain why this can’t be the final form of the rate law.
* N₂O₂ is an intermediate
= N₂O₂ is an intermediate, and its concentration can’t easily be measured. The rate law should use only reactants.
a 2 | Derive the rate law in terms of reactants.
* Sets k₁[NO]² = k₋₁[N₂O₂]
* rate = k[NO]²[O₂]
= At equilibrium k₁[NO]² = k₋₁[N₂O₂], so [N₂O₂] = (k₁/k₋₁)[NO]². Then rate = k₂(k₁/k₋₁)[NO]²[O₂] = k[NO]²[O₂].

f 5.11 | Two ways to break down hydrogen peroxide
2 H₂O₂ → 2 H₂O + O₂ is slow at room temperature. With iodide it goes by: H₂O₂ + I⁻ → H₂O + IO⁻ (slow), then H₂O₂ + IO⁻ → H₂O + O₂ + I⁻ (fast).
a 1 | Identify the catalyst and explain.
* I⁻, because it’s used first and made again at the end
= I⁻. It’s used in the first step and made again in the second, so it isn’t used up.
a 1 | Identify the intermediate and explain.
* IO⁻, because it’s made and then used
= IO⁻. It’s made in the first step and used up in the second.
a 1 | Write the rate law.
* rate = k[H₂O₂][I⁻]
= rate = k[H₂O₂][I⁻], from the slow step.
a 1 | Explain, using collisions, why the catalyst makes the reaction faster at the same temperature.
* Lower activation energy, so more collisions have enough energy
= The new path has a lower activation energy. The energies of the molecules are the same, but a larger share of collisions now has enough.

f 5.5, 5.2 | Collisions that don’t work
For the reaction NO + O₃ → NO₂ + O₂, only a small part of the collisions leads to products.
a 2 | Describe two things a collision needs to lead to products.
* Enough energy
* The right orientation
= The molecules must collide with at least the activation energy. They must also be turned the right way, so the N of NO hits an end O of O₃.
a 1 | The volume of the container is cut in half. Explain the effect on the rate.
* The rate rises, because concentrations are higher and there are more collisions
= Both concentrations double, so molecules collide more often. For rate = k[NO][O₃] the rate becomes 4 times as large.
a 1 | Describe how a graph of the number of molecules against energy changes at a higher temperature.
* It’s lower and wider, with more molecules above the activation energy
= The peak moves to the right and gets lower. A larger area lies to the right of the activation energy.
`;
