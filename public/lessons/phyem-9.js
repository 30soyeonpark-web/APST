export default String.raw`
# 9.1 | Calculate electric potential energy
A system of charges stores energy, like masses near a planet.
= U_{E} = kq₁q₂ ÷ r | **keep the signs** here
@table Charges | U | To push them apart
Opposite signs | Negative | You must add energy
Same sign | Positive | They fly apart on their own
@graph Distance | Potential energy
~Same sign: 0.5,8 0.7,5.7 1,4 1.5,2.7 2,2 3,1.33 4,1
~Opposite signs: 0.5,-8 0.7,-5.7 1,-4 1.5,-2.7 2,-2 3,-1.33 4,-1

Zero is at **infinite** distance. Energy is a scalar, so there are no directions to worry about.
**For three or more charges**, add up U for every pair.
? Two +1.0 μC charges are 0.10 m apart. Find the potential energy.
9.0 × 10⁹ × (1.0 × 10⁻⁶)² ÷ 0.10
0.090 J
? They’re released. What’s their total kinetic energy when they’re very far apart?
All of the potential energy becomes kinetic
0.090 J
? How many pairs are there with four charges?
4 × 3 ÷ 2 = 6 pairs

**Work** done by you to build the system slowly equals its U.

## With calculus
= ΔU = −∫F·dr = −q∫E·dr
For two point charges, integrating kq₁q₂/r² from far away gives U = kq₁q₂/r.
? Three charges +q sit at the corners of a triangle with sides a. Find the total potential energy.
Three pairs, each kq²/a
U = 3kq² ÷ a
? They’re released together, each with mass m. How fast is each one far away?
3kq²/a = 3 × ½mv²
v = √(2kq² ÷ (ma))

! Force uses 1/r². Potential energy uses **1/r**. Halving the distance makes the force 4 times and the energy 2 times as large.
: Electric potential energy | Energy stored in a system of charges, in joules.

# 9.2 | Tell potential from potential energy and read maps
**Electric potential (V)** is potential energy per coulomb. It’s a scalar, in **volts** (1 V = 1 J/C).
= V = kq ÷ r | near a point charge. Keep the sign
= ΔU = qΔV
= |E| = |ΔV ÷ Δr| | average field from the change in potential
@fig 400 210 Equipotential lines around a positive charge
o 110 100 88 w
o 110 100 56 w
o 110 100 34 w
o 110 100 14 p +
a 126 88 180 46 R
t 110 78 90 V
t 110 56 60 V
t 110 24 30 V
r 240 30 14 130 p
r 364 30 14 130 b
d 280 30 280 160 K
d 310 30 310 160 K
d 340 30 340 160 K
a 256 60 362 60 R
a 256 130 362 130 R
t 247 180 100 V
t 371 180 0 V
t 309 200 75, 50, 25 V

**Equipotential lines** join points at the same potential.
- They’re at **right angles** to field lines.
- Moving along one takes **no work**.
- Closer together means a stronger field.
- E points from **high to low** V.
? Two plates have a potential difference of 200 V and are 0.040 m apart. Find the field.
200 ÷ 0.040
5,000 V/m
? How much energy does a +3.0 μC charge lose going from 100 V to 40 V?
3.0 × 10⁻⁶ × 60
1.8 × 10⁻⁴ J

**For several charges**, add the potentials with signs. No vectors needed.

## With calculus
= ΔV = V_{b} − V_{a} = −∫E·dr | from a to b
= Eₓ = −dV/dx | the field is the negative slope of V
= V = ∫k dq ÷ r | for spread-out charge. No directions!
? V = 3x² − 5x (in volts). Find the field at x = 2 m.
E = −(6x − 5)
−7 V/m, in the −x direction
? Find V on the axis of a ring (charge Q, radius R) at distance x. Then find E.
Every dq is at the same distance: V = kQ ÷ √(x² + R²)
E = −dV/dx
E = kQx ÷ (x² + R²)^{3/2}, just as from integrating the field

**Sphere with charge on its surface:** outside, V = kQ/r. Inside, E = 0, so V is **constant**, the same as at the surface: kQ/R.
@graph Distance from center (in R) | Potential (% of surface)
Inside a conducting sphere: 0,100 1,100
~Outside: 1,100 1.25,80 1.5,66.7 2,50 2.5,40 3,33.3 4,25

**Very long line:** V_{b} − V_{a} = −(λ/(2πε₀)) ln(b/a). You can’t choose V = 0 infinitely far away here.
* It’s often easier to find V first, because it’s a scalar, and then take the derivative to get E.

! V can be zero where E isn’t (halfway between + and −), and E can be zero where V isn’t (halfway between + and +).
: Electric potential | Electric potential energy per unit of charge, in volts.
: Equipotential line | A line along which the potential is the same.
: Potential difference | The change in potential between two points.

# 9.3 | Use energy conservation with charges
When a charge moves through a potential difference, potential energy becomes kinetic energy, or the other way round.
= ΔK = −qΔV | if only electric forces act
@fig 400 150 Which way do charges speed up?
r 20 16 14 90 p
r 366 16 14 90 b
o 60 40 11 p +
a 74 40 180 40 R
o 330 84 11 b −
a 316 84 210 84 R
t 27 128 high V
t 366 128 low V
t 200 24 protons go to low V
t 200 114 electrons go to high V
? An electron starts from rest and is accelerated through 500 V. Find its speed. (m = 9.1 × 10⁻³¹ kg)
K = 1.6 × 10⁻¹⁹ × 500 = 8.0 × 10⁻¹⁷ J
v = √(2K ÷ m)
1.3 × 10⁷ m/s

**The electron volt (eV)** is the energy gained by one electron through 1 V: 1 eV = 1.6 × 10⁻¹⁹ J. In the example, the electron gains 500 eV.
**In a uniform field**, a charge has a constant acceleration, a = qE ÷ m. If it enters sideways, it follows a **parabola**, like a projectile.
? A proton and an electron are each accelerated from rest through 100 V. Compare their kinetic energies and speeds.
Same size of charge, so the same kinetic energy: 100 eV
The electron is much faster, because it has far less mass

## When the field isn’t uniform
Acceleration changes, so use energy, not kinematics.
? A particle (mass m, charge +q) is released from rest a distance R from a fixed charge +Q. How fast is it going at a distance 2R?
kQq/R − kQq/(2R) = ½mv²
v = √(kQq ÷ (mR))

! Positive charges naturally go toward **lower potential**. Negative ones go toward **higher** potential. Both go toward lower **potential energy**.
: Electron volt | 1.6 × 10⁻¹⁹ J, the energy one electron gains through 1 volt.
`;
