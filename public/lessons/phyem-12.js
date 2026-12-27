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

## No magnetic charge
Because field lines are closed loops, as many leave any closed surface as enter it. This is **Gauss’s law for magnetism**:
= ∮B·dA = 0 | through any closed surface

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

## As a cross product
= F = q(v × B)
= F = q(E + v × B) | with an electric field too: the **Lorentz force**
? A +2.0 μC charge has v = 3.0 × 10⁵ î m/s in B = 0.50 ĵ T. Find the force.
î × ĵ = k̂
2.0 × 10⁻⁶ × 3.0 × 10⁵ × 0.50
0.30 N along +k̂, out of the page

**Period of the circle:** T = 2πr/v = 2πm ÷ (qB). It doesn’t depend on speed.
**If v isn’t at a right angle to B**, the part along B stays constant and the charge moves in a **helix**.

! A charge at rest, or moving **along** the field, has no magnetic force on it.
: Right-hand rule | A way to find the direction of a magnetic force or field.
: Hall effect | A potential difference across a conductor caused by a magnetic field.

# 12.3 | Use the Biot–Savart law and find forces on wires
Each tiny piece of current makes a tiny magnetic field. This is the **Biot–Savart law**:
= dB = (μ₀ ÷ 4π) I dℓ × r̂ ÷ r² | size (μ₀/4π) I dℓ sin θ ÷ r²
@fig 400 200 The field circles the wire
l 90 14 90 186 O 5
a 90 110 90 70 K
t 72 94 dℓ
t 72 24 I
d 94 90 220 40 K
o 224 38 5 K
t 162 50 r
tl 238 34 dB into the page
o 310 126 44 w
o 310 126 24 w
o 310 126 9 y •
a 318 82 302 82 B
a 302 170 318 170 B
t 310 192 seen from the end

**Results to know**
= B = μ₀I ÷ (2πr) | very long straight wire
= B = μ₀I ÷ (2R) | center of a circular loop
= B = μ₀IR² ÷ (2(x² + R²)^{3/2}) | on a loop’s axis
? Derive the field at the center of a loop of radius R.
Every dℓ is at a right angle to r̂, and r = R for all of them
B = (μ₀I ÷ 4πR²)∫dℓ = (μ₀I ÷ 4πR²)(2πR)
μ₀I ÷ (2R)
? Find the field at the center of a half-circle arc with two straight wires pointing at the center.
The straight parts have dℓ along r̂, so they add nothing
Half of a loop
μ₀I ÷ (4R)

**Force on a wire**
= F = ∫I dℓ × B | for a straight wire in a uniform field, F = IℓB sin θ
@table Two parallel wires | Force
Currents in the same direction | Attract
Currents in opposite directions | Repel
Size for each meter | F/ℓ = μ₀I₁I₂ ÷ (2πd)
? Two wires 0.020 m apart carry 10 A each in the same direction. Find the force on each meter.
4π × 10⁻⁷ × 100 ÷ (2π × 0.020)
1.0 × 10⁻³ N/m, attraction

**When current isn’t near a uniform field:** if B changes along a wire, such as beside another wire, integrate: F = ∫IB(x) dx.
**A closed loop in a uniform field** has zero net force, but it can have a **torque** that turns it. That’s how motors work.
! A part of a wire that points **straight at** the point makes no field there, because sin θ = 0.
: Biot–Savart law | Gives the magnetic field of a small piece of current.
: Permeability of free space | μ₀ = 4π × 10⁻⁷ T·m/A.

# 12.4 | Use Ampère’s law to find magnetic fields
**Ampère’s law:** adding up B along any **closed loop** gives the current that passes through it.
= ∮B·dℓ = μ₀I_{enclosed}
It works like Gauss’s law. It’s always true, but it’s only useful for finding B when there’s enough symmetry.
@flow Use Ampère’s law
Find the shape of B | circles around a wire, straight in a solenoid
Draw a loop along B | so B is constant on it
Left side | B × (length where B runs along the loop)
Right side | μ₀ × (current through the loop)
Solve for B |
@fig 400 200 Inside a solenoid, the field is strong and even
o 60 50 9 y •
o 96 50 9 y •
o 132 50 9 y •
o 168 50 9 y •
o 204 50 9 y •
o 240 50 9 y •
o 60 140 9 y ×
o 96 140 9 y ×
o 132 140 9 y ×
o 168 140 9 y ×
o 204 140 9 y ×
o 240 140 9 y ×
a 50 80 250 80 B
a 50 110 250 110 B
d 110 22 190 22 K
d 190 22 190 96 K
d 190 96 110 96 K
d 110 96 110 22 K
tl 262 30 Ampère’s loop
tl 262 88 inside: B = μ₀nI
tl 262 144 outside: about 0
t 150 180 • current toward you, × away
@table Shape | Magnetic field
Outside a long wire | B = μ₀I ÷ (2πr)
Inside a solid wire (radius R) | B = μ₀Ir ÷ (2πR²)
Inside a long solenoid | B = μ₀nI, n = turns per meter
@graph Distance from center (in wire radii) | Field (% of largest)
Inside the wire: 0,0 1,100
~Outside: 1,100 1.25,80 1.5,66.7 2,50 2.5,40 3,33.3 4,25
? Derive the field inside a solid wire of radius R with evenly spread current I.
Loop of radius r: ∮B·dℓ = B(2πr)
Current inside: I(r²/R²)
B = μ₀Ir ÷ (2πR²)
? A solenoid has 400 turns in 0.20 m and carries 3.0 A. Find B inside.
n = 400 ÷ 0.20 = 2,000 per meter
4π × 10⁻⁷ × 2,000 × 3.0
7.5 × 10⁻³ T
? A coaxial cable carries I in the center and I back in the outer shell. What’s B outside the cable?
The total current inside the loop is I − I = 0
0

**If the current isn’t spread evenly**, use I_{enclosed} = ∫J(r) 2πr dr.
**Maxwell’s addition:** a changing electric field also makes a magnetic field, just as a current does.
! If ∮B·dℓ = 0, B isn’t always 0. It only means that the **net** current through the loop is zero.
: Ampère’s law | Relates the field around a closed loop to the current through it.
: Solenoid | A long coil of wire with a nearly uniform field inside.
: Amperian loop | An imaginary closed path used with Ampère’s law.
`;
