export default String.raw`
q 3.1 | Ball A has mass m and speed 2v. Ball B has mass 2m and speed v. How do their kinetic energies compare?
+ A has twice as much as B
- They’re equal
- B has twice as much as A
- A has four times as much as B
= A: ½m(2v)² = 2mv². B: ½(2m)v² = mv². So A has twice as much.

q 3.2 | A satellite moves in a circle around Earth. How much work does gravity do on it in one orbit?
+ Zero
- A positive amount
- A negative amount
- It depends on its mass
= Gravity points to the center, at 90° to the motion, so it does no work.

q 3.2 | A 4 kg box at rest is pushed with a net force of 8 N for 9 m. What is its final speed?
+ 6 m/s
- 18 m/s
- 36 m/s
- 3 m/s
= W = 72 J = ½(4)v², so v² = 36 and v = 6 m/s.

q 3.3 | A spring stores 5 J when stretched by x. How much does it store when stretched by 3x?
+ 45 J
- 15 J
- 5 J
- 30 J
= Energy depends on the square of the stretch: 3² × 5 = 45 J.

q 3.4 | Two identical balls start from rest at the same height. One slides down a smooth steep ramp and one down a smooth gentle ramp. How do their speeds at the bottom compare?
+ They’re equal
- The one on the steep ramp is faster
- The one on the gentle ramp is faster
- It depends on the length of the ramps
= Both turn the same mgh into kinetic energy. The steep one just gets there sooner.

q 3.5 | A crane lifts 500 kg at a steady 0.40 m/s. What is its power output? (g = 10 m/s²)
+ 2,000 W
- 200 W
- 5,000 W
- 12,500 W
= The force is mg = 5,000 N at constant speed. P = Fv = 5,000 × 0.40 = 2,000 W.

f 3.3, 3.4 | A spring launcher (Mathematical Routines)
A 0.20 kg block rests against a spring with k = 320 N/m, squeezed by 0.10 m, on a smooth level surface. It’s released, slides, and then goes up a smooth ramp. Use g = 10 m/s².

a 2 | Calculate the speed of the block when it leaves the spring.
* ½kx² = ½mv²
* 4.0 m/s
= ½(320)(0.10)² = 1.6 J = ½(0.20)v². v² = 16, so v = 4.0 m/s.
a 2 | Calculate the height it reaches on the ramp.
* mgh = 1.6 J
* 0.80 m
= 1.6 = 0.20 × 10 × h, so h = 0.80 m.
a 2 | Derive an expression for the height in terms of k, x, m and g.
* Sets ½kx² = mgh
* h = kx² ÷ (2mg)
= ½kx² = mgh, so h = kx² ÷ (2mg).
a 2 | The block is replaced with one of twice the mass. How does the height change? Use your expression.
* Half as high
* Because h is proportional to 1/m
= The spring stores the same energy. Since h = kx²/(2mg), doubling m makes h half as large: 0.40 m.

f 3.4, 3.3, 3.1 | A roller coaster (Mathematical Routines)
A 500 kg car starts from rest at the top of a hill 32 m high and goes down a smooth track. The next hill is 20 m high. Use g = 10 m/s².
a 1 | Calculate the car’s speed at the bottom.
~ sqrt(2*10*32) = 25.3
* 25 m/s
= mgh = ½mv², so v = √(2 × 10 × 32) = 25 m/s.
a 1 | Calculate its speed at the top of the second hill.
~ sqrt(2*10*12) = 15.5
* 15 m/s
= It has dropped 12 m in total: v = √(2 × 10 × 12) = 15 m/s.
a 1 | A heavier car is used. Predict the effect on these speeds, and explain.
* None, because mass cancels
= There’s no change. Both the potential and the kinetic energy are proportional to mass.
a 1 | In reality the car reaches the second hill at 12 m/s. Calculate the energy lost to friction.
~ 500*10*12-0.5*500*144 = 24000
* 24,000 J
= Without friction it would have mg(12) = 60,000 J. It has ½(500)(12²) = 36,000 J, so 24,000 J is lost.

f 3.2, 3.1 | Work from a graph (Translation Between Representations)
A 2.0 kg block starts at rest on a smooth floor. The graph shows the net force on it.
@grid Position (m) | Net force (N)
Force: 0,8 3,8 5,0 7,-4

a 1 | Calculate the work done from x = 0 to x = 5 m.
~ 8*3+0.5*2*8 = 32
* 32 J
= The area is (8)(3) + ½(2)(8) = 32 J.
a 1 | Calculate the block’s speed at x = 5 m.
~ sqrt(2*32/2) = 5.66
* 5.7 m/s
= ½(2.0)v² = 32, so v = 5.7 m/s.
a 1 | Identify the position where the block is fastest, and explain.
* x = 5 m, because the net work is positive until there and negative after
= At x = 5 m. Up to that point the force adds energy. After it, the force takes energy away.
a 1 | Calculate its kinetic energy at x = 7 m.
~ 32-0.5*2*4 = 28
* 28 J
= The force does −½(2)(4) = −4 J, so K = 32 − 4 = 28 J.

f 3.4, 3.3 | A block sliding on rough ground (Qualitative/Quantitative Translation)
A block slides down a smooth ramp of height h and then across a rough floor with coefficient of friction μ until it stops.
a 1 | Describe the changes in energy from the start until it stops.
* Potential to kinetic, then to thermal energy by friction
= Potential energy turns into kinetic energy on the ramp. On the floor, friction turns it into thermal energy.
a 2 | Derive an expression for the distance d that it slides on the floor.
* mgh = μmgd
* d = h/μ
= All of the energy goes into work against friction: mgh = μmgd, so d = h/μ.
a 1 | The ramp is made steeper with the same height. Predict the effect on d, and explain.
* None, because only the height matters
= There’s no change. The ramp is smooth, so the energy at the bottom depends only on h.
a 1 | A student says that a heavier block goes farther because it has more energy. Explain what’s right and wrong in this claim.
* It has more energy, but friction is greater by the same factor
= It’s right that it has more energy. But friction grows by the same factor, so the distance is the same.

f 3.5, 3.2 | Climbing stairs (Experimental Design and Analysis)
Students want to compare the power of two people who run up a flight of stairs.
a 1 | List the quantities that must be measured.
* Mass, vertical height and time
= They need each person’s mass, the vertical height of the stairs and the time to climb.
a 1 | Describe how to measure the height with only a ruler.
* Measure one step and multiply by the number of steps
= Measure the height of one step and multiply by the number of steps.
a 1 | A 65 kg person climbs 4.2 m in 3.5 s. Calculate the average power. Use g = 10 m/s².
~ 65*10*4.2/3.5 = 780
* 780 W
= P = mgh/t = (65)(10)(4.2)/3.5 = 780 W.
a 1 | The person’s body uses about four times this much energy. Explain where the rest goes.
* Thermal energy in the body, or moving arms and legs
= Most of it becomes thermal energy in the muscles, so the person gets hot.

f 3.3, 3.4 | A spring on a wall (Mathematical Routines)
A 0.50 kg ball moving at 6.0 m/s hits a spring with k = 200 N/m on a smooth floor.
a 1 | Calculate the greatest compression of the spring.
~ sqrt(0.5*36/200) = 0.3
* 0.30 m
= ½mv² = ½kx², so x = 6.0 × √(0.50/200) = 0.30 m.
a 1 | Calculate the ball’s speed when the spring is compressed by 0.15 m.
~ sqrt(36-200*0.0225/0.5) = 5.196
* 5.2 m/s
= ½(0.50)v² = 9.0 − ½(200)(0.15²) = 6.75 J, so v = 5.2 m/s.
a 1 | Explain why the ball has more than half of its first kinetic energy when the spring is at half of its greatest compression.
* Spring energy depends on x², so only a quarter is stored
= The energy in the spring depends on x². At half the compression it holds only a quarter of the energy.
a 1 | Determine the greatest compression if the ball’s speed is doubled.
~ 0.3*2 = 0.6
* 0.60 m
= x is proportional to v, so it doubles to 0.60 m.

f 3.2, 3.4 | Pulling a sled (Mathematical Routines)
A child pulls a 10 kg sled 20 m across level snow with a 40 N force at 30° above the ground. Friction is 25 N. The sled starts at rest.
a 1 | Calculate the work done by the child.
~ 40*20*cos(30) = 692.8
* 690 J
= W = Fd cos θ = (40)(20)(cos 30°) = 690 J.
a 1 | Calculate the work done by friction.
~ -25*20 = -500
* −500 J
= W = −(25)(20) = −500 J.
a 1 | Calculate the sled’s final speed.
~ sqrt(2*192.8/10) = 6.21
* 6.2 m/s
= The net work is 193 J = ½(10)v², so v = 6.2 m/s.
a 1 | State the work done by the normal force, and explain.
* Zero, because it’s at a right angle to the motion
= It’s zero. The normal force points up and the sled moves sideways.

f 3.4, 3.3 | A swinging ball (Qualitative/Quantitative Translation)
A ball of mass m hangs on a string of length L. It’s released from rest with the string horizontal.
a 1 | Derive an expression for its speed at the lowest point.
* v = √(2gL)
= mgL = ½mv², so v = √(2gL).
a 2 | Derive an expression for the tension at the lowest point.
* T − mg = mv²/L
* T = 3mg
= T − mg = mv²/L = 2mg, so T = 3mg.
a 1 | The string is replaced with one twice as long. Predict the effect on the tension, and explain.
* None: 3mg doesn’t depend on L
= It stays the same. The speed is greater but so is the radius, and L cancels.
a 1 | State the work done by the tension during the swing, and explain.
* Zero, because it’s always at a right angle to the motion
= It’s zero. The tension points along the string, and the ball always moves at a right angle to it.

f 3.5, 3.4 | A car on a hill (Mathematical Routines)
A 1,200 kg car drives up a hill at a steady 15 m/s. The road rises 1.0 m for every 20 m along it. Air resistance and friction add up to 500 N. Use g = 10 m/s².
a 1 | Calculate the forward force on the car.
~ 1200*10/20+500 = 1100
* 1,100 N
= The part of gravity along the road is (1,200)(10)(1/20) = 600 N. Adding 500 N gives 1,100 N.
a 1 | Calculate the power needed.
~ 1100*15/1000 = 16.5
* 16.5 kW
= P = Fv = (1,100)(15) = 16,500 W.
a 1 | Calculate the car’s gain in potential energy each second.
~ 1200*10*15/20 = 9000
* 9,000 J
= It rises 15/20 = 0.75 m each second: (1,200)(10)(0.75) = 9,000 J.
a 1 | Explain why this is less than the energy supplied by the engine each second.
* The rest becomes thermal energy through friction and air resistance
= The other 7,500 J each second goes to work against friction and air resistance and becomes thermal energy.
`;
