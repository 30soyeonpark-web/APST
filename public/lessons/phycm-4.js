export default String.raw`
# 4.1 | Calculate linear momentum
**Momentum** is mass times velocity. It’s a **vector** that points the same way as the velocity.
= p = mv | in kg·m/s
@fig 400 140 A light, fast object can match a heavy, slow one
o 40 60 14 y
a 60 60 180 60 R
r 230 30 70 60 b truck
a 304 60 344 60 R
t 110 44 large v
t 326 44 small v
t 90 116 small m
t 280 116 large m

For a system, add the momentum of each part **as vectors**.
? A 0.15 kg baseball moves at 40 m/s. A 3.0 kg cat runs at 2.0 m/s. Which has more momentum?
0.15 × 40 = 6.0. 3.0 × 2.0 = 6.0
They’re equal: 6.0 kg·m/s
? A 2 kg cart moves at +3 m/s and a 1 kg cart at −4 m/s. Find the total momentum.
2(3) + 1(−4)
+2 kg·m/s
@table | Momentum | Kinetic energy
Formula | mv | ½mv²
Type | Vector | Scalar
Can cancel out? | Yes | No

**A collision** is a very short, strong interaction. **An explosion** is when internal forces push parts of a system away from each other.

## With calculus
Newton’s second law was first written with momentum:
= ΣF = dp/dt
If mass is constant, this becomes m dv/dt = ma.
? A 3.0 kg object has momentum p = 6t² + 4. What’s the net force on it at t = 2 s?
dp/dt = 12t
24 N

**In components:** p = mvₓî + mv_{y}ĵ.

! Two objects can have the same momentum but very different kinetic energies. The light, fast one has more kinetic energy.
: Momentum | Mass times velocity.

# 4.2 | Connect impulse with change in momentum
A force acting for some time changes momentum. **Impulse** is that change.
= J = F_{avg}Δt = Δp = mv − mv₀ | in N·s, the same as kg·m/s
**The area under a force–time graph is impulse.** The slope of a momentum–time graph is the net force.
@graph Time (ms) | Force (N)
~Hard floor: 0,0 1,90 2,240 3,300 4,240 5,90 6,0
~Foam pad: 0,0 5,30 10,72 15,90 20,72 25,30 30,0

**Same change in momentum, longer time, smaller force.** That’s how airbags, helmets and bending your knees protect you.
? A 0.40 kg ball hits a wall at 10 m/s and bounces back at 8.0 m/s. Contact lasts 0.020 s. Find the average force.
Δp = 0.40(−8.0 − 10) = −7.2 kg·m/s
7.2 ÷ 0.020
360 N, away from the wall
? The same ball sticks to the wall instead. What’s the force if the time is the same?
Δp = 0.40 × 10 = 4.0
200 N, less than when it bounces

**Newton’s second law in its original form:** net force = Δp ÷ Δt.

## With calculus
= J = ∫F dt = Δp
? A bat pushes on a ball with F = 600t − 3000t² (in N) from t = 0 to 0.20 s. Find the impulse and the average force.
J = 300t² − 1000t³ at 0.20 = 12 − 8.0 = 4.0 N·s
4.0 ÷ 0.20
20 N

! Bouncing takes **more** impulse than stopping, because the momentum has to be reversed too. Watch the signs.
: Impulse | Force times time, equal to the change in momentum.
: Impulse–momentum theorem | The impulse on an object equals its change in momentum.

# 4.3 | Apply conservation of momentum
If no net external force acts on a system, its **total momentum stays constant**.
= m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′ | before = after
@fig 400 180 Two skaters push apart
o 60 60 16 b
o 96 60 16 o
t 78 106 before: total p = 0
o 270 60 16 b
o 330 60 16 o
a 250 60 206 60 R
a 350 60 384 60 R
t 300 106 after: still 0
t 230 40 50 kg
t 362 40 75 kg
t 200 160 They move apart, and the lighter one is faster

**Why it works:** internal forces come in equal and opposite pairs, acting for the same time. So the impulses cancel.
? In the figure, the 75 kg skater moves right at 2.0 m/s. Find the velocity of the 50 kg skater.
0 = 75(2.0) + 50v
−3.0 m/s, which is 3.0 m/s left

**In two dimensions**, momentum is conserved separately in x and in y.
**The center of mass** of a system keeps the same velocity when there’s no external force:
= v_{cm} = Σp ÷ Σm
? A 3 kg cart at 4 m/s and a 1 kg cart at rest are one system. How fast does the center of mass move?
12 ÷ 4 = 3 m/s before, during and after they collide

## The center of mass keeps going
Internal forces can’t change the motion of the center of mass. If a flying shell explodes, its center of mass stays on the **same parabola** until a piece lands.
? A shell would land 60 m away. At the top, it breaks into two equal pieces, and one falls straight down, landing 30 m away. Where does the other land?
The center of mass still lands at 60 m: (30 + x) ÷ 2 = 60
90 m

! Momentum of **one object** can change a lot in a collision. It’s the **total for the system** that’s conserved.
: Conservation of momentum | Total momentum stays the same when no net external force acts.
: Isolated system | A system with no net external force.

# 4.4 | Tell elastic from inelastic collisions
Momentum is conserved in **every** collision with no outside force. Kinetic energy isn’t always.
@table Type | Momentum | Kinetic energy | Afterward
Elastic | Conserved | **Conserved** | They bounce apart
Inelastic | Conserved | Some is lost | They separate, slower
Perfectly inelastic | Conserved | Most is lost | They **stick together**
@fig 400 200 Two equal carts, two kinds of collision
r 30 30 50 28 b
a 84 44 124 44 R
r 140 30 50 28 o
r 240 30 50 28 b
r 316 30 50 28 o
a 370 44 394 44 R
t 200 82 elastic: the moving cart stops, the other takes its speed
r 30 114 50 28 b
a 84 128 124 128 R
r 140 114 50 28 o
r 270 114 50 28 b
r 320 114 50 28 o
a 374 128 390 128 R
t 200 166 perfectly inelastic: they stick, half the speed
? A 2.0 kg cart at 6.0 m/s hits a 4.0 kg cart at rest, and they stick. Find the final speed and the energy lost.
2.0 × 6.0 = 6.0v, so v = 2.0 m/s
K before: ½(2.0)(36) = 36 J. After: ½(6.0)(4.0) = 12 J
24 J is lost, mostly to heat and sound

**Elastic shortcut in one dimension:** the speed at which they come together equals the speed at which they separate.
= v₁ − v₂ = −(v₁′ − v₂′)
? How can you test if a collision is elastic?
Add up kinetic energy before and after. If the totals are equal, it’s elastic.

## Elastic collision with an object at rest
Combining both conservation laws gives
= v₁′ = (m₁ − m₂)v₁ ÷ (m₁ + m₂)
= v₂′ = 2m₁v₁ ÷ (m₁ + m₂)
@table If… | Then…
m₁ = m₂ | They trade velocities
m₁ much larger | The target leaves at about 2v₁
m₁ much smaller | It bounces back at about −v₁
## Two dimensions
? A 2.0 kg puck at 3.0î m/s hits a 1.0 kg puck at rest. The 1.0 kg puck leaves at 3.0î + 1.0ĵ m/s. Find the other’s velocity.
x: 6.0 = 2.0vₓ + 3.0, so vₓ = 1.5
y: 0 = 2.0v_{y} + 1.0, so v_{y} = −0.50
1.5î − 0.50ĵ m/s. Kinetic energy falls from 9.0 J to 7.5 J, so it’s inelastic

! Don’t use energy conservation for a collision unless you’re told it’s elastic. Use **momentum first**.
: Elastic collision | A collision in which kinetic energy is conserved.
: Inelastic collision | A collision in which some kinetic energy is lost.
: Perfectly inelastic collision | A collision in which the objects stick together.
`;
