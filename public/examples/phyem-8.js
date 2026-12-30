export default String.raw`
# 8.1
? Charges of +4q at x = 0 and +q at x = 3.0 m are fixed. Where on the line is the force on a third charge zero?
Between them: 4 ÷ x² = 1 ÷ (3.0 − x)², so x = 2(3.0 − x).
~ 2 * 3.0 / 3 = 2.0
x = 2.0 m
? Two 0.0010 kg balls with equal charge hang from 0.50 m strings, and each string makes 10° with vertical. Find q. (g = 10 m/s², k = 9.0 × 10⁹)
F = mg tan 10° = 1.76 × 10⁻³ N, and r = 2(0.50 sin 10°) = 0.174 m.
q = r√(F ÷ k)
~ 2 * 0.50 * sin(10) * sqrt(0.0010 * 10 * tan(10) / 9.0e9) * 1e8 = 7.69
7.7 × 10⁻⁸ C

# 8.2
? A +Q rod is held near two touching neutral metal balls, A (near) and B (far). They’re separated, and then the rod is removed. What are their charges?
Electrons in the metal move toward the rod.
When the balls separate, the charges can’t go back.
A is negative and B is equally positive
? Three identical metal balls have charges +9 μC, 0 and 0. The first touches the second, and then the third. Find all the charges.
First touch: 4.5 each. Second touch: 4.5 ÷ 2 = 2.25 each.
~ 9 / 2 / 2 = 2.25
2.25, 4.5 and 2.25 μC

# 8.3
? An electron enters a uniform 200 N/C field at a right angle. Find its acceleration. (e = 1.6 × 10⁻¹⁹ C, m = 9.1 × 10⁻³¹ kg)
a = eE ÷ m
~ 1.6e-19 * 200 / 9.1e-31 / 1e13 = 3.52
3.5 × 10¹³ m/s², against the field
? A dipole (+q and −q) sits at an angle in a uniform field. What’s the net force, and what does the dipole do?
The forces on the two charges are equal and opposite.
They act at different points.
Zero net force, but a torque turns it to line up with the field

# 8.4
? Set up the integral for the field at the center of curvature of a quarter circle with charge Q and radius R.
Use λ = Q ÷ (πR/2) and dq = λR dθ.
Each part: E_{x} = ∫(kλ/R) cos θ dθ from 0 to π/2 = kλ ÷ R, and E_{y} is the same.
E = √2 kλ/R = 2√2 kQ/(πR²)
? Far from a charged disk, what should its field look like? Use this to test a formula.
From far away, any shape looks like a point.
E = 2πkσ(1 − x/√(x² + R²)) becomes kQ ÷ x² when x is much larger than R.
A point charge’s field, kQ/x²

# 8.5
? A charge q sits at the center of a cube. What’s the flux through one face?
Total flux is q ÷ ε₀, and all six faces are the same.
q/(6ε₀)
? The flux through a closed surface is zero. Must the field be zero on it?
Zero flux means as much goes in as comes out.
A box in a uniform field is an example.
No

# 8.6
? A large flat sheet has charge density σ. Find its field with Gauss’s law.
Use a cylinder that goes through the sheet. The flux leaves through both ends: 2EA.
2EA = σA ÷ ε₀
E = σ/(2ε₀), the same at every distance
? An insulating sphere (radius R, charge Q spread evenly) sits in empty space. Where’s the field largest, and how does it change with r?
Inside, E = kQr ÷ R³ grows evenly.
Outside, E = kQ ÷ r² falls.
At the surface, r = R
`;
