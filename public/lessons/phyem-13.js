export default String.raw`
# 13.1 | Calculate magnetic flux through a surface
**Magnetic flux (Φ_{B})** measures how much magnetic field passes through a surface.
= Φ_{B} = B·A = BA cos θ | uniform field, flat surface
= Φ_{B} = ∫B·dA | in general, in webers: 1 Wb = 1 T·m²
θ is between B and the **area vector**, which is at a right angle to the surface.
@fig 400 190 A loop beside a long wire
l 50 14 50 176 O 5
a 50 120 50 60 K
t 30 40 I
r 130 40 150 100 w
r 180 40 16 100 y
b 130 160 280 160 K
t 205 180 from a to b
b 300 40 300 140 K
tl 308 94 h
b 180 26 196 26 K
t 188 16 dr
tl 300 26 B ∝ 1/r
@table Angle between B and the surface’s normal | Flux
0° | BA, the most
60° | ½BA
90° | 0

**If B changes across the loop**, cut it into thin strips where B is constant, and integrate.
? A loop of height h goes from r = a to r = b beside a long wire with current I. Find the flux.
Strip: dA = h dr, and B = μ₀I ÷ (2πr)
Φ = (μ₀Ih/2π)∫dr/r from a to b
(μ₀Ih ÷ 2π) ln(b/a)
? A 0.050 m² loop is in a 0.40 T field that makes 30° with the loop’s normal. Find the flux.
0.40 × 0.050 × cos 30°
0.017 Wb

**For a coil with N turns**, each turn has the same flux, so the total is NΦ.
! Read carefully: is the angle given from the **surface** or from its **normal**? For the surface, use sin.
: Magnetic flux | The amount of magnetic field passing through a surface.
: Weber | The unit of magnetic flux, T·m².

# 13.2 | Use Faraday’s law and Lenz’s law
A **changing magnetic flux** through a loop creates an emf. This is **electromagnetic induction**.
= Φ_{B} = BA cos θ | magnetic flux, in webers (T·m²). θ is between B and the line at a right angle to the loop
= |ε| = |ΔΦ_{B} ÷ Δt| | Faraday’s law. Multiply by N for a coil with N turns
@table Change flux by… | Example
Changing B | Move a magnet closer
Changing A | Pull a loop out of the field
Changing θ | Turn a coil: a generator

**Lenz’s law:** the induced current makes a field that **opposes the change** in flux.
@fig 400 180 A magnet moves toward a loop
r 20 66 50 32 b S
r 70 66 50 32 p N
a 126 82 176 82 K
e 250 82 24 56 w
a 330 82 280 82 R
t 162 64 moves in
tl 284 62 loop’s field
tl 284 108 pushes back
t 200 164 More flux to the right, so the loop’s field points left
@flow Use Lenz’s law
Which way does B go through the loop? |
Is the flux growing or shrinking? |
Growing | the loop’s field points **against** B
Shrinking | the loop’s field points **with** B
Right-hand rule | gives the current’s direction
**A moving bar:** a conductor of length ℓ moving at speed v across a field has
= ε = Bℓv
? A 0.10 m² loop faces a field that rises from 0.20 T to 0.80 T in 0.30 s. Find the emf. If R = 4.0 Ω, find the current.
ΔΦ = 0.60 × 0.10 = 0.060 Wb. ε = 0.060 ÷ 0.30 = 0.20 V
I = 0.20 ÷ 4.0
0.050 A
? A 0.50 m bar slides at 4.0 m/s at a right angle to a 0.30 T field. Find the emf.
0.30 × 0.50 × 4.0
0.60 V

**Why must it oppose?** Conservation of energy. If the current helped the change, you’d get energy for nothing.

## With calculus
= ε = −dΦ_{B}/dt | multiply by N for N turns
= ε = ∮E·dℓ | a changing magnetic field makes a circular **electric** field, even in empty space
? A 0.020 m² loop faces a field B = 3t² + 2t (T). Find the emf at t = 2.0 s.
Φ = 0.020(3t² + 2t), so dΦ/dt = 0.020(6t + 2)
0.28 V

**A generator:** a coil turning at ω in a uniform field has Φ = BA cos(ωt), so
= ε = NBAω sin(ωt) | largest value NBAω
? A long solenoid’s field changes at dB/dt = 0.10 T/s in a circle of radius R = 0.20 m. Find the induced E at r = 0.10 m.
E(2πr) = πr²(dB/dt), so E = (r/2)(dB/dt)
5.0 × 10⁻³ V/m

**Maxwell’s equations** put it all together: Gauss’s law, Gauss’s law for magnetism, Faraday’s law, and Ampère’s law with Maxwell’s addition.
: Maxwell’s equations | Four equations that describe all electric and magnetic fields.

! A strong field alone induces nothing. The flux must be **changing**.
: Magnetic flux | How much magnetic field passes through an area.
: Faraday’s law | The induced emf equals the rate of change of magnetic flux.
: Lenz’s law | Induced current opposes the change in flux that caused it.
: Electromagnetic induction | Making an emf with a changing magnetic flux.

# 13.3 | Find forces on moving conductors with induced currents
When a conductor moves through a magnetic field, an induced current can flow. The field then pushes on that current, **against the motion**.
@fig 400 190 A bar pulled along two rails
l 40 40 330 40 K 3
l 40 140 330 140 K 3
r 28 66 24 48 y R
l 40 40 40 66 K 2
l 40 114 40 140 K 2
r 200 32 12 116 o
a 216 90 290 90 G
a 196 90 130 90 R
t 306 94 v
t 116 94 F
t 90 64 ×
t 160 64 ×
t 260 64 ×
t 90 128 ×
t 160 128 ×
t 260 128 ×
b 350 40 350 140 K
tl 358 94 ℓ
t 200 178 × field into the page
@flow Every moving-bar problem
Emf | ε = Bℓv
Current | I = ε ÷ R = Bℓv ÷ R
Force on the bar | F = IℓB = B²ℓ²v ÷ R, against v
Newton’s second law | ΣF = m dv/dt

**It’s like drag:** the force is proportional to v, so speed changes exponentially.
? The bar (mass m) gets a push to speed v₀, and is then left alone. Find v(t).
m dv/dt = −(B²ℓ²/R)v
v = v₀e^{−B²ℓ²t/(mR)}
? The rails stand upright, and the bar falls with gravity. Find its terminal speed.
mg = B²ℓ²v ÷ R
v = mgR ÷ (B²ℓ²)

**A loop entering a field**
@table Part of the trip | Flux | Current | Force
Entering | Growing | One way | Against the motion
Fully inside | Constant | 0 | 0
Leaving | Shrinking | The other way | Against the motion

**Energy:** the work done pulling the bar becomes heat in the resistor: Fv = I²R.
**Eddy currents** are loops of induced current in solid metal. They slow it down, which is used in train brakes. Cutting slots in the metal makes them smaller.
! Inside a **uniform** field, a moving loop has no induced current, even though it’s moving. Its flux isn’t changing.
: Motional emf | The emf of a conductor moving through a magnetic field, Bℓv.
: Eddy currents | Swirling induced currents in solid metal.

# 13.4 | Explain inductance and energy in an inductor
A changing current in a coil changes its own flux, which makes an emf that **opposes the change**. A coil used this way is an **inductor**.
= L = Φ_{total} ÷ I | inductance, in henries (H)
= ε_{L} = −L dI/dt
= U_{L} = ½LI² | energy stored in its magnetic field
@fig 400 170 An inductor fights changes in current
p K 3 M20 60H50Q58 24 74 60Q82 24 98 60Q106 24 122 60Q130 24 146 60H176
a 60 86 140 86 R
t 100 108 I growing
t 100 130 emf pushes back ←
p K 3 M220 60H250Q258 24 274 60Q282 24 298 60Q306 24 322 60Q330 24 346 60H376
a 260 86 340 86 R
t 300 108 I shrinking
t 300 130 emf pushes on →
@table | Resistor | Inductor
Fights | Current | **Changes** in current
Voltage | IR | L dI/dt
Energy | Turned into heat | Stored, and given back
Current is constant | IR | 0 V, like a plain wire

**For a long solenoid** with N turns, area A and length ℓ:
= L = μ₀N²A ÷ ℓ
? Derive it.
B = μ₀(N/ℓ)I. Total flux = N(BA) = μ₀N²AI ÷ ℓ
L = μ₀N²A ÷ ℓ. Doubling the turns makes L 4 times as large
? The current in a 0.20 H inductor falls from 3.0 A to 0 in 0.010 s. Find the emf and the energy it had.
ε = 0.20 × 3.0 ÷ 0.010 = 60 V
U = ½(0.20)(9.0)
0.90 J

**Where the energy is:** in the magnetic field. Each cubic meter holds B² ÷ (2μ₀).
! An inductor’s emf depends on how **fast** the current changes, not on how large it is.
: Inductance | How strongly a coil opposes changes in current, in henries.
: Inductor | A coil that stores energy in a magnetic field.
: Henry | The unit of inductance, 1 V·s/A.

# 13.5 | Solve circuits with resistors and inductors
In an **LR circuit**, the inductor keeps the current from changing at once. It rises or falls exponentially.
@fig 400 180 A battery, a resistor and an inductor
l 60 40 120 40 K 2
r 120 28 60 24 y R
l 180 40 250 40 K 2
l 250 40 250 60 K 2
p K 3 M250 60Q286 66 250 78Q286 84 250 96Q286 102 250 114Q286 120 250 132
l 250 132 250 156 K 2
l 250 156 60 156 K 2
l 60 156 60 104 K 2
l 60 92 60 40 K 2
l 42 92 78 92 K 2
l 50 104 70 104 K 5
t 26 102 ε
tl 288 100 L
a 130 72 180 72 R
t 155 94 I
@flow Current after the switch closes
Loop rule | ε − IR − L dI/dt = 0
Separate and integrate | from I = 0 at t = 0
Result | I = (ε/R)(1 − e^{−Rt/L})
= τ = L ÷ R | time constant
@graph Time (in time constants) | Current (% of maximum)
~Switch closed: 0,0 0.5,39 1,63 1.5,78 2,86 3,95 4,98 5,99
~Battery removed: 0,100 0.5,61 1,37 1.5,22 2,14 3,5 4,2 5,1
@table | At the start (I was 0) | After a long time
Inductor acts like | A **break** in the circuit | A plain **wire**
Current | 0 | ε/R
Voltage across it | ε | 0

Compare: a capacitor does the opposite.
? ε = 12 V, R = 4.0 Ω and L = 2.0 H. Find the final current, τ, and dI/dt just after the switch closes.
Final I = 12 ÷ 4.0 = 3.0 A. τ = 2.0 ÷ 4.0 = 0.50 s
At t = 0, I = 0, so L dI/dt = ε
dI/dt = 6.0 A/s

**When the battery is taken out** and the loop is closed with R, I = I₀e^{−Rt/L}. All of the stored energy, ½LI₀², becomes heat in R.
**Why a switch can spark:** opening it makes dI/dt very large, so the inductor makes a large emf.
! A **larger R** makes an LR circuit **faster** (τ = L/R), but makes an RC circuit slower (τ = RC).
: LR circuit | A circuit with an inductor and a resistor.
: Time constant (LR) | L/R, the time for current to reach about 63% of its final value.

# 13.6 | Describe oscillations in circuits with capacitors and inductors
Connect a charged capacitor to an inductor with no resistance, and charge sloshes back and forth forever. It’s **simple harmonic motion** with charge.
= d²q/dt² = −(1/LC) q
= ω = 1 ÷ √(LC) and T = 2π√(LC)
= q = Q cos(ωt) | if it starts fully charged
@fig 400 180 Energy moves between the two fields
r 14 40 70 60 p + + +\− − −
t 49 128 all in the
t 49 146 capacitor
a 92 70 116 70 K
r 124 40 60 60 g I →
t 154 128 all in the
t 154 146 inductor
a 192 70 216 70 K
r 222 40 70 60 p − − −\+ + +
t 257 128 capacitor,
t 257 146 reversed
a 300 70 324 70 K
r 332 40 58 60 g ← I
t 360 128 inductor
t 200 172 then it starts again
@table LC circuit | Mass on a spring
Charge q | Position x
Current I | Velocity v
Inductance L | Mass m
1/C | Spring constant k
½q²/C | ½kx²
½LI² | ½mv²
= Q² ÷ (2C) = ½LI_{max}² | total energy stays constant
@graph Time (in periods) | Energy (% of total)
~Capacitor: 0,100 0.0625,85 0.125,50 0.1875,15 0.25,0 0.3125,15 0.375,50 0.4375,85 0.5,100 0.625,50 0.75,0 0.875,50 1,100
~Inductor: 0,0 0.0625,15 0.125,50 0.1875,85 0.25,100 0.3125,85 0.375,50 0.4375,15 0.5,0 0.625,50 0.75,100 0.875,50 1,0
? A 4.0 μF capacitor is charged to 10 V and connected to a 0.010 H inductor. Find ω and the largest current.
ω = 1 ÷ √(0.010 × 4.0 × 10⁻⁶) = 5,000 rad/s
½CV² = ½LI²: I = V√(C/L) = 10 × 0.020
0.20 A
? When is the current largest?
When the capacitor is empty, after a quarter of a period
t = T/4 = 3.1 × 10⁻⁴ s

**With some resistance**, the oscillations slowly die out as energy turns into heat.
**Where the equation comes from:** the loop rule gives q/C + L dI/dt = 0, and I = dq/dt.
! When the capacitor’s charge is zero, the current isn’t. It’s at its **largest**.
: LC circuit | A circuit in which charge oscillates between a capacitor and an inductor.
`;
