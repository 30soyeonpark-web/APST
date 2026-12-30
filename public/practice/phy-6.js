export default String.raw`
q 6.1 | A wheel’s angular velocity triples. What happens to its rotational kinetic energy?
+ It becomes 9 times as large
- It becomes 3 times as large
- It becomes 6 times as large
- It doesn’t change
= K = ½Iω², so tripling ω gives 3² = 9 times.

q 6.2 | A constant torque of 5.0 N·m turns a wheel through 12 rad. How much work does it do?
+ 60 J
- 2.4 J
- 30 J
- 17 J
= W = τΔθ = 5.0 × 12 = 60 J.

q 6.3 | A wheel’s angular momentum goes from 2 to 14 kg·m²/s in 3 s. What is the net torque?
+ 4 N·m
- 12 N·m
- 36 N·m
- 5.3 N·m
= τ = ΔL ÷ Δt = 12 ÷ 3 = 4 N·m.

q 6.4 | A child walks from the edge to the center of a freely turning merry-go-round. What happens to its angular speed?
+ It increases
- It decreases
- It stays the same
- It becomes zero
= The child’s mass moves closer to the axis, so I gets smaller. With L constant, ω gets larger.

q 6.5 | A solid sphere and a hoop with the same mass and radius roll from rest down the same ramp. Which has more total kinetic energy at the bottom?
+ They have the same
- The sphere
- The hoop
- It depends on the angle
= Both turn the same Mgh into kinetic energy. The sphere is faster, because less of its energy goes into spinning.

q 6.6 | Where is a planet in an elliptical orbit moving fastest?
+ Closest to the star
- Farthest from the star
- Halfway between
- Its speed is always the same
= Angular momentum is constant, so a smaller distance means a larger speed.

f 6.3, 6.4 | A ball hits a rod (Qualitative/Quantitative Translation)
A uniform rod of mass M and length L lies on smooth ice, fixed at one end so that it can turn. Its rotational inertia about that end is ⅓ML². A small ball of mass m and speed v hits the free end at a right angle and sticks.

a 1 | Explain why the angular momentum of the ball and rod about the fixed end is conserved.
* The force at the fixed end has no torque about that end, so there’s no net external torque
= The only outside force is at the fixed end. Its lever arm is zero, so it has no torque about that end, and angular momentum stays constant.
a 3 | Derive an expression for the angular speed after the collision.
* Initial L = mvL
* Final I = ⅓ML² + mL²
* ω = mv ÷ [(M/3 + m)L]
= mvL = (⅓ML² + mL²)ω, so ω = mv ÷ [(M/3 + m)L] = 3mv ÷ [(M + 3m)L].
a 2 | The ball hits the middle of the rod instead. Is the angular speed larger or smaller if M is much larger than m? Explain without a full derivation.
* Smaller
* The ball has half as much angular momentum, and I is nearly the same
= Smaller. At the middle, the ball’s angular momentum about the end is half as large. The rod is so heavy that the total I is almost the same, so ω is about half.
a 1 | Is kinetic energy conserved in the collision? Explain.
* No, because the ball sticks, so it’s inelastic
= No. The ball sticks to the rod, so the collision is perfectly inelastic and some energy becomes heat.

f 6.1, 6.5 | A race down a ramp (Qualitative/Quantitative Translation)
A hoop (I = MR²) and a solid disk (I = ½MR²) have the same mass and radius. They roll from rest, without slipping, down a ramp of height h.
a 1 | Predict which one reaches the bottom first, and explain without equations.
* The disk, because less of its energy goes into spinning
= The disk. Its mass is closer to the center, so it takes less energy to spin, and more is left for moving forward.
a 2 | Derive an expression for the hoop’s speed at the bottom.
* Mgh = ½Mv² + ½Iω² with ω = v/R
* v = √(gh)
= Mgh = ½Mv² + ½(MR²)(v/R)² = Mv², so v = √(gh).
a 1 | Derive an expression for the disk’s speed at the bottom.
~ sqrt(4/3) = 1.155
* v = √(4gh/3)
= Mgh = ½Mv² + ¼Mv² = ¾Mv², so v = √(4gh/3).
a 1 | A block slides down a smooth ramp of the same height. Compare its speed with theirs.
* It’s the fastest: √(2gh)
= The block doesn’t spin, so all the energy goes into moving forward: v = √(2gh). It’s the fastest.

f 6.4, 6.1 | A skater pulls in their arms (Mathematical Routines)
A skater spins at 2.0 rad/s with a rotational inertia of 4.0 kg·m². The skater pulls in their arms, which lowers it to 1.6 kg·m².
a 1 | Calculate the new angular speed.
~ 4*2/1.6 = 5
* 5.0 rad/s
= Iω is conserved: (4.0)(2.0) = (1.6)ω, so ω = 5.0 rad/s.
a 1 | Calculate the change in kinetic energy.
~ 0.5*1.6*25-0.5*4*4 = 12
* +12 J
= After: ½(1.6)(5.0²) = 20 J. Before: ½(4.0)(2.0²) = 8 J. The change is +12 J.
a 1 | Explain where this energy comes from.
* The skater does work to pull the arms inward
= The skater’s muscles do work as they pull the arms toward the axis.
a 1 | Explain why angular momentum is conserved.
* The net outside torque is about zero
= The ice is nearly frictionless, and gravity and the normal force act along the axis, so there’s no outside torque.

f 6.2, 6.1 | Pulling a string on a wheel (Mathematical Routines)
A wheel with I = 0.50 kg·m² and a radius of 0.25 m is at rest. A string wrapped around it is pulled with a steady 20 N until 3.0 m has come off.
a 1 | Calculate the work done on the wheel.
~ 20*3 = 60
* 60 J
= W = Fd = (20)(3.0) = 60 J.
a 1 | Calculate the wheel’s final angular speed.
~ sqrt(2*60/0.5) = 15.5
* 15 rad/s
= ½Iω² = 60, so ω = √(240) = 15 rad/s.
a 1 | Show that the torque times the angle gives the same work.
~ 20*0.25*(3/0.25) = 60
* 5.0 N·m × 12 rad = 60 J
= τ = (20)(0.25) = 5.0 N·m and θ = 3.0/0.25 = 12 rad, so τθ = 60 J.
a 1 | The same string is pulled on a wheel with twice the rotational inertia. Compare the final kinetic energies.
* The same, because the work is the same
= They’re equal. The force and the distance are the same, so the work is the same.

f 6.3 | Torque over time (Translation Between Representations)
A turntable with I = 2.0 kg·m² is at rest. The graph shows the net torque on it.
@grid Time (s) | Net torque (N·m)
Torque: 0,4 3,4 5,0

a 1 | Calculate the angular momentum at t = 5 s.
~ 4*3+0.5*2*4 = 16
* 16 kg·m²/s
= The area is (4)(3) + ½(2)(4) = 16 N·m·s.
a 1 | Calculate the angular speed at t = 5 s.
~ 16/2 = 8
* 8.0 rad/s
= ω = L/I = 16/2.0 = 8.0 rad/s.
a 1 | Describe the angular momentum–time graph.
* A straight line up to 3 s, then a curve that levels off
= It’s a straight line up to 3 s. From 3 s to 5 s it still rises, but it curves and levels off.
a 1 | Calculate the constant torque that would give the same result in 5 s.
~ 16/5 = 3.2
* 3.2 N·m
= 16/5 = 3.2 N·m.

f 6.4, 6.3 | A disk dropped on a disk (Mathematical Routines)
A disk with I = 0.30 kg·m² spins freely at 10 rad/s. A second disk with I = 0.20 kg·m², not spinning, is dropped on it. They end up turning together.
a 1 | Calculate their final angular speed.
~ 3/0.5 = 6
* 6.0 rad/s
= (0.30)(10) = (0.50)ω, so ω = 6.0 rad/s.
a 1 | Calculate the kinetic energy lost.
~ 0.5*0.3*100-0.5*0.5*36 = 6
* 6.0 J
= Before: 15 J. After: ½(0.50)(36) = 9.0 J. The loss is 6.0 J.
a 1 | The disks rub for 0.50 s. Calculate the average torque on the second disk.
~ 0.2*6/0.5 = 2.4
* 2.4 N·m
= ΔL = (0.20)(6.0) = 1.2, so τ = 1.2/0.50 = 2.4 N·m.
a 1 | Name the straight-line collision that this resembles.
* A perfectly inelastic collision
= It’s like a perfectly inelastic collision, in which two objects stick together.

f 6.6 | A satellite in orbit (Mathematical Routines)
A satellite of mass m orbits a planet of mass M in a circle of radius r.
a 2 | Derive an expression for its speed.
* GMm/r² = mv²/r
* v = √(GM/r)
= Gravity is the centripetal force: GMm/r² = mv²/r, so v = √(GM/r).
a 1 | Derive an expression for its total energy.
* −GMm/2r
= K = GMm/2r and U = −GMm/r, so E = −GMm/2r.
a 1 | The satellite is moved to an orbit of radius 2r. Determine whether its speed and total energy rise or fall.
* The speed falls; the energy rises
= The speed falls by a factor of √2. The energy rises to −GMm/4r, which is less negative.
a 1 | Explain why energy must be added even though the satellite ends up slower.
* The potential energy rises more than the kinetic energy falls
= The gain in potential energy is twice as large as the loss of kinetic energy.

f 6.6, 6.4 | A comet’s orbit (Qualitative/Quantitative Translation)
A comet moves around the Sun in a long ellipse. Its nearest distance is r and its farthest is 5r.
a 1 | Explain why the comet’s angular momentum is constant.
* Gravity points at the Sun, so its torque is zero
= The Sun’s pull always points along the line to the Sun, so it has no torque about the Sun.
a 1 | Determine the ratio of its speed at the nearest point to its speed at the farthest.
~ 5/1 = 5
* 5
= mv₁r = mv₂(5r), so v₁ = 5v₂.
a 1 | Describe the changes in kinetic and potential energy as it moves away from the Sun.
* Kinetic falls and potential rises; the total stays the same
= Kinetic energy falls and potential energy rises by the same amount. The total is constant.
a 1 | At the farthest point the comet fires gas forward and slows down. Predict the effect on its nearest distance.
* It gets smaller
= With less angular momentum and energy, it falls closer to the Sun, so the nearest distance gets smaller.

f 6.6, 6.4 | Escaping from a planet (Mathematical Routines)
A rock is launched straight up from the surface of an airless planet of mass M and radius R.
a 2 | Derive an expression for the escape speed.
* ½mv² − GMm/R = 0
* v = √(2GM/R)
= To just escape, the total energy is zero: ½mv² = GMm/R, so v = √(2GM/R).
a 1 | The rock has twice the mass. State the effect on the escape speed.
* None
= There’s none. The rock’s mass cancels.
a 1 | A second planet has the same mass and one quarter of the radius. Compare its escape speed.
~ sqrt(4) = 2
* 2 times larger
= v depends on 1/√R, so it’s 2 times larger.
a 1 | The rock is launched at half of the escape speed. Determine the greatest distance from the center that it reaches.
~ 1/(1-0.25) = 1.333
* 4R/3
= Its kinetic energy is one quarter of GMm/R. So −¾GMm/R = −GMm/r, and r = 4R/3.

f 6.5, 6.1 | Rolling with and without slipping (Qualitative/Quantitative Translation)
A bowling ball is thrown so that it slides at first without spinning. Later it rolls without slipping.
a 1 | Describe the direction of friction while the ball slides, and its two effects.
* Backward: it slows the ball and makes it spin
= Friction points backward. It slows the forward motion, and its torque makes the ball spin faster.
a 1 | State the condition for rolling without slipping.
* v = Rω
= The speed of the center equals the radius times the angular speed: v = Rω.
a 1 | Explain what happens to the mechanical energy in each stage.
* It drops while sliding; it’s constant while rolling
= Kinetic friction turns some of it into thermal energy during the sliding. Once the ball rolls, the point that touches the floor doesn’t slide, so no more is lost.
a 1 | The ball has I = ⅖MR² and rolls at speed v. Determine the fraction of its kinetic energy that is rotational.
~ 0.2/(0.5+0.2) = 0.286
* 2/7, about 29%
= Rotational: ½(⅖MR²)(v/R)² = 0.20Mv². Total: 0.70Mv². The fraction is 2/7 = 29%.

f 6.1, 6.2 | Measuring rolling energy (Experimental Design and Analysis)
Students roll cylinders down a ramp from different heights and measure the speed at the bottom with a photogate.
a 1 | State what they should plot to get a straight line, with height on the horizontal axis.
* v²
= They should plot v², since Mgh = ½Mv² + ½Iω² makes v² proportional to h.
a 2 | For I = kMR², derive an expression for the slope.
* gh = ½v²(1 + k)
* slope = 2g/(1 + k)
= Mgh = ½Mv² + ½kMv², so v² = 2gh/(1 + k). The slope is 2g/(1 + k).
a 1 | The slope is 13.1 m/s². Calculate k. Use g = 9.8 m/s².
~ 2*9.8/13.1-1 = 0.496
* 0.50
= 1 + k = 19.6/13.1 = 1.50, so k = 0.50.
a 1 | Identify the shape of the object from this value.
* A solid cylinder or disk
= k = ½ is a solid cylinder.

f 6.4, 6.3 | A child jumps on a merry-go-round (Mathematical Routines)
A merry-go-round with I = 200 kg·m² and a radius of 2.0 m is at rest. A 25 kg child runs at 4.0 m/s along a line that just touches the rim and jumps on at the edge.
a 1 | Calculate the child’s angular momentum about the center before the jump.
~ 25*4*2 = 200
* 200 kg·m²/s
= L = mvr = (25)(4.0)(2.0) = 200 kg·m²/s.
a 1 | Calculate the angular speed after the jump.
~ 200/(200+100) = 0.667
* 0.67 rad/s
= I = 200 + (25)(2.0²) = 300 kg·m². ω = 200/300 = 0.67 rad/s.
a 1 | The child then walks to the center. Calculate the new angular speed.
~ 200/200 = 1
* 1.0 rad/s
= The child’s rotational inertia is about zero at the center: ω = 200/200 = 1.0 rad/s.
a 1 | Predict the angular speed if the child runs straight toward the center instead, and explain.
* Zero, because the child’s angular momentum about the center is zero
= It’s zero. The line of motion goes through the axis, so there’s no angular momentum.

f 6.1, 6.2 | Storing energy in a flywheel (Mathematical Routines)
A flywheel is a solid disk (I = ½MR²) of mass 80 kg and radius 0.50 m. It spins at 300 rad/s.
a 1 | Calculate its rotational inertia.
~ 0.5*80*0.25 = 10
* 10 kg·m²
= ½(80)(0.50²) = 10 kg·m².
a 1 | Calculate the energy that it stores.
~ 0.5*10*300*300/1000 = 450
* 450 kJ
= ½(10)(300²) = 450,000 J.
a 1 | Calculate how long it can supply 15 kW.
~ 450/15 = 30
* 30 s
= 450 kJ ÷ 15 kW = 30 s.
a 1 | Compare two changes: twice the mass, or twice the angular speed. Identify the one that stores more energy.
* Twice the speed: 4 times the energy, against 2 times
= The energy depends on ω² but only on the first power of M. Twice the speed gives 4 times the energy. Twice the mass gives 2 times.

f 6.3, 6.1 | Stopping a wheel (Translation Between Representations)
A wheel with I = 1.5 kg·m² spins counterclockwise at 8.0 rad/s. A brake gives a steady clockwise torque of 3.0 N·m.
a 1 | Calculate the time to stop.
~ 1.5*8/3 = 4
* 4.0 s
= ΔL = (1.5)(8.0) = 12 kg·m²/s, and 12/3.0 = 4.0 s.
a 1 | Calculate the angle that it turns through while stopping.
~ 0.5*1.5*64/3 = 16
* 16 rad
= The work equals the lost energy: 48 J = (3.0)θ, so θ = 16 rad.
a 1 | Describe the graph of angular velocity against time. Take counterclockwise as positive.
* A straight line from +8.0 rad/s to zero at 4.0 s, with a slope of −2.0
= It’s a straight line from +8.0 rad/s down to zero at 4.0 s. The slope is −2.0 rad/s².
a 1 | The wheel starts twice as fast. Determine the factors for the stopping time and the stopping angle.
~ 2*2 = 4
* Time × 2, angle × 4
= The time depends on ω, so it doubles. The angle depends on ω², so it’s 4 times as large.
`;
