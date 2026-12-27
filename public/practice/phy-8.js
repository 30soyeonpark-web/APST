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
`;
