export default String.raw`
q 12.1 | What is the magnetic flux through any closed surface?
+ Zero
- μ₀I
- Q/ε₀
- It depends on the magnets inside
= Magnetic field lines are closed loops, so as many leave as enter.

q 12.2 | A proton and an alpha particle (4 times the mass, 2 times the charge) enter the same magnetic field with the same speed. How do their radii compare?
+ The alpha’s is 2 times as large
- The alpha’s is 4 times as large
- They’re equal
- The proton’s is 2 times as large
= r = mv/(qB). For the alpha, 4/2 = 2 times.

q 12.3 | A quarter-circle arc of radius R carries current I. What is the field it makes at its center?
+ μ₀I/(8R)
- μ₀I/(2R)
- μ₀I/(4R)
- μ₀I/(2πR)
= A full loop gives μ₀I/(2R), and a quarter gives a fourth of that.

q 12.4 | A solid wire carries current spread evenly. How does B depend on r inside the wire?
+ It’s proportional to r
- It’s proportional to 1/r
- It’s zero
- It’s proportional to 1/r²
= The enclosed current grows as r² and the loop’s length as r, so B ∝ r.

q 12.4 | A solenoid’s length and number of turns are both doubled, with the same current. What happens to the field inside?
+ It stays the same
- It doubles
- It becomes 4 times as large
- It’s halved
= B = μ₀nI, and n, turns per meter, doesn’t change.

q 12.3 | A rectangular loop with current lies near a long straight wire with current, in the same plane. Why is there a net force on it?
+ The field is stronger at the nearer side than at the farther side
- The field is uniform
- The loop has a net charge
- The forces on the top and bottom sides add up
= The near and far sides have opposite forces, but the nearer one is larger because B ∝ 1/r.

f 12.4 | A hollow pipe with current (Mathematical Routines)
A long hollow metal pipe has inner radius a and outer radius b. A current I is spread evenly through the metal.

a 1 | Find B for r < a.
* Zero, because no current is enclosed
= A loop with r < a encloses no current, so B = 0.
a 3 | Derive B for a < r < b.
* Enclosed current I(r² − a²)/(b² − a²)
* B(2πr) = μ₀I enclosed
* B = μ₀I(r² − a²)/[2πr(b² − a²)]
= The area inside the loop is π(r² − a²) out of π(b² − a²). B = μ₀I(r² − a²)/[2πr(b² − a²)].
a 1 | Find B for r > b.
* μ₀I/(2πr)
= All of the current is enclosed, so B = μ₀I/(2πr).
a 2 | Describe a graph of B against r.
* Zero until a, then rises to a largest value at b
* Falls as 1/r beyond b
= B is zero until r = a, rises along a curve to its largest value, μ₀I/(2πb), at r = b, then falls as 1/r.
`;
