export default String.raw`
# 1.1 | Tell scalars from vectors and add vectors in one dimension
A **scalar** has only size (magnitude). A **vector** has size **and direction**.
@table Scalar | Vector
Distance: 5 m | Displacement: 5 m east
Speed: 3 m/s | Velocity: 3 m/s left
Mass, time, energy | Acceleration, force, momentum

In one dimension, direction is shown by a **sign**. You choose which way is positive, for example right or up.
@fig 400 140 Walk 5 m right, then 2 m left
l 30 80 370 80 K 2
a 60 60 260 60 G
a 260 40 180 40 R
a 60 100 180 100 B
l 60 74 60 86 K
l 180 74 180 86 K
l 260 74 260 86 K
t 150 52 +5 m
t 220 32 −2 m
t 120 122 total: +3 m
tl 340 100 + →

**Adding vectors:** put them tip to tail, or simply add the signed numbers.
? A dog runs 12 m east, then 7 m west. Take east as positive. Find distance and displacement.
Distance: 12 + 7 = 19 m
Displacement: 12 − 7 = +5 m, which is 5 m east

## Unit vectors
**Unit vectors** have a length of 1 and only show direction: **î** is along x, **ĵ** along y and **k̂** along z.
= A = Aₓî + A_{y}ĵ + A_{z}k̂
To add vectors, add the matching parts.
? A = 3î + 4ĵ and B = −1î + 2ĵ. Find A + B and the size of A.
A + B = (3 − 1)î + (4 + 2)ĵ
2î + 6ĵ, and |A| = √(9 + 16) = 5
: Unit vector | A vector of length 1 that shows a direction.

! A negative vector isn’t “less than nothing.” The minus sign only tells you the **direction**.
: Scalar | A quantity with only size.
: Vector | A quantity with size and direction.
: Magnitude | The size of a quantity, without direction.

# 1.2 | Calculate displacement, velocity and acceleration
**Displacement** is the change in position. **Velocity** is how fast position changes. **Acceleration** is how fast velocity changes.
= Δx = x − x₀ | displacement, in m
= v_{avg} = Δx ÷ Δt | average velocity, in m/s
= a_{avg} = Δv ÷ Δt | average acceleration, in m/s²
@fig 400 150 Same signs: speeding up. Opposite signs: slowing down
r 20 40 60 30 g car
a 86 48 150 48 B
a 86 64 130 64 R
r 230 40 60 30 o car
a 296 48 360 48 B
a 226 64 184 64 R
tl 154 52 v
tl 134 72 a
tl 364 52 v
t 176 84 a
t 90 112 speeding up
t 290 112 slowing down

An object accelerates if its speed changes **or** its direction changes.
**Average speed** is distance ÷ time. **Average velocity** is displacement ÷ time. If you run once around a track, your average velocity is 0.
**Instantaneous** velocity is the velocity at one moment. When you make Δt very small, the average gets very close to it.
? A car goes from 10 m/s to 25 m/s in 6.0 s. Find its average acceleration.
(25 − 10) ÷ 6.0
2.5 m/s²
? A ball moving at +8 m/s hits a wall and comes back at −6 m/s. Contact lasts 0.10 s. Find its average acceleration.
Δv = −6 − 8 = −14 m/s
−14 ÷ 0.10
−140 m/s²

## With calculus
At one moment, velocity and acceleration are **derivatives**.
= v = dx/dt | the slope of position–time
= a = dv/dt = d²x/dt² | the slope of velocity–time
= d(tⁿ)/dt = ntⁿ⁻¹ | the power rule you’ll use most
? x = 2t³ − 9t² (in meters and seconds). When is the object at rest, and what’s its acceleration at t = 1 s?
v = 6t² − 18t = 6t(t − 3), so it’s at rest at t = 0 and t = 3 s
a = 12t − 18
a = −6 m/s² at 1 s

! Negative acceleration doesn’t always mean slowing down. If velocity is negative too, the object is **speeding up**.
: Displacement | Change in position, with direction.
: Velocity | The rate at which position changes.
: Acceleration | The rate at which velocity changes.

# 1.3 | Use graphs and equations to describe motion
You can show motion with words, diagrams, graphs and equations. Be able to change one into another.
@table Graph | Slope gives | Area gives
Position–time | Velocity | (not used)
Velocity–time | Acceleration | Displacement
Acceleration–time | (not used) | Change in velocity
@graph Time (s) | Position (m)
~Speeding up: 0,0 1,1 2,4 3,9 4,16
Constant velocity: 0,0 4,12
@graph Time (s) | Velocity (m/s)
Speeding up: 0,0 4,8
Constant velocity: 0,3 4,3

**If acceleration is constant**, you can use these three equations:
= v = v₀ + at | no displacement in it
= x = x₀ + v₀t + ½at² | no final velocity in it
= v² = v₀² + 2a(x − x₀) | no time in it
**Free fall:** near Earth’s surface with no air resistance, everything falls with a = g ≈ **10 m/s² down** (9.8 is also fine), whatever its mass.
? A ball is dropped from 20 m. How long does it take to land? (Use g = 10 m/s².)
20 = ½(10)t²
t² = 4
2.0 s
? A car going 20 m/s brakes at 5.0 m/s². How far does it go before it stops?
0 = 20² + 2(−5.0)Δx
400 ÷ 10
40 m

## With calculus
The three equations work **only if a is constant**. If a changes, **integrate**.
= Δv = ∫a dt | the area under acceleration–time
= Δx = ∫v dt | the area under velocity–time
@flow Move between the three
Position x | take the derivative
Velocity v | take the derivative
Acceleration a | integrate to go back, and add the starting value
? a = 6t. At t = 0, v = 2 m/s and x = 0. Find v and x at t = 2 s.
v = 2 + ∫6t dt = 2 + 3t² = 14 m/s
x = ∫(2 + 3t²) dt = 2t + t³
12 m
* Never forget the starting value, v₀ or x₀. It’s the “+ C” of the integral.

! At the top of its path, a ball has a velocity of 0, but its acceleration is **still 10 m/s² down**.
* Write what you know, pick the equation that has your unknown and nothing else unknown, then solve.
: Kinematic equations | The three equations for motion with constant acceleration.
: Free fall | Motion with gravity as the only force.
: Slope | How steep a graph is: rise ÷ run.

# 1.4 | Find velocity in different reference frames
A **reference frame** is the point of view from which motion is measured. Velocity depends on it.
@fig 400 160 A person walks forward on a moving train
r 40 50 300 56 b
o 80 126 14 s
o 300 126 14 s
o 180 70 9 y
a 194 70 240 70 R
t 252 92 2 m/s on the train
a 40 28 120 28 G
t 80 18 train: 20 m/s
= v_{person, ground} = v_{person, train} + v_{train, ground} | add as vectors
From the ground, the person moves at 20 + 2 = **22 m/s**. If the person walks toward the back, it’s 20 − 2 = 18 m/s.
@table Observer | Person’s velocity (walking forward)
Sitting on the train | +2 m/s
Standing on the ground | +22 m/s
In a car beside the train at 20 m/s | +2 m/s

**Acceleration is the same** in every **inertial** frame, which is one that isn’t accelerating.
? Car A goes east at 30 m/s. Car B goes west at 25 m/s. How fast does A move as seen from B?
30 − (−25)
55 m/s east

## In two dimensions
Add the velocities as vectors, using components.
? A boat points straight across a river at 4.0 m/s. The river flows at 3.0 m/s. Find the boat’s speed as seen from the bank, and how long it takes to cross 80 m.
Speed: √(4.0² + 3.0²) = 5.0 m/s
Only the part straight across matters: 80 ÷ 4.0
20 s. It also drifts 3.0 × 20 = 60 m downstream

! There’s no single “true” velocity. Always say what it’s measured **relative to**.
: Reference frame | The viewpoint used to measure motion.
: Relative velocity | The velocity of one object as seen from another.
: Inertial reference frame | A frame that isn’t accelerating.

# 1.5 | Split vectors into components and solve projectile motion
Any vector can be split into two **components** at right angles.
= vₓ = v cos θ and v_{y} = v sin θ | with θ measured from the horizontal
= v = √(vₓ² + v_{y}²) | and tan θ = v_{y} ÷ vₓ
@fig 400 190 A projectile: horizontal velocity stays, vertical changes
l 20 160 380 160 K 2
p K 2 M30 160Q190 -80 350 160
a 30 160 80 160 G
a 30 160 30 100 B
a 190 40 240 40 G
a 306 100 356 100 G
a 306 100 306 150 B
t 56 176 vₓ
t 48 112 vᵧ
t 214 28 top: vᵧ = 0
tl 360 104 vₓ
t 190 176 range

**A projectile** is only pulled by gravity. Treat the two directions **separately**. They share only the time.
@table | Horizontal (x) | Vertical (y)
Acceleration | 0 | 10 m/s² down
Velocity | Constant | Changes
Equation | x = vₓt | y = v_{0y}t − ½gt²
? A ball rolls off a 1.25 m high table at 3.0 m/s. How far from the table does it land?
Time to fall: 1.25 = ½(10)t², so t = 0.50 s
x = 3.0 × 0.50
1.5 m
? A ball is kicked at 20 m/s, 30° above the ground. How long is it in the air?
v_{0y} = 20 sin 30° = 10 m/s. Time up = 10 ÷ 10 = 1.0 s
Up and down take the same time.
2.0 s

## With calculus
Position is a vector, **r**. Take derivatives of each part separately.
= r = xî + yĵ
= v = dr/dt = (dx/dt)î + (dy/dt)ĵ
= a = dv/dt
? r = 3t²î + 4tĵ (SI units). Find the speed and acceleration at t = 1 s.
v = 6tî + 4ĵ, so at 1 s it’s 6î + 4ĵ and the speed is √52 = 7.2 m/s
a = dv/dt
6î m/s², which is constant

**Finding a maximum:** the top of a path is where v_{y} = dy/dt = 0.

! A bullet fired horizontally and one dropped from the same height land at the **same time**. Horizontal speed doesn’t change the fall.
: Component | The part of a vector along one axis.
: Projectile | An object moving with gravity as the only force.
: Range | How far a projectile travels horizontally.
`;
