export default String.raw`
# 5.1
? A wheel has α = 6t rad/s² and starts from rest. Find ω and θ at t = 2.0 s.
ω = 3t², θ = t³
~ 3 * 2.0**2 = 12
~ 2.0**3 = 8.0
12 rad/s and 8.0 rad
? A disk’s angular acceleration is α = −0.50ω. How long until ω is half of its first value?
ω = ω₀e^{−0.50t}, so 0.50t = ln 2.
~ ln(2) / 0.50 = 1.39
1.4 s

# 5.2
? A point on a wheel with r = 0.40 m has θ = 1.5t². Find its tangential and centripetal accelerations at t = 1.0 s.
ω = 3t and α = 3 rad/s².
~ 0.40 * 3 = 1.2
~ 0.40 * 3.0**2 = 3.6
1.2 m/s² and 3.6 m/s²
? A yo-yo’s string unwinds from an axle of radius 0.50 cm as it falls at 0.20 m/s. How fast does it spin?
v = rω
~ 0.20 / 0.0050 = 40
40 rad/s

# 5.3
? r = 3î + 2ĵ m and F = 4î − 1ĵ N. Find the torque.
τ = (xF_{y} − yF_{x})k̂ = (3(−1) − 2(4))k̂
~ 3 * -1 - 2 * 4 = -11
−11k̂ N·m, clockwise
? A uniform rod of mass M and length L is hinged at one end and held level. Find the torque of gravity about the hinge.
Gravity acts at the center of mass, L/2 from the hinge.
The angle is 90°.
MgL/2

# 5.4
? A rod from x = 0 to L has λ = cx. Find its rotational inertia about x = 0, in terms of its mass M.
I = ∫x²(cx) dx = cL⁴ ÷ 4
M = ∫cx dx = cL² ÷ 2
ML²/2
? A solid disk (½MR²) is spun about an axis at its rim, parallel to the center axis. Find I.
Parallel axis: add MR².
~ 0.5 + 1 = 1.5
3MR²/2

# 5.5
? A 3.0 m uniform beam of 12 kg is hinged at a wall and held level by a cable at its far end, 37° above the beam. Find the tension. (g = 10 m/s²)
Torques about the hinge: T(3.0) sin 37° = 120 × 1.5
~ 120 * 1.5 / (3.0 * sin(37)) = 99.7
100 N
? What horizontal force does the hinge put on that beam?
It must balance the cable’s pull toward the wall: T cos 37°
~ 99.7 * cos(37) = 79.6
80 N, away from the wall

# 5.6
? A string is wrapped around a solid cylinder of mass M. The end is held, and the cylinder falls. Find its acceleration.
Mg − T = Ma, and TR = ½MR²(a ÷ R), so T = ½Ma.
~ 1 / 1.5 = 0.667
2g/3
? Find the tension in that string.
T = ½M(2g/3)
~ 0.5 * 2 / 3 = 0.333
Mg/3
`;
