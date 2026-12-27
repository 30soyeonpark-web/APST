export default String.raw`
# 12.1 | Draw magnetic fields and describe magnetic materials
A **magnetic field (B)** is made by magnets and moving charges. It’s a vector, measured in **teslas (T)**.
@fig 400 190 Field lines leave the north pole and enter the south pole
r 130 76 70 36 p N
r 200 76 70 36 b S
p K 2 M134 72C60 36 340 36 266 72
p K 2 M126 80C10 0 390 0 274 80
p K 2 M134 116C60 152 340 152 266 116
p K 2 M126 108C10 188 390 188 274 108
a 194 45 208 45 K
a 194 143 208 143 K
a 126 94 70 94 K
a 330 94 274 94 K
- Outside a magnet, lines go from **N to S**. Inside, they go from S to N. They’re always **closed loops**.
- Like poles repel, and opposite poles attract.
- Poles always come in pairs: cut a magnet in half and you get two magnets. There are no **monopoles**.
@table Material | In a magnetic field | Example
Ferromagnetic | Strongly attracted, can stay magnetized | Iron, nickel, cobalt
Paramagnetic | Weakly attracted | Aluminum
Diamagnetic | Weakly repelled | Copper, water

**Domains** are small regions whose atoms point the same way. When they line up, iron becomes a magnet. Heating or hitting it can mix them up again.
**Permeability (μ)** tells how strongly a material supports a magnetic field. For empty space, μ₀ = 4π × 10⁻⁷ T·m/A.
**Earth is a magnet too.** The north pole of a compass points to geographic north, so there’s a magnetic **south** pole there.
? A compass is placed just right of the S pole of the magnet above. Which way does its needle point?
Along the field, which enters the S pole
Left, toward the magnet
! Magnetic field lines aren’t like electric ones. They don’t start or end anywhere.
: Magnetic field | The region around a magnet or current where magnetic forces act.
: Ferromagnetic | Able to be strongly magnetized, like iron.
: Magnetic dipole | Something with a north and a south pole.

# 12.2 | Find the magnetic force on a moving charge
A magnetic field pushes on a charge only if the charge is **moving across** the field.
= F = |q|vB sin θ | θ is the angle between v and B
The force is at a right angle to **both** v and B. Use the **right-hand rule**:
@flow Right-hand rule for a positive charge
Fingers | point along v
Curl them | toward B
Thumb | points along the force
Negative charge | the force is the opposite way
@fig 400 200 A charge moves in a circle in a uniform field
t 40 40 ×
t 90 40 ×
t 140 40 ×
t 190 40 ×
t 40 90 ×
t 90 90 ×
t 140 90 ×
t 214 90 ×
t 40 140 ×
t 90 140 ×
t 140 140 ×
t 190 140 ×
o 114 94 60 0
o 174 94 9 p
a 174 82 174 40 G
a 162 94 124 94 R
t 190 60 v
t 146 112 F
t 114 184 positive charge
tl 230 60 × field into the page
tl 230 84 • field out of the page
tl 230 116 force → center
tl 230 140 speed stays the same
= r = mv ÷ (|q|B) | radius of the circle, from qvB = mv²/r
**The magnetic force does no work.** It changes direction, never speed.
? A proton moves at 2.0 × 10⁶ m/s at a right angle to a 0.50 T field. Find the force and radius. (m = 1.67 × 10⁻²⁷ kg)
F = 1.6 × 10⁻¹⁹ × 2.0 × 10⁶ × 0.50 = 1.6 × 10⁻¹³ N
r = 1.67 × 10⁻²⁷ × 2.0 × 10⁶ ÷ (1.6 × 10⁻¹⁹ × 0.50)
0.042 m

**Crossed fields:** if electric and magnetic forces cancel, a charge goes straight. This happens at **v = E ÷ B**: a velocity selector.
**The Hall effect:** in a current-carrying strip in a magnetic field, charges are pushed to one side. This makes a small potential difference across it.
! A charge at rest, or moving **along** the field, has no magnetic force on it.
: Right-hand rule | A way to find the direction of a magnetic force or field.
: Hall effect | A potential difference across a conductor caused by a magnetic field.

# 12.3 | Find the field and force of current-carrying wires
**A current makes a magnetic field** in circles around the wire.
= B = μ₀I ÷ (2πr) | long straight wire
**Right-hand rule for wires:** thumb along the current, and your fingers curl the way the field goes.
**A field pushes on a current.**
= F = IℓB sin θ | ℓ is the length of wire in the field
@fig 400 200 Fields of currents, seen end-on
o 90 90 66 w
o 90 90 40 w
o 90 90 12 y •
a 98 24 82 24 B
a 82 156 98 156 B
a 98 50 82 50 B
t 90 182 current toward you
o 270 90 12 y •
o 350 90 12 y •
a 286 90 304 90 R
a 334 90 316 90 R
t 310 132 same direction: attract
t 310 154 opposite: repel
? Find the field 0.050 m from a wire that carries 10 A.
4π × 10⁻⁷ × 10 ÷ (2π × 0.050)
4.0 × 10⁻⁵ T
? A 0.20 m wire with 3.0 A lies at a right angle to a 0.40 T field. Find the force.
3.0 × 0.20 × 0.40
0.24 N

**Two parallel wires** push on each other, because each lies in the other’s field. Same direction: they **attract**. Opposite: they **repel**.
**For several wires**, find the field of each at the point, then add as vectors.
? Two wires carry equal currents in the same direction. What’s the field halfway between them?
The two fields point opposite ways and are equal.
0

**A coil** acts like a bar magnet. Curl your fingers with the current, and your thumb points to its north pole.
! With currents, **same direction attracts**. It’s the opposite of charges, where the same sign repels.
: Magnetic field of a wire | Circles around the wire, with strength proportional to I/r.
: Electromagnet | A coil that acts as a magnet while current flows.

# 12.4 | Use Faraday’s and Lenz’s laws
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
! A strong field alone induces nothing. The flux must be **changing**.
: Magnetic flux | How much magnetic field passes through an area.
: Faraday’s law | The induced emf equals the rate of change of magnetic flux.
: Lenz’s law | Induced current opposes the change in flux that caused it.
: Electromagnetic induction | Making an emf with a changing magnetic flux.
`;
