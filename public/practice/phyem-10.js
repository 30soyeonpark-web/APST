export default String.raw`
q 10.1 | A hollow conducting sphere has a net charge of +Q, with nothing in the hollow part. Where is the charge?
+ All on the outer surface
- All on the inner surface
- Spread evenly through the metal
- Half on each surface
= A Gaussian surface in the metal has E = 0, so it encloses no charge. The inner surface has none.

q 10.1 | What is the direction of the electric field just outside a charged conductor at rest?
+ At a right angle to the surface
- Along the surface
- It depends on the shape
- There’s no field
= If the field had a part along the surface, charges there would move.

q 10.2 | Two metal spheres of radius R and 2R are joined by a long wire and charged. How do the fields at their surfaces compare?
+ The smaller sphere’s is 2 times as large
- The larger sphere’s is 2 times as large
- They’re equal
- The smaller sphere’s is 4 times as large
= They have the same V, and E = V/R, so half the radius gives twice the field.

q 10.3 | A parallel-plate capacitor stays connected to a battery while its plates are pulled twice as far apart. What happens to its energy?
+ It’s halved
- It doubles
- It stays the same
- It becomes a fourth
= C is halved and ΔV stays the same, so U = ½C(ΔV)² is halved.

q 10.4 | A dielectric is put into a capacitor that stays connected to a battery. What happens to the charge and the field between the plates?
+ Charge increases, field stays the same
- Both increase
- Charge stays the same, field decreases
- Both decrease
= ΔV and d don’t change, so E = ΔV/d stays the same. C grows, so Q = CΔV grows.

q 10.4 | Why does a dielectric lower the field in an isolated capacitor?
+ Its polarized molecules make a field in the opposite direction
- It conducts charge from one plate to the other
- It adds electrons to the plates
- It makes the plates move apart
= The molecules line up so that their own field points against the plates’ field.

f 10.3, 10.4 | A spherical capacitor (Mathematical Routines)
A capacitor is made of two thin conducting spherical shells with the same center. The inner one has radius a and charge +Q. The outer one has radius b and charge −Q.

a 1 | Use Gauss’s law to find E between the shells.
* E = Q/(4πε₀r²)
= A sphere of radius r encloses +Q, so E(4πr²) = Q/ε₀ and E = Q/(4πε₀r²).
a 2 | Derive an expression for the potential difference.
* ΔV = ∫E dr from a to b
* (Q/4πε₀)(1/a − 1/b)
= ΔV = ∫Q/(4πε₀r²) dr from a to b = (Q/4πε₀)(1/a − 1/b).
a 2 | Derive the capacitance.
* C = Q/ΔV
* 4πε₀ab/(b − a)
= C = Q/ΔV = 4πε₀/(1/a − 1/b) = 4πε₀ab/(b − a).
a 2 | The space is filled with a dielectric of constant κ while Q stays the same. How does the stored energy change? Justify.
* It’s divided by κ
* U = Q²/(2C), and C is κ times as large
= U = Q²/(2C). Q is constant and C becomes κC, so the energy is 1/κ of what it was.

f 10.1, 10.2 | A metal ball and its field (Qualitative/Quantitative Translation)
A solid metal ball of radius R has charge +Q and is far from everything else.
a 1 | State where the charge is, and explain.
* On the surface, because the charges push each other as far apart as possible
= It’s spread evenly on the outer surface. If there were a field inside, charges would keep moving until it was zero.
a 1 | Describe the graphs of E and V against r.
* E is zero inside and falls as 1/r² outside; V is constant inside and falls as 1/r outside
= E is zero up to R, jumps to kQ/R² and falls as 1/r². V is constant at kQ/R up to R and then falls as 1/r.
a 1 | Derive the field just outside the surface in terms of the charge per area σ.
* E = σ/ε₀
= E = kQ/R² with Q = 4πR²σ gives E = σ/ε₀.
a 1 | Explain why the field at the surface points straight out.
* Any part along the surface would move the charges
= A part along the surface would push charges sideways. In equilibrium there can’t be one.

f 10.2 | Two metal balls joined by a wire (Mathematical Routines)
A metal ball of radius 6.0 cm has a charge of +8.0 nC. It’s joined by a long thin wire to an uncharged metal ball of radius 2.0 cm.
a 1 | State what is equal for the two balls after the wire is connected.
* The potential
= The two balls are now one conductor, so they have the same potential.
a 2 | Calculate the final charge on each ball.
~ 8*6/8 = 6
* Q₁/6.0 = Q₂/2.0
* 6.0 nC and 2.0 nC
= kQ₁/R₁ = kQ₂/R₂, so Q₁ = 3Q₂. With a total of 8.0 nC, Q₁ = 6.0 nC and Q₂ = 2.0 nC.
a 1 | Determine which ball has the stronger field at its surface, and by what factor.
~ 6/2 = 3
* The small one, 3 times stronger
= E = V/R at the surface, so the small ball’s field is 3 times stronger.
a 1 | Explain why lightning rods have thin tips.
* The field is strongest where the curve is sharpest
= A sharp point has a small radius, so its field is very strong. Charge leaks into the air there.

f 10.3 | A capacitor in the shape of a cable (Mathematical Routines)
A long cable has an inner wire of radius a and an outer metal tube of radius b. The wire has a charge per length of +λ and the tube −λ.
a 1 | Use Gauss’s law to derive the field between them.
* E = λ/(2πε₀r)
= E(2πrL) = λL/ε₀, so E = λ/(2πε₀r).
a 1 | Derive the difference in potential.
* (λ/(2πε₀)) ln(b/a)
= ΔV = ∫ₐ^{b} E dr = (λ/(2πε₀)) ln(b/a).
a 1 | Derive the capacitance per length.
* 2πε₀/ln(b/a)
= C/L = λ/ΔV = 2πε₀/ln(b/a).
a 1 | Calculate it for b = 5.0a.
~ 2*pi*8.85/ln(5) = 34.55
* 35 pF/m
= 2π(8.85 × 10⁻¹²)/ln 5.0 = 3.5 × 10⁻¹¹ F/m.
a 1 | The space is filled with plastic, κ = 2.3. Calculate the new value.
~ 34.55*2.3 = 79.5
* 79 pF/m
= 34.5 × 2.3 = 79 pF/m.

f 10.3, 10.4 | A slab slides in (Qualitative/Quantitative Translation)
A parallel-plate capacitor has square plates of side L and a distance d. A battery of voltage V stays connected. A slab with dielectric constant κ fills the space up to a distance x.
a 2 | Derive the capacitance as a function of x.
* Two capacitors in parallel
* C = (ε₀L/d)(L + (κ − 1)x)
= The filled part is κε₀Lx/d and the empty part is ε₀L(L − x)/d. They’re in parallel: C = (ε₀L/d)(L + (κ − 1)x).
a 1 | State what happens to the charge on the plates as the slab slides in.
* It grows, because Q = CV and C grows
= C grows and V is constant, so more charge flows from the battery onto the plates.
a 1 | State what happens to the stored energy.
* It grows: U = ½CV²
= U = ½CV² grows with C.
a 1 | Predict whether the slab is pulled in or pushed out, and explain.
* Pulled in: charges on the plates attract the induced charges in the slab
= It’s pulled in. The field makes charges appear on the slab’s surfaces, and the plates attract them.

f 10.3 | Energy in the field (Mathematical Routines)
A capacitor has plates of area 0.020 m², 1.0 mm apart, and is charged to 500 V.
a 1 | Calculate its capacitance.
~ 8.85*0.02/0.001 = 177
* 180 pF
= C = ε₀A/d = (8.85 × 10⁻¹²)(0.020)/0.0010 = 1.77 × 10⁻¹⁰ F.
a 1 | Calculate the stored energy.
~ 0.5*1.77e-10*250000*1e5 = 2.21
* 2.2 × 10⁻⁵ J
= U = ½CV² = ½(1.77 × 10⁻¹⁰)(500²) = 2.2 × 10⁻⁵ J.
a 1 | Show that the energy per volume is ½ε₀E².
* U/(Ad) = ½(ε₀A/d)(Ed)²/(Ad) = ½ε₀E²
= U = ½(ε₀A/d)(Ed)² = ½ε₀E²(Ad). Dividing by the volume Ad gives ½ε₀E².
a 1 | Air breaks down at 3.0 × 10⁶ V/m. Calculate the greatest voltage.
~ 3e6*0.001 = 3000
* 3,000 V
= V = Ed = (3.0 × 10⁶)(0.0010) = 3,000 V.

f 10.3, 10.2 | Two capacitors joined (Mathematical Routines)
A 6.0 μF capacitor is charged to 12 V and disconnected. It’s then connected to an uncharged 3.0 μF capacitor.
a 1 | Calculate the charge at first.
~ 6*12 = 72
* 72 μC
= Q = CV = (6.0)(12) = 72 μC.
a 1 | Calculate the final voltage.
~ 72/9 = 8
* 8.0 V
= The charge is shared at one voltage: V = 72/(6.0 + 3.0) = 8.0 V.
a 1 | Calculate the energy lost.
~ 0.5*6*144-0.5*9*64 = 144
* 140 μJ
= Before: ½(6.0)(12²) = 432 μJ. After: ½(9.0)(8.0²) = 288 μJ. So 144 μJ is lost.
a 1 | Explain where this energy goes.
* Into thermal energy in the wires (and a little radiation)
= The moving charge heats the wires.

f 10.2, 10.1 | A shell with a charge inside (Qualitative/Quantitative Translation)
A thick, neutral metal shell has inner radius a and outer radius b. A point charge +q is at its center.
a 1 | Determine the charge on each surface of the shell.
* −q on the inner surface and +q on the outer
= The field in the metal is zero, so the inner surface must have −q. The shell is neutral, so the outer surface has +q.
a 1 | State the field for r < a, for a < r < b and for r > b.
* kq/r², zero, kq/r²
= Inside the hole: kq/r². In the metal: zero. Outside: kq/r².
a 1 | The charge is moved away from the center, but stays in the hole. Describe the field outside.
* It doesn’t change
= It stays the same. The charge on the outer surface is still spread evenly, because the metal shields it.
a 1 | The shell is connected to the ground. State the field outside.
* Zero
= Electrons flow in from the ground until the outer charge is gone. The field outside is zero.

f 10.4, 10.3 | Inside a dielectric (Qualitative/Quantitative Translation)
A capacitor is charged by a battery and then disconnected. A slab with κ = 4.0 is put between its plates and fills the space.
a 1 | Explain what happens to the molecules of the slab.
* They line up or stretch, which puts charges on the slab’s surfaces
= The field pulls the positive and negative parts of each molecule in opposite directions. Charges appear on the two surfaces of the slab.
a 1 | Determine the factors for the field, the voltage and the capacitance.
* ¼, ¼ and 4
= The surface charges partly cancel the field: E and V fall to ¼. C = Q/V is 4 times larger.
a 1 | Determine the factor for the stored energy.
* ¼
= U = Q²/(2C), and C is 4 times larger.
a 1 | Name two reasons to use a dielectric in a real capacitor.
* More capacitance, and it holds the plates apart (or stands a higher voltage)
= It raises the capacitance. It also keeps the plates from touching and can stand a stronger field than air.

f 10.3 | Which capacitor is better? (Experimental Design and Analysis)
Students charge a capacitor to different voltages and measure the charge on it.
@grid Voltage (V) | Charge (μC)
Capacitor: 0,0 10,50

a 1 | Calculate the capacitance.
~ 50/10 = 5
* 5.0 μF
= The slope is 50/10 = 5.0 μF.
a 1 | State what the area under the line stands for, and calculate it.
~ 0.5*50*10 = 250
* The stored energy, 250 μJ
= It’s the energy: ½(50)(10) = 250 μJ.
a 1 | Describe a way to measure the charge.
* Discharge it through a resistor and find the area under the current–time graph
= Discharge it through a resistor and record the current. The charge is the area under the current–time graph.
a 1 | A second capacitor has plates twice as close. Describe its line.
* Twice as steep
= Its capacitance is twice as large, so its line is twice as steep.

f 10.3 | Combining capacitors (Mathematical Routines)
A 2.0 μF and a 6.0 μF capacitor are in series. This pair is in parallel with a 2.5 μF capacitor. The whole group is connected to 12 V.
a 1 | Calculate the capacitance of the series pair.
~ 2*6/8 = 1.5
* 1.5 μF
= (2.0 × 6.0)/(2.0 + 6.0) = 1.5 μF.
a 1 | Calculate the total capacitance.
~ 1.5+2.5 = 4
* 4.0 μF
= 1.5 + 2.5 = 4.0 μF.
a 1 | Calculate the voltage across the 2.0 μF capacitor.
~ 1.5*12/2 = 9
* 9.0 V
= The pair has a charge of (1.5)(12) = 18 μC. V = 18/2.0 = 9.0 V.
a 1 | Calculate the total stored energy.
~ 0.5*4*144 = 288
* 290 μJ
= ½(4.0)(12²) = 288 μJ.

f 10.1 | Charges on a strange shape (Translation Between Representations)
A pear-shaped piece of metal is charged and left alone.
a 1 | Compare the potentials at its sharp end and at its round end.
* The same
= They’re equal. The whole conductor is at one potential.
a 1 | Compare the fields just outside the two ends.
* Stronger at the sharp end
= The field is stronger at the sharp end, where the charge is packed more closely.
a 1 | Describe how to draw equipotential lines near the metal and far away.
* Close to the metal they follow its shape; far away they’re circles
= Near the metal the lines follow its surface, and they’re closer together at the sharp end. Far away they’re nearly circles.
a 1 | State the field inside a hole in the metal that contains no charge.
* Zero
= It’s zero. That’s why a metal cage protects what’s inside.

f 10.3, 10.4 | Designing a sensor (Experimental Design and Analysis)
A touch sensor is a capacitor with an area of 1.0 cm² and a soft layer (κ = 3.0) of thickness 0.10 mm. When it’s pressed, the layer gets thinner.
a 1 | Calculate its capacitance when nobody presses it.
~ 3*8.85e-12*1e-4/1e-4*1e12 = 26.55
* 27 pF
= C = κε₀A/d = (3.0)(8.85 × 10⁻¹²)(1.0 × 10⁻⁴)/(1.0 × 10⁻⁴) = 27 pF.
a 1 | The layer is pressed to 0.080 mm. Calculate the new capacitance.
~ 26.55/0.8 = 33.2
* 33 pF
= C depends on 1/d: 26.6/0.80 = 33 pF.
a 1 | The voltage is kept at 5.0 V. Calculate the charge that flows onto the plates.
~ (33.2-26.55)*5 = 33.25
* 33 pC
= ΔQ = VΔC = (5.0)(6.6 pF) = 33 pC.
a 1 | Describe an experiment that finds how the pressing force changes the capacitance.
* Put known weights on the sensor, and measure C for each
= Put known weights on it one after another, read the capacitance each time, and plot C against the force. Repeat to check that it returns to its first value.
`;
