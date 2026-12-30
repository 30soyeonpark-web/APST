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

f 9.2 | A tire on a hot day (Mathematical Routines)
A car tire holds air at an absolute pressure of 3.0 × 10⁵ Pa and 27 °C. Its volume is 0.012 m³ and hardly changes.
a 1 | Calculate the number of moles of air. (R = 8.31 J/(mol·K))
~ 300000*0.012/(8.31*300) = 1.44
* 1.4 mol
= n = PV/RT = (3.0 × 10⁵)(0.012)/(8.31 × 300) = 1.4 mol.
a 1 | The tire warms to 57 °C. Calculate the new pressure.
~ 3*330/300 = 3.3
* 3.3 × 10⁵ Pa
= P₂ = P₁(T₂/T₁) = 3.0 × 10⁵ × 330/300 = 3.3 × 10⁵ Pa.
a 1 | Explain this rise in terms of molecules.
* They move faster, so they hit the walls harder and more often
= At a higher temperature the molecules move faster. They hit the walls harder and more often.
a 1 | A student uses 57/27 as the ratio of temperatures. Identify the mistake.
* The temperatures must be in kelvins
= Gas laws need temperature in kelvins, which starts at absolute zero.

f 9.1 | Two gases in one box (Qualitative/Quantitative Translation)
A box holds helium (4 g/mol) and argon (40 g/mol) at the same temperature.
a 1 | Compare the average kinetic energies of the atoms.
* The same, because the temperature is the same
= They’re equal. Average kinetic energy depends only on temperature.
a 1 | Calculate the ratio of the rms speed of helium to that of argon.
~ sqrt(10) = 3.16
* 3.2
= v is proportional to 1/√m, so the ratio is √(40/4) = 3.2.
a 1 | The temperature in kelvins is made 4 times larger. Determine the factor by which the rms speeds change.
~ sqrt(4) = 2
* 2
= v is proportional to √T, so they double.
a 1 | Describe how the graph of the number of atoms against speed changes when the gas is heated.
* The peak moves to higher speed and gets lower and wider
= The peak moves to the right, and the curve gets lower and wider. The area stays the same.

f 9.4, 9.2 | Work from a PV graph (Translation Between Representations)
An ideal gas goes from A to B to C along the lines in the graph.
@grid Volume (m³) | Pressure (kPa)
Path: 0.01,200 0.03,200 0.03,100
. 0.01 200 A
. 0.03 200 B
. 0.03 100 C

a 1 | Calculate the work done by the gas from A to B.
~ 200000*0.02 = 4000
* 4,000 J
= W = PΔV = (200,000)(0.02) = 4,000 J.
a 1 | State the work done from B to C, and explain.
* Zero, because the volume doesn’t change
= It’s zero. The volume is constant.
a 1 | Calculate the ratio of the temperature at C to that at A.
~ 100*0.03/(200*0.01) = 1.5
* 1.5
= T is proportional to PV: (100)(0.03)/((200)(0.01)) = 1.5.
a 1 | Determine whether heat flowed into or out of the gas from A to C in total, and explain.
* In: the internal energy went up and the gas did work
= Heat flowed in. The gas got hotter, so its internal energy rose, and it also did 4,000 J of work.

f 9.3, 9.5 | Hot metal in cold water (Mathematical Routines)
A 0.20 kg piece of metal at 95 °C is put into 0.30 kg of water at 20 °C in an insulated cup. The final temperature is 24 °C. The specific heat of water is 4,190 J/(kg·K).
a 1 | Calculate the energy gained by the water.
~ 0.3*4190*4 = 5028
* 5,000 J
= Q = mcΔT = (0.30)(4,190)(4) = 5,030 J.
a 1 | Calculate the specific heat of the metal.
~ 5028/(0.2*71) = 354
* 350 J/(kg·K)
= 5,030 = (0.20)c(71), so c = 350 J/(kg·K).
a 1 | Some energy leaked into the cup and the room. State whether the calculated c is too high or too low, and explain.
* Too low, because the metal gave off more than the water gained
= It’s too low. The metal really lost more energy than the water gained.
a 1 | Describe what happens at the level of atoms when the metal touches the water.
* Fast-moving metal atoms collide with slower water molecules and pass on energy
= The metal’s atoms have more average kinetic energy. In collisions they pass energy to the water molecules until the averages are equal.

f 9.5, 9.3 | Heat through a window (Qualitative/Quantitative Translation)
A glass window has an area of 1.5 m² and a thickness of 4.0 mm. The inside surface is at 16 °C and the outside surface is at 14 °C. The thermal conductivity of glass is 0.80 W/(m·K).
a 1 | Calculate the rate of heat flow.
~ 0.8*1.5*2/0.004 = 600
* 600 W
= P = kAΔT/L = (0.80)(1.5)(2.0)/0.0040 = 600 W.
a 1 | The glass is made twice as thick with the same temperatures. Determine the new rate.
~ 600/2 = 300
* 300 W
= The rate depends on 1/L, so it’s 300 W.
a 1 | Explain why windows with two panes and air between them lose much less heat.
* Air conducts heat poorly
= Air has a very low thermal conductivity, so the layer of air slows the flow of heat.
a 1 | Name one other way in which heat leaves the window, and describe it.
* Radiation (or convection), with a description
= Radiation: the outside of the glass gives off infrared waves. (Convection: moving air carries energy away.)

