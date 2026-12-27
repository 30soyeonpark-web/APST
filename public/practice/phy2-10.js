export default String.raw`
q 10.1 | Two charges attract with a force of 8 N. The distance between them is doubled, and one of the charges is doubled. What is the new force?
+ 4 N
- 8 N
- 16 N
- 2 N
= Doubling one charge gives 2 times, and doubling the distance gives 1/4: 8 × 2 ÷ 4 = 4 N.

q 10.2 | A negatively charged rod is held near a metal sphere, which is grounded for a moment. The ground is removed, then the rod. What is the charge on the sphere?
+ Positive
- Negative
- Zero
- It changes back and forth
= The rod pushes electrons into the ground. When the ground is removed, the sphere is missing electrons, so it’s positive.

q 10.3 | At a point, the electric field is 300 N/C to the east. What is the force on a −2 μC charge there?
+ 6 × 10⁻⁴ N west
- 6 × 10⁻⁴ N east
- 1.5 × 10⁸ N west
- 0 N
= F = qE = 2 × 10⁻⁶ × 300 = 6 × 10⁻⁴ N. A negative charge is pushed opposite to the field.

q 10.5 | A charge moves along an equipotential line. How much work does the electric field do?
+ Zero
- Positive work
- Negative work
- It depends on the charge
= ΔV = 0 along the line, so W = −qΔV = 0.

q 10.6 | A charged capacitor is disconnected from its battery, and a dielectric is put in. What happens to its charge and voltage?
+ Charge stays the same and voltage decreases
- Charge increases and voltage stays the same
- Both increase
- Both stay the same
= With no battery, charge has nowhere to go. C rises, so ΔV = Q/C falls.

q 10.7 | A proton is released from rest in an electric field. Which way does it go?
+ Toward lower potential
- Toward higher potential
- Along an equipotential line
- It doesn’t move
= A positive charge loses potential energy by moving to lower potential.

f 10.3, 10.4, 10.5 | Two positive charges (Mathematical Routines)
Two charges of +Q are fixed on the x-axis at x = −d and x = +d.

a 1 | Find the electric field at the origin.
* Zero, because the fields cancel
= Zero. The fields have equal size and point in opposite directions.
a 2 | Derive an expression for the electric potential at the origin.
* V = kQ/d + kQ/d
* 2kQ/d
= Potential is a scalar, so V = kQ/d + kQ/d = 2kQ/d.
a 3 | A particle of mass m and charge −q is released from rest at y = +h on the y-axis. Derive its speed at the origin.
* V at (0, h) is 2kQ/√(d² + h²)
* Uses energy conservation with charge −q
* v = √[(4kQq/m)(1/d − 1/√(d² + h²))]
= ½mv² = q[V(0) − V(h)] = 2kQq[1/d − 1/√(d² + h²)]. So v = √{(4kQq/m)[1/d − 1/√(d² + h²)]}.
a 2 | Describe the particle’s motion afterward. Justify.
* It goes back and forth between y = +h and −h
* It passes the origin with speed, and then attraction slows it down
= It passes through the origin, slows down as the charges pull it back, stops at y = −h, and returns. It repeats, because energy is conserved.
`;
