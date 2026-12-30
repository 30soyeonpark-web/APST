export default String.raw`
q 7.1 | An object obeys d²x/dt² = −16x. What is its period?
+ π/2 s
- 2π s
- 4 s
- π/8 s
= ω² = 16, so ω = 4 rad/s and T = 2π/4 = π/2 s.

q 7.3 | x = 0.20 cos(5t). What is the largest acceleration?
+ 5.0 m/s²
- 1.0 m/s²
- 0.20 m/s²
- 25 m/s²
= Aω² = 0.20 × 25 = 5.0 m/s².

q 7.2 | A block on a spring hangs from the ceiling. How does its period compare with the same block and spring on a level, smooth table?
+ It’s the same
- It’s longer
- It’s shorter
- It depends on the amplitude
= Gravity only moves the equilibrium point. T = 2π√(m/k) either way.

q 7.4 | At what position is the speed of an oscillator half of its largest value?
+ x = 0.87A
- x = 0.50A
- x = 0.71A
- x = 0.25A
= v = ω√(A² − x²) = ½ωA gives x² = ¾A², so x = 0.87A.

q 7.5 | A uniform disk of radius R swings from a point on its edge. What is its period?
+ 2π√(3R/(2g))
- 2π√(R/g)
- 2π√(R/(2g))
- 2π√(2R/g)
= I = ½MR² + MR² = 3/2 MR², and d = R. T = 2π√(I/(MgR)) = 2π√(3R/(2g)).

q 7.5 | The mass of a physical pendulum is doubled, but its shape and size stay the same. What happens to its period?
+ It stays the same
- It doubles
- It’s halved
- It becomes √2 times as long
= I is proportional to m, so m cancels in I/(mgd).

f 7.1, 7.5 | A swinging rod (Mathematical Routines)
A uniform rod of mass M and length L is pivoted a distance x from its center. It swings through small angles. For a rod about its center, I = (1/12)ML².

a 2 | Derive its rotational inertia about the pivot, and write the torque when it’s at a small angle θ.
* I = ML²/12 + Mx²
* τ = −Mgxθ
= By the parallel axis theorem I = (1/12)ML² + Mx². The torque is −Mgx sin θ ≈ −Mgxθ.
a 2 | Write the differential equation for θ and show that the motion is simple harmonic.
* I d²θ/dt² = −Mgxθ
* It has the form d²θ/dt² = −ω²θ
= d²θ/dt² = −[Mgx/I]θ. The acceleration is proportional to −θ, so it’s SHM.
a 2 | Derive an expression for the period.
* ω² = gx/(L²/12 + x²)
* T = 2π√[(L²/12 + x²)/(gx)]
= T = 2π/ω = 2π√[(L²/12 + x²)/(gx)].
a 2 | What happens to the period as x gets very close to zero? Explain why this makes sense.
* It gets very large
* The torque goes to zero when the pivot is at the center of mass
= It becomes infinite. If the rod is held at its center of mass, gravity makes no torque, so nothing pulls it back.

f 7.1, 7.2 | From force to motion (Mathematical Routines)
A block of mass m is attached to a spring of constant k on a smooth floor.
a 1 | Write the differential equation for its motion.
* m d²x/dt² = −kx
= F = ma gives m d²x/dt² = −kx.
a 2 | Show that x = A cos(ωt + φ) is a solution, and find ω.
* The second derivative is −ω²x
* ω = √(k/m)
= d²x/dt² = −ω²A cos(ωt + φ) = −ω²x. This fits if ω² = k/m, so ω = √(k/m).
a 1 | At t = 0 the block is at x = 0 and moves in the +x direction at v₀. Determine A and φ.
* A = v₀/ω and φ = −π/2
= x(0) = 0 with a positive velocity gives φ = −π/2, which is x = A sin ωt. Then v₀ = Aω, so A = v₀/ω.
a 1 | State how the period changes if the block’s mass is made 4 times larger.
~ sqrt(4) = 2
* It doubles
= T = 2π√(m/k), so it doubles.

f 7.5, 7.2 | A swinging disk (Mathematical Routines)
A uniform disk of mass M and radius R (I_cm = ½MR²) hangs from a pin at its rim and swings through small angles.
a 1 | Derive its rotational inertia about the pin.
~ 0.5+1 = 1.5
* 3MR²/2
= I = ½MR² + MR² = 3MR²/2.
a 2 | Derive its period.
* −MgR sin θ = Iα, with sin θ ≈ θ
* T = 2π√(3R/(2g))
= −MgRθ = (3MR²/2)(d²θ/dt²), so ω² = 2g/(3R) and T = 2π√(3R/(2g)).
a 1 | Determine the length of a simple pendulum with the same period.
* 3R/2
= T = 2π√(L/g), so L = 3R/2.
a 1 | The pin is moved to the center. Describe the motion.
* It doesn’t oscillate, because gravity has no torque
= Gravity then acts at the pivot and has no torque, so the disk doesn’t swing.

f 7.4, 7.3 | Speed at any place (Qualitative/Quantitative Translation)
A block oscillates on a spring with amplitude A and angular frequency ω.
a 2 | Use energy to derive its speed at position x.
* ½kA² = ½mv² + ½kx²
* v = ω√(A² − x²)
= ½mv² = ½k(A² − x²), and k/m = ω². So v = ω√(A² − x²).
a 1 | Determine the position where the speed is half of its greatest value.
~ sqrt(0.75) = 0.866
* x = 0.87A
= √(A² − x²) = A/2, so x = (√3/2)A = 0.87A.
a 1 | Describe the graph of v against x for one full cycle.
* A closed ellipse (oval) around the origin
= v²/ω² + x² = A², so it’s an ellipse centered on the origin.
a 1 | Determine the average of the kinetic energy over one cycle.
* ¼kA², half of the total
= The average of sin² over a cycle is ½, so it’s half of the total: ¼kA².

f 7.2 | Two springs (Qualitative/Quantitative Translation)
A block of mass m can be attached to two identical springs of constant k, side by side (parallel) or end to end (series).
a 1 | Derive the effective spring constant of each arrangement.
* 2k and k/2
= Parallel: both stretch by x, so F = 2kx. Series: each carries F, and the stretches add, so x = 2F/k and k_eff = k/2.
a 1 | Determine the ratio of the period in series to that in parallel.
~ sqrt(4) = 2
* 2
= T depends on 1/√k_eff. The ratio is √(2k/(k/2)) = 2.
a 1 | One spring is cut into two equal halves. State the constant of each half.
* 2k
= Half of the spring stretches half as far for the same force, so its constant is 2k.
a 1 | The block hangs vertically from one spring. State whether gravity changes the period, and explain.
* No; it only moves the equilibrium point
= It doesn’t. Gravity only moves the equilibrium position, because mg is constant.

f 7.1, 7.4 | Small motion around a minimum (Mathematical Routines)
A 0.50 kg particle has the potential energy U = 2.0x² + 1.0x⁴ (SI units).
a 1 | Derive the force on it.
* F = −4.0x − 4.0x³
= F = −dU/dx = −4.0x − 4.0x³.
a 1 | Explain why its motion is close to simple harmonic for small x.
* The x³ part is tiny, so F ≈ −4.0x
= For small x, x³ is much smaller than x. So F ≈ −4.0x, which has the form −kx.
a 1 | Calculate the period for small oscillations.
~ 2*pi*sqrt(0.5/4) = 2.22
* 2.2 s
= k = 4.0 N/m, so T = 2π√(0.50/4.0) = 2.2 s.
a 1 | Predict whether the period gets longer or shorter for large oscillations, and explain.
* Shorter, because the force is stronger than −4.0x
= It gets shorter. The extra −4.0x³ makes the restoring force stronger, so the particle returns faster.

f 7.5 | Finding g with a rod (Experimental Design and Analysis)
Students swing a uniform meterstick from small holes at different distances d from its center and measure the period.
a 1 | Derive the period in terms of d and the length L.
* T = 2π√((L²/12 + d²)/(gd))
= I = ML²/12 + Md² and the torque is −Mgdθ. So T = 2π√((L²/12 + d²)/(gd)).
a 1 | State a pair of quantities that gives a straight line, from which g can be found.
* T²d against d²
= T²d = (4π²/g)(d² + L²/12), so plot T²d against d². The slope is 4π²/g.
a 1 | The slope is 4.05 s²/m. Calculate g.
~ 4*pi*pi/4.05 = 9.75
* 9.7 m/s²
= g = 4π²/4.05 = 9.7 m/s².
a 1 | Predict the period as d gets close to zero, and explain.
* It gets very long, because gravity’s torque goes to zero
= It gets very long. The torque goes to zero, but the rotational inertia doesn’t.
a 1 | Explain why the swings must be small.
* The equation uses sin θ ≈ θ
= The formula uses sin θ ≈ θ, which holds only for small angles.

f 7.3, 7.1 | Three graphs (Translation Between Representations)
The graph shows the velocity of a 0.25 kg block on a spring.
@grid Time (s) | Velocity (m/s)
~Velocity: 0,0 0.025,-0.2296 0.05,-0.4243 0.075,-0.5543 0.1,-0.6 0.125,-0.5543 0.15,-0.4243 0.175,-0.2296 0.2,0 0.225,0.2296 0.25,0.4243 0.275,0.5543 0.3,0.6 0.325,0.5543 0.35,0.4243 0.375,0.2296 0.4,0 0.425,-0.2296 0.45,-0.4243 0.475,-0.5543 0.5,-0.6 0.525,-0.5543 0.55,-0.4243 0.575,-0.2296 0.6,0 0.625,0.2296 0.65,0.4243 0.675,0.5543 0.7,0.6 0.725,0.5543 0.75,0.4243 0.775,0.2296 0.8,0

a 1 | State the period, and calculate the angular frequency.
~ 2*pi/0.4 = 15.7
* 0.40 s and 16 rad/s
= T = 0.40 s, and ω = 2π/0.40 = 15.7 rad/s.
a 1 | Calculate the amplitude.
~ 0.6/15.7*100 = 3.82
* 3.8 cm
= v_max = Aω, so A = 0.60/15.7 = 0.038 m.
a 1 | Determine the block’s position at t = 0.
* x = +A
= The velocity is zero and then becomes negative, so the block starts at x = +A = +3.8 cm.
a 1 | Calculate the spring constant.
~ 0.25*15.7*15.7 = 61.6
* 62 N/m
= k = mω² = (0.25)(15.7²) = 62 N/m.

f 7.4, 7.2 | A block on a block (Mathematical Routines)
A 1.0 kg block rests on a 4.0 kg block that is attached to a spring with k = 200 N/m on a smooth floor. The coefficient of static friction between the blocks is 0.40. Use g = 10 m/s².
a 1 | Calculate the angular frequency if the blocks move together.
~ sqrt(200/5) = 6.32
* 6.3 rad/s
= ω = √(200/5.0) = 6.3 rad/s.
a 1 | State the force that moves the upper block, and its greatest possible acceleration.
~ 0.4*10 = 4
* Static friction; 4.0 m/s²
= Static friction moves it. Its greatest acceleration is μg = 4.0 m/s².
a 1 | Calculate the greatest amplitude for which it doesn’t slide.
~ 4/40 = 0.1
* 0.10 m
= Aω² = μg, so A = 4.0/40 = 0.10 m.
a 1 | A heavier upper block is used. State whether the greatest amplitude is larger or smaller, and explain.
* Larger, because ω² = k/(m + M) is smaller
= It’s larger. A greater total mass lowers ω², and A = μg/ω².

f 7.5, 7.2 | A pendulum in an elevator (Qualitative/Quantitative Translation)
A simple pendulum has a period T₀ in an elevator at rest.
a 1 | The elevator accelerates upward at a. Derive the new period.
* 2π√(L/(g + a))
= The effective gravity is g + a, so T = 2π√(L/(g + a)).
a 1 | State whether the clock with this pendulum runs fast or slow.
* Fast, because the period is shorter
= The period is shorter, so it runs fast.
a 1 | The elevator moves up at a constant velocity. State the period.
* T₀
= There’s no acceleration, so the period is T₀.
a 1 | The cable breaks and the elevator falls freely. Describe the pendulum.
* It doesn’t swing, because the effective gravity is zero
= The effective gravity is zero, so nothing pulls it back. It doesn’t oscillate.

f 7.1, 7.2 | A floating cylinder that bobs (Mathematical Routines)
A cylinder with cross-section area A and mass m floats upright in water of density ρ. It’s pushed down a little and let go. Water puts an upward force of ρgA for each meter of extra depth.
a 2 | Show that the motion is simple harmonic, and derive the period.
* The net force is −ρgAy
* T = 2π√(m/(ρgA))
= Pushed down by y, the net force is −ρgAy, which has the form −ky. So T = 2π√(m/(ρgA)).
a 1 | Calculate the period for m = 2.0 kg and A = 0.010 m². Use g = 10 m/s² and ρ = 1,000 kg/m³.
~ 2*pi*sqrt(2/100) = 0.889
* 0.89 s
= ρgA = 100 N/m. T = 2π√(2.0/100) = 0.89 s.
a 1 | Predict the effect of using a wider cylinder of the same mass.
* A shorter period
= A larger area gives a stronger restoring force, so the period is shorter.
a 1 | Name an effect that this model ignores.
* The drag of the water (or the water that moves with it)
= It ignores drag, which makes the bobbing die out.

f 7.4, 7.5 | Energy of a pendulum (Mathematical Routines)
A 0.20 kg ball hangs on a 0.80 m string. It’s pulled 5.0° to the side and let go. Use g = 9.8 m/s².
a 1 | Calculate the period.
~ 2*pi*sqrt(0.8/9.8) = 1.795
* 1.8 s
= T = 2π√(0.80/9.8) = 1.8 s.
a 1 | Calculate its greatest speed.
~ sqrt(2*9.8*0.8*(1-cos(5))) = 0.244
* 0.24 m/s
= v = √(2gL(1 − cos 5.0°)) = 0.24 m/s.
a 1 | Write an equation for the angle as a function of time.
~ 2*pi/1.795 = 3.5
* θ = 5.0° cos(3.5t)
= ω = √(9.8/0.80) = 3.5 rad/s, so θ = 5.0° cos(3.5t).
a 1 | The string catches on a peg halfway down as the ball passes the lowest point. Describe the height that it reaches on the other side.
* The same height, because energy is conserved
= It reaches the same height. The peg does no work.

f 7.3, 7.4 | Damped motion data (Experimental Design and Analysis)
Students record the amplitude of an oscillating block. They think that A = A₀e^{−γt}.
@table Time (s) | Amplitude (cm)
0 | 8.0
10 | 5.7
20 | 4.0
30 | 2.8

a 1 | State what to plot to get a straight line, and what the slope means.
* ln A against t; the slope is −γ
= ln A = ln A₀ − γt. Plot ln A against t. The slope is −γ.
a 1 | Use the first and last rows to calculate γ.
~ ln(8/2.8)/30 = 0.035
* 0.035 s⁻¹
= γ = ln(8.0/2.8)/30 = 0.035 s⁻¹.
a 1 | Calculate the time in which the energy falls to half.
~ ln(2)/(2*0.035) = 9.9
* 9.9 s
= The energy depends on A², so it falls as e^{−2γt}. t = ln 2/(2 × 0.035) = 9.9 s.
a 1 | Predict the amplitude at 40 s.
~ 8*exp(-0.035*40) = 1.973
* 2.0 cm
= A = 8.0e^{−1.4} = 2.0 cm.
`;
