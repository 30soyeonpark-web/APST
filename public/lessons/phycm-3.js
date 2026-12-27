export default String.raw`
# 3.1 | Calculate translational kinetic energy
**Kinetic energy** is the energy of motion. It’s a scalar, measured in **joules (J)**, and it’s never negative.
= K = ½mv² | speed is squared, so it matters more than mass
@graph Speed (m/s) | Kinetic energy of a 1 kg ball (J)
~K: 0,0 2,2 4,8 6,18 8,32 10,50
@table Change | Effect on K
Mass doubles | 2 times
Speed doubles | 4 times
Speed triples | 9 times
? A 1,200 kg car goes from 10 m/s to 20 m/s. How much kinetic energy does it gain?
½(1,200)(20²) − ½(1,200)(10²) = 240,000 − 60,000
180,000 J

**Kinetic energy depends on the reference frame.** A bag beside you on a train has no kinetic energy in your frame, but plenty as seen from the ground.
**Translational** kinetic energy is from the center of mass moving from place to place. A spinning object also has rotational kinetic energy, which comes in Unit 6.
? A ball has 36 J at 6.0 m/s. What is its mass?
36 = ½m(36)
2.0 kg

## In terms of momentum and components
= K = p² ÷ (2m) | useful when momentum is known
= K = ½m(vₓ² + v_{y}²) | add the components’ squares
? Two objects have the same momentum, but B has 3 times the mass of A. Compare their kinetic energies.
K = p²/(2m)
A has 3 times as much

! Going from 0 to 10 m/s takes much less energy than going from 10 to 20 m/s, even though both change the speed by 10 m/s.
: Kinetic energy | The energy an object has because it’s moving.
: Joule | The unit of energy and work, equal to 1 N·m.

# 3.2 | Calculate the work done by a force
**Work** is energy moved into or out of a system by a force acting through a distance.
= W = Fd cos θ | θ is the angle between the force and the displacement
@fig 400 170 Only the part of the force along the motion does work
r 60 90 80 50 b box
l 20 142 380 142 K 2
a 142 104 236 50 R
a 142 112 236 112 G
a 60 160 300 160 K
t 180 58 F
t 200 104 θ
tl 242 116 F cos θ
tl 306 164 d
@table Angle | Work | Example
0° | Positive: adds energy | Pushing a cart forward
90° | Zero | Normal force, gravity on level ground
180° | Negative: takes energy away | Kinetic friction

**Work–energy theorem**
= W_{net} = ΔK | total work on an object equals its change in kinetic energy
**The area under a force–position graph is work.**
@graph Position (m) | Force (N)
Force: 0,0 4,20 8,20
? Find the work done from 0 to 8 m in the graph.
Triangle: ½(4)(20) = 40. Rectangle: 4 × 20 = 80
120 J
? A 2.0 kg box starts at rest, and 120 J of net work is done on it. How fast is it?
120 = ½(2.0)v²
11 m/s

**Conservative forces** (gravity, springs) do the same work whatever the path, and zero around a closed loop. **Nonconservative** forces (friction, air resistance) depend on the path.

## With calculus
If the force changes or the path bends, add up tiny pieces of work.
= W = ∫F·dr | from the start to the end
= A·B = AB cos θ = AₓBₓ + A_{y}B_{y} | the **dot product**, a scalar
? F = 3x² (in newtons and meters). Find the work from x = 0 to x = 2 m.
∫3x² dx = x³
8 J
? F = 3î + 4ĵ N acts while an object moves 5î m. Find the work.
3 × 5 + 4 × 0
15 J

**Where the theorem comes from:** ∫F dx = ∫m(dv/dt) dx = ∫mv dv = ½mv² − ½mv₀².
: Dot product | A way to multiply two vectors that gives a scalar, AB cos θ.

! Carrying a heavy bag across a flat room does **no work on the bag** in physics. Your force is up and the motion is sideways.
: Work | Energy transferred by a force acting over a displacement.
: Work–energy theorem | Net work equals the change in kinetic energy.
: Conservative force | A force whose work doesn’t depend on the path.

# 3.3 | Find gravitational and spring potential energy
**Potential energy** is stored in a **system** because of the positions of its parts. One object alone can’t have it.
= ΔU_{g} = mgΔy | near a planet’s surface
= Uₛ = ½k(Δx)² | for an ideal spring
= U_{g} = −G m₁m₂ ÷ r | anywhere, with U = 0 very far away
@fig 400 180 Only height matters, not the path
f g M40 150H360V60L40 150Z
a 60 134 340 54 O
a 372 150 372 62 B
t 200 52 ramp: longer, easier
t 340 166 straight up
t 200 130 same height, same ΔU

**You choose the zero.** Only **changes** in potential energy matter.
? A 3.0 kg book goes from the floor to a shelf 2.0 m high. Find the change in potential energy. (g = 10 m/s²)
3.0 × 10 × 2.0
60 J
? A spring with k = 200 N/m is squeezed 0.10 m. How much energy does it store?
½(200)(0.10²)
1.0 J. Squeeze it twice as far and it stores 4.0 J.
@graph Position (m) | Potential energy (J)
~Spring: -4,16 -3,9 -2,4 -1,1 0,0 1,1 2,4 3,9 4,16

**For many objects**, add the energy of every pair.

## With calculus
= ΔU = −∫F·dr | for a conservative force
= Fₓ = −dU/dx | force is the negative **slope** of a U–x graph
Check it with a spring: U = ½kx², so F = −kx.
@graph x (m) | U (J)
~U: -3.5,-0.9 -3,9 -2.5,14.4 -2,16 -1.5,14.6 -1,11 0,0 1,-11 1.5,-14.6 2,-16 2.5,-14.4 3,-9 3.5,0.9 4,16
. -2 16 unstable
. 2 -16 stable

**Equilibrium** is where dU/dx = 0. It’s **stable** at a low point (a push brings it back) and **unstable** at a high point.
? U = x³ − 12x, as in the graph. Find the force at x = 0 and the equilibrium points.
F = −dU/dx = −3x² + 12, so F(0) = +12 N
F = 0 at x = ±2 m. The one at +2 m is stable
: Stable equilibrium | A minimum of potential energy.
: Unstable equilibrium | A maximum of potential energy.

! Why is −GMm/r negative? You must **add** energy to pull objects apart until they’re far away, where U = 0.
: Potential energy | Energy stored in the arrangement of a system.
: Elastic potential energy | Energy stored in a stretched or squeezed spring.

# 3.4 | Use conservation of energy
**Energy is never created or destroyed.** It only moves or changes form.
= K₁ + U₁ + W_{external} = K₂ + U₂ + E_{lost to friction}
If only conservative forces do work, **mechanical energy** (K + U) stays the same.
@fig 400 190 A roller coaster trades potential for kinetic energy
p K 3 M20 40C70 40 80 170 150 170S210 80 260 80S320 170 384 170
o 30 32 8 R
o 150 160 8 R
o 260 70 8 R
tl 44 28 A: all U
t 150 144 B: all K
t 262 54 C: some of each
@bars Energy at each point (J, for a 1 kg car starting at 20 m)
A: potential | 100 | 200
B: kinetic | 100 | 200
C: potential | 70 | 140
C: kinetic | 30 | 60

**Friction** turns mechanical energy into **thermal energy**: E = f d.
@flow Solve an energy problem
Choose the system and the zero for height |
Pick a start and an end |
Write the energy at each | K, gravity, spring
Add work from outside, subtract friction |
Solve |
? A 0.50 kg ball is dropped from 5.0 m. How fast is it when it lands? (g = 10 m/s²)
mgh = ½mv², so v = √(2gh) = √100
10 m/s, whatever the mass
? A 2.0 kg box slides from rest down a ramp 3.0 m high. Friction removes 24 J. How fast is it at the bottom?
60 − 24 = ½(2.0)v²
6.0 m/s

## Reading energy from a U–x graph
Draw a flat line for the total energy E. Then K = E − U at each point. Where the line meets the curve, K = 0: a **turning point**. The object can’t go where U > E.
? U = 2x² J for a 1.0 kg object with E = 18 J. Find its turning points and top speed.
2x² = 18, so x = ±3.0 m
At x = 0, K = 18 = ½v²
6.0 m/s
: Turning point | A place where all energy is potential and the object stops and turns back.

! Energy conservation tells you speed, not direction or time. For time, use forces and kinematics.
: Mechanical energy | Kinetic plus potential energy.
: Conservation of energy | The total energy of an isolated system never changes.
: Dissipated energy | Mechanical energy turned into thermal energy by friction.

# 3.5 | Calculate the power of a force or machine
**Power** is how fast energy is transferred. Its unit is the **watt (W)**: 1 W = 1 J/s.
= P_{avg} = ΔE ÷ Δt = W ÷ Δt
= P = Fv cos θ | power at one moment
@fig 390 170 Same work, different time
l 40 140 170 140 K 2
l 230 140 360 140 K 2
r 90 40 40 36 b 20 kg
r 280 40 40 36 b 20 kg
a 110 134 110 82 G
a 300 134 300 82 G
t 40 64 5 m
t 105 160 2 s: 500 W
t 295 160 10 s: 100 W
t 105 24 1,000 J
t 295 24 1,000 J
? A 60 kg student climbs stairs 4.0 m high in 5.0 s. Find their average power. (g = 10 m/s²)
W = 60 × 10 × 4.0 = 2,400 J
480 W
? A car moves at a steady 30 m/s against 600 N of drag. What power does the engine need?
600 × 30
18,000 W (18 kW)
@table To double the power… | You could…
Same work | Do it in half the time
Same speed | Use twice the force
Same force | Go twice as fast

Power on a graph of energy against time is the **slope**.

## With calculus
= P = dE/dt = dW/dt
= P = F·v | the dot product of force and velocity
? The work done by a motor is W = 5t² + 2t (J). Find its power at t = 3 s.
P = 10t + 2
32 W
? A motor gives a cart constant power P from rest. How does its speed grow?
Pt = ½mv²
v = √(2Pt ÷ m), so speed grows as √t

! Power isn’t energy. A small motor can do as much **work** as a large one if it runs longer.
: Power | The rate at which energy is transferred.
: Watt | One joule per second.
`;
