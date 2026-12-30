export default String.raw`
q 8.1 | Charges +q and +4q are a distance d apart. Where on the line between them is the net force on a third charge zero?
+ d/3 from the +q charge
- d/2 from each
- d/5 from the +q charge
- d/3 from the +4q charge
= q/x² = 4q/(d − x)² gives d − x = 2x, so x = d/3 from +q.

q 8.4 | What is the electric field at the center of a uniformly charged ring?
+ Zero
- kQ/R²
- 2kQ/(πR²)
- It can’t be found
= Every piece of the ring has an opposite piece whose field cancels it.

q 8.5 | A closed box is in a uniform electric field and has no charge inside. What is the net flux through it?
+ Zero
- EA
- 2EA
- 6EA
= Every field line that enters also leaves, so the net flux is zero.

q 8.6 | A charge Q is at the center of a cube. What is the flux through one face?
+ Q/(6ε₀)
- Q/ε₀
- Q/(4ε₀)
- 6Q/ε₀
= The total flux is Q/ε₀. By symmetry, each of the six faces gets a sixth.

q 8.6 | How does the electric field of a very long line of charge depend on distance r?
+ It’s proportional to 1/r
- It’s proportional to 1/r²
- It’s constant
- It’s proportional to r
= Gauss’s law with a cylinder gives E = λ/(2πε₀r).

q 8.6 | A solid insulating sphere has charge spread evenly through it. Where is the field largest?
+ At its surface
- At its center
- Halfway to the surface
- Far away
= Inside, E grows with r. Outside, it falls as 1/r². So the largest value is at the surface.

f 8.6 | A sphere inside a shell (Mathematical Routines)
A solid insulating sphere of radius a has charge +Q spread evenly through its volume. It’s at the center of a conducting shell with inner radius b and outer radius c. The shell has a net charge of −3Q.

a 2 | Use Gauss’s law to derive E for r < a.
* Charge enclosed is Q(r³/a³)
* E = Qr/(4πε₀a³)
= E(4πr²) = Q(r³/a³)/ε₀, so E = Qr/(4πε₀a³), pointing outward.
a 1 | Write E for a < r < b.
* E = Q/(4πε₀r²)
= The enclosed charge is Q, so E = Q/(4πε₀r²), outward.
a 2 | Find the charge on the inner and outer surfaces of the shell. Justify.
* E = 0 in the conductor, so the inner surface has −Q
* Outer: −3Q − (−Q) = −2Q
= E is zero inside the metal, so a Gaussian surface there encloses no net charge. The inner surface has −Q. The rest, −2Q, is on the outer surface.
a 2 | Find the size and direction of E for r > c.
* Net charge is −2Q
* 2Q/(4πε₀r²), inward
= The enclosed charge is Q − 3Q = −2Q. E = 2Q/(4πε₀r²) = Q/(2πε₀r²), pointing inward.

f 8.4 | A charged rod (Mathematical Routines)
A thin rod of length L with uniform charge Q lies along the x axis from x = 0 to x = L. Point P is on the axis at a distance d beyond the right end.
a 1 | Write an expression for the field dE at P from a small piece dx at position x.
* dE = kλ dx/(L + d − x)², with λ = Q/L
= dE = k dq/r² = k(Q/L)dx/(L + d − x)².
a 2 | Integrate it to derive the field at P.
* Limits from 0 to L
* E = kQ/(d(L + d))
= E = k(Q/L)[1/(L + d − x)]₀^{L} = k(Q/L)(1/d − 1/(L + d)) = kQ/(d(L + d)).
a 1 | Show what this becomes when d is much larger than L.
* kQ/d², as for a point charge
= Then L + d ≈ d, so E ≈ kQ/d², the field of a point charge.
a 1 | Calculate E for Q = 4.0 nC, L = 0.10 m and d = 0.10 m.
~ 9e9*4e-9/(0.1*0.2) = 1800
* 1,800 N/C
= (9.0 × 10⁹)(4.0 × 10⁻⁹)/((0.10)(0.20)) = 1,800 N/C.

f 8.4 | A half ring (Mathematical Routines)
A thin wire with uniform charge +Q is bent into a half circle of radius R above the x axis, centered at the origin.
a 1 | State the direction of the field at the origin, and explain by symmetry.
* −y, because the x parts cancel
= It points in the −y direction, away from the wire. The x parts from the left and right halves cancel.
a 2 | Derive its size.
~ 2/pi = 0.637
* dE_y = kλ sin θ dθ/R with λ = Q/(πR)
* E = 2kQ/(πR²)
= E = ∫₀^{π} (kλ/R) sin θ dθ = 2kλ/R. With λ = Q/(πR), E = 2kQ/(πR²).
a 1 | The other half is added with the same charge. State the field at the center.
* Zero
= It’s zero. The two halves cancel.
a 1 | The other half has a charge of −Q instead. State the field at the center.
* 4kQ/(πR²), in the −y direction
= The two fields add: 4kQ/(πR²) in the −y direction.

f 8.6, 8.5 | A solid ball of charge (Mathematical Routines)
An insulating ball of radius R has a charge density ρ = br, where b is a constant and r is the distance from the center.
a 1 | Derive the total charge.
* Q = πbR⁴
= Q = ∫₀^{R} br(4πr²)dr = πbR⁴.
a 2 | Use Gauss’s law to derive the field for r < R.
* E(4πr²) = πbr⁴/ε₀
* E = br²/(4ε₀)
= The charge inside r is πbr⁴. So E(4πr²) = πbr⁴/ε₀ and E = br²/(4ε₀).
a 1 | Derive the field for r > R.
* E = bR⁴/(4ε₀r²)
= E(4πr²) = πbR⁴/ε₀, so E = bR⁴/(4ε₀r²).
a 1 | Show that the two results agree at r = R.
* Both give bR²/(4ε₀)
= Both give bR²/(4ε₀).

f 8.6, 8.4 | A long charged cylinder (Qualitative/Quantitative Translation)
A very long solid insulating cylinder of radius R has a uniform charge density ρ.
a 1 | Describe the best Gaussian surface, and explain why the ends don’t matter.
* A cylinder on the same axis; the field is parallel to the ends
= Use a cylinder on the same axis. The field points straight out from the axis, so no flux passes through the flat ends.
a 2 | Derive the field inside and outside.
* Inside: ρr/(2ε₀)
* Outside: ρR²/(2ε₀r)
= Inside: E(2πrL) = ρπr²L/ε₀, so E = ρr/(2ε₀). Outside: E(2πrL) = ρπR²L/ε₀, so E = ρR²/(2ε₀r).
a 1 | Describe the graph of E against r.
* A straight line up to R, then a curve that falls as 1/r
= It rises in a straight line from zero to r = R and then falls as 1/r.
a 1 | Explain why Gauss’s law isn’t useful for finding the field of a short cylinder.
* There’s no symmetry that makes E constant on a surface
= The law is still true. But near the ends the field isn’t constant on any simple surface, so it can’t be taken out of the integral.

f 8.5, 8.6 | Flux through a cube (Mathematical Routines)
A cube has sides of 0.20 m. The field is **E** = (300x)î (in N/C, x in m). The cube lies between x = 0 and x = 0.20 m.
a 1 | Calculate the flux through the face at x = 0.20 m.
~ 300*0.2*0.04 = 2.4
* 2.4 N·m²/C
= E = 60 N/C, and Φ = (60)(0.040) = 2.4 N·m²/C.
a 1 | State the flux through the face at x = 0 and through the four side faces.
* Zero for all of them
= At x = 0 the field is zero. On the side faces the field is parallel to the surface. All are zero.
a 1 | Calculate the charge inside the cube.
~ 2.4*8.85 = 21.2
* 2.1 × 10⁻¹¹ C
= Q = ε₀Φ = (8.85 × 10⁻¹²)(2.4) = 2.1 × 10⁻¹¹ C.
a 1 | A point charge is put just outside the cube. State the effect on the total flux, and explain.
* None, because its lines enter and leave
= There’s none. Every field line that enters the cube also leaves it.

f 8.6, 8.4 | Two charged sheets (Qualitative/Quantitative Translation)
Two very large parallel sheets have charges per area of +σ and +2σ.
a 1 | Use Gauss’s law to derive the field of one large sheet with charge density σ.
* E = σ/(2ε₀)
= A small box through the sheet gives 2EA = σA/ε₀, so E = σ/(2ε₀).
a 1 | Derive the field between the sheets, with its direction.
~ 1-0.5 = 0.5
* σ/(2ε₀), toward the +σ sheet
= The fields point in opposite directions: 2σ/(2ε₀) − σ/(2ε₀) = σ/(2ε₀), toward the +σ sheet.
a 1 | Derive the field outside the sheets.
~ 1.5 = 1.5
* 3σ/(2ε₀), away from them
= The fields add: 3σ/(2ε₀), pointing away from the sheets.
a 1 | Explain why the field of a large sheet doesn’t get weaker with distance.
* From farther away more of the sheet contributes along the same direction
= Each part of the sheet gives a weaker field from farther away. But the pulls are then more nearly in one direction, and the two effects cancel.

f 8.1, 8.3 | Three charges in a triangle (Mathematical Routines)
Three charges of +2.0 μC are at the corners of a triangle with equal sides of 0.30 m. (k = 9.0 × 10⁹ N·m²/C²)
a 1 | Calculate the force between two of them.
~ 9e9*4e-12/0.09 = 0.4
* 0.40 N
= F = (9.0 × 10⁹)(2.0 × 10⁻⁶)²/0.090 = 0.40 N.
a 1 | Calculate the net force on one of them, with its direction.
~ 2*0.4*cos(30) = 0.693
* 0.69 N, away from the center
= The two forces are 60° apart: 2(0.40) cos 30° = 0.69 N, straight away from the center.
a 1 | State the electric field at the center of the triangle.
* Zero
= It’s zero, by symmetry.
a 1 | Calculate the charge that must be put at the center so that every charge has no net force.
~ -2/sqrt(3) = -1.155
* −1.2 μC
= The distance to the center is 0.30/√3 = 0.173 m. kqQ/0.030 = 0.693 N gives Q = 1.15 μC, and it must be negative.

f 8.3, 8.1 | An electron between plates (Mathematical Routines)
An electron enters the space between two charged plates at v₀ = 6.0 × 10⁶ m/s, parallel to them. The field is E = 1,000 N/C and the plates are 0.060 m long. (e/m = 1.76 × 10¹¹ C/kg)
a 1 | Calculate its acceleration.
~ 1.76e11*1000/1e14 = 1.76
* 1.8 × 10¹⁴ m/s²
= a = eE/m = (1.76 × 10¹¹)(1,000) = 1.76 × 10¹⁴ m/s².
a 1 | Calculate the sideways distance that it moves while between the plates.
~ 0.5*1.76e14*1e-16*1000 = 8.8
* 8.8 mm
= t = 0.060/(6.0 × 10⁶) = 1.0 × 10⁻⁸ s. y = ½at² = 8.8 × 10⁻³ m.
a 1 | Describe its path between the plates and after them.
* A parabola, then a straight line
= It’s a parabola between the plates and a straight line after them.
a 1 | State whether it moves toward the positive or the negative plate.
* The positive one
= Toward the positive plate, because its charge is negative.

f 8.1, 8.2 | Two balls on strings (Experimental Design and Analysis)
Two identical light balls of mass m hang from one point on strings of length L. They get equal charges and push apart until each string makes an angle θ with the vertical.
a 2 | Derive the charge on each ball in terms of m, L, θ, g and k.
* tan θ = F/(mg)
* q = 2L sin θ·√(mg tan θ/k)
= The electric force is F = mg tan θ, and the distance is 2L sin θ. So q = 2L sin θ·√(mg tan θ/k).
a 1 | List the measurements needed, and a tool for each.
* Mass with a scale, string length with a ruler, and the angle with a protractor or photo
= The mass with a scale, the length with a ruler, and the angle with a protractor or a photo.
a 1 | The angle slowly gets smaller during the experiment. Explain why.
* Charge leaks into the air
= Charge leaks away into the air, especially on a humid day, so the force falls.
a 1 | Describe a way to be sure that the balls have equal charges.
* Charge one, and then touch the two identical balls together
= Charge one of them and touch them together. Identical metal-coated balls share the charge equally.
`;
