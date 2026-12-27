export default String.raw`
# 7.1 | Explain what equilibrium is at the particle level
Many reactions are **reversible** (⇌). As products build up, the reverse reaction speeds up, until the two rates match. That’s **dynamic equilibrium**.
@graph Time | Concentration (M)
~Reactant: 0,1 1,0.7 2,0.54 3,0.45 4,0.41 5,0.4 8,0.4
~Product: 0,0 1,0.3 2,0.46 3,0.55 4,0.59 5,0.6 8,0.6
| 5 equilibrium
@graph Time since the start | Reaction rate
~Forward rate: 0,10 1,7 2,5.4 3,4.5 4,4.1 5,4 8,4
~Reverse rate: 0,0 1,2 2,3.07 3,3.67 4,3.93 5,4 8,4
| 5 equal rates

At equilibrium, **rates are equal** and **concentrations stay constant**. Both reactions keep going.
Examples: water evaporating and condensing in a closed bottle, a salt dissolving in a full solution, and a weak acid giving up H⁺.
! Equal **rates**, not equal **concentrations**. A mixture can be 99% product and still be at equilibrium.
* Look for where the concentration lines go **flat**. That’s when equilibrium begins, not where they cross.
: Dynamic equilibrium | The state in which forward and reverse reactions have equal rates, so concentrations don’t change.
: Reversible reaction | A reaction that can go in both directions.

# 7.2 | Tell which way a reaction is moving from its rates
Compare the two rates to see the **net** direction.
@table Rates | Net change
Forward > reverse | More products form
Reverse > forward | More reactants form
Forward = reverse | Equilibrium, no net change
@fig 390 140 The longer arrow shows the faster direction
t 45 40 forward wins
a 20 65 75 65 G
a 60 82 38 82 R
t 190 40 equilibrium
a 163 65 218 65 G
a 218 82 163 82 R
t 335 40 reverse wins
a 325 65 347 65 G
a 365 82 308 82 R
t 45 112 → products
t 190 112 no net change
t 335 112 ← reactants

A mixture that starts with only reactants has a reverse rate of zero, so it must move forward. As it moves, the forward rate falls and the reverse rate rises until they meet.
? In a flask with N₂O₄ ⇌ 2 NO₂, the forward rate is 0.08 M/s and the reverse rate (for the same step) is 0.03 M/s. What’s happening?
The forward rate is larger.
NO₂ is increasing and N₂O₄ is decreasing.
You can start from either side. The same total amount of atoms, at the same temperature, reaches the same equilibrium.
! “Reversible” doesn’t mean the reaction undoes itself completely. It settles at a balance.
: Net reaction | The overall change after subtracting the slower direction from the faster one.

# 7.3 | Write expressions for K and Q
For a A + b B ⇌ c C + d D:
= K_{c} = [C]^{c}[D]^{d} / ([A]^{a}[B]^{b}) | concentrations at **equilibrium**
= K_{p} = (P_{C})^{c}(P_{D})^{d} / ((P_{A})^{a}(P_{B})^{b}) | partial pressures at equilibrium
**Q**, the reaction quotient, has the same form but uses concentrations at **any moment**.
**Leave out solids and pure liquids** (including water as the solvent), because their concentrations don’t change.
@table Reaction | K
N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) | K_{c} = [NH₃]² / ([N₂][H₂]³)
CaCO₃(s) ⇌ CaO(s) + CO₂(g) | K_{p} = P_{CO₂}
HF(aq) + H₂O(l) ⇌ H₃O⁺(aq) + F⁻(aq) | K_{a} = [H₃O⁺][F⁻] / [HF]
? Write K_{c} for 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g).
Products over reactants, coefficients as exponents
K_{c} = [SO₃]² / ([SO₂]²[O₂])

Unlike in a rate law, here you **do** use the coefficients of the balanced equation.
! Add nothing inside K. Terms are multiplied, never added. And K is reported without units.
: Equilibrium constant, K | The value of products over reactants, each raised to its coefficient, at equilibrium.
: Reaction quotient, Q | The same ratio at any moment, not only at equilibrium.

# 7.4 | Calculate K from equilibrium data
Put the equilibrium values straight into the expression.
? At equilibrium, [N₂] = 0.50 M, [H₂] = 0.20 M and [NH₃] = 0.10 M. Find K_{c} for N₂ + 3 H₂ ⇌ 2 NH₃.
K = (0.10)² / ((0.50)(0.20)³)
= 0.010 / 0.0040
K = 2.5
If you know the start and one equilibrium value, use a **RICE table** to find the rest.
@table  | N₂O₄ | 2 NO₂
Initial (M) | 0.100 | 0
Change | −x | +2x
Equilibrium | 0.100 − x | 2x
? N₂O₄ starts at 0.100 M. At equilibrium [NO₂] = 0.040 M. Find K_{c}.
2x = 0.040, so x = 0.020
[N₂O₄] = 0.100 − 0.020 = 0.080 M
K = (0.040)² / 0.080
K = 0.020
! The **change** row follows the coefficients. The initial and equilibrium rows don’t have to.
* Check whether you were given moles or molarity. Divide moles by liters before you use K_{c}.
: RICE table | A table of the reaction, initial amounts, changes and equilibrium amounts.

# 7.5 | Say what the size of K means
K compares products with reactants at equilibrium.
@table K | At equilibrium
Much larger than 1 (like 10⁸) | Mostly products
Near 1 | Plenty of both
Much smaller than 1 (like 10⁻⁸) | Mostly reactants
@fig 400 130 Small K, middle K and large K
r 15 20 100 60 g
r 100 20 15 60 o
r 150 20 50 60 g
r 200 20 50 60 o
r 285 20 15 60 g
r 300 20 85 60 o
t 65 104 K ≪ 1
t 200 104 K ≈ 1
t 335 104 K ≫ 1

(Green is reactant, and orange is product.)
? HCl has K_{a} far greater than 1, and HF has K_{a} = 6.8 × 10⁻⁴. Which one is mostly ions in water?
A very large K means almost all product, which is ions.
HCl is a strong acid. HF stays mostly as HF molecules.
When K is huge, you can treat the reaction as going to completion. When it’s tiny, you can treat the starting amounts of reactants as almost unchanged. You’ll use both shortcuts in acid-base problems.
! K says **how far**, not **how fast**. A reaction with a huge K can take years without a catalyst.
: Magnitude of K | How large K is, which shows whether products or reactants are favored.

# 7.6 | Change K when you change the equation
K belongs to one equation, written one way. Change the equation and K changes too.
@table If you | Then K
Reverse the reaction | Becomes 1/K
Multiply all coefficients by n | Becomes Kⁿ
Add two reactions | Is K₁ × K₂
@fig 390 100 The same equilibrium, written in both directions
r 10 25 165 44 g A ⇌ B, K = 4
r 215 25 165 44 o B ⇌ A, K = ¼
b 180 47 210 47 K
? N₂ + 3 H₂ ⇌ 2 NH₃ has K = 100. Find K for NH₃ ⇌ ½ N₂ + 3/2 H₂.
Reverse: 1/100 = 0.010
Halve the coefficients: (0.010)^{½}
K = 0.10
? AgCl(s) ⇌ Ag⁺ + Cl⁻ has K = 1.8 × 10⁻¹⁰. Ag⁺ + 2 NH₃ ⇌ Ag(NH₃)₂⁺ has K = 1.6 × 10⁷. Find K for AgCl(s) + 2 NH₃ ⇌ Ag(NH₃)₂⁺ + Cl⁻.
Adding the reactions, so multiply
(1.8 × 10⁻¹⁰)(1.6 × 10⁷) = 2.9 × 10⁻³
! With Hess’s law you **add** ΔH values. With K you **multiply**.
: Reciprocal | One divided by a number. Reversing a reaction gives the reciprocal of K.

# 7.7 | Use K to find equilibrium concentrations
@flow
Write the balanced equation and K |
Fill in a RICE table | use x for the change
Put the equilibrium row into K | and solve for x
Check | put your answers back in K
? H₂ + I₂ ⇌ 2 HI, with K = 64. Both reactants start at 0.200 M. Find [HI] at equilibrium.
Equilibrium: H₂ = I₂ = 0.200 − x, and HI = 2x
64 = (2x)² / (0.200 − x)². Take the square root of both sides: 8 = 2x / (0.200 − x)
1.60 − 8x = 2x, so x = 0.160
[HI] = 0.320 M, and [H₂] = [I₂] = 0.040 M

**Small K shortcut:** if K is very small, x is tiny compared with the starting amount, so treat (initial − x) as just the initial value.
? A 0.10 M weak acid has K_{a} = 1.0 × 10⁻⁵. Find [H₃O⁺].
1.0 × 10⁻⁵ = x² / (0.10 − x) ≈ x² / 0.10
x = √(1.0 × 10⁻⁶)
1.0 × 10⁻³ M, which is 1% of 0.10, so the shortcut was fine
! Say why the shortcut works: “K is small, so x is much less than the initial concentration.”
: Approximation | Ignoring x next to a much larger starting concentration when K is very small.

# 7.8 | Read K from a particle diagram
You can count particles to find K or Q if all are in the same volume. For A₂ ⇌ 2 A, though, volume matters, so use the numbers you’re given.
@fig 400 190 A(g) ⇌ B(g). Box 2 has stopped changing, so it’s at equilibrium
r 15 20 105 100 w
r 147 20 105 100 w
r 280 20 105 100 w
o 35 42 8 g
o 62 40 8 g
o 90 45 8 g
o 38 72 8 g
o 66 70 8 g
o 95 74 8 g
o 45 100 8 g
o 85 102 8 g
o 168 42 8 g
o 195 40 8 o
o 225 45 8 o
o 170 72 8 o
o 198 70 8 g
o 228 74 8 o
o 178 100 8 o
o 218 102 8 o
o 300 42 8 o
o 328 40 8 g
o 358 45 8 o
o 303 72 8 o
o 330 70 8 o
o 360 74 8 g
o 310 100 8 o
o 350 102 8 o
t 67 145 1: start
t 200 145 2: later
t 332 145 3: much later
? Use the diagram to find K for A ⇌ B (A green, B orange).
Box 2: 2 A and 6 B. Box 3: 2 A and 6 B, so nothing changes.
K = 6 / 2 = 3
? In another box there are 4 A and 4 B. Which way will the reaction go?
Q = 4 / 4 = 1, which is less than K = 3
Toward B, until B/A = 3
! Particles in box 3 may have switched places. Equilibrium is about the **numbers** staying the same.
: Particulate diagram | A picture that shows the relative number of each kind of particle.

# 7.9 | Predict how an equilibrium responds to stress
**Le Châtelier’s principle:** if you disturb a system at equilibrium, it shifts to partly undo the change.
@table Stress | Shift
Add a reactant | Toward products
Remove a product | Toward products
Smaller volume (higher pressure) | Toward fewer moles of gas
Larger volume | Toward more moles of gas
Heat an exothermic reaction | Toward reactants, and K gets smaller
Heat an endothermic reaction | Toward products, and K gets larger
Add a catalyst or an inert gas (same volume) | No shift
@graph Time | Concentration
N₂: 0,2 3,2 3,3 3.8,2.7 5,2.55 9,2.55
H₂: 0,4 3,4 3.8,3.1 5,2.65 9,2.65
NH₃: 0,1 3,1 3.8,1.6 5,1.9 9,1.9
| 3 N₂ added

N₂ jumps, then partly falls. H₂ drops and NH₃ rises.
? For N₂ + 3 H₂ ⇌ 2 NH₃ (ΔH = −92 kJ), how could you get more NH₃?
4 moles of gas become 2, so use high pressure.
It’s exothermic, so use a lower temperature.
Remove NH₃ as it forms.
! Treat heat like a reactant (endothermic) or a product (exothermic). Only a **temperature** change alters K.
: Le Châtelier’s principle | A system at equilibrium shifts to partly undo a change.
: Stress | A change in concentration, pressure, volume or temperature.

# 7.10 | Use Q and K to explain a shift
Le Châtelier tells you the direction. **Comparing Q with K** explains why, and that’s what earns points on the exam.
@table Compare | Meaning | The reaction moves
Q < K | Too few products | Toward products
Q = K | At equilibrium | No net change
Q > K | Too many products | Toward reactants
@fig 380 130 Q always moves toward K
l 30 65 350 65 K 3
l 190 45 190 85 R 4
t 190 28 K
a 60 65 120 65 G
a 320 65 260 65 G
t 85 100 Q < K
t 295 100 Q > K
? K_{c} = 0.50 for PCl₅ ⇌ PCl₃ + Cl₂. A flask has [PCl₅] = 0.20, [PCl₃] = 0.40 and [Cl₂] = 0.40 M. Which way does it go?
Q = (0.40)(0.40) / 0.20 = 0.80
0.80 > 0.50
Toward PCl₅ (reactants)
? Why does N₂ + 3 H₂ ⇌ 2 NH₃ shift right when volume is halved?
All pressures double. Q becomes K × 2² / (2 × 2³) = K/4.
Q < K, so more NH₃ forms.
! Adding a reactant makes Q smaller than K. **K hasn’t changed.** With temperature, it’s K that moves.
: Q < K | The reaction makes more products until Q equals K.

# 7.11 | Calculate solubility from Ksp, and Ksp from solubility
When a slightly soluble salt dissolves, it reaches an equilibrium. Its constant is the **solubility product, K_{sp}**.
AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq), so K_{sp} = [Ag⁺][Cl⁻]
**Molar solubility (s)** is how many moles dissolve in 1 L.
@table Salt type | Ions in terms of s | K_{sp}
AgCl | s, s | s²
CaF₂ | s, 2s | 4s³
Fe(OH)₃ | s, 3s | 27s⁴
? CaF₂ has K_{sp} = 3.9 × 10⁻¹¹. Find its molar solubility.
K_{sp} = [Ca²⁺][F⁻]² = (s)(2s)² = 4s³
s³ = 9.75 × 10⁻¹²
s = 2.1 × 10⁻⁴ M
## Will a solid form?
Calculate Q with the ion concentrations **after mixing**. If Q > K_{sp}, a precipitate forms.
@fig 390 120 Compare Q with Ksp
r 10 25 110 44 b Q < K_{sp}
r 140 25 110 44 y Q = K_{sp}
r 270 25 110 44 o Q > K_{sp}
t 65 94 more dissolves
t 195 94 saturated
t 325 94 solid forms
! A smaller K_{sp} means less soluble only when the salts make the **same number of ions**. Otherwise, calculate s for each.
: Solubility product, Ksp | The equilibrium constant for a solid dissolving into ions.
: Molar solubility | Moles of a salt that dissolve in one liter to make a saturated solution.

# 7.12 | Explain why a common ion lowers solubility
If one of a salt’s ions is **already** in the water, less of the salt dissolves. This is the **common-ion effect**.
@bars Solubility of AgCl (mol/L)
In pure water | 100 | 1.3 × 10⁻⁵
In 0.10 M NaCl | 3 | 1.8 × 10⁻⁹
? K_{sp} of AgCl is 1.8 × 10⁻¹⁰. Find its molar solubility in 0.10 M NaCl.
[Cl⁻] = 0.10 + s ≈ 0.10, because s is tiny
1.8 × 10⁻¹⁰ = (s)(0.10)
s = 1.8 × 10⁻⁹ M

**Why:** added Cl⁻ makes Q larger than K_{sp}, so the reaction moves toward the solid until Q = K_{sp} again. K_{sp} itself stays the same.
? Which dissolves less PbCl₂: 0.1 M NaNO₃ or 0.1 M CaCl₂?
NaNO₃ shares no ion with PbCl₂.
CaCl₂ gives 0.2 M Cl⁻, a common ion.
Less dissolves in CaCl₂.
! A common ion lowers **solubility**, not K_{sp}. Only temperature changes K_{sp}.
: Common-ion effect | A salt is less soluble in a solution that already has one of its ions.
`;
