export default String.raw`
q 5.1 | A wheel has ω = 4t + 3t². Through what angle does it turn from t = 0 to t = 2 s?
+ 16 rad
- 20 rad
- 40 rad
- 8 rad
= ∫(4t + 3t²) dt = 2t² + t³ = 8 + 8 = 16 rad.

q 5.3 | r = 3ĵ m and F = 5î N. What is the torque?
+ −15k̂ N·m
- +15k̂ N·m
- 0
- 15ĵ N·m
= ĵ × î = −k̂, so the torque is −15k̂, into the page.

q 5.4 | A thin rod of length L has linear density λ = bx from one end. Which integral gives I about that end?
+ ∫bx³ dx
- ∫bx² dx
- ∫bx dx
- ∫x² dx
= I = ∫x² dm, and dm = bx dx, so it’s ∫bx³ dx.

q 5.4 | A disk of mass M and radius R turns about an axis at its rim, at a right angle to the disk. What is I?
+ 3MR²/2
- MR²/2
- MR²
- 2MR²
= Parallel axis theorem: ½MR² + MR² = 3/2 MR².

q 5.6 | A rod hinged at one end is released from level. As it falls, what happens to its angular acceleration?
+ It decreases
- It increases
- It stays constant
- It’s zero until the bottom
= The lever arm of gravity gets shorter, so the torque and α get smaller, reaching zero when the rod hangs straight down.

q 5.6 | A block hangs from a rope around a pulley that has mass. As the block falls, how does the tension compare with its weight?
+ It’s less than the weight
- It equals the weight
- It’s more than the weight
- It’s zero
= The block accelerates down, so mg must be larger than T. T isn’t zero, because it turns the pulley.

f 5.4, 5.6 | A rod with uneven mass (Mathematical Routines)
A thin rod of length L has a linear density λ = cx, where x is the distance from its left end and c is a constant. The rod is hinged at the left end.

a 1 | Derive an expression for the mass M of the rod.
* M = cL²/2
= M = ∫cx dx = ½cL².
a 2 | Derive the rotational inertia about the hinge in terms of M and L.
* I = ∫x²(cx) dx = cL⁴/4
* I = ½ML²
= I = ∫cx³ dx = ¼cL⁴. Since c = 2M/L², I = ½ML².
a 3 | The rod is released from level. Derive its first angular acceleration.
* Center of mass at 2L/3
* Torque = Mg(2L/3)
* α = 4g/(3L)
= x_cm = ∫x·cx dx ÷ M = (cL³/3) ÷ (cL²/2) = 2L/3. α = Mg(2L/3) ÷ (½ML²) = 4g/(3L).
a 2 | Would α be larger or smaller if a uniform rod of the same M and L were used? Justify.
* Larger
* 3g/(2L) is more than 4g/(3L)
= Larger. For a uniform rod α = 3g/(2L) = 1.5g/L, more than 1.33g/L. The torque is smaller, but I is smaller by even more.

f 5.4 | Rotational inertia by integration (Mathematical Routines)
A thin uniform rod has mass M and length L.
a 2 | Use integration to derive its rotational inertia about one end.
* I = ∫x² dm with dm = (M/L) dx
* ML²/3
= I = ∫₀^{L} x²(M/L) dx = (M/L)(L³/3) = ML²/3.
a 1 | Use the parallel axis theorem to find it about the center.
~ 1/3-1/4 = 0.0833
* ML²/12
= I_cm = ML²/3 − M(L/2)² = ML²/12.
a 1 | A small ball of mass M is fixed to the far end. Derive the new rotational inertia about the first end.
~ 1/3+1 = 1.333
* 4ML²/3
= ML²/3 + ML² = 4ML²/3.
a 1 | Explain why the rotational inertia is smallest about the center of mass.
* Every other parallel axis adds Md²
= By the parallel axis theorem, I = I_cm + Md². Any other axis adds a positive amount.

f 5.6, 5.3 | A pulley with mass (Mathematical Routines)
Blocks of mass m₁ = 3.0 kg and m₂ = 1.0 kg hang from a string over a pulley. The pulley is a uniform disk (I = ½MR²) with M = 4.0 kg. The string doesn’t slip. Use g = 10 m/s².
a 1 | Write Newton’s second law for each block and for the pulley.
* m₁g − T₁ = m₁a; T₂ − m₂g = m₂a; (T₁ − T₂)R = ½MR²(a/R)
= m₁g − T₁ = m₁a. T₂ − m₂g = m₂a. (T₁ − T₂)R = ½MR²(a/R), so T₁ − T₂ = ½Ma.
a 1 | Calculate the acceleration.
~ 20/(3+1+2) = 3.333
* 3.3 m/s²
= a = (m₁ − m₂)g/(m₁ + m₂ + ½M) = 20/6.0 = 3.3 m/s².
a 1 | Calculate the two tensions.
~ 3*(10-3.333) = 20
~ 1*(10+3.333) = 13.33
* 20 N and 13 N
= T₁ = 3.0(10 − 3.33) = 20 N. T₂ = 1.0(10 + 3.33) = 13 N.
a 1 | Explain why the two tensions aren’t equal.
* A net torque is needed to speed up the pulley
= The pulley has rotational inertia. The difference in tension gives the torque that speeds it up.

f 5.6, 5.3 | A falling rod (Qualitative/Quantitative Translation)
A uniform rod of mass M and length L is hinged at one end. It’s held level and let go. I = ML²/3.
a 2 | Derive its angular acceleration just after release.
* τ = Mg(L/2)
* α = 3g/(2L)
= Mg(L/2) = (ML²/3)α, so α = 3g/(2L).
a 1 | Derive the acceleration of the free end at that moment.
~ 3/2 = 1.5
* 3g/2
= a = Lα = 3g/2.
a 1 | A coin lies on the free end. Predict what happens to it, and explain.
* The rod drops away from it, because the coin falls only at g
= The end of the rod accelerates at 1.5g and the coin at only g. So the coin loses contact with the rod.
a 1 | Predict whether the angular acceleration grows or shrinks as the rod falls, and explain.
* It shrinks, because the lever arm of gravity gets shorter
= It shrinks. The horizontal distance from the hinge to the center of mass gets smaller.

f 5.1, 5.2 | A changing angular acceleration (Mathematical Routines)
A wheel of radius 0.40 m starts from rest with an angular acceleration α = 6.0t (in rad/s², t in s).
a 1 | Derive its angular velocity.
* ω = 3.0t²
= ω = ∫6.0t dt = 3.0t².
a 1 | Calculate the angle that it turns through in the first 2.0 s.
~ 2*2*2 = 8
* 8.0 rad
= θ = ∫3.0t² dt = t³ = 8.0 rad.
a 2 | Calculate the size of the total acceleration of a point on the rim at t = 1.0 s.
~ 0.4*6 = 2.4
~ 0.4*9 = 3.6
~ sqrt(2.4*2.4+3.6*3.6) = 4.33
* 2.4 m/s² tangential and 3.6 m/s² toward the center
* 4.3 m/s²
= Tangential: rα = (0.40)(6.0) = 2.4. Centripetal: rω² = (0.40)(3.0²) = 3.6. Total: √(2.4² + 3.6²) = 4.3 m/s².

f 5.5, 5.3 | A box about to tip (Qualitative/Quantitative Translation)
A uniform box of mass m, width w and height h stands on a rough floor. A horizontal force F pushes it at the top.
a 2 | Derive the smallest force that makes it start to tip.
* Torques about the far bottom edge: Fh = mg(w/2)
* F = mgw/(2h)
= When it starts to tip, the normal force acts at the far bottom edge. Fh = mg(w/2), so F = mgw/(2h).
a 1 | Derive the smallest coefficient of static friction for which it tips instead of sliding.
* μ = w/(2h)
= F must be less than μmg: μ > w/(2h).
a 1 | The force is applied lower down. Predict the effect on the force needed to tip the box.
* It gets larger, because the lever arm is shorter
= It gets larger. The lever arm of F is shorter.
a 1 | Explain why tall, narrow boxes tip easily.
* w/h is small
= F = mgw/(2h) is small when the box is tall and narrow.

f 5.3, 5.5 | Cross products (Mathematical Routines)
A force **F** = 4.0î + 3.0ĵ (in N) acts at the point **r** = 2.0î + 5.0ĵ (in m), measured from the pivot.
a 1 | Calculate the torque vector about the pivot.
~ 2*3-5*4 = -14
* −14 k̂ N·m
= **r** × **F** = (2.0 × 3.0 − 5.0 × 4.0)k̂ = −14 k̂ N·m.
a 1 | State which way this torque turns the object.
* Clockwise
= It’s negative along z, so clockwise as seen from +z.
a 1 | Calculate the angle between **r** and **F**.
~ asin(14/(sqrt(29)*5)) = 31.3
* 31°
= |τ| = rF sin θ: 14 = (5.39)(5.0) sin θ, so θ = 31°.
a 1 | Find a force in the +x direction at the same point that would balance it, or explain why it can’t.
* A +x force can’t; it needs −2.8 N in x
= A force F_x at this point gives a torque of −5.0F_x. To add +14 N·m, F_x must be −2.8 N. So the force must point in the −x direction.

f 5.4, 5.6 | Measuring I with a hanging mass (Experimental Design and Analysis)
Students wrap a string around the axle (radius r) of a platform and hang a mass m on it. They measure the angular acceleration α for several masses.
a 1 | Derive an expression that connects the torque and α, including a friction torque τ_f.
* rT − τ_f = Iα with T = m(g − rα)
= rm(g − rα) − τ_f = Iα.
a 1 | State what to plot to get a straight line with a slope of I.
* rm(g − rα) against α
= Plot the string’s torque, rm(g − rα), against α. The slope is I.
a 1 | State what the point where the line meets the torque axis stands for.
* The friction torque
= It’s the friction torque, τ_f.
a 1 | A ring of known mass is added to the platform. Explain how to use the data to test I = ½m(r₁² + r₂²).
* Repeat, and subtract the first slope from the second
= Repeat the experiment with the ring. The difference between the two slopes is the ring’s I. Compare it with the formula.
a 1 | Describe how to measure α.
* A rotary sensor, or the time and distance of the falling mass
= Use a rotary motion sensor, or measure the distance and time of the falling mass: a = 2h/t² and α = a/r.

f 5.6, 5.2 | A spool on a floor (Qualitative/Quantitative Translation)
A solid cylinder of mass M and radius R lies on a rough floor. A horizontal force F pulls at its center. It rolls without slipping.
a 2 | Derive its acceleration.
~ 1/1.5 = 0.667
* F − f = Ma and fR = ½MR²(a/R)
* a = 2F/(3M)
= f = ½Ma, so F = 3Ma/2 and a = 2F/(3M).
a 1 | Derive the friction force and give its direction.
~ 0.5*2/3 = 0.333
* F/3, backward
= f = ½Ma = F/3. It points backward, so that its torque turns the cylinder forward.
a 1 | Derive the smallest coefficient of static friction needed.
* F/(3Mg)
= f ≤ μMg, so μ ≥ F/(3Mg).
a 1 | The force pulls at the top of the cylinder instead. Predict whether the acceleration is larger or smaller.
~ 4/3 = 1.333
* Larger
= It’s larger: a = 4F/(3M). The force now also gives a torque in the direction of rolling.

f 5.1 | Slowing with drag (Mathematical Routines)
A spinning disk with rotational inertia I and angular speed ω₀ slows down because of a drag torque of size bω.
a 1 | Write a differential equation for ω.
* I dω/dt = −bω
= I dω/dt = −bω.
a 1 | Solve it.
* ω = ω₀e^{−bt/I}
= dω/ω = −(b/I)dt, so ω = ω₀e^{−bt/I}.
a 1 | Derive the total angle that it turns through before it stops.
* Iω₀/b
= θ = ∫₀^{∞} ω dt = Iω₀/b.
a 1 | Calculate the time to fall to 10% of ω₀ for I = 0.050 kg·m² and b = 0.010 N·m·s.
~ ln(10)*0.05/0.01 = 11.5
* 12 s
= t = (I/b) ln 10 = (5.0)(2.30) = 11.5 s.

f 5.5, 5.3 | A crane arm (Translation Between Representations)
A uniform 200 N arm, 4.0 m long, is hinged to a wall and held level by a cable from its end to the wall above. The cable makes a 37° angle with the arm. The graph shows the tension as a 500 N load is moved along the arm. (sin 37° = 0.60)
@grid Load’s distance from the wall (m) | Tension (N)
Tension: 0,167 4,1000

a 1 | Derive an equation for this line.
~ 500/(4*0.6) = 208.3
* T = 167 + 208x
= Torques about the hinge: T(0.60)(4.0) = 200(2.0) + 500x. So T = 167 + 208x.
a 1 | Explain what the value at x = 0 stands for.
* The tension needed to hold the arm alone
= It’s the tension that holds up the arm’s own weight. A load at the hinge gives no torque.
a 1 | The cable breaks at 800 N. Calculate the greatest safe distance.
~ (800-166.7)/208.3 = 3.04
* 3.0 m
= x = (800 − 167)/208 = 3.0 m.
a 1 | A heavier load is used. Describe the change in the graph.
* The same start, but a steeper slope
= It starts at the same value, and the slope is steeper.
`;
