export default String.raw`
q 11.3 | Wire X has twice the length and half the cross-sectional area of wire Y. They’re made of the same metal. How do their resistances compare?
+ X’s is 4 times as large
- X’s is 2 times as large
- They’re equal
- X’s is half as large
= R = ρℓ/A. Twice the length and half the area: 2 ÷ ½ = 4.

q 11.4 | A resistor’s potential difference is doubled. What happens to its power?
+ It becomes 4 times as large
- It becomes 2 times as large
- It stays the same
- It becomes half as large
= P = (ΔV)²/R, so doubling ΔV gives 4 times the power.

q 11.5 | Three identical lamps are in parallel with an ideal battery. One burns out. What happens to the other two?
+ Their brightness stays the same
- They get brighter
- They get dimmer
- They go out
= Each lamp still has the full potential difference of the battery, so its current and power don’t change.

q 11.5 | A 10 Ω and a 15 Ω resistor are in parallel. What is the equivalent resistance?
+ 6 Ω
- 25 Ω
- 12.5 Ω
- 5 Ω
= 1/10 + 1/15 = 5/30 = 1/6, so R = 6 Ω.

q 11.6 | Which law of physics is the basis of Kirchhoff’s loop rule?
+ Conservation of energy
- Conservation of charge
- Conservation of momentum
- Newton’s third law
= A charge that returns to where it started has the same potential energy. The junction rule comes from conservation of charge.

q 11.8 | An uncharged capacitor and a resistor are connected to a battery. Just after the switch closes, how does the capacitor act?
+ Like a wire
- Like an open switch
- Like a second battery
- Like a large resistor
= With no charge, its potential difference is zero, so the current is at its largest: ε/R.

f 11.5, 11.8 | A resistor and capacitor circuit (Qualitative/Quantitative Translation)
A 12 V ideal battery is in series with a switch, R₁ = 2.0 kΩ, and a parallel pair: R₂ = 4.0 kΩ and an uncharged capacitor C = 50 μF. The switch closes at t = 0.

a 2 | Find the current from the battery just after the switch closes. Explain.
* The uncharged capacitor acts like a wire, so R₂ is bypassed
* 12 ÷ 2,000 = 6.0 mA
= The uncharged capacitor acts like a wire, so all of the current goes through it and none through R₂. I = 12 ÷ 2,000 = 6.0 × 10⁻³ A.
a 2 | Find the current from the battery after a long time.
* No current in the capacitor
* 12 ÷ 6,000 = 2.0 mA
= The capacitor is full, so its branch has no current. The resistors are in series: 12 ÷ 6,000 = 2.0 × 10⁻³ A.
a 2 | Find the final charge on the capacitor.
* ΔV = 2.0 mA × 4.0 kΩ = 8.0 V
* Q = 4.0 × 10⁻⁴ C
= It has the same ΔV as R₂: 2.0 × 10⁻³ × 4,000 = 8.0 V. Q = CΔV = 50 × 10⁻⁶ × 8.0 = 4.0 × 10⁻⁴ C.
a 2 | The switch is then opened. Describe what happens to the current in R₂ and why.
* It starts at 2.0 mA and falls toward zero
* The capacitor discharges through R₂
= The capacitor discharges through R₂. The current starts at 8.0 ÷ 4,000 = 2.0 mA and falls toward zero, because the charge and potential difference shrink.

f 11.5, 11.4 | Three resistors (Mathematical Routines)
A 12 V battery is connected to a 2.0 Ω resistor in series with a pair in parallel: 3.0 Ω and 6.0 Ω.
a 1 | Calculate the total resistance.
~ 2+3*6/9 = 4
* 4.0 Ω
= The pair: (3.0 × 6.0)/(3.0 + 6.0) = 2.0 Ω. Total: 2.0 + 2.0 = 4.0 Ω.
a 1 | Calculate the current from the battery.
~ 12/4 = 3
* 3.0 A
= I = 12/4.0 = 3.0 A.
a 1 | Calculate the current in the 6.0 Ω resistor.
~ 3*2/6 = 1
* 1.0 A
= The voltage across the pair is (3.0)(2.0) = 6.0 V, so I = 6.0/6.0 = 1.0 A.
a 1 | Calculate the power in the 2.0 Ω resistor.
~ 9*2 = 18
* 18 W
= P = I²R = (3.0²)(2.0) = 18 W.
a 1 | The 6.0 Ω resistor is taken out. Predict the effect on the current from the battery.
~ 12/5 = 2.4
* It drops, to 2.4 A
= The total resistance rises to 5.0 Ω, so the current drops to 2.4 A.

f 11.3 | A wire’s resistance (Experimental Design and Analysis)
Students want to find the resistivity of a metal wire. They have a long wire, a battery, an ammeter, a voltmeter, a meterstick and a tool that measures small widths.
a 1 | Describe how to connect the meters.
* The ammeter in series and the voltmeter in parallel with the wire
= The ammeter goes in series with the wire, and the voltmeter goes across the length being tested.
a 1 | State what to vary and what to plot to get a straight line.
* Vary the length and plot R against length
= Change the length of wire in the circuit, find R = V/I each time, and plot R against length.
a 1 | The slope is 2.2 Ω/m and the wire’s area is 5.0 × 10⁻⁷ m². Calculate the resistivity.
~ 2.2*5 = 11
* 1.1 × 10⁻⁶ Ω·m
= R = ρL/A, so ρ = slope × A = (2.2)(5.0 × 10⁻⁷) = 1.1 × 10⁻⁶ Ω·m.
a 1 | Explain why the current should be small.
* A large current heats the wire and changes its resistivity
= A large current heats the wire, and the resistivity of a metal rises with temperature.

f 11.3 | Is it ohmic? (Translation Between Representations)
The graph shows the current through two devices at different voltages.
@grid Voltage (V) | Current (A)
Device 1: 0,0 6,3
~Device 2: 0,0 1,0.9 2,1.5 4,2.1 6,2.4

a 1 | Identify the device that follows Ohm’s law, and explain.
* Device 1, because its line is straight and goes through zero
= Device 1. Its current is proportional to its voltage.
a 1 | Calculate the resistance of device 1.
~ 6/3 = 2
* 2.0 Ω
= R = V/I = 6/3 = 2.0 Ω.
a 1 | Describe how the resistance of device 2 changes as the voltage rises.
~ 1/0.9 = 1.11
~ 6/2.4 = 2.5
* It rises, from about 1.1 Ω to 2.5 Ω
= V/I grows from 1/0.9 = 1.1 Ω to 6/2.4 = 2.5 Ω.
a 1 | Suggest what device 2 could be, and explain.
* A light bulb, whose filament gets hot
= It could be a filament bulb. Its wire gets hot, and hot metal has more resistance.

f 11.4, 11.5 | Bright bulbs (Qualitative/Quantitative Translation)
Two identical bulbs, each of resistance R, are connected to a battery of voltage V, first in series and then in parallel.
a 1 | Predict which connection gives brighter bulbs, and explain without equations.
* Parallel, because each bulb gets the full voltage
= Parallel. Each bulb gets the full battery voltage. In series they share it.
a 2 | Derive the power of one bulb in each connection.
* Series: V²/4R
* Parallel: V²/R
= Series: each bulb has V/2, so P = (V/2)²/R = V²/4R. Parallel: P = V²/R.
a 1 | One bulb burns out in each circuit. Describe what happens to the other bulb.
* Series: goes out. Parallel: stays the same
= In series the path is broken, so the other goes out. In parallel the other bulb still has the full voltage and stays the same (with an ideal battery).

f 11.6, 11.7 | Two batteries (Mathematical Routines)
A 10 V battery and a 4.0 V battery are in one loop and push current in opposite directions. The loop also has a 2.0 Ω and a 1.0 Ω resistor.
a 1 | Write the loop rule for this circuit.
* 10 − 4.0 − 2.0I − 1.0I = 0
= 10 − 4.0 − 2.0I − 1.0I = 0.
a 1 | Calculate the current.
~ 6/3 = 2
* 2.0 A
= I = 6.0/3.0 = 2.0 A.
a 1 | Calculate the power that the 10 V battery supplies and the power that the 4.0 V battery takes in.
~ 10*2 = 20
~ 4*2 = 8
* 20 W and 8.0 W
= 10 × 2.0 = 20 W supplied. 4.0 × 2.0 = 8.0 W goes into the 4.0 V battery.
a 1 | Show that energy is conserved.
~ 4*2+4*1+8 = 20
* The resistors take 12 W, and 12 + 8.0 = 20 W
= Resistors: (2.0²)(3.0) = 12 W. 12 + 8.0 = 20 W, which equals the power supplied.

f 11.2, 11.5 | A real battery (Experimental Design and Analysis)
Students measure the voltage across a battery while they change the current that it supplies.
@grid Current (A) | Voltage (V)
Battery: 0,9 2,7

a 1 | State the emf of the battery, and explain.
* 9.0 V, the voltage with no current
= It’s 9.0 V. With no current there’s no voltage lost inside the battery.
a 1 | Calculate the internal resistance.
~ 2/2 = 1
* 1.0 Ω
= V = ε − Ir, so the slope is −r. r = (9 − 7)/2 = 1.0 Ω.
a 1 | The battery is connected to a 3.5 Ω resistor. Calculate the current.
~ 9/4.5 = 2
* 2.0 A
= I = 9.0/(3.5 + 1.0) = 2.0 A.
a 1 | Explain why the lights of a car dim when the engine is started.
* The large current causes a large voltage drop inside the battery
= The starter needs a very large current. The drop Ir inside the battery gets large, so less voltage is left for the lights.

f 11.7, 11.6 | Junctions and loops (Mathematical Routines)
A battery sends 5.0 A into a junction. The current splits into three branches with resistances of 4.0 Ω, 12 Ω and R. The 4.0 Ω branch carries 3.0 A.
a 1 | Calculate the voltage across the branches.
~ 3*4 = 12
* 12 V
= V = (3.0)(4.0) = 12 V.
a 1 | Calculate the current in the 12 Ω branch.
~ 12/12 = 1
* 1.0 A
= I = 12/12 = 1.0 A.
a 1 | Calculate R.
~ 12/(5-3-1) = 12
* 12 Ω
= The current left is 5.0 − 3.0 − 1.0 = 1.0 A, so R = 12/1.0 = 12 Ω.
a 1 | State the conservation law behind each of Kirchhoff’s rules.
* Junction: charge. Loop: energy
= The junction rule comes from conservation of charge. The loop rule comes from conservation of energy.

f 11.1, 11.3 | Slow electrons (Qualitative/Quantitative Translation)
A steady current flows through a wire that gets thinner halfway along.
a 1 | Compare the currents in the thick and thin parts, and explain.
* The same, because charge can’t pile up
= They’re the same. Charge is conserved and doesn’t collect anywhere.
a 1 | Compare the average drift speeds of the electrons in the two parts.
* Faster in the thin part
= They move faster in the thin part, because the same charge must pass through a smaller area each second.
a 1 | Compare the voltage across equal lengths of the two parts.
* Larger across the thin part
= The thin part has more resistance per meter, so with the same current it has more voltage.
a 1 | Electrons drift at less than a millimeter per second. Explain why a lamp still lights at once.
* The field sets all electrons in the wire moving almost at once
= When the switch closes, the electric field spreads through the wire at nearly the speed of light, so electrons everywhere start to drift.

f 11.8, 11.6 | Charging and holding (Qualitative/Quantitative Translation)
A battery of voltage V, a switch, a resistor R₁ and a capacitor C are in series. A second resistor, R₂, is in parallel with the capacitor. The capacitor starts uncharged.
a 1 | Determine the current from the battery just after the switch closes, and explain.
* V/R₁, because the empty capacitor acts like a plain wire
= The uncharged capacitor has no voltage across it, so it acts like a wire and R₂ gets no current. I = V/R₁.
a 1 | Determine the current from the battery after a very long time.
* V/(R₁ + R₂)
= The full capacitor carries no current, so R₁ and R₂ are in series: I = V/(R₁ + R₂).
a 1 | Derive the final charge on the capacitor.
* Q = CVR₂/(R₁ + R₂)
= It has the same voltage as R₂: Q = C × VR₂/(R₁ + R₂).
a 1 | The switch is opened. Describe what happens to the charge.
* It flows through R₂ and falls to zero with time constant R₂C
= The capacitor discharges through R₂. The charge falls quickly at first and then more slowly, with a time constant of R₂C.

f 11.4, 11.3 | The cost of a heater (Mathematical Routines)
A heater is rated at 1,500 W at 120 V.
a 1 | Calculate its current.
~ 1500/120 = 12.5
* 12.5 A
= I = P/V = 1,500/120 = 12.5 A.
a 1 | Calculate its resistance.
~ 120*120/1500 = 9.6
* 9.6 Ω
= R = V²/P = 120²/1,500 = 9.6 Ω.
a 1 | Electricity costs $0.16 per kWh. Calculate the cost of running it for 4.0 h.
~ 1.5*4*0.16 = 0.96
* $0.96
= Energy = (1.5 kW)(4.0 h) = 6.0 kWh. Cost = 6.0 × 0.16 = $0.96.
a 1 | The voltage falls to 110 V. Determine the new power if the resistance stays the same.
~ 110*110/9.6 = 1260
* 1,260 W
= P = V²/R = 110²/9.6 = 1,260 W.
`;
