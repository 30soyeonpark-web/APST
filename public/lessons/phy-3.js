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
! Carrying a heavy bag across a flat room does **no work on the bag** in physics. Your force is up and the motion is sideways.
: Work | Energy transferred by a force acting over a displacement.
: Work–energy theorem | Net work equals the change in kinetic energy.
: Conservative force | A force whose work doesn’t depend on the path.

# 3.3 | Find gravitational and spring potential energy
**Potential energy** is stored in a **system** because of the positions of its parts. One object alone can’t have it.
= ΔU_{g} = mgΔy | near a planet’s surface
= Uₛ = ½k(Δx)² | for an ideal spring
= U_{g} = −G m₁m₂ ÷ r | anywhere, with U = 0 very far away
@fig 400 170 Only height matters, not the path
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
! Power isn’t energy. A small motor can do as much **work** as a large one if it runs longer.
: Power | The rate at which energy is transferred.
: Watt | One joule per second.
`;
