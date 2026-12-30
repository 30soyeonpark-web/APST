export default String.raw`
# 6.1
? A uniform disk with M = 2.0 kg and R = 0.30 m rolls at 4.0 m/s. Find its total kinetic energy.
½Mv² + ½(½MR²)(v ÷ R)² = ¾Mv²
~ 0.75 * 2.0 * 4.0**2 = 24
24 J
? What fraction of a rolling hoop’s kinetic energy is rotational?
For a hoop, ½Iω² = ½MR²(v ÷ R)² = ½Mv².
~ 0.5 / (0.5 + 0.5) = 0.5
Half

# 6.2
? A torque τ = 12 − 2θ (N·m) turns a wheel from rest. At what angle is its kinetic energy greatest, and how large is it?
K stops growing when τ = 0, at θ = 6 rad.
W = 12θ − θ²
~ 12 * 6 - 6**2 = 36
6 rad, 36 J
? A 0.10 kg·m² wheel spins at 40 rad/s. A brake stops it in 5.0 s. Find its average power.
K = ½(0.10)(1,600) = 80 J
~ 0.5 * 0.10 * 40**2 / 5.0 = 16
16 W

# 6.3
? A net torque τ = 6t N·m acts on a wheel (I = 2.0 kg·m²) at rest. Find ω at t = 4.0 s.
L = ∫6t dt = 3t² = 48
~ 3 * 4.0**2 / 2.0 = 24
24 rad/s
? A ball flies past a point in a straight line at a steady speed. Does its angular momentum about the point change?
L = mvr sin φ, and r sin φ is the closest distance.
That distance never changes.
No, it’s constant

# 6.4
? A 0.020 kg bullet at 200 m/s hits the end of a 1.0 m, 3.0 kg rod that hangs from a pivot at the other end, and it sticks. Find ω.
L before: 0.020 × 200 × 1.0 = 4.0. I after: (1/3)(3.0)(1.0²) + 0.020(1.0²) = 1.02.
~ 0.020 * 200 * 1.0 / (3.0 / 3 + 0.020) = 3.92
3.9 rad/s
? Why isn’t linear momentum conserved in that collision?
The pivot pushes on the rod during the hit.
That force acts at the pivot, so its torque about the pivot is zero.
The pivot gives an outside force but no torque

# 6.5
? A solid sphere (I = (2/5)MR²) rolls from rest down a height of 1.4 m. Find its speed. (g = 10 m/s²)
Mgh = ½Mv² + (1/5)Mv² = (7/10)Mv²
~ sqrt(10 * 1.4 / 0.7) = 4.47
4.5 m/s
? A bowling ball slides at first and then rolls. During the sliding, what does friction do to v and to ω?
Friction points backward on the ball.
It slows the ball’s center, and its torque makes it spin.
v falls and ω grows until v = Rω

# 6.6
? Derive Kepler’s third law for a circular orbit.
GMm ÷ r² = mv² ÷ r, with v = 2πr ÷ T.
Solve for T².
T² = (4π²/GM)r³
? A satellite’s orbit has r = 4 times that of another. How do their periods compare?
T goes with r^{3/2}.
~ 4**1.5 = 8
8 times longer
`;
