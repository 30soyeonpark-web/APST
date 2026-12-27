export default String.raw`
q 5.1 | A wheel at 12 rad/s slows evenly to a stop in 4.0 s. Through what angle does it turn?
+ 24 rad
- 48 rad
- 3 rad
- 12 rad
= The average angular velocity is 6 rad/s. 6 × 4.0 = 24 rad.

q 5.2 | A ladybug sits halfway from the center to the edge of a turning disk. Its friend sits at the edge. Compared with the friend, what does the ladybug have?
+ The same angular speed and half the linear speed
- Half the angular speed and the same linear speed
- The same angular and linear speed
- Twice the linear speed
= Every point has the same ω, and v = rω, so half the radius gives half the speed.

q 5.3 | Which push gives a door the most torque?
+ 10 N at the handle, at 90° to the door
- 10 N at the middle, at 90° to the door
- 10 N at the handle, at 30° to the door
- 50 N toward the hinge along the door
= Torque is greatest with the largest distance and a 90° angle. A push toward the hinge has none.

q 5.4 | A hoop and a solid disk have the same mass and radius. The same torque acts on each. Which has the larger angular acceleration?
+ The disk
- The hoop
- They’re the same
- It depends on the torque
= The disk’s mass is closer to the axis, so I is smaller and α = τ/I is larger.

q 5.5 | A 20 kg child sits 1.5 m from the pivot of a seesaw. Where must a 25 kg child sit to balance it?
+ 1.2 m on the other side
- 1.5 m on the other side
- 1.9 m on the other side
- 0.8 m on the other side
= 20 × 1.5 = 25 × d, so d = 1.2 m.

q 5.6 | A net torque of 6.0 N·m acts on a wheel with I = 1.5 kg·m². What is its angular acceleration?
+ 4.0 rad/s²
- 9.0 rad/s²
- 0.25 rad/s²
- 7.5 rad/s²
= α = τ ÷ I = 6.0 ÷ 1.5 = 4.0 rad/s².

f 5.3, 5.5, 5.6 | A hinged beam (Mathematical Routines)
A uniform beam of mass M and length L is attached to a wall by a hinge at one end. A vertical rope at the other end holds it level. The beam’s rotational inertia about the hinge is ⅓ML².

a 2 | Derive an expression for the tension in the rope.
* Torques about the hinge: TL = Mg(L/2)
* T = Mg/2
= Take torques about the hinge: TL − Mg(L/2) = 0, so T = Mg/2.
a 1 | Find the force from the hinge.
* Mg/2 up
= ΣF = 0 gives F + Mg/2 = Mg, so F = Mg/2, upward.
a 3 | The rope is cut. Derive an expression for the beam’s angular acceleration at that moment.
* Net torque is Mg(L/2)
* Uses α = τ/I with I = ⅓ML²
* α = 3g/(2L)
= α = Mg(L/2) ÷ (⅓ML²) = 3g ÷ (2L).
a 2 | Is the acceleration of the free end greater than, less than or equal to g at that moment? Justify.
* a = Lα = 3g/2
* Greater than g
= a = Lα = L × 3g/(2L) = 1.5g, which is greater than g. The hinge makes the far end move faster than free fall.
`;
