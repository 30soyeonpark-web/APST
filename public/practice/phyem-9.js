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
`;
