export default String.raw`
# 3.1
? A 2.0 kg object has v = 3î − 4ĵ m/s. Find its kinetic energy.
v² = 9 + 16 = 25
~ 0.5 * 2.0 * (3**2 + 4**2) = 25
25 J
? K of an object grows as K = 8t² (J), and m = 4.0 kg. Find its speed and the net force on it.
½(4.0)v² = 8t², so v = 2t.
~ sqrt(2 * 8 / 4.0) = 2.0
a = 2 m/s²
~ 4.0 * 2 = 8.0
v = 2t m/s, F = 8.0 N

# 3.2
? F = 10e^{−x} N acts from x = 0 to x = 2 m. Find the work.
∫10e^{−x} dx = 10(1 − e^{−2})
~ 10 * (1 - exp(-2)) = 8.65
8.6 J
? A force F = 2yî + 3xĵ moves a particle from (0, 0) along the x-axis to (2, 0), and then up to (2, 1). Find the work.
Along the x-axis y = 0, so F_{x} = 0 and W = 0.
Going up, F_{y} = 3(2) = 6 N over 1 m.
~ 3 * 2 * 1 = 6
6 J

# 3.3
? U = 5 ÷ x (in J, with x in m). Find the force at x = 0.50 m.
F = −dU/dx = 5 ÷ x²
~ 5 / 0.50**2 = 20
20 N, pushing outward
? U = 2x⁴ − 4x². Find the equilibrium points, and say which are stable.
dU/dx = 8x³ − 8x = 0 gives x = 0, ±1.
The second derivative is 24x² − 8: negative at 0 and positive at ±1.
~ 24 * 1 - 8 = 16
x = ±1 are stable, x = 0 is unstable

# 3.4
? A rocket leaves a planet of mass M and radius R. Find the speed it needs to escape.
At the end, K and U are both zero, so ½mv² = GMm ÷ R.
The rocket’s mass cancels.
√(2GM/R)
? A block slides on a frictionless loop of radius R. From what height must it start so it just stays on at the top?
At the top, mg = mv² ÷ R, so v² = gR.
mgh = 2mgR + ½mgR
~ 2 + 0.5 = 2.5
2.5R

# 3.5
? F = 4.0t N pushes a 2.0 kg cart from rest. Find the power at t = 3.0 s.
a = 2.0t, so v = 1.0t² = 9.0 m/s, and F = 12 N.
~ 4.0 * 3.0 * 1.0 * 3.0**2 = 108
110 W
? A car’s drag is cv². How many times more power does it need to go twice as fast?
P = Fv = cv³
~ 2**3 = 8
8 times
`;
