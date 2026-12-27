export default String.raw`
# 13.1 | Apply the law of reflection
In geometric optics, light is drawn as **rays**: straight lines that show the direction light travels.
= θᵢ = θᵣ | angle of incidence = angle of reflection
Both angles are measured from the **normal**, a line at a right angle to the surface.
@fig 400 180 A smooth surface and a rough one
l 20 130 180 130 K 4
d 100 130 100 30 K
a 40 50 98 128 R
a 102 128 160 50 R
t 82 66 θᵢ
t 120 66 θᵣ
t 100 22 normal
p K 4 M220 130L242 120L262 134L284 120L306 134L330 118L352 132L384 124
a 226 40 250 122 R
a 256 122 300 60 R
a 266 40 292 122 R
a 296 122 268 66 R
a 316 40 342 122 R
a 346 122 390 90 R
t 100 158 specular: clear image
t 304 158 diffuse: no image
@table Type | Surface | Result
Specular | Smooth, like a mirror | Rays stay parallel, and you see an image
Diffuse | Rough, like paper | Rays scatter, and you see the object from every side

Each ray obeys the law of reflection, even on a rough surface. The normals just point in different directions.
? A ray hits a mirror at 25° from the **surface**. What’s the angle of reflection?
From the normal: 90° − 25°
65°
? Two mirrors meet at a right angle. A ray hits one and then the other. Which way does it leave?
It turns by 180° in total.
Parallel to the way it came in, but in the opposite direction
! Always measure from the **normal**, not from the mirror. Exam questions often give the wrong angle on purpose.
: Normal | A line at a right angle to a surface.
: Specular reflection | Reflection from a smooth surface that makes an image.
: Diffuse reflection | Reflection from a rough surface that scatters light.

# 13.2 | Find images formed by mirrors
@table Mirror | Shape | Focal length f | Images
Plane | Flat | (infinite) | Virtual, upright, same size
Concave (converging) | Curves in | Positive | Real or virtual, depending on distance
Convex (diverging) | Curves out | Negative | Always virtual, upright, smaller
= 1/sᵢ + 1/sₒ = 1/f | f = R/2 for a round mirror
= M = hᵢ ÷ hₒ = −sᵢ ÷ sₒ | magnification
@fig 400 200 A concave mirror with the object beyond the focal point
l 20 110 340 110 K 1
p K 4 M320 30Q356 110 320 190
o 238 110 4 R
t 252 100 F
a 90 110 90 62 G
t 62 80 object
l 90 62 333 62 R 2
l 333 62 151 184 R 2
l 90 62 337 143 B 2
l 337 143 151 143 B 2
a 213 110 213 142 V
tl 20 150 image: real,
tl 20 166 upside down
@table Sign | Positive | Negative
sᵢ | Real image, in front of the mirror | Virtual, behind it
M | Upright | Upside down
f | Concave | Convex

**Real** images: light really meets there, so you can show them on a screen. **Virtual** images: light only seems to come from there.
@table Object in front of a concave mirror | Image
Beyond C (2f) | Real, upside down, smaller
Between C and F | Real, upside down, larger
At F | None
Closer than F | Virtual, upright, larger (a makeup mirror)
? An object is 30 cm from a concave mirror with f = 10 cm. Find the image and magnification.
1/sᵢ = 1/10 − 1/30 = 2/30, so sᵢ = 15 cm
M = −15 ÷ 30 = −0.50
Real, upside down, half as tall
? The object moves to 5.0 cm away.
1/sᵢ = 1/10 − 1/5 = −1/10, so sᵢ = −10 cm
M = +2.0: virtual, upright, twice as tall

**Drawing rays:** a ray parallel to the axis reflects through F. A ray through F reflects parallel. Where they cross is the image.
! Real images are always upside down, and virtual ones upright, for a single mirror or lens.
: Focal length | The distance from a mirror or lens to its focal point.
: Real image | An image where light rays actually meet.
: Virtual image | An image where rays only seem to meet.
: Magnification | Image height divided by object height.

# 13.3 | Use Snell’s law to follow light into a new material
Light changes speed when it enters a new material, so it bends: **refraction**.
= n = c ÷ v | index of refraction. c = 3.0 × 10⁸ m/s
= n₁ sin θ₁ = n₂ sin θ₂ | Snell’s law, angles from the normal
@fig 400 210 Into a slower material: toward the normal
r 10 105 180 95 b
d 100 20 100 192 K
a 30 35 98 103 R
a 101 107 148 190 R
t 40 82 air
t 34 180 glass
t 76 48 θ₁
t 116 176 θ₂
r 210 105 180 95 b
d 300 20 300 192 K
a 240 190 298 108 R
a 302 104 384 104 R
t 352 60 at θc: along
t 352 76 the surface
t 240 40 air
t 352 180 glass
@table Light goes into… | Speed | Bends
A larger n | Slows down | **Toward** the normal
A smaller n | Speeds up | **Away** from the normal

**Frequency stays the same.** Speed and wavelength both change: λ = λ₀ ÷ n.
**Total internal reflection:** when light goes from larger n to smaller n at more than the **critical angle**, none gets out.
= sin θ_{c} = n₂ ÷ n₁ | only when n₁ > n₂
? Light goes from air into water (n = 1.33) at 40°. Find the angle in water.
sin θ₂ = sin 40° ÷ 1.33 = 0.483
29°
? Find the critical angle for glass (n = 1.50) in air.
sin θ_{c} = 1.00 ÷ 1.50
42°

**Uses:** optical fibers carry data by total internal reflection. **Dispersion** happens because n is a little larger for violet than for red, so a prism spreads the colors.
! Total internal reflection can’t happen when light enters a **slower** material, such as from air into water.
: Refraction | The bending of light when its speed changes.
: Index of refraction | How many times slower light is in a material than in a vacuum.
: Critical angle | The angle at which refracted light travels along the surface.
: Total internal reflection | When all light reflects back inside a material.

# 13.4 | Find images formed by lenses
Lenses use the same equations as mirrors.
= 1/sᵢ + 1/sₒ = 1/f
= M = −sᵢ ÷ sₒ
@table Lens | Shape | f | Images
Convex (converging) | Thick in the middle | Positive | Real or virtual
Concave (diverging) | Thin in the middle | Negative | Always virtual, upright, smaller
@fig 400 200 A converging lens with the object beyond the focal point
l 10 100 390 100 K 1
e 190 100 12 76 b
o 130 100 4 R
o 250 100 4 R
t 130 122 F
t 250 90 F
a 70 100 70 50 G
t 40 70 object
l 70 50 190 50 R 2
l 190 50 330 167 R 2
l 70 50 330 158 B 2
a 310 100 310 149 V
t 346 126 image
@table Sign | Positive | Negative
sᵢ | Real, on the **other** side | Virtual, on the **same** side as the object
f | Converging | Diverging

**Three easy rays for a converging lens**
- Parallel to the axis → passes through the far F.
- Through the center → goes straight.
- Through the near F → comes out parallel.
? An object is 12 cm from a converging lens with f = 8.0 cm. Find the image.
1/sᵢ = 1/8 − 1/12 = 1/24, so sᵢ = 24 cm
M = −24 ÷ 12 = −2.0
Real, upside down, twice as tall
? The same object is 12 cm from a diverging lens with f = −6.0 cm.
1/sᵢ = −1/6 − 1/12 = −3/12, so sᵢ = −4.0 cm
M = +0.33: virtual, upright, a third as tall

**With two lenses**, the image from the first is the object for the second.
**A magnifying glass** is a converging lens with the object closer than F.
**In a lab:** graph 1/sᵢ against 1/sₒ. The intercepts are 1/f.
! If you cover half of a lens, you still get the **whole** image. It’s only dimmer.
: Converging lens | A lens that brings parallel rays together.
: Diverging lens | A lens that spreads parallel rays apart.
: Focal point | Where parallel rays meet, or seem to come from.
`;
