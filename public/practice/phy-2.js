export default String.raw`
q 2.1 | A 2 kg ball is at x = 1 m, and a 6 kg ball is at x = 5 m. Where is the center of mass?
+ 4 m
- 3 m
- 2 m
- 6 m
= (2×1 + 6×5) ÷ 8 = 32 ÷ 8 = 4 m, closer to the heavier ball.

q 2.3 | A truck hits a small car. Which has the larger force on it during the crash?
+ Neither, because the forces are equal
- The car
- The truck
- Whichever was moving slower
= The forces are a third-law pair, so they’re always equal. The car accelerates more because it has less mass.

q 2.4 | A box is pushed across a rough floor at a constant 2 m/s with a 30 N force. How large is friction?
+ 30 N
- Less than 30 N
- More than 30 N
- 0 N
= Constant velocity means the net force is zero, so friction equals the push.

q 2.5 | A 60 kg person stands on a scale in an elevator that accelerates up at 2 m/s². What does the scale read? (g = 10 m/s²)
+ 720 N
- 600 N
- 480 N
- 120 N
= N − mg = ma, so N = 60(10 + 2) = 720 N.

q 2.6 | A satellite moves from 2 Earth radii to 4 Earth radii from Earth’s center. How does the gravitational force on it change?
+ It becomes 1/4 as large
- It becomes 1/2 as large
- It becomes 1/16 as large
- It doesn’t change
= Force depends on 1/r². Doubling r gives 1/4.

q 2.7 | A 5 kg block sits at rest on a floor with μₛ = 0.4. A 12 N force pushes it sideways. How large is friction? (g = 10 m/s²)
+ 12 N
- 20 N
- 8 N
- 0 N
= The maximum is 0.4 × 50 = 20 N, which is more than 12 N. The block stays still, so friction balances the push: 12 N.

q 2.8 | A force of 6 N stretches a spring by 3 cm. What force stretches it by 5 cm?
+ 10 N
- 8 N
- 6 N
- 15 N
= k = 6 ÷ 3 = 2 N/cm. 2 × 5 = 10 N.

q 2.9 | A car goes over the top of a round hill of radius 40 m. At what speed would it just lose contact? (g = 10 m/s²)
+ 20 m/s
- 40 m/s
- 4 m/s
- 200 m/s
= At that speed N = 0, so mg = mv²/r and v = √(gr) = √400 = 20 m/s.

f 2.5, 2.7 | Finding a coefficient of friction (Experimental Design and Analysis)
Students want to find the coefficient of kinetic friction between a wooden block and a table. They have a block, extra masses, a force sensor with a string and a balance.

a 2 | Describe a procedure, including what to measure and how to lower error.
* Pull at a constant velocity with the sensor level and record force for several masses
* Measure total mass, and repeat trials
= Measure the mass of the block. Pull it across the table with the force sensor, keeping the string level and the speed constant, and record the force. Add mass and repeat for at least five total masses, with three trials each.
a 1 | Explain why the block must move at constant velocity.
* Then the net force is zero, so the pull equals kinetic friction
= At constant velocity, acceleration is zero, so the pull on the sensor equals the friction force.
a 2 | State what to graph to get a straight line, and how to find μₖ from it.
* Friction force on the vertical axis against normal force (mg) on the horizontal
* The slope is μₖ
= Graph friction force against normal force, mg. Because f = μₖN, the slope of the best-fit line is μₖ.
a 2 | A line passes through (10 N, 3.1 N) and (30 N, 9.1 N). Calculate μₖ.
* Slope = (9.1 − 3.1) ÷ (30 − 10)
* 0.30, no units
= (9.1 − 3.1) ÷ (30 − 10) = 6.0 ÷ 20 = 0.30. It has no units.
a 1 | The string was tilted a little upward by mistake. Would the normal force be greater than, less than or equal to mg? Explain.
* Less than, because the string holds up part of the weight
= Less than mg. The upward part of the tension carries some of the weight, so the table pushes up less.

f 2.2, 2.5 | Two boxes and a rope (Mathematical Routines)
A 4.0 kg box and a 6.0 kg box are joined by a light rope on a smooth level floor. A 30 N force pulls the 6.0 kg box to the right.
a 1 | Calculate the acceleration.
~ 30/10 = 3
* 3.0 m/s²
= a = 30/(4.0 + 6.0) = 3.0 m/s².
a 1 | Calculate the tension in the rope.
~ 4*3 = 12
* 12 N
= The rope alone pulls the 4.0 kg box: T = (4.0)(3.0) = 12 N.
a 2 | The 30 N force is moved to pull the 4.0 kg box to the left instead. Predict whether the tension is larger or smaller, and justify it.
~ 6*3 = 18
* Larger
* The rope now has to pull the heavier box at the same acceleration
= It’s larger. The acceleration is still 3.0 m/s², but the rope now pulls the 6.0 kg box, so T = 18 N.
a 1 | A student says the tension must be 30 N because the rope passes the force along. Refute this.
* Part of the 30 N is needed to accelerate the first box
= Some of the 30 N accelerates the box that’s being pulled. Only the rest passes through the rope.

f 2.9, 2.6 | Around a flat curve (Qualitative/Quantitative Translation)
A car of mass m drives at speed v around a flat curve of radius R. The coefficient of static friction is μ.
a 1 | Identify the force that keeps the car moving in a circle, and give its direction.
* Static friction, toward the center
= Static friction from the road, directed toward the center of the curve.
a 2 | Derive an expression for the greatest speed at which the car doesn’t slide.
* μmg = mv²/R
* v = √(μgR)
= Friction supplies the centripetal force: μmg = mv²/R, so v = √(μgR).
a 1 | A truck has twice the mass. Predict its greatest speed, and explain.
* The same, because mass cancels
= It’s the same. The friction and the force needed both double, so the mass cancels.
a 1 | Rain cuts μ to one quarter. Determine the factor by which the greatest speed changes.
~ sqrt(0.25) = 0.5
* One half
= v depends on √μ, so it’s half as large.

f 2.5, 2.3 | A person in an elevator (Translation Between Representations)
A 60 kg person stands on a scale in an elevator. Use g = 10 m/s².
@grid Time (s) | Scale reading (N)
Reading: 0,600 2,600 2,720 5,720 5,600 9,600 9,480 12,480

a 1 | Calculate the acceleration between t = 2 s and t = 5 s.
~ (720-600)/60 = 2
* 2.0 m/s² upward
= Net force = 720 − 600 = 120 N up, so a = 120/60 = 2.0 m/s² up.
a 1 | The elevator starts at rest. Calculate its velocity at t = 7 s.
~ 2*3 = 6
* 6.0 m/s upward
= It speeds up for 3 s: 2.0 × 3 = 6.0 m/s. After that the velocity is constant.
a 1 | Describe the motion from t = 9 s to t = 12 s.
~ (480-600)/60 = -2
* It moves up while slowing to a stop
= a = −2.0 m/s², so it slows from 6.0 m/s to zero while still moving up.
a 1 | Describe the force that forms a Newton’s third law pair with the scale’s push on the person.
* The person’s push down on the scale
= It’s the push of the person on the scale: the same size, downward.

f 2.6, 2.9 | Weighing a planet (Mathematical Routines)
A moon moves in a circle of radius r around a planet of mass M with period T.
a 2 | Derive an expression for M in terms of r, T and constants.
* GMm/r² = m(4π²r/T²)
* M = 4π²r³/(GT²)
= Gravity is the centripetal force: GMm/r² = m·4π²r/T². So M = 4π²r³/(GT²).
a 1 | A second moon has an orbit 4 times as large. Determine its period in terms of T.
~ sqrt(64) = 8
* 8T
= T² is proportional to r³, so T² is 64 times larger, and the period is 8T.
a 1 | The planet’s radius is R. Write an expression for the gravitational field at its surface.
* g = GM/R²
= g = GM/R².
a 1 | Explain why the mass of the moon can’t be found from r and T.
* It cancels
= The moon’s mass is on both sides of the equation and cancels.
`;
