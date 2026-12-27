export default String.raw`
# 8.1 | Describe charge and calculate electric force
There are two kinds of **charge**: positive and negative. **Like charges repel. Opposite charges attract.** Charge comes in whole numbers of e = 1.6 × 10⁻¹⁹ C.
= F = k|q₁q₂| ÷ r² | Coulomb’s law, k = 9.0 × 10⁹ N·m²/C²
@fig 400 140 Opposites attract, and like charges repel
o 40 60 18 p +
o 150 60 18 b −
a 62 60 90 60 R
a 128 60 100 60 R
o 260 60 18 p +
o 350 60 18 p +
a 238 60 212 60 R
a 372 60 394 60 R
t 95 112 attract
t 305 112 repel
@table | Electric force | Gravity
Depends on | Charge | Mass
Direction | Attracts or repels | Only attracts
Distance | 1/r² | 1/r²
Strength between particles | Much stronger | Much weaker
? Two charges, +2.0 μC and −3.0 μC, are 0.30 m apart. Find the force. (1 μC = 10⁻⁶ C)
9.0 × 10⁹ × 2.0 × 10⁻⁶ × 3.0 × 10⁻⁶ ÷ 0.090
0.60 N, attraction

**With several charges**, find the force from each one, then add them **as vectors**.
? The distance between two charges triples. What happens to the force?
It becomes 1/9 as large

**Permittivity (ε)** tells how much a material weakens electric forces. For empty space, ε₀ = 8.85 × 10⁻¹² C²/(N·m²), and k = 1/(4πε₀).

## As vectors
Write each force in components with î and ĵ, then add. Use symmetry: parts that point opposite ways cancel.
? Charges +q sit at (−a, 0) and (a, 0). A charge +Q is at (0, a). Find the net force on Q.
Each is r = a√2 away, so each force is kqQ ÷ (2a²)
The x parts cancel. Each y part is F cos 45°
√2 kqQ ÷ (2a²), upward

! Don’t put the minus signs into Coulomb’s law. Find the size first, then decide the direction from attract or repel.
: Electric charge | The property of matter that causes electric forces, in coulombs.
: Coulomb’s law | The force between two point charges.
: Elementary charge | The charge of one proton, 1.6 × 10⁻¹⁹ C.

# 8.2 | Explain how objects become charged
**Charge is conserved.** It’s never made or destroyed, only moved. In solids, it’s the **electrons** that move.
@table | Conductor | Insulator
Electrons | Move freely | Stay in place
Extra charge | Spreads over the outer surface | Stays where it’s put
Examples | Metals | Rubber, glass, plastic
@table Method | What happens | Result
Friction | Rubbing moves electrons from one to the other | Opposite charges
Conduction | Charged object touches a neutral one | Same sign
Induction | Charged object comes near, no touching, while grounded | Opposite sign
@fig 400 200 Charging by induction
r 8 40 30 60 b −\−
e 90 70 34 34 w
t 74 74 +
t 106 74 −
t 66 134 1. bring\near
r 140 40 30 60 b −\−
e 222 70 34 34 w
t 206 74 +
a 240 100 252 134 R
t 268 154 −
t 210 140 2. ground:
t 210 156 electrons
t 210 172 leave
e 350 70 34 34 w
t 350 74 + +
t 346 134 3. ground off,\then rod: +

**Polarization** is when charges in a neutral object shift a little, so one side becomes slightly positive and the other slightly negative. That’s why a charged balloon sticks to a neutral wall.
? Two identical metal balls have charges of +6 μC and −2 μC. They touch and separate. Find the charge on each.
Total: +4 μC, shared equally
+2 μC each
? Why does a charged comb pick up neutral bits of paper?
The comb polarizes the paper. The opposite charge is closer, so attraction wins over repulsion.



! A neutral object isn’t empty of charge. It has **equal** positive and negative charge.
: Conservation of charge | The total charge of an isolated system never changes.
: Induction | Charging an object without touching it.
: Polarization | A shift of charge inside a neutral object.
: Grounding | Connecting to Earth, which can give or take electrons.

# 8.3 | Find and draw electric fields
An **electric field (E)** exists around every charge. It tells you the force on each coulomb at a point.
= E = F ÷ q | in N/C, which is the same as V/m
= E = k|q| ÷ r² | around a point charge
@fig 400 190 Field lines go from + to −
o 60 90 16 p +
a 60 72 60 26 K
a 60 108 60 154 K
a 42 90 8 90 K
a 78 90 118 90 K
a 72 78 100 50 K
a 72 102 100 130 K
a 48 78 24 50 K
a 48 102 24 130 K
o 180 90 16 p +
o 340 90 16 b −
a 198 90 320 90 K
p K 2 M194 80Q260 34 326 80
p K 2 M194 100Q260 146 326 100
p K 2 M188 76Q260 -10 332 76
p K 2 M188 104Q260 190 332 104
f K M264 52L254 47V57Z
f K M264 128L254 123V133Z
t 60 178 one charge
t 260 178 a dipole

**Field lines**
- point **away from +** and **toward −**
- show a stronger field where they’re closer together
- never cross
**The force** on a positive charge points along E. On a negative charge, it points the opposite way.
**Inside a conductor at rest**, the field is **zero**. Extra charge sits on the surface, and the field outside is at a right angle to it.
? Find the field 0.20 m from a +4.0 nC charge. (1 nC = 10⁻⁹ C)
9.0 × 10⁹ × 4.0 × 10⁻⁹ ÷ 0.040
900 N/C, away from the charge
? A −2.0 μC charge is placed there. Find the force.
2.0 × 10⁻⁶ × 900
0.0018 N, toward the +4.0 nC charge

**For more than one charge**, add the fields as vectors. Halfway between two equal positive charges, E = 0.

## The field of a dipole
? Charges +q and −q are at (0, +a) and (0, −a). Find the field on the x-axis at distance x.
Each field is kq ÷ (x² + a²). The x parts cancel, and the y parts add
2 × kq/(x² + a²) × a/√(x² + a²)
E = 2kqa ÷ (x² + a²)^{3/2}, pointing down (from + to −)

Far away, this falls as **1/x³**, faster than for one charge.

! The field exists even if no charge is there to feel it.
: Electric field | The electric force per unit of positive charge at a point.
: Field line | A line that shows the direction of the electric field.
: Electric dipole | Two equal and opposite charges a small distance apart.

# 8.4 | Integrate to find the field of a line, ring or arc
When charge is spread out, cut it into tiny pieces **dq**. Each makes a tiny field. Add them with an integral.
= dE = k dq ÷ r²
@table Charge spread over a… | Density | Tiny piece
Line | λ = Q/L (C/m) | dq = λ dx
Arc | λ = Q/(Rθ) | dq = λR dθ
Surface | σ = Q/A (C/m²) | dq = σ dA
Volume | ρ = Q/V (C/m³) | dq = ρ dV
@fig 400 200 A ring: sideways parts cancel, forward parts add
e 90 100 30 76 0
o 90 24 6 p
t 58 24 dq
d 90 100 380 100 K
l 90 24 250 100 S 2
o 250 100 5 K
a 256 100 340 100 R
a 254 104 306 132 G
a 254 96 306 68 G
t 344 90 total E
t 172 48 r
t 170 120 x
t 74 66 R
t 326 146 dE from below
@flow Field of a charge distribution
Draw it and pick a piece dq | write dq with λ, σ or ρ
Look for symmetry | which parts cancel?
Write only the part that stays | dE cos θ
Put everything in one variable | then integrate
Check | far away, it should look like kQ/r²
? Find the field on the axis of a ring (charge Q, radius R), a distance x from its center.
Every dq is at r = √(x² + R²), and cos θ = x/r
E = ∫k dq/r² × x/r = (kx/r³)∫dq
E = kQx ÷ (x² + R²)^{3/2}
? Find the field a distance d from the end of a rod (charge Q, length L), along its line.
E = ∫kλ dx/x² from d to d + L = kλ(1/d − 1/(d + L))
E = kQ ÷ (d(d + L))
? Find the field at the center of a half circle with charge Q and radius R.
Only the part toward the middle stays: E = ∫(kλR dθ/R²) sin θ from 0 to π = 2kλ/R
With λ = Q/(πR), E = 2kQ ÷ (πR²)

**At the center of a full ring**, E = 0. Every piece has an opposite one that cancels it.
! Don’t integrate dE without its **direction**. First decide which component survives.
! r is different for different pieces of a rod, so it stays inside the integral. For a ring or an arc, it’s the same and comes out.
: Linear charge density | Charge for each meter, λ.
: Surface charge density | Charge for each square meter, σ.
: Volume charge density | Charge for each cubic meter, ρ.

# 8.5 | Calculate electric flux through a surface
**Electric flux (Φ)** measures how much electric field passes through a surface. Think of it as the number of field lines that go through.
= Φ_{E} = E·A = EA cos θ | uniform field, flat surface
= Φ_{E} = ∫E·dA | in general, in N·m²/C
**A** is a vector at a right angle to the surface. For a closed surface, it points **outward**. θ is between E and A.
@fig 400 190 Turn the surface and the flux changes
e 70 80 14 50 y
a 14 56 130 56 R
a 14 80 130 80 R
a 14 104 130 104 R
t 70 160 θ = 0°: EA
p K 2 M180 116L200 130L238 48L218 34Z
a 150 60 262 60 R
a 150 84 262 84 R
a 150 108 262 108 R
t 208 160 between: EA cos θ
r 300 76 80 8 y
a 286 56 394 56 R
a 286 104 394 104 R
t 340 160 θ = 90°: 0
@table Closed surface | Net flux
Lines leaving | Positive
Lines entering | Negative
Same number in and out | Zero
? A 0.20 m² flat loop is in a 500 N/C field. The line at a right angle to it makes 60° with the field. Find the flux.
500 × 0.20 × cos 60°
50 N·m²/C
? A cube with sides of 0.10 m sits in a uniform 300 N/C field along x. Find the flux through the right face, the left face and the whole cube.
Right: +300 × 0.010 = +3.0. Left: −3.0. The other four: 0
Total: 0, because every line that enters also leaves
? The field is E = 4x î, and a square of side 1 m lies at x = 3 m, facing along x. Find the flux.
E is 12 N/C everywhere on it
12 N·m²/C

**If the field changes across the surface**, split the surface into thin strips and integrate.
! θ is measured from the line **at a right angle to** the surface, not from the surface itself.
: Electric flux | The amount of electric field passing through a surface.
: Area vector | A vector with the size of the area, at a right angle to it.

# 8.6 | Use Gauss’s law to find electric fields
**Gauss’s law:** the net flux through any **closed** surface depends only on the charge **inside** it.
= ∮E·dA = Q_{enclosed} ÷ ε₀ | ε₀ = 8.85 × 10⁻¹² C²/(N·m²)
It’s always true, but it’s only useful for finding E when there’s enough **symmetry** to take E out of the integral.
@flow Use Gauss’s law
Look at the symmetry | sphere, long cylinder or large flat sheet
Draw a Gaussian surface | through the point, so E is constant on it
Flux | E × (area where E passes straight through)
Charge inside | use λ, σ or ρ
Solve for E |
@fig 400 200 Choose a surface that matches the shape
o 66 84 26 p
o 66 84 54 0
t 66 160 sphere
t 66 178 A = 4πr²
r 194 14 12 136 p
r 160 44 80 76 0
t 200 172 long line
t 200 190 A = 2πrL
r 328 14 10 136 p
r 292 60 82 40 0
a 376 80 392 80 R
a 290 80 270 80 R
t 332 172 large sheet
t 332 190 A = 2 × face
@table Shape | Field outside
Point or sphere | E = kQ ÷ r² = Q ÷ (4πε₀r²)
Very long line | E = λ ÷ (2πε₀r)
Very large sheet | E = σ ÷ (2ε₀), the same at any distance
Two sheets, +σ and −σ | E = σ ÷ ε₀ between them, 0 outside
Surface of a conductor | E = σ ÷ ε₀

**Inside a solid insulating sphere** (charge Q spread evenly, radius R), only the charge within r counts:
= E = kQr ÷ R³ | for r < R
@graph Distance from center (in R) | Field (% of largest)
Inside: 0,0 1,100
~Outside: 1,100 1.25,64 1.5,44.4 2,25 2.5,16 3,11.1 4,6.25

**For a conducting sphere or a hollow shell**, E = 0 inside, because no charge is enclosed.
? Derive the field of a very long line of charge.
Cylinder of radius r and length L: flux is E(2πrL), and the ends have none
Charge inside is λL, so E(2πrL) = λL/ε₀
E = λ ÷ (2πε₀r)
? A sphere of radius R has ρ = br. Find E for r < R.
Q = ∫ρ dV = ∫br(4πr²) dr = πbr⁴
E(4πr²) = πbr⁴/ε₀
E = br² ÷ (4ε₀)
! Zero flux doesn’t mean E = 0. A cube in a uniform field has no net flux, but there’s a field everywhere on it.
! Charges **outside** the surface don’t change the net flux, but they do affect the field at each point.
: Gauss’s law | Net flux through a closed surface equals the charge inside divided by ε₀.
: Gaussian surface | An imaginary closed surface used with Gauss’s law.
`;