f 9.4 | Squeezing a gas quickly (Qualitative/Quantitative Translation)
A gas in an insulated cylinder is compressed quickly by a piston. No heat flows in or out.
a 1 | Predict whether the temperature rises or falls, and explain by using the motion of molecules.
* It rises, because molecules speed up when they bounce off the moving piston
= It rises. Molecules that hit the incoming piston bounce back faster.
a 1 | The piston does 250 J of work on the gas. Determine the change in internal energy.
~ 0+250 = 250
* +250 J
= ΔU = Q + W = 0 + 250 = +250 J.
a 1 | The same compression is done very slowly in a bath of cold water. State the change in internal energy now, and explain.
* About zero, because the temperature stays constant
= It’s about zero. Heat flows out as fast as work is done, so the temperature stays the same.
a 1 | Compare the final pressures in the two cases, for the same final volume.
* Higher in the quick case, because the gas is hotter
= The quick compression ends at a higher temperature. With the same n and V, its pressure is higher.

f 9.6 | One-way processes (Qualitative/Quantitative Translation)
A hot block and a cold block are put together in an insulated box.
a 1 | Describe what happens to the entropy of each block and of the whole system.
* The hot one’s falls, the cold one’s rises more, and the total rises
= The hot block loses entropy and the cold block gains more than that. The total goes up.
a 1 | Explain why heat never flows back by itself, although energy would still be conserved.
* The total entropy would fall, which breaks the second law
= The first law would allow it, but the total entropy of the isolated system would fall. The second law forbids this.
a 1 | A student says a freezer breaks the second law because it makes water into ice with lower entropy. Refute this.
* The freezer gives off heat to the room, which gains more entropy
= The freezer isn’t isolated. It uses energy and gives off heat to the room, whose entropy rises by more.
a 1 | State what happens to the total entropy in a process that can run exactly backward.
* It stays the same
= In a perfectly reversible process the total entropy doesn’t change.

f 9.2, 9.1 | Pressure and temperature (Experimental Design and Analysis)
Students want to estimate absolute zero. They have a sealed metal ball of gas with a pressure gauge, and water baths of different temperatures.
@table Temperature (°C) | Pressure (kPa)
0 | 93
25 | 101
50 | 110
100 | 127

a 1 | Describe the procedure.
* Put the ball in each bath, wait, and read the pressure and temperature
= Put the ball in each bath, wait until the reading is steady, and record the pressure and the temperature.
a 1 | Calculate the slope from the first and last rows.
~ (127-93)/100 = 0.34
* 0.34 kPa/°C
= (127 − 93)/100 = 0.34 kPa/°C.
a 1 | Use the line to estimate absolute zero.
~ -93/0.34 = -273.5
* About −274 °C
= The pressure is zero at T = −93/0.34 = −274 °C.
a 1 | Explain why the gas must stay sealed and the ball must be stiff.
* The amount of gas and the volume must stay constant
= Pressure is proportional to temperature only when n and V don’t change.

f 9.4, 9.2 | A full cycle (Mathematical Routines)
One mole of a gas goes around a cycle: A → B at a constant 100 kPa from 0.020 to 0.040 m³, B → C at constant volume up to 200 kPa, C → D at a constant 200 kPa back to 0.020 m³, and D → A at constant volume.
a 1 | Calculate the work done by the gas from A to B.
~ 100000*0.02 = 2000
* +2,000 J
= (100,000)(0.020) = 2,000 J.
a 1 | Calculate the work done by the gas from C to D.
~ -200000*0.02 = -4000
* −4,000 J
= (200,000)(−0.020) = −4,000 J.
a 1 | Determine the net heat in one full cycle.
~ 2000-4000 = -2000
* 2,000 J flows out of the gas
= The internal energy returns to its first value, so the net heat equals the net work done by the gas: −2,000 J. That means 2,000 J flows out.
a 1 | State whether this cycle acts like an engine or a refrigerator, and explain.
* A refrigerator, because net work is done on the gas
= It runs counterclockwise on the PV graph, so work is done on the gas. That’s a refrigerator.

f 9.3, 9.6 | Three ways to move heat (Qualitative/Quantitative Translation)
A pot of soup sits on a stove. A person holds a hand beside the glowing burner.
a 1 | Identify the main way that heat moves from the burner to the pot, through the soup, and to the hand.
* Conduction, convection, radiation
= Burner to pot: conduction. Through the soup: convection. To the hand: radiation.
a 1 | Explain how convection starts in the soup.
* The hot soup at the bottom expands, gets less dense and rises
= Soup at the bottom warms, expands and gets less dense. It rises, and cooler soup sinks.
a 1 | State which way would still work in space, and explain.
* Radiation, because it needs no matter
= Radiation. It’s carried by electromagnetic waves, which don’t need matter.
a 1 | The burner is turned off. Describe the final state of the pot, the soup and the room.
* All reach the same temperature
= Heat flows until all are at the same temperature (thermal equilibrium).

f 9.5 | Which one heats faster? (Mathematical Routines)
A 500 W heater warms 0.50 kg of a liquid from 20 °C to 60 °C in 100 s.
a 1 | Calculate the energy supplied.
~ 500*100/1000 = 50
* 50 kJ
= Q = Pt = (500)(100) = 50,000 J.
a 1 | Calculate the specific heat of the liquid.
~ 50000/(0.5*40) = 2500
* 2,500 J/(kg·K)
= c = 50,000/((0.50)(40)) = 2,500 J/(kg·K).
a 1 | Water has a specific heat of 4,190 J/(kg·K). Calculate the time to heat the same mass of water by the same amount.
~ 0.5*4190*40/500 = 167.6
* 170 s
= t = (0.50)(4,190)(40)/500 = 168 s.
a 1 | Explain why the sea near a coast keeps the air mild.
* Water’s high specific heat makes its temperature change slowly
= Water has a high specific heat. It takes in or gives off a lot of energy while its temperature changes little.
`;
