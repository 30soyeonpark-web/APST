export default String.raw`
q 11.1 | The charge passing through a wire is q = 3t² − 2t. What is the current at t = 2 s?
+ 10 A
- 8 A
- 4 A
- 12 A
= I = dq/dt = 6t − 2 = 10 A.

q 11.3 | A wire is stretched to twice its length, and its volume stays the same. How does its resistance change?
+ It becomes 4 times as large
- It becomes 2 times as large
- It stays the same
- It becomes 8 times as large
= Length doubles and area is halved, so R = ρℓ/A becomes 4 times as large.

q 11.5 | A battery with emf 12 V and internal resistance 1.0 Ω is connected to a 5.0 Ω resistor. What is the terminal voltage?
+ 10 V
- 12 V
- 2 V
- 14 V
= I = 12 ÷ 6.0 = 2.0 A. Terminal voltage = 12 − 2.0(1.0) = 10 V.

q 11.8 | A capacitor charges through a resistor. When is the current half of its first value?
+ t = RC ln 2
- t = RC
- t = RC/2
- t = 2RC
= I = I₀e^{−t/RC} = ½I₀ gives t = RC ln 2.

q 11.8 | A battery charges a capacitor through a resistor until it’s full. How much of the battery’s energy ends up as heat?
+ Half
- None
- All
- It depends on R
= The battery supplies QV, and the capacitor stores ½QV. The other half becomes heat, whatever R is.

q 11.8 | Which graph is a straight line for a discharging capacitor?
+ ln q against t
- q against t
- q against 1/t
- q² against t
= q = Q₀e^{−t/RC}, so ln q = ln Q₀ − t/RC. Its slope is −1/RC.

f 11.5, 11.8 | Two paths and a capacitor (Mathematical Routines)
A battery of emf ε is in series with a resistor R. After it, two branches are in parallel: a resistor 2R, and an uncharged capacitor C. The switch closes at t = 0.

a 2 | Find the current from the battery at t = 0 and after a long time.
* ε/R at t = 0
* ε/(3R) after a long time
= At t = 0 the capacitor acts like a wire: I = ε/R. After a long time its branch has no current: I = ε/(R + 2R) = ε/(3R).
a 1 | Find the final charge on the capacitor.
* 2Cε/3
= It has the same voltage as the 2R resistor: ε/(3R) × 2R = 2ε/3. So Q = 2Cε/3.
a 3 | After a long time, the switch is opened at a new t = 0. Write a differential equation for q and solve it.
* q/C = (2R)I with I = −dq/dt
* Separates and integrates
* q = (2Cε/3)e^{−t/2RC}
= The capacitor discharges through only the 2R resistor. dq/dt = −q/(2RC), so q = (2Cε/3)e^{−t/(2RC)}.
a 1 | Is the time constant for charging longer or shorter than 2RC? Explain without a full derivation.
* Shorter, because the capacitor sees R and 2R in parallel, 2R/3
= Shorter. While charging, the resistance the capacitor sees is R and 2R in parallel, which is 2R/3, less than 2R.

f 11.1, 11.3 | Current density (Mathematical Routines)
A copper wire with an area of 2.0 mm² carries 4.0 A. Copper has 8.5 × 10²⁸ free electrons per m³ and a resistivity of 1.7 × 10⁻⁸ Ω·m.
a 1 | Calculate the current density.
~ 4/2 = 2
* 2.0 × 10⁶ A/m²
= J = I/A = 4.0/(2.0 × 10⁻⁶) = 2.0 × 10⁶ A/m².
a 1 | Calculate the drift speed of the electrons.
~ 2e6/(8.5e28*1.6e-19)*1e4 = 1.47
* 1.5 × 10⁻⁴ m/s
= v = J/(ne) = 2.0 × 10⁶/((8.5 × 10²⁸)(1.6 × 10⁻¹⁹)) = 1.5 × 10⁻⁴ m/s.
a 1 | Calculate the electric field in the wire.
~ 1.7e-8*2e6 = 0.034
* 0.034 V/m
= E = ρJ = (1.7 × 10⁻⁸)(2.0 × 10⁶) = 0.034 V/m.
a 1 | Explain why there can be a field in this conductor, although E = 0 in a charged metal ball.
* The charges are moving; it isn’t in electrostatic equilibrium
= E = 0 holds only when charges are at rest. Here a battery keeps a difference in potential, so charges keep moving.

f 11.3 | A cone-shaped resistor (Mathematical Routines)
A resistor of length L has a round cross-section whose area grows along its length: A = A₀(1 + x/L). Its resistivity is ρ.
a 1 | Write the resistance of a thin slice of thickness dx.
* dR = ρ dx/(A₀(1 + x/L))
= dR = ρ dx/A = ρ dx/(A₀(1 + x/L)).
a 2 | Integrate to derive the total resistance.
~ ln(2) = 0.693
* Limits from 0 to L
* R = (ρL/A₀) ln 2
= R = (ρ/A₀)∫₀^{L} dx/(1 + x/L) = (ρL/A₀) ln 2.
a 1 | Show that this value is reasonable by comparing it with two plain cylinders.
* It’s between ρL/(2A₀) and ρL/A₀
= A cylinder with the largest area has ρL/(2A₀), and one with the smallest has ρL/A₀. The result, 0.69ρL/A₀, is between them.
a 1 | Identify the end where the most heat is produced per length, and explain.
* The thin end, because its resistance per length is largest
= The thin end. The current is the same everywhere, and I²dR is largest where the area is smallest.

f 11.4, 11.2 | The most power (Mathematical Routines)
A battery with emf ε and internal resistance r is connected to a resistor R.
a 1 | Derive the power in R.
* P = ε²R/(R + r)²
= I = ε/(R + r), so P = I²R = ε²R/(R + r)².
a 2 | Use calculus to find the R for which this power is greatest.
* dP/dR = 0
* R = r
= dP/dR = ε²((R + r)² − 2R(R + r))/(R + r)⁴ = 0 gives R + r = 2R, so R = r.
a 1 | Determine the fraction of the battery’s power that goes to R in this case.
* One half
= The two resistances are equal, so half goes to each.
a 1 | Explain why power companies don’t work in this condition.
* Half of the energy would be wasted
= Half of the energy would be lost inside the source. They want R much larger than r.

f 11.8, 11.4 | Energy in a charging circuit (Mathematical Routines)
A 100 V battery charges a 20 μF capacitor through a 50 kΩ resistor. The capacitor is empty at t = 0.
a 1 | Write the differential equation for the charge q.
* ε − R dq/dt − q/C = 0
= The loop rule gives ε − R(dq/dt) − q/C = 0.
a 1 | Calculate the time constant.
~ 50000*20e-6 = 1
* 1.0 s
= τ = RC = (50,000)(20 × 10⁻⁶) = 1.0 s.
a 1 | Calculate the current at t = 2.0 s.
~ 2*exp(-2) = 0.271
* 0.27 mA
= I = (100/50,000)e^{−2.0} = 0.27 mA.
a 1 | Calculate the energy from the battery and the energy in the capacitor after a long time.
~ 0.002*100 = 0.2
~ 0.5*20e-6*10000 = 0.1
* 0.20 J and 0.10 J
= Battery: Qε = (2.0 × 10⁻³)(100) = 0.20 J. Capacitor: ½CV² = 0.10 J.
a 1 | State where the rest goes, and how this depends on R.
* Into heat in the resistor; it doesn’t depend on R
= 0.10 J becomes thermal energy in the resistor. R changes only how fast this happens.

f 11.6, 11.7 | Two loops (Mathematical Routines)
Two batteries of 12 V and 6.0 V each have a 2.0 Ω resistor in series with them. Both branches are connected in parallel, with the positive ends together, across a 5.0 Ω resistor.
a 1 | Write the junction rule and the two loop rules.
* I₁ + I₂ = I₃; 12 − 2I₁ − 5I₃ = 0; 6 − 2I₂ − 5I₃ = 0
= I₁ + I₂ = I₃. 12 − 2.0I₁ − 5.0I₃ = 0. 6.0 − 2.0I₂ − 5.0I₃ = 0.
a 2 | Solve for the three currents.
~ 18/12 = 1.5
~ (12-7.5)/2 = 2.25
~ (6-7.5)/2 = -0.75
* I₃ = 1.5 A
* I₁ = 2.25 A and I₂ = −0.75 A
= Adding the loop equations: 18 = 2.0I₃ + 10I₃, so I₃ = 1.5 A. Then I₁ = 2.25 A and I₂ = −0.75 A.
a 1 | Explain what the minus sign means for the 6.0 V battery.
* Current flows into its positive end: it’s being charged
= The current flows backward through it, so the battery is being charged.

f 11.8 | Two resistors and a capacitor (Qualitative/Quantitative Translation)
A capacitor C, charged to V₀, is connected at t = 0 to a resistor R.
a 1 | Derive the voltage as a function of time from a differential equation.
* dq/dt = −q/(RC), so V = V₀e^{−t/RC}
= q/C = −R dq/dt, so dq/q = −dt/(RC) and V = V₀e^{−t/RC}.
a 1 | Determine the time when the voltage is V₀/8, in terms of RC.
~ ln(8) = 2.079
* 2.1RC
= t = RC ln 8 = 2.1RC.
a 1 | Determine the time when half of the energy is gone.
~ ln(2)/2 = 0.3466
* 0.35RC
= U depends on V², so e^{−2t/RC} = ½ and t = (RC ln 2)/2 = 0.35RC.
a 1 | A second identical resistor is put in parallel with the first. State the effect on the time constant.
* It’s halved
= The total resistance is R/2, so the time constant is RC/2.

f 11.8, 11.5 | Finding a capacitance from a graph (Translation Between Representations)
A capacitor discharges through a 10 kΩ resistor. The graph shows ln V against time.
@grid Time (s) | ln V
Data: 0,2.5 4,0.5

a 1 | Explain why this graph is a straight line.
* ln V = ln V₀ − t/(RC)
= V = V₀e^{−t/RC}, so ln V = ln V₀ − t/(RC), which is a line.
a 1 | Calculate the capacitance.
~ 4/2/10000*1e6 = 200
* 200 μF
= The slope is −2.0/4 = −0.50 s⁻¹ = −1/(RC). RC = 2.0 s, so C = 2.0/10,000 = 200 μF.
a 1 | Calculate the voltage at t = 0.
~ exp(2.5) = 12.18
* 12 V
= V₀ = e^{2.5} = 12 V.
a 1 | The voltmeter has a resistance of only 100 kΩ. State the effect on the calculated C, and explain.
~ 10*100/110 = 9.09
* Too small, because the real resistance is lower than 10 kΩ
= The meter is in parallel with the resistor, so the real resistance is 9.1 kΩ. RC is smaller, and dividing by 10 kΩ gives a C that’s too small.

f 11.5, 11.2 | Measuring with real meters (Experimental Design and Analysis)
Students measure an unknown resistor R with an ammeter (resistance 1.0 Ω) and a voltmeter (resistance 10 kΩ).
a 1 | State the ideal resistance of each kind of meter, and explain.
* Ammeter zero, voltmeter infinite, so that they don’t change the circuit
= An ammeter should have zero resistance, because it’s in series. A voltmeter should have infinite resistance, because it’s in parallel.
a 1 | The voltmeter is connected across R alone, with the ammeter outside. Explain the error in the measured current.
* The ammeter also reads the voltmeter’s current
= The ammeter reads the current of R plus the small current of the voltmeter.
a 1 | The readings are 5.0 V and 1.0 mA. Calculate the true R.
~ 5/(1-0.5) = 10
* 10 kΩ
= The voltmeter takes 5.0/10,000 = 0.50 mA. So R has 0.50 mA, and R = 10 kΩ. (Simply dividing gives 5.0 kΩ.)
a 1 | Decide which connection is better for a very large R, and explain.
* The voltmeter across both R and the ammeter
= Put the voltmeter across R and the ammeter together. The extra 1.0 Ω is tiny next to a large R.

f 11.4, 11.3 | Heating changes resistance (Mathematical Routines)
A bulb’s resistance rises with temperature. It has 8.0 Ω when cold and 96 Ω at 120 V when it glows.
a 1 | Calculate its power when it glows.
~ 120*120/96 = 150
* 150 W
= P = V²/R = 120²/96 = 150 W.
a 1 | Calculate the current in the first moment after it’s switched on.
~ 120/8 = 15
* 15 A
= I = 120/8.0 = 15 A, against 1.25 A when it glows.
a 1 | Explain why bulbs often burn out when they’re switched on.
* The large current heats thin spots very fast
= The large first current heats the filament very quickly, and its thinnest spot can melt.
a 1 | Explain in terms of atoms why the resistance of a metal rises with temperature.
* Its atoms vibrate more, so electrons collide with them more often
= The atoms vibrate more when they’re hot, so the electrons collide with them more often.
`;
