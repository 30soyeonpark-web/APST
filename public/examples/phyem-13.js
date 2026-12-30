export default String.raw`
# 13.1
? B = 0.20x (T, with x in m) points into the page. Find the flux through a square that goes from x = 0 to 0.50 m and is 0.50 m tall.
Φ = ∫0.20x(0.50) dx from 0 to 0.50 = 0.10 × 0.50² ÷ 2
~ 0.20 * 0.50 * 0.50**2 / 2 = 0.0125
0.013 T·m²
? A loop is turned from facing the field to being edge-on. What happens to its flux?
Φ = BA cos θ, where θ is the angle between B and the normal.
It goes from 0° to 90°.
It falls from BA to zero

# 13.2
? A coil with 50 turns and an area of 0.010 m² turns at 60 rad/s in a 0.40 T field. Find its peak emf.
Φ = NBA cos(ωt), so ε = NBAω sin(ωt).
~ 50 * 0.40 * 0.010 * 60 = 12
12 V
? A square loop (side w, resistance R) leaves a field B at a speed v. Find the current.
As it leaves, the area in the field shrinks at a rate wv.
ε = Bwv
Bwv/R

# 13.3
? A 0.40 m bar moves at 5.0 m/s on rails in a 0.50 T field, with R = 2.0 Ω. What force keeps it going at that speed?
ε = 0.50 × 0.40 × 5.0 = 1.0 V, so I = 0.50 A.
F = IlB
~ 0.50 * 0.40 * 5.0 / 2.0 * 0.40 * 0.50 = 0.10
0.10 N
? Show that the power of that force equals the heat in the resistor.
Fv = 0.10 × 5.0 = 0.50 W
~ 0.10 * 5.0 = 0.50
I²R = 0.50² × 2.0
~ 0.50**2 * 2.0 = 0.50
Both are 0.50 W

# 13.4
? A solenoid has 200 turns, a length of 0.10 m and an area of 4.0 × 10⁻⁴ m². Find L. (μ₀ = 4π × 10⁻⁷)
L = μ₀N²A ÷ l
~ 4 * pi * 1e-7 * 200**2 * 4.0e-4 / 0.10 * 1e4 = 2.01
2.0 × 10⁻⁴ H
? The current in a 0.50 H inductor is I = 3t² − 2t. Find the size of the emf at t = 1.0 s.
dI/dt = 6t − 2 = 4.0 A/s
~ 0.50 * (6 * 1.0 - 2) = 2.0
2.0 V

# 13.5
? The current in an LR circuit reaches half of its final value in 0.35 s. Find τ.
1 − e^{−t/τ} = 0.50, so t = τ ln 2.
~ 0.35 / ln(2) = 0.505
0.50 s
? R and L are in parallel with a battery that has been connected for a long time. The battery is cut off. What does the resistor do right after?
The inductor keeps its current going at first.
The only path left is through R.
It carries the inductor’s current, which then dies away with τ = L/R

# 13.6
? An LC circuit has L = 0.020 H and C = 5.0 μF. Find its period.
ω = 1 ÷ √(LC) = 1 ÷ √(1.0 × 10⁻⁷) = 3,160 rad/s
~ 1 / sqrt(0.020 * 5.0e-6) = 3162
~ 2 * pi * sqrt(0.020 * 5.0e-6) * 1000 = 1.99
2.0 × 10⁻³ s
? At what charge is the energy shared equally between C and L?
q² ÷ (2C) = ½ × Q² ÷ (2C)
~ 1 / sqrt(2) = 0.707
0.71Q
`;
