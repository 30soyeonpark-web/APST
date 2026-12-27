export default String.raw`
q 10.1 | A hollow conducting sphere has a net charge of +Q, with nothing in the hollow part. Where is the charge?
+ All on the outer surface
- All on the inner surface
- Spread evenly through the metal
- Half on each surface
= A Gaussian surface in the metal has E = 0, so it encloses no charge. The inner surface has none.

q 10.1 | What is the direction of the electric field just outside a charged conductor at rest?
+ At a right angle to the surface
- Along the surface
- It depends on the shape
- There’s no field
= If the field had a part along the surface, charges there would move.

q 10.2 | Two metal spheres of radius R and 2R are joined by a long wire and charged. How do the fields at their surfaces compare?
+ The smaller sphere’s is 2 times as large
- The larger sphere’s is 2 times as large
- They’re equal
- The smaller sphere’s is 4 times as large
= They have the same V, and E = V/R, so half the radius gives twice the field.

q 10.3 | A parallel-plate capacitor stays connected to a battery while its plates are pulled twice as far apart. What happens to its energy?
+ It’s halved
- It doubles
- It stays the same
- It becomes a fourth
= C is halved and ΔV stays the same, so U = ½C(ΔV)² is halved.

q 10.4 | A dielectric is put into a capacitor that stays connected to a battery. What happens to the charge and the field between the plates?
+ Charge increases, field stays the same
- Both increase
- Charge stays the same, field decreases
- Both decrease
= ΔV and d don’t change, so E = ΔV/d stays the same. C grows, so Q = CΔV grows.

q 10.4 | Why does a dielectric lower the field in an isolated capacitor?
+ Its polarized molecules make a field in the opposite direction
- It conducts charge from one plate to the other
- It adds electrons to the plates
- It makes the plates move apart
= The molecules line up so that their own field points against the plates’ field.

f 10.3, 10.4 | A spherical capacitor (Mathematical Routines)
A capacitor is made of two thin conducting spherical shells with the same center. The inner one has radius a and charge +Q. The outer one has radius b and charge −Q.

a 1 | Use Gauss’s law to find E between the shells.
* E = Q/(4πε₀r²)
= A sphere of radius r encloses +Q, so E(4πr²) = Q/ε₀ and E = Q/(4πε₀r²).
a 2 | Derive an expression for the potential difference.
* ΔV = ∫E dr from a to b
* (Q/4πε₀)(1/a − 1/b)
= ΔV = ∫Q/(4πε₀r²) dr from a to b = (Q/4πε₀)(1/a − 1/b).
a 2 | Derive the capacitance.
* C = Q/ΔV
* 4πε₀ab/(b − a)
= C = Q/ΔV = 4πε₀/(1/a − 1/b) = 4πε₀ab/(b − a).
a 2 | The space is filled with a dielectric of constant κ while Q stays the same. How does the stored energy change? Justify.
* It’s divided by κ
* U = Q²/(2C), and C is κ times as large
= U = Q²/(2C). Q is constant and C becomes κC, so the energy is 1/κ of what it was.
`;
