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
`;
