export default String.raw`
q 3.2 | A force F = 4x³ acts along x. How much work does it do from x = 0 to x = 2 m?
+ 16 J
- 32 J
- 8 J
- 48 J
= W = ∫4x³ dx = x⁴, and 2⁴ = 16 J.

q 3.2 | A force of 2î − 3ĵ N acts on an object that moves 4î + 1ĵ m. How much work does it do?
+ 5 J
- 11 J
- 8 J
- −24 J
= 2(4) + (−3)(1) = 5 J.

q 3.3 | A particle’s potential energy is U = 5x² − 10x. Where is its equilibrium, and what kind is it?
+ x = 1 m, stable
- x = 1 m, unstable
- x = 2 m, stable
- x = 0, unstable
= dU/dx = 10x − 10 = 0 at x = 1. The second derivative is +10, so it’s a minimum: stable.

q 3.3 | On a graph of U against x, the slope at one point is −6 J/m. What is the force there?
+ +6 N
- −6 N
- 0 N
- It can’t be found
= F = −dU/dx = −(−6) = +6 N.

q 3.4 | A particle with total energy 10 J is in a region where U = 10 J. What is it doing at that point?
+ It’s at rest for an instant
- It’s moving at its fastest
- It’s passing with constant velocity
- It can’t be there
= K = E − U = 0, so this is a turning point.

q 3.5 | A motor delivers constant power to a cart that starts at rest. How does the net force on the cart change?
+ It decreases as speed increases
- It stays constant
- It increases with speed
- It’s zero
= P = Fv. If P is constant and v grows, F must fall.

f 3.2, 3.3, 3.4 | A nonlinear spring (Mathematical Routines)
A 2.0 kg block on a smooth table is attached to a spring with a force F = −ax − bx³, where a = 40 N/m and b = 200 N/m³. It’s pulled to x = 0.50 m and released from rest.

a 2 | Derive an expression for the potential energy, with U = 0 at x = 0.
* U = −∫F dx
* U = ½ax² + ¼bx⁴
= U = ∫(ax + bx³) dx = ½ax² + ¼bx⁴.
a 2 | Calculate the block’s speed at x = 0.
* U(0.50) = 5.0 + 3.1 = 8.1 J
* 2.9 m/s
= U(0.50) = ½(40)(0.25) + ¼(200)(0.0625) = 5.0 + 3.125 = 8.1 J. Then ½(2.0)v² = 8.1, so v = 2.9 m/s.
a 1 | Calculate the size of the acceleration at the moment of release.
* 45/2.0 = 22.5 m/s²
= F = 40(0.50) + 200(0.125) = 45 N, so a = 45 ÷ 2.0 = 23 m/s².
a 2 | Is the motion simple harmonic? Justify.
* No
* The force isn’t proportional to displacement because of the x³ term
= No. In simple harmonic motion the force is proportional to displacement. The bx³ term breaks that.
`;
