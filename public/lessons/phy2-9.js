export default String.raw`
# 9.1 | Explain temperature and pressure with moving particles
Gas particles move fast in every direction. **Temperature** measures their **average kinetic energy**. **Pressure** comes from their collisions with the walls.
= K_{avg} = (3/2)k_{B}T | k_{B} = 1.38 × 10⁻²³ J/K, T in **kelvins**
= v_{rms} = √(3k_{B}T ÷ m) | a typical speed. m is the mass of one particle
@graph Speed (m/s) | Share of particles
~Cool gas: 0,0 150,30 300,78 420,92 550,74 750,34 1000,9 1300,1 1800,0
~Hot gas: 0,0 200,16 400,46 600,64 750,62 950,46 1200,25 1500,9 1800,2

This is the **Maxwell–Boltzmann distribution**. Hotter gas has a lower, wider curve that’s shifted to the right. The area stays the same, because the number of particles is the same.
**How a collision makes pressure:** a particle hits the wall and bounces back, so its momentum changes. The wall pushes on it, and it pushes on the wall.
? Helium and argon are at the same temperature. Which has faster atoms?
Same T means the same average kinetic energy.
Helium atoms are lighter, so they must be faster.
? A gas goes from 300 K to 1,200 K. What happens to v_{rms}?
√(1,200 ÷ 300) = √4
It doubles
! Always use **kelvins**: K = °C + 273. Going from 20 °C to 40 °C does **not** double the energy.
: Temperature | A measure of the average kinetic energy of particles.
: Root-mean-square speed | A typical speed of gas particles, found from their average kinetic energy.
: Maxwell–Boltzmann distribution | The spread of particle speeds in a gas.

# 9.2 | Use the ideal gas law
An **ideal gas** is a model: tiny particles, no forces between them except in collisions, and elastic collisions.
= PV = nRT = Nk_{B}T | R = 8.31 J/(mol·K), n in moles, N is the number of particles
@graph Volume (L) | Pressure (kPa)
~300 K: 1,240 1.5,160 2,120 3,80 4,60 6,40
~600 K: 2,240 2.5,192 3,160 4,120 6,80
@table Held constant | Relationship | Example
T and n | P ∝ 1/V | Squeeze a balloon, and pressure rises
P and n | V ∝ T | Heat a balloon, and it grows
V and n | P ∝ T | Heat a closed can, and pressure rises
? Find the volume of 2.0 mol of gas at 300 K and 1.0 × 10⁵ Pa.
V = nRT ÷ P = 2.0 × 8.31 × 300 ÷ 1.0 × 10⁵
0.050 m³
? A gas at 300 K and 100 kPa in a closed steel tank is heated to 450 K. Find the pressure.
100 × 450 ÷ 300
150 kPa

**Finding absolute zero:** graph pressure against temperature in °C at constant volume. The line reaches zero pressure at **−273 °C**, which is 0 K.
**Real gases** act most like ideal ones at **low pressure and high temperature**.
! Use pascals and cubic meters with R = 8.31. 1 L = 0.001 m³.
: Ideal gas | A model gas whose particles have no size and don’t attract each other.
: Isotherm | A curve on a PV diagram along which temperature is constant.

# 9.3 | Explain how thermal energy moves
**Heat (Q)** is energy that moves because of a temperature difference. It goes from **hot to cold** until both are at the same temperature: **thermal equilibrium**.
@table Way | How | Example
Conduction | Contact: fast particles hit slow ones | A spoon in soup
Convection | Hot fluid moves and carries energy | Air above a heater
Radiation | Electromagnetic waves, no matter needed | The sun
@fig 400 150 Energy flows until temperatures match
r 20 30 80 60 p 80 °C
r 100 30 80 60 b 20 °C
a 76 104 128 104 R
t 100 128 heat flows
a 200 60 246 60 K
r 260 30 60 60 y 50 °C
r 320 30 60 60 y 50 °C
t 320 128 equilibrium

At equilibrium, particles still collide and trade energy. The **net** flow is zero.
? You touch a metal chair and a wooden chair in the same room. Why does the metal feel colder?
Both are at room temperature.
Metal conducts heat away from your hand faster.

**On the particle level:** in a collision between a fast and a slow particle, energy is most likely to go from the fast one to the slow one.
? Two blocks of the same material are pressed together. One has twice the mass of the other. Where will the final temperature be?
Closer to the starting temperature of the heavier block, because it takes more energy to change
! “Cold” doesn’t flow. Only energy flows, from hot to cold.
: Heat | Energy transferred because of a temperature difference.
: Thermal equilibrium | When objects in contact have the same temperature.
: Conduction | Heat transfer by direct contact.
: Radiation | Heat transfer by electromagnetic waves.

# 9.4 | Apply the first law of thermodynamics
The first law is energy conservation for a gas.
= ΔU = Q + W | W is work done **on** the gas
= W = −PΔV | at constant pressure
= U = (3/2)nRT | internal energy of a monatomic ideal gas
@table Sign | Positive means | Negative means
Q | Heat goes in | Heat goes out
W | The gas is compressed | The gas expands
ΔU | It warms up | It cools down

**On a PV diagram**, work is the **area under the path**. For a cycle, it’s the area inside.
@graph Volume (L) | Pressure (kPa)
A to B: 1,300 3,300
B to C: 3,300 3,100
C to D: 3,100 1,100
D to A: 1,100 1,300
. 1 300 A
. 3 300 B
. 3 100 C
. 1 100 D
@table Process | Constant | So
Isothermal | T | ΔU = 0, and Q = −W
Isobaric | P | W = −PΔV
Isovolumetric | V | W = 0, and ΔU = Q
Adiabatic | No heat | Q = 0, and ΔU = W
? For the clockwise cycle above, how much net work does the gas do?
Area = 200,000 Pa × 0.002 m³
400 J done by the gas
? A gas takes in 500 J of heat and does 200 J of work on a piston. Find ΔU.
W on the gas = −200 J
500 − 200
+300 J

**Adiabatic expansion cools a gas.** It does work with no heat coming in, so its internal energy drops. That’s why a spray can gets cold.
! In a full cycle, ΔU = 0, because the gas ends where it started. Clockwise means the gas does net work (an engine).
: First law of thermodynamics | The change in internal energy equals heat added plus work done on the system.
: Internal energy | The total energy of the particles in a system.
: Isothermal process | A process at constant temperature.
: Adiabatic process | A process with no heat transfer.

# 9.5 | Use specific heat and thermal conductivity
**Specific heat (c)** is the energy needed to warm 1 kg by 1 °C.
= Q = mcΔT
= Q ÷ Δt = kAΔT ÷ L | rate of heat flow through a slab
@bars Specific heat (J/(kg·°C))
Water | 100 | 4,186
Ice | 50 | 2,090
Aluminum | 21 | 900
Copper | 9 | 385

Water takes a lot of energy to warm up, so coasts have mild weather.
@fig 390 160 Heat flowing through a wall
r 150 20 70 100 o wall
a 60 70 144 70 R
a 226 70 300 70 R
t 60 40 hot side
t 310 40 cold side
b 150 134 220 134 K
t 185 154 L
t 340 100 k: material
@table Faster heat flow when… | Symbol
The material conducts well | Large k
The area is larger | Large A
The temperature difference is larger | Large ΔT
The slab is thinner | Small L
? How much energy warms 0.50 kg of water from 20 °C to 80 °C?
0.50 × 4,186 × 60
1.3 × 10⁵ J
? 0.20 kg of metal at 100 °C goes into 0.40 kg of water at 20 °C. Both end at 24 °C. Find the metal’s specific heat.
Water gains: 0.40 × 4,186 × 4 = 6,700 J
c = 6,700 ÷ (0.20 × 76)
440 J/(kg·°C)
? A window is made twice as thick. What happens to the rate of heat loss?
It becomes half as large
! A high specific heat means **slow** to change temperature. A high conductivity means heat passes **quickly**. They’re different properties.
: Specific heat | The energy needed to raise 1 kg by 1 degree.
: Thermal conductivity | How easily a material lets heat pass through.

# 9.6 | Explain entropy and the second law
**Entropy (S)** describes how spread out energy is, or how disordered a system is. A state that can happen in more ways has a higher entropy.
**The second law:** the total entropy of an **isolated** system never decreases. It stays the same only in ideal, reversible processes.
@fig 400 160 Gas spreads out by itself, and never goes back
r 10 20 160 100 w
l 90 20 90 120 K 3
o 28 40 7 b
o 50 60 7 b
o 72 36 7 b
o 30 84 7 b
o 58 100 7 b
o 74 78 7 b
a 178 70 222 70 K
r 230 20 160 100 w
o 250 44 7 b
o 290 100 7 b
o 320 50 7 b
o 350 90 7 b
o 370 34 7 b
o 268 76 7 b
t 90 146 low entropy
t 310 146 high entropy
@table Process | Entropy
Ice melts | Rises
A gas expands into empty space | Rises
Heat goes from hot to cold | Total rises
Water freezes in a freezer | Water’s falls, but the room’s rises more

**Why heat goes from hot to cold:** energy spread over more particles can be arranged in many more ways, so it’s far more likely.
? A freezer lowers the entropy of water as it freezes. Does this break the second law?
The water isn’t isolated. The freezer uses electricity and pushes heat into the room.
No. The room’s entropy rises by more.

**Entropy is a state function:** its change depends only on the start and the end, not on the path.
**Time’s direction:** a broken egg doesn’t put itself together. That wouldn’t break energy conservation, but it’s so unlikely that it never happens.
! Entropy **can** decrease in one part of a system. It’s the **total** that can’t.
: Entropy | A measure of the number of ways a system’s energy can be arranged.
: Second law of thermodynamics | The entropy of an isolated system never decreases.
: Isolated system | A system that exchanges no matter or energy.
`;
