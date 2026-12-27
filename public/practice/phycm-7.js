export default String.raw`
q 7.1 | An object obeys d²x/dt² = −16x. What is its period?
+ π/2 s
- 2π s
- 4 s
- π/8 s
= ω² = 16, so ω = 4 rad/s and T = 2π/4 = π/2 s.

q 7.3 | x = 0.20 cos(5t). What is the largest acceleration?
+ 5.0 m/s²
- 1.0 m/s²
- 0.20 m/s²
- 25 m/s²
= Aω² = 0.20 × 25 = 5.0 m/s².

q 7.2 | A block on a spring hangs from the ceiling. How does its period compare with the same block and spring on a level, smooth table?
+ It’s the same
- It’s longer
- It’s shorter
- It depends on the amplitude
= Gravity only moves the equilibrium point. T = 2π√(m/k) either way.

q 7.4 | At what position is the speed of an oscillator half of its largest value?
+ x = 0.87A
- x = 0.50A
- x = 0.71A
- x = 0.25A
= v = ω√(A² − x²) = ½ωA gives x² = ¾A², so x = 0.87A.

q 7.5 | A uniform disk of radius R swings from a point on its edge. What is its period?
+ 2π√(3R/(2g))
- 2π√(R/g)
- 2π√(R/(2g))
- 2π√(2R/g)
= I = ½MR² + MR² = 3/2 MR², and d = R. T = 2π√(I/(MgR)) = 2π√(3R/(2g)).

q 7.5 | The mass of a physical pendulum is doubled, but its shape and size stay the same. What happens to its period?
+ It stays the same
- It doubles
- It’s halved
- It becomes √2 times as long
= I is proportional to m, so m cancels in I/(mgd).

f 7.1, 7.5 | A swinging rod (Mathematical Routines)
A uniform rod of mass M and length L is pivoted a distance x from its center. It swings through small angles. For a rod about its center, I = (1/12)ML².

a 2 | Derive its rotational inertia about the pivot, and write the torque when it’s at a small angle θ.
* I = ML²/12 + Mx²
* τ = −Mgxθ
= By the parallel axis theorem I = (1/12)ML² + Mx². The torque is −Mgx sin θ ≈ −Mgxθ.
a 2 | Write the differential equation for θ and show that the motion is simple harmonic.
* I d²θ/dt² = −Mgxθ
* It has the form d²θ/dt² = −ω²θ
= d²θ/dt² = −[Mgx/I]θ. The acceleration is proportional to −θ, so it’s SHM.
a 2 | Derive an expression for the period.
* ω² = gx/(L²/12 + x²)
* T = 2π√[(L²/12 + x²)/(gx)]
= T = 2π/ω = 2π√[(L²/12 + x²)/(gx)].
a 2 | What happens to the period as x gets very close to zero? Explain why this makes sense.
* It gets very large
* The torque goes to zero when the pivot is at the center of mass
= It becomes infinite. If the rod is held at its center of mass, gravity makes no torque, so nothing pulls it back.
`;
