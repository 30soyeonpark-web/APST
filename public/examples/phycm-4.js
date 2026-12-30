export default String.raw`
# 4.1
? Water leaves a hose at 5.0 kg/s and 12 m/s, hits a wall, and stops. What force acts on the wall?
F = dp/dt = (dm/dt)v
~ 5.0 * 12 = 60
60 N
? Sand falls straight down onto a cart that rolls freely. What happens to the cart’s speed?
No outside horizontal force acts, so p stays the same.
The mass grows.
It slows down

# 4.2
? The net force on a 3.0 kg object is F = 6t − t² N. Find its velocity at t = 6 s, if it starts at rest.
J = 3t² − t³ ÷ 3 = 108 − 72
~ (3 * 6**2 - 6**3 / 3) / 3.0 = 12
12 m/s
? A force F = F₀e^{−t/τ} acts for a very long time. Find the total impulse.
J = ∫F₀e^{−t/τ} dt from 0 to ∞
The integral of e^{−t/τ} is τ.
F₀τ

# 4.3
? A 70 kg person walks 3.0 m along a 140 kg raft that floats freely. How far does the raft move?
The center of mass stays still: 70(3.0 − d) = 140d.
~ 70 * 3.0 / (70 + 140) = 1.0
1.0 m, the other way
? A 4.0 kg object at rest breaks into three pieces. Two 1.0 kg pieces go at 6.0î and 6.0ĵ m/s. Find the velocity of the third.
Its mass is 2.0 kg, and p = −6.0î − 6.0ĵ.
~ -6.0 / 2.0 = -3.0
−3.0î − 3.0ĵ m/s

# 4.4
? A 0.010 kg bullet at 300 m/s sticks in a 1.99 kg block on a string. How high does the block swing? (g = 10 m/s²)
Momentum: v = 0.010 × 300 ÷ 2.00 = 1.5 m/s
~ 0.010 * 300 / 2.00 = 1.5
Then energy: h = v² ÷ (2g)
~ 1.5**2 / (2 * 10) = 0.1125
0.11 m
? In an elastic collision, a 1.0 kg cart at 6.0 m/s hits a 2.0 kg cart at rest. Find both final velocities.
v₁ = (m₁ − m₂)v ÷ (m₁ + m₂), v₂ = 2m₁v ÷ (m₁ + m₂)
~ (1.0 - 2.0) * 6.0 / 3.0 = -2.0
~ 2 * 1.0 * 6.0 / 3.0 = 4.0
−2.0 m/s and +4.0 m/s
`;
