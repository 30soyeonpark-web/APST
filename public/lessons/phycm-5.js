export default String.raw`
# 5.1 | Describe rotation with angles
Rotation works just like motion in a line, with angles in place of distances. Use **radians**: 1 turn = 2π rad = 360°.
@table Linear | Rotational | Unit
x (position) | θ (angle) | rad
v (velocity) | ω (angular velocity) | rad/s
a (acceleration) | α (angular acceleration) | rad/s²
= ω = Δθ ÷ Δt and α = Δω ÷ Δt
**With constant α**, the equations look familiar:
= ω = ω₀ + αt
= θ = θ₀ + ω₀t + ½αt²
= ω² = ω₀² + 2α(θ − θ₀)
@fig 390 180 One rigid object, one angle for every point
o 110 90 74 w
l 110 90 184 90 K 2
l 110 90 162 38 K 2
p R 3 M150 90A40 40 0 0 0 138 62
o 110 90 4 K
t 166 72 θ
r 230 30 150 34 g ω: how fast it turns
r 230 76 150 34 y α: how ω changes
t 305 142 positive: often
t 305 160 counterclockwise
? A fan starts from rest and reaches 30 rad/s in 6.0 s. Find α and how far it turned.
α = 30 ÷ 6.0 = 5.0 rad/s²
θ = ½(5.0)(6.0²)
90 rad, about 14 turns

**On graphs:** the slope of θ–t is ω, the slope of ω–t is α, and the area under ω–t is Δθ.

## With calculus
= ω = dθ/dt and α = dω/dt
= Δθ = ∫ω dt and Δω = ∫α dt
? A wheel turns so that θ = 2t³ − 3t (rad). Find ω and α at t = 2 s.
ω = 6t² − 3 = 21 rad/s
α = 12t
24 rad/s²

! In a **rigid** object, every point has the same ω and α. Points farther out move faster in m/s, not in rad/s.
: Angular velocity | How fast an angle changes, in rad/s.
: Angular acceleration | How fast angular velocity changes, in rad/s².
: Radian | The angle for which the arc length equals the radius.

# 5.2 | Connect angular motion with linear motion
A point at distance r from the axis moves along an arc.
= s = rθ | arc length
= v = rω | speed along the circle
= a_{t} = rα | tangential acceleration
@fig 400 200 Farther out means faster
o 120 100 84 w
l 120 100 204 100 K 2
o 120 100 4 K
o 162 100 6 g
o 204 100 6 o
a 162 92 162 62 G
a 204 92 204 22 O
t 140 120 r
tl 214 34 outside: large v
tl 214 70 inside: small v
tl 236 110 same ω for both

**These equations need radians.** Degrees and turns won’t work.
A turning point can have two accelerations at once:
@table Acceleration | Direction | When
Tangential, rα | Along the circle | Only if ω is changing
Centripetal, v²/r = rω² | Toward the center | Always, if it’s turning
? A wheel of radius 0.30 m turns at 20 rad/s. How fast does a point on its edge move?
0.30 × 20
6.0 m/s
? Two children sit 1.0 m and 3.0 m from the center of a merry-go-round. How do their speeds and angular velocities compare?
Same ω. The outer child’s v is 3 times larger.

**Belts and gears:** where they touch, they have the same **linear** speed, so the smaller one turns with a larger ω.

## Where they come from
Take the derivative of s = rθ, with r constant: ds/dt = r dθ/dt gives v = rω. Once more gives a_{t} = rα.
= a = r√(α² + ω⁴) | total acceleration of a point
? A disk with r = 0.50 m has ω = 2t. Find a point’s total acceleration at the edge at t = 1 s.
a_{t} = 0.50 × 2 = 1.0 m/s². a_{c} = 0.50 × 2² = 2.0 m/s²
√(1.0² + 2.0²)
2.2 m/s²

! If ω is constant, tangential acceleration is zero, but centripetal acceleration isn’t.
: Tangential speed | Speed along the edge of a circle, rω.
: Arc length | Distance along a circle, rθ.

# 5.3 | Calculate torque
**Torque** is the turning effect of a force.
= τ = rF sin θ = r_{⊥}F | in N·m
r is the distance from the axis to where the force acts. θ is the angle between r and F. **r_{⊥}** is the **lever arm**: the shortest distance from the axis to the line of the force.
@fig 400 190 The same force on a door, seen from above
l 40 60 280 60 O 8
o 40 60 7 K
a 270 130 270 68 R
a 160 130 160 68 R
a 390 60 290 60 B
t 40 36 hinge
t 270 148 far: most torque
t 140 148 middle: half
t 330 40 along the door: 0
@table More torque from | Because
A larger force | τ ∝ F
Pushing farther from the axis | τ ∝ r
Pushing at 90° | sin 90° = 1

**Direction:** counterclockwise is usually positive, and clockwise negative.
**A force diagram** (extended free-body diagram) shows the object’s real shape and where each force acts. Gravity acts at the center of mass.
? You push with 20 N at the edge of a 0.80 m door, at 90°. Find the torque.
0.80 × 20 = 16 N·m
? You push at 30° to the door instead. Find the torque.
0.80 × 20 × sin 30°
8.0 N·m

## The cross product
Torque is a vector:
= τ = r × F | size rF sin θ
**Right-hand rule:** point your fingers along r and curl them toward F. Your thumb shows the torque. Out of the page means counterclockwise.
= î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ | reverse the order and the sign flips
? r = 2î m and F = 3î + 4ĵ N. Find the torque.
2î × 3î = 0. 2î × 4ĵ = 8k̂
8 N·m, out of the page
: Cross product | A way to multiply two vectors that gives a vector at a right angle to both.

! A force that points straight at the axis, or away from it, has **no torque**, however large it is.
: Torque | The turning effect of a force.
: Lever arm | The perpendicular distance from the axis to the line of the force.
: Axis of rotation | The line that an object turns around.

# 5.4 | Compare and calculate rotational inertia
**Rotational inertia (I)** is how hard it is to change an object’s rotation. It depends on mass **and how far the mass is from the axis**.
= I = Σmr² | for point masses, in kg·m²
@fig 400 180 Same mass, different rotational inertia
o 70 70 50 w
o 70 70 44 w
o 200 70 50 b
o 330 70 50 o
t 70 138 hoop: MR²
t 200 138 disk: ½MR²
t 330 138 sphere: ⅖MR²
t 200 168 mass far from the axis → hardest to turn
@table Shape | I about its center
Hoop | MR²
Solid disk or cylinder | ½MR²
Solid sphere | ⅖MR²
Thin rod, center | (1/12)ML²
Thin rod, end | ⅓ML²

You don’t need to memorize the shapes. The exam gives them when needed. Do know **why** they differ.
**Parallel axis theorem:** for an axis a distance d from the center of mass,
= I′ = I_{cm} + Md²
So I is smallest about the center of mass.
? Two 3.0 kg balls are at the ends of a light 2.0 m rod. Find I about the center.
2 × 3.0 × 1.0²
6.0 kg·m²
? Find I for the same balls about one end.
0 + 3.0 × 2.0²
12 kg·m²

## With calculus
= I = ∫r² dm
@flow Find I by integration
Pick a thin piece | all of it at the same distance r
Write dm | λ dx for a rod, σ(2πr) dr for a disk
Write r² dm and integrate | from the nearest to the farthest piece
Replace the density | with M and L or R
? Find I of a uniform rod about one end.
dm = (M/L) dx, so I = ∫x²(M/L) dx from 0 to L
(M/L)(L³/3)
⅓ML²
? Find I of a uniform disk about its center.
dm = (M/πR²)(2πr) dr, so I = (2M/R²)∫r³ dr
(2M/R²)(R⁴/4)
½MR²

**Joined objects:** add their rotational inertias about the **same axis**. For a hole, subtract.

! Distance is **squared**. Moving mass twice as far from the axis makes it four times as hard to turn.
: Rotational inertia | Resistance to changes in rotation, which depends on mass and its distance from the axis.
: Parallel axis theorem | Finds I about any axis parallel to one through the center of mass.

# 5.5 | Solve balance problems
An object in **rotational equilibrium** has zero net torque, so its angular velocity doesn’t change.
= Στ = 0 | and for complete balance, ΣF = 0 as well
@fig 400 180 A balanced seesaw
r 50 80 300 12 y
f s M200 92L224 140H176Z
o 100 58 20 b 30 kg
o 290 62 16 o
a 100 94 100 140 R
a 290 94 290 126 R
b 104 30 196 30 K
b 204 30 288 30 K
t 150 20 1.2 m
t 246 20 d
tl 312 62 40 kg
? Find d in the figure.
30 × 10 × 1.2 = 40 × 10 × d
0.90 m
@flow Balance problems
Draw the object and all the forces | where they act
Choose an axis | put it where an unknown force acts, so its torque is 0
Set Στ = 0 |
Set ΣF = 0 | if you need another equation
? A 4.0 m, 20 kg uniform plank rests on supports at both ends. A 60 kg person stands 1.0 m from the left end. Find the right support’s force. (g = 10 m/s²)
Axis at the left end: N_{R}(4.0) = 600(1.0) + 200(2.0)
1,000 ÷ 4.0
250 N. The left support holds the rest: 800 − 250 = 550 N

## The ladder problem
? A uniform ladder leans on a smooth wall at 60° to the floor. What’s the smallest μₛ that keeps it from slipping?
Forces: N = mg up, wall force F_{w} = friction
Torques about the bottom: F_{w}L sin 60° = mg(L/2) cos 60°, so F_{w} = mg ÷ (2 tan 60°)
μₛ = F_{w}/N = 1 ÷ (2 tan 60°)
0.29

! A balanced object can still be **turning** at a constant rate. Zero net torque means that ω doesn’t change, not that it’s 0.
: Rotational equilibrium | When the net torque on an object is zero.

# 5.6 | Apply Newton’s second law for rotation
Net torque causes angular acceleration.
= α = Στ ÷ I | the rotational form of a = ΣF ÷ m
@table Linear | Rotational
F | τ
m | I
a | α
F = ma | τ = Iα
@fig 400 200 A falling block turns a pulley
o 160 70 44 y pulley
l 204 70 204 140 K 2
r 184 140 40 34 b m
a 238 140 238 174 R
a 210 76 210 104 G
tl 244 162 mg
tl 218 96 T
t 90 70 M, R
? In the figure, the pulley is a solid disk with M = 4.0 kg, and the block has m = 3.0 kg. Find the block’s acceleration. (g = 10 m/s²)
Block: mg − T = ma. Pulley: TR = ½MR²(a ÷ R), so T = ½Ma
mg = (m + ½M)a, so a = 30 ÷ 5.0
6.0 m/s²
? Find the tension.
T = ½(4.0)(6.0)
12 N, less than the block’s weight of 30 N, so the block speeds up

**Same torque, bigger I, smaller α.** A figure skater’s arms, a heavy flywheel and a long pole all raise I.

## A falling rod
? A uniform rod of length L is hinged at one end and released from level. Find α and the acceleration of its free end.
τ = Mg(L/2), and I = ⅓ML²
α = 3g ÷ (2L)
The end has a = Lα = 1.5g, more than free fall

As it falls, the lever arm shrinks, so α gets smaller. The equations for constant α **don’t work**. Use energy to find the speed.

! If a pulley **has mass**, the rope’s tension differs on its two sides. The difference is what makes it turn.
: Newton’s second law for rotation | Angular acceleration equals net torque divided by rotational inertia.
`;
