export default String.raw`
q 13.1 | A square loop of side s has one side along the edge of a region where B = kx, with x measured from that side and B at a right angle to the loop. What is the flux?
+ ks³/2
- ks²
- ks³
- ks²/2
= Φ = ∫(kx)(s dx) from 0 to s = ks·s²/2 = ks³/2.

q 13.2 | The flux through a coil of 50 turns is Φ = 0.02t² (Wb) for each turn. What is the size of the emf at t = 3 s?
+ 6 V
- 0.12 V
- 9 V
- 3 V
= dΦ/dt = 0.04t = 0.12 V for each turn, and 50 × 0.12 = 6 V.

q 13.3 | A wire loop moves at constant speed, completely inside a uniform magnetic field. What is the induced current?
+ Zero
- Clockwise
- Counterclockwise
- It switches back and forth
= The flux through the loop isn’t changing.

q 13.4 | The current in an inductor is large and constant. What is the emf across it, if it has no resistance?
+ Zero
- Large
- LI
- LI²/2
= ε = −L dI/dt, and dI/dt = 0.

q 13.5 | In an LR circuit, the switch has just closed. What is the voltage across the inductor?
+ Equal to the battery’s emf
- Zero
- Half of the battery’s emf
- It depends on R
= The current is still zero, so there’s no IR drop. The whole emf is across the inductor.

q 13.6 | In an LC circuit, the capacitance is made 4 times as large. What happens to the period?
+ It doubles
- It becomes 4 times as long
- It’s halved
- It stays the same
= T = 2π√(LC), and √4 = 2.

f 13.2, 13.3 | A loop falls out of a field (Mathematical Routines)
A square wire loop with side s, mass m and resistance R falls straight down. Its upper part is in a uniform field B that points into the page. Its lower part is already below the field.

a 2 | Derive an expression for the current when the loop’s speed is v.
* ε = Bsv
* I = Bsv/R
= The area in the field shrinks by sv each second, so ε = Bsv and I = Bsv/R.
a 2 | Find the direction of the current. Justify.
* Clockwise
* Flux into the page is shrinking, so the induced field points into the page
= Clockwise. The flux into the page is shrinking, so the induced field points into the page inside the loop.
a 2 | Write a differential equation for the loop’s speed while its top is in the field.
* Magnetic force B²s²v/R, upward
* m dv/dt = mg − B²s²v/R
= The force on the top side is IsB = B²s²v/R, upward. So m dv/dt = mg − B²s²v/R.
a 2 | Find the terminal speed if the loop is tall enough. How would it change with thicker wire of the same metal, ignoring any change in mass?
* mgR/(B²s²)
* Thicker wire has less resistance, so it’s slower
= Setting dv/dt = 0 gives v = mgR/(B²s²). Thicker wire has a smaller R, so the terminal speed is lower.
`;
