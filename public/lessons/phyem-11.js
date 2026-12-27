export default String.raw`
# 11.1 | Describe electric current
**Current (I)** is how much charge passes a point each second.
= I = Δq ÷ Δt | in amperes: 1 A = 1 C/s
@fig 400 150 Conventional current goes opposite to the electrons
r 40 40 320 50 w
o 90 58 8 b −
o 160 74 8 b −
o 230 56 8 b −
o 300 72 8 b −
a 78 58 56 58 B
a 148 74 126 74 B
a 218 56 196 56 B
a 288 72 266 72 B
a 130 112 270 112 R
t 200 134 current I
t 24 70 +
t 376 70 −

**Conventional current** points the way **positive** charge would move, from high to low potential. In metal wires, electrons actually drift the other way.
A current flows only if there’s a **potential difference** and a closed path. A battery provides the difference, called its **emf (ε)**.
**Drift is slow:** electrons move along at less than a millimeter per second. The lamp comes on at once because the electric field is set up through the wire at nearly the speed of light.
? 12 C of charge pass through a lamp in 8.0 s. Find the current.
12 ÷ 8.0
1.5 A
? How many electrons is that each second?
1.5 ÷ 1.6 × 10⁻¹⁹
9.4 × 10¹⁸ electrons

Current has a direction in a wire, but it’s a **scalar**. At a junction, you add currents as numbers.

## With calculus
= I = dq/dt and q = ∫I dt
= I = nqv_{d}A | n is free charges per m³, v_{d} is drift speed
= J = I ÷ A = nqv_{d} | current density, in A/m²
? The charge that has passed a point is q = 2t³ + 4t (C). Find the current at t = 2 s.
I = 6t² + 4
28 A
? A copper wire has A = 1.0 × 10⁻⁶ m² and carries 1.7 A. Find the drift speed. (n = 8.5 × 10²⁸ per m³)
1.7 ÷ (8.5 × 10²⁸ × 1.6 × 10⁻¹⁹ × 1.0 × 10⁻⁶)
1.3 × 10⁻⁴ m/s, about a tenth of a millimeter per second
: Current density | Current for each unit of cross-sectional area.
: Drift speed | The slow average speed of charges in a wire.

! Current isn’t “used up” by a lamp. The same amount comes out as goes in. **Energy** is what’s transferred.
: Current | The rate at which charge flows, in amperes.
: Conventional current | The direction positive charge would move.
: Emf | The potential difference a battery supplies, in volts.

# 11.2 | Read circuit diagrams and spot complete circuits
A **circuit** is a closed loop. If it’s broken anywhere (an **open** circuit), current stops.
@fig 400 200 A battery, a switch, a resistor and a lamp in one loop
l 40 40 120 40 K 2
l 160 40 340 40 K 2
l 120 40 154 22 K 2
o 120 40 3 K
o 160 40 3 K
l 340 40 340 72 K 2
r 326 72 28 50 y R
l 340 122 340 164 K 2
l 340 164 216 164 K 2
o 200 164 16 w
l 189 153 211 175 K 2
l 211 153 189 175 K 2
l 184 164 40 164 K 2
l 40 164 40 108 K 2
l 40 96 40 40 K 2
l 22 96 58 96 K 2
l 30 108 50 108 K 5
t 140 58 switch (open)
tl 224 188 lamp
tl 64 92 + long line
tl 64 116 − short line
@table Meter | Measures | Connect it | Ideal resistance
Ammeter | Current | **In series**, in the path | 0
Voltmeter | Potential difference | **In parallel**, across a part | Infinite

**A short circuit** is a path with almost no resistance. Current gets very large, and wires can overheat.
**Ideal wires** have no resistance, so every point on one wire is at the same potential.
? In the figure, the switch is open. What’s the current in the lamp?
The loop is broken.
0
? You want to know the current through resistor R. Where does the ammeter go?
In the same path as R, before or after it. The current is the same on both sides.



! Never connect an ammeter **across** a battery. With almost no resistance, it causes a short circuit.
: Circuit | A closed path for current.
: Ammeter | A device that measures current, connected in series.
: Voltmeter | A device that measures potential difference, connected in parallel.
: Short circuit | A path with almost no resistance.

# 11.3 | Use resistance, resistivity and Ohm’s law
**Resistance (R)** is how much an object opposes current, in **ohms (Ω)**.
= R = ρℓ ÷ A | ρ is resistivity, ℓ is length, A is cross-sectional area
= I = ΔV ÷ R | Ohm’s law
@fig 400 130 Which wire resists more?
r 20 20 240 12 o
r 20 60 120 12 o
r 20 96 120 26 o
tl 274 30 long: more
tl 156 70 short: less
tl 156 114 short and thick: least

**Resistivity (ρ)** belongs to the **material**. **Resistance** belongs to the **object**. For metals, both rise with temperature.
@graph Potential difference (V) | Current (A)
Ohmic resistor: 0,0 8,4
~Lamp (not ohmic): 0,0 1,0.95 2,1.6 3,2.05 4,2.4 6,2.95 8,3.35

**An ohmic** material has a constant resistance, so its graph is a straight line through zero. On a graph of I against ΔV, the slope is **1/R**. A lamp’s wire gets hot, so its resistance rises and the curve bends.
? A 9.0 V battery is connected to a 30 Ω resistor. Find the current.
9.0 ÷ 30
0.30 A
? A wire is replaced with one of the same metal that’s twice as long and has twice the diameter. How does R change?
2 × length, 4 × area: 2 ÷ 4
Half as large

## With calculus and fields
= E = ρJ | Ohm’s law at one point in a material
= R = ∫ρ dℓ ÷ A | if the area or material changes along the length
? A wire of length L has a resistivity ρ = ρ₀(1 + x/L) and area A. Find its resistance.
R = (ρ₀/A)∫(1 + x/L) dx = (ρ₀/A)(L + L/2)
3ρ₀L ÷ (2A)

! Doubling the **diameter** makes the area 4 times as large, not 2.
: Resistance | Opposition to current, in ohms.
: Resistivity | How strongly a material resists current.
: Ohmic material | A material whose resistance stays constant.

# 11.4 | Calculate electric power
**Power** is how fast electrical energy is changed into heat, light or motion.
= P = IΔV = I²R = (ΔV)² ÷ R | in watts
@bars Typical power of devices (watts)
LED lamp | 3 | 9 W
Laptop | 8 | 60 W
Microwave | 55 | 1,000 W
Hair dryer | 90 | 1,800 W
@table Same… | So use | More power in
Current (series) | I²R | The **larger** R
Potential difference (parallel) | (ΔV)²/R | The **smaller** R

**A lamp’s brightness** depends on its power.
? A 60 Ω resistor is connected to 120 V. Find its power.
120² ÷ 60
240 W
? Two lamps, 100 Ω and 200 Ω, are in series. Which is brighter?
The current is the same, and P = I²R.
The 200 Ω lamp
? The same lamps are now in parallel. Which is brighter?
Same ΔV, and P = (ΔV)²/R
The 100 Ω lamp

**Energy** used is E = Pt. Electric bills count kilowatt-hours: 1 kWh = 3.6 × 10⁶ J.

## With calculus
= P = dU/dt and energy = ∫P dt
? A 5.0 Ω resistor carries I = 2t for 3.0 s. How much heat does it make?
∫I²R dt = ∫(4t²)(5.0) dt = (20/3)t³
180 J

! Don’t say “more resistance means less power” without checking whether the **current** or the **voltage** stays the same.
: Electric power | The rate of energy transfer in a circuit, IΔV.

# 11.5 | Simplify series and parallel circuits
@fig 400 180 Series: one path. Parallel: two or more paths
l 20 90 40 90 K 2
r 40 78 46 24 y R₁
l 86 90 104 90 K 2
r 104 78 46 24 o R₂
l 150 90 170 90 K 2
l 220 90 244 90 K 2
l 244 50 244 130 K 2
l 244 50 280 50 K 2
l 244 130 280 130 K 2
r 280 38 46 24 y R₁
r 280 118 46 24 o R₂
l 326 50 362 50 K 2
l 326 130 362 130 K 2
l 362 50 362 130 K 2
l 362 90 386 90 K 2
t 95 164 series
t 303 164 parallel
@table | Series | Parallel
Current | **Same** in each | Splits
Potential difference | Splits | **Same** across each
Resistors | R = R₁ + R₂ + … | 1/R = 1/R₁ + 1/R₂ + …
Adding a resistor | Total R rises | Total R **falls**
@flow Solve a compound circuit
Combine resistors step by step | until one is left
Find the battery’s current | I = ε ÷ R
Go back out | same I in series, same ΔV in parallel
Check | the parts must add up
? 6.0 Ω and 3.0 Ω are in parallel, and together are in series with 4.0 Ω and a 12 V battery. Find the battery’s current.
Parallel: 1/6 + 1/3 = 1/2, so 2.0 Ω. Total: 6.0 Ω
12 ÷ 6.0 = 2.0 A
? Find the current in the 6.0 Ω resistor.
ΔV across the pair: 2.0 A × 2.0 Ω = 4.0 V
4.0 ÷ 6.0 = 0.67 A

**Internal resistance (r):** real batteries have some. Then the **terminal voltage** is less than the emf:
= ΔV_{terminal} = ε − Ir
**A lamp burns out:** in series, all go off. In parallel, the others stay on.

## Which resistor takes the most power?
? A battery has emf ε and internal resistance r. Which outside resistance R gets the most power?
P = ε²R ÷ (R + r)². Set dP/dR = 0
R = r

! The total resistance of parallel resistors is always **smaller than the smallest** one.
: Equivalent resistance | The single resistance that could replace a group.
: Terminal voltage | The potential difference across a real battery while current flows.

# 11.6 | Apply Kirchhoff’s loop rule
**Loop rule:** the potential changes around any closed loop add up to zero. It comes from **conservation of energy**.
= ΣΔV = 0
@graph Around the loop | Potential (V)
Potential: 0,0 1,12 2,12 3,8 4,8 5,0 6,0
. 1 12 battery +12
. 3 8 after R₁: −4
. 5 0 after R₂: −8
@table You move across… | Change in potential
Battery from − to + | +ε
Battery from + to − | −ε
Resistor in the direction of current | −IR
Resistor against the current | +IR
? A 12 V battery is in series with 2.0 Ω and 4.0 Ω. Write the loop rule and find I.
12 − 2.0I − 4.0I = 0
I = 2.0 A
? A 9.0 V and a 3.0 V battery point opposite ways in a loop with 12 Ω. Find I.
9.0 − 3.0 − 12I = 0
0.50 A, in the direction the 9.0 V battery pushes

**In words:** a charge gains energy in the battery and loses the same amount in the resistors. When it’s back, nothing has changed.
**You can pick any loop**, and go around it either way. If your current comes out negative, it simply flows the other way.



! Keep one direction all the way around. Most mistakes come from changing signs in the middle.
: Kirchhoff’s loop rule | Potential changes around a closed loop add to zero.

# 11.7 | Apply Kirchhoff’s junction rule
**Junction rule:** the current into a junction equals the current out. It comes from **conservation of charge**.
= ΣI_{in} = ΣI_{out}
@fig 400 160 What goes in must come out
o 200 80 6 K
a 60 80 190 80 G
a 208 74 330 24 R
a 208 86 330 136 B
t 110 64 I₁ = 5 A
t 290 24 I₂ = 3 A
t 290 144 I₃ = 2 A

**Use both rules together** when a circuit has more than one battery.
@flow
Label a current in each branch | guess the directions
Write the junction rule | once for two junctions
Write the loop rule | for enough loops
Solve | as many equations as unknowns
? In a circuit, I₁ = I₂ + I₃. The loops give 10 − 2I₁ − 4I₂ = 0 and 4I₂ − 4I₃ = 0. Find all of the currents.
The second loop gives I₂ = I₃, so I₁ = 2I₂
10 − 4I₂ − 4I₂ = 0
I₂ = I₃ = 1.25 A, and I₁ = 2.5 A
? 6 A flow into a junction, and 4 A leave by one wire. What about the third?
2 A leaves by the third wire



! Current doesn’t always split equally. More goes through the path with **less** resistance.
: Kirchhoff’s junction rule | Total current into a junction equals total current out.
: Junction | A point where three or more wires meet.

# 11.8 | Describe circuits with resistors and capacitors
**Combining capacitors** is the reverse of resistors.
@table | Series | Parallel
Capacitors | 1/C = 1/C₁ + 1/C₂ + … | C = C₁ + C₂ + …
Charge | Same on each | Splits
Potential difference | Splits | Same
@graph Time (in time constants) | Percent of maximum (%)
~Charge while charging: 0,0 0.5,39 1,63 1.5,78 2,86 3,95 4,98 5,99
~Current while charging: 0,100 0.5,61 1,37 1.5,22 2,14 3,5 4,2 5,1
| 1 1 τ
= τ = RC | time constant, in seconds
@table | At the start (uncharged) | After a long time
Acts like | A plain **wire** | A **break** in the circuit
Current in its branch | Largest | 0
ΔV across it | 0 | Constant

**After one time constant**, a charging capacitor has about **63%** of its final charge. A discharging one has about **37%** left.
? A 100 μF capacitor, a 20 kΩ resistor and a 10 V battery are in series. Find τ, the starting current and the final charge.
τ = 20,000 × 1.0 × 10⁻⁴ = 2.0 s
I = 10 ÷ 20,000 = 5.0 × 10⁻⁴ A
Q = 1.0 × 10⁻⁴ × 10 = 1.0 × 10⁻³ C
? How could you make it charge more slowly?
Use a larger R or a larger C.
A larger battery stores more charge but doesn’t change τ.

## Solving the RC circuit
@flow Charging
Loop rule | ε − IR − q/C = 0
Put I = dq/dt | R dq/dt = ε − q/C
Separate and integrate | from q = 0 at t = 0
Result | q = Cε(1 − e^{−t/RC})
@table | Charging | Discharging
Charge | q = Cε(1 − e^{−t/RC}) | q = Q₀e^{−t/RC}
Current | I = (ε/R)e^{−t/RC} | I = (Q₀/RC)e^{−t/RC}
Energy | ½q²/C rises | ½q²/C falls
? A 2.0 μF capacitor discharges through 1.0 MΩ. How long until half of its charge is left?
½ = e^{−t/RC}, so t = RC ln 2 = 2.0 × 0.693
1.4 s
? How long until half of its energy is left?
Energy depends on q², so e^{−2t/RC} = ½
t = ½RC ln 2 = 0.69 s
* To find τ from any circuit, use the resistance the capacitor “sees” as it charges or discharges.

! At steady state, no current passes **through the capacitor’s branch**. Other branches can still have current.
: Time constant | RC, the time to charge to about 63%.
: Steady state | When charges and currents in a circuit stop changing.
`;
