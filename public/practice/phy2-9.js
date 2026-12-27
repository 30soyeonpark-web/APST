export default String.raw`
q 9.1 | Two containers hold different gases at the same temperature. Which must be the same for both?
+ The average kinetic energy of a particle
- The average speed of a particle
- The pressure
- The total internal energy
= Temperature measures average kinetic energy. Speed depends on mass too, and pressure on the amount and volume.

q 9.2 | The volume of an ideal gas is halved, and its kelvin temperature is doubled. What happens to the pressure?
+ It becomes 4 times as large
- It stays the same
- It becomes 2 times as large
- It becomes half as large
= P = nRT/V. Doubling T and halving V each double P, so 2 × 2 = 4.

q 9.4 | A gas in a sealed, insulated cylinder is quickly compressed. What happens to its temperature?
+ It rises, because work is done on the gas and no heat leaves
- It falls, because the volume gets smaller
- It stays the same, because Q = 0
- It rises, because heat flows in
= Q = 0, so ΔU = W. Compression makes W positive, so internal energy and temperature rise.

q 9.4 | An ideal gas expands at constant temperature and does 600 J of work. How much heat does it take in?
+ 600 J
- 0 J
- 300 J
- 1,200 J
= At constant temperature ΔU = 0, so the heat in equals the work done by the gas.

q 9.5 | Equal masses of metals X and Y get the same heat. X warms by 10 °C and Y by 30 °C. How do their specific heats compare?
+ X’s is 3 times as large
- Y’s is 3 times as large
- They’re equal
- X’s is 9 times as large
= c = Q/(mΔT). X warms a third as much, so its specific heat is 3 times as large.

q 9.6 | Which process lowers the total entropy of an isolated system?
+ None, because it can’t happen
- Ice melting in warm water
- Two gases mixing
- Heat moving from a hot block to a cold one
= The second law says the total entropy of an isolated system never decreases.

f 9.2, 9.4 | A gas in three steps (Mathematical Routines)
Exactly 1.0 mol of a monatomic ideal gas starts in state A at P = 1.0 × 10⁵ Pa and V = 0.020 m³. A→B: heated at constant volume to 3.0 × 10⁵ Pa. B→C: expands at constant temperature to 1.0 × 10⁵ Pa. C→A: compressed at constant pressure. Use R = 8.31 J/(mol·K).

a 1 | Calculate the temperature at A.
* T = PV/(nR) = 240 K
= T = (1.0 × 10⁵)(0.020) ÷ 8.31 = 240 K.
a 2 | Calculate the heat added in A→B.
* W = 0 and ΔU = (3/2)Δ(PV)
* 6,000 J
= Volume is constant, so W = 0 and Q = ΔU = (3/2)(3.0 × 10⁵ − 1.0 × 10⁵)(0.020) = 6,000 J.
a 2 | Find the volume at C and the work done on the gas in C→A.
* V = 0.060 m³
* W = −PΔV = +4,000 J
= At constant T, P falls to a third, so V triples to 0.060 m³. W = −(1.0 × 10⁵)(0.020 − 0.060) = +4,000 J.
a 2 | In B→C, is heat added to or removed from the gas? Justify.
* Added
* ΔU = 0 and the gas does work, so heat must come in
= Added. The temperature is constant, so ΔU = 0. The gas expands and does work, so the same amount of energy must come in as heat.
`;
