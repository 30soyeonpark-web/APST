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
`;
