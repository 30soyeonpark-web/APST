export default String.raw`
q 4.1 | An object’s momentum is p = 5t² − 20t. When is the net force on it zero?
+ t = 2 s
- t = 4 s
- t = 0 s
- Never
= F = dp/dt = 10t − 20, which is zero at t = 2 s.

q 4.2 | A force F = 6t² acts on a 2 kg object at rest for 3 s. What is its final speed?
+ 27 m/s
- 54 m/s
- 18 m/s
- 9 m/s
= J = ∫6t² dt = 2t³ = 54 N·s. v = 54 ÷ 2 = 27 m/s.

q 4.3 | A person walks from one end of a boat to the other on still water. What happens to the center of mass of the boat and person?
+ It doesn’t move
- It moves the way the person walks
- It moves the way the boat drifts
- It speeds up
= There’s no net external force in the horizontal direction, so the center of mass stays at rest.

q 4.4 | A 3 kg cart at 4 m/s hits a 1 kg cart at rest elastically. What is the 1 kg cart’s speed afterward?
+ 6 m/s
- 4 m/s
- 3 m/s
- 8 m/s
= v₂′ = 2(3)(4) ÷ 4 = 6 m/s.

q 4.4 | Two equal pucks collide elastically, one of them at rest at first. It’s a glancing collision. What is the angle between their paths afterward?
+ 90°
- 45°
- 180°
- It depends on the speed
= Momentum gives v = v₁ + v₂ as vectors, and energy gives v² = v₁² + v₂². That’s the Pythagorean theorem, so the angle is 90°.

q 4.4 | Which quantity is conserved in every collision with no net external force?
+ Momentum
- Kinetic energy
- Speed
- Each object’s velocity
= Momentum is always conserved for the system. Kinetic energy is conserved only in elastic collisions.

f 4.2, 4.3, 4.4 | A block with a spring bumper (Translation Between Representations)
Cart A (mass 2m) moves at speed v toward cart B (mass m), at rest on a smooth track. B has an ideal spring of constant k on its front.

a 2 | At the moment the spring is squeezed the most, how do the carts’ velocities compare? Find them.
* They’re equal
* 2v/3
= They’re equal, because the distance between them is no longer changing. 2mv = 3mu, so u = 2v/3.
a 3 | Derive an expression for the greatest compression of the spring.
* ½(2m)v² before
* ½(3m)(2v/3)² + ½kx²
* x = v√(2m/3k)
= mv² = ⅔mv² + ½kx². So ½kx² = ⅓mv², and x = v√(2m/(3k)).
a 2 | Find both velocities after the carts separate.
* A: v/3
* B: 4v/3
= It’s elastic. A: (2m − m)v ÷ 3m = v/3. B: 2(2m)v ÷ 3m = 4v/3.
a 2 | Describe graphs of both carts’ velocities against time during the collision.
* A falls from v to v/3 and B rises from 0 to 4v/3, crossing at 2v/3
* Both are curved, steepest when the spring is squeezed the most
= A’s curve falls from v to v/3, and B’s rises from 0 to 4v/3. They cross at 2v/3, where the force is largest, so both are steepest there.

f 4.2 | A force that fades (Mathematical Routines)
A 0.50 kg ball at rest is hit by a force F = 200 − 1.0 × 10⁵t (in N, t in s), until the force reaches zero.
a 1 | Calculate how long the force acts.
~ 200/100000*1000 = 2
* 2.0 ms
= F = 0 at t = 200/(1.0 × 10⁵) = 2.0 × 10⁻³ s.
a 1 | Calculate the impulse.
~ 0.5*200*0.002 = 0.2
* 0.20 N·s
= J = ∫F dt = ½(200)(0.0020) = 0.20 N·s.
a 1 | Calculate the ball’s final speed.
~ 0.2/0.5 = 0.4
* 0.40 m/s
= v = J/m = 0.20/0.50 = 0.40 m/s.
a 1 | Calculate the average force.
~ 0.2/0.002 = 100
* 100 N
= 0.20/0.0020 = 100 N, half of the greatest force.

f 4.3, 4.4 | An elastic collision (Mathematical Routines)
A cart of mass m moving at v₀ hits a cart of mass 3m at rest. The collision is elastic and along one line.
a 2 | Derive the final velocities.
* Momentum and kinetic energy (or relative speed) equations
* −v₀/2 and +v₀/2
= Momentum: v₀ = v₁ + 3v₂. Relative speed: v₀ = v₂ − v₁. So v₂ = v₀/2 and v₁ = −v₀/2.
a 1 | Determine the fraction of the kinetic energy that goes to the heavy cart.
~ 3*0.25 = 0.75
* ¾
= ½(3m)(v₀/2)² = ¾(½mv₀²).
a 1 | State the mass of a second cart that would take all of the energy.
* m, an equal mass
= An equal mass, m. Then the first cart stops.
a 1 | Determine the velocity of the center of mass before and after.
~ 1/4 = 0.25
* v₀/4 both times
= mv₀/(4m) = v₀/4, and it doesn’t change.

f 4.3, 4.1 | Pieces of an explosion (Mathematical Routines)
A 6.0 kg object at rest breaks into three pieces. A 1.0 kg piece moves at 12 m/s in the +x direction. A 2.0 kg piece moves at 8.0 m/s in the +y direction.
a 1 | Calculate the momentum of the third piece.
~ sqrt(144+256) = 20
* −12î − 16ĵ kg·m/s, size 20
= The total is zero, so **p**₃ = −12î − 16ĵ kg·m/s, with a size of 20 kg·m/s.
a 1 | Calculate its speed.
~ 20/3 = 6.67
* 6.7 m/s
= Its mass is 3.0 kg, so v = 20/3.0 = 6.7 m/s.
a 1 | Calculate the energy given off in the explosion as kinetic energy.
~ 0.5*144+0.5*2*64+400/6 = 202.7
* 200 J
= 72 + 64 + 20²/(2 × 3.0) = 203 J.
a 1 | State what happens to the center of mass, and explain.
* It stays at rest, because no outside force acts
= It stays at rest. The forces of the explosion are inside the system.

f 4.3, 4.4 | A wedge and a block (Qualitative/Quantitative Translation)
A small block of mass m slides from rest down a smooth curved wedge of mass M and height h. The wedge is free to slide on a smooth floor.
a 1 | State which quantities are conserved for the block and wedge, and explain.
* Mechanical energy and horizontal momentum
= Mechanical energy, because there’s no friction, and horizontal momentum, because no outside force acts sideways. (Vertical momentum isn’t.)
a 2 | Derive the block’s speed when it leaves the wedge at the bottom.
* mv = MV and mgh = ½mv² + ½MV²
* v = √(2ghM/(M + m))
= V = mv/M. So mgh = ½mv²(1 + m/M), and v = √(2ghM/(M + m)).
a 1 | Explain what this gives when M is very large, and why it makes sense.
* √(2gh), as for a wedge that can’t move
= It gives √(2gh). A very heavy wedge hardly moves, so the block keeps all of the energy.
a 1 | Predict how the block’s speed compares if the wedge is light.
* Smaller, because the wedge takes more of the energy
= It’s smaller. A light wedge moves away quickly and takes a larger part of the energy.

f 4.2, 4.1 | Sand on a belt (Mathematical Routines)
Sand falls straight down onto a moving belt at a rate of 25 kg/s. The belt moves at a constant 1.6 m/s.
a 1 | Use F = dp/dt to calculate the extra force needed to keep the belt’s speed constant.
~ 25*1.6 = 40
* 40 N
= F = (dm/dt)v = (25)(1.6) = 40 N.
a 1 | Calculate the power supplied by this force.
~ 40*1.6 = 64
* 64 W
= P = Fv = (40)(1.6) = 64 W.
a 1 | Calculate the kinetic energy that the sand gains each second.
~ 0.5*25*1.6*1.6 = 32
* 32 J
= ½(25)(1.6²) = 32 J each second.
a 1 | Explain where the rest of the energy goes.
* Into thermal energy, as the sand slides on the belt at first
= The other half becomes thermal energy. The sand slips on the belt until it reaches the belt’s speed.

f 4.4, 4.3 | Finding the speed of a dart (Experimental Design and Analysis)
Students shoot a dart into a block on an air track. A photogate measures the speed V of the block with the dart in it. They repeat this with added masses on the block.
a 1 | Derive an expression for V in terms of the dart’s mass m and speed v, and the block’s mass M.
* V = mv/(m + M)
= mv = (m + M)V, so V = mv/(m + M).
a 1 | State what to plot to get a straight line, and its slope.
* 1/V against M; slope 1/(mv)
= 1/V = (m + M)/(mv), so plot 1/V against M. The slope is 1/(mv).
a 1 | The slope is 25 s/(kg·m), and m = 2.0 g. Calculate the dart’s speed.
~ 1/(25*0.002) = 20
* 20 m/s
= mv = 1/25 = 0.040 kg·m/s, so v = 0.040/0.0020 = 20 m/s.
a 1 | Calculate the fraction of the kinetic energy lost when M = 0.198 kg.
~ 1-0.002/0.2 = 0.99
* 99%
= The fraction kept is m/(m + M) = 0.0020/0.200 = 1%. So 99% is lost.

f 4.3 | Walking on a boat (Qualitative/Quantitative Translation)
A person of mass m stands at one end of a boat of mass M and length L. The boat floats at rest and moves without friction. The person walks to the other end.
a 1 | Predict which way the boat moves, and explain.
* Opposite to the person, so the center of mass stays in place
= It moves the opposite way. No outside force acts sideways, so the center of mass can’t move.
a 2 | Derive the distance that the boat moves.
* m(L − d) = Md
* d = mL/(m + M)
= The person moves L − d relative to the water and the boat moves d: m(L − d) = Md. So d = mL/(m + M).
a 1 | The person walks faster. State the effect on d.
* None
= There’s none. The distance doesn’t depend on speed.
a 1 | State the boat’s speed after the person stops, and explain.
* Zero, because the total momentum is zero
= It’s zero. The total momentum is still zero, and the person is at rest on the boat.

f 4.2, 4.3 | A graph of two forces (Translation Between Representations)
Two carts collide. The graph shows the force on cart 1 during the collision. Cart 1 has a mass of 2.0 kg and moves at +4.0 m/s before it. Cart 2 has a mass of 1.0 kg and is at rest.
@grid Time (ms) | Force on cart 1 (N)
Force: 0,0 4,-1000 8,0

a 1 | Calculate the impulse on cart 1.
~ -0.5*0.008*1000 = -4
* −4.0 N·s
= The area is −½(0.008)(1,000) = −4.0 N·s.
a 1 | Calculate the final velocity of each cart.
~ 4-4/2 = 2
~ 4/1 = 4
* +2.0 m/s and +4.0 m/s
= Cart 1: 4.0 − 4.0/2.0 = +2.0 m/s. Cart 2 gets +4.0 N·s, so 4.0/1.0 = +4.0 m/s.
a 1 | Determine whether the collision is elastic.
~ 0.5*2*16 = 16
~ 0.5*2*4+0.5*16 = 12
* No: 16 J before and 12 J after
= Before: 16 J. After: 4 + 8 = 12 J. It’s inelastic.
a 1 | Describe the graph of the force on cart 2.
* The same shape, but positive
= It’s the mirror image above the axis, by Newton’s third law.

f 4.3, 4.2 | Two balls at an angle (Mathematical Routines)
A ball moving at 5.0 m/s hits an identical ball at rest. Afterward the first ball moves at 4.0 m/s, 37° above its first direction. (sin 37° = 0.60, cos 37° = 0.80)
a 2 | Calculate the speed and direction of the second ball.
~ 5-4*0.8 = 1.8
~ 4*0.6 = 2.4
~ sqrt(1.8*1.8+2.4*2.4) = 3
* Parts of 1.8 m/s and −2.4 m/s
* 3.0 m/s at 53° below the first direction
= x: 5.0 = 3.2 + v_x, so v_x = 1.8 m/s. y: 0 = 2.4 + v_y, so v_y = −2.4 m/s. The speed is 3.0 m/s, at 53° below.
a 1 | Determine whether the collision is elastic.
~ 16+9 = 25
* Yes: 4.0² + 3.0² = 5.0²
= The masses are equal, so compare v²: 16 + 9 = 25. It’s elastic.
a 1 | State the angle between the two final velocities.
~ 37+53 = 90
* 90°
= 37° + 53° = 90°. This is always true for an elastic collision of equal masses, one at rest, that isn’t head-on.
`;
