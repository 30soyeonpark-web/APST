export default String.raw`
q 1.1 | A runner goes once around a 400 m track in 80 s and stops where they started. What are the displacement and distance?
+ 0 m and 400 m
- 400 m and 0 m
- 400 m and 400 m
- 0 m and 0 m
= Displacement compares only the start and the end, which are the same place. Distance is the full path.

q 1.2 | A car has velocity −12 m/s and acceleration −3 m/s². What is happening to its speed?
+ It’s increasing
- It’s decreasing
- It’s constant
- It’s zero
= Velocity and acceleration point the same way, so the car speeds up.

q 1.3 | A velocity–time graph is a straight line from 4 m/s at t = 0 to 10 m/s at t = 3 s. What is the displacement?
+ 21 m
- 30 m
- 18 m
- 2 m
= The area under the line is a trapezoid: ½(4 + 10)(3) = 21 m.

q 1.3 | A ball is thrown straight up. At its highest point, what are its velocity and acceleration?
+ 0 and 10 m/s² down
- 0 and 0
- 10 m/s up and 0
- 0 and 10 m/s² up
= The ball stops for an instant, but gravity never stops acting.

q 1.4 | A boat moves at 5 m/s relative to the water, straight against a current of 2 m/s. What is its speed relative to the shore?
+ 3 m/s
- 7 m/s
- 5 m/s
- 2.5 m/s
= Upstream, the velocities have opposite signs: 5 − 2 = 3 m/s.

q 1.5 | Two balls leave a table at the same moment. A rolls off at 1 m/s and B at 4 m/s. Which lands first?
+ They land at the same time
- A
- B
- It depends on their masses
= Both start with no vertical velocity and fall the same height, so their times are equal. B lands farther away.

q 1.5 | A projectile is launched at 25 m/s, and the horizontal component is 15 m/s. What is the vertical component at launch?
+ 20 m/s
- 10 m/s
- 40 m/s
- 29 m/s
= √(25² − 15²) = √400 = 20 m/s.

f 1.3, 1.5 | A ball off a cliff (Translation Between Representations)
A ball is thrown horizontally at 12 m/s from a cliff 45 m high. Ignore air resistance and use g = 10 m/s². Up and forward are positive.

a 2 | Calculate the time until the ball hits the ground.
* 45 = ½(10)t²
* t = 3.0 s
= The ball starts with no vertical velocity, so 45 = ½(10)t², t² = 9, and t = 3.0 s.
a 1 | Calculate how far from the cliff’s base it lands.
* x = 12 × 3.0 = 36 m
= x = vₓt = 12 × 3.0 = 36 m.
a 2 | Describe the graphs of vₓ and vᵧ against time from launch to landing.
* vₓ is a horizontal line at +12 m/s
* vᵧ is a straight line from 0 to −30 m/s
= vₓ is a flat line at +12 m/s, because nothing pushes the ball sideways. vᵧ is a straight line starting at 0 with a slope of −10 m/s², reaching −30 m/s at 3.0 s.
a 2 | A second ball is thrown at 24 m/s from the same place. Compare its time in the air and its horizontal distance with those of the first. Explain.
* Same time, because the vertical motion is the same
* Twice the distance, 72 m, because vₓ doubled
= The time is the same, because both fall 45 m from zero vertical velocity. The distance is twice as large (72 m), because it moves twice as fast sideways for the same time.

f 1.2, 1.3 | Reading a velocity graph (Mathematical Routines)
A cart moves along a straight track. The graph shows its velocity.
@grid Time (s) | Velocity (m/s)
Cart: 0,0 3,6 7,6 9,-2

a 1 | Calculate the cart’s acceleration from t = 0 to t = 3 s.
~ 6/3 = 2
* 2.0 m/s²
= The slope is 6 ÷ 3 = 2.0 m/s².
a 1 | Calculate its displacement from t = 0 to t = 7 s.
~ 0.5*3*6+4*6 = 33
* 33 m
= The area is ½(3)(6) + (4)(6) = 9 + 24 = 33 m.
a 1 | Calculate the time when the cart turns around.
~ 7+6/4 = 8.5
* t = 8.5 s
= After 7 s the slope is (−2 − 6)/2 = −4 m/s². The velocity reaches zero 6/4 = 1.5 s later, at 8.5 s.
a 1 | Explain how the graph shows that the cart turns around.
* The velocity crosses zero and changes sign
= The line crosses the time axis. The velocity goes from positive to negative, so the direction changes.

f 1.2, 1.3 | Two runners (Mathematical Routines)
Runner A starts from rest and speeds up at 2.0 m/s². At the same moment runner B passes A at a constant 6.0 m/s in the same direction.
a 1 | Write an equation for the position of each runner.
* x_A = 1.0t² and x_B = 6.0t
= x_A = ½(2.0)t² = 1.0t², and x_B = 6.0t.
a 1 | Calculate the time when A catches B.
~ 6/1 = 6
* 6.0 s
= 1.0t² = 6.0t, so t = 6.0 s.
a 1 | Calculate A’s speed at that moment.
~ 2*6 = 12
* 12 m/s
= v = (2.0)(6.0) = 12 m/s.
a 2 | Calculate the time when the distance between them is greatest, before A catches up. Explain your method.
~ 6/2 = 3
* The gap is greatest when the speeds are equal
* 3.0 s
= While B is faster, the gap grows. Once A is faster, it shrinks. So it’s greatest when both have 6.0 m/s: t = 6.0/2.0 = 3.0 s.

f 1.5 | A soccer kick (Mathematical Routines)
A ball is kicked from level ground at 20 m/s, 37° above the ground. Use g = 10 m/s², sin 37° = 0.60 and cos 37° = 0.80.
a 1 | Calculate the horizontal and vertical parts of the first velocity.
~ 20*0.8 = 16
~ 20*0.6 = 12
* 16 m/s and 12 m/s
= Horizontal: 20 × 0.80 = 16 m/s. Vertical: 20 × 0.60 = 12 m/s.
a 1 | Calculate the greatest height.
~ 12*12/20 = 7.2
* 7.2 m
= h = v²/2g = 12²/20 = 7.2 m.
a 1 | Calculate the horizontal distance to where it lands.
~ 16*2.4 = 38.4
* 38 m
= The time in the air is 2 × 12/10 = 2.4 s, so x = 16 × 2.4 = 38 m.
a 1 | Describe the velocity and acceleration at the highest point.
* 16 m/s horizontal; 10 m/s² down
= The velocity is 16 m/s, horizontal. The acceleration is still 10 m/s² downward.
a 1 | The ball is kicked at the same speed at 53°. Compare the distances. (sin 53° = 0.80, cos 53° = 0.60)
~ 12*3.2 = 38.4
* The same
= The time is 2 × 16/10 = 3.2 s, and x = 12 × 3.2 = 38 m, the same distance.

f 1.2 | Measuring g (Experimental Design and Analysis)
Students want to measure the acceleration of a falling steel ball. They have the ball, a meterstick and an electronic timer that starts when the ball is released and stops when it hits a pad.
a 1 | Describe the measurements that they should make.
* The height and the fall time
= They should measure the height from the bottom of the ball to the pad, and the time of the fall.
a 1 | Describe a way to lower the error.
* Several trials at each of several heights
= They should use at least five heights and repeat each one five times, and then average the times.
a 2 | State what to graph for a straight line, and explain how to find g from it.
* Height against time squared (or a similar pair)
* g is twice the slope
= Since h = ½gt², a graph of h against t² is a straight line with a slope of g/2. So g = 2 × slope.
a 1 | The slope is 4.7 m/s². Calculate the percent error if g is 9.8 m/s².
~ (9.8-9.4)/9.8*100 = 4.08
* 4%
= g = 2 × 4.7 = 9.4 m/s². (9.8 − 9.4)/9.8 × 100 = 4%.

f 1.4 | Crossing a river (Mathematical Routines)
A boat can move at 4.0 m/s in still water. A river 80 m wide flows east at 3.0 m/s. The boat points straight north.
a 1 | Calculate the boat’s speed as seen from the shore.
~ sqrt(4*4+3*3) = 5
* 5.0 m/s
= The two velocities are at right angles: √(4.0² + 3.0²) = 5.0 m/s.
a 1 | Calculate the time to cross.
~ 80/4 = 20
* 20 s
= Only the northward part matters: 80/4.0 = 20 s.
a 1 | Calculate how far downstream it lands.
~ 3*20 = 60
* 60 m
= 3.0 × 20 = 60 m.
a 1 | The river flows faster on another day. Predict the effect on the crossing time, and explain.
* No change, because the current is at a right angle to the way across
= The time stays 20 s. The current moves the boat only east and doesn’t change its speed north.

f 1.4, 1.2 | A ball in a train (Qualitative/Quantitative Translation)
A train moves east at 25 m/s. A passenger throws a ball west at 10 m/s as measured in the train.
a 1 | Calculate the ball’s velocity as seen by a person beside the track.
~ 25-10 = 15
* 15 m/s east
= 25 − 10 = 15 m/s, east.
a 1 | A second train goes west at 20 m/s. Calculate the velocity of the first train as seen from the second.
~ 25+20 = 45
* 45 m/s east
= 25 − (−20) = 45 m/s, east.
a 1 | The passenger drops a ball. Describe its path as seen in the train and from beside the track.
* In the train: straight down; from the track: a curve (parabola)
= In the train it falls straight down. From the track it also moves east at 25 m/s, so its path is a parabola.
a 1 | Both people measure the ball’s acceleration as it falls. Compare their results, and explain.
* The same, because the train moves at a constant velocity
= Both get g, downward. The two frames differ by a constant velocity, so changes in velocity are the same.

f 1.1, 1.2 | There and back again (Mathematical Routines)
A student walks 120 m east in 80 s, stops for 20 s, and walks 45 m west in 30 s.
a 1 | Calculate the total distance and the displacement.
~ 120+45 = 165
~ 120-45 = 75
* 165 m and 75 m east
= Distance: 120 + 45 = 165 m. Displacement: 120 − 45 = 75 m east.
a 1 | Calculate the average speed.
~ 165/130 = 1.27
* 1.27 m/s
= 165 m ÷ 130 s = 1.27 m/s.
a 1 | Calculate the average velocity.
~ 75/130 = 0.577
* 0.58 m/s east
= 75 m ÷ 130 s = 0.58 m/s east.
a 1 | Describe a trip in which the average velocity is zero and the average speed isn’t.
* Any trip that ends where it began
= Walking once around a track. The displacement is zero, but the distance isn’t.

f 1.2, 1.3 | Braking for a deer (Mathematical Routines)
A driver at 25 m/s sees a deer 70 m ahead. The driver reacts after 0.80 s and then slows at 6.0 m/s².
a 1 | Calculate the distance traveled during the reaction time.
~ 25*0.8 = 20
* 20 m
= 25 × 0.80 = 20 m.
a 1 | Calculate the distance traveled while braking.
~ 25*25/12 = 52.1
* 52 m
= x = v²/2a = 25²/12 = 52 m.
a 1 | Determine whether the car stops in time.
~ 20+52.1-70 = 2.1
* No, it needs 72 m
= It needs 20 + 52 = 72 m, which is more than 70 m, so it doesn’t.
a 1 | The driver goes twice as fast. Predict the factor by which the braking distance changes, and explain.
* 4 times, because it depends on v²
= It’s 4 times as far, because x = v²/2a.
a 1 | Describe the velocity–time graph for the whole stop.
* Flat at 25 m/s for 0.80 s, then a straight line down to zero
= It’s flat at 25 m/s for 0.80 s and then a straight line down to zero.

f 1.2 | Up and down (Translation Between Representations)
A ball is thrown straight up at 15 m/s from the edge of a roof 20 m above the ground. Take up as positive and g = 10 m/s².
a 1 | Calculate the greatest height above the ground.
~ 20+225/20 = 31.25
* 31 m
= It rises 15²/20 = 11.25 m above the roof, so 31 m above the ground.
a 1 | Calculate the time until it hits the ground.
~ (15+sqrt(225+400))/10 = 4
* 4.0 s
= 0 = 20 + 15t − 5t². So t = (15 + √625)/10 = 4.0 s.
a 1 | Describe the graph of velocity against time.
* A straight line from +15 to −25 m/s with a slope of −10
= It’s a straight line that starts at +15 m/s, has a slope of −10 m/s², and ends at −25 m/s.
a 1 | A student draws the acceleration as zero at the top. Correct the drawing.
* It’s −10 m/s² the whole time
= The acceleration is −10 m/s² during the whole flight. At the top only the velocity is zero.

f 1.3 | A motion sensor (Experimental Design and Analysis)
A motion sensor records the position of a cart on a ramp.
@table Time (s) | Position (m)
0 | 0.10
0.5 | 0.20
1.0 | 0.50
1.5 | 1.00
2.0 | 1.70

a 1 | Calculate the average velocity from t = 1.0 s to t = 2.0 s.
~ (1.70-0.50)/1 = 1.2
* 1.2 m/s
= (1.70 − 0.50)/1.0 = 1.2 m/s.
a 2 | Use the average velocity in the first and last half seconds to calculate the acceleration.
~ (1.4-0.2)/1.5 = 0.8
* 0.20 m/s and 1.40 m/s
* 0.80 m/s²
= First: 0.10/0.5 = 0.20 m/s, at t = 0.25 s. Last: 0.70/0.5 = 1.40 m/s, at t = 1.75 s. The acceleration is (1.40 − 0.20)/1.5 = 0.80 m/s².
a 1 | Describe the shape of the position–time graph, and explain what it shows.
* It curves upward, so the velocity is increasing
= It’s a curve that gets steeper. The slope is the velocity, so the cart speeds up.

f 1.5, 1.4 | Two balls from one table (Qualitative/Quantitative Translation)
Ball A rolls off a table at speed v. At the same moment ball B is dropped from the same height, H.
a 1 | Predict which one lands first, and explain without equations.
* They land together, because the vertical motion doesn’t depend on the horizontal
= They land at the same time. Both start with no vertical velocity and have the same downward acceleration.
a 1 | Derive an expression for the time to fall in terms of H and g.
* t = √(2H/g)
= H = ½gt², so t = √(2H/g).
a 1 | Derive an expression for the horizontal distance that A travels.
* x = v√(2H/g)
= x = vt = v√(2H/g).
a 1 | The table is made 4 times as high. Determine the factor by which the distance changes.
~ sqrt(4) = 2
* 2
= x depends on √H, so it’s 2 times as large.
a 1 | Compare the speeds of A and B just before they land.
* A is faster, because it also has a horizontal velocity
= Both have the same vertical velocity, but A also moves at v horizontally, so A is faster.

f 1.1, 1.5 | Adding displacements (Mathematical Routines)
A drone flies 300 m east and then 400 m at 30° north of east.
a 1 | Calculate the east and north parts of the second displacement.
~ 400*cos(30) = 346.4
~ 400*sin(30) = 200
* 346 m east and 200 m north
= East: 400 cos 30° = 346 m. North: 400 sin 30° = 200 m.
a 1 | Calculate the size of the total displacement.
~ sqrt(646.4*646.4+200*200) = 676.6
* 677 m
= East: 300 + 346 = 646 m. √(646² + 200²) = 677 m.
a 1 | Calculate its direction.
~ atan(200/646.4) = 17.2
* 17° north of east
= tan θ = 200/646, so θ = 17° north of east.
a 1 | Explain why the size isn’t 700 m.
* The two displacements aren’t in the same direction
= The two parts don’t point the same way, so their sizes can’t simply be added.

f 1.2, 1.3 | Which graph fits? (Translation Between Representations)
A ball rolls up a ramp, stops for an instant and rolls back down. Take up the ramp as positive.
a 1 | Describe its position–time graph.
* A curve that opens downward, like a hill
= It’s a parabola that opens downward: it rises, levels off at the top and falls.
a 1 | Describe its velocity–time graph.
* A straight line from positive to negative
= It’s a straight line with a negative slope that goes from positive, through zero, to negative.
a 1 | Describe its acceleration–time graph.
* A flat line below zero
= It’s a flat line at a negative value.
a 1 | Explain how the three graphs agree with each other when the ball is at the top.
* The slope of position is zero, so velocity is zero, but its slope, the acceleration, isn’t
= At the top the position graph is flat, so the velocity is zero. But the velocity graph still slopes down, so the acceleration is negative.
`;
