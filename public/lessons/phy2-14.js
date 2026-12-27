export default String.raw`
# 14.1 | Describe wave pulses and waves
A **wave** carries **energy** from place to place, but not matter. The material only wiggles around its place.
@fig 400 190 Two ways to wiggle
p B 3 M20 60C40 10 60 10 80 60C100 110 120 110 140 60C160 10 180 10 200 60C220 110 240 110 260 60
b 280 34 280 86 R
t 336 64 particles
a 100 14 160 14 K
l 20 130 20 170 G 3
l 28 130 28 170 G 3
l 36 130 36 170 G 3
l 60 130 60 170 G 3
l 88 130 88 170 G 3
l 112 130 112 170 G 3
l 120 130 120 170 G 3
l 128 130 128 170 G 3
l 152 130 152 170 G 3
l 180 130 180 170 G 3
l 204 130 204 170 G 3
l 212 130 212 170 G 3
l 220 130 220 170 G 3
l 244 130 244 170 G 3
b 266 150 310 150 R
t 350 154 particles
@table Type | Particles move… | Examples
Transverse | At a right angle to the wave | String, light
Longitudinal | Along the wave’s direction | Sound

**A pulse** is a single disturbance. A **mechanical** wave needs a material (a **medium**). Light doesn’t.
**Speed depends on the medium**, not on how hard or how often you shake it.
= v = √(F_{T} ÷ (m/ℓ)) | wave on a string. F_{T} is tension, m/ℓ is mass per length
@bars Speed of sound (m/s)
Air (20 °C) | 7 | 343
Water | 30 | 1,480
Steel | 100 | 5,000
? A string has a tension of 80 N and a mass of 0.020 kg for each meter. Find the wave speed.
√(80 ÷ 0.020) = √4,000
63 m/s
? You make the tension 4 times as large. What happens to the speed?
√4 = 2, so it doubles
! Shaking a rope faster doesn’t make the wave go faster. It makes the wavelength shorter.
: Wave | A disturbance that carries energy without carrying matter.
: Transverse wave | A wave in which particles move across the wave’s direction.
: Longitudinal wave | A wave in which particles move along the wave’s direction.
: Medium | The material a wave travels through.

# 14.2 | Use wavelength, frequency and wave equations
@graph Position (m) | Height (cm)
~Wave: 0,0 0.5,1.41 1,2 1.5,1.41 2,0 2.5,-1.41 3,-2 3.5,-1.41 4,0 4.5,1.41 5,2 5.5,1.41 6,0 6.5,-1.41 7,-2 7.5,-1.41 8,0
| 1 crest
| 5 crest
- **Wavelength (λ):** the length of one full wave, such as crest to crest. Here, 4 m.
- **Amplitude (A):** from the middle to a crest. Here, 2 cm. More amplitude means more energy.
- **Frequency (f):** waves per second, set by the **source**.
- **Period (T):** the time for one wave, T = 1/f.
= v = fλ
? The wave above has a frequency of 5.0 Hz. Find its speed.
5.0 × 4.0
20 m/s

**Reading graphs:** height against **position** shows the wavelength. Height against **time** shows the period.
= y(x) = A cos(2πx ÷ λ) | a picture at one moment
= y(t) = A cos(2πft) | one point over time
? A sound of 440 Hz goes from air (343 m/s) into water (1,480 m/s). What changes?
Frequency stays 440 Hz.
Wavelength rises from 0.78 m to 3.4 m
@table For sound | Depends on
Pitch | Frequency
Loudness | Amplitude
! When a wave enters a new material, **frequency stays the same**. Speed and wavelength change together.
: Wavelength | The distance between two matching points on a wave.
: Amplitude | The largest displacement from the middle.
: Crest | The highest point of a wave.

# 14.3 | Predict reflection at a boundary and explain polarization
When a wave meets a new medium, part of it **reflects** and part is **transmitted**.
@fig 400 200 A pulse reflecting from a slower and a faster string
l 10 50 200 50 B 2
l 200 50 390 50 B 7
p B 2 M70 50C80 94 110 94 120 50
a 90 104 56 104 R
p B 6 M270 50C280 26 300 26 310 50
a 300 18 336 18 R
t 200 86 heavier
t 306 96 passes: upright
t 86 128 flips over
l 10 160 200 160 B 7
l 200 160 390 160 B 2
p B 6 M70 160C80 130 110 130 120 160
p B 2 M280 160C294 110 320 110 334 160
t 200 188 lighter
@table Boundary | Reflected pulse | Transmitted pulse
Into a **slower** medium (or a fixed end) | **Upside down** | Upright
Into a **faster** medium (or a free end) | Upright | Upright

**Polarization:** only **transverse** waves can be polarized, meaning they wiggle in just one direction. A polarizing filter lets through only the part of light along its axis.
@fig 400 150 Two crossed filters block light
a 20 70 80 70 K
t 50 56 all ways
r 90 20 14 100 y
t 97 140 up-down
a 114 70 190 70 K
b 150 44 150 96 R
r 200 20 14 100 o
t 207 140 side to side
t 300 74 no light
? Can sound be polarized?
Sound is longitudinal.
No. Only transverse waves can be

**Sunglasses:** light that reflects off water is partly polarized side to side. Polarized sunglasses block that direction to cut glare.
? Light goes from air into glass. Is the reflected part flipped?
Glass is slower.
Yes. This matters for thin films
! The transmitted pulse is **never** flipped.
: Polarization | When a transverse wave oscillates in only one direction.
: Transmission | When a wave passes into a new medium.

# 14.4 | Describe electromagnetic waves
**Electromagnetic waves** are changing electric and magnetic fields that carry each other through space. They’re transverse and need no medium.
= c = 3.0 × 10⁸ m/s | speed of **all** of them in a vacuum
= c = fλ
@flow From long wavelength to short
Radio | meters and longer: radio, phones
Microwave | centimeters: ovens, radar
Infrared | heat
Visible light | 700 nm (red) to 400 nm (violet)
Ultraviolet | sunburn
X-rays | about the size of atoms
Gamma rays | from nuclei, shortest of all
@fig 400 182 Electric and magnetic fields are at right angles
a 20 90 380 90 K
p B 3 M20 90C40 30 80 30 100 90C120 150 160 150 180 90C200 30 240 30 260 90C280 150 320 150 340 90
p R 3 M20 90C50 70 90 70 100 90C130 110 150 110 180 90C210 70 250 70 260 90C290 110 310 110 340 90
t 60 30 E
t 60 114 B
t 340 70 direction
t 200 166 E, B and the wave are all at right angles

Down the list, **frequency and energy go up** as wavelength goes down.
? Find the wavelength of a 100 MHz radio wave.
3.0 × 10⁸ ÷ 1.0 × 10⁸
3.0 m
? Which is faster in empty space, X-rays or radio waves?
Neither. All electromagnetic waves travel at c
! Red light has a **longer** wavelength and **less** energy per photon than blue.
: Electromagnetic wave | A wave of electric and magnetic fields that needs no medium.
: Electromagnetic spectrum | All electromagnetic waves in order of wavelength.

# 14.5 | Explain the Doppler effect
When a source and an observer move relative to each other, the observed frequency changes. This is the **Doppler effect**.
@fig 400 220 A moving source squeezes the waves in front of it
o 170 100 88 w
o 190 100 64 w
o 210 100 40 w
o 226 100 18 w
o 236 100 8 o
a 246 100 300 100 R
t 342 74 higher\frequency
t 40 90 lower\frequency
t 200 204 The source moves to the right
@table Movement | Observed frequency | Observed wavelength
Toward each other | Higher | Shorter
Away from each other | Lower | Longer
No relative motion | Unchanged | Unchanged

**Why:** each new wave starts a little closer to an observer in front, so crests arrive closer together.
**Uses**
- Police radar and weather radar measure speed.
- Doctors measure blood flow.
- **Red shift:** light from far galaxies has longer wavelengths, so they’re moving away from us.
? An ambulance passes you at a steady speed. What do you hear?
A higher pitch as it comes closer, dropping to a lower pitch as it leaves
? The ambulance goes even faster. What happens to the change in pitch?
It becomes larger
! At a **steady** speed, the pitch isn’t slowly rising as it comes toward you. It’s high, and drops as it passes. It gets **louder** as it comes closer, which is a different thing.
: Doppler effect | The change in observed frequency because of relative motion.
: Red shift | Longer wavelengths of light from an object moving away.

# 14.6 | Add waves and find standing waves
When waves meet, their displacements **add**. This is **superposition**. Afterward, each goes on unchanged.
@graph Position | In step: constructive
~Each wave: 0,0 1,1 2,0 3,-1 4,0 5,1 6,0 7,-1 8,0
~Sum: 0,0 1,2 2,0 3,-2 4,0 5,2 6,0 7,-2 8,0
@table | Constructive | Destructive
Crest meets | Crest | Trough
Result | Larger | Smaller, or zero

**Standing waves** form when equal waves go in opposite directions, such as on a string fixed at both ends. **Nodes** don’t move. **Antinodes** move the most.
@fig 400 230 Standing waves on a string and in a tube closed at one end
p B 2 M20 40Q95 0 170 40Q95 80 20 40Z
p B 2 M20 110Q57 74 95 110Q57 146 20 110Z
p B 2 M95 110Q132 74 170 110Q132 146 95 110Z
o 20 40 4 K
o 170 40 4 K
o 20 110 4 K
o 95 110 4 K
o 170 110 4 K
t 95 80 λ = 2L
t 95 156 λ = L
t 95 180 fixed at both ends
l 230 16 230 64 K 4
l 230 16 380 16 K 2
l 230 64 380 64 K 2
p G 2 M230 40Q300 22 380 18M230 40Q300 58 380 62
l 230 96 230 144 K 4
l 230 96 380 96 K 2
l 230 144 380 144 K 2
p G 2 M230 120Q256 82 282 120Q330 158 380 100M230 120Q256 158 282 120Q330 82 380 140
t 305 82 λ = 4L
t 305 162 λ = 4L/3
t 305 186 closed at the left
t 200 216 L is the length of the string or tube
@table Setup | Wavelengths | Allowed n
String fixed at both ends, or tube open at both ends | λ = 2L ÷ n | 1, 2, 3, …
Tube closed at one end | λ = 4L ÷ n | 1, 3, 5, … (odd only)
? A 0.60 m string has a wave speed of 240 m/s. Find the lowest frequency.
λ = 2 × 0.60 = 1.2 m
f = 240 ÷ 1.2
200 Hz. The next ones are 400 and 600 Hz

**Beats:** two sounds with close frequencies make a sound that gets louder and softer.
= f_{beat} = |f₁ − f₂|
? A 440 Hz tuning fork and a guitar string make 3 beats per second. What could the string’s frequency be?
437 Hz or 443 Hz
! A closed end of a tube is a **node** for moving air. An open end is an antinode.
: Superposition | Adding the displacements of overlapping waves.
: Interference | The result of waves overlapping.
: Standing wave | A pattern with fixed nodes, made by waves moving in opposite directions.
: Node | A point on a standing wave that doesn’t move.
: Beats | Regular changes in loudness from two close frequencies.

# 14.7 | Explain diffraction through a single slit
**Diffraction** is the spreading of a wave as it passes an edge or an opening. It’s most noticeable when the opening is about as wide as the wavelength, or smaller.
@fig 400 200 A narrow opening spreads waves more
l 30 30 30 150 B 2
l 50 30 50 150 B 2
l 70 30 70 150 B 2
l 90 20 90 80 K 5
l 90 98 90 160 K 5
p B 2 M90 70A20 20 0 0 1 90 108M90 50A40 40 0 0 1 90 128M90 32A58 58 0 0 1 90 146
l 230 30 230 150 B 2
l 250 30 250 150 B 2
l 270 30 270 150 B 2
l 290 20 290 44 K 5
l 290 134 290 160 K 5
p B 2 M310 48V130M330 46Q334 46 334 52V126Q334 132 330 134M350 40Q358 44 358 54V124Q358 134 350 140
t 90 182 narrow: spreads
t 300 182 wide: mostly straight

**Light through one slit** makes a wide, bright center with narrow, dimmer bands on both sides.
= a sin θ = mλ | **dark** bands, m = 1, 2, 3, … a is the slit’s width
= aΔy ÷ L ≈ mλ | for small angles. Δy from the center, L to the screen
@graph Place on the screen | Brightness
~Single slit: -3.5,0.01 -3,0 -2.5,0.03 -2,0 -1.5,0.05 -1,0 -0.7,0.14 -0.4,0.57 0,1 0.4,0.57 0.7,0.14 1,0 1.5,0.05 2,0 2.5,0.03 3,0 3.5,0.01
@table To widen the pattern | 
Slit | Make it **narrower**
Wavelength | Make it longer (red instead of blue)
Screen | Move it farther away
? 600 nm light goes through a 0.10 mm slit. The screen is 2.0 m away. How far is the first dark band from the center?
Δy = λL ÷ a = 600 × 10⁻⁹ × 2.0 ÷ 1.0 × 10⁻⁴
0.012 m. The bright center is twice this wide, 2.4 cm

**Why you hear around corners but don’t see around them:** sound’s wavelength is about a meter, close to the size of a door. Light’s is far smaller.
! For a single slit, a sin θ = mλ gives the **dark** places. For a double slit, a similar equation gives the **bright** ones.
: Diffraction | The spreading of waves around edges and through openings.

# 14.8 | Predict double-slit and grating patterns
Light through **two slits** overlaps and makes equally spaced bright and dark bands. It’s strong evidence that light is a wave (**Young’s experiment**).
@fig 400 200 Path difference decides bright or dark
l 100 10 100 68 K 5
l 100 80 100 118 K 5
l 100 130 100 190 K 5
a 20 100 80 100 R
l 100 74 330 40 R 2
l 100 124 330 40 R 2
l 340 10 340 190 K 3
r 344 88 12 20 y
r 344 30 12 20 y
r 344 146 12 20 y
r 344 60 12 18 K
r 344 118 12 18 K
b 82 74 82 124 K
t 68 128 d
t 214 38 r₁
t 236 96 r₂
b 104 180 334 180 K
t 220 172 L
= ΔD = d sin θ | path difference
= d sin θ = mλ | **bright** bands, m = 0, 1, 2, …
= dΔy ÷ L ≈ mλ | for small angles
@table Path difference | Result
0, λ, 2λ, … | Bright: crests meet crests
½λ, 1½λ, … | Dark: crests meet troughs
? Slits 0.20 mm apart are lit by 500 nm light. The screen is 2.0 m away. Find the distance between bright bands.
Δy = λL ÷ d = 500 × 10⁻⁹ × 2.0 ÷ 2.0 × 10⁻⁴
5.0 mm

**A diffraction grating** has many slits. It uses the same equation, d sin θ = mλ, but its bright lines are much **sharper**, and farther apart because d is small.
? A grating has 500 lines per mm. What is d?
1 mm ÷ 500
0.0020 mm = 2.0 × 10⁻⁶ m

**White light** gives a white center and a rainbow on each side, because each color has its own angle. **Red bends the most** (longest λ).
**Each slit also diffracts**, so the double-slit bands get dimmer away from the center.
! Slits **closer together** make bands **farther apart**.
: Path difference | How much farther one wave travels than another.
: Diffraction grating | A plate with many closely spaced slits.
: Young’s double-slit experiment | Evidence that light acts like a wave.

# 14.9 | Explain colors in thin films
Soap bubbles and oil on water show colors because light reflects from **both** surfaces of a thin film, and the two reflections interfere.
@fig 400 200 Two reflections from a film of thickness t
r 40 76 320 56 y
l 40 132 360 132 K 2
a 120 16 150 74 R
a 154 74 184 16 R
a 152 78 172 130 B
a 176 130 206 78 B
a 208 74 238 16 B
b 330 78 330 130 K
t 344 108 t
t 78 50 air
t 78 108 film
t 78 158 below
tl 250 40 1 and 2 meet
t 180 180 ray 2 travels 2t farther

**Two things decide the result**
- **Extra distance:** ray 2 travels about **2t** farther (light straight down).
- **Flips:** a reflection from a material with a **larger n** flips the wave, like an extra half wavelength.
Inside the film, the wavelength is **λ ÷ n**.
@table Number of flips | Bright when | Dark when
One (soap bubble in air) | 2t = (m + ½)λ/n | 2t = mλ/n
None or two (coating on glass) | 2t = mλ/n | 2t = (m + ½)λ/n
@flow Thin-film problems
Compare n at the top surface | larger below? flip
Compare n at the bottom surface | larger below? flip
Count the flips | one, or none/two
Pick the equation | use λ/n in the film
? A coating with n = 1.38 on glass (n = 1.5) should stop reflections of 550 nm light. How thin can it be?
Both reflections flip, so dark needs 2t = ½(λ/n)
t = 550 ÷ (4 × 1.38)
100 nm
? A soap film (n = 1.33) in air gets very thin at the top just before it pops. What color is the top?
2t is almost 0, and there’s one flip, so the reflections cancel for every color.
Dark, or black
! Use the wavelength **in the film**, λ/n, not the wavelength in air.
: Thin-film interference | Interference of light reflected from both surfaces of a thin layer.
: Phase change | A flip of half a wavelength on reflection from a larger n.
`;
