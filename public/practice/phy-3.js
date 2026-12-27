export default String.raw`
q 3.1 | Ball A has mass m and speed 2v. Ball B has mass 2m and speed v. How do their kinetic energies compare?
+ A has twice as much as B
- They’re equal
- B has twice as much as A
- A has four times as much as B
= A: ½m(2v)² = 2mv². B: ½(2m)v² = mv². So A has twice as much.

q 3.2 | A satellite moves in a circle around Earth. How much work does gravity do on it in one orbit?
+ Zero
- A positive amount
- A negative amount
- It depends on its mass
= Gravity points to the center, at 90° to the motion, so it does no work.

q 3.2 | A 4 kg box at rest is pushed with a net force of 8 N for 9 m. What is its final speed?
+ 6 m/s
- 18 m/s
- 36 m/s
- 3 m/s
= W = 72 J = ½(4)v², so v² = 36 and v = 6 m/s.

q 3.3 | A spring stores 5 J when stretched by x. How much does it store when stretched by 3x?
+ 45 J
- 15 J
- 5 J
- 30 J
= Energy depends on the square of the stretch: 3² × 5 = 45 J.

q 3.4 | Two identical balls start from rest at the same height. One slides down a smooth steep ramp and one down a smooth gentle ramp. How do their speeds at the bottom compare?
+ They’re equal
- The one on the steep ramp is faster
- The one on the gentle ramp is faster
- It depends on the length of the ramps
= Both turn the same mgh into kinetic energy. The steep one just gets there sooner.

q 3.5 | A crane lifts 500 kg at a steady 0.40 m/s. What is its power output? (g = 10 m/s²)
+ 2,000 W
- 200 W
- 5,000 W
- 12,500 W
= The force is mg = 5,000 N at constant speed. P = Fv = 5,000 × 0.40 = 2,000 W.

f 3.3, 3.4 | A spring launcher (Mathematical Routines)
A 0.20 kg block rests against a spring with k = 320 N/m, squeezed by 0.10 m, on a smooth level surface. It’s released, slides, and then goes up a smooth ramp. Use g = 10 m/s².

a 2 | Calculate the speed of the block when it leaves the spring.
* ½kx² = ½mv²
* 4.0 m/s
= ½(320)(0.10)² = 1.6 J = ½(0.20)v². v² = 16, so v = 4.0 m/s.
a 2 | Calculate the height it reaches on the ramp.
* mgh = 1.6 J
* 0.80 m
= 1.6 = 0.20 × 10 × h, so h = 0.80 m.
a 2 | Derive an expression for the height in terms of k, x, m and g.
* Sets ½kx² = mgh
* h = kx² ÷ (2mg)
= ½kx² = mgh, so h = kx² ÷ (2mg).
a 2 | The block is replaced with one of twice the mass. How does the height change? Use your expression.
* Half as high
* Because h is proportional to 1/m
= The spring stores the same energy. Since h = kx²/(2mg), doubling m makes h half as large: 0.40 m.
`;
