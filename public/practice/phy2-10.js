export default String.raw`
q 10.1 | Two charges attract with a force of 8 N. The distance between them is doubled, and one of the charges is doubled. What is the new force?
+ 4 N
- 8 N
- 16 N
- 2 N
= Doubling one charge gives 2 times, and doubling the distance gives 1/4: 8 × 2 ÷ 4 = 4 N.

q 10.2 | A negatively charged rod is held near a metal sphere, which is grounded for a moment. The ground is removed, then the rod. What is the charge on the sphere?
+ Positive
- Negative
- Zero
- It changes back and forth
= The rod pushes electrons into the ground. When the ground is removed, the sphere is missing electrons, so it’s positive.

q 10.3 | At a point, the electric field is 300 N/C to the east. What is the force on a −2 μC charge there?
+ 6 × 10⁻⁴ N west
- 6 × 10⁻⁴ N east
- 1.5 × 10⁸ N west
- 0 N
= F = qE = 2 × 10⁻⁶ × 300 = 6 × 10⁻⁴ N. A negative charge is pushed opposite to the field.

q 10.5 | A charge moves along an equipotential line. How much work does the electric field do?
+ Zero
- Positive work
- Negative work
- It depends on the charge
= ΔV = 0 along the line, so W = −qΔV = 0.

q 10.6 | A charged capacitor is disconnected from its battery, and a dielectric is put in. What happens to its charge and voltage?
+ Charge stays the same and voltage decreases
- Charge increases and voltage stays the same
- Both increase
- Both stay the same
= With no battery, charge has nowhere to go. C rises, so ΔV = Q/C falls.

q 10.7 | A proton is released from rest in an electric field. Which way does it go?
+ Toward lower potential
- Toward higher potential
- Along an equipotential line
- It doesn’t move
= A positive charge loses potential energy by moving to lower potential.

f 10.3, 10.4, 10.5 | Two positive charges (Mathematical Routines)
Two charges of +Q are fixed on the x-axis at x = −d and x = +d.

a 1 | Find the electric field at the origin.
* Zero, because the fields cancel
= Zero. The fields have equal size and point in opposite directions.
a 2 | Derive an expression for the electric potential at the origin.
* V = kQ/d + kQ/d
* 2kQ/d
= Potential is a scalar, so V = kQ/d + kQ/d = 2kQ/d.
a 3 | A particle of mass m and charge −q is released from rest at y = +h on the y-axis. Derive its speed at the origin.
* V at (0, h) is 2kQ/√(d² + h²)
* Uses energy conservation with charge −q
* v = √[(4kQq/m)(1/d − 1/√(d² + h²))]
= ½mv² = q[V(0) − V(h)] = 2kQq[1/d − 1/√(d² + h²)]. So v = √{(4kQq/m)[1/d − 1/√(d² + h²)]}.
a 2 | Describe the particle’s motion afterward. Justify.
* It goes back and forth between y = +h and −h
* It passes the origin with speed, and then attraction slows it down
= It passes through the origin, slows down as the charges pull it back, stops at y = −h, and returns. It repeats, because energy is conserved.

f 10.1 | Two small charges (Mathematical Routines)
Two small balls 0.30 m apart have charges of +2.0 μC and −4.0 μC. (k = 9.0 × 10⁹ N·m²/C²)
a 1 | Calculate the force between them, and state whether it attracts or repels.
~ 9e9*2e-6*4e-6/0.09 = 0.8
* 0.80 N, attracts
= F = kq₁q₂/r² = (9.0 × 10⁹)(2.0 × 10⁻⁶)(4.0 × 10⁻⁶)/0.090 = 0.80 N. Opposite charges attract.
a 1 | Compare the force on each ball.
* Equal in size, opposite in direction
= They’re equal and opposite, although the charges differ.
a 1 | The distance is doubled. Determine the new force.
~ 0.8/4 = 0.2
* 0.20 N
= Twice the distance gives one quarter of the force.
a 1 | The balls touch and are moved back to 0.30 m apart. Calculate the new force. They’re identical and made of metal.
~ 9e9*1e-6*1e-6/0.09 = 0.1
* 0.10 N, repels
= The total of −2.0 μC is shared, −1.0 μC each. F = (9.0 × 10⁹)(1.0 × 10⁻⁶)²/0.090 = 0.10 N, and it repels.

f 10.2 | Charging a metal ball (Qualitative/Quantitative Translation)
A negatively charged rod is brought near a neutral metal ball on an insulating stand. The rod doesn’t touch it.
a 1 | Describe the charges on the ball while the rod is near.
* Electrons move to the far side, which leaves the near side positive
= Electrons are pushed to the far side. The near side is positive, and the ball as a whole is still neutral.
a 1 | Explain why the neutral ball is attracted to the rod.
* The positive side is nearer, so its attraction is stronger
= The positive side is closer to the rod than the negative side, so the attraction is stronger than the repulsion.
a 1 | The far side is touched by a finger for a moment, and then the rod is taken away. State the ball’s final charge, and explain.
* Positive, because electrons left through the finger
= It’s positive. Electrons escaped to the ground through the finger.
a 1 | Compare this with touching the ball with the rod.
* Touching gives it a negative charge
= Touching moves electrons onto the ball, so it ends up with the same sign as the rod: negative.

f 10.3 | Field of two charges (Mathematical Routines)
A +4.0 nC charge is at x = 0 and a +1.0 nC charge is at x = 0.30 m. (k = 9.0 × 10⁹ N·m²/C²)
a 1 | Calculate the electric field at x = 0.10 m.
~ 36/0.01-9/0.04 = 3375
* 3,400 N/C to the right
= Left charge: 36/0.010 = 3,600 N/C to the right. Right charge: 9.0/0.040 = 225 N/C to the left. Net: 3,375 N/C to the right.
a 2 | Find the point where the field is zero.
~ 0.3*2/3 = 0.2
* 4.0/x² = 1.0/(0.30 − x)²
* x = 0.20 m
= The fields cancel between the charges: 4.0/x² = 1.0/(0.30 − x)². So x = 2(0.30 − x), and x = 0.20 m.
a 1 | Determine the force on a proton at that point.
* Zero
= It’s zero, because F = qE and E = 0.

f 10.3, 10.6 | A drop that floats (Mathematical Routines)
A tiny oil drop of mass 3.2 × 10⁻¹⁵ kg stays still between two level plates 5.0 mm apart. The voltage across the plates is 500 V. Use g = 10 m/s².
a 1 | Calculate the electric field between the plates.
~ 500/0.005 = 100000
* 1.0 × 10⁵ V/m
= E = V/d = 500/0.0050 = 1.0 × 10⁵ V/m.
a 1 | Calculate the charge on the drop.
~ 3.2e-14/1e5*1e19 = 3.2
* 3.2 × 10⁻¹⁹ C
= qE = mg, so q = (3.2 × 10⁻¹⁴)/(1.0 × 10⁵) = 3.2 × 10⁻¹⁹ C.
a 1 | Determine how many extra electrons this is.
~ 3.2/1.6 = 2
* 2
= (3.2 × 10⁻¹⁹)/(1.6 × 10⁻¹⁹) = 2.
a 1 | The voltage is raised a little. Describe the motion of the drop.
* It speeds up upward
= The electric force is now larger than the weight, so the drop accelerates upward.

f 10.4, 10.7 | Two protons fly apart (Mathematical Routines)
Two protons are held at rest 1.0 × 10⁻¹⁰ m apart and then let go. (k = 9.0 × 10⁹ N·m²/C², e = 1.6 × 10⁻¹⁹ C, m = 1.67 × 10⁻²⁷ kg)
a 1 | Calculate their potential energy at the start.
~ 9e9*1.6e-19*1.6e-19/1e-10*1e18 = 2.304
* 2.3 × 10⁻¹⁸ J
= U = ke²/r = (9.0 × 10⁹)(1.6 × 10⁻¹⁹)²/(1.0 × 10⁻¹⁰) = 2.3 × 10⁻¹⁸ J.
a 2 | Calculate the speed of each proton when they are very far apart.
~ sqrt(2.304e-18/1.67e-27)/1000 = 37.14
* The energy is shared equally: U = 2 × ½mv²
* 3.7 × 10⁴ m/s
= U = 2(½mv²) = mv², so v = √(2.3 × 10⁻¹⁸/1.67 × 10⁻²⁷) = 3.7 × 10⁴ m/s.
a 1 | One proton is held in place and only the other moves. Compare its final speed with the first case.
~ sqrt(2) = 1.414
* √2 times larger
= It gets all of the energy: ½mv² = U, so v is √2 times larger.

f 10.5 | A map of potential (Translation Between Representations)
The graph shows the electric potential along the x axis.
@grid Position (m) | Potential (V)
Potential: 0,12 2,12 5,0 7,0

a 1 | Calculate the electric field between x = 2 m and x = 5 m, with its direction.
~ 12/3 = 4
* 4.0 V/m in the +x direction
= E = −ΔV/Δx = −(0 − 12)/3 = +4.0 V/m, in the +x direction.
a 1 | State the field between x = 0 and x = 2 m, and explain.
* Zero, because the potential doesn’t change
= It’s zero, because the slope is zero.
a 1 | A +2.0 mC charge is released from rest at x = 3 m. Calculate its kinetic energy at x = 5 m.
~ 2*8 = 16
* 16 mJ
= V at x = 3 m is 8.0 V. ΔK = qΔV = (2.0 mC)(8.0 V) = 16 mJ.
a 1 | An electron is released at x = 3 m. Describe its motion.
* It accelerates in the −x direction, toward higher potential
= It accelerates toward −x, to higher potential, because its charge is negative. After x = 2 m its speed is constant.

f 10.6 | Moving the plates (Qualitative/Quantitative Translation)
A parallel-plate capacitor is charged by a battery and then disconnected. The plates are pulled to twice the distance.
a 1 | State what happens to the charge, and explain.
* It stays the same, because it has nowhere to go
= The charge stays the same, because the plates aren’t connected to anything.
a 1 | Determine the factors for the capacitance and the voltage.
* C is halved; V doubles
= C = κε₀A/d is halved. V = Q/C doubles.
a 1 | Determine the factor for the stored energy, and explain where the energy comes from.
* It doubles, from the work done to pull the plates apart
= U = Q²/2C doubles. The person did work against the attraction of the plates.
a 1 | The battery stays connected instead. Determine the factor for the stored energy.
~ 1/2 = 0.5
* One half
= V is constant now, so U = ½CV² is halved.

f 10.6 | Measuring a constant (Experimental Design and Analysis)
Students have two metal plates of area 0.040 m², plastic sheets of known thickness, and a meter that reads capacitance.
@table 1/d (1/mm) | Capacitance (nF)
1.0 | 1.1
2.0 | 2.1
4.0 | 4.3

a 1 | Explain how to change the distance between the plates.
* Put different numbers of plastic sheets between them
= Use different numbers of sheets, and measure the total thickness.
a 1 | Calculate the slope of capacitance against 1/d from the first and last rows.
~ (4.3-1.1)/3 = 1.067
* 1.1 nF·mm
= (4.3 − 1.1)/(4.0 − 1.0) = 1.07 nF·mm.
a 1 | Use the slope to calculate the dielectric constant of the plastic. (ε₀ = 8.85 × 10⁻¹² F/m)
~ 1.067e-12/(8.85e-12*0.04) = 3.01
* 3.0
= Slope = κε₀A. 1.07 nF·mm = 1.07 × 10⁻¹² F·m, so κ = 1.07 × 10⁻¹²/((8.85 × 10⁻¹²)(0.040)) = 3.0.
a 1 | Some air stays between the sheets. State the effect on the value of κ, and explain.
* Too low, because air has a dielectric constant of about 1
= It’s too low. Air has a lower dielectric constant than plastic.

f 10.7, 10.5 | Firing an electron (Mathematical Routines)
An electron starts from rest and moves through a potential difference of 200 V. (e = 1.6 × 10⁻¹⁹ C, m = 9.1 × 10⁻³¹ kg)
a 1 | Calculate its kinetic energy in joules.
~ 1.6*200 = 320
* 3.2 × 10⁻¹⁷ J
= K = eV = (1.6 × 10⁻¹⁹)(200) = 3.2 × 10⁻¹⁷ J.
a 1 | Calculate its speed.
~ sqrt(2*3.2e-17/9.1e-31)/1e6 = 8.39
* 8.4 × 10⁶ m/s
= v = √(2K/m) = 8.4 × 10⁶ m/s.
a 1 | State whether it moves toward higher or lower potential, and explain.
* Higher, because its charge is negative
= Toward higher potential. A negative charge loses potential energy there.
a 1 | A proton is accelerated through 200 V. Compare its kinetic energy and speed with the electron’s.
* The same energy, but a much lower speed
= The energy is the same, because the size of the charge is the same. The proton is much heavier, so it’s much slower.

f 10.3, 10.1 | Drawing field lines (Translation Between Representations)
A +2q charge is on the left and a −q charge is on the right.
a 1 | Describe the direction of the field lines and how many leave or enter each charge.
* From + to −; twice as many leave +2q as enter −q
= Lines leave the +2q charge. Half of them end on the −q charge and the rest go outward.
a 1 | State how the drawing shows where the field is strong.
* The lines are closer together
= The field is strong where the lines are close together.
a 1 | Explain why field lines never cross.
* The field has only one direction at each point
= If they crossed, the field would have two directions at one point, which is impossible.
a 1 | Describe the field very far from both charges.
* Like that of a single +q charge
= From far away the pair looks like one point charge of +2q − q = +q.
`;
