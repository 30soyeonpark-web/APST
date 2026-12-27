export default String.raw`
# 8.1 | Describe fluids and calculate density
A **fluid** is something that flows and takes the shape of its container: a liquid or a gas.
@table | Solid | Liquid | Gas
Particles | Close, fixed in place | Close, slide past each other | Far apart
Shape | Fixed | Takes container’s shape | Fills container
Can be squeezed? | Hardly | Hardly | Easily
@fig 400 130 Particles in a solid, a liquid and a gas
r 10 10 110 80 w
r 145 10 110 80 w
r 280 10 110 80 w
o 30 28 9 b
o 50 28 9 b
o 70 28 9 b
o 90 28 9 b
o 30 48 9 b
o 50 48 9 b
o 70 48 9 b
o 90 48 9 b
o 30 68 9 b
o 50 68 9 b
o 70 68 9 b
o 90 68 9 b
o 162 78 9 g
o 183 74 9 g
o 204 79 9 g
o 226 76 9 g
o 172 56 9 g
o 196 54 9 g
o 218 57 9 g
o 242 58 9 g
o 300 28 9 o
o 366 40 9 o
o 330 70 9 o
t 65 112 solid
t 200 112 liquid
t 335 112 gas

**Density** is mass for each unit of volume.
= ρ = m ÷ V | in kg/m³. Water is 1,000 kg/m³ (1 g/cm³)
An **ideal fluid** can’t be compressed and has no **viscosity** (inner friction). Physics 1 uses ideal fluids.
? A block has a mass of 2.4 kg and measures 0.10 m × 0.10 m × 0.30 m. Find its density.
V = 0.0030 m³
2.4 ÷ 0.0030
800 kg/m³, so it floats in water
? How much does 0.50 m³ of water weigh? (g = 10 m/s²)
m = 1,000 × 0.50 = 500 kg
5,000 N
Cutting an object in half doesn’t change its density.
! 1 g/cm³ = **1,000** kg/m³, not 1. Convert before you use an equation.
: Fluid | A substance that flows, such as a liquid or gas.
: Density | Mass divided by volume.
: Viscosity | A fluid’s resistance to flowing.

# 8.2 | Calculate pressure in a fluid
**Pressure** is force spread over an area. It’s a scalar.
= P = F_{⊥} ÷ A | in pascals: 1 Pa = 1 N/m²
In a still fluid, pressure grows with **depth**, because of the weight of the fluid above.
= P = P₀ + ρgh | P₀ is the pressure at the surface, h is the depth
@fig 400 190 Pressure depends on depth, not on the container’s shape
r 20 30 50 120 b
f b M130 30H190L230 150H90Z
f b M280 30H380L340 150H320Z
d 14 130 390 130 R
t 200 174 same depth, same pressure at the bottom
t 45 90 h
@table Name | Meaning
Absolute pressure | The total, P₀ + ρgh
Gauge pressure | Only ρgh, above the air pressure
Atmospheric pressure | About 1.0 × 10⁵ Pa at sea level
? Find the absolute pressure 15 m under water. (g = 10 m/s²)
1.0 × 10⁵ + 1,000 × 10 × 15
2.5 × 10⁵ Pa, 2.5 times the air pressure
? What force does the water alone push with on a 0.20 m² window at that depth?
Gauge pressure 1.5 × 10⁵ × 0.20
3.0 × 10⁴ N

At a given depth, pressure acts **in all directions**, at a right angle to any surface.
**Why a nail is sharp:** the same force on a smaller area gives a much larger pressure.
! Use **vertical depth** below the surface, not the length of a slanted pipe or the total amount of water.
: Pressure | Perpendicular force divided by area.
: Gauge pressure | Pressure above atmospheric pressure.
: Absolute pressure | Total pressure, including the atmosphere.

# 8.3 | Use buoyant force to predict floating and sinking
Pressure is larger at the bottom of an object than at the top, so a fluid pushes up on it. This is the **buoyant force**.
= F_{b} = ρ_{fluid} V_{displaced} g | the weight of the fluid pushed aside (Archimedes’ principle)
@fig 400 200 Floating, hanging still and sinking
r 14 50 372 134 b
r 40 26 60 50 y
r 170 84 60 50 g
r 300 128 60 50 S
a 112 74 112 36 G
a 126 36 126 74 R
a 242 110 242 72 G
a 256 72 256 110 R
a 372 140 372 116 G
a 288 116 288 170 R
t 70 100 floats
t 200 156 stays
t 330 112 sinks
@table Compare densities | What happens | Forces
Object < fluid | Floats | F_{b} = mg at rest
Object = fluid | Stays where it is | F_{b} = mg
Object > fluid | Sinks | F_{b} < mg

**For a floating object**, the fraction under the surface is **ρ_{object} ÷ ρ_{fluid}**.
? A block of wood (600 kg/m³) floats in water. How much of it is under water?
600 ÷ 1,000
60%
? A 5.0 kg metal block with a volume of 0.0020 m³ hangs from a string, fully under water. Find the tension. (g = 10 m/s²)
F_{b} = 1,000 × 0.0020 × 10 = 20 N
T = 50 − 20
30 N
@flow Buoyancy problems
Draw a free-body diagram | buoyant force up, weight down, others
Find the volume under the surface |
Buoyant force | use the fluid’s density
ΣF = ma | often a = 0
! Use the **fluid’s** density in F_{b}, not the object’s. And use only the volume that’s **under** the surface.
! A sinking object still has a buoyant force. It’s just smaller than its weight.
: Buoyant force | The upward force of a fluid on an object.
: Archimedes’ principle | Buoyant force equals the weight of the displaced fluid.

# 8.4 | Apply continuity and Bernoulli’s equation
**Continuity** comes from conservation of mass. The same volume of fluid passes every point each second.
= A₁v₁ = A₂v₂ | volume flow rate, in m³/s
So water speeds up where a pipe is **narrow**.
@fig 400 170 Narrow means faster flow and lower pressure
f b M10 30H120C150 30 160 60 190 60H240C270 60 280 30 310 30H390V120H310C280 120 270 90 240 90H190C160 90 150 120 120 120H10Z
a 30 76 80 76 K
a 176 76 256 76 K
a 320 76 370 76 K
t 62 144 slow,\high pressure
t 206 144 fast,\low pressure
t 340 144 slow,\high pressure

**Bernoulli’s equation** comes from conservation of energy.
= P₁ + ρgy₁ + ½ρv₁² = P₂ + ρgy₂ + ½ρv₂²
@table If… | Then…
Same height, faster flow | Pressure is lower
Same speed, higher up | Pressure is lower

**Torricelli’s theorem:** water leaves a small hole at depth h in an open tank at
= v = √(2gh) | the same as an object that falls a distance h
? Water moves at 2.0 m/s in a pipe with an area of 6.0 cm². How fast is it where the area is 1.5 cm²?
6.0 × 2.0 = 1.5v
8.0 m/s
? If that pipe is level, by how much does the pressure drop?
ΔP = ½(1,000)(8.0² − 2.0²)
30,000 Pa
? A tank has a hole 0.80 m below the surface. How fast does water leave? (g = 10 m/s²)
√(2 × 10 × 0.80)
4.0 m/s
! Many people expect high pressure in the narrow part. It’s the opposite: **faster flow, lower pressure** at the same height.
! If a pipe’s **diameter** is halved, its area is ¼, so the speed is 4 times as large.
: Continuity equation | Area times speed is constant along a pipe.
: Bernoulli’s equation | Relates pressure, height and speed in an ideal fluid.
: Volume flow rate | The volume that passes each second, Av.
: Torricelli’s theorem | The speed of fluid leaving an open tank, √(2gh).
`;
