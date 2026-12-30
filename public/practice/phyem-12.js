export default String.raw`
q 12.1 | What is the magnetic flux through any closed surface?
+ Zero
- μ₀I
- Q/ε₀
- It depends on the magnets inside
= Magnetic field lines are closed loops, so as many leave as enter.

q 12.2 | A proton and an alpha particle (4 times the mass, 2 times the charge) enter the same magnetic field with the same speed. How do their radii compare?
+ The alpha’s is 2 times as large
- The alpha’s is 4 times as large
- They’re equal
- The proton’s is 2 times as large
= r = mv/(qB). For the alpha, 4/2 = 2 times.

q 12.3 | A quarter-circle arc of radius R carries current I. What is the field it makes at its center?
+ μ₀I/(8R)
- μ₀I/(2R)
- μ₀I/(4R)
- μ₀I/(2πR)
= A full loop gives μ₀I/(2R), and a quarter gives a fourth of that.

q 12.4 | A solid wire carries current spread evenly. How does B depend on r inside the wire?
+ It’s proportional to r
- It’s proportional to 1/r
- It’s zero
- It’s proportional to 1/r²
= The enclosed current grows as r² and the loop’s length as r, so B ∝ r.

q 12.4 | A solenoid’s length and number of turns are both doubled, with the same current. What happens to the field inside?
+ It stays the same
- It doubles
- It becomes 4 times as large
- It’s halved
= B = μ₀nI, and n, turns per meter, doesn’t change.

q 12.3 | A rectangular loop with current lies near a long straight wire with current, in the same plane. Why is there a net force on it?
+ The field is stronger at the nearer side than at the farther side
- The field is uniform
- The loop has a net charge
- The forces on the top and bottom sides add up
= The near and far sides have opposite forces, but the nearer one is larger because B ∝ 1/r.

f 12.4 | A hollow pipe with current (Mathematical Routines)
A long hollow metal pipe has inner radius a and outer radius b. A current I is spread evenly through the metal.

a 1 | Find B for r < a.
* Zero, because no current is enclosed
= A loop with r < a encloses no current, so B = 0.
a 3 | Derive B for a < r < b.
* Enclosed current I(r² − a²)/(b² − a²)
* B(2πr) = μ₀I enclosed
* B = μ₀I(r² − a²)/[2πr(b² − a²)]
= The area inside the loop is π(r² − a²) out of π(b² − a²). B = μ₀I(r² − a²)/[2πr(b² − a²)].
a 1 | Find B for r > b.
* μ₀I/(2πr)
= All of the current is enclosed, so B = μ₀I/(2πr).
a 2 | Describe a graph of B against r.
* Zero until a, then rises to a largest value at b
* Falls as 1/r beyond b
= B is zero until r = a, rises along a curve to its largest value, μ₀I/(2πb), at r = b, then falls as 1/r.

f 12.3 | Field of a loop (Mathematical Routines)
A round loop of radius R carries a current I.
a 2 | Use the Biot–Savart law to derive the field at its center.
* dB = μ₀I dl/(4πR²), and all parts point the same way
* B = μ₀I/(2R)
= dB = (μ₀/4π)I dl/R². All pieces point along the axis, so B = (μ₀I/(4πR²))(2πR) = μ₀I/(2R).
a 1 | Calculate B for I = 5.0 A and R = 0.10 m.
~ 4*pi*1e-7*5/0.2*1e5 = 3.14
* 3.1 × 10⁻⁵ T
= (4π × 10⁻⁷)(5.0)/(0.20) = 3.1 × 10⁻⁵ T.
a 1 | Only a quarter of the loop is left, joined to straight wires that point at the center. Derive the field at the center.
~ 0.5/4 = 0.125
* μ₀I/(8R)
= The quarter gives ¼ of the loop’s field: μ₀I/(8R). The straight wires give none.
a 1 | Explain why the straight wires add nothing.
* The current is parallel to the line to the center, so the cross product is zero
= For them d**l** is parallel to **r**, so d**l** × **r** = 0.

f 12.4 | Inside a thick wire (Mathematical Routines)
A long solid wire of radius R carries a current I spread evenly over its area.
a 2 | Use Ampère’s law to derive the field at r < R.
* The current inside is I r²/R²
* B = μ₀Ir/(2πR²)
= B(2πr) = μ₀I(r²/R²), so B = μ₀Ir/(2πR²).
a 1 | Derive the field at r > R.
* B = μ₀I/(2πr)
= B(2πr) = μ₀I, so B = μ₀I/(2πr).
a 1 | Describe the graph of B against r, and state where B is greatest.
* A straight line up to R, then 1/r; greatest at R
= It rises in a straight line from zero to R and then falls as 1/r. It’s greatest at the surface.
a 1 | The current density is J = br instead. Derive the field at r < R.
~ 1/3 = 0.333
* B = μ₀br²/3
= The current inside is ∫₀^{r} (br)(2πr)dr = 2πbr³/3. So B(2πr) = μ₀(2πbr³/3) and B = μ₀br²/3.

f 12.4, 12.1 | A solenoid (Qualitative/Quantitative Translation)
A long solenoid has n turns per meter and carries a current I.
a 1 | Describe the Amperian loop used to find its field.
* A rectangle with one long side inside and the other outside
= Use a rectangle with one long side inside, along the axis, and the other outside, where the field is about zero.
a 1 | Derive the field inside.
* B = μ₀nI
= Only the inside part counts: BL = μ₀(nL)I, so B = μ₀nI.
a 1 | Calculate B for 800 turns, a length of 0.40 m and 3.0 A.
~ 4*pi*1e-7*2000*3*1000 = 7.54
* 7.5 mT
= n = 2,000 m⁻¹. B = (4π × 10⁻⁷)(2,000)(3.0) = 7.5 × 10⁻³ T.
a 1 | The solenoid is stretched to twice its length with the same turns. State the new field.
~ 7.54/2 = 3.77
* Half: 3.8 mT
= n is halved, so B is halved.
a 1 | Compare the field near the center of the axis with that near the inside wall.
* The same
= It’s the same. The field inside a long solenoid is uniform.

f 12.3, 12.1 | Force on a bent wire (Mathematical Routines)
A wire carries a current I in a uniform field B that points into the page. The wire has the shape of a half circle of radius R in the plane of the page.
a 2 | Integrate to derive the size of the total force on it.
* dF = IBR dθ, and only the parts along the symmetry axis add
* F = 2IRB
= dF = IB(R dθ), pointing along the radius. The sideways parts cancel: F = ∫₀^{π} IBR sin θ dθ = 2IRB.
a 1 | Compare this with the force on a straight wire between the same end points.
* The same: I(2R)B
= It’s the same, I(2R)B.
a 1 | The ends are joined by a straight wire, which makes a closed loop. State the total force on the loop.
* Zero
= It’s zero in a uniform field. The current in the straight part flows the other way, so its force cancels.
a 1 | The field is turned so that it lies in the plane of the loop. State what happens to the loop.
* It feels a torque and turns
= The total force is still zero, but there’s a torque that turns the loop.

f 12.2 | A mass spectrometer (Mathematical Routines)
Ions of charge +e are accelerated from rest through a voltage V. They then enter a field B at a right angle and move in a half circle.
a 1 | Derive their speed.
* v = √(2eV/m)
= eV = ½mv², so v = √(2eV/m).
a 1 | Derive the radius of the path.
* r = (1/B)√(2mV/e)
= r = mv/(eB) = (1/B)√(2mV/e).
a 1 | Two isotopes have masses of 20 u and 22 u. Determine the ratio of their radii.
~ sqrt(22/20) = 1.049
* 1.05
= r depends on √m: √(22/20) = 1.05.
a 1 | Some ions have a charge of +2e. Compare their radius with that of +e ions of the same mass.
~ sqrt(0.5) = 0.707
* 0.71 times
= r depends on 1/√q, so it’s 1/√2 = 0.71 times as large.

f 12.2, 12.1 | A helix (Qualitative/Quantitative Translation)
A proton moves at speed v in a uniform field B. Its velocity makes a 30° angle with the field.
a 1 | Describe its path.
* A helix around the field lines
= It moves in a helix: a circle at a right angle to the field combined with steady motion along it.
a 1 | Derive the time for one turn.
* T = 2πm/(eB)
= r = mv sin 30°/(eB), and T = 2πr/(v sin 30°) = 2πm/(eB).
a 1 | Derive how far it moves along the field in one turn.
* (2πmv cos 30°)/(eB)
= The speed along the field is v cos 30°, so the distance is (2πmv cos 30°)/(eB).
a 1 | State how the time for one turn changes if v is doubled.
* It doesn’t
= It stays the same. The speed cancels.

f 12.4, 12.3 | A coaxial cable (Mathematical Routines)
A long cable has a solid inner wire that carries a current I and a thin outer tube of radius b that carries I in the opposite direction.
a 1 | Derive the field between the wire and the tube.
* μ₀I/(2πr)
= Only the inner current is inside the loop: B = μ₀I/(2πr).
a 1 | State the field outside the cable, and explain.
* Zero, because the total current inside is zero
= It’s zero. The two currents cancel in Ampère’s law.
a 1 | The outer current is only I/2. Derive the field outside.
~ 1-0.5 = 0.5
* μ₀I/(4πr)
= The total current is I/2, so B = μ₀I/(4πr).
a 1 | Explain why TV cables have this shape.
* No field outside, so they don’t disturb other devices
= Their field outside is zero, so signals don’t leak out, and outside fields don’t disturb them.

f 12.3 | Testing the law for a wire (Experimental Design and Analysis)
Students measure the magnetic field at different distances from a long straight wire that carries 10 A.
@table 1/r (1/m) | B (μT)
10 | 21
20 | 41
50 | 99

a 1 | Explain why they plot B against 1/r.
* B = μ₀I/(2πr), so it gives a straight line
= The law says that B is proportional to 1/r, so the graph should be a straight line.
a 1 | Calculate the slope from the first and last rows.
~ (99-21)/40 = 1.95
* 1.95 μT·m
= (99 − 21)/(50 − 10) = 1.95 μT·m.
a 1 | Use the slope to calculate μ₀.
~ 2*pi*1.95e-6/10*1e6 = 1.225
* 1.2 × 10⁻⁶ T·m/A
= μ₀ = 2π(slope)/I = 2π(1.95 × 10⁻⁶)/10 = 1.2 × 10⁻⁶ T·m/A.
a 1 | The line meets the B axis at about 1.5 μT. Suggest a reason.
~ 21-19.5 = 1.5
* A steady background field, such as the Earth’s
= There may be a background field, such as part of the Earth’s, that wasn’t subtracted.
a 1 | Describe how to remove this effect.
* Read the sensor with no current and subtract (or reverse the current)
= Read the sensor with the current off, and subtract that value.

f 12.4, 12.3 | A graph of B (Translation Between Representations)
A long straight conductor of radius 2.0 mm carries a steady current. The graph shows the field at different distances from its axis.
@grid Distance from the axis (mm) | B (mT)
Field: 0,0 2,2 2.25,1.778 2.5,1.6 2.75,1.455 3,1.333 3.5,1.143 4,1 4.5,0.889 5,0.8 6,0.667 7,0.571 8,0.5
. 2 2 surface

a 1 | Calculate the current in the conductor.
~ 2e-3*2*pi*2e-3/(4*pi*1e-7) = 20
* 20 A
= At the surface B = μ₀I/(2πr), so I = (2.0 × 10⁻³)(2π)(2.0 × 10⁻³)/(4π × 10⁻⁷) = 20 A.
a 1 | Explain what the straight part of the graph shows about the current.
* It’s spread evenly over the area
= B grows in proportion to r, so the current inside grows as r². The current is spread evenly.
a 1 | Describe the graph if the conductor were a thin hollow tube of the same radius with the same current.
* Zero up to 2 mm, then the same curve
= It would be zero inside, jump to 2.0 mT at the surface and then follow the same curve.
a 1 | Use the graph to check that B falls as 1/r outside.
~ 2*2 = 4
~ 4*1 = 4
~ 8*0.5 = 4
* Br is 4 mT·mm at 2, 4 and 8 mm
= Br = 2 × 2 = 4 × 1 = 8 × 0.5 = 4 mT·mm, a constant.

f 12.1, 12.2 | Between two wires (Qualitative/Quantitative Translation)
Two long parallel wires a distance 2d apart carry the same current I in opposite directions.
a 1 | Derive the field halfway between them.
* μ₀I/(πd)
= Each gives μ₀I/(2πd), and they point the same way there. The total is μ₀I/(πd).
a 1 | State whether the wires attract or repel.
* They repel
= Currents in opposite directions repel.
a 1 | Derive the force on each meter of one wire.
* μ₀I²/(4πd)
= F/L = IB = I·μ₀I/(2π(2d)) = μ₀I²/(4πd).
a 1 | An electron is at rest halfway between them. State the magnetic force on it, and explain.
* Zero, because it isn’t moving
= It’s zero. A magnetic field puts a force only on moving charges.
`;
