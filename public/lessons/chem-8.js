export default String.raw`
# 8.1 | Relate pH, pOH, H₃O⁺ and OH⁻
An acid raises [H₃O⁺] in water, and a base raises [OH⁻]. (H⁺ and H₃O⁺ mean the same thing here.)
= pH = −log[H₃O⁺] | and [H₃O⁺] = 10^{−pH}
= pOH = −log[OH⁻]
= K_{w} = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25 °C | so pH + pOH = 14.00
@fig 400 120 The pH scale at 25 °C
r 15 35 120 36 o acidic
r 135 35 130 36 g neutral
r 265 35 120 36 b basic
t 20 92 0
t 200 92 7
t 380 92 14
t 78 18 more H₃O⁺
t 325 18 more OH⁻

Water ionizes itself a little: 2 H₂O ⇌ H₃O⁺ + OH⁻. In pure water [H₃O⁺] = [OH⁻], which is what **neutral** means.
? A solution has pH = 4.30. Find [H₃O⁺] and [OH⁻].
[H₃O⁺] = 10^{−4.30} = 5.0 × 10⁻⁵ M
[OH⁻] = 1.0 × 10⁻¹⁴ / 5.0 × 10⁻⁵
2.0 × 10⁻¹⁰ M
! Water’s ionization is endothermic, so K_{w} rises when heated. Pure water at 50 °C has a pH below 7 and is **still neutral**.
* Significant figures: digits **after the decimal** in pH match the significant figures in concentration.
: pH | −log of the hydronium ion concentration. Lower pH means more acidic.
: Kw | The ion product of water, 1.0 × 10⁻¹⁴ at 25 °C.

# 8.2 | Find the pH of strong acids and strong bases
**Strong** acids and bases ionize completely, so you can read [H₃O⁺] or [OH⁻] straight from the concentration.
@table Strong acids | Strong bases
HCl, HBr, HI | Group 1 hydroxides: LiOH, NaOH, KOH
HNO₃, HClO₄, H₂SO₄ (first H) | Group 2: Ca(OH)₂, Sr(OH)₂, Ba(OH)₂
@fig 390 150 A strong acid splits completely. A weak acid mostly doesn’t
r 20 20 150 90 w
r 220 20 150 90 w
o 45 45 12 o H⁺
o 85 50 13 g A⁻
o 125 42 12 o H⁺
o 145 80 13 g A⁻
o 60 86 12 o H⁺
o 100 88 13 g A⁻
r 235 36 40 24 y HA
r 300 32 40 24 y HA
r 240 76 40 24 y HA
o 305 84 12 o H⁺
o 345 76 13 g A⁻
t 95 132 strong
t 295 132 weak
? Find the pH of 0.020 M HNO₃.
Strong, so [H₃O⁺] = 0.020 M
pH = −log(0.020) = 1.70
? Find the pH of 0.015 M Ba(OH)₂.
Each unit gives 2 OH⁻: [OH⁻] = 0.030 M
pOH = 1.52
pH = 14.00 − 1.52 = 12.48
! **Strong** isn’t **concentrated**. 0.001 M HCl is a strong acid in a dilute solution.
: Strong acid | An acid that ionizes completely in water.
: Strong base | A base that breaks up completely to give OH⁻ in water.

# 8.3 | Use Ka and Kb to find the pH of weak acids and bases
Weak acids and bases ionize only a little, so there’s an equilibrium.
= K_{a} = [H₃O⁺][A⁻] / [HA]
= K_{b} = [BH⁺][OH⁻] / [B]
= K_{a} × K_{b} = K_{w} | for a conjugate pair, so pK_{a} + pK_{b} = 14.00
= % ionization = [H₃O⁺]_{equilibrium} / [HA]_{initial} × 100
? Find the pH of 0.20 M CH₃COOH (K_{a} = 1.8 × 10⁻⁵).
x² / 0.20 = 1.8 × 10⁻⁵, since x is small
x = √(3.6 × 10⁻⁶) = 1.9 × 10⁻³ M
pH = 2.72
? Find the pH of 0.10 M NH₃ (K_{b} = 1.8 × 10⁻⁵).
x² / 0.10 = 1.8 × 10⁻⁵, so x = [OH⁻] = 1.3 × 10⁻³ M
pOH = 2.87
pH = 11.13
@graph Initial concentration (M) | Percent ionized (%)
~Acetic acid: 0.005,5.8 0.01,4.2 0.02,3 0.05,1.9 0.1,1.3 0.2,0.95

Diluting a weak acid raises its **percent** ionized, but its pH still rises, because there’s less acid overall.
! For a base, x is [OH⁻], so you get **pOH** first. Don’t forget to turn it into pH.
: Weak acid | An acid that ionizes only partly in water.
: Ka | The equilibrium constant for an acid giving H⁺ to water. A bigger Ka means a stronger acid.
: Percent ionization | The share of acid molecules that have given up H⁺.

# 8.4 | Predict what’s left after acids and bases react
When a strong acid or base is involved, the reaction goes **to completion**. Use moles, find what’s left, and then find pH.
@table Mix | Reaction | What’s left
Strong + strong | H⁺ + OH⁻ → H₂O | Whichever was in excess sets the pH
Weak acid + strong base, acid in excess | HA + OH⁻ → A⁻ + H₂O | HA and A⁻: a **buffer**
Weak acid + strong base, equal moles | Same | Only A⁻: slightly basic
Weak acid + strong base, base in excess | Same | Excess OH⁻ sets the pH
Weak base + strong acid | B + H⁺ → BH⁺ | The same ideas with BH⁺
? 50.0 mL of 0.20 M HF is mixed with 25.0 mL of 0.20 M NaOH. What’s in the mixture?
HF: 0.0100 mol. OH⁻: 0.0050 mol
HF + OH⁻ → F⁻ + H₂O
0.0050 mol HF and 0.0050 mol F⁻, which is a buffer
? 30.0 mL of 0.10 M HCl is mixed with 20.0 mL of 0.10 M NaOH. Find the pH.
0.0030 − 0.0020 = 0.0010 mol H⁺ left
0.0010 / 0.0500 L = 0.020 M
pH = 1.70
! Divide by the **total** volume after mixing. And use moles, not molarity, in the reaction step.
: Neutralization | A reaction of an acid with a base.
: Excess reactant | The reactant that’s left over.

# 8.5 | Read titration curves
@graph Volume of 0.10 M NaOH added (mL) | pH (25 mL of 0.10 M acid)
Strong acid: 0,1 5,1.18 10,1.37 15,1.6 20,1.95 23,2.38 24,2.69 24.8,3.4 25,7 25.2,10.6 26,11.29 30,11.96 40,12.36 50,12.52
Weak acid: 0,2.88 2,3.68 5,4.14 10,4.57 12.5,4.75 15,4.92 20,5.35 23,5.81 24,6.13 24.8,6.85 25,8.72 25.2,10.6 26,11.29 30,11.96 40,12.36 50,12.52
. 12.5 4.75 pH = pK_{a}
@table | Strong acid | Weak acid
Starting pH | Low | Higher
Flat buffer zone | No | Yes
Half-equivalence point | Nothing special | pH = pK_{a}
pH at equivalence | 7 | Above 7, because A⁻ is a weak base

A **weak base** titrated with a strong acid is the mirror image: it ends **below 7**.
**Half-equivalence point:** half the acid has become A⁻, so [HA] = [A⁻] and pH = pK_{a}. That’s how K_{a} is measured.
? A weak acid needs 30.0 mL of base to reach equivalence. The pH is 4.20 when 15.0 mL has been added. Find K_{a}.
15.0 mL is half of 30.0 mL, so pH = pK_{a} = 4.20
K_{a} = 10^{−4.20} = 6.3 × 10⁻⁵

**Polyprotic acids** (such as H₂CO₃) give up H⁺ one at a time, so their curve has one jump for each.
**Indicator:** choose one whose pK_{a} is close to the pH at equivalence.
! Equal volumes and concentrations of a strong and a weak acid need the **same** amount of base to reach equivalence.
: Half-equivalence point | The point where half of the weak acid has been neutralized, so pH = pKa.
: Polyprotic acid | An acid that can give more than one H⁺.

# 8.6 | Explain acid and base strength from molecular structure
A stronger acid gives up H⁺ more easily and has a **more stable conjugate base**. The weaker the conjugate base, the stronger the acid.
@table What makes an acid stronger | Example
More O atoms on the central atom, pulling electrons away | HClO₄ > HClO₃ > HClO₂ > HClO
More electronegative atoms nearby | CF₃COOH > CH₃COOH
Weaker H–X bond, down group 17 | HI > HBr > HCl > HF
Resonance that spreads out the negative charge | CH₃COOH is far more acidic than CH₃CH₂OH
@fig 400 170 Electronegative atoms pull electrons away from the O–H bond
o 60 70 22 g Cl
o 118 70 20 y C
o 176 70 20 o O
o 228 70 15 w H
a 160 40 72 40 R
t 116 22 electrons pulled
a 250 70 300 70 G H⁺
t 190 118 weaker O–H bond, more stable conjugate base:\stronger acid

**Common weak acids:** carboxylic acids (–COOH). **Common weak bases:** ammonia, amines (–NH₂) and conjugate bases such as CH₃COO⁻.
? Which is the stronger acid, HOCl or HOBr?
Cl is more electronegative than Br.
It pulls more electron density from the O–H bond and stabilizes ClO⁻ better.
HOCl
! For H–X acids, bond **strength** decides, not electronegativity. HF is weak because its bond is very strong.
: Carboxylic acid | A weak acid with a –COOH group.
: Conjugate base stability | How well a conjugate base holds its negative charge. More stable means a stronger acid.

# 8.7 | Use pH and pKa to tell which form is present
Compare pH with pK_{a} to see whether an acid has kept its H⁺.
@table If | Then | Main form
pH < pK_{a} | Plenty of H⁺ around | HA (protonated)
pH = pK_{a} | Equal amounts | HA and A⁻
pH > pK_{a} | Little H⁺ around | A⁻ (deprotonated)
= pK_{a} = −log K_{a} | A smaller pK_{a} means a stronger acid
@graph pH of the solution (pKa = 5) | Percent of the total (%)
~HA: 2,99.9 3,99 4,90.9 4.5,76 5,50 5.5,24 6,9.1 7,1 8,0.1
~A⁻: 2,0.1 3,1 4,9.1 4.5,24 5,50 5.5,76 6,90.9 7,99 8,99.9
| 5 pH = pK_{a}

**Indicators** work this way: HIn and In⁻ have different colors, and the color changes near pH = pK_{a} of the indicator.
? Aspirin has pK_{a} = 3.5. Which form is most common in the stomach (pH 1.5) and in the small intestine (pH 6.5)?
Stomach: pH < pK_{a}, so HA, which is neutral
Intestine: pH > pK_{a}, so A⁻, which is charged
! One pH unit away from pK_{a} means a 10 : 1 ratio, not 100 : 0.
: pKa | −log of Ka. At this pH, an acid is half protonated and half not.
: Indicator | A weak acid whose two forms have different colors.

# 8.8 | Explain how a buffer resists changes in pH
A **buffer** has large amounts of a weak acid **and** its conjugate base (or a weak base and its conjugate acid).
@fig 400 170 A buffer has one part ready for each problem
r 130 55 65 60 g HA
r 205 55 65 60 b A⁻
a 60 85 126 85 O
a 340 85 274 85 R
t 40 60 add OH⁻
t 352 60 add H⁺
t 96 140 HA + OH⁻ →\A⁻ + H₂O
t 300 140 A⁻ + H⁺ →\HA

Added strong acid or base is turned into a **weak** one. The ratio of HA to A⁻ changes only a little, so pH changes only a little.
@table Makes a buffer | Doesn’t
CH₃COOH + CH₃COONa | HCl + NaCl (strong acid)
NH₃ + NH₄Cl | NaOH + NaCl
HF + half as many moles of NaOH | HF + equal moles of NaOH
? How does an NH₃/NH₄⁺ buffer react to a little added HCl?
H⁺ reacts with the base part: NH₃ + H⁺ → NH₄⁺
Strong acid became weak acid, so the pH falls only slightly.
! pH isn’t perfectly constant in a buffer. It changes **a little**.
* When asked to explain, **write the reaction** that uses up the added H⁺ or OH⁻.
: Buffer | A solution of a weak acid and its conjugate base that resists changes in pH.

# 8.9 | Calculate the pH of a buffer
= pH = pK_{a} + log([A⁻] / [HA]) | the Henderson-Hasselbalch equation
You can use moles instead of molarity, because both share the same volume.
? Find the pH of a buffer with 0.30 M CH₃COOH and 0.50 M CH₃COO⁻ (pK_{a} = 4.74).
pH = 4.74 + log(0.50 / 0.30)
= 4.74 + 0.22
4.96
? You add 0.020 mol of NaOH to 1.0 L of the buffer above. Find the new pH.
OH⁻ turns HA into A⁻: HA = 0.28 mol, A⁻ = 0.52 mol
pH = 4.74 + log(0.52 / 0.28)
5.01, only 0.05 higher
@graph Ratio of A⁻ to HA (as log) | pH (pKa 4.74)
Buffer: -1,3.74 0,4.74 1,5.74
. 0 4.74 pH = pK_{a}

**Choosing a buffer:** pick an acid whose pK_{a} is within about 1 of the pH you want.
! Base on **top**. If there’s more A⁻ than HA, the pH must be above pK_{a}. Use that to check your answer.
: Henderson-Hasselbalch equation | pH = pKa + log([A⁻]/[HA]), which gives the pH of a buffer.

# 8.10 | Compare how much acid or base buffers can handle
**Buffer capacity** is how much acid or base a buffer can take before its pH changes a lot. It depends on the **amounts** of HA and A⁻.
@table Buffer (1 L) | pH | Capacity
0.10 mol HA + 0.10 mol A⁻ | pK_{a} | Smaller
1.0 mol HA + 1.0 mol A⁻ | pK_{a}, the same | 10 times larger
0.90 mol HA + 0.10 mol A⁻ | pK_{a} − 0.95 | Good against base, poor against acid
@bars pH drop when 0.050 mol of HCl is added to 1 L
Pure water | 100 | 5.7 units
0.10 M / 0.10 M buffer | 8.4 | 0.48 units
1.0 M / 1.0 M buffer | 1 | 0.04 units
- More **HA** protects better against added **base**.
- More **A⁻** protects better against added **acid**.
? How many moles of HCl use up all of the base in 0.50 L of buffer with 0.20 M A⁻?
0.50 × 0.20
0.10 mol. After that, the buffer no longer works.
! Diluting a buffer with water hardly changes its pH, but it can take less acid or base per liter.
: Buffer capacity | The amount of strong acid or base a buffer can absorb before its pH changes greatly.

# 8.11 | Predict how pH changes the solubility of a salt
A salt is more soluble in acid if its anion is a **base**. H⁺ removes the anion, so more solid dissolves.
CaF₂(s) ⇌ Ca²⁺ + 2 F⁻, then F⁻ + H⁺ → HF
@table Salt | Anion | More soluble in acid?
CaF₂ | F⁻, conjugate base of a weak acid | Yes
CaCO₃ | CO₃²⁻, a base | Yes
Mg(OH)₂ | OH⁻, a strong base | Yes
AgCl | Cl⁻, conjugate base of a **strong** acid | No
@fig 400 130 H⁺ removes the anion, so more solid dissolves
r 10 35 110 44 s CaF₂(s)
r 155 35 110 44 b Ca²⁺ + 2 F⁻
r 300 35 90 44 o HF
b 123 57 152 57 K
a 268 57 297 57 K
t 283 22 + H⁺
? Mg(OH)₂ is placed in water, 0.1 M NaOH and 0.1 M HCl. Rank its solubility from lowest to highest.
NaOH adds a common ion, OH⁻: lowest
Water: middle
HCl removes OH⁻: highest
NaOH < water < HCl
This is why acid rain damages marble, which is CaCO₃.
! Explain with Q: H⁺ lowers the anion’s concentration, so Q < K_{sp} and more solid dissolves. K_{sp} doesn’t change.
: pH-dependent solubility | Solubility that changes with pH because the salt has an acidic or basic ion.
`;
