export default String.raw`
q 9.1 | How much work does it take to bring four charges +q from far away to the corners of a square? The answer has how many terms?
+ 6
- 4
- 8
- 12
= There’s one term for each pair: 4 × 3 ÷ 2 = 6.

q 9.2 | The potential in a region is V = 4x³. What is the field at x = 1 m?
+ −12 V/m
- +12 V/m
- −4 V/m
- 0 V/m
= E = −dV/dx = −12x² = −12 V/m.

q 9.2 | A conducting sphere of radius R has charge Q. What is the potential at its center?
+ kQ/R
- 0
- Infinite
- kQ/(2R)
= E = 0 inside, so the potential is the same everywhere inside as at the surface.

q 9.2 | What is the potential at the center of a half ring with charge Q and radius R?
+ kQ/R
- kQ/(2R)
- 2kQ/(πR²)
- 0
= Every piece is a distance R away, and potential has no direction, so V = kQ/R.

q 9.2 | If E = 0 at a point, what must be true about V there?
+ V has zero slope at that point
- V = 0
- V is at its largest in all of space
- There’s no charge anywhere
= E = −dV/dr. Zero field means V isn’t changing there, not that V itself is zero.

q 9.3 | An electron is released from rest in an electric field. What happens to V at its position and to its potential energy?
+ V increases and potential energy decreases
- Both decrease
- Both increase
- V decreases and potential energy increases
= A negative charge moves toward higher V. Its potential energy, qV, gets smaller.

f 9.2, 9.3 | A charged ring (Mathematical Routines)
A thin ring of radius R has charge +Q spread evenly around it. The x-axis goes through its center at a right angle to the ring.

a 2 | Derive an expression for the potential on the axis.
* Every dq is √(x² + R²) away
* V = kQ/√(x² + R²)
= V = ∫k dq/r, and r = √(x² + R²) is the same for all of the ring, so V = kQ/√(x² + R²).
a 2 | Use it to derive the electric field on the axis.
* E = −dV/dx
* kQx/(x² + R²)^{3/2}
= E = −dV/dx = kQx/(x² + R²)^{3/2}, along the axis.
a 2 | An electron (mass m, charge −e) is released from rest a very small distance x from the center. Show that its motion is simple harmonic.
* For x much smaller than R, E ≈ kQx/R³
* F = −(keQ/R³)x, proportional to −x
= For x much smaller than R, E ≈ kQx/R³. The force is F = −(keQ/R³)x, proportional to −x, so it’s simple harmonic.
a 1 | Derive its period.
* T = 2π√(mR³/(keQ))
= ω² = keQ/(mR³), so T = 2π√(mR³/(keQ)).

f 9.2 | Potential of a rod (Mathematical Routines)
A thin rod of length L with uniform charge Q lies along the x axis from x = 0 to x = L. Point P is on the axis at a distance d beyond the right end.
a 2 | Derive the potential at P. Take V = 0 at infinity.
* dV = k(Q/L)dx/(L + d − x)
* V = (kQ/L) ln((L + d)/d)
= V = ∫₀^{L} k(Q/L)dx/(L + d − x) = (kQ/L) ln((L + d)/d).
a 1 | Use the potential to derive the field at P.
* E = −dV/dd = kQ/(d(L + d))
= E = −dV/dd = −(kQ/L)(1/(L + d) − 1/d) = kQ/(d(L + d)).
a 1 | Explain why it’s often easier to find V first and then E.
* V is a scalar, so there are no directions to add
= The potential is a scalar. The parts add as numbers, with no directions.
a 1 | Calculate V for Q = 2.0 nC, L = 0.20 m and d = 0.10 m.
~ 9e9*2e-9/0.2*ln(3) = 98.9
* 99 V
= V = (90) ln 3 = 99 V.

f 9.2, 9.1 | From potential to field (Translation Between Representations)
The potential along the x axis is V = 5.0x² − 20x (in V, x in m).
a 1 | Derive the electric field.
* E = 20 − 10x
= E = −dV/dx = 20 − 10x (in V/m).
a 1 | Find where the field is zero.
~ 20/10 = 2
* x = 2.0 m
= 20 − 10x = 0 at x = 2.0 m.
a 1 | A +3.0 μC charge is released from rest at x = 0. Calculate its kinetic energy at x = 2.0 m.
~ 3*20 = 60
* 6.0 × 10⁻⁵ J
= V(0) = 0 and V(2.0) = −20 V. ΔK = (3.0 × 10⁻⁶)(20) = 6.0 × 10⁻⁵ J.
a 1 | Describe the motion of this charge after that.
* It slows down, stops at x = 4.0 m and comes back
= It passes x = 2.0 m, slows down and stops at x = 4.0 m, where V = 0 again. Then it goes back. It oscillates.

f 9.1 | Building a square of charges (Mathematical Routines)
Four charges of +q are brought from far away to the corners of a square with side s.
a 2 | Derive the work needed to build it.
~ 4+sqrt(2) = 5.414
* Six pairs: 4 sides and 2 diagonals
* W = (kq²/s)(4 + √2)
= There are 4 pairs at distance s and 2 pairs at s√2. W = 4kq²/s + 2kq²/(s√2) = (kq²/s)(4 + √2).
a 1 | Derive the potential at the center.
~ 4*sqrt(2) = 5.657
* 4√2 kq/s
= Each corner is s/√2 from the center: V = 4kq√2/s = 4√2 kq/s.
a 1 | State the field at the center, and explain how V can be positive there.
* E is zero; V adds as a scalar
= The field is zero by symmetry. The potential is a scalar, and four positive values add up.
a 1 | One of the charges is let go while the others are held in place. Derive its kinetic energy when it’s very far away.
~ 2+1/sqrt(2) = 2.707
* (kq²/s)(2 + 1/√2)
= It loses all of its potential energy with the other three: (kq²/s)(2 + 1/√2).

f 9.2 | A charged metal ball and shell (Mathematical Routines)
A metal ball of radius a has charge +Q. A thin metal shell of radius b around it has charge −Q.
a 1 | Derive the field between them.
* E = kQ/r²
= By Gauss’s law only the ball’s charge counts: E = kQ/r².
a 2 | Integrate to derive the difference in potential between the ball and the shell.
* ΔV = ∫ E dr from a to b
* kQ(1/a − 1/b)
= V_a − V_b = ∫ₐ^{b} (kQ/r²)dr = kQ(1/a − 1/b).
a 1 | State the potential outside the shell.
* Zero
= The total charge is zero, so the field and the potential are zero outside.
a 1 | The charge on the shell is changed to −2Q. State the effect on the difference in potential.
* None
= There’s none. The shell’s charge makes no field inside it.

f 9.3, 9.1 | Alpha particle and nucleus (Mathematical Routines)
An alpha particle (charge +2e) with a kinetic energy of 5.0 MeV moves straight at a gold nucleus (charge +79e). (ke² = 1.44 MeV·fm)
a 1 | Describe the changes in energy as it gets closer.
* Kinetic becomes electric potential energy
= Kinetic energy turns into electric potential energy until the particle stops.
a 1 | Calculate the closest distance.
~ 2*79*1.44/5 = 45.5
* 46 fm
= 5.0 MeV = (2)(79)(1.44)/r, so r = 45.5 fm.
a 1 | The kinetic energy is doubled. State the new closest distance.
~ 45.5/2 = 22.75
* 23 fm
= r depends on 1/K, so it’s half: 23 fm.
a 1 | Explain what the fact that some alpha particles bounce straight back shows about atoms.
* The positive charge and nearly all of the mass are in a tiny nucleus
= The positive charge must be packed into a very small, heavy nucleus. A charge that is spread out couldn’t push hard enough.

f 9.2, 9.3 | Mapping potential (Experimental Design and Analysis)
Students put two metal bars, connected to a 10 V battery, on conducting paper. They use a voltmeter to find points of equal potential.
@table Distance from the left bar (cm) | Potential (V)
0 | 0
4 | 2.5
8 | 5.0
12 | 7.5
16 | 10

a 1 | Describe how to find the line of points at 5.0 V.
* Hold one lead on the left bar, and move the other to find all points that read 5.0 V
= Keep one lead on the left bar. Move the other over the paper, and mark every point where the meter shows 5.0 V.
a 1 | Calculate the field between the bars, with its direction.
~ 10/0.16 = 62.5
* 63 V/m, toward the left bar
= E = ΔV/Δx = 10/0.16 = 62.5 V/m. It points toward lower potential, to the left bar.
a 1 | Describe how field lines and equipotential lines cross.
* At right angles
= They cross at right angles.
a 1 | State the work done to move a charge along the 5.0 V line, and explain.
* Zero, because the potential doesn’t change
= It’s zero, because ΔV = 0.

f 9.2, 9.1 | A charged disk (Mathematical Routines)
A thin disk of radius R has a uniform charge per area σ. Point P is on its axis at a distance z from the center.
a 1 | Write the potential at P from a thin ring of radius r and width dr.
* dV = kσ2πr dr/√(r² + z²)
= dq = σ(2πr dr), so dV = kσ2πr dr/√(r² + z²).
a 2 | Integrate to derive the potential.
* Limits from 0 to R
* V = 2πkσ(√(R² + z²) − z)
= V = 2πkσ[√(r² + z²)]₀^{R} = 2πkσ(√(R² + z²) − z).
a 1 | Derive the field on the axis.
* E = 2πkσ(1 − z/√(R² + z²))
= E = −dV/dz = 2πkσ(1 − z/√(R² + z²)).
a 1 | Show what the field becomes when R is very large.
* 2πkσ = σ/(2ε₀), as for a large sheet
= The second term goes to zero, so E = 2πkσ = σ/(2ε₀).

f 9.3 | Two balls repel (Qualitative/Quantitative Translation)
Two small balls with charges of +q each and masses m and 3m are held at a distance d and then released.
a 1 | State which quantities of the pair are conserved, and explain.
* Total energy and momentum
= Total energy and total momentum are conserved, because no outside force acts on the pair.
a 2 | Derive the final speed of the light ball.
~ 2/(1+1/3) = 1.5
* mv = 3mV and kq²/d = ½mv² + ½(3m)V²
* v = √(3kq²/(2md))
= V = v/3. kq²/d = ½mv²(1 + ⅓) = ⅔mv², so v = √(3kq²/(2md)).
a 1 | Determine the ratio of the two kinetic energies.
* The light ball has 3 times as much
= K = p²/(2m) with equal p, so the light ball has 3 times as much.

f 9.2 | Potential and field: true or false (Qualitative/Quantitative Translation)
A student makes three claims about electric fields and potentials.
a 1 | “Where V is zero, E must be zero.” Evaluate this with an example.
* False: midway between +q and −q
= It’s false. Midway between +q and −q the potential is zero, but the field isn’t.
a 1 | “Where E is zero, V must be zero.” Evaluate this with an example.
* False: inside a charged metal ball, or midway between equal charges
= It’s false. Inside a charged metal ball E = 0, but V = kQ/R.
a 1 | “If V is constant in a region, E is zero there.” Evaluate this.
* True, because E = −dV/dx
= It’s true. The field is the negative slope of the potential, and the slope is zero.
a 1 | Describe the difference between electric potential and electric potential energy.
* Potential is energy per charge; it exists even with no charge there
= Potential belongs to a point in space and is the energy per charge there. Potential energy belongs to a charge placed at that point: U = qV.
`;
