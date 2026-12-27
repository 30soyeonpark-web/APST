export default String.raw`
q 11.1 | The charge passing through a wire is q = 3t² − 2t. What is the current at t = 2 s?
+ 10 A
- 8 A
- 4 A
- 12 A
= I = dq/dt = 6t − 2 = 10 A.

q 11.3 | A wire is stretched to twice its length, and its volume stays the same. How does its resistance change?
+ It becomes 4 times as large
- It becomes 2 times as large
- It stays the same
- It becomes 8 times as large
= Length doubles and area is halved, so R = ρℓ/A becomes 4 times as large.

q 11.5 | A battery with emf 12 V and internal resistance 1.0 Ω is connected to a 5.0 Ω resistor. What is the terminal voltage?
+ 10 V
- 12 V
- 2 V
- 14 V
= I = 12 ÷ 6.0 = 2.0 A. Terminal voltage = 12 − 2.0(1.0) = 10 V.

q 11.8 | A capacitor charges through a resistor. When is the current half of its first value?
+ t = RC ln 2
- t = RC
- t = RC/2
- t = 2RC
= I = I₀e^(−t/RC) = ½I₀ gives t = RC ln 2.

q 11.8 | A battery charges a capacitor through a resistor until it’s full. How much of the battery’s energy ends up as heat?
+ Half
- None
- All
- It depends on R
= The battery supplies QV, and the capacitor stores ½QV. The other half becomes heat, whatever R is.

q 11.8 | Which graph is a straight line for a discharging capacitor?
+ ln q against t
- q against t
- q against 1/t
- q² against t
= q = Q₀e^(−t/RC), so ln q = ln Q₀ − t/RC. Its slope is −1/RC.

f 11.5, 11.8 | Two paths and a capacitor (Mathematical Routines)
A battery of emf ε is in series with a resistor R. After it, two branches are in parallel: a resistor 2R, and an uncharged capacitor C. The switch closes at t = 0.

a 2 | Find the current from the battery at t = 0 and after a long time.
* ε/R at t = 0
* ε/(3R) after a long time
= At t = 0 the capacitor acts like a wire: I = ε/R. After a long time its branch has no current: I = ε/(R + 2R) = ε/(3R).
a 1 | Find the final charge on the capacitor.
* 2Cε/3
= It has the same voltage as the 2R resistor: ε/(3R) × 2R = 2ε/3. So Q = 2Cε/3.
a 3 | After a long time, the switch is opened at a new t = 0. Write a differential equation for q and solve it.
* q/C = (2R)I with I = −dq/dt
* Separates and integrates
* q = (2Cε/3)e^(−t/2RC)
= The capacitor discharges through only the 2R resistor. dq/dt = −q/(2RC), so q = (2Cε/3)e^(−t/(2RC)).
a 1 | Is the time constant for charging longer or shorter than 2RC? Explain without a full derivation.
* Shorter, because the capacitor sees R and 2R in parallel, 2R/3
= Shorter. While charging, the resistance the capacitor sees is R and 2R in parallel, which is 2R/3, less than 2R.
`;
