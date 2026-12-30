export default String.raw`
# 2.1
? A thin rod lies from x = 0 to x = 2.0 m with λ = 3 + 2x (kg/m). Find its mass.
M = ∫(3 + 2x) dx from 0 to 2 = 3(2) + 2²
~ 3 * 2 + 2**2 = 10
10 kg
? Where’s that rod’s center of mass?
∫x(3 + 2x) dx = 1.5(2²) + (2/3)(2³) = 11.3
~ 1.5 * 2**2 + 2 / 3 * 2**3 = 11.33
~ 11.33 / 10 = 1.13
1.1 m, a little toward the heavier end

# 2.2
? A block sits against a wall, and you push it with a force P at 30° above level so it slides up at a steady speed. List the forces and the friction’s direction.
Gravity down, P at an angle, the normal force from the wall.
Friction always opposes sliding.
Friction points down, because the block slides up
? A 2.0 kg object has forces F₁ = 3î + 1ĵ N and F₂ = −1î + 5ĵ N. Find its acceleration.
Net force: 2î + 6ĵ N. Divide by 2.0 kg.
~ (3 - 1) / 2.0 = 1.0
~ (1 + 5) / 2.0 = 3.0
1.0î + 3.0ĵ m/s²

# 2.3
? A 1.0 kg block and a 3.0 kg block touch on a smooth table. You push the 1.0 kg block with 12 N. What force does it put on the other?
Together: a = 12 ÷ 4.0 = 3.0 m/s².
~ 12 / 4.0 * 3.0 = 9.0
9.0 N
? A rope of mass m pulls a block of mass M with a force F at its front end. Find the tension where the rope meets the block.
a = F ÷ (M + m)
The rope’s back end pulls only the block.
MF ÷ (M + m), which is less than F

# 2.4
? A 10 kg lamp hangs from two ropes that make 45° with the ceiling. Find the tension in each. (g = 10 m/s²)
2T sin 45° = 100 N
~ 100 / (2 * sin(45)) = 70.7
71 N
? A box is at rest on a 25° ramp. What’s the total force from the ramp on the box?
The only other force is gravity.
The normal force and friction add up to balance it.
mg, straight up

# 2.5
? Blocks of 2.0 kg and 3.0 kg hang on either side of an ideal pulley. Find a and the tension. (g = 10 m/s²)
a = (3.0 − 2.0)(10) ÷ 5.0 = 2.0 m/s²
~ (3.0 - 2.0) * 10 / (3.0 + 2.0) = 2.0
T = 2.0(10 + 2.0)
~ 2.0 * (10 + 2.0) = 24
2.0 m/s² and 24 N
? A 4.0 kg object has x = 3t² − t³. When is the net force on it zero?
a = 6 − 6t, and F = ma.
~ 6 - 6 * 1 = 0
At t = 1 s

# 2.6
? Two stars of equal mass M are a distance d apart. Find the pull on a small mass at the midpoint, and its size if one star is removed.
With both, the pulls cancel.
With one: GMm ÷ (d/2)² = 4GMm ÷ d²
Zero, then 4GMm/d²
? Inside a uniform planet, at which r is gravity half of the surface value?
g grows evenly with r inside: g = g₀r ÷ R.
Outside it also reaches half, at r = √2 R.
~ sqrt(2) = 1.414
r = R/2 inside, and about 1.4R outside

# 2.7
? A block slides up a 30° ramp with μₖ = 0.20. Find its acceleration. (g = 10 m/s²)
Going up, both gravity and friction point down the ramp.
a = g(sin 30° + 0.20 cos 30°)
~ 10 * (sin(30) + 0.20 * cos(30)) = 6.73
6.7 m/s² down the ramp
? What’s its acceleration on the way back down?
Now friction points up the ramp: g(sin 30° − 0.20 cos 30°)
~ 10 * (sin(30) - 0.20 * cos(30)) = 3.27
3.3 m/s² down the ramp

# 2.8
? A spring has F = −(100x + 500x³), in SI units. How much force does it take to hold it at x = 0.20 m?
100(0.20) + 500(0.0080)
~ 100 * 0.20 + 500 * 0.20**3 = 24
24 N
? A spring with k = 60 N/m is cut in half. What’s k for each half?
Two halves in series must give back 60 N/m.
1 ÷ 60 = 2 ÷ k
~ 60 * 2 = 120
120 N/m

# 2.9
? A ball falls from rest with drag F = −bv. Write the differential equation, and give v(t).
m dv/dt = mg − bv
Separate the variables and integrate from 0.
v = (mg/b)(1 − e^{−bt/m})
? A skydiver has drag F = cv². Find the terminal speed for m = 80 kg and c = 0.25 kg/m. (g = 10 m/s²)
At terminal speed, mg = cv².
~ sqrt(80 * 10 / 0.25) = 56.6
57 m/s

# 2.10
? A 0.50 kg ball on a 1.0 m string swings as a conical pendulum at 30° from vertical. Find its speed. (g = 10 m/s²)
T cos θ = mg and T sin θ = mv² ÷ r, so tan θ = v² ÷ (gr), with r = 1.0 sin 30° = 0.50 m.
~ sqrt(10 * 0.50 * tan(30)) = 1.70
1.7 m/s
? A car speeds up along a curve. At one moment a_{c} = 3.0 m/s² and a_{t} = 4.0 m/s². Find the total acceleration.
The two parts are at right angles.
~ sqrt(3.0**2 + 4.0**2) = 5.0
5.0 m/s²
`;
