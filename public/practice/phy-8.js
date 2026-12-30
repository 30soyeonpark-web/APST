export default String.raw`
q 8.1 | A 60 g object has a volume of 80 cm³. What will it do in water?
+ Float, because its density is 0.75 g/cm³
- Sink, because its density is 1.3 g/cm³
- Sink, because it’s heavier than water
- Stay in the middle, because its density is 1.0 g/cm³
= 60 ÷ 80 = 0.75 g/cm³, less than water’s 1.0.

q 8.2 | At what depth in water is the absolute pressure twice the air pressure? (P₀ = 1.0 × 10⁵ Pa, g = 10 m/s²)
+ 10 m
- 1 m
- 20 m
- 100 m
= ρgh must equal 1.0 × 10⁵ Pa. h = 100,000 ÷ (1,000 × 10) = 10 m.

q 8.2 | A wide lake and a narrow well are both 8 m deep and full of water. Where is the pressure at the bottom greater?
+ It’s the same in both
- The lake, because it holds more water
- The well, because it’s narrow
- It depends on the lake’s area
= Pressure depends on depth and density, not on the amount of water.

q 8.3 | Two blocks of the same size, one of aluminum and one of lead, are fully under water. Which has the larger buoyant force?
+ They’re equal
- The lead block
- The aluminum block
- Neither has one, because they sink
= Buoyant force depends on the volume of water displaced, which is the same.

q 8.3 | A floating object has 1/4 of its volume above the water. What is its density?
+ 750 kg/m³
- 250 kg/m³
- 1,250 kg/m³
- 400 kg/m³
= 3/4 is under water, so its density is 3/4 of 1,000 = 750 kg/m³.

q 8.4 | A pipe’s radius gets half as large. How does the speed of the water change?
+ It becomes 4 times as large
- It becomes 2 times as large
- It becomes half as large
- It stays the same
= Area depends on r². Half the radius is 1/4 the area, so speed is 4 times as large.

f 8.3 | A ball held under water (Mathematical Routines)
A ball of volume V and density ρ_b is held at rest under water of density ρ_w by a string tied to the bottom of a pool. ρ_b is less than ρ_w.

a 1 | Describe the forces in a free-body diagram of the ball.
* Buoyant force up, weight and tension down
= The buoyant force points up. Weight and the string’s tension point down.
a 2 | Derive an expression for the tension.
* ΣF = 0: buoyant force = weight + T
* T = (ρ_w − ρ_b)Vg
= ρ_w V g = ρ_b V g + T, so T = (ρ_w − ρ_b)Vg.
a 2 | The string breaks. Derive an expression for the ball’s first acceleration. Ignore drag.
* (ρ_w − ρ_b)Vg = ρ_b V a
* a = (ρ_w/ρ_b − 1)g
= Net force up is (ρ_w − ρ_b)Vg, and the mass is ρ_bV. a = (ρ_w − ρ_b)g ÷ ρ_b = (ρ_w/ρ_b − 1)g, upward.
a 2 | The pool is filled with salt water, which is denser. Does the acceleration increase, decrease or stay the same? Justify with your expression.
* Increase
* A larger ρ_w makes ρ_w/ρ_b larger
= It increases. In a = (ρ_w/ρ_b − 1)g, a larger ρ_w makes the fraction larger.

f 8.1, 8.3 | A floating block (Mathematical Routines)
A wooden block measures 0.10 m × 0.10 m × 0.10 m and has a density of 600 kg/m³. It floats in water (1,000 kg/m³). Use g = 10 m/s².
a 1 | Calculate the block’s mass.
~ 600*0.001 = 0.6
* 0.60 kg
= m = ρV = (600)(0.0010) = 0.60 kg.
a 1 | Calculate the depth of the part that is under water.
~ 0.6*0.1 = 0.06
* 0.060 m
= The weight equals the buoyant force, so the fraction under water is 600/1,000. That’s 0.060 m.
a 1 | Calculate the mass that can be put on top before the block is just covered.
~ 1000*0.001-0.6 = 0.4
* 0.40 kg
= Fully under water it displaces 1.0 kg of water, so it can carry 1.0 − 0.60 = 0.40 kg.
a 1 | The block is put in salt water, which is denser. Predict whether it floats higher or lower, and explain.
* Higher, because less volume gives the same buoyant force
= It floats higher. Denser water gives the same force with less volume displaced.

f 8.2 | Pressure at depth (Mathematical Routines)
A diver swims 12 m below the surface of a lake. The air pressure is 1.0 × 10⁵ Pa. Use g = 10 m/s² and 1,000 kg/m³.
a 1 | Calculate the gauge pressure at this depth.
~ 1000*10*12 = 120000
* 1.2 × 10⁵ Pa
= ρgh = (1,000)(10)(12) = 1.2 × 10⁵ Pa.
a 1 | Calculate the absolute pressure.
~ 100000+120000 = 220000
* 2.2 × 10⁵ Pa
= 1.0 × 10⁵ + 1.2 × 10⁵ = 2.2 × 10⁵ Pa.
a 1 | Calculate the force of the water on a face mask with an area of 0.015 m².
~ 220000*0.015 = 3300
* 3,300 N
= F = PA = (2.2 × 10⁵)(0.015) = 3,300 N.
a 1 | Explain why the mask isn’t crushed.
* The air inside pushes back at nearly the same pressure
= The air inside the mask is at almost the same pressure and pushes outward, so the net force is small.

f 8.4 | Water in a narrowing pipe (Mathematical Routines)
Water flows through a level pipe. It moves at 2.0 m/s where the area is 6.0 cm². The pipe then narrows to 2.0 cm². The density is 1,000 kg/m³.
a 1 | Calculate the speed in the narrow part.
~ 6*2/2 = 6
* 6.0 m/s
= A₁v₁ = A₂v₂, so v₂ = (6.0)(2.0)/2.0 = 6.0 m/s.
a 1 | Calculate the difference in pressure between the two parts.
~ 0.5*1000*(36-4) = 16000
* 16,000 Pa
= ΔP = ½(1,000)(6.0² − 2.0²) = 16,000 Pa.
a 1 | Identify the part with the higher pressure, and explain by using forces.
* The wide part: a net force must speed the water up
= The wide part. The water speeds up as it enters the narrow part, so the pressure behind it must be larger.
a 1 | Calculate the volume that flows in one minute.
~ 6e-4*2*60 = 0.072
* 0.072 m³
= (6.0 × 10⁻⁴)(2.0)(60) = 0.072 m³.

f 8.4, 8.2 | A hole in a tank (Qualitative/Quantitative Translation)
A wide open tank is filled with water to height H. A small hole is made in the side at a height h above the ground.
a 2 | Derive an expression for the speed of the water at the hole.
* ρg(H − h) = ½ρv²
* v = √(2g(H − h))
= Both ends are at air pressure, and the water at the top hardly moves: ρgH = ρgh + ½ρv². So v = √(2g(H − h)).
a 1 | Compare this speed with that of a stone dropped from the surface to the level of the hole.
* The same
= It’s the same: √(2g(H − h)). Both follow from conservation of energy.
a 1 | Predict how the speed changes as the tank empties, and explain.
* It falls, because the depth above the hole gets smaller
= It falls. The depth above the hole gets smaller, so the pressure there drops.
a 1 | The liquid is changed to a denser one. State the effect on the speed.
* None, because the density cancels
= There’s none. The density cancels.

f 8.1, 8.3 | Finding a density (Experimental Design and Analysis)
Students have a small, irregular rock, a spring scale, string and a beaker of water.
a 1 | Describe the two measurements that they need.
* The scale reading in air and with the rock fully under water
= They hang the rock from the scale and read it in air, and then with the rock completely under water.
a 1 | The readings are 6.0 N and 3.6 N. Calculate the buoyant force.
~ 6-3.6 = 2.4
* 2.4 N
= 6.0 − 3.6 = 2.4 N.
a 2 | Calculate the density of the rock.
~ 6/2.4*1000 = 2500
* Volume = 2.4 × 10⁻⁴ m³ (or the ratio 6.0/2.4)
* 2,500 kg/m³
= ρ(rock)/ρ(water) = weight/buoyant force = 6.0/2.4 = 2.5, so 2,500 kg/m³.
a 1 | The rock touched the bottom of the beaker during the second reading. State the effect on the calculated density, and explain.
* Too low, because the bottom also held it up
= The bottom pushes up on the rock, so the reading is too small and the buoyant force seems too large. The calculated density is too low.

f 8.3, 8.1 | Three blocks (Qualitative/Quantitative Translation)
Three blocks have the same volume. Block A floats with half of it under water. Block B floats just under the surface. Block C lies on the bottom.
a 1 | Rank the buoyant forces.
* B = C > A
= B and C displace the same volume of water, and A displaces half as much. So B = C > A.
a 1 | Rank the masses.
* C > B > A
= C sinks, so it’s denser than water. B has the density of water. A has half of it. So C > B > A.
a 1 | Rank the net forces on the blocks.
* All zero
= All three are at rest, so each net force is zero.
a 1 | Block A is pushed fully under and let go. Describe its acceleration at that moment, in terms of g.
~ (1-0.5)/0.5 = 1
* g, upward
= The buoyant force is twice its weight, so the net force is equal to its weight, upward. a = g upward.

f 8.2, 8.1 | A hydraulic lift (Mathematical Routines)
A hydraulic lift has a small piston of area 0.010 m² and a large piston of area 0.25 m². It holds up a 1,500 kg car. Use g = 10 m/s².
a 1 | Calculate the force needed on the small piston.
~ 15000*0.01/0.25 = 600
* 600 N
= The pressures are equal: F/0.010 = 15,000/0.25, so F = 600 N.
a 1 | Calculate how far the small piston must move to raise the car by 0.10 m.
~ 0.25*0.1/0.01 = 2.5
* 2.5 m
= The volumes are equal: (0.25)(0.10) = (0.010)d, so d = 2.5 m.
a 1 | Show that energy is conserved.
~ 600*2.5 = 1500
~ 15000*0.1 = 1500
* 1,500 J at both pistons
= Small: (600)(2.5) = 1,500 J. Large: (15,000)(0.10) = 1,500 J.
a 1 | Air bubbles get into the liquid. Explain why the lift works poorly.
* Air can be squeezed, so some of the motion only compresses it
= Air is easy to compress. Part of the piston’s motion squeezes the bubbles and doesn’t lift the car.

f 8.4, 8.3 | Why a wing lifts (Qualitative/Quantitative Translation)
Air moves over the top of a wing at 80 m/s and under it at 70 m/s. The density of air is 1.2 kg/m³. The wing’s area is 20 m².
a 1 | Predict where the pressure is lower, and explain.
* On top, where the air is faster
= It’s lower on top, because the air moves faster there.
a 1 | Calculate the difference in pressure.
~ 0.5*1.2*(6400-4900) = 900
* 900 Pa
= ½(1.2)(80² − 70²) = 900 Pa.
a 1 | Calculate the upward force from this difference.
~ 900*20 = 18000
* 18,000 N
= F = (900)(20) = 18,000 N.
a 1 | Determine the mass of the plane that this can hold up in level flight. Use g = 10 m/s².
~ 18000/10 = 1800
* 1,800 kg
= In level flight the lift equals the weight: m = 18,000/10 = 1,800 kg.

f 8.2 | Pressure and depth (Translation Between Representations)
Students lower a sensor into two liquids and record the gauge pressure.
@grid Depth (m) | Gauge pressure (kPa)
Water: 0,0 2,20
Liquid X: 0,0 2,16

a 1 | Explain what the slope of each line stands for.
* ρg, the density times g
= P = ρgh, so the slope is ρg.
a 1 | Calculate the density of liquid X. Use g = 10 m/s².
~ 16000/2/10 = 800
* 800 kg/m³
= Slope = 16,000/2 = 8,000 Pa/m, and 8,000/10 = 800 kg/m³.
a 1 | Describe how the graph would change if the sensor showed absolute pressure.
* Both lines would start at the air pressure, with the same slopes
= Both lines would move up by about 100 kPa. The slopes would stay the same.
a 1 | The container of liquid X is changed for a much wider one. State the effect on its line, and explain.
* None: pressure depends only on depth and density
= There’s none. The pressure depends on depth and density, not on the shape of the container.

f 8.4, 8.2 | Water going upstairs (Mathematical Routines)
Water enters a house at 3.0 × 10⁵ Pa (gauge) and 1.5 m/s through a pipe of radius 1.0 cm. Upstairs, 5.0 m higher, the pipe’s radius is 0.50 cm. Use g = 10 m/s² and 1,000 kg/m³.
a 1 | Calculate the speed of the water upstairs.
~ 1.5*4 = 6
* 6.0 m/s
= The area is 4 times smaller, so the speed is 4 times larger: 6.0 m/s.
a 2 | Calculate the pressure upstairs.
~ 300000-1000*10*5-0.5*1000*(36-2.25) = 233125
* P₁ + ½ρv₁² = P₂ + ½ρv₂² + ρgh
* 2.3 × 10⁵ Pa
= P₂ = 300,000 − (1,000)(10)(5.0) − ½(1,000)(36 − 2.25) = 2.3 × 10⁵ Pa.
a 1 | All of the taps are closed. Determine the pressure upstairs now.
~ 300000-50000 = 250000
* 2.5 × 10⁵ Pa
= Nothing moves, so only the height matters: 300,000 − 50,000 = 2.5 × 10⁵ Pa. (This takes the pressure at the entrance as still 3.0 × 10⁵ Pa.)
a 1 | Explain why the shower gets weaker when someone opens another tap.
* Faster flow in the shared pipe lowers the pressure
= More water flows through the shared pipe, so it moves faster there, and the pressure drops.

f 8.3 | A balloon that carries a load (Mathematical Routines)
A balloon holds 500 m³ of helium with a density of 0.18 kg/m³. The air has a density of 1.2 kg/m³. The empty balloon and its basket have a mass of 250 kg. Use g = 10 m/s².
a 1 | Calculate the buoyant force.
~ 1.2*500*10 = 6000
* 6,000 N
= The weight of the air displaced: (1.2)(500)(10) = 6,000 N.
a 1 | Calculate the largest load that it can hold up.
~ 600-90-250 = 260
* 260 kg
= It can hold 600 kg in total. The helium is 90 kg and the balloon is 250 kg, so 260 kg is left.
a 1 | It carries a 100 kg load. Calculate its upward acceleration at takeoff.
~ (6000-4400)/440 = 3.64
* 3.6 m/s²
= The total mass is 440 kg. a = (6,000 − 4,400)/440 = 3.6 m/s².
a 1 | Explain why the balloon stops rising at some height.
* The air gets less dense, so the buoyant force falls until it equals the weight
= Higher air is less dense. The buoyant force falls until it equals the weight.
`;
