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
`;
