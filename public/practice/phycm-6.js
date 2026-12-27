export default String.raw`
q 6.2 | A net torque τ = 6θ² acts on a wheel at rest with I = 4 kg·m². What is ω after 2 rad?
+ 2√2 rad/s
- 4 rad/s
- 16 rad/s
- 2 rad/s
= W = ∫6θ² dθ = 2θ³ = 16 J = ½(4)ω², so ω = √8 = 2√2 rad/s.

q 6.3 | An object’s angular momentum about a point is constant. What must be true?
+ The net torque about that point is zero
- The net force is zero
- The object is at rest
- Its kinetic energy is constant
= τ = dL/dt. If L doesn’t change, the net torque is zero. A force can still act, as in an orbit.

q 6.3 | A particle has r = 2î + 1ĵ m and p = 3î kg·m/s. What is its angular momentum about the origin?
+ −3k̂
- +6k̂
- +3k̂
- 0
= 2î × 3î = 0, and 1ĵ × 3î = −3k̂.

q 6.5 | A disk and a hoop with the same mass and radius roll down the same ramp. On which is the friction force larger?
+ The hoop
- The disk
- They’re equal
- Friction is zero on both
= f = Mg sin θ × I/(I + MR²). For the hoop it’s ½, and for the disk it’s ⅓.

q 6.6 | A satellite moves from a circular orbit to one with a larger radius. How do its kinetic and total energy change?
+ Kinetic decreases, total increases
- Both increase
- Both decrease
- Kinetic increases, total decreases
= K = GMm/(2r) gets smaller, while E = −GMm/(2r) gets closer to zero, so it’s larger.

q 6.6 | A planet’s orbit has a radius 4 times Earth’s. How long is its year?
+ 8 Earth years
- 4 Earth years
- 16 Earth years
- 64 Earth years
= T² ∝ r³. 4³ = 64, and √64 = 8.

f 6.1, 6.4, 6.5 | A yo-yo falling (Mathematical Routines)
A uniform disk of mass M and radius R has a light string around its edge. The end of the string is held still, and the disk is released from rest. I = ½MR².

a 3 | Derive an expression for the disk’s linear acceleration.
* Mg − T = Ma
* TR = ½MR²α, with a = Rα
* a = 2g/3
= Mg − T = Ma and TR = ½MR²(a/R), so T = ½Ma. Then Mg = 3/2 Ma and a = 2g/3.
a 1 | Find the tension.
* Mg/3
= T = ½M(2g/3) = Mg/3.
a 2 | Use energy to derive its speed after it falls a distance h.
* Mgh = ½Mv² + ½(½MR²)(v/R)²
* v = √(4gh/3)
= Mgh = ¾Mv², so v = √(4gh/3).
a 2 | The disk is replaced with a hoop of the same M and R. Does it reach the floor sooner, later or at the same time? Justify.
* Later
* Larger I means more energy goes into spinning, so a is smaller
= Later. For a hoop a = g/2, less than 2g/3, because its larger I puts more of the energy into spinning.
`;
