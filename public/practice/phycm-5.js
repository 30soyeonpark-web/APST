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
`;
