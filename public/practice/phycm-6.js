export default String.raw`
q 6.2 | A net torque τ = 6θ² acts on a wheel at rest with I = 4 kg·m². What is ω after 2 rad?
+ 2√2 rad/s
- 4 rad/s
- 16 rad/s
- 2 rad/s
= W = ∫6θ² dθ = 2θ³ = 16 J = ½(4)ω², so ω = √8 = 2√2 rad/s.

q 6.3 | An object’s angular momentum about a point is constant. What must be true?
+ The net torque about that point is zero
- The net force is zero
- The object is at rest
- Its kinetic energy is constant
= τ = dL/dt. If L doesn’t change, the net torque is zero. A force can still act, as in an orbit.

q 6.3 | A particle has r = 2î + 1ĵ m and p = 3î kg·m/s. What is its angular momentum about the origin?
+ −3k̂
- +6k̂
- +3k̂
- 0
= 2î × 3î = 0, and 1ĵ × 3î = −3k̂.

q 6.5 | A disk and a hoop with the same mass and radius roll down the same ramp. On which is the friction force larger?
+ The hoop
- The disk
- They’re equal
- Friction is zero on both
= f = Mg sin θ × I/(I + MR²). For the hoop it’s ½, and for the disk it’s ⅓.

q 6.6 | A satellite moves from a circular orbit to one with a larger radius. How do its kinetic and total energy change?
+ Kinetic decreases, total increases
- Both increase
- Both decrease
- Kinetic increases, total decreases
= K = GMm/(2r) gets smaller, while E = −GMm/(2r) gets closer to zero, so it’s larger.

q 6.6 | A planet’s orbit has a radius 4 times Earth’s. How long is its year?
+ 8 Earth years
- 4 Earth years
- 16 Earth years
- 64 Earth years
= T² ∝ r³. 4³ = 64, and √64 = 8.

f 6.1, 6.4, 6.5 | A yo-yo falling (Mathematical Routines)
A uniform disk of mass M and radius R has a light string around its edge. The end of the string is held still, and the disk is released from rest. I = ½MR².

a 3 | Derive an expression for the disk’s linear acceleration.
* Mg − T = Ma
* TR = ½MR²α, with a = Rα
* a = 2g/3
= Mg − T = Ma and TR = ½MR²(a/R), so T = ½Ma. Then Mg = 3/2 Ma and a = 2g/3.
a 1 | Find the tension.
* Mg/3
= T = ½M(2g/3) = Mg/3.
a 2 | Use energy to derive its speed after it falls a distance h.
* Mgh = ½Mv² + ½(½MR²)(v/R)²
* v = √(4gh/3)
= Mgh = ¾Mv², so v = √(4gh/3).
a 2 | The disk is replaced with a hoop of the same M and R. Does it reach the floor sooner, later or at the same time? Justify.
* Later
* Larger I means more energy goes into spinning, so a is smaller
= Later. For a hoop a = g/2, less than 2g/3, because its larger I puts more of the energy into spinning.

f 6.4, 6.3 | A bullet hits a rod (Mathematical Routines)
A uniform rod of mass M and length L hangs from a hinge at its top (I = ML²/3). A clay ball of mass m moving at speed v sticks to its lower end.
a 1 | State the quantity that’s conserved in the collision, and explain why the linear momentum isn’t.
* Angular momentum about the hinge; the hinge gives an outside force
= Angular momentum about the hinge. The hinge puts a force on the rod, so linear momentum isn’t conserved. But this force has no torque about the hinge.
a 2 | Derive the angular speed right after the collision.
* mvL = (ML²/3 + mL²)ω
* ω = 3mv/((M + 3m)L)
= mvL = (ML²/3 + mL²)ω, so ω = 3mv/((M + 3m)L).
a 1 | Write an equation for the angle θ to which it swings.
* ½Iω² = (MgL/2 + mgL)(1 − cos θ)
= ½(ML²/3 + mL²)ω² = (M/2 + m)gL(1 − cos θ).

f 6.1, 6.2 | A changing torque (Mathematical Routines)
A wheel with I = 2.0 kg·m² starts from rest. The net torque on it is τ = 4.0θ (in N·m, θ in rad).
a 1 | Calculate the work done from θ = 0 to θ = 3.0 rad.
~ 2*9 = 18
* 18 J
= W = ∫₀³ 4.0θ dθ = 2.0(9.0) = 18 J.
a 1 | Calculate the angular speed at θ = 3.0 rad.
~ sqrt(18) = 4.24
* 4.2 rad/s
= ½(2.0)ω² = 18, so ω = 4.2 rad/s.
a 1 | Calculate the power at θ = 3.0 rad.
~ 12*4.243 = 50.9
* 51 W
= P = τω = (12)(4.24) = 51 W.
a 1 | Explain whether ω = ω₀ + αt can be used here.
* No, because the angular acceleration changes
= It can’t. The torque grows with θ, so α isn’t constant.

f 6.5, 6.1 | Up a ramp (Qualitative/Quantitative Translation)
A solid sphere (I = ⅖MR²) rolls without slipping at speed v and then goes up a ramp.
a 2 | Derive the height that it reaches if it rolls without slipping.
~ 0.5+0.2 = 0.7
* ½Mv² + ⅕Mv² = Mgh
* h = 7v²/(10g)
= Its total kinetic energy is ½Mv² + ½(⅖MR²)(v/R)² = 7Mv²/10. So h = 7v²/(10g).
a 1 | The ramp is perfectly smooth instead. Derive the height, and describe the spin.
* v²/(2g); it keeps spinning at the same rate
= With no friction there’s no torque, so the spin doesn’t change. Only ½Mv² is used: h = v²/(2g).
a 1 | State which way static friction points as the sphere rolls up the rough ramp.
* Up the ramp
= Up the ramp. Its torque slows the spin as the sphere slows.
a 1 | Explain why static friction doesn’t take away mechanical energy.
* The point of contact doesn’t slide, so friction does no work in total
= The point that touches the ramp is at rest for an instant, so the friction does no net work.

f 6.6 | A transfer orbit (Mathematical Routines)
A satellite of mass m is in a circular orbit of radius R around a planet of mass M. It fires its engine for a short time to enter an ellipse whose farthest distance is 3R.
a 2 | Use conservation of angular momentum and energy to derive the speed needed at distance R.
* v₁R = v₂(3R) and ½v₁² − GM/R = ½v₂² − GM/(3R)
* v₁ = √(3GM/(2R))
= v₂ = v₁/3. ½v₁²(1 − 1/9) = GM/R(1 − 1/3), so v₁² = 3GM/(2R).
a 1 | Determine the ratio of this speed to the circular speed.
~ sqrt(1.5) = 1.225
* 1.22
= The circular speed is √(GM/R), so the ratio is √1.5 = 1.22.
a 1 | Describe what the engine must do at 3R to make the orbit circular there.
* Fire again to speed up
= It must speed the satellite up again, because at 3R it’s slower than the circular speed for that radius.
a 1 | Write the total energy of the ellipse.
~ 1/4 = 0.25
* −GMm/(4R)
= The long axis is 4R, so E = −GMm/(4R).

f 6.3 | Angular momentum of a moving particle (Mathematical Routines)
A 2.0 kg particle has the position **r** = (3.0t)î + 4.0ĵ (in m, t in s).
a 1 | Calculate its angular momentum about the origin.
~ -4*2*3 = -24
* −24 k̂ kg·m²/s
= **v** = 3.0î, so **L** = m(**r** × **v**) = 2.0(0 − 4.0 × 3.0)k̂ = −24 k̂ kg·m²/s.
a 1 | State whether it changes with time, and explain.
* It’s constant, because no force acts
= It’s constant. The velocity is constant, so there’s no force and no torque.
a 1 | A force of 5.0 N in the −y direction acts at t = 2.0 s. Calculate the torque about the origin at that moment.
~ -6*5 = -30
* −30 k̂ N·m
= **r** = 6.0î + 4.0ĵ. The torque is (6.0)(−5.0)k̂ = −30 k̂ N·m.
a 1 | Name a point about which the particle’s angular momentum is zero.
* Any point on its line of motion, y = 4.0 m
= Any point on the line y = 4.0 m, because the lever arm is zero there.

f 6.4, 6.1 | A ball on a string through a hole (Qualitative/Quantitative Translation)
A ball of mass m moves in a circle of radius r at speed v on a smooth table. The string passes through a hole at the center and is slowly pulled down until the radius is r/2.
a 1 | Derive the new speed.
* 2v
= Angular momentum is conserved: mvr = mv′(r/2), so v′ = 2v.
a 1 | Derive the work done by the person who pulls the string.
~ 0.5*4-0.5 = 1.5
* 3mv²/2
= ΔK = ½m(4v²) − ½mv² = 3mv²/2.
a 2 | Determine the factor by which the tension grows.
~ 4*2 = 8
* T = mv²/r
* 8
= T = mv²/r. The speed squared is 4 times larger and the radius is half, so the tension is 8 times larger.
a 1 | Explain how the string can do work on the ball.
* The ball moves inward, along the tension
= As the ball spirals in, part of its motion is toward the hole, in the direction of the tension.

f 6.3, 6.4 | A stick on smooth ice (Mathematical Routines)
A uniform stick of mass M and length L (I_cm = ML²/12) lies at rest on smooth ice. A sharp blow gives an impulse J at one end, at a right angle to the stick.
a 1 | Derive the speed of the center of mass.
* J/M
= J = Mv, so v = J/M.
a 1 | Derive the angular speed.
~ 12/2 = 6
* 6J/(ML)
= J(L/2) = (ML²/12)ω, so ω = 6J/(ML).
a 2 | Find the point of the stick that is at rest just after the blow.
~ 1/6 = 0.1667
* v = ωx
* L/6 from the center, on the side away from the blow
= v_cm = ωx, so x = (J/M)/(6J/(ML)) = L/6 from the center, on the far side.
a 1 | The blow is at the center instead. Describe the motion.
* It slides without turning, at the same speed J/M
= It moves at J/M and doesn’t turn, because there’s no torque about the center.

f 6.5 | A ball that slides first (Mathematical Routines)
A solid sphere (I = ⅖MR²) is thrown along a rough floor at speed v₀ without spin. The coefficient of kinetic friction is μ.
a 1 | Write expressions for v and ω while it slides.
* v = v₀ − μgt and ω = 5μgt/(2R)
= a = −μg, so v = v₀ − μgt. μMgR = ⅖MR²α, so ω = 5μgt/(2R).
a 2 | Derive the time when it starts to roll without slipping.
~ 1/3.5 = 0.2857
* v = Rω
* t = 2v₀/(7μg)
= v₀ − μgt = 5μgt/2, so t = 2v₀/(7μg).
a 1 | Derive its speed at that time.
~ 5/7 = 0.714
* 5v₀/7
= v = v₀ − 2v₀/7 = 5v₀/7.
a 1 | Explain why this result doesn’t depend on μ.
* Angular momentum about a point on the floor is conserved
= Friction acts along the floor, so it has no torque about a point on the floor. The angular momentum about that point fixes the final speed.

f 6.6, 6.4 | Measuring a planet’s mass (Experimental Design and Analysis)
Astronomers record the orbit radius r and the period T of several moons of one planet.
a 1 | Derive the relationship between T and r for a circular orbit.
* T² = 4π²r³/(GM)
= GMm/r² = m(4π²r/T²), so T² = (4π²/GM)r³.
a 1 | State what to plot to get a straight line, and its slope.
* T² against r³; slope 4π²/(GM)
= Plot T² against r³. The slope is 4π²/(GM).
a 1 | The slope is 3.1 × 10⁻¹⁶ s²/m³. Calculate M. (G = 6.67 × 10⁻¹¹ N·m²/kg²)
~ 4*pi*pi/(6.67e-11*3.1e-16)/1e27 = 1.909
* 1.9 × 10²⁷ kg
= M = 4π²/(G × slope) = 1.9 × 10²⁷ kg.
a 1 | One moon has a clearly elliptical orbit. State what to use in place of r.
* Half of the long axis (the semimajor axis)
= Use the semimajor axis, half of the ellipse’s long axis.

f 6.4, 6.3 | A graph of spinning up (Translation Between Representations)
A 2.0 kg·m² platform turns at 6.0 rad/s. At t = 2 s, a ring that isn’t spinning is dropped on it. The graph shows the platform’s angular speed.
@grid Time (s) | Angular speed (rad/s)
Platform: 0,6 2,6 2.5,4 5,4

a 1 | Calculate the ring’s rotational inertia.
~ 12/4-2 = 1
* 1.0 kg·m²
= (2.0)(6.0) = (2.0 + I)(4.0), so I = 1.0 kg·m².
a 1 | Calculate the average torque on the ring while it slides.
~ 1*4/0.5 = 8
* 8.0 N·m
= ΔL = (1.0)(4.0) = 4.0 in 0.50 s: 8.0 N·m.
a 1 | Describe the graph of the ring’s angular speed.
* Zero until 2 s, up to 4 rad/s by 2.5 s, then constant
= It’s zero until 2 s, rises in a straight line to 4.0 rad/s at 2.5 s, and stays there.
a 1 | Calculate the energy that became thermal energy.
~ 0.5*2*36-0.5*3*16 = 12
* 12 J
= Before: 36 J. After: ½(3.0)(16) = 24 J. So 12 J.

f 6.2, 6.5 | Pulling a cylinder by a string (Mathematical Routines)
A uniform cylinder of mass M and radius R lies on a rough floor. A string wrapped around it is pulled from the top with a horizontal force F. It rolls without slipping for a distance d.
a 1 | State how far the end of the string moves.
* 2d
= The top of a rolling cylinder moves twice as fast as its center, so the end moves 2d.
a 2 | Derive its speed at distance d.
~ 8/3 = 2.667
* F(2d) = ½Mv² + ¼Mv²
* v = √(8Fd/(3M))
= The work is F(2d) = ¾Mv², so v = √(8Fd/(3M)).
a 1 | Calculate v for F = 6.0 N, M = 4.0 kg and d = 1.0 m.
~ sqrt(8*6/12) = 2
* 2.0 m/s
= v = √(48/12) = 2.0 m/s.
a 1 | State the fraction of the kinetic energy that is rotational.
~ 0.25/0.75 = 0.333
* ⅓
= ¼Mv² ÷ ¾Mv² = ⅓.
`;
