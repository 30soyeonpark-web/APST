export default String.raw`
# 12.1
? What does ∮B·dA = 0 say about magnets?
The flux out of any closed surface is always zero.
So as many field lines go in as come out.
There are no single magnetic poles
? A bar magnet is placed in a uniform magnetic field, at an angle. What happens?
The two poles are pushed in opposite directions with equal forces.
It turns to line up with the field, but isn’t pulled along

# 12.2
? A velocity selector has E = 3.0 × 10⁴ V/m and B = 0.15 T. Which speed goes straight through?
qE = qvB, so v = E ÷ B.
~ 3.0e4 / 0.15 / 1e5 = 2.0
2.0 × 10⁵ m/s
? A charge circles in a magnetic field. Show that the time for one turn doesn’t depend on its speed.
r = mv ÷ (qB) and T = 2πr ÷ v.
The v cancels.
T = 2πm/(qB)

# 12.3
? Find B on the axis of a loop (current I, radius R) at a distance x from its center.
Each dB = μ₀I dl ÷ (4π(x² + R²)). Only the part along the axis, R/√(x² + R²), adds up.
The total length is 2πR.
μ₀IR²/(2(x² + R²)^{3/2})
? A square loop with sides of 0.10 m carries 2.0 A in a 0.50 T field that lies in its plane. Find the torque.
τ = IAB sin θ, with θ = 90°.
~ 2.0 * 0.10**2 * 0.50 = 0.010
0.010 N·m

# 12.4
? A wire of radius R has J = br. Find B for r < R.
Current inside r: ∫br′(2πr′) dr′ = 2πbr³ ÷ 3
B(2πr) = μ₀(2πbr³ ÷ 3)
μ₀br²/3
? A toroid with N turns carries current I. Find B inside it at radius r.
A circle of radius r goes through all N turns.
B(2πr) = μ₀NI
μ₀NI/(2πr)
`;
