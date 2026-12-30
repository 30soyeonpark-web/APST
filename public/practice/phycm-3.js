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

f 3.3, 3.4 | A potential energy function (Translation Between Representations)
A 2.0 kg particle moves along x with the potential energy U = x⁴ − 8x² (in joules, x in meters). No other force acts.
a 1 | Derive an expression for the force.
* F = −4x³ + 16x
= F = −dU/dx = −4x³ + 16x.
a 2 | Find the equilibrium positions, and state which are stable.
~ sqrt(16/4) = 2
* x = 0 and x = ±2.0 m
* ±2.0 m are stable; 0 is unstable
= F = 0 at x = 0 and x = ±2.0 m. U has minimums at ±2.0 m (stable) and a maximum at 0 (unstable).
a 1 | The particle is released from rest at x = 1.0 m. Calculate its greatest speed.
~ sqrt(-7+16) = 3
* 3.0 m/s
= U(1.0) = −7 J and U(2.0) = 16 − 32 = −16 J. So ½(2.0)v² = 9, and v = 3.0 m/s.
a 1 | Determine whether it can reach x = −2.0 m, and explain.
* No: its energy of −7 J is less than U(0) = 0
= It can’t. It would have to pass x = 0, where U = 0, but its total energy is only −7 J.

f 3.2, 3.1 | Work done by a changing force (Mathematical Routines)
A 3.0 kg block slides on a smooth floor at 2.0 m/s. A force F = 6.0x² (in N, x in m) pushes it forward from x = 0 to x = 2.0 m.
a 1 | Calculate the work done by the force.
~ 2*8 = 16
* 16 J
= W = ∫₀² 6.0x² dx = 2.0(2.0³) = 16 J.
a 1 | Calculate the block’s final speed.
~ sqrt(4+2*16/3) = 3.83
* 3.8 m/s
= ½(3.0)v² = ½(3.0)(2.0²) + 16 = 22 J, so v = 3.8 m/s.
a 1 | Calculate the constant force that would do the same work.
~ 16/2 = 8
* 8.0 N
= 16 J/2.0 m = 8.0 N.
a 1 | Calculate the power of the force at x = 2.0 m.
~ 24*3.83 = 91.9
* 92 W
= F = 6.0(4.0) = 24 N. P = Fv = (24)(3.83) = 92 W.

f 3.4, 3.1 | A loop on a track (Qualitative/Quantitative Translation)
A small block slides without friction from a height h down a track and then around a circular loop of radius R.
a 1 | Derive the smallest speed at the top of the loop for the block to stay on the track.
* √(gR)
= At the smallest speed the normal force is zero: mg = mv²/R, so v = √(gR).
a 2 | Derive the smallest starting height.
~ 2+0.5 = 2.5
* mgh = mg(2R) + ½mv²
* h = 5R/2
= mgh = mg(2R) + ½m(gR), so h = 5R/2.
a 1 | The block starts at h = 3R. Derive the normal force at the top of the loop.
~ 2-1 = 1
* N = mg
= ½mv² = mg(3R − 2R), so v² = 2gR. N + mg = mv²/R = 2mg, so N = mg.
a 1 | A ball that rolls is used instead. Predict whether it needs a greater starting height, and explain.
* Yes, because part of its energy goes into rotation
= Yes. Some of the energy is rotational, so the ball is slower at the top for the same height.

f 3.5, 3.1 | A car with constant power (Mathematical Routines)
A car of mass m starts from rest. Its engine gives a constant power P. Ignore friction.
a 2 | Derive its speed as a function of time.
* Pt = ½mv²
* v = √(2Pt/m)
= The work done is Pt = ½mv², so v = √(2Pt/m).
a 1 | Derive its acceleration as a function of time.
* a = √(P/(2mt))
= a = dv/dt = ½√(2P/m)·t^{−1/2} = √(P/(2mt)).
a 1 | Calculate the time to reach 25 m/s for m = 1,200 kg and P = 75 kW.
~ 0.5*1200*625/75000 = 5
* 5.0 s
= t = ½mv²/P = ½(1,200)(25²)/75,000 = 5.0 s.
a 1 | Explain why the acceleration gets smaller although the power is constant.
* P = Fv, so the force falls as the speed rises
= P = Fv. As v rises, F must fall.

f 3.2, 3.3 | Conservative or not? (Qualitative/Quantitative Translation)
A particle is moved from (0, 0) to (2, 2), with distances in meters, along two paths: first along x and then along y, or first along y and then along x. The force on it is **F** = 3y î (in N, y in m).
a 1 | Calculate the work along the first path.
~ 0*2 = 0
* 0
= Along x, y = 0, so the force is zero. Along y, the force has no y part. W = 0.
a 1 | Calculate the work along the second path.
~ 3*2*2 = 12
* 12 J
= Along y the work is zero. Along x, y = 2, so F = 6 N and W = (6)(2) = 12 J.
a 1 | State whether this force is conservative, and explain.
* No, because the work depends on the path
= It isn’t. The work of a conservative force is the same for every path.
a 1 | Name one conservative and one nonconservative force from everyday life.
* For example, gravity and friction
= Gravity is conservative. Friction isn’t.

f 3.4, 3.2 | Stopping on a rough patch (Experimental Design and Analysis)
Students launch a block with a spring of constant k onto a rough floor, and measure how far it slides, d, for different compressions, x.
a 1 | Derive an expression for d in terms of k, x, μ, m and g.
* d = kx²/(2μmg)
= ½kx² = μmgd, so d = kx²/(2μmg).
a 1 | State what to plot to get a straight line, and its slope.
* d against x²; slope k/(2μmg)
= Plot d against x². The slope is k/(2μmg).
a 1 | The slope is 60 m⁻¹, with k = 300 N/m and m = 0.50 kg. Calculate μ. Use g = 10 m/s².
~ 300/(2*60*0.5*10) = 0.5
* 0.50
= μ = 300/(2 × 60 × 0.50 × 10) = 0.50.
a 1 | The floor under the spring is also rough. State the effect on the slope.
* Smaller, because some energy is lost before the block leaves the spring
= Some energy is lost during the launch, so d is smaller and the slope is smaller.
`;
