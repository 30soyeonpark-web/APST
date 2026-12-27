export default String.raw`
q 1.1 | A = 6î − 8ĵ. What is its magnitude?
+ 10
- 14
- 2
- 100
= √(6² + 8²) = √100 = 10.

q 1.2 | An object’s position is x = 4t² − t³. What is its velocity at t = 2 s?
+ 4 m/s
- 8 m/s
- 16 m/s
- −4 m/s
= v = 8t − 3t² = 16 − 12 = 4 m/s.

q 1.2 | An object’s velocity is v = 5 + 2t². What is its acceleration at t = 3 s?
+ 12 m/s²
- 23 m/s²
- 6 m/s²
- 33 m/s²
= a = dv/dt = 4t = 12 m/s².

q 1.3 | An object starts at rest with a = 12t². What is its velocity at t = 2 s?
+ 32 m/s
- 48 m/s
- 96 m/s
- 24 m/s
= v = ∫12t² dt = 4t³ = 4(8) = 32 m/s.

q 1.3 | When may you use x = x₀ + v₀t + ½at²?
+ Only when acceleration is constant
- Only when velocity is constant
- Always
- Only for falling objects
= The equation comes from integrating a constant acceleration. If a changes, you have to integrate again.

q 1.5 | A particle’s position is r = t³î + 6tĵ. Which describes its acceleration?
+ It points along x and grows with time
- It points along y and is constant
- It’s zero
- It points along x and is constant
= Taking the derivative twice gives a = 6tî.

f 1.2, 1.3 | A cart that changes its mind (Mathematical Routines)
A cart moves along the x-axis with velocity v = 12t − 3t², in m/s with t in seconds. At t = 0 it’s at x = 0.

a 2 | Find the time when the velocity is largest, and that velocity.
* a = 12 − 6t = 0, so t = 2 s
* 12 m/s
= a = dv/dt = 12 − 6t. It’s zero at t = 2 s. Then v = 24 − 12 = 12 m/s.
a 2 | Derive an expression for the position as a function of time.
* Integrates v
* x = 6t² − t³
= x = ∫(12t − 3t²) dt = 6t² − t³, and the constant is 0.
a 2 | Find where the cart turns around.
* v = 0 at t = 4 s
* 32 m
= v = 3t(4 − t) = 0 at t = 4 s. x = 6(16) − 64 = 32 m.
a 2 | Find the total distance traveled from t = 0 to t = 6 s.
* x(6) = 0
* 64 m
= x(6) = 216 − 216 = 0. It goes 32 m out and 32 m back, so the distance is 64 m.
`;
