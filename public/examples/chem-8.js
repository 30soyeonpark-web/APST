export default String.raw`
# 8.1
? Water at 50 °C has K_{w} = 5.5 × 10⁻¹⁴. What’s the pH of pure water there, and is it acidic?
[H₃O⁺] = √(5.5 × 10⁻¹⁴) = 2.3 × 10⁻⁷ M, so pH = 6.63.
~ -log(sqrt(5.5e-14)) = 6.63
In pure water, [H₃O⁺] still equals [OH⁻].
6.63, and it’s neutral
? A solution has [OH⁻] = 2.0 × 10⁻³ M at 25 °C. Find the pH.
pOH = −log(2.0 × 10⁻³) = 2.70.
14.00 − 2.70
~ 14 + log(2.0e-3) = 11.30
11.30

# 8.2
? 10.0 mL of 0.50 M HCl is diluted to 500. mL. Find the pH.
New concentration: 0.50 × 10.0 ÷ 500. = 0.010 M.
~ 0.50 * 10.0 / 500 = 0.010
−log(0.010)
2.00
? How many grams of KOH (56.11 g/mol) make 1.00 L of solution with a pH of 12.00?
pOH = 2.00, so [OH⁻] = 0.0100 M.
0.0100 mol × 56.11
~ 0.0100 * 56.11 = 0.561
0.561 g

# 8.3
? A 0.10 M weak acid has a pH of 3.00. Find K_{a}.
[H₃O⁺] = 1.0 × 10⁻³ M.
K_{a} = (1.0 × 10⁻³)² ÷ (0.10 − 0.0010)
~ 1.0e-3**2 / (0.10 - 0.0010) * 1e5 = 1.01
1.0 × 10⁻⁵
? What percent of the acid above is ionized?
Ionized ÷ starting × 100
~ 1.0e-3 / 0.10 * 100 = 1.0
1.0%

# 8.4
? Equal moles of CH₃COOH and NaOH are mixed. Is the solution acidic, neutral or basic?
They react completely and leave CH₃COO⁻.
CH₃COO⁻ is a weak base and takes H⁺ from water.
Basic
? Which mix makes a buffer: 0.10 mol HCl with 0.10 mol NaCl, or 0.10 mol HF with 0.05 mol NaOH?
A buffer needs a weak acid and its conjugate base.
NaOH turns half of the HF into F⁻. HCl is a strong acid, so the first one can’t work.
HF with NaOH

# 8.5
? 40.0 mL of 0.100 M HCl is titrated with 0.200 M NaOH. What volume reaches equivalence, and what’s the pH there?
Moles of acid: 0.0400 × 0.100 = 0.00400.
0.00400 ÷ 0.200 = 0.0200 L
~ 40.0 * 0.100 / 0.200 = 20.0
20.0 mL, pH 7.00 at 25 °C
? The equivalence point of a titration is at pH 8.7. Which indicator fits: methyl red (changes at 4 to 6) or phenolphthalein (8 to 10)?
The color should change near the equivalence point.
8.7 is between 8 and 10.
Phenolphthalein

# 8.6
? Which is the stronger acid, CH₃COOH or CCl₃COOH?
The three Cl atoms pull electron density toward themselves.
That weakens the O–H bond and spreads out the negative charge of the ion.
CCl₃COOH
? HF is a weak acid, but HI is strong. Why?
The H–I bond is long and weak, because iodine is large.
The H–F bond is short and strong.
H–I gives up its H⁺ much more easily

# 8.7
? An acid has pK_{a} = 6.0. At pH 7.0, what’s the ratio of A⁻ to HA?
pH − pK_{a} = 1.0, and each unit is a factor of 10.
~ 10**(7.0 - 6.0) = 10
10 to 1
? A drug with pK_{a} = 9.0 is a weak acid. In blood (pH 7.4), is it mostly charged or neutral?
The pH is below the pK_{a}, so the acid form is most common.
HA has no charge.
Mostly neutral (HA)

# 8.8
? A little NaOH is added to a buffer of HF and F⁻. Write the reaction that stops the pH from jumping.
The weak acid uses up the added OH⁻.
HF + OH⁻ → F⁻ + H₂O
The strong base is replaced by a weak one, F⁻
? Why isn’t a solution of only HF a good buffer?
It can use up added OH⁻.
But there’s hardly any F⁻ to use up added H⁺.
A buffer needs plenty of both forms

# 8.9
? You need a buffer at pH 5.00 from an acid with pK_{a} = 4.74. What ratio of base to acid do you need?
5.00 − 4.74 = 0.26
10^{0.26}
~ 10**0.26 = 1.82
1.8 to 1
? A buffer has equal amounts of NH₃ and NH₄⁺ (pK_{a} = 9.25). What’s its pH?
log(1) = 0
pH = pK_{a}
9.25

# 8.10
? Buffer X has 1.0 M of each form, and buffer Y has 0.10 M of each. Compare their pH and their capacity.
The ratio is 1 in both, so the pH is the same.
X has ten times more particles to react with added acid or base.
Same pH, but X has the greater capacity
? A buffer has 0.40 mol HA and 0.10 mol A⁻. Does it handle added acid or added base better?
Added acid is used up by A⁻, and there’s little of it.
Added base is used up by HA, and there’s plenty.
Added base

# 8.11
? CaCO₃ (marble) dissolves in acid rain but hardly in pure water. Why?
CO₃²⁻ is a base, so H⁺ reacts with it.
Taking away CO₃²⁻ makes Q smaller than K_{sp}, so more dissolves.
Acid removes the carbonate ions
? Which salt becomes more soluble when acid is added: AgCl or Ag₂CO₃?
Cl⁻ is the conjugate base of a strong acid, so H⁺ doesn’t react with it.
CO₃²⁻ is a weak base and does react.
Ag₂CO₃
`;
