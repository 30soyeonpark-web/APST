export default String.raw`
# 5.1
? A wheel at 12 rad/s slows at 3.0 rad/s². How long does it take to stop, and through what angle does it turn?
t = 12 ÷ 3.0 = 4.0 s
θ = ω² ÷ (2α) = 144 ÷ 6.0
~ 12**2 / (2 * 3.0) = 24
4.0 s and 24 rad
? A record turns at 33 revolutions per minute. What’s that in rad/s?
One revolution is 2π rad, and one minute is 60 s.
~ 33 * 2 * pi / 60 = 3.46
3.5 rad/s

# 5.2
? A car’s tires have a radius of 0.32 m, and it speeds up at 2.4 m/s² without slipping. Find the tires’ angular acceleration.
α = a ÷ r
~ 2.4 / 0.32 = 7.5
7.5 rad/s²
? A bike chain joins a large gear (r = 0.10 m) and a small gear (r = 0.04 m). The large one turns at 8.0 rad/s. How fast does the small one turn?
The chain gives both edges the same linear speed: 0.10 × 8.0 = 0.80 m/s.
~ 0.10 * 8.0 / 0.04 = 20
20 rad/s

# 5.3
? Two torques act on a wheel: 15 N at 0.40 m counterclockwise and 25 N at 0.30 m clockwise. Find the net torque.
Counterclockwise is positive: 6.0 − 7.5
~ 15 * 0.40 - 25 * 0.30 = -1.5
1.5 N·m, clockwise
? Why is it easier to loosen a tight bolt with a longer wrench?
Torque = force × distance from the bolt.
A larger distance gives more torque for the same push.
The longer lever arm gives more torque

# 5.4
? A hoop and a solid disk have the same mass and radius. Which is harder to start spinning?
Rotational inertia grows when mass is far from the axis.
All of the hoop’s mass is at the rim.
The hoop
? A 2.0 kg rod 1.2 m long has I = (1/12)ML² about its center. Find I about one end.
Parallel axis: I = I_{cm} + Md², with d = 0.60 m.
~ 2.0 * 1.2**2 / 12 + 2.0 * 0.60**2 = 0.96
0.96 kg·m²

# 5.5
? A 30 kg child sits 2.0 m from the center of a seesaw. Where must a 40 kg child sit to balance it?
Torques must be equal: 30 × 2.0 = 40d. (g cancels.)
~ 30 * 2.0 / 40 = 1.5
1.5 m from the center, on the other side
? Can an object be moving and still be in equilibrium?
Equilibrium means zero net force and zero net torque.
That allows steady motion.
Yes, if its velocity and its spin don’t change

# 5.6
? A 6.0 N force acts on the rim of a wheel with r = 0.25 m and I = 0.30 kg·m². Find the angular acceleration.
τ = 6.0 × 0.25 = 1.5 N·m
~ 6.0 * 0.25 / 0.30 = 5.0
5.0 rad/s²
? The same torque acts on two disks. Disk B has the same mass as A but twice the radius. Compare their angular accelerations.
I = ½MR², so B has 4 times the rotational inertia.
~ 1 / 2**2 = 0.25
B’s is 1/4 of A’s
`;
