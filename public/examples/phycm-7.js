export default String.raw`
# 7.1
? Show that x = A cos(ωt) solves d²x/dt² = −ω²x.
The first derivative is −Aω sin(ωt).
The second is −Aω² cos(ωt), and that’s −ω² times x.
It works for any A
? A small ball in a smooth round bowl of radius R is pushed a little. What’s ω?
For small angles, a_{t} = −g sin θ ≈ −gθ, with s = Rθ.
d²θ/dt² = −(g/R)θ
√(g/R), like a pendulum of length R

# 7.2
? A block is hung from a spring and stretches it by 0.090 m. Find the period if it bounces. (g = 10 m/s²)
k = mg ÷ 0.090, so m ÷ k = 0.0090.
~ 2 * pi * sqrt(0.090 / 10) = 0.596
0.60 s
? A block on a spring has U = 50x² (J). Its mass is 1.0 kg. Find ω.
½k = 50, so k = 100 N/m.
~ sqrt(100 / 1.0) = 10
10 rad/s

# 7.3
? A block has x = 0.050 m and v = 0.40 m/s at t = 0, with ω = 8.0 rad/s. Find the amplitude.
A² = x² + (v ÷ ω)²
~ sqrt(0.050**2 + (0.40 / 8.0)**2) = 0.0707
0.071 m
? x = 0.20 cos(5t). Find the first time the block reaches x = 0.10 m.
cos(5t) = 0.50, so 5t = π ÷ 3.
~ pi / 3 / 5 = 0.209
0.21 s

# 7.4
? Where in SHM is the kinetic energy three times the potential energy?
U is then ¼ of the total: ½kx² = ¼(½kA²).
~ sqrt(1 / 4) = 0.5
x = ±A/2
? A 0.40 kg block oscillates with A = 0.10 m and ω = 5.0 rad/s. Another 0.40 kg lump drops onto it straight down as it passes the middle, and sticks. Find the new amplitude.
v goes from 0.50 to 0.25 m/s, and ω becomes 5.0 ÷ √2 = 3.54 rad/s.
~ 0.10 * 5.0 / 2 / (5.0 / sqrt(2)) = 0.0707
0.071 m

# 7.5
? A hoop of radius R hangs on a nail and swings a little. Find its period.
About the rim, I = MR² + MR² = 2MR², and d = R.
T = 2π√(I ÷ (Mgd))
2π√(2R/g)
? A torsion pendulum has τ = −0.80θ (N·m) and I = 0.050 kg·m². Find its period.
ω = √(κ ÷ I) = √16 = 4.0 rad/s
~ 2 * pi / sqrt(0.80 / 0.050) = 1.57
1.6 s
`;
