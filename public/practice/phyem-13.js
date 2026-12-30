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

f 13.1, 13.2 | A loop beside a wire (Mathematical Routines)
A long straight wire carries a current I. A rectangular loop of width w and length L lies in the same plane. Its near side is parallel to the wire at a distance a.
a 2 | Derive the magnetic flux through the loop.
* dΦ = (μ₀I/(2πr))L dr from a to a + w
* Φ = (μ₀IL/(2π)) ln((a + w)/a)
= Φ = ∫ₐ^{a+w} (μ₀I/(2πr))L dr = (μ₀IL/(2π)) ln((a + w)/a).
a 1 | The current is I = I₀ − bt. Derive the size of the emf in the loop.
* (μ₀bL/(2π)) ln((a + w)/a)
= ε = −dΦ/dt, and dI/dt = −b. So the size is (μ₀bL/(2π)) ln((a + w)/a).
a 1 | State the direction of the induced current relative to the wire’s current in the near side of the loop.
* The same direction
= The flux falls, so the loop tries to keep it up. Its near side carries current in the same direction as the wire.
a 1 | The current is steady and the loop moves along the wire, parallel to it. State the emf.
* Zero, because the flux doesn’t change
= It’s zero. The distance to the wire, and so the flux, doesn’t change.

f 13.5, 13.4 | An LR circuit (Mathematical Routines)
A 12 V battery, a 6.0 Ω resistor, a 3.0 H inductor and a switch are in series. The switch closes at t = 0.
a 1 | Write the differential equation for the current.
* ε − IR − L dI/dt = 0
= ε − IR − L(dI/dt) = 0.
a 1 | Calculate dI/dt just after the switch closes.
~ 12/3 = 4
* 4.0 A/s
= I = 0 at first, so dI/dt = ε/L = 12/3.0 = 4.0 A/s.
a 1 | Calculate the final current and the time constant.
~ 12/6 = 2
~ 3/6 = 0.5
* 2.0 A and 0.50 s
= I = ε/R = 2.0 A, and τ = L/R = 0.50 s.
a 1 | Calculate the energy stored in the inductor after a long time.
~ 0.5*3*4 = 6
* 6.0 J
= U = ½LI² = ½(3.0)(2.0²) = 6.0 J.
a 1 | Explain why a spark can jump when the switch is opened.
* The current falls very fast, which makes a very large emf
= The current is forced to zero in a very short time. L(dI/dt) is then very large, and it drives current across the gap.

f 13.6, 13.4 | An LC circuit (Mathematical Routines)
A 40 μF capacitor charged to 50 V is connected at t = 0 to a 0.10 H inductor. The resistance is zero.
a 1 | Write the differential equation for the charge q.
* d²q/dt² = −q/(LC)
= The loop rule gives L(d²q/dt²) + q/C = 0, so d²q/dt² = −q/(LC).
a 1 | Calculate the angular frequency.
~ 1/sqrt(0.1*40e-6) = 500
* 500 rad/s
= ω = 1/√(LC) = 1/√((0.10)(40 × 10⁻⁶)) = 500 rad/s.
a 1 | Calculate the greatest current.
~ 40e-6*50*500 = 1
* 1.0 A
= I = Qω = (40 × 10⁻⁶)(50)(500) = 1.0 A.
a 1 | Calculate the first time when all of the energy is in the inductor.
~ pi/2/500*1000 = 3.14
* 3.1 ms
= That’s a quarter of a period: t = (π/2)/ω = 3.1 × 10⁻³ s.
a 1 | Name the mechanical system that this is like, and match q and L with its quantities.
* A block on a spring: q is like x, and L is like m
= It’s like a block on a spring. Charge matches position, inductance matches mass and 1/C matches k.

f 13.4 | The inductance of a solenoid (Qualitative/Quantitative Translation)
A solenoid has N turns, a length ℓ and a cross-section area A.
a 2 | Derive its inductance.
* B = μ₀NI/ℓ and Φ = NBA
* L = μ₀N²A/ℓ
= The total flux is NBA = N(μ₀NI/ℓ)A, so L = μ₀N²A/ℓ.
a 1 | The number of turns is doubled with the same length. State the factor for L.
~ 2*2 = 4
* 4
= L depends on N², so 4.
a 1 | Show that the energy per volume of the field is B²/(2μ₀).
* U = ½LI² divided by Aℓ
= U = ½(μ₀N²A/ℓ)I², with I = Bℓ/(μ₀N). So U = B²Aℓ/(2μ₀), and U/(Aℓ) = B²/(2μ₀).
a 1 | An iron core is put inside. State the effect on L, and explain.
* It rises a lot, because iron’s domains add to the field
= L gets much larger. The domains of the iron line up and make the field much stronger.

f 13.3, 13.2 | A bar slides down rails (Mathematical Routines)
A bar of mass m and length L slides without friction down two rails tilted at an angle θ. The rails are joined at the top by a resistor R. A uniform field B points straight at a right angle to the plane of the rails.
a 1 | Derive the current when the bar’s speed is v.
* I = BLv/R
= ε = BLv, so I = BLv/R.
a 1 | Derive a differential equation for v.
* m dv/dt = mg sin θ − B²L²v/R
= The magnetic force BIL points up the rails: m(dv/dt) = mg sin θ − B²L²v/R.
a 1 | Derive the terminal speed.
* mgR sin θ/(B²L²)
= dv/dt = 0 gives v = mgR sin θ/(B²L²).
a 1 | Show that at this speed the power of gravity equals the power in the resistor.
* mgv sin θ = I²R
= I = mg sin θ/(BL). So I²R = (mg sin θ)²R/(B²L²) = mg sin θ·v, the power of gravity.
a 1 | The field’s direction is reversed. State the effect on the terminal speed.
* None
= There’s none. The current reverses too, so the force still points up the rails.

f 13.2, 13.5 | Data from an inductor (Translation Between Representations)
A current source changes the current in a 0.50 H coil (with no resistance) as in the graph.
@grid Time (s) | Current (A)
Current: 0,0 2,4 5,4 6,0

a 1 | Calculate the size of the voltage across the coil from t = 0 to t = 2 s.
~ 0.5*4/2 = 1
* 1.0 V
= V = L(dI/dt) = (0.50)(4/2) = 1.0 V.
a 1 | State the voltage from t = 2 s to t = 5 s.
* Zero
= It’s zero, because the current is constant.
a 1 | Calculate the size of the voltage from t = 5 s to t = 6 s, and compare its sign with the first one.
~ 0.5*4/1 = 2
* 2.0 V, opposite
= (0.50)(4/1) = 2.0 V, with the opposite sign.
a 1 | Calculate the energy stored at t = 3 s.
~ 0.5*0.5*16 = 4
* 4.0 J
= U = ½LI² = ½(0.50)(4²) = 4.0 J.
a 1 | Describe where this energy goes between 5 s and 6 s.
* Back to the source
= The coil gives it back to the circuit that drives it.
`;
