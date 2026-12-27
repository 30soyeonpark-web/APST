export default String.raw`
# 6.1 | Calculate rotational kinetic energy
A spinning object has kinetic energy even if its center stays still.
= K_{rot} = ½Iω²
= K_{total} = ½Mv_{cm}² + ½Iω² | an object that moves and spins has both
@fig 400 160 Three ways to have kinetic energy
o 60 60 34 b
a 98 60 140 60 R
o 200 60 34 y
p R 3 M180 46A24 24 0 1 1 182 76
o 320 60 34 g
a 358 60 394 60 R
p R 3 M300 46A24 24 0 1 1 302 76
t 66 126 moving only\½Mv²
t 200 126 spinning only\½Iω²
t 326 126 both
? A solid disk with M = 4.0 kg and R = 0.50 m spins at 10 rad/s. Find its kinetic energy. (I = ½MR²)
I = ½(4.0)(0.25) = 0.50 kg·m²
½(0.50)(10²)
25 J
@table Change | Effect on K_{rot}
ω doubles | 4 times
I doubles | 2 times

**Energy is a scalar**, so you simply add translational and rotational parts. There’s no direction.
? A 2.0 kg ball has v = 3.0 m/s and spins with 4.0 J of rotational energy. What’s the total?
½(2.0)(9.0) + 4.0
13 J

**A flywheel** is a heavy spinning wheel that stores energy this way. Its mass is near the rim to make I large.

## A swinging rod
? A uniform 0.30 m rod is hinged at one end and released from level. How fast does it turn at the bottom? (g = 10 m/s²)
Its center drops L/2: Mg(L/2) = ½(⅓ML²)ω²
ω = √(3g ÷ L) = √100
10 rad/s
* Energy is the best tool when α isn’t constant.

! An object can have rotational kinetic energy but zero momentum, such as a fan that stays in place.
: Rotational kinetic energy | The energy of spinning, ½Iω².

# 6.2 | Calculate the work done by a torque
A torque that acts through an angle does work.
= W = τΔθ | θ in radians
**The area under a torque–angle graph is work.**
@graph Angle (rad) | Torque (N·m)
Torque: 0,6 4,6 8,0
? Find the work in the graph.
Rectangle: 4 × 6 = 24. Triangle: ½ × 4 × 6 = 12
36 J
? A wheel with I = 2.0 kg·m² starts at rest and gets 36 J of work. How fast does it spin?
36 = ½(2.0)ω²
6.0 rad/s
@table Linear | Rotational
W = Fd | W = τΔθ
W_{net} = ΔK | W_{net} = ΔK_{rot}
P = Fv | P = τω

**Friction in an axle** makes a torque against the motion. It does negative work and slows the wheel.
? A grinding wheel at 100 J is stopped by a friction torque of 2.0 N·m. Through how many radians does it turn?
2.0 × Δθ = 100
50 rad, about 8 turns

## With calculus
= W = ∫τ dθ
= P = dW/dt = τω
? A torque τ = 4θ (N·m) turns a wheel from 0 to 3 rad. Find the work.
∫4θ dθ = 2θ²
18 J

**Where it comes from:** ∫τ dθ = ∫I(dω/dt) dθ = ∫Iω dω = ½Iω² − ½Iω₀².

! Don’t mix up torque and energy. Both have units of N·m, but only energy is called **joules**.
: Work by a torque | Energy transferred when a torque acts through an angle.

# 6.3 | Calculate angular momentum and angular impulse
**Angular momentum (L)** is the rotational form of momentum.
= L = Iω | for a rotating object
= L = rmv sin θ | for a small object moving past a point
@fig 400 180 A ball moving in a straight line has angular momentum about a point
o 100 140 5 K
o 100 40 10 o
a 114 40 210 40 R
l 100 134 100 52 B 2
d 210 40 380 40 K
o 300 40 10 o
l 104 138 294 46 B 2
t 84 92 r
t 166 26 v
t 250 100 same shortest distance,
t 250 118 so L is the same
t 70 160 point

**Angular impulse** is torque times time, and it changes angular momentum:
= τΔt = ΔL | like FΔt = Δp
**The area under a torque–time graph** is the change in angular momentum. The slope of an L–t graph is the net torque.
? A 3.0 N·m torque acts for 4.0 s on a wheel at rest with I = 0.60 kg·m². Find L and ω.
L = 3.0 × 4.0 = 12 kg·m²/s
ω = 12 ÷ 0.60
20 rad/s
? A 0.50 kg ball moves at 8.0 m/s. Its path passes 0.30 m from a hinge at the closest. Find its angular momentum about the hinge.
0.30 × 0.50 × 8.0
1.2 kg·m²/s
@table Linear | Rotational
p = mv | L = Iω
J = FΔt | τΔt
F = Δp ÷ Δt | τ = ΔL ÷ Δt

## With calculus
= L = r × p | angular momentum of a particle, a vector
= Στ = dL/dt | the general form of Newton’s second law for rotation
= ∫τ dt = ΔL
? A wheel’s angular momentum is L = 3t² + 2. Find the net torque at t = 4 s.
dL/dt = 6t
24 N·m
? A 2.0 kg object is at r = 3.0î m and moves at 5.0ĵ m/s. Find its angular momentum about the origin.
3.0î × 10ĵ
30k̂ kg·m²/s, out of the page

! Angular momentum depends on the **point you choose**. Always say “about the hinge” or “about the center.”
: Angular momentum | Rotational inertia times angular velocity.
: Angular impulse | Torque times time, equal to the change in angular momentum.

# 6.4 | Apply conservation of angular momentum
If there’s **no net external torque**, a system’s total angular momentum stays the same.
= I₁ω₁ = I₂ω₂
@fig 400 190 Pull your arms in and spin faster
o 90 46 13 p
l 90 60 90 130 V 12
l 30 78 150 78 V 7
p R 3 M56 150A34 9 0 0 0 124 150
o 300 46 13 p
l 300 60 300 130 V 12
l 284 78 316 78 V 7
p R 4 M262 146A38 11 0 1 0 338 146
t 90 182 large I, small ω
t 300 182 small I, large ω
? A skater spins at 2.0 rad/s with I = 4.5 kg·m². They pull in their arms, and I becomes 1.5 kg·m². Find ω and the change in kinetic energy.
4.5 × 2.0 = 1.5ω, so ω = 6.0 rad/s
K before: ½(4.5)(4.0) = 9.0 J. After: ½(1.5)(36) = 27 J
18 J more. It comes from the work the skater’s muscles do to pull in the arms.

**Rotational collisions:** when a disk drops onto a spinning disk and they turn together, L is conserved and some kinetic energy is lost.
? A disk with I = 2.0 kg·m² spins at 9.0 rad/s. An identical disk at rest is dropped on it, and they stick. Find ω.
2.0 × 9.0 = 4.0ω
4.5 rad/s

**What’s conserved?**
@table Quantity | Conserved when…
Momentum | No net external force
Angular momentum | No net external torque
Mechanical energy | No friction or other nonconservative work

## When L starts at zero
? A 50 kg person stands at the edge of a disk (I = 200 kg·m², R = 2.0 m) that can turn freely. Both are at rest. The person walks along the edge at 1.5 m/s relative to the ground. What does the disk do?
Total L stays 0: 200ω = 50 × 2.0 × 1.5 = 150
It turns the other way at 0.75 rad/s
* Before you use conservation of L, choose a point where the outside forces have no torque, such as the hinge.

! When a skater pulls in their arms, angular **momentum** is constant, but kinetic **energy increases**.
: Conservation of angular momentum | Total angular momentum stays the same when no net external torque acts.

# 6.5 | Analyze rolling objects
When an object **rolls without slipping**, its center moves one circumference for each turn.
= v_{cm} = Rω | and Δx_{cm} = RΔθ, a_{cm} = Rα
@fig 400 190 Rolling: the bottom is at rest for an instant
l 20 150 380 150 K 2
o 120 90 60 w
o 120 90 4 K
a 120 90 190 90 B
a 120 32 256 32 R
o 120 150 5 K
tl 194 94 center: v
tl 262 36 top: 2v
t 120 174 bottom: 0
t 310 136 static friction

Energy goes into **both** moving and spinning. So a rolling object reaches the bottom of a ramp slower than one that slides without friction.
? Which reaches the bottom of a ramp first: a solid sphere, a disk or a hoop?
The smaller I is compared with MR², the less energy goes into spinning.
Sphere (⅖), then disk (½), then hoop (1). Mass and radius don’t matter.
? A hoop (I = MR²) rolls from rest down a ramp of height 1.6 m. Find its speed at the bottom. (g = 10 m/s²)
Mgh = ½Mv² + ½(MR²)(v/R)² = Mv²
v = √(gh) = √16
4.0 m/s. A sliding block would reach √(2gh) = 5.7 m/s

**Friction in rolling** is **static**, because the bottom point isn’t sliding. It does no work, so energy is conserved. It supplies the torque that makes the object spin.
**If it slips**, v isn’t equal to Rω, friction is kinetic, and energy is lost.

## Acceleration down a ramp
Use both laws: Mg sin θ − f = Ma for moving, and fR = Iα for turning, with a = Rα.
= a = g sin θ ÷ (1 + I/(MR²))
@table Object | Acceleration
Sliding, no friction | g sin θ
Solid sphere | (5/7) g sin θ
Solid disk | (2/3) g sin θ
Hoop | (1/2) g sin θ
? A solid sphere rolls down a 30° ramp. Find a and the smallest μₛ that prevents slipping. (g = 10 m/s²)
a = (5/7)(5.0) = 3.6 m/s²
f = (2/7)Mg sin θ, and N = Mg cos θ, so μₛ = (2/7) tan 30°
0.16

! With **no friction**, a ball on a ramp would slide without spinning.
: Rolling without slipping | Rolling in which the contact point is at rest, so v = Rω.

# 6.6 | Describe the energy and momentum of satellites
A satellite moves around a much heavier object with only gravity acting.
@fig 400 200 An elliptical orbit
e 200 100 150 72 w
o 306 100 16 y
t 262 104 planet
o 50 100 8 b
o 350 100 8 b
a 50 90 50 52 G
a 350 112 350 172 R
tl 62 84 far: slow,
tl 62 100 high U
tl 240 150 near: fast, low U
@table Quantity | Circular orbit | Elliptical orbit
Total energy | Constant | Constant
Angular momentum | Constant | Constant
Speed, K | Constant | Changes: fastest when closest
U | Constant | Changes: lowest when closest

**Why is L constant?** Gravity points at the planet, so it has no torque about it.
= r₁v₁ = r₂v₂ | between the nearest and farthest points
= U = −GMm ÷ r | gravitational potential energy
In a **circular** orbit: K = GMm ÷ (2r), so K = −½U, and the total is −GMm ÷ (2r).
**Escape velocity** is the speed at which total energy is zero, so the object never comes back.
= v_{esc} = √(2GM ÷ r)
? A satellite is 3 times farther away at its farthest point than at its nearest. If its speed at the farthest is 2.0 km/s, what is its greatest speed?
r₁v₁ = r₂v₂: v = 3 × 2.0
6.0 km/s

## Where the energy comes from
Integrate gravity from far away: U = −∫F dr = −GMm ÷ r.
= E = −GMm ÷ (2r) | circular orbit
= T² = (4π² ÷ GM) r³ | Kepler’s third law. For an ellipse, use half of the long axis
**Kepler’s second law:** a line from the star to the planet sweeps equal areas in equal times. It’s conservation of angular momentum.
? How much energy moves a satellite from a circular orbit of radius r to one of radius 2r?
−GMm/(4r) − (−GMm/(2r))
GMm ÷ (4r)

! A satellite doesn’t need an engine to keep moving. Gravity keeps bending its path.
! A higher circular orbit is **slower**, but it has **more** total energy (closer to zero).
: Satellite | An object that orbits a much more massive one.
: Escape velocity | The lowest speed needed to leave a planet’s gravity for good.
`;
