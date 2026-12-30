export default String.raw`
# 1.1
? A = 5.0 m at 37° above the x-axis. Write it with î and ĵ.
A_{x} = 5.0 cos 37°, A_{y} = 5.0 sin 37°
~ 5.0 * cos(37) = 3.99
~ 5.0 * sin(37) = 3.01
4.0î + 3.0ĵ m
? Find the unit vector that points along 6î − 8ĵ.
Its size is √(36 + 64) = 10.
~ sqrt(6**2 + 8**2) = 10
Divide each part by the size.
0.60î − 0.80ĵ

# 1.2
? x = 4t − t² (SI units). Find the displacement and the distance from t = 0 to 3 s.
x(0) = 0 and x(3) = 3 m.
v = 4 − 2t = 0 at t = 2 s, where x = 4 m. It goes 4 m out and 1 m back.
~ 4 * 3 - 3**2 = 3
~ 4 + (4 - 3) = 5
3 m displacement, 5 m distance
? v = 3t² − 12 (m/s). When is the object speeding up, for t > 0?
a = 6t is positive for all t > 0.
v is negative until t = 2 s and positive after.
After t = 2 s, when v and a have the same sign

# 1.3
? An object has a = −2v and v = 8.0 m/s at t = 0. Find v at t = 0.50 s.
dv ÷ v = −2 dt, so ln(v ÷ 8.0) = −2t.
v = 8.0e^{−2t}
~ 8.0 * exp(-2 * 0.50) = 2.94
2.9 m/s
? How far does that object go before it stops?
x = ∫v dt from 0 to ∞ = 8.0 ÷ 2
~ 8.0 / 2 = 4.0
4.0 m

# 1.4
? A plane must fly due north. Its airspeed is 200 km/h, and the wind blows east at 50 km/h. At what angle should it point?
The plane’s westward part must cancel the wind: 200 sin θ = 50.
~ asin(50 / 200) = 14.5
14° west of north
? What’s that plane’s speed over the ground?
Only the northward part is left: 200 cos 14.5°
~ 200 * cos(14.48) = 193.6
190 km/h

# 1.5
? A particle has r = 2.0cos(3t)î + 2.0sin(3t)ĵ. Describe its path and find its speed.
|r| = 2.0 at all times, so it’s a circle.
v = rω = 2.0 × 3
~ 2.0 * 3 = 6.0
A circle of radius 2.0 m at 6.0 m/s
? For a launch at angle θ on level ground, use calculus to find the angle with the greatest range.
R = v₀² sin(2θ) ÷ g
dR/dθ = 2v₀² cos(2θ) ÷ g = 0, so 2θ = 90°.
45°
`;
