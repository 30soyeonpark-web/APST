export default String.raw`
q 2.1 | A rod of length L has a linear density λ = bx², with x from one end. Where is its center of mass?
+ 3L/4
- L/2
- 2L/3
- L/3
= ∫x·bx² dx = bL⁴/4 and ∫bx² dx = bL³/3. Dividing gives 3L/4.

q 2.5 | A net force F = 12t² acts on a 4 kg object that starts at rest. What is its speed at t = 2 s?
+ 8 m/s
- 24 m/s
- 12 m/s
- 32 m/s
= a = 3t², so v = t³ = 8 m/s.

q 2.6 | A tunnel goes through the center of a uniform planet. How does the gravitational force on an object in it depend on distance r from the center?
+ It’s proportional to r
- It’s proportional to 1/r²
- It’s constant
- It’s zero everywhere
= Only the mass inside r pulls. That mass grows as r³, so F ∝ r³/r² = r.

q 2.9 | An object falls with drag −bv. What is its acceleration when its speed is half of terminal velocity?
+ g/2
- g
- g/4
- 0
= Drag is bv = mg/2, so the net force is mg/2 and a = g/2.

q 2.9 | A cart coasts with only a drag force −bv acting on it. Which describes its speed?
+ It decreases exponentially
- It decreases at a constant rate
- It stays constant
- It stops at once after a time m/b
= m dv/dt = −bv gives v = v₀e^{−bt/m}, an exponential decay.

q 2.10 | A car speeds up as it goes around a circular track. Where does its acceleration point?
+ Partly toward the center and partly forward
- Straight toward the center
- Straight forward
- Away from the center
= It has a centripetal part, v²/r, and a tangential part, dv/dt.

f 2.9 | A ball dropped in oil (Mathematical Routines)
A ball of mass m is released from rest in a tall tank of oil. The oil puts a resistive force of size bv on it. Ignore the buoyant force.

a 2 | Write a differential equation for the ball’s speed, and find its terminal speed.
* m dv/dt = mg − bv
* v = mg/b
= m dv/dt = mg − bv. At terminal speed dv/dt = 0, so v = mg/b.
a 3 | Solve the equation for speed as a function of time.
* Separates variables
* Integrates with correct limits
* v = (mg/b)(1 − e^{−bt/m})
= dv/(g − bv/m) = dt. Integrating from 0 gives −(m/b) ln(1 − bv/mg) = t. So v = (mg/b)(1 − e^{−bt/m}).
a 1 | Describe the graph of acceleration against time.
* Starts at g and falls exponentially toward zero
= a = ge^{−bt/m}. It starts at g and curves down toward zero.
a 2 | A ball of the same size but twice the mass is dropped. Compare its terminal speed and the time it takes to get near it.
* Terminal speed is 2 times as large
* m/b is 2 times as long
= Both mg/b and the time constant m/b double, so it ends up twice as fast and takes twice as long.
`;
