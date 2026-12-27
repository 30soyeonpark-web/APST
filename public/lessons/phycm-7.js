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

## With calculus
Newton’s second law for a spring gives a **differential equation**:
= d²x/dt² = −(k/m)x = −ω²x
**Any system whose equation has this form is in SHM.** The number in front of x is ω².
@flow Show that motion is SHM
Move it a little from equilibrium |
Write ΣF = ma, or Στ = Iα |
Get it into the form a = −(number) x |
ω² is that number | then T = 2π/ω
? An object’s equation is d²x/dt² = −25x. Find its period.
ω = 5.0 rad/s
2π ÷ 5.0 = 1.3 s
: Angular frequency | ω = 2πf, in rad/s. For a spring, √(k/m).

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

## With calculus
= ω = √(k ÷ m) and T = 2π ÷ ω
**Two springs:** find the combined k first. Side by side, or a block between two springs: k₁ + k₂. End to end: 1/k = 1/k₁ + 1/k₂.
? A 1.0 kg block sits between two springs, each with k = 200 N/m and fixed to walls. Find the period.
Both push it back, so k = 400 N/m
2π√(1.0 ÷ 400)
0.31 s

**A vertical spring** has the same period as a level one. Gravity only moves the equilibrium point down by mg/k.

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

## With calculus
= x = A cos(ωt + φ) | φ is the phase constant, set by how it starts
= v = dx/dt = −Aω sin(ωt + φ) | v_{max} = Aω
= a = dv/dt = −Aω² cos(ωt + φ) | a_{max} = Aω²
? x = 0.10 cos(8.0t + π/3), in SI units. Find the largest speed and acceleration.
v_{max} = 0.10 × 8.0 = 0.80 m/s
a_{max} = 0.10 × 64
6.4 m/s²
? A block starts at x = 0 and moves in the +x direction. What’s φ?
x = A sin(ωt), which is the same as φ = −π/2
: Phase constant | The angle φ that sets where in its cycle the motion starts.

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

## Speed at any position
From ½kA² = ½kx² + ½mv²:
= v = ω√(A² − x²)
? At x = A/2, how does the speed compare with the top speed?
√(1 − ¼)
0.87 of v_{max}

**Check with calculus:** dE/dt = kx(dx/dt) + mv(dv/dt) = v(kx + ma) = 0, because ma = −kx. So energy is constant.

! At x = A/2, potential energy is only **¼** of the total, so kinetic is ¾.
: Total energy of SHM | ½kA², which depends on the amplitude squared.

# 7.5 | Find the period of simple and physical pendulums
A **physical pendulum** is any object that swings about a point that isn’t its center of mass.
@fig 400 200 A simple pendulum and a physical one
l 40 20 140 20 K 4
d 90 20 90 170 K
l 90 20 134 134 K 2
o 138 144 14 o
t 104 76 θ
t 128 74 ℓ
l 240 20 340 20 K 4
d 290 20 290 180 K
f b M282 22L298 17L352 155L336 161Z
o 290 24 4 K
o 317 89 5 R
a 317 96 317 146 B
tl 328 80 center\of mass
t 334 146 mg
t 268 90 d
b 278 26 278 86 K

Gravity makes a torque that pulls it back: τ = −mgd sin θ. For **small angles**, sin θ ≈ θ (in radians), so
= I d²θ/dt² = −mgd θ | the form of SHM
= T = 2π√(I ÷ (mgd)) | I about the **pivot**, d from pivot to center of mass
@table Pendulum | I about the pivot | d | Period
Simple: point on a string | mℓ² | ℓ | 2π√(ℓ/g)
Uniform rod from one end | ⅓ML² | L/2 | 2π√(2L/(3g))
Hoop on a nail at its edge | 2MR² | R | 2π√(2R/g)
? A uniform rod 0.60 m long swings from one end. Find its period. (g = 10 m/s²)
T = 2π√(2(0.60) ÷ 30) = 2π(0.20)
1.3 s
? Which has the longer period: a rod of length L from one end, or a simple pendulum of length L?
The rod’s 2L/3 is less than L.
The simple pendulum

**A torsion pendulum** twists back and forth on a wire that pulls back with τ = −κθ. Its period is
= T = 2π√(I ÷ κ) | κ is the wire’s torsion constant
**In a lab:** you can find I of an odd-shaped object by measuring T, m and d, then I = mgd(T/2π)².
! Use I about the **pivot**. If you know it about the center of mass, add Md² first.
! These equations are for **small angles** only. A large swing takes a little longer.
: Physical pendulum | A real object swinging about a pivot.
: Small-angle approximation | sin θ ≈ θ for small angles in radians.
: Torsion pendulum | An object that twists back and forth on a wire.
`;
