export default String.raw`
q 1.1 | A = 6î − 8ĵ. What is its magnitude?
+ 10
- 14
- 2
- 100
= √(6² + 8²) = √100 = 10.

q 1.2 | An object’s position is x = 4t² − t³. What is its velocity at t = 2 s?
+ 4 m/s
- 8 m/s
- 16 m/s
- −4 m/s
= v = 8t − 3t² = 16 − 12 = 4 m/s.

q 1.2 | An object’s velocity is v = 5 + 2t². What is its acceleration at t = 3 s?
+ 12 m/s²
- 23 m/s²
- 6 m/s²
- 33 m/s²
= a = dv/dt = 4t = 12 m/s².

q 1.3 | An object starts at rest with a = 12t². What is its velocity at t = 2 s?
+ 32 m/s
- 48 m/s
- 96 m/s
- 24 m/s
= v = ∫12t² dt = 4t³ = 4(8) = 32 m/s.

q 1.3 | When may you use x = x₀ + v₀t + ½at²?
+ Only when acceleration is constant
- Only when velocity is constant
- Always
- Only for falling objects
= The equation comes from integrating a constant acceleration. If a changes, you have to integrate again.

q 1.5 | A particle’s position is r = t³î + 6tĵ. Which describes its acceleration?
+ It points along x and grows with time
- It points along y and is constant
- It’s zero
- It points along x and is constant
= Taking the derivative twice gives a = 6tî.

f 1.2, 1.3 | A cart that changes its mind (Mathematical Routines)
A cart moves along the x-axis with velocity v = 12t − 3t², in m/s with t in seconds. At t = 0 it’s at x = 0.

a 2 | Find the time when the velocity is largest, and that velocity.
* a = 12 − 6t = 0, so t = 2 s
* 12 m/s
= a = dv/dt = 12 − 6t. It’s zero at t = 2 s. Then v = 24 − 12 = 12 m/s.
a 2 | Derive an expression for the position as a function of time.
* Integrates v
* x = 6t² − t³
= x = ∫(12t − 3t²) dt = 6t² − t³, and the constant is 0.
a 2 | Find where the cart turns around.
* v = 0 at t = 4 s
* 32 m
= v = 3t(4 − t) = 0 at t = 4 s. x = 6(16) − 64 = 32 m.
a 2 | Find the total distance traveled from t = 0 to t = 6 s.
* x(6) = 0
* 64 m
= x(6) = 216 − 216 = 0. It goes 32 m out and 32 m back, so the distance is 64 m.

f 1.2, 1.3 | From acceleration to position (Mathematical Routines)
A particle moves along the x axis with a = 6t − 4 (in m/s²). At t = 0 it’s at x = 2.0 m with v = −2.0 m/s.
a 1 | Derive an expression for the velocity.
* v = 3t² − 4t − 2
= v = −2.0 + ∫(6t − 4)dt = 3t² − 4t − 2.
a 1 | Derive an expression for the position.
* x = t³ − 2t² − 2t + 2
= x = 2.0 + ∫v dt = t³ − 2t² − 2t + 2.
a 1 | Calculate the time when the velocity is smallest.
~ 4/6 = 0.667
* 0.67 s
= The velocity is smallest when a = 0: t = 4/6 = 0.67 s.
a 1 | Calculate the average velocity from t = 0 to t = 3.0 s.
~ (27-18-6+2-2)/3 = 1
* 1.0 m/s
= x(3.0) = 27 − 18 − 6 + 2 = 5.0 m. (5.0 − 2.0)/3.0 = 1.0 m/s.

f 1.2 | Slowing in water (Mathematical Routines)
A boat turns off its engine at speed v₀. After that its acceleration is a = −bv, where b is a constant.
a 2 | Derive an expression for the speed as a function of time.
* dv/v = −b dt
* v = v₀e^{−bt}
= dv/dt = −bv, so dv/v = −b dt. Integrating gives ln(v/v₀) = −bt, so v = v₀e^{−bt}.
a 1 | Derive the total distance that the boat travels.
* v₀/b
= x = ∫₀^{∞} v₀e^{−bt} dt = v₀/b.
a 1 | The boat slows from 8.0 m/s to 4.0 m/s in 5.0 s. Calculate b.
~ ln(2)/5 = 0.1386
* 0.14 s⁻¹
= 0.50 = e^{−5.0b}, so b = ln 2/5.0 = 0.14 s⁻¹.
a 1 | Describe the velocity–time graph.
* It falls steeply at first and then levels off toward zero
= It starts at v₀, falls quickly at first, and gets flatter as it approaches zero.

f 1.3 | Reading an acceleration graph (Translation Between Representations)
A cart starts from rest at t = 0. The graph shows its acceleration.
@grid Time (s) | Acceleration (m/s²)
Cart: 0,0 2,4 5,4 7,0

a 1 | Calculate the velocity at t = 2 s.
~ 0.5*2*4 = 4
* 4.0 m/s
= The area is ½(2)(4) = 4.0 m/s.
a 1 | Calculate the velocity at t = 7 s.
~ 4+12+4 = 20
* 20 m/s
= 4 + (4)(3) + ½(2)(4) = 20 m/s.
a 2 | Derive the velocity for the first 2 s as a function of time, and use it to find the displacement at t = 2 s.
~ 8/3 = 2.667
* v = t²
* 2.7 m
= a = 2t, so v = ∫2t dt = t². x = ∫t² dt = t³/3 = 8/3 = 2.7 m.
a 1 | Describe the shape of the velocity graph from 5 s to 7 s.
* It rises, but gets flatter
= The acceleration is positive but falling, so the velocity still rises and the curve gets flatter until it’s level at 7 s.

f 1.5 | A position vector (Mathematical Routines)
A particle’s position is **r** = (3.0t²)î + (4.0t − t³)ĵ, in meters.
a 1 | Derive its velocity vector.
* v = 6.0t î + (4.0 − 3t²) ĵ
= **v** = d**r**/dt = (6.0t)î + (4.0 − 3t²)ĵ.
a 1 | Calculate its speed at t = 1.0 s.
~ sqrt(36+1) = 6.08
* 6.1 m/s
= **v** = 6.0î + 1.0ĵ, so v = √37 = 6.1 m/s.
a 1 | Derive its acceleration vector.
* a = 6.0 î − 6t ĵ
= **a** = d**v**/dt = 6.0î − 6tĵ.
a 1 | Calculate the time when it moves parallel to the x axis.
~ sqrt(4/3) = 1.155
* 1.2 s
= The y part of the velocity is zero: 4.0 = 3t², so t = 1.2 s.

f 1.5 | Hitting a target on a hill (Mathematical Routines)
A ball is launched at speed v₀ and angle θ above level ground toward a wall at a distance D.
a 2 | Derive an expression for the height y at which it hits the wall.
* t = D/(v₀ cos θ)
* y = D tan θ − gD²/(2v₀² cos² θ)
= t = D/(v₀ cos θ). y = v₀ sin θ·t − ½gt² = D tan θ − gD²/(2v₀² cos² θ).
a 1 | Calculate y for v₀ = 20 m/s, θ = 45° and D = 30 m. Use g = 9.8 m/s².
~ 30-9.8*900/(2*400*0.5) = 7.95
* 8.0 m
= y = 30 − (9.8)(900)/(2 × 400 × 0.50) = 8.0 m.
a 1 | Determine whether the ball is going up or down when it hits.
~ 14.14-9.8*30/14.14 = -6.65
* Down
= t = 30/14.1 = 2.1 s. v_y = 14.1 − (9.8)(2.1) = −6.7 m/s, so it’s going down.

f 1.4, 1.5 | Rain on a window (Mathematical Routines)
Rain falls straight down at 8.0 m/s. A train moves east at 15 m/s.
a 1 | Calculate the speed of the rain as seen from the train.
~ sqrt(64+225) = 17
* 17 m/s
= The rain has a westward velocity of 15 m/s in the train’s frame: √(8.0² + 15²) = 17 m/s.
a 1 | Calculate the angle of the streaks on the side window, measured from the vertical.
~ atan(15/8) = 61.9
* 62°
= tan θ = 15/8.0, so θ = 62°.
a 1 | The train speeds up. Predict the effect on the streaks.
* They get closer to horizontal
= The sideways part grows, so the angle from the vertical gets larger.
a 1 | Write the general vector equation that connects the three velocities.
* v(rain, train) = v(rain, ground) − v(train, ground)
= **v**(rain, train) = **v**(rain, ground) − **v**(train, ground).

f 1.2 | An acceleration that depends on position (Mathematical Routines)
A particle starts from rest at x = 0 with a = 4.0x + 2.0 (SI units).
a 2 | Use a = v dv/dx to derive the speed as a function of position.
* ∫v dv = ∫(4.0x + 2.0)dx
* v = √(4.0x² + 4.0x)
= ½v² = 2.0x² + 2.0x, so v = √(4.0x² + 4.0x).
a 1 | Calculate the speed at x = 3.0 m.
~ sqrt(36+12) = 6.93
* 6.9 m/s
= v = √(36 + 12) = 6.9 m/s.
a 1 | Explain why v = v₀ + at can’t be used here.
* The acceleration isn’t constant
= That equation works only for a constant acceleration.
a 1 | Show where a = v dv/dx comes from.
* The chain rule: dv/dt = (dv/dx)(dx/dt)
= a = dv/dt = (dv/dx)(dx/dt) = v dv/dx.

f 1.1, 1.5 | Adding vectors (Mathematical Routines)
**A** = 3.0î + 4.0ĵ and **B** = 5.0î − 2.0ĵ.
a 1 | Calculate **A** + **B** and its length.
~ sqrt(64+4) = 8.25
* 8.0î + 2.0ĵ; 8.2
= **A** + **B** = 8.0î + 2.0ĵ, with a length of √68 = 8.2.
a 1 | Calculate the angle of **A** above the x axis.
~ atan(4/3) = 53.1
* 53°
= tan θ = 4.0/3.0, so θ = 53°.
a 1 | Write the unit vector in the direction of **A**.
~ 3/5 = 0.6
* 0.60î + 0.80ĵ
= **A** has a length of 5.0, so the unit vector is 0.60î + 0.80ĵ.
a 1 | Find a vector **C** for which **A** + **B** + **C** = 0.
* −8.0î − 2.0ĵ
= **C** = −(**A** + **B**) = −8.0î − 2.0ĵ.

f 1.2, 1.3 | Dropping past a window (Mathematical Routines)
A ball is dropped from a roof. It takes 0.20 s to pass a window 1.8 m tall. Use g = 10 m/s².
a 1 | Calculate its speed at the top of the window.
~ (1.8-5*0.04)/0.2 = 8
* 8.0 m/s
= 1.8 = v(0.20) + 5(0.20²), so v = 8.0 m/s.
a 1 | Calculate the distance from the roof to the top of the window.
~ 64/20 = 3.2
* 3.2 m
= h = v²/2g = 64/20 = 3.2 m.
a 1 | Calculate its speed at the bottom of the window.
~ 8+2 = 10
* 10 m/s
= v = 8.0 + (10)(0.20) = 10 m/s.
a 1 | A second window of the same height is lower down. Predict the time to pass it, and explain.
* Less than 0.20 s, because the ball is faster
= It’s shorter. The ball is moving faster, so it covers 1.8 m in less time.

f 1.2 | Fitting data with a curve (Experimental Design and Analysis)
A sensor records a cart that starts from rest. Students think that x = Ct^{n}.
@table t (s) | x (m)
1.0 | 0.40
2.0 | 3.2
3.0 | 10.8

a 2 | Use the data to find n and C.
~ log(3.2/0.4)/log(2) = 3
~ 0.4*27 = 10.8
* n = 3
* C = 0.40 m/s³
= At t = 1.0 s, x = C = 0.40. Doubling the time gives 8 times the distance, so 2^{n} = 8 and n = 3. Check: 0.40 × 27 = 10.8.
a 1 | Derive the acceleration as a function of time.
* a = 2.4t
= v = 1.2t² and a = 2.4t.
a 1 | State a graph that would be a straight line with slope n.
* log x against log t
= log x = log C + n log t, so a graph of log x against log t has a slope of n.
a 1 | Explain whether the force on the cart could be constant.
* No, because the acceleration grows with time
= It couldn’t. The acceleration grows with time, so the net force does too.

f 1.5 | Throwing from a cliff (Qualitative/Quantitative Translation)
Two stones are thrown from a cliff of height H at the same speed v₀. Stone 1 goes straight up. Stone 2 goes straight down.
a 1 | Predict which stone is faster when it reaches the ground, without equations.
* The same speed
= They’re equal. Stone 1 comes back down past the edge at speed v₀, just like stone 2.
a 1 | Derive an expression for the speed at the ground.
* v = √(v₀² + 2gH)
= v² = v₀² + 2gH for both, so v = √(v₀² + 2gH).
a 1 | Derive the difference between their times in the air.
* 2v₀/g
= Stone 1 first needs 2v₀/g to go up and come back to the edge. After that the motions are the same. So the difference is 2v₀/g.
a 1 | A third stone is thrown sideways at v₀. Compare its speed at the ground.
* The same speed, in a different direction
= It’s also √(v₀² + 2gH), because v_x² = v₀² and v_y² = 2gH. Its direction is different.

f 1.4 | Two cars meet (Mathematical Routines)
Car A is at x = 0 and moves at a constant 20 m/s. Car B starts at x = 150 m and moves toward A from rest with an acceleration of 2.0 m/s².
a 1 | Write equations for the two positions.
* x_A = 20t and x_B = 150 − 1.0t²
= x_A = 20t, and x_B = 150 − ½(2.0)t² = 150 − 1.0t².
a 1 | Calculate the time when they meet.
~ -10+sqrt(100+150) = 5.81
* 5.8 s
= 20t = 150 − t², so t = −10 + √250 = 5.8 s.
a 1 | Calculate the place where they meet.
~ 20*5.81 = 116.2
* 116 m
= x = (20)(5.81) = 116 m.
a 1 | Calculate B’s speed as seen from A at that moment.
~ 20+2*5.81 = 31.6
* 32 m/s
= B moves at −11.6 m/s: −11.6 − 20 = −31.6 m/s, a speed of 32 m/s.

f 1.2, 1.3 | Which statement is right? (Qualitative/Quantitative Translation)
A particle’s position is x = t³ − 6t² + 9t (SI units).
a 1 | Calculate the times when it’s at rest.
~ (12+sqrt(144-108))/6 = 3
~ (12-sqrt(144-108))/6 = 1
* 1.0 s and 3.0 s
= v = 3t² − 12t + 9 = 3(t − 1)(t − 3), so at t = 1.0 s and 3.0 s.
a 1 | Determine when it moves in the negative direction.
* From 1.0 s to 3.0 s
= v is negative between the two times: 1.0 s < t < 3.0 s.
a 1 | Calculate the total distance traveled from t = 0 to t = 3.0 s.
~ 4+4 = 8
* 8.0 m
= x(0) = 0, x(1) = 4 and x(3) = 0. The distance is 4 + 4 = 8.0 m.
a 1 | Determine when it speeds up in the first 3 s.
* From 1.0 s to 2.0 s
= a = 6t − 12 is negative before 2.0 s. The particle speeds up when v and a have the same sign: from 1.0 s to 2.0 s.
`;
