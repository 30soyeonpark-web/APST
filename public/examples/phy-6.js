export default String.raw`
# 6.1
? A flywheel with I = 5.0 kg·m² slows from 20 rad/s to 10 rad/s. How much energy does it give off?
½I(ω₁² − ω₂²) = ½ × 5.0 × (400 − 100)
~ 0.5 * 5.0 * (20**2 - 10**2) = 750
750 J
? Two wheels spin with the same angular speed. Wheel B has half the rotational inertia. Which holds more energy?
K = ½Iω²
With the same ω, K goes with I.
Wheel A, twice as much

# 6.2
? A string pulls with 10 N on a pulley of radius 0.20 m, and 1.5 m of string unwinds. How much work is done?
Angle: 1.5 ÷ 0.20 = 7.5 rad. Torque: 10 × 0.20 = 2.0 N·m.
~ 10 * 0.20 * 1.5 / 0.20 = 15
15 J, the same as force × distance
? A motor supplies a torque of 40 N·m at 150 rad/s. What’s its power?
P = τω
~ 40 * 150 = 6000
6,000 W

# 6.3
? A 25 kg child runs at 3.0 m/s along a line that just touches the edge of a merry-go-round of radius 2.0 m. Find the child’s angular momentum about the center.
L = mvr, because the path is at a right angle to the radius at the edge.
~ 25 * 3.0 * 2.0 = 150
150 kg·m²/s
? A wheel with L = 24 kg·m²/s stops in 8.0 s. Find the average torque.
τ = ΔL ÷ Δt
~ 24 / 8.0 = 3.0
3.0 N·m, against the spin

# 6.4
? A merry-go-round with I = 250 kg·m² is at rest. The child in the last topic (L = 150 kg·m²/s) jumps on at the edge. The child adds mr² = 100 kg·m². Find the final angular speed.
Angular momentum is conserved: 150 = (250 + 100)ω
~ 150 / (250 + 100) = 0.43
0.43 rad/s
? A diver spins faster after tucking in. Where does the extra kinetic energy come from?
L stays the same, but K = L² ÷ (2I) goes up when I goes down.
Muscles pull the arms and legs inward.
From the work done by the diver’s muscles

# 6.5
? A ball rolls without slipping at 4.0 m/s. How fast is the top of the ball moving, and the point touching the ground?
The top has v from moving plus v from spinning.
At the bottom they cancel.
~ 2 * 4.0 = 8.0
8.0 m/s at the top, 0 at the bottom
? A sphere rolls up a ramp and an equal sphere slides up a smooth ramp, both starting at the same speed. Which goes higher?
The rolling one also has rotational energy.
All of its energy turns into height, if it doesn’t slip.
The rolling sphere

# 6.6
? Satellite B orbits at 4 times the radius of satellite A. How do their speeds compare?
v = √(GM ÷ r)
~ 1 / sqrt(4) = 0.5
B moves half as fast
? A comet speeds up as it gets closer to the Sun. Explain with energy and with angular momentum.
Gravitational potential energy falls, so kinetic energy rises.
Gravity points at the Sun, so its torque is zero and L is conserved.
A smaller r needs a larger v, in both views
`;
