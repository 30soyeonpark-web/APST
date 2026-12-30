export default String.raw`
q 7.1 | A block on a spring is in SHM. Where is its acceleration largest?
+ At the ends, where displacement is largest
- At equilibrium, where speed is largest
- Halfway between equilibrium and an end
- It’s the same everywhere
= a = −kx/m, so it’s largest where x is largest.

q 7.2 | A mass on a spring has a period of 2.0 s. The mass is made 9 times as large. What is the new period?
+ 6.0 s
- 18 s
- 2.0 s
- 0.67 s
= T is proportional to √m, and √9 = 3.

q 7.2 | A pendulum clock is taken to the Moon, where g is about 1/6 of Earth’s. How does it run?
+ Slower, because its period is longer
- Faster, because its period is shorter
- The same, because its length is the same
- It stops, because there is no gravity
= T = 2π√(ℓ/g). A smaller g gives a longer period.

q 7.3 | An object’s position is x = 0.30 cos(4πt), in meters and seconds. What is its period?
+ 0.50 s
- 2.0 s
- 4.0 s
- 0.30 s
= 2πf = 4π, so f = 2 Hz and T = 0.50 s.

q 7.4 | The amplitude of a mass on a spring is tripled. What happens to its total energy and period?
+ Energy is 9 times as large, and the period stays the same
- Energy is 3 times as large, and the period is 3 times as long
- Energy is 9 times as large, and the period is 3 times as long
- Both stay the same
= E = ½kA² depends on A². The period doesn’t depend on amplitude.

q 7.4 | At which position is a block’s potential energy one fourth of the total?
+ x = A/2
- x = A/4
- x = A/√2
- x = 0
= At x = A/2, U = ½k(A/2)² = ¼(½kA²), one fourth of the total.

f 7.2, 7.3, 7.4 | Two blocks on a spring (Translation Between Representations)
A 0.40 kg block on a smooth table is attached to a spring with k = 40 N/m. It’s pulled to x = +0.20 m and released at t = 0.

a 2 | Calculate the period.
* T = 2π√(0.40/40)
* 0.63 s
= T = 2π√(0.40 ÷ 40) = 2π(0.10) = 0.63 s.
a 2 | Describe the position–time graph for one period, with key values.
* A cosine curve starting at +0.20 m
* Crosses zero at T/4 and 3T/4, and is −0.20 m at T/2
= It’s a cosine curve. It starts at +0.20 m, crosses zero at 0.16 s, reaches −0.20 m at 0.31 s, crosses zero at 0.47 s and returns to +0.20 m at 0.63 s.
a 2 | Calculate the maximum speed.
* ½kA² = ½mv²
* 2.0 m/s
= ½(40)(0.20)² = 0.80 J = ½(0.40)v², so v = 2.0 m/s.
a 2 | As the block passes x = 0, a 0.40 kg lump of clay drops straight down onto it and sticks. Does the amplitude increase, decrease or stay the same? Justify.
* Decrease
* Momentum is conserved, speed halves, so kinetic energy at x = 0 is half as large
= It decreases. Horizontal momentum is conserved, so the speed becomes half. Then the energy is ½(0.80)(1.0)² = 0.40 J, half as much as before. Since E = ½kA², the amplitude is smaller (0.14 m).

f 7.2, 7.4 | A block on a spring (Mathematical Routines)
A 0.50 kg block on a smooth floor is attached to a spring with k = 200 N/m. It’s pulled 0.10 m from equilibrium and let go.
a 1 | Calculate the period.
~ 2*pi*sqrt(0.5/200) = 0.314
* 0.31 s
= T = 2π√(m/k) = 2π√(0.50/200) = 0.31 s.
a 1 | Calculate the greatest speed.
~ 0.1*sqrt(200/0.5) = 2
* 2.0 m/s
= ½kA² = ½mv², so v = 0.10 × √(200/0.50) = 2.0 m/s.
a 1 | Calculate the greatest acceleration, and state where it happens.
~ 200*0.1/0.5 = 40
* 40 m/s² at the two ends
= a = kA/m = (200)(0.10)/0.50 = 40 m/s², at the two ends.
a 1 | The block is pulled 0.20 m instead. State the effect on the period and on the greatest speed.
* The period stays the same; the speed doubles
= The period doesn’t depend on amplitude. The greatest speed is proportional to it, so it doubles.

f 7.3 | Reading a position graph (Translation Between Representations)
The graph shows the position of a 0.40 kg object in simple harmonic motion.
@grid Time (s) | Position (m)
~Position: 0,0.2 0.125,0.1848 0.25,0.1414 0.375,0.0765 0.5,0 0.625,-0.0765 0.75,-0.1414 0.875,-0.1848 1,-0.2 1.125,-0.1848 1.25,-0.1414 1.375,-0.0765 1.5,0 1.625,0.0765 1.75,0.1414 1.875,0.1848 2,0.2 2.125,0.1848 2.25,0.1414 2.375,0.0765 2.5,0 2.625,-0.0765 2.75,-0.1414 2.875,-0.1848 3,-0.2 3.125,-0.1848 3.25,-0.1414 3.375,-0.0765 3.5,0 3.625,0.0765 3.75,0.1414 3.875,0.1848 4,0.2

a 1 | State the amplitude and the period.
* 0.20 m and 2.0 s
= The amplitude is 0.20 m, and one full cycle takes 2.0 s.
a 1 | Write an equation for the position.
* x = 0.20 cos(πt)
= x = A cos(2πft) = 0.20 cos(πt), with f = 0.50 Hz.
a 1 | Identify the first time when the velocity is greatest in the negative direction.
* 0.5 s
= At t = 0.5 s. The object goes through equilibrium, and the graph slopes down the most.
a 1 | Calculate the spring constant if a spring causes the motion.
~ 4*pi*pi*0.4/4 = 3.95
* 3.9 N/m
= k = 4π²m/T² = 4π²(0.40)/(2.0²) = 3.9 N/m.

f 7.2 | A pendulum on the Moon (Qualitative/Quantitative Translation)
A pendulum has a period of 2.0 s on Earth. On the Moon, g is about one sixth of its value on Earth.
a 1 | Predict whether the period on the Moon is longer or shorter, and explain without equations.
* Longer, because weaker gravity pulls the ball back more slowly
= It’s longer. The force that pulls the ball back is weaker, so it speeds up more slowly.
a 1 | Calculate the period on the Moon.
~ 2*sqrt(6) = 4.9
* 4.9 s
= T depends on 1/√g, so T = 2.0 × √6 = 4.9 s.
a 1 | A block on a spring also has a 2.0 s period on Earth. State its period on the Moon, and explain.
* 2.0 s, because it depends only on m and k
= It stays 2.0 s. The period depends only on mass and the spring constant.
a 1 | Calculate the length of the pendulum. Use g = 10 m/s².
~ 10*4/(4*pi*pi) = 1.013
* 1.0 m
= L = gT²/4π² = (10)(4.0)/39.5 = 1.0 m.

f 7.2 | Finding a spring constant (Experimental Design and Analysis)
Students hang blocks of different mass on a spring and time the vertical oscillations.
@table Mass (kg) | Time for 10 cycles (s) | T² (s²)
0.10 | 6.3 | 0.40
0.20 | 8.9 | 0.79
0.30 | 10.9 | 1.19
0.40 | 12.6 | 1.59

a 1 | Explain why they time 10 cycles instead of one.
* It lowers the effect of reaction time
= The error from starting and stopping the timer is spread over 10 cycles.
a 2 | Use the first and last rows to calculate the slope of T² against mass, and then find k.
~ (1.59-0.40)/0.30 = 3.97
~ 4*pi*pi/3.97 = 9.94
* About 4.0 s²/kg
* About 10 N/m
= Slope = (1.59 − 0.40)/(0.40 − 0.10) = 3.97 s²/kg. T² = (4π²/k)m, so k = 4π²/3.97 = 9.9 N/m.
a 1 | Describe a second way to find k that needs no timer.
* Hang masses and measure how far the spring stretches
= Hang known weights, measure the stretch, and find the slope of force against stretch.
a 1 | The spring has some mass of its own. Explain how this would show in the graph.
* The line wouldn’t go through zero
= The period wouldn’t be zero with no block, so the line would cross the T² axis a little above zero.

f 7.4 | Sharing the energy (Qualitative/Quantitative Translation)
A block oscillates on a spring with amplitude A.
a 1 | State the position at which all of the energy is kinetic.
* x = 0
= At equilibrium, x = 0, where the spring isn’t stretched.
a 1 | Determine the fraction of the energy that is kinetic when x = A/2.
~ 1-0.25 = 0.75
* ¾
= The spring energy is ½k(A/2)² = ¼ of the total. So ¾ is kinetic.
a 1 | Derive the position at which the kinetic and potential energies are equal.
~ sqrt(0.5) = 0.707
* x = A/√2
= ½kx² = ½(½kA²), so x = A/√2 = 0.71A.
a 1 | A student says the block spends equal times in the inner half and the outer half of its path. Explain why this is wrong.
* It moves faster near the center
= The block is faster near equilibrium, so it crosses the inner half in less time.

f 7.1 | Is it simple harmonic? (Qualitative/Quantitative Translation)
Consider three motions: a block on a spring, a ball that bounces on a hard floor, and a pendulum with a small swing.
a 1 | State the condition on the force for simple harmonic motion.
* It’s proportional to displacement and points back to equilibrium
= The force must be proportional to the displacement from equilibrium and point toward it: F = −kx.
a 2 | Identify the motion that isn’t simple harmonic, and explain.
* The bouncing ball
* The force on it is constant (mg) while it’s in the air
= It’s the bouncing ball. In the air the force is mg at every height, not proportional to displacement.
a 1 | Explain why the pendulum’s swing must be small.
* Only for small angles is sin θ about equal to θ
= The force depends on sin θ. For small angles sin θ ≈ θ, so the force is proportional to the displacement.

f 7.2, 7.4 | Adding a block (Qualitative/Quantitative Translation)
A block of mass m oscillates on a smooth floor on a spring with amplitude A. A lump of clay, also of mass m, is dropped straight down and sticks to the block.
a 1 | Determine the factor by which the period changes.
~ sqrt(2) = 1.414
* √2
= The mass doubles, and T depends on √m, so the period is √2 times longer.
a 1 | The clay lands when the block is at its farthest point. State the new amplitude, and explain.
* Still A, because the block is at rest there and no energy is lost
= It’s still A. At that moment the block isn’t moving, and the spring’s energy is unchanged.
a 2 | The clay lands when the block passes through equilibrium. Derive the new amplitude.
~ sqrt(0.5) = 0.707
* The speed is cut in half, so the kinetic energy is halved
* A/√2
= Momentum: mv = 2mv′, so v′ = v/2. The energy is ½(2m)(v/2)² = half of the old energy. Since E = ½kA², the new amplitude is A/√2.

f 7.3, 7.1 | Graphs of one oscillation (Translation Between Representations)
An object moves with x = A cos(ωt).
a 1 | Describe the object’s velocity at t = 0 and a quarter of a period later.
* Zero, then the greatest in the negative direction
= At t = 0 it’s at its farthest point and the velocity is zero. A quarter period later it goes through equilibrium at its top speed, in the negative direction.
a 1 | Describe how the acceleration graph compares with the position graph.
* The same shape, but upside down
= It has the same shape turned upside down, because a = −ω²x.
a 1 | State how many times in one period the kinetic energy reaches its greatest value.
* Two
= Twice, once for each pass through equilibrium.
a 1 | The object’s frequency is 0.50 Hz. State the frequency at which its kinetic energy changes.
~ 2*0.5 = 1
* 1.0 Hz
= The kinetic energy goes through two cycles in each period, so 1.0 Hz.

f 7.4, 7.2 | A vertical spring (Mathematical Routines)
A 0.20 kg ball hangs at rest from a spring and stretches it by 0.050 m. It’s then pulled down another 0.030 m and let go. Use g = 10 m/s².
a 1 | Calculate the spring constant.
~ 0.2*10/0.05 = 40
* 40 N/m
= At rest kx = mg, so k = 2.0/0.050 = 40 N/m.
a 1 | Calculate the period.
~ 2*pi*sqrt(0.2/40) = 0.444
* 0.44 s
= T = 2π√(0.20/40) = 0.44 s.
a 1 | Calculate the ball’s greatest speed.
~ 0.03*sqrt(40/0.2) = 0.424
* 0.42 m/s
= v = A√(k/m) = 0.030 × √200 = 0.42 m/s.
a 1 | Calculate the greatest force from the spring.
~ 40*0.08 = 3.2
* 3.2 N
= At the lowest point the stretch is 0.080 m: F = (40)(0.080) = 3.2 N.

f 7.2, 7.3 | Two pendulums (Qualitative/Quantitative Translation)
Pendulum 1 has length L. Pendulum 2 has length 4L and a ball twice as heavy. Both start from the same small angle at the same time.
a 1 | Compare their periods.
~ sqrt(4) = 2
* Pendulum 2’s period is twice as long
= T depends on √L and not on mass, so pendulum 2’s period is twice as long.
a 1 | Pendulum 1 has a period of 1.5 s. Determine the first time when both are back at their starting points.
~ 2*1.5 = 3
* 3.0 s
= Pendulum 2 has a period of 3.0 s. By then pendulum 1 has made two full swings. So it’s at 3.0 s.
a 1 | Compare the greatest speeds of the two balls.
~ sqrt(4) = 2
* Pendulum 2 is twice as fast
= The height lost is proportional to the length, so it’s 4 times as large. v = √(2gh) is 2 times as large.
a 1 | A student claims that a wider swing takes much longer. Evaluate this for small angles.
* Wrong: the period hardly depends on the angle
= For small angles the period doesn’t depend on the size of the swing. The ball goes farther, but it’s also faster.

f 7.1, 7.4 | A slowly dying swing (Experimental Design and Analysis)
Students want to know how air resistance changes the amplitude of a block that oscillates on a vertical spring.
a 1 | Describe how to measure the amplitude over time.
* Use a motion sensor or a video beside a ruler
= Put a motion sensor under the block, or film it beside a ruler, and read the highest and lowest points in each cycle.
a 1 | Describe how to change the air resistance without changing the period much.
* Attach light cards of different area to the block
= Attach light cards of different areas to the block. Their mass must be small or kept the same.
a 1 | The amplitude falls from 0.080 m to 0.040 m. Determine the fraction of the energy that’s left.
~ 0.5*0.5 = 0.25
* ¼
= The energy depends on A², so ¼ is left.
a 1 | Describe the energy change in the system of block, spring and air.
* Mechanical energy becomes thermal energy; the total is constant
= Mechanical energy becomes thermal energy of the air and block. The total stays the same.
`;
