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

f 2.1 | The center of a rod and a ball (Mathematical Routines)
A thin rod of length L = 1.2 m lies along the x axis from x = 0. Its mass per length is λ = 2.0x (in kg/m).
a 1 | Derive the mass of the rod.
~ 1.2*1.2 = 1.44
* 1.4 kg
= M = ∫λ dx = ∫₀^{1.2} 2.0x dx = 1.2² = 1.44 kg.
a 2 | Calculate the position of its center of mass.
~ 2*1.728/3/1.44 = 0.8
* x_cm = (1/M)∫xλ dx
* 0.80 m
= x_cm = (1/1.44)∫₀^{1.2} 2.0x² dx = (1/1.44)(1.152) = 0.80 m.
a 1 | A 1.44 kg ball is fixed to the end at x = 0. Calculate the new center of mass.
~ 0.8/2 = 0.4
* 0.40 m
= (1.44 × 0.80 + 0)/(2.88) = 0.40 m.
a 1 | Explain why the rod’s center of mass isn’t at 0.60 m.
* The rod is heavier toward x = L
= More of the mass is near the far end, so the center of mass is moved that way.

f 2.5, 2.7 | Two blocks and a pulley (Mathematical Routines)
Block A (mass 4.0 kg) is on a table with μ = 0.25. A light string runs from it over a light, smooth pulley to block B (mass 2.0 kg), which hangs. Use g = 10 m/s².
a 1 | Write Newton’s second law for each block.
* A: T − μm_A g = m_A a; B: m_B g − T = m_B a
= A: T − μm_A g = m_A a. B: m_B g − T = m_B a.
a 1 | Calculate the acceleration.
~ (20-10)/6 = 1.667
* 1.7 m/s²
= a = (20 − 10)/6.0 = 1.7 m/s².
a 1 | Calculate the tension.
~ 2*(10-1.667) = 16.67
* 17 N
= T = 2.0(10 − 1.67) = 17 N.
a 1 | Calculate the smallest coefficient of static friction that would keep the blocks at rest.
~ 20/40 = 0.5
* 0.50
= At rest, T = 20 N = μ_s(40 N), so μ_s = 0.50.

f 2.10, 2.5 | A banked curve (Mathematical Routines)
A road curve of radius R is banked at angle θ. A car drives around it.
a 1 | Describe the forces on the car if there’s no friction, and which part keeps it in the circle.
* Gravity and the normal force; the horizontal part of the normal force
= Gravity points down and the normal force is at a right angle to the road. The horizontal part of the normal force points to the center.
a 2 | Derive the speed at which no friction is needed.
* N cos θ = mg and N sin θ = mv²/R
* v = √(gR tan θ)
= Dividing the two equations gives tan θ = v²/(gR), so v = √(gR tan θ).
a 1 | Calculate this speed for R = 80 m and θ = 15°. Use g = 9.8 m/s².
~ sqrt(9.8*80*tan(15)) = 14.5
* 14 m/s
= v = √((9.8)(80)(0.268)) = 14.5 m/s.
a 1 | A car goes faster than this. State the direction of the friction force along the road.
* Down the slope, toward the inside
= The car tends to slide up and out, so friction points down the slope.

f 2.9, 2.5 | Falling with v² drag (Qualitative/Quantitative Translation)
A ball of mass m falls from rest. The drag force on it has the size cv².
a 1 | Write a differential equation for its speed.
* m dv/dt = mg − cv²
= m dv/dt = mg − cv².
a 1 | Derive the terminal speed.
* √(mg/c)
= At terminal speed dv/dt = 0, so v = √(mg/c).
a 1 | Determine the acceleration when the speed is half of the terminal speed.
~ 1-0.25 = 0.75
* ¾g
= The drag is ¼mg, so a = ¾g.
a 1 | Sketch in words the graph of speed against time.
* It starts with a slope of g, bends over and levels off at the terminal speed
= It starts at zero with a slope of g. The slope gets smaller, and the curve levels off at √(mg/c).
a 1 | A second ball has the same size and 4 times the mass. Compare the terminal speeds.
~ sqrt(4) = 2
* 2 times larger
= v depends on √m, so it’s twice as fast.

f 2.6 | Gravity inside a planet (Mathematical Routines)
A planet of mass M and radius R has the same density everywhere.
a 2 | Derive the gravitational field at a distance r from the center, with r < R.
* Only the mass inside r counts: M(r³/R³)
* g = GMr/R³
= The mass inside r is M(r³/R³). So g = G·M(r³/R³)/r² = GMr/R³.
a 1 | Derive the field outside the planet.
* GM/r²
= g = GM/r².
a 1 | Describe the graph of g against r from r = 0 to 3R.
* A straight line up to R, then a curve that falls as 1/r²
= It rises in a straight line from zero to GM/R² at R. Then it falls as 1/r².
a 1 | State the field at the center, and explain without equations.
* Zero, because the pulls from all sides cancel
= It’s zero. The mass around the center pulls equally in all directions.
`;
