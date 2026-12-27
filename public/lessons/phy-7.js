export default String.raw`
# 7.1 | Decide when motion is simple harmonic
**Simple harmonic motion (SHM)** is back-and-forth motion in which the restoring force is **proportional to the displacement** and points back to equilibrium.
= F = −kx | so ma = −kx
@fig 400 210 A block on a spring at three places
l 24 14 24 190 S 5
p K 2 M26 40H36L42 30L50 50L58 30L66 50L74 30L80 40H88
r 88 26 34 28 b
a 126 40 170 40 R
p K 2 M26 100H40L52 88L68 112L84 88L100 112L116 88L128 100H140
r 140 86 34 28 b
p K 2 M26 160H44L60 148L82 172L104 148L126 172L148 148L166 160H190
r 190 146 34 28 b
a 188 134 146 134 R
d 157 14 157 196 K
tl 250 36 x = −A: force right
tl 250 52 v = 0, largest a
tl 250 96 x = 0: force is 0
tl 250 112 fastest
tl 250 156 x = +A: force left
tl 250 172 v = 0, largest a
@table Place | Force and a | Speed
Equilibrium (x = 0) | 0 | Largest
Ends (x = ±A) | Largest | 0

**Amplitude (A)** is the largest distance from equilibrium.
**A pendulum** is close to SHM when it swings through a **small angle** (less than about 15°), because then the restoring force is nearly proportional to displacement.
? Is a bouncing ball in SHM?
Between bounces, the force is always mg, whatever the position.
No. The force isn’t proportional to displacement.
! At equilibrium, the block has no force on it, but it **doesn’t stop**. It’s moving at its fastest.
: Simple harmonic motion | Motion caused by a restoring force proportional to displacement.
: Restoring force | A force that points back to equilibrium.
: Amplitude | The largest displacement from equilibrium.

# 7.2 | Calculate the period of springs and pendulums
**Period (T)** is the time for one full cycle. **Frequency (f)** is cycles per second.
= T = 1 ÷ f
= Tₛ = 2π√(m ÷ k) | mass on a spring
= T_{p} = 2π√(ℓ ÷ g) | simple pendulum, small angles
@table | Spring | Pendulum
More mass | Longer period | No effect
Stiffer spring | Shorter period | 
Longer string | | Longer period
Stronger gravity | No effect | Shorter period
**Larger amplitude** | **No effect** | **No effect (small angles)**
@graph Pendulum length (m) | Period (s)
~T: 0,0 0.1,0.63 0.25,1 0.5,1.42 1,2.01 1.5,2.46 2,2.84 3,3.48 4,4.01
? A 0.50 kg block is on a spring with k = 200 N/m. Find its period.
2π√(0.50 ÷ 200) = 2π(0.050)
0.31 s
? How long must a pendulum be for its period to be 2.0 s? (g = 10 m/s²)
ℓ = g(T ÷ 2π)² = 10(0.318)²
1.0 m

**Finding g in a lab:** measure T for several lengths and graph T² against ℓ. The slope is 4π² ÷ g.
? A pendulum is made 4 times as long. How does the period change?
√4 = 2, so it doubles
! Pulling a spring back farther doesn’t change the period. It has farther to go, but moves faster.
: Period | The time for one full cycle.
: Frequency | Cycles per second, in hertz (Hz).
: Simple pendulum | A small mass on a light string, swinging.

# 7.3 | Read graphs and equations of SHM
Position in SHM follows a sine or cosine curve.
= x = A cos(2πft) | if it starts at x = +A
= x = A sin(2πft) | if it starts at x = 0 and moves in the + direction
@graph Time (s) | Position (cm)
~x: 0,5 0.25,3.54 0.5,0 0.75,-3.54 1,-5 1.25,-3.54 1.5,0 1.75,3.54 2,5 2.25,3.54 2.5,0 2.75,-3.54 3,-5 3.25,-3.54 3.5,0 3.75,3.54 4,5

From this graph: amplitude **5 cm**, period **2 s**, frequency **0.5 Hz**.
@graph Time | Compared at the same times
~Position: 0,1 0.5,0.71 1,0 1.5,-0.71 2,-1 2.5,-0.71 3,0 3.5,0.71 4,1
~Velocity: 0,0 0.5,-0.71 1,-1 1.5,-0.71 2,0 2.5,0.71 3,1 3.5,0.71 4,0
~Acceleration: 0,-1 0.5,-0.71 1,0 1.5,0.71 2,1 2.5,0.71 3,0 3.5,-0.71 4,-1
@table When x is… | v is… | a is…
+A | 0 | Most negative
0 | Fastest | 0
−A | 0 | Most positive

**Velocity** is the slope of the position graph. **Acceleration** is the slope of the velocity graph, and it’s always opposite to x.
**In one period**, an object travels a distance of **4A**, but its displacement is 0.
? In the first graph, how far does the object travel in 6 s?
6 ÷ 2 = 3 cycles. Each is 4 × 5 = 20 cm
60 cm
! Put your calculator in **radian** mode for cos(2πft).
: Phase | Where an object is in its cycle.

# 7.4 | Track energy in simple harmonic motion
With no friction, **total energy stays constant** and trades between kinetic and potential.
= E = K + U = ½kA² | all potential at the ends
= ½kA² = ½mv_{max}² | all kinetic at the middle
@graph Position | Energy
~Potential: -5,25 -4,16 -3,9 -2,4 -1,1 0,0 1,1 2,4 3,9 4,16 5,25
~Kinetic: -5,0 -4,9 -3,16 -2,21 -1,24 0,25 1,24 2,21 3,16 4,9 5,0
Total: -5,25 5,25
? A 0.20 kg block on a spring with k = 80 N/m is pulled back 0.10 m and released. Find its total energy and top speed.
E = ½(80)(0.10²) = 0.40 J
0.40 = ½(0.20)v²
2.0 m/s
@table Change | Total energy | Top speed
Amplitude doubles | 4 times | 2 times
k becomes 4 times as large | 4 times | 2 times
Mass becomes 4 times as large | Same | Half
? Where is kinetic energy equal to potential energy?
½kx² = ½(½kA²)
x = A ÷ √2, about 0.71A, not halfway

**With friction**, the amplitude shrinks over time as energy turns into heat.
**For a vertical spring**, the block still moves in SHM, around the lower point where it would hang at rest.
! At x = A/2, potential energy is only **¼** of the total, so kinetic is ¾.
: Total energy of SHM | ½kA², which depends on the amplitude squared.
`;
