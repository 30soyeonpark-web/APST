export default String.raw`
# 11.1
? The current in a wire is I = 5.0e^{−2t} A. How much charge passes in total?
Q = ∫I dt from 0 to ∞ = 5.0 ÷ 2
~ 5.0 / 2 = 2.5
2.5 C
? The current density in a wire of radius R is J = br. Find the current.
Rings: dA = 2πr dr, so I = ∫br(2πr) dr from 0 to R.
2πbR³/3

# 11.2
? A battery, a switch and two lamps in series. Where does the switch have to go to turn off both?
The same current runs through the whole loop.
A break anywhere stops it.
Anywhere in the loop
? A plain wire is connected across one of the two lamps. What happens to each lamp?
The current takes the path with no resistance.
The total resistance falls.
That lamp goes out, and the other gets brighter

# 11.3
? Current flows outward through a hollow cylinder of length L, from radius a to radius b. Its resistivity is ρ. Find R.
Thin shells: dR = ρ dr ÷ (2πrL)
Integrate from a to b.
ρ ln(b/a)/(2πL)
? A wire is stretched to 3 times its length with the same volume. How does R change?
The area falls to 1/3.
R = ρL ÷ A
~ 3 / (1 / 3) = 9
9 times larger

# 11.4
? Electricity is sent at 10 times the voltage with the same power. What happens to the loss in the wires?
I = P ÷ V is 10 times smaller, and the loss is I²R.
~ (1 / 10)**2 = 0.01
It falls to 1/100
? The voltage across a 10 Ω resistor is V = 20 sin(ωt). Find its average power.
P = V² ÷ R, and the average of sin² is ½.
~ 20**2 / 10 * 0.5 = 20
20 W

# 11.5
? A battery gives 1.5 A to a 5.0 Ω resistor and 1.0 A to an 8.0 Ω resistor. Find its emf and internal resistance.
ε = 1.5(5.0 + r) and ε = 1.0(8.0 + r), so 7.5 + 1.5r = 8.0 + r.
~ (8.0 - 7.5) / (1.5 - 1.0) = 1.0
~ 1.0 * (8.0 + 1.0) = 9.0
9.0 V and 1.0 Ω
? Find the resistance between opposite ends of a Wheatstone bridge where every resistor, the middle one too, is R.
By symmetry, the two middle points have the same potential.
No current flows in the middle, so take it out. Two paths of 2R are in parallel.
~ 1 / (1 / 2 + 1 / 2) = 1
R

# 11.6
? In a loop, a 6.0 V battery (r = 1.0 Ω) charges from a 12 V source through a 5.0 Ω resistor. Find I and the battery’s terminal voltage.
12 − 6.0 = I(5.0 + 1.0)
~ (12 - 6.0) / (5.0 + 1.0) = 1.0
While charging, V = ε + Ir.
~ 6.0 + 1.0 * 1.0 = 7.0
1.0 A and 7.0 V
? You get I = −0.5 A from the loop rule. Did you make a mistake?
You had to guess a direction first.
No. The current flows the other way

# 11.7
? Two batteries (10 V with 2.0 Ω, and 4.0 V with 2.0 Ω) are in parallel, both feeding a 4.0 Ω resistor. Find the voltage V across it.
Junction: (10 − V) ÷ 2.0 + (4.0 − V) ÷ 2.0 = V ÷ 4.0
7.0 − V = 0.25V
~ 7.0 / 1.25 = 5.6
5.6 V
? Which way does current flow in the 4.0 V battery?
I = (4.0 − 5.6) ÷ 2.0
~ (4.0 - 5.6) / 2.0 = -0.8
0.80 A into it, so it’s being charged

# 11.8
? A capacitor charges through R from a battery ε. Write the differential equation, and find dq/dt at t = 0.
ε − R(dq/dt) − q ÷ C = 0
At t = 0, q = 0.
ε/R
? What percent of its final charge does a capacitor have after 3 time constants?
q ÷ Q = 1 − e^{−3}
~ (1 - exp(-3)) * 100 = 95.0
95%
`;
