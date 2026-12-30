export default String.raw`
q 12.1 | A bar magnet is cut in half across its middle. What do you get?
+ Two magnets, each with a north and a south pole
- One north pole and one south pole
- Two pieces with no magnetism
- Two north poles
= Magnetic poles always come in pairs.

q 12.2 | An electron moves in a direction parallel to a uniform magnetic field. What is the magnetic force on it?
+ Zero
- Along the field
- Against the field
- At a right angle to the field
= F = qvB sin θ, and sin 0° = 0.

q 12.2 | A proton moves in a circle of radius r in a magnetic field. Its speed is doubled. What is the new radius?
+ 2r
- r
- r/2
- 4r
= r = mv/(qB), so the radius is proportional to speed.

q 12.2 | A positive charge moves to the right in a field that points into the page. Which way is the force?
+ Toward the top of the page
- Toward the bottom of the page
- Out of the page
- To the left
= Point your fingers right and curl them into the page. Your thumb points up the page.

q 12.3 | Two long parallel wires carry currents in opposite directions. What do they do?
+ Repel each other
- Attract each other
- Nothing, because wires are neutral
- Turn to become perpendicular
= Parallel wires with opposite currents repel. With currents in the same direction, they attract.

q 12.4 | A loop sits at rest in a strong, constant magnetic field. What is the induced current?
+ Zero, because the flux isn’t changing
- Large, because the field is strong
- Clockwise
- Counterclockwise
= Only a changing flux induces an emf.

f 12.3, 12.4 | A bar on rails (Mathematical Routines)
A metal bar of length ℓ slides to the right at a constant speed v on two level metal rails joined at the left by a resistor R. A uniform field B points into the page. The bar and rails have no resistance or friction.

a 2 | Derive an expression for the current in the resistor.
* ε = Bℓv
* I = Bℓv/R
= The area grows by ℓv each second, so ε = Bℓv. I = ε/R = Bℓv/R.
a 2 | Is the current clockwise or counterclockwise? Justify.
* Counterclockwise
* Flux into the page grows, so the induced field points out of the page
= Counterclockwise. The flux into the page grows, so by Lenz’s law the induced field points out of the page inside the loop, which needs a counterclockwise current.
a 2 | Derive an expression for the outside force needed to keep the bar moving at speed v.
* F = IℓB
* F = B²ℓ²v/R
= The magnetic force on the bar is IℓB, to the left. At constant speed, the outside force is equal and to the right: F = (Bℓv/R)ℓB = B²ℓ²v/R.
a 2 | Show that the power of the outside force equals the power in the resistor.
* Fv = B²ℓ²v²/R
* I²R = B²ℓ²v²/R
= Fv = B²ℓ²v²/R, and I²R = (Bℓv/R)²R = B²ℓ²v²/R. They’re equal, so energy is conserved.

f 12.2 | A proton in a circle (Mathematical Routines)
A proton moves at 3.0 × 10⁶ m/s at a right angle to a 0.50 T magnetic field. (m = 1.67 × 10⁻²⁷ kg, e = 1.6 × 10⁻¹⁹ C)
a 1 | Calculate the magnetic force on the proton.
~ 1.6*3*0.5 = 2.4
* 2.4 × 10⁻¹³ N
= F = qvB = (1.6 × 10⁻¹⁹)(3.0 × 10⁶)(0.50) = 2.4 × 10⁻¹³ N.
a 1 | Calculate the radius of its path.
~ 1.67e-27*3e6/(1.6e-19*0.5)*100 = 6.26
* 6.3 cm
= qvB = mv²/r, so r = mv/qB = 0.063 m.
a 1 | Explain why the proton’s speed doesn’t change.
* The force is always at a right angle to the motion, so it does no work
= The magnetic force is always at a right angle to the velocity. It does no work.
a 1 | An electron enters at the same velocity. Compare its path with the proton’s.
* It curves the other way, in a much smaller circle
= Its charge is negative, so it curves the other way. Its mass is much smaller, so its circle is much smaller.

f 12.2 | Going straight through (Qualitative/Quantitative Translation)
Charged particles move to the right between two plates. The electric field E points down the page. A magnetic field B is added so that some particles go straight.
a 1 | Determine the direction of B for a positive particle to go straight.
* Into the page
= The electric force is down, so the magnetic force must be up. For motion to the right, B must point into the page.
a 1 | Derive the speed of the particles that go straight.
* v = E/B
= qE = qvB, so v = E/B.
a 1 | A negative particle enters at the same speed. Predict its path, and explain.
* Straight, because both forces flip
= It also goes straight. Both forces change direction, so they still balance.
a 1 | A positive particle enters faster than this. Predict which way it bends.
* Up, because the magnetic force is now larger
= The magnetic force grows with speed and the electric force doesn’t. So it bends up.

f 12.3 | Force on a wire (Experimental Design and Analysis)
Students put a magnet on a scale. A stiff wire, held by a stand, passes between its poles. They change the current and read the scale.
@table Current (A) | Change in scale reading (mN)
1.0 | 2.1
2.0 | 4.0
3.0 | 6.1
4.0 | 8.0

a 1 | Explain why the scale reading changes, although the wire doesn’t touch the magnet.
* The magnet pushes the wire, and the wire pushes back on the magnet
= The magnet puts a force on the current. By Newton’s third law the wire puts an equal and opposite force on the magnet.
a 2 | The wire is 5.0 cm long inside the field. Use the data to calculate the magnetic field.
~ (8-2.1)/3 = 1.967
~ 1.967e-3/0.05 = 0.0393
* Slope of about 2.0 mN/A
* 0.040 T
= F = BIL, so the slope is BL = 2.0 × 10⁻³ N/A. B = 2.0 × 10⁻³/0.050 = 0.040 T.
a 1 | State what happens when the current is reversed.
* The change has the same size and the opposite sign
= The force reverses, so the reading changes by the same amount in the other direction.
a 1 | The wire isn’t quite at a right angle to the field. State the effect on the calculated B.
* Too small, because F = BIL sin θ
= The force is smaller, so the calculated field is too small.

f 12.1, 12.3 | Two parallel wires (Mathematical Routines)
Two long parallel wires 0.040 m apart carry 5.0 A and 8.0 A in the same direction. (μ₀/2π = 2.0 × 10⁻⁷ T·m/A)
a 1 | Calculate the magnetic field of the 5.0 A wire at the other wire.
~ 2e-7*5/0.04*1e5 = 2.5
* 2.5 × 10⁻⁵ T
= B = μ₀I/2πr = (2.0 × 10⁻⁷)(5.0)/0.040 = 2.5 × 10⁻⁵ T.
a 1 | Calculate the force on each meter of the 8.0 A wire, and state whether the wires attract or repel.
~ 8*2.5e-5*1e4 = 2
* 2.0 × 10⁻⁴ N/m; they attract
= F/L = IB = (8.0)(2.5 × 10⁻⁵) = 2.0 × 10⁻⁴ N/m. Currents in the same direction attract.
a 1 | Compare the force on each meter of the 5.0 A wire.
* The same size, in the opposite direction
= It’s equal and opposite, by Newton’s third law.
a 1 | Find the net field halfway between the wires.
~ 2e-7*(8-5)/0.02*1e5 = 3
* 3.0 × 10⁻⁵ T
= The two fields point in opposite directions there: (2.0 × 10⁻⁷)(8.0 − 5.0)/0.020 = 3.0 × 10⁻⁵ T.

f 12.4 | A changing field (Translation Between Representations)
A coil of 50 turns has an area of 0.020 m² and faces a magnetic field that changes as in the graph.
@grid Time (s) | Magnetic field (T)
Field: 0,0 2,0.4 5,0.4 6,0

a 1 | Calculate the size of the emf from t = 0 to t = 2 s.
~ 50*0.02*0.4/2 = 0.2
* 0.20 V
= ε = NAΔB/Δt = (50)(0.020)(0.4/2) = 0.20 V.
a 1 | State the emf from t = 2 s to t = 5 s, and explain.
* Zero, because the flux doesn’t change
= It’s zero. The field is large, but it’s constant.
a 1 | Compare the emf from t = 5 s to t = 6 s with the first one.
~ 50*0.02*0.4/1 = 0.4
* Twice as large (0.40 V) and in the opposite direction
= The field changes by the same amount in half the time, and in the other direction: 0.40 V, opposite.
a 1 | The coil is turned so that its face is parallel to the field. State the emf, and explain.
* Zero, because no field passes through it
= It’s zero. The flux through the coil is zero all the time.

f 12.4, 12.3 | A magnet falls through a pipe (Qualitative/Quantitative Translation)
A strong magnet falls through a copper pipe. Copper isn’t attracted to magnets.
a 1 | Explain why currents flow in the pipe.
* The moving magnet changes the flux through each ring of the pipe
= As the magnet passes, the magnetic flux through each ring of copper changes, which induces an emf and a current.
a 1 | Describe the force of these currents on the magnet, and explain with Lenz’s law.
* Upward, against its motion
= The currents oppose the change that makes them, so they push up on the falling magnet.
a 1 | The magnet soon falls at a constant speed. Describe the forces on it and the changes in energy.
* The upward force equals the weight; potential energy becomes thermal energy
= The magnetic force equals the weight. Gravitational potential energy turns into thermal energy in the copper.
a 1 | A slit is cut along the whole length of the pipe. Predict the effect on the fall.
* It falls faster, because current can’t flow around the ring
= The slit breaks the rings, so the currents are much smaller, and the magnet falls faster.

f 12.4, 12.3 | A loop enters a field (Mathematical Routines)
A square loop of side 0.10 m and resistance 0.20 Ω moves at 3.0 m/s into a 0.50 T field that points into the page.
a 1 | Calculate the emf while it enters.
~ 0.5*0.1*3 = 0.15
* 0.15 V
= ε = BLv = (0.50)(0.10)(3.0) = 0.15 V.
a 1 | Calculate the current, and give its direction.
~ 0.15/0.2 = 0.75
* 0.75 A, counterclockwise
= I = 0.15/0.20 = 0.75 A. The flux into the page grows, so the current makes a field out of the page: counterclockwise.
a 1 | Calculate the force needed to keep the loop moving at constant speed.
~ 0.75*0.1*0.5 = 0.0375
* 0.038 N
= F = BIL = (0.50)(0.75)(0.10) = 0.0375 N.
a 1 | Show that the power of this force equals the power in the resistor.
~ 0.0375*3 = 0.1125
~ 0.75*0.75*0.2 = 0.1125
* 0.11 W for both
= Fv = (0.0375)(3.0) = 0.11 W. I²R = (0.75²)(0.20) = 0.11 W.
a 1 | State the current when the whole loop is inside the field.
* Zero, because the flux is constant
= It’s zero. The flux no longer changes.

f 12.1 | Magnets from the inside (Qualitative/Quantitative Translation)
A steel nail is stroked with a magnet and becomes a magnet itself.
a 1 | Explain this in terms of domains.
* The domains line up in one direction
= Each domain is a small region that acts like a magnet. The stroking lines them up, so their fields add.
a 1 | The nail is cut in half. Describe the two pieces.
* Two smaller magnets, each with a north and a south pole
= Each piece is a complete magnet with two poles. Single poles don’t exist.
a 1 | The nail is heated until it glows. Predict the effect, and explain.
* It loses its magnetism, because the domains get mixed up
= Thermal motion disturbs the alignment, so the nail stops being a magnet.
a 1 | Describe the Earth’s field near its surface, and explain why the north end of a compass points north.
* The field points north, and the compass lines up with it
= The Earth acts like a big magnet with a magnetic south pole near the geographic North Pole. The field points north, and the needle lines up with it.

f 12.2, 12.1 | Which way does it bend? (Translation Between Representations)
A long straight wire on a table carries current to the north. A positive ion moves north, parallel to the wire and just to its east.
a 1 | Determine the direction of the wire’s field at the ion.
* Down, into the table
= By the right-hand rule, with the thumb north, the field to the east of the wire points down.
a 1 | Determine the direction of the force on the ion.
* West, toward the wire
= Velocity north and field down give a force to the west, toward the wire.
a 1 | The ion moves away from the wire instead, to the east. Determine the direction of the force.
* North
= Velocity east and field down give a force to the north.
a 1 | The ion is at rest. State the magnetic force on it.
* Zero
= It’s zero, because F = qvB and v = 0.

f 12.4 | A generator (Qualitative/Quantitative Translation)
A coil of N turns and area A turns at a steady rate in a uniform field B.
a 1 | State the position of the coil when the flux is greatest, and the emf at that moment.
* When its face is at a right angle to the field; the emf is zero
= The flux is greatest when the field goes straight through the coil. At that moment it isn’t changing, so the emf is zero.
a 1 | The coil turns twice as fast. Determine the factors for the greatest flux and the greatest emf.
* The flux is the same; the emf doubles
= The greatest flux, BA, doesn’t change. It changes twice as fast, so the emf doubles.
a 1 | Name two other ways to raise the emf.
* More turns, a stronger field or a larger area
= Use more turns, and a stronger magnet.
a 1 | A lamp is connected to the generator. Explain why it becomes harder to turn.
* The induced current feels a force against the motion
= Current now flows in the coil. The field puts a force on it that opposes the turning, so more work is needed. That work becomes the lamp’s energy.
`;
