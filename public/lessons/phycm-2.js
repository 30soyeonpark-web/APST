export default String.raw`
# 2.1 | Choose a system and find its center of mass
A **system** is the object or group you decide to study. Everything else is the **environment**.
The **center of mass** is the point where the system’s mass balances. For one uniform object, it’s the middle.
= x_{cm} = (m₁x₁ + m₂x₂ + …) ÷ (m₁ + m₂ + …) | a weighted average of positions
@fig 400 140 The center of mass is closer to the heavier object
l 60 60 340 60 K 5
o 60 60 14 b
o 340 60 30 o
f R M270 66L280 92H260Z
t 60 100 1 kg
t 340 110 3 kg
t 265 112 center of mass

You can treat a system as one particle at its center of mass, if you don’t care about its parts.
? A 1 kg ball is at x = 0 and a 3 kg ball is at x = 4 m. Where is the center of mass?
(1×0 + 3×4) ÷ 4
3 m, closer to the 3 kg ball

**Internal forces** (between parts of the system) can’t move the center of mass. Only **external** forces can. If you push the inside of a car while sitting in it, the car doesn’t speed up.

## With calculus
For an object that isn’t made of a few points, cut it into tiny pieces **dm** and integrate.
= x_{cm} = ∫x dm ÷ ∫dm
= dm = λ dx | λ is linear density, mass per length
? A rod of length L has λ = bx, so it’s heavier at one end. Where is its center of mass?
Top: ∫x(bx) dx = bL³/3. Bottom: ∫bx dx = bL²/2
x_{cm} = (bL³/3) ÷ (bL²/2)
⅔L, closer to the heavy end

**For the system:** v_{cm} = Σmv ÷ M, and ΣF_{external} = Ma_{cm}.
: Linear density | Mass for each meter of length, λ = dm/dx.

! The center of mass doesn’t have to be inside the object. For a ring, it’s in the empty middle.
: System | The object or objects you choose to study.
: Center of mass | The average position of a system’s mass.
: Internal force | A force between two parts of the same system.

# 2.2 | Draw a correct free-body diagram
A **force** is a push or pull between two objects. It’s a vector, measured in **newtons (N)**.
@table Force | Direction
Gravity (weight), mg | Down, toward Earth’s center
Normal, N | Away from a surface, at a right angle to it
Tension, T | Along a rope, away from the object
Friction, f | Along the surface, against sliding
Spring, Fₛ | Back toward the relaxed position
@fig 400 210 A box on a ramp
f s M20 180H200V80Z
f b M108 131L149 108L169 143L128 166Z
o 310 100 5 K
a 310 100 310 180 B
a 310 100 276 40 G
a 310 100 362 71 O
tl 316 182 mg
t 262 34 N
t 372 66 f
t 110 200 ramp
t 300 204 free-body diagram

**Rules for free-body diagrams**
- Draw the object as a **dot**.
- Draw every force as an arrow that **starts on the dot** and points away.
- Label each one. Longer arrows mean larger forces.
- Draw only forces that act **on** the object, and **no components** and no “ma.”
**On a ramp**, tilt your axes so that x goes along the ramp.
= mg sin θ along the ramp, mg cos θ into the ramp | θ is the ramp’s angle
? A 5.0 kg box sits on a 30° ramp. Find the parts of its weight. (g = 10 m/s²)
Along: 50 sin 30° = 25 N
Into: 50 cos 30° = 43 N

## Resistive forces
Air and water push against motion. This force grows as speed grows, so draw it **opposite to velocity**. See topic 2.9.
* On Physics C free-response questions, draw forces first, then write ΣF = ma, then turn it into a differential equation if a force depends on v or x.

! There’s no “force of motion.” A ball moving through the air after being thrown isn’t still being pushed forward by the hand.
: Force | A push or pull that one object puts on another.
: Free-body diagram | A sketch of all the forces acting on one object.
: Normal force | The push of a surface at a right angle to itself.
: Net force | The vector sum of all forces on an object.

# 2.3 | Use Newton’s third law
When object A pushes on B, B pushes back on A with an **equal force in the opposite direction**.
= F_{A on B} = −F_{B on A}
@fig 400 150 Equal and opposite, on different objects
o 120 60 28 b A
o 180 60 28 o B
a 88 60 34 60 R
a 212 60 266 60 R
t 60 40 B on A
t 240 40 A on B
r 310 20 70 26 y book
l 300 47 390 47 K 3
a 336 60 336 110 B
a 356 110 356 60 B
t 345 130 Earth and book

**These pairs act on two different objects**, so they never cancel each other out.
@table Force | Its partner
Earth pulls the book down | The book pulls Earth up
The table pushes the book up | The book pushes the table down
You push the ground back | The ground pushes you forward

**Tension:** in an ideal rope (no mass), the tension is the same everywhere. An ideal pulley only changes its direction.
? A 60 kg skater pushes a 40 kg skater with 80 N. What force acts on the 60 kg skater, and who accelerates more?
80 N in the opposite direction
a = 80 ÷ 60 = 1.3 m/s² and 80 ÷ 40 = 2.0 m/s²
The lighter skater accelerates more, though the forces are equal

## A rope that has mass
If a rope **has mass**, its tension changes along its length. Each point holds up everything below it.
? A uniform rope of mass M and length L hangs from the ceiling. Find the tension a height y above its lower end.
The part below has a mass of (M/L)y
T = Mgy ÷ L. It’s 0 at the bottom and Mg at the top

! Gravity and the normal force on a book are **not** a third-law pair. They act on the same object and are different kinds of forces.
: Newton’s third law | Forces come in equal and opposite pairs acting on two objects.
: Tension | The pull of a rope or string.

# 2.4 | Decide when forces are balanced
**Newton’s first law:** if the net force is zero, an object keeps the same velocity. It stays at rest, or moves in a straight line at a constant speed.
= ΣF = 0 | translational equilibrium
@fig 400 180 A sign held by two ropes
l 40 20 360 20 K 5
l 60 22 200 92 K 2
l 340 22 200 92 K 2
r 160 92 80 40 y sign
a 200 134 200 172 B
tl 208 172 mg
t 114 72 T
t 286 72 T
t 100 38 θ
t 300 38 θ

Forces can balance in one direction but not in another. Check x and y **separately**.
? In the figure, the sign weighs 40 N and θ = 30°. Find the tension in each rope.
Up: 2T sin 30° = 40
T = 40 ÷ (2 × 0.5)
40 N
@table Situation | Net force
Book at rest | 0
Car at a steady 60 mph on a straight road | 0
Parachutist at a constant falling speed | 0
Car turning at a steady speed | **Not** 0

**An inertial frame** is one where Newton’s first law works. An accelerating car isn’t one.



! Constant velocity doesn’t need a net force. If you push a box at a steady speed, your push equals friction.
: Newton’s first law | With no net force, velocity stays constant.
: Equilibrium | When all forces on an object add up to zero.
: Inertia | An object’s resistance to changes in its motion.

# 2.5 | Apply Newton’s second law
Unbalanced forces cause acceleration. More force gives more acceleration, and more mass gives less.
= a = ΣF ÷ m | acceleration points the same way as the net force
@flow Solve any force problem
Choose the system | one object or all of them
Draw a free-body diagram |
Choose axes | with one along the acceleration
Write ΣF = ma | for each axis
Solve | then check units and sense
@fig 400 200 Two blocks on a pulley
o 200 40 24 s
l 176 40 176 130 K 2
l 224 40 224 100 K 2
r 150 130 52 40 b 3 kg
r 206 100 40 34 g 2 kg
a 130 130 130 170 R
a 266 134 266 96 R
t 100 156 down
t 288 118 up
? Find the acceleration in the figure. (Ideal pulley, g = 10 m/s²)
Treat both as one system: net force = 30 − 20 = 10 N
Total mass = 5 kg
a = 10 ÷ 5 = 2 m/s²
? Find the tension.
For the 2 kg block: T − 20 = 2 × 2
24 N, which is between 20 N and 30 N, as it should be

**Elevators:** the scale shows the normal force. Accelerating up: N = m(g + a). Accelerating down: N = m(g − a).

## With calculus
If the force changes, acceleration does too, so integrate.
= ΣF = m dv/dt = m d²x/dt²
? A 2.0 kg cart starts at rest, and the net force on it is F = 6t. Find its speed and position at t = 2.0 s.
a = 6t ÷ 2.0 = 3t
v = ∫3t dt = 1.5t² = 6.0 m/s
x = ∫1.5t² dt = 0.5t³
4.0 m

**If force depends on position**, use a = v dv/dx, or the work–energy theorem.

! For a system of joined objects, use the **total** mass. For the tension, look at **one** object.
: Newton’s second law | Acceleration equals net force divided by mass.
: Apparent weight | The normal force you feel, which can differ from mg.

# 2.6 | Calculate gravitational force and field
Every two masses attract each other.
= F_{g} = G m₁m₂ ÷ r² | G = 6.67 × 10⁻¹¹ N·m²/kg², r is between centers
= g = GM ÷ r² | gravitational field, in N/kg or m/s²
@graph Distance from Earth’s center (Earth radii) | Weight (% of surface)
~Weight: 1,100 1.25,64 1.5,44.4 2,25 2.5,16 3,11.1 4,6.25

This is an **inverse-square law**: double the distance, and the force is 1/4. Triple it, and the force is 1/9.
**Mass** is how much matter there is (kg) and never changes. **Weight** is the force of gravity, mg (N), and depends on where you are.
**Inertial mass** (how hard it is to accelerate) and **gravitational mass** (how strongly gravity pulls it) are equal in every experiment. That’s why everything falls at the same rate.
? A planet has twice Earth’s mass and twice its radius. Find g at its surface.
g ∝ M ÷ r² = 2 ÷ 4 = ½
5 m/s²
? An astronaut has a mass of 70 kg. Find their weight on the Moon, where g = 1.6 m/s².
70 × 1.6
110 N

**Weightless** in orbit doesn’t mean no gravity. Astronauts and their ship are falling around Earth together, so nothing pushes on them.

## Inside and outside a sphere
**Shell theorem:** outside a uniform sphere, gravity acts as if all of its mass were at the center. Inside a hollow shell, its gravity is **zero**.
So inside a solid uniform planet of radius R, only the mass closer to the center than you counts:
= F = GMmr ÷ R³ | for r < R
@graph Distance from center (planet radii) | Force (% of surface)
Inside: 0,0 1,100
~Outside: 1,100 1.25,64 1.5,44.4 2,25 2.5,16 3,11.1
? How strong is gravity halfway to the center of a uniform planet?
Mass inside: (½)³ = 1/8. Distance squared: (½)² = 1/4
(1/8) ÷ (1/4) = ½ of the surface value
: Shell theorem | A uniform shell pulls on outside objects as if its mass were at the center, and doesn’t pull on objects inside.

! Measure r from the **center** of the planet, not from the surface: r = R + height.
: Gravitational field | The gravitational force on each kilogram at a point.
: Weight | The force of gravity on an object, mg.
: Inverse-square law | A relationship in which doubling the distance gives one fourth of the effect.

# 2.7 | Tell static friction from kinetic friction
@table | Static friction | Kinetic friction
When | Surfaces aren’t sliding | Surfaces are sliding
Size | Matches the push, up to a maximum | Constant
Equation | f ≤ μₛN | f = μₖN
@graph Push on the box (N) | Friction (N)
Static: 0,0 40,40
Kinetic: 40,30 80,30
. 40 40 starts to slide

**Friction doesn’t depend on the contact area** in this model. It depends on the surfaces (μ) and how hard they’re pressed together (N).
? A 10 kg box is on a flat floor with μₛ = 0.50 and μₖ = 0.30. You push with 40 N. What happens?
Maximum static friction: 0.50 × 100 = 50 N, more than 40 N
The box doesn’t move, and friction is exactly 40 N
? Now you push with 60 N. Find the acceleration.
60 > 50, so it slides. Friction = 0.30 × 100 = 30 N
a = (60 − 30) ÷ 10
3.0 m/s²

**On a ramp**, an object just starts to slide when tan θ = μₛ.

## Stacked blocks
? A 2 kg block sits on a 6 kg block on a smooth table, with μₛ = 0.40 between them. How hard can you pull the bottom block before the top one slips? (g = 10 m/s²)
Only friction pulls the top block, so its largest a is μₛg = 4.0 m/s²
F = (2 + 6)(4.0)
32 N

! Don’t always use μₛN. It’s the **maximum**. If the object is at rest, find friction from balanced forces.
! N isn’t always mg. On a ramp, N = mg cos θ. If you pull up on a rope, N gets smaller.
: Static friction | Friction that keeps surfaces from sliding.
: Kinetic friction | Friction between sliding surfaces.
: Coefficient of friction | A number, μ, that describes how rough two surfaces are together.

# 2.8 | Use Hooke’s law for springs
An ideal spring pulls or pushes back in proportion to how far it’s stretched or squeezed.
= Fₛ = −kΔx | k is the spring constant, in N/m
The minus sign means the force points **back toward the relaxed position**.
@fig 400 170 The harder you stretch, the harder it pulls back
l 20 16 20 150 S 6
p K 2 M22 40H40L48 28L60 52L72 28L84 52L96 28L104 40H120
r 120 24 36 32 b
p K 2 M22 116H40L54 104L76 128L98 104L120 128L142 104L156 116H190
r 190 100 36 32 b
a 186 90 140 90 R
b 156 72 226 72 K
t 192 64 Δx
t 160 150 force points back
tl 170 44 relaxed
@graph Stretch (cm) | Force (N)
Stiff spring: 0,0 10,20
Soft spring: 0,0 10,8

The **slope** of force against stretch is k. A larger k means a stiffer spring.
? A 0.50 kg mass hangs at rest from a spring and stretches it by 0.10 m. Find k.
kΔx = mg, so k(0.10) = 5.0
50 N/m
? How much would a 0.80 kg mass stretch it?
8.0 ÷ 50
0.16 m

**An ideal spring** has almost no mass and goes back to its original length.

## Combining springs
= k = k₁ + k₂ | side by side (parallel)
= 1/k = 1/k₁ + 1/k₂ | end to end (series)
? Two springs with k = 100 N/m are joined. Find k both ways.
Side by side: 100 + 100 = 200 N/m
End to end: 1/k = 2/100
50 N/m, softer than either one

! Δx is the change from the **relaxed length**, not the total length of the spring.
: Hooke’s law | The force of an ideal spring is proportional to its stretch.
: Spring constant | How stiff a spring is, k, in N/m.
: Equilibrium position | Where the net force on a hanging or attached mass is zero.

# 2.9 | Solve motion with a resistive force
A **resistive force** (drag) points opposite to velocity and grows with speed. The most common model is
= F = −bv | b is a constant that depends on the object and the fluid
@fig 400 200 A falling ball reaches terminal velocity
o 60 60 12 o
a 60 76 60 130 B
t 60 156 start: v = 0
t 60 174 a = g
o 200 60 12 o
a 200 76 200 130 B
a 200 46 200 24 R
t 200 156 speeding up
t 200 174 a < g
o 340 70 12 o
a 340 86 340 140 B
a 340 54 340 4 R
t 340 166 terminal
t 340 184 a = 0

**Terminal velocity:** when drag equals weight, acceleration is zero and speed stays constant.
= mg − bv = m dv/dt | falling, with down positive
= v_{T} = mg ÷ b | from dv/dt = 0
@flow Solve the differential equation
Separate | dv ÷ (g − bv/m) = dt
Integrate both sides | v from 0 to v, t from 0 to t
Solve for v | v = v_{T}(1 − e^{−bt/m})
Check | t = 0 gives 0, and a long time gives v_{T}
@graph Time (in units of m/b) | Speed (% of terminal)
~Falling from rest: 0,0 0.5,39 1,63 1.5,78 2,86 3,95 4,98 5,99
~Coasting to a stop: 0,100 0.5,61 1,37 1.5,22 2,14 3,5 4,2 5,1

**Coasting:** if drag is the only force, m dv/dt = −bv, which gives
= v = v₀e^{−bt/m}
? A 2.0 kg object falls with drag F = 4.0v. Find its terminal velocity. (g = 10 m/s²)
mg = bv: 20 = 4.0v
5.0 m/s
? A boat of mass m coasts from speed v₀ with drag −bv. How far does it go before it stops?
x = ∫v₀e^{−bt/m} dt from 0 to infinity
x = mv₀ ÷ b

**Another model** is F = cv², for larger, faster objects. Then v_{T} = √(mg ÷ c).
! At terminal velocity the **net** force is zero, but gravity and drag are both still acting.
! Acceleration isn’t constant here, so the kinematic equations **don’t work**.
* An exponential answer should start at the starting value and level off at the final one. Check both ends.
: Resistive force | A force that opposes motion and depends on speed.
: Terminal velocity | The constant speed reached when drag balances weight.
: Separation of variables | Putting each variable on its own side before integrating.

# 2.10 | Analyze motion in a circle
An object moving in a circle at a steady speed is still **accelerating**, because its direction keeps changing. The acceleration points to the **center**.
= a_{c} = v² ÷ r | centripetal acceleration
= ΣF toward the center = mv² ÷ r
= T = 2πr ÷ v and f = 1 ÷ T | period and frequency
@fig 400 200 Velocity along the circle, acceleration to the center
o 100 100 74 w
o 100 100 4 K
o 174 100 9 o
a 174 88 174 34 G
a 162 100 118 100 R
tl 182 50 v
t 136 90 a
o 310 100 74 w
o 310 26 8 o
o 310 174 8 o
a 302 36 302 66 B
a 318 36 318 66 G
a 302 184 302 198 B
a 318 164 318 120 G
t 284 60 mg
t 338 60 N
t 332 146 N
t 340 188 mg

“Centripetal force” isn’t a new force. It’s the **name for whatever net force points to the center**.
@table Situation | What points to the center
Car on a flat turn | Static friction
Ball on a string | Tension
Moon | Gravity
Banked road, no friction | Part of the normal force

**In a vertical circle**
@table Place | Equation
Top (track above) | mg + N = mv² ÷ r
Bottom | N − mg = mv² ÷ r

At the slowest speed that still works at the top, N = 0, so **v = √(gr)**.
? A 1,000 kg car takes a flat curve of radius 50 m at 15 m/s. What friction does it need?
1,000 × 15² ÷ 50
4,500 N
? What’s the smallest μₛ that works?
μₛmg = 4,500, so μₛ = 4,500 ÷ 10,000
0.45

**Orbits:** for a circular orbit, gravity is the net force: GMm/r² = mv²/r. This gives **v = √(GM ÷ r)** and T² = 4π²r³ ÷ (GM), so the satellite’s mass doesn’t matter.

## Banked curves
On a banked curve with no friction, the sideways part of the normal force turns the car.
= tan θ = v² ÷ (rg)
? At what angle should a 100 m curve be banked for 20 m/s, so that no friction is needed? (g = 10 m/s²)
tan θ = 400 ÷ 1,000 = 0.40
22°

**If speed changes too**, there are two parts of acceleration at a right angle: a_{c} = v²/r and a_{t} = dv/dt.
= a = √(a_{c}² + a_{t}²)

! Never draw “centripetal force” or an outward “centrifugal force” on a free-body diagram. Draw the real forces.
: Centripetal acceleration | Acceleration toward the center of a circle, v²/r.
: Period | The time for one full circle.
: Frequency | The number of circles each second, in hertz.
`;
