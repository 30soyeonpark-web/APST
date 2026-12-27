export default String.raw`
q 8.1 | Charges +q and +4q are a distance d apart. Where on the line between them is the net force on a third charge zero?
+ d/3 from the +q charge
- d/2 from each
- d/5 from the +q charge
- d/3 from the +4q charge
= q/x² = 4q/(d − x)² gives d − x = 2x, so x = d/3 from +q.

q 8.4 | What is the electric field at the center of a uniformly charged ring?
+ Zero
- kQ/R²
- 2kQ/(πR²)
- It can’t be found
= Every piece of the ring has an opposite piece whose field cancels it.

q 8.5 | A closed box is in a uniform electric field and has no charge inside. What is the net flux through it?
+ Zero
- EA
- 2EA
- 6EA
= Every field line that enters also leaves, so the net flux is zero.

q 8.6 | A charge Q is at the center of a cube. What is the flux through one face?
+ Q/(6ε₀)
- Q/ε₀
- Q/(4ε₀)
- 6Q/ε₀
= The total flux is Q/ε₀. By symmetry, each of the six faces gets a sixth.

q 8.6 | How does the electric field of a very long line of charge depend on distance r?
+ It’s proportional to 1/r
- It’s proportional to 1/r²
- It’s constant
- It’s proportional to r
= Gauss’s law with a cylinder gives E = λ/(2πε₀r).

q 8.6 | A solid insulating sphere has charge spread evenly through it. Where is the field largest?
+ At its surface
- At its center
- Halfway to the surface
- Far away
= Inside, E grows with r. Outside, it falls as 1/r². So the largest value is at the surface.

f 8.6 | A sphere inside a shell (Mathematical Routines)
A solid insulating sphere of radius a has charge +Q spread evenly through its volume. It’s at the center of a conducting shell with inner radius b and outer radius c. The shell has a net charge of −3Q.

a 2 | Use Gauss’s law to derive E for r < a.
* Charge enclosed is Q(r³/a³)
* E = Qr/(4πε₀a³)
= E(4πr²) = Q(r³/a³)/ε₀, so E = Qr/(4πε₀a³), pointing outward.
a 1 | Write E for a < r < b.
* E = Q/(4πε₀r²)
= The enclosed charge is Q, so E = Q/(4πε₀r²), outward.
a 2 | Find the charge on the inner and outer surfaces of the shell. Justify.
* E = 0 in the conductor, so the inner surface has −Q
* Outer: −3Q − (−Q) = −2Q
= E is zero inside the metal, so a Gaussian surface there encloses no net charge. The inner surface has −Q. The rest, −2Q, is on the outer surface.
a 2 | Find the size and direction of E for r > c.
* Net charge is −2Q
* 2Q/(4πε₀r²), inward
= The enclosed charge is Q − 3Q = −2Q. E = 2Q/(4πε₀r²) = Q/(2πε₀r²), pointing inward.
`;
