export default String.raw`
q 1.2 | The position of a particle is x(t) = 2t³ − 6t² + 4, in meters and seconds. At what time after t = 0 is it at rest?
~ 6*2*2-12*2 = 0
+ 2 s
- 1 s
- 3 s
- 4 s
= v = dx/dt = 6t² − 12t = 6t(t − 2). It’s zero at t = 0 and t = 2 s.
q 1.2 | A particle starts from rest at t = 0 with acceleration a(t) = 6t, in m/s². How far does it travel in the first 2 s?
~ 2**3 = 8
+ 8 m
- 12 m
- 24 m
- 6 m
= Integrate twice: v = 3t² and x = t³. At t = 2 s, x = 8 m.
q 1.5 | A particle’s position is r = (3t²) î + (4t) ĵ, in meters. What is its speed at t = 0.5 s?
~ sqrt(3*3+4*4) = 5
+ 5 m/s
- 7 m/s
- 4 m/s
- 3 m/s
= v = 6t î + 4 ĵ = 3 î + 4 ĵ at 0.5 s. The speed is √(9 + 16) = 5 m/s.
q 1.5 | A ball is launched at 20 m/s at 30° above flat ground. Air resistance is negligible. How long is it in the air? (g = 10 m/s²)
~ 2*20*sin(30)/10 = 2
+ 2.0 s
- 1.0 s
- 3.5 s
- 4.0 s
= The vertical velocity is 20 sin 30° = 10 m/s. It takes 1.0 s to go up and 1.0 s to come down.
q 1.3 | The graph shows the velocity of a cart. During which time is the size of its acceleration greatest?
@graph Time (s) | Velocity (m/s)
Cart: 0,0 2,2 4,2 5,6 8,3

+ From 4 s to 5 s
- From 0 s to 2 s
- From 2 s to 4 s
- From 5 s to 8 s
= Acceleration is the slope. The slopes are 1, 0, 4 and −1 m/s².
q 2.1 | A 2 kg object is at x = 0 and a 3 kg object is at x = 5 m. Where is the center of mass?
~ 15/5 = 3
+ 3.0 m
- 2.0 m
- 2.5 m
- 7.5 m
= x_cm = (2 × 0 + 3 × 5)/(2 + 3) = 3.0 m. It’s closer to the heavier object.
q 2.1 | A rod of length L has linear density λ = cx, where x is the distance from its left end. How far is its center of mass from the left end?
~ (1/3)/(1/2) = 0.667
+ 2L/3
- L/2
- L/3
- 3L/4
= x_cm = ∫x(cx)dx ÷ ∫cx dx = (L³/3)/(L²/2) = 2L/3. The rod is heavier on the right.
q 2.5 | A block slides down a frictionless ramp that makes an angle θ with the ground. What is its acceleration?
+ g sin θ
- g cos θ
- g tan θ
- g
= Only the part of gravity along the ramp isn’t balanced: ma = mg sin θ. The mass cancels.
q 2.7 | A block rests on a board. One end of the board is slowly lifted, and the block starts to slide when the angle is 37°. What is the coefficient of static friction? (sin 37° = 0.60, cos 37° = 0.80)
~ 0.6/0.8 = 0.75
+ 0.75
- 0.60
- 0.80
- 1.3
= Just before it slides, mg sin θ = μ_s mg cos θ, so μ_s = tan θ = 0.60/0.80 = 0.75.
q 2.9 | An object of mass m falls from rest with a resistive force of size bv. What is its terminal speed?
+ mg/b
- b/(mg)
- mg − b
- g/b
= At terminal speed the net force is zero: mg − bv = 0, so v = mg/b.
q 2.9 | An object of mass m is dropped from rest, and air pushes up on it with a force of size bv. Which equation gives its speed as a function of time?
+ v = (mg/b)(1 − e^(−bt/m))
- v = (mg/b)e^(−bt/m)
- v = gt − bt/m
- v = (mg/b)(1 − e^(−mt/b))
= Solving m dv/dt = mg − bv with v(0) = 0 gives this. It starts at 0 and gets close to mg/b, and the exponent bt/m has no units.
q 2.10 | A car goes over the top of a hill shaped like a circle with a radius of 40 m. What is the greatest speed at which it stays on the road? (g = 10 m/s²)
~ sqrt(400) = 20
+ 20 m/s
- 40 m/s
- 14 m/s
- 28 m/s
= At that speed the normal force is zero and gravity alone gives the circular motion: mg = mv²/r, so v = √(gr) = 20 m/s.
q 2.6 | A planet is a uniform sphere of radius R. The gravitational field at its surface is g. What is the field at a distance R/2 from its center, inside the planet?
~ 1/2 = 0.5
+ g/2
- 4g
- g/4
- g
= Only the mass inside R/2 counts, and that’s M/8. The field is G(M/8)/(R/2)² = g/2. Inside a uniform sphere it’s proportional to r.
q 2.8 | Two identical springs, each with constant k, hold up a block side by side, so both stretch the same distance. What is the spring constant of the pair?
~ 1+1 = 2
+ 2k
- k
- k/2
- 4k
= The forces add: kx + kx = (2k)x. If they were joined end to end, the constant would be k/2.
q 3.2 | A force F(x) = 6x², in newtons, acts on a particle that moves from x = 0 to x = 2 m. How much work does it do?
~ 2*2**3 = 16
+ 16 J
- 24 J
- 48 J
- 12 J
= W = ∫6x²dx = 2x³ from 0 to 2 = 16 J.
q 3.3 | The potential energy of a particle is U(x) = 3x² − 12x, in joules. Where is it in equilibrium, and is that point stable?
~ 12/6 = 2
+ x = 2 m, stable
- x = 2 m, unstable
- x = 4 m, stable
- x = 0, unstable
= F = −dU/dx = −6x + 12 is zero at x = 2 m. The second derivative of U is 6, which is positive, so it’s a minimum of U and stable.
q 3.4 | A 2.0 kg block moving at 3.0 m/s on a frictionless surface hits a spring with k = 200 N/m. How far does the spring compress?
~ 3*sqrt(2/200) = 0.3
+ 0.30 m
- 0.090 m
- 0.15 m
- 0.60 m
= ½mv² = ½kx², so x = v√(m/k) = 3.0√(0.010) = 0.30 m.
q 3.5 | A 1,000 kg car moves at a constant 20 m/s against a total resistive force of 500 N. How much power does the engine give the car?
~ 500*20/1000 = 10
+ 10 kW
- 25 kW
- 40 kW
- 200 kW
= The driving force equals the resistive force at constant speed. P = Fv = (500)(20) = 10,000 W.
q 3.4 | A small block slides from rest down a frictionless track and around a loop of radius R. What is the smallest starting height above the bottom for it to stay on the track at the top?
~ 2+0.5 = 2.5
+ 2.5R
- 2R
- 3R
- 1.5R
= At the top, the smallest speed is given by mg = mv²/R, so v² = gR. Energy: mgh = mg(2R) + ½mgR, so h = 2.5R.
q 3.2 | A block slides once around a horizontal circle of radius r on a rough table. The friction force has constant size f. How much work does friction do?
+ −2πrf
- 0
- −πr²f
- +2πrf
= Friction always points against the motion, so it takes energy along the whole path, 2πr. It isn’t a conservative force, so a closed path doesn’t give zero.
q 3.1 | A net force acts on an object for some time, and its momentum becomes 3 times as large. What happens to its kinetic energy?
~ 3**2 = 9
+ It becomes 9 times as large
- It becomes 3 times as large
- It becomes 6 times as large
- It stays the same
= K = p²/(2m), so 3 times the momentum gives 3² = 9 times the kinetic energy.
q 3.3 | A conservative force on a particle is F(x) = −4x³. If U(0) = 0, what is the potential energy?
+ U = x⁴
- U = −x⁴
- U = −12x²
- U = 12x²
= U = −∫F dx = ∫4x³dx = x⁴. The force always points back toward x = 0, so U is lowest there.
q 4.2 | A force F(t) = 12t − 3t², in newtons, acts on a 2.0 kg object from t = 0 to t = 2 s. The object starts from rest. What is its final speed?
~ (6*4-8)/2 = 8
+ 8.0 m/s
- 6.0 m/s
- 16 m/s
- 24 m/s
= Impulse J = ∫(12t − 3t²)dt = 6t² − t³ = 24 − 8 = 16 N·s. v = J/m = 8.0 m/s.
q 4.4 | A 1.0 kg cart moving at 4.0 m/s has an elastic collision with a 3.0 kg cart at rest. What is the velocity of the 1.0 kg cart afterward?
~ (1-3)/(1+3)*4 = -2
+ −2.0 m/s
- 0 m/s
- +1.0 m/s
- +2.0 m/s
= For an elastic collision with a target at rest, v₁ = (m₁ − m₂)v₀/(m₁ + m₂) = (−2/4)(4.0) = −2.0 m/s. It bounces back.
q 4.3 | A 3.0 kg shell at rest explodes into three equal pieces. One moves east at 6 m/s and one moves north at 8 m/s. What is the speed of the third?
~ sqrt(36+64) = 10
+ 10 m/s
- 14 m/s
- 7 m/s
- 2 m/s
= The momenta must add to zero. The first two add to √(6² + 8²) = 10 kg·m/s, so the third piece moves at 10 m/s the opposite way (southwest).
q 4.4 | A bullet of mass m hits and stays in a block of mass 9m that is at rest. What fraction of the kinetic energy is lost in the collision?
~ 1-1/10 = 0.9
+ 9/10
- 1/10
- 1/9
- 1/2
= The final speed is v/10, so the final kinetic energy is ½(10m)(v/10)² = K/10. The other 9/10 is lost.
q 4.1 | A person of mass 60 kg stands at one end of a 40 kg boat that floats at rest in still water. The person walks 5.0 m along the boat. How far does the boat move relative to the shore?
~ 60*5/100 = 3
+ 3.0 m
- 2.0 m
- 5.0 m
- 7.5 m
= The center of mass stays still. If the boat moves d back, the person moves 5.0 − d forward: 60(5.0 − d) = 40d, so d = 3.0 m.
q 5.4 | A thin rod of mass M and length L has I = ML²/12 about its center. What is its rotational inertia about one end?
~ 1/12+1/4 = 0.3333
+ ML²/3
- ML²/6
- ML²/4
- 7ML²/12
= Parallel axis theorem: I = I_cm + Md² = ML²/12 + M(L/2)² = ML²/3.
q 5.1 | A wheel turns with angular position θ(t) = t³ − 3t, in radians. What is its angular acceleration at t = 2 s?
~ 6*2 = 12
+ 12 rad/s²
- 9 rad/s²
- 6 rad/s²
- 2 rad/s²
= ω = 3t² − 3 and α = dω/dt = 6t. At 2 s, α = 12 rad/s². The value 9 is ω.
q 5.6 | A light string is wrapped around a solid disk of mass M and radius R that turns on a fixed axis. A block of mass M hangs from the string and is released. What is the block’s acceleration? (I = ½MR²)
~ 1/1.5 = 0.667
+ 2g/3
- g/2
- g/3
- g
= Block: Mg − T = Ma. Disk: TR = ½MR²(a/R), so T = ½Ma. Then Mg = (3/2)Ma and a = 2g/3.
q 5.5 | A uniform 100 N beam is held level by a hinge at one end and by a cable at the other end that makes a 30° angle with the beam. What is the tension in the cable?
~ 100*0.5/sin(30) = 100
+ 100 N
- 50 N
- 58 N
- 200 N
= Torques about the hinge: T L sin 30° = (100 N)(L/2). So T = 50/0.50 = 100 N.
q 5.6 | A rod is held level by a hinge at one end and is then let go. What is its angular acceleration at that moment? (I = ML²/3)
~ 0.5*3 = 1.5
+ 3g/(2L)
- g/L
- 2g/(3L)
- g/(2L)
= Gravity acts at the center: τ = MgL/2. α = τ/I = (MgL/2)/(ML²/3) = 3g/(2L).
q 6.5 | A solid sphere (I = 2MR²/5) rolls without slipping. What fraction of its total kinetic energy is rotational?
~ 0.4/1.4 = 0.2857
+ 2/7
- 2/5
- 5/7
- 1/2
= K_rot = ½(2/5)Mv² = (1/5)Mv² and K_trans = ½Mv². The fraction is (1/5)/(7/10) = 2/7.
q 6.4 | A child of mass m stands at the edge of a merry-go-round with radius R and rotational inertia 2mR², which turns at ω. The child walks to the center. What is the new angular speed?
~ 3/2 = 1.5
+ 3ω/2
- 2ω/3
- 3ω
- ω
= Angular momentum is conserved. The rotational inertia goes from 2mR² + mR² = 3mR² to 2mR², so ω becomes 3ω/2.
q 6.3 | A 2.0 kg particle moves at 3.0 m/s along the line y = 4.0 m, parallel to the x-axis. What is the size of its angular momentum about the origin?
~ 2*3*4 = 24
+ 24 kg·m²/s
- 6.0 kg·m²/s
- 0 kg·m²/s
- 48 kg·m²/s
= L = mvr sin θ, and r sin θ is the shortest distance from the origin to the line, 4.0 m. It stays the same as the particle moves.
q 6.6 | A satellite moves in a circular orbit of radius r around a planet of mass M. What is its total energy, if U = 0 at an infinite distance?
~ 0.5-1 = -0.5
+ −GMm/(2r)
- −GMm/r
- GMm/(2r)
- 0
= GMm/r² = mv²/r gives K = GMm/(2r). U = −GMm/r, so the total is −GMm/(2r). It’s negative because the satellite is bound.
q 6.2 | A constant torque of 5.0 N·m turns a wheel through 8.0 rad from rest. The wheel’s rotational inertia is 0.20 kg·m². What is its final angular speed?
~ sqrt(2*40/0.2) = 20
+ 20 rad/s
- 14 rad/s
- 40 rad/s
- 200 rad/s
= Work = τθ = 40 J = ½Iω², so ω = √(80/0.20) = 20 rad/s.
q 7.1 | The equation of motion of an object is d²x/dt² = −16x. What is its period?
+ π/2 s
- 2π s
- π/8 s
- 8π s
= For simple harmonic motion d²x/dt² = −ω²x, so ω = 4 rad/s and T = 2π/ω = π/2 s.
q 7.3 | An object’s position is x = 0.20 cos(5t), in meters. What is its greatest acceleration?
~ 0.2*25 = 5
+ 5.0 m/s²
- 1.0 m/s²
- 0.20 m/s²
- 4.0 m/s²
= a_max = Aω² = (0.20)(5²) = 5.0 m/s². The value 1.0 is the greatest speed, Aω.
q 7.4 | An oscillator on a spring has amplitude A. At what distance from equilibrium are its kinetic and potential energies equal?
~ sqrt(0.5) = 0.707
+ A/√2
- A/2
- A/4
- A/3
= ½kx² must be half of ½kA², so x² = A²/2 and x = A/√2.
q 7.5 | A uniform rod of length L swings from a pivot at one end. What is its period for small angles? (I = ML²/3)
~ (1/3)/(1/2) = 0.667
+ 2π√(2L/(3g))
- 2π√(L/g)
- 2π√(L/(3g))
- 2π√(3g/(2L))
= T = 2π√(I/(Mgd)) with d = L/2: I/(Mgd) = (ML²/3)/(MgL/2) = 2L/(3g).
q 7.2 | A simple pendulum has a period T on Earth. It’s taken to a moon where the gravitational field is g/4. What is its period there?
~ sqrt(4) = 2
+ 2T
- 4T
- T/2
- T
= T = 2π√(L/g). One fourth of the field makes the period √4 = 2 times as long.
`;
