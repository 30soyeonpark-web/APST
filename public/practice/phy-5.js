export default String.raw`
q 5.1 | A wheel at 12 rad/s slows evenly to a stop in 4.0 s. Through what angle does it turn?
+ 24 rad
- 48 rad
- 3 rad
- 12 rad
= The average angular velocity is 6 rad/s. 6 × 4.0 = 24 rad.

q 5.2 | A ladybug sits halfway from the center to the edge of a turning disk. Its friend sits at the edge. Compared with the friend, what does the ladybug have?
+ The same angular speed and half the linear speed
- Half the angular speed and the same linear speed
- The same angular and linear speed
- Twice the linear speed
= Every point has the same ω, and v = rω, so half the radius gives half the speed.

q 5.3 | Which push gives a door the most torque?
+ 10 N at the handle, at 90° to the door
- 10 N at the middle, at 90° to the door
- 10 N at the handle, at 30° to the door
- 50 N toward the hinge along the door
= Torque is greatest with the largest distance and a 90° angle. A push toward the hinge has none.

q 5.4 | A hoop and a solid disk have the same mass and radius. The same torque acts on each. Which has the larger angular acceleration?
+ The disk
- The hoop
- They’re the same
- It depends on the torque
= The disk’s mass is closer to the axis, so I is smaller and α = τ/I is larger.

q 5.5 | A 20 kg child sits 1.5 m from the pivot of a seesaw. Where must a 25 kg child sit to balance it?
+ 1.2 m on the other side
- 1.5 m on the other side
- 1.9 m on the other side
- 0.8 m on the other side
= 20 × 1.5 = 25 × d, so d = 1.2 m.

q 5.6 | A net torque of 6.0 N·m acts on a wheel with I = 1.5 kg·m². What is its angular acceleration?
+ 4.0 rad/s²
- 9.0 rad/s²
- 0.25 rad/s²
- 7.5 rad/s²
= α = τ ÷ I = 6.0 ÷ 1.5 = 4.0 rad/s².

f 5.3, 5.5, 5.6 | A hinged beam (Mathematical Routines)
A uniform beam of mass M and length L is attached to a wall by a hinge at one end. A vertical rope at the other end holds it level. The beam’s rotational inertia about the hinge is ⅓ML².

a 2 | Derive an expression for the tension in the rope.
* Torques about the hinge: TL = Mg(L/2)
* T = Mg/2
= Take torques about the hinge: TL − Mg(L/2) = 0, so T = Mg/2.
a 1 | Find the force from the hinge.
* Mg/2 up
= ΣF = 0 gives F + Mg/2 = Mg, so F = Mg/2, upward.
a 3 | The rope is cut. Derive an expression for the beam’s angular acceleration at that moment.
* Net torque is Mg(L/2)
* Uses α = τ/I with I = ⅓ML²
* α = 3g/(2L)
= α = Mg(L/2) ÷ (⅓ML²) = 3g ÷ (2L).
a 2 | Is the acceleration of the free end greater than, less than or equal to g at that moment? Justify.
* a = Lα = 3g/2
* Greater than g
= a = Lα = L × 3g/(2L) = 1.5g, which is greater than g. The hinge makes the far end move faster than free fall.

f 5.1, 5.2 | A spinning wheel (Mathematical Routines)
A wheel of radius 0.30 m starts from rest and speeds up evenly to 12 rad/s in 4.0 s.
a 1 | Calculate its angular acceleration.
~ 12/4 = 3
* 3.0 rad/s²
= α = 12/4.0 = 3.0 rad/s².
a 1 | Calculate how many turns it makes in this time.
~ 0.5*3*16/(2*pi) = 3.82
* 3.8 turns
= θ = ½(3.0)(4.0²) = 24 rad, and 24/2π = 3.8 turns.
a 1 | Calculate the speed of a point on the rim at t = 4.0 s.
~ 0.3*12 = 3.6
* 3.6 m/s
= v = rω = (0.30)(12) = 3.6 m/s.
a 1 | Compare the angular and linear speeds of a point halfway to the center with those of a point on the rim.
* Same angular speed, half the linear speed
= They have the same angular speed. The inner point has half the linear speed, because v = rω.

f 5.1 | Reading an angular velocity graph (Translation Between Representations)
The graph shows the angular velocity of a fan.
@grid Time (s) | Angular velocity (rad/s)
Fan: 0,20 4,20 9,0

a 1 | Calculate the angular displacement from t = 0 to t = 9 s.
~ 20*4+0.5*5*20 = 130
* 130 rad
= The area is (20)(4) + ½(5)(20) = 130 rad.
a 1 | Calculate the angular acceleration after t = 4 s.
~ -20/5 = -4
* −4.0 rad/s²
= The slope is −20/5 = −4.0 rad/s².
a 1 | Describe the angular position graph for the whole motion.
* A straight line up to 4 s, then a curve that levels off
= It’s a straight rising line until 4 s. Then it keeps rising, but it curves and levels off at 9 s.
a 1 | State when the net torque on the fan is zero, and explain.
* From 0 to 4 s, because the angular acceleration is zero
= From 0 to 4 s. The angular velocity is constant, so the net torque is zero.

f 5.3, 5.5 | Balancing a seesaw (Mathematical Routines)
A 30 kg child sits 2.0 m from the center of a seesaw. The seesaw is balanced at its center.
a 1 | Calculate where a 40 kg child must sit to balance it.
~ 30*2/40 = 1.5
* 1.5 m on the other side
= (30)(2.0) = (40)d, so d = 1.5 m from the center on the other side.
a 1 | Calculate the upward force from the support on the seesaw, which has a mass of 20 kg. Use g = 10 m/s².
~ (30+40+20)*10 = 900
* 900 N
= The forces must balance: (30 + 40 + 20)(10) = 900 N.
a 1 | Explain why the seesaw’s own weight doesn’t enter the first calculation.
* It acts at the pivot, so its torque is zero
= Its weight acts at the center, which is the pivot. With no lever arm there’s no torque.
a 1 | The 30 kg child leans toward the center. Predict which side goes down.
* The side with the 40 kg child
= The 30 kg child’s lever arm gets shorter, so the torque on that side is smaller. The other side goes down.

f 5.3 | Opening a door (Qualitative/Quantitative Translation)
A person pushes a door of width L with a force F at different places and angles.
a 1 | Rank the torques: (1) at the edge, at 90° to the door; (2) at the middle, at 90°; (3) at the edge, at 30° to the door.
* 1 > 2 = 3
= (1) FL. (2) FL/2. (3) FL sin 30° = FL/2. So 1 > 2 = 3.
a 1 | Explain why door handles are far from the hinges.
* A longer lever arm needs less force for the same torque
= The lever arm is longer, so a smaller force gives the same torque.
a 1 | The person pushes at the edge straight toward the hinge. Determine the torque.
* Zero
= It’s zero, because the line of the force goes through the hinge.
a 1 | The door’s rotational inertia is I. Write an expression for its angular acceleration in case 1.
* α = FL/I
= α = τ/I = FL/I.

f 5.4 | Where is the mass? (Qualitative/Quantitative Translation)
Two small balls, each of mass m, are attached to the ends of a light rod of length L.
a 1 | Derive the rotational inertia about the center of the rod.
* mL²/2
= I = 2 × m(L/2)² = mL²/2.
a 1 | Derive the rotational inertia about one end.
* mL²
= One ball is on the axis and adds nothing. The other gives mL².
a 1 | Compare the torques needed for the same angular acceleration about the two axes.
* Twice as large about the end
= The torque about the end must be twice as large, because I is twice as large.
a 1 | The balls slide in to half their distance from the center. Determine the new rotational inertia about the center as a fraction of the old one.
~ 0.5*0.5 = 0.25
* One quarter
= I depends on r², so half the distance gives one quarter.

f 5.6, 5.4 | Finding rotational inertia (Experimental Design and Analysis)
Students want to find the rotational inertia of a pulley of radius R. They wrap a light string around it and hang a block of mass m on the string.
a 1 | List what they must measure when the block falls from rest.
* The distance, the time, m and R
= The distance that the block falls, the time it takes, the mass m and the radius R.
a 1 | Explain how to find the block’s acceleration from these.
* a = 2h/t²
= It starts from rest, so h = ½at² and a = 2h/t².
a 2 | Derive an expression for I in terms of m, g, a and R.
* mg − T = ma and TR = Ia/R
* I = mR²(g − a)/a
= Block: T = m(g − a). Pulley: TR = I(a/R). So I = TR²/a = mR²(g − a)/a.
a 1 | Friction in the axle is ignored. State whether the value of I will be too large or too small, and explain.
* Too large, because friction also lowers a
= It’s too large. Friction makes the acceleration smaller, and the formula blames this on a larger I.

f 5.5, 5.3 | A ladder on a smooth wall (Mathematical Routines)
A 10 kg ladder 5.0 m long leans on a smooth wall. Its base is 3.0 m from the wall, and its top is 4.0 m high. Use g = 10 m/s².
a 1 | Calculate the normal force from the floor.
~ 10*10 = 100
* 100 N
= The wall is smooth, so it gives no vertical force. The floor holds the whole weight: 100 N.
a 2 | Calculate the force from the wall by using torques about the base.
~ 100*1.5/4 = 37.5
* N(4.0) = (100)(1.5)
* 37.5 N
= The weight acts 1.5 m from the base (horizontally), and the wall’s force acts 4.0 m up: N(4.0) = (100)(1.5), so N = 37.5 N.
a 1 | Calculate the smallest coefficient of static friction with the floor.
~ 37.5/100 = 0.375
* 0.38
= Friction must equal the force from the wall: μ = 37.5/100 = 0.38.
a 1 | A person climbs the ladder. Predict whether it’s more likely to slip when the person is near the top, and explain.
* Yes: the torque from the person grows, so more friction is needed
= Yes. Near the top the person’s torque is greater, so the wall pushes harder, and the floor needs more friction.

f 5.6, 5.3 | A block hanging from a disk (Mathematical Routines)
A solid disk of mass 4.0 kg and radius 0.20 m turns freely on an axle. A 2.0 kg block hangs from a string wrapped around it. The disk’s rotational inertia is ½MR². Use g = 10 m/s².
a 1 | Calculate the disk’s rotational inertia.
~ 0.5*4*0.04 = 0.08
* 0.080 kg·m²
= ½(4.0)(0.20²) = 0.080 kg·m².
a 2 | Calculate the block’s acceleration.
~ 20/(2+2) = 5
* mg − T = ma and T = ½Ma
* 5.0 m/s²
= Disk: TR = ½MR²(a/R), so T = ½Ma = 2.0a. Block: 20 − 2.0a = 2.0a, so a = 5.0 m/s².
a 1 | Calculate the tension.
~ 2*5 = 10
* 10 N
= T = 2.0 × 5.0 = 10 N.
a 1 | A student says T must be 20 N because the block weighs 20 N. Refute this.
* The block accelerates down, so T is less than its weight
= If T were 20 N, the net force on the block would be zero and it wouldn’t speed up.

f 5.2, 5.1 | Two pulleys and a belt (Qualitative/Quantitative Translation)
A belt runs around a small pulley of radius r and a large pulley of radius 3r without slipping. The small pulley turns at ω.
a 1 | Compare the speeds of points on the two rims.
* The same, because the belt moves at one speed
= They’re the same. Both rims move at the speed of the belt.
a 1 | Derive the angular speed of the large pulley.
* ω/3
= rω = 3r·ω₂, so ω₂ = ω/3.
a 1 | The small pulley makes 12 turns. Determine the number of turns of the large one.
~ 12/3 = 4
* 4
= It turns at one third of the rate: 4 turns.
a 1 | Compare the centripetal accelerations of points on the two rims.
* 3 times larger on the small pulley
= a = v²/r. The speed is the same, so the small pulley’s rim has 3 times the acceleration.

f 5.3, 5.5 | A sign on a rod (Mathematical Routines)
A light rod 2.0 m long sticks out from a wall on a hinge. A 60 N sign hangs from its end. A cable from the end of the rod to the wall makes a 30° angle with the rod.
a 1 | Calculate the tension in the cable.
~ 60/sin(30) = 120
* 120 N
= Torques about the hinge: T sin 30° × 2.0 = 60 × 2.0, so T = 120 N.
a 1 | Calculate the horizontal force from the hinge on the rod.
~ 120*cos(30) = 103.9
* 104 N away from the wall
= It balances the cable’s horizontal pull: 120 cos 30° = 104 N, away from the wall.
a 1 | Determine the vertical force from the hinge.
~ 120*sin(30)-60 = 0
* Zero
= The cable’s vertical part is 60 N, which already holds the sign. So it’s zero.
a 1 | The cable is moved higher on the wall, which makes the angle larger. Predict the effect on the tension, and explain.
* It drops, because more of the pull is at a right angle to the rod
= The tension drops. With a larger angle, sin θ is larger, so less tension gives the same torque.
`;
