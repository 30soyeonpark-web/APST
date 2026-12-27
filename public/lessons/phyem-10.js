export default String.raw`
# 10.1 | Explain fields and charge on conductors
In a **conductor**, some electrons move freely. They quickly rearrange until nothing pushes them: **electrostatic equilibrium**.
@fig 400 190 A conductor in electrostatic equilibrium
p K 2 M50 100C50 40 110 30 150 60C190 80 230 88 250 100C230 112 190 120 150 140C110 170 50 160 50 100Z
t 130 104 E = 0 inside
a 46 100 14 100 R
a 100 42 88 12 R
a 100 158 88 184 R
a 254 100 306 100 R
a 246 92 284 66 R
a 246 108 284 134 R
tl 300 40 sharp end:
tl 300 58 more charge,
tl 300 76 stronger field

**Four facts to know**
- E = 0 inside the metal.
- All extra charge is on the **surface**.
- Just outside, E is at a **right angle** to the surface: E = σ ÷ ε₀.
- The whole conductor is at **one potential**.
**Why?** If E weren’t zero inside, free electrons would keep moving. With E = 0, Gauss’s law says there’s no net charge inside, so extra charge must be on the surface.
@table Shape | Where charge gathers
Sphere | Spread evenly
Pointed object | More at the sharp end, which is why lightning rods work

**Hollow conductors:** with no charge in the hollow part, E = 0 there too, whatever is outside. This is **electrostatic shielding** (a Faraday cage). It’s why you’re safe in a car hit by lightning.
**A charge inside the hollow part** pulls an equal and opposite charge onto the inner surface.
? A neutral metal shell has a +5 μC charge in its hollow center. Find the charge on each surface.
A Gaussian surface inside the metal has E = 0, so the enclosed charge is 0
Inner: −5 μC. Outer: +5 μC, because the shell is neutral
? A metal surface has σ = 1.77 × 10⁻⁸ C/m². Find the field just outside.
1.77 × 10⁻⁸ ÷ 8.85 × 10⁻¹²
2,000 N/C
! E = 0 inside doesn’t mean **V = 0** inside. V is constant there, and usually isn’t zero.
: Electrostatic equilibrium | When charges in a conductor have stopped moving.
: Electrostatic shielding | A conductor blocking outside electric fields from its hollow inside.

# 10.2 | Predict how charge moves between conductors
When two conductors touch, or are joined by a wire, charge moves until they have the **same potential**.
= V₁ = V₂ | the rule for conductors that are joined
= Q₁ + Q₂ = total before | charge is conserved
@fig 400 180 Two spheres joined by a long wire
o 90 80 56 p Q₁, R₁
l 146 80 290 80 K 2
o 314 80 24 p Q₂, R₂
t 218 68 same V
t 90 162 more charge
t 314 130 stronger field
t 314 148 at its surface

**For spheres far apart**, V = kQ/R, so
= Q₁ ÷ R₁ = Q₂ ÷ R₂
@table | Larger sphere | Smaller sphere
Potential | Same | Same
Charge | More | Less
Field at the surface (V/R) | Weaker | **Stronger**
? A sphere with R = 0.30 m and +8.0 μC is joined by a long wire to an uncharged sphere with R = 0.10 m. Find the final charges.
Q₁/0.30 = Q₂/0.10, so Q₁ = 3Q₂
3Q₂ + Q₂ = 8.0
Q₂ = 2.0 μC and Q₁ = 6.0 μC
? Two **identical** metal spheres have +10 μC and −4 μC. They touch. Find each charge.
Total +6 μC, and equal sizes share equally
+3 μC each

**Grounding** joins an object to Earth, which is so large that its potential stays at 0. Charge flows until the object’s V = 0 too.
**Induction:** bring a charged rod near a conductor, ground it, remove the ground, then the rod. The conductor is left with the **opposite** charge.
! Charge isn’t shared equally unless the conductors are the **same size and shape**. The potential is what becomes equal.
: Grounding | Connecting a conductor to Earth so that its potential becomes zero.
: Equipotential | Having the same electric potential everywhere.

# 10.3 | Calculate capacitance and stored energy
A **capacitor** is two conductors with a gap between them. It stores charge and energy.
= C = Q ÷ ΔV | capacitance in farads (F)
= C = κε₀A ÷ d | parallel plates
= U_{C} = ½QΔV = ½C(ΔV)²
@fig 390 180 A charged parallel-plate capacitor
r 60 40 220 12 p
r 60 120 220 12 b
t 170 28 +Q
t 170 154 −Q
a 90 56 90 116 K
a 130 56 130 116 K
a 170 56 170 116 K
a 210 56 210 116 K
a 250 56 250 116 K
b 300 54 300 118 K
tl 308 90 d
tl 308 130 uniform
@table To raise C | Why
Larger plates (A) | More room for charge
Smaller gap (d) | Stronger attraction across it
Add a **dielectric** (κ) | Its polarized particles weaken the field

Between the plates, away from the edges, the field is **uniform**: E = ΔV ÷ d = Q ÷ (κε₀A).
? A 5.0 μF capacitor is connected to 12 V. Find its charge and energy.
Q = 5.0 × 10⁻⁶ × 12 = 6.0 × 10⁻⁵ C
U = ½ × 5.0 × 10⁻⁶ × 144
3.6 × 10⁻⁴ J
@table You pull the plates apart… | Stays the same | Then
While connected to a battery | ΔV | C falls, so Q falls
After disconnecting it | Q | C falls, so ΔV rises

## Finding capacitance from scratch
@flow Derive a capacitance
Put +Q and −Q on the two conductors |
Find E between them | with Gauss’s law
Find ΔV | ∫E dr from one to the other
Divide | C = Q ÷ ΔV, and Q cancels
? Do it for a cylinder of length L, with inner radius a and outer radius b.
E = λ/(2πε₀r), so ΔV = (λ/2πε₀) ln(b/a)
C = λL ÷ ΔV
C = 2πε₀L ÷ ln(b/a)

**Energy in the field:** each cubic meter of space holds u = ½ε₀E².
**Force between the plates:** each plate sits in only the **other** plate’s field, σ/(2ε₀), so F = Q²/(2ε₀A).
? Where does U = ½Q²/C come from?
Moving each dq takes V dq = (q/C) dq
∫(q/C) dq from 0 to Q = Q² ÷ (2C)

! C depends on the **shape and material**, not on Q or ΔV. Doubling the voltage doubles Q but leaves C the same.
: Capacitor | A device that stores separated charge.
: Capacitance | Charge stored per volt, in farads.
: Dielectric | An insulator placed between plates to raise capacitance.

# 10.4 | Explain how dielectrics change a capacitor
A **dielectric** is an insulator put between a capacitor’s plates. Its molecules turn or stretch in the field: they become **polarized**.
@fig 400 190 The dielectric’s own field weakens the total
r 40 20 280 12 p + + + + + + + +
r 40 146 280 12 b − − − − − − − −
r 40 46 280 86 y
t 180 62 −   −   −   −   −   −
t 180 126 +   +   +   +   +   +
a 100 74 100 108 R
a 224 108 224 78 G
tl 112 96 plates
tl 236 96 dielectric
tl 330 92 smaller
tl 330 108 total E
= κ = ε ÷ ε₀ | dielectric constant, always 1 or more
= C = κC₀ = κε₀A ÷ d
= E = E₀ ÷ κ | when the charge stays the same
@table Material | κ
Vacuum | 1
Air | 1.0006
Paper | about 3.7
Glass | about 5
Water | about 80

**What changes depends on the battery:**
@table | Battery **connected** | Battery **disconnected**
Stays the same | ΔV | Q
C | × κ | × κ
Q | × κ | same
ΔV | same | ÷ κ
E | same | ÷ κ
Energy | × κ | ÷ κ
? A 10 μF capacitor is charged to 12 V and disconnected. A dielectric with κ = 3 fills it. Find the new C, ΔV and energy.
C = 30 μF. ΔV = 12 ÷ 3 = 4.0 V
U before: ½(10)(144) = 720 μJ. After: ½(30)(16) = 240 μJ
The other 480 μJ did work pulling the dielectric in

**Half-filled capacitors**
- Slab beside an empty part (each covers part of the area): treat as capacitors in **parallel**.
- Layers on top of each other: treat as capacitors in **series**.
? A capacitor C₀ has its left half filled with κ = 3. Find the new C.
Left: 3(C₀/2). Right: C₀/2
2C₀

**Breakdown:** if E is too strong, an insulator starts to conduct, as in a spark. A dielectric also lets a capacitor hold a higher voltage safely.
! Always ask first: is the **battery still connected**? That decides whether Q or ΔV stays the same.
: Dielectric | An insulator that becomes polarized in an electric field.
: Dielectric constant | How many times a material raises capacitance, κ.
: Dielectric breakdown | When a strong field makes an insulator conduct.
`;
