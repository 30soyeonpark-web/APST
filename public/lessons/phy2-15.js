export default String.raw`
# 15.1 | Explain quantum ideas and wave-particle duality
At the size of atoms, energy comes in small packets called **quanta**. A quantum of light is a **photon**.
= E = hf = hc ÷ λ | h = 6.63 × 10⁻³⁴ J·s = 4.14 × 10⁻¹⁵ eV·s
= hc = 1,240 eV·nm | a shortcut
= λ = h ÷ p | the **de Broglie** wavelength of a particle
@table | Acts like a wave | Acts like a particle
Light | Interference, diffraction | Photoelectric effect, Compton scattering
Electrons | Diffraction through a crystal | Collisions, tracks in a detector
@fig 400 180 Electrons through two slits: dots build up into bands
r 10 20 110 120 w
r 145 20 110 120 w
r 280 20 110 120 w
o 30 50 2 K
o 64 90 2 K
o 66 40 2 K
o 98 110 2 K
o 32 120 2 K
o 163 40 2 K
o 166 70 2 K
o 162 110 2 K
o 199 35 2 K
o 202 60 2 K
o 198 90 2 K
o 201 124 2 K
o 236 48 2 K
o 234 84 2 K
o 238 118 2 K
o 181 100 2 K
f b M290 24h12v112h-12z
f b M314 24h12v112h-12z
f b M337 24h12v112h-12z
f b M361 24h12v112h-12z
t 65 162 few
t 200 162 more
t 335 162 thousands
? Find the energy of a photon of 500 nm light.
1,240 ÷ 500
2.5 eV
? Find the de Broglie wavelength of an electron with a speed of 2.0 × 10⁶ m/s.
p = 9.11 × 10⁻³¹ × 2.0 × 10⁶ = 1.8 × 10⁻²⁴ kg·m/s
6.63 × 10⁻³⁴ ÷ 1.8 × 10⁻²⁴
3.6 × 10⁻¹⁰ m, about the size of an atom

**Why don’t we see a baseball act like a wave?** Its momentum is so large that its wavelength is far too small to notice.
**Allowed states:** a bound particle can only have certain energies, because its wave must fit, like a standing wave.
! **Brighter** light has more photons, not photons with more energy. Only **frequency** changes a photon’s energy.
: Photon | A packet of light energy, hf.
: Quantum | The smallest packet of something.
: De Broglie wavelength | The wavelength of a particle, h/p.
: Wave-particle duality | Matter and light act like both waves and particles.

# 15.2 | Describe the Bohr model
In the **Bohr model**, electrons circle the nucleus in only certain orbits, each with its own energy.
@fig 400 200 Orbits that fit a whole number of waves
o 100 100 88 w
o 100 100 50 w
o 100 100 22 w
o 100 100 9 p
o 122 100 5 b
t 136 88 n=1
t 100 45 n=2
t 100 28 n=3
tl 210 56 nucleus: + charge
tl 210 84 only some orbits allowed
tl 210 112 larger n: farther out,
tl 210 130 more energy

**Why only some?** The electron acts like a wave, and a **whole number of wavelengths** must fit around the orbit: 2πr = nλ.
= E_{n} = −13.6 eV ÷ n² | hydrogen
@table n | Energy (eV) | Name
1 | −13.6 | Ground state
2 | −3.4 | First excited state
3 | −1.5 | Second excited state
∞ | 0 | Electron is free: ionized

**The electric force** pulls the electron toward the nucleus, giving the centripetal force.
? How much energy ionizes hydrogen in the ground state?
0 − (−13.6)
13.6 eV
? How much energy takes hydrogen from n = 1 to n = 2?
−3.4 − (−13.6)
10.2 eV

**Its limits:** Bohr’s model works well for atoms with **one electron**. The modern model uses **probability**: where an electron is likely to be, not exact orbits.
! The energies are **negative** because the electron is bound. Closer to zero is **higher** energy.
: Bohr model | A model of the atom with electrons in certain allowed orbits.
: Ground state | The lowest energy an atom can have.
: Ionization | Removing an electron from an atom.

# 15.3 | Use energy levels to explain spectra
An atom changes level by taking in or giving out **one photon** whose energy exactly matches the difference.
= ΔE = hf = hc ÷ λ
@fig 400 222 Absorption goes up, and emission goes down
l 40 170 360 170 K 3
l 40 90 360 90 K 3
l 40 54 360 54 K 3
t 200 190 n = 1, −13.6 eV
t 206 108 n = 2, −3.4 eV
t 206 46 n = 3, −1.5 eV
a 80 168 80 92 G
a 110 168 110 56 G
a 300 56 300 88 R
a 326 92 326 168 R
a 346 56 346 168 R
t 64 206 absorb
t 330 206 emit
@table Spectrum | Looks like | Made by
Continuous | A full rainbow | A hot solid, or a dense gas
Emission | Bright lines on black | A thin, hot gas
Absorption | Dark lines in a rainbow | White light through a cool gas

**Each element has its own lines**, like a fingerprint. That’s how we know what stars are made of.
? Hydrogen drops from n = 3 to n = 2. Find the photon’s wavelength.
−1.51 − (−3.40) = −1.89 eV, so the photon has 1.89 eV
1,240 ÷ 1.89
656 nm, red
? How many different photons are possible when many atoms drop from n = 3 to the ground state?
3→2, 2→1 and 3→1
3
? A 5.0 eV photon hits hydrogen in its ground state. What happens?
No level is 5.0 eV above −13.6 eV.
It isn’t absorbed. It passes through
! A **bigger jump** means more energy, higher frequency and a **shorter** wavelength.
: Emission spectrum | Bright lines from atoms that drop to lower levels.
: Absorption spectrum | Dark lines where atoms took in photons.

# 15.4 | Describe blackbody radiation
Everything warmer than 0 K gives off electromagnetic waves. A **blackbody** is an ideal object that absorbs all light that hits it, and gives off a spectrum that depends only on its **temperature**.
@graph Wavelength (nm) | Intensity
~6,000 K: 100,0 250,50 350,88 480,100 650,82 850,55 1100,33 1500,15 2000,6 2800,2
~4,500 K: 100,0 300,5 450,18 640,24 850,20 1100,14 1500,8 2000,4 2800,1
= λ_{max} = b ÷ T | Wien’s law, b = 2.90 × 10⁻³ m·K
= P = Aσ T⁴ | power given off, σ = 5.67 × 10⁻⁸ W/(m²·K⁴)
@table Hotter object | What happens
Peak wavelength | Shorter (toward blue)
Total power | Much larger (T⁴)
At every wavelength | Brighter
? The sun’s peak is near 500 nm. Estimate its surface temperature.
2.90 × 10⁻³ ÷ 5.0 × 10⁻⁷
5,800 K
? An object’s kelvin temperature doubles. How does its power change?
2⁴
16 times as large

**Why it mattered:** classical physics predicted endless energy at short wavelengths. Planck solved this by saying energy is given off only in packets, **E = hf**. That started quantum physics.
**Star colors:** red stars are cooler, and blue stars are hotter.
! In everyday life red means hot and blue means cold. For stars, it’s the opposite.
: Blackbody | An ideal object that absorbs all radiation and emits by temperature alone.
: Wien’s law | Peak wavelength is inversely proportional to temperature.
: Stefan–Boltzmann law | Power emitted is proportional to T⁴.

# 15.5 | Apply the photoelectric effect
Light can knock electrons out of a metal. This is the **photoelectric effect**. Einstein explained it: **one photon gives its energy to one electron**.
= K_{max} = hf − φ | φ is the **work function**, the energy to free an electron
@fig 390 170 One photon in, one electron out
r 40 110 310 40 S metal
a 90 20 160 104 V
o 190 86 9 b −
a 198 78 262 26 R
t 72 40 photon
t 72 56 E = hf
t 300 34 electron
t 300 50 K = hf − φ
@graph Frequency (10¹⁴ Hz) | K max (eV)
Metal: 5.5,0 6,0.21 8,1.04 10,1.86 12,2.69
. 5.5 0 threshold

On this graph, the **slope is h** for every metal. The line starts at the **threshold frequency**, f₀ = φ/h.
@table Change | Number of electrons | K_{max}
Brighter light, same color (above f₀) | More | **Same**
Higher frequency | | Larger
Below f₀, however bright | **None** | None

**Why waves can’t explain it:** a wave model says that bright light of any color should free electrons after a while. It doesn’t, and above f₀ electrons come out at once.
? Light of 400 nm hits a metal with φ = 2.3 eV. Find K_{max}.
E = 1,240 ÷ 400 = 3.1 eV
3.1 − 2.3
0.8 eV
? What’s the longest wavelength that frees electrons from it?
1,240 ÷ 2.3
540 nm

**Stopping potential:** the voltage that just stops the fastest electrons. For K_{max} = 0.8 eV, it’s 0.8 V.
! Very bright red light can’t do what dim ultraviolet can, if red is below the threshold.
: Photoelectric effect | Light freeing electrons from a metal.
: Work function | The least energy needed to free an electron from a metal.
: Threshold frequency | The lowest frequency that frees electrons.

# 15.6 | Explain Compton scattering
When an X-ray photon hits an electron that’s almost free, it bounces off with **less energy**, so its wavelength is **longer**. This is **Compton scattering**.
@fig 400 190 A photon collides with an electron
a 20 100 150 100 V
t 80 88 photon, λ
o 164 100 10 b −
a 172 92 266 34 V
a 174 108 262 162 R
d 176 100 330 100 K
t 226 88 θ
t 320 34 longer λ
t 316 162 electron moves

It works like a collision of two balls. **Momentum and energy are both conserved**, so photons must have momentum:
= p = h ÷ λ
= Δλ = (h ÷ m_{e}c)(1 − cos θ) | θ is the angle the photon turns
= h ÷ m_{e}c = 2.43 × 10⁻¹² m
@table Angle | Change in wavelength
0° | 0
90° | 2.43 × 10⁻¹² m
180° (straight back) | 4.86 × 10⁻¹² m, the most
? A photon with λ = 1.00 × 10⁻¹¹ m is scattered by 90°. Find its new wavelength.
1.00 × 10⁻¹¹ + 0.243 × 10⁻¹¹
1.24 × 10⁻¹¹ m
? Where did the lost energy go?
To the electron, as kinetic energy

**Why X-rays?** The change is about 0.002 nm. That’s easy to see for X-rays (0.01 nm) but tiny for visible light (500 nm).
! The photon doesn’t slow down. It still moves at **c**. It loses energy by having a **lower frequency**.
: Compton scattering | A photon losing energy in a collision with an electron.
: Photon momentum | h/λ, even though a photon has no mass.

# 15.7 | Calculate energy from fission, fusion and decay
A nucleus is held together by the **strong force**, which beats the repulsion between protons but only at very short range.
= E = mc² | mass and energy are two forms of the same thing
**Mass defect:** a nucleus has less mass than its separate protons and neutrons. The missing mass is its **binding energy**.
@fig 400 190 Splitting and joining
o 40 60 6 K
t 40 88 neutron
a 54 60 82 60 R
o 116 60 26 o U
a 146 48 178 30 K
a 146 72 178 92 K
o 200 26 17 y
o 200 96 17 y
t 254 60 + neutrons
t 330 60 + energy
o 60 150 12 b
o 100 150 12 b
a 122 150 166 150 K
o 192 150 17 g
t 254 154 + neutron
t 330 154 + energy
@table | Fission | Fusion
What happens | A heavy nucleus splits | Light nuclei join
Where | Power plants | The sun and stars
Needs | A neutron, for uranium-235 | Very high temperature

**Both release energy** when the products have less total mass, because they’re more tightly bound. Nuclei near **iron** are the most tightly bound.
**Conserved in every nuclear reaction:** charge, the total number of nucleons (protons + neutrons), energy and momentum.
? In a reaction, 3.0 × 10⁻²⁹ kg of mass disappears. How much energy is released?
3.0 × 10⁻²⁹ × (3.0 × 10⁸)²
2.7 × 10⁻¹² J

**Half-life** is the time for half of the nuclei to decay. Decay is random for one nucleus but predictable for many.
= N = N₀e^{−λt} | λ is the decay constant
= λ = ln 2 ÷ T_{½}
@graph Time (half-lives) | Nuclei left (%)
~Left: 0,100 0.5,70.7 1,50 1.5,35.4 2,25 3,12.5 4,6.25 5,3.1
? A sample has 80 g of a material with a half-life of 6 days. How much is left after 18 days?
3 half-lives: 80 → 40 → 20 → 10
10 g
! In these equations, **λ** is the decay constant, not a wavelength.
: Fission | The splitting of a heavy nucleus.
: Fusion | The joining of light nuclei.
: Half-life | The time for half of a radioactive sample to decay.
: Mass defect | The mass that becomes binding energy in a nucleus.
: Strong force | The force that holds a nucleus together.

# 15.8 | Balance alpha, beta and gamma decay
An unstable nucleus gives off particles or energy to become more stable.
@table Type | Gives off | Mass number A | Atomic number Z
Alpha (α) | 2 protons + 2 neutrons | −4 | −2
Beta minus (β⁻) | An electron and an antineutrino | 0 | +1
Beta plus (β⁺) | A positron and a neutrino | 0 | −1
Gamma (γ) | A high-energy photon | 0 | 0
@fig 400 192 What stops each kind
a 20 40 118 40 R
a 20 90 228 90 B
a 20 140 344 140 V
r 122 16 10 150 y
r 232 16 14 150 s
r 348 16 26 150 S
t 14 30 α
t 14 80 β
t 14 130 γ
t 124 178 paper
t 240 178 aluminum
t 352 178 thick lead

**In β⁻ decay**, a neutron becomes a proton. **In β⁺ decay**, a proton becomes a neutron. The **weak force** does this.
**To balance a decay**, A must add up to the same on both sides, and so must charge.
? Uranium-238 (Z = 92) gives off an alpha particle. What’s left?
A: 238 − 4 = 234. Z: 92 − 2 = 90
Thorium-234
? Carbon-14 (Z = 6) goes through β⁻ decay. What’s left?
A stays 14. Z becomes 7
Nitrogen-14
? What decay turns sodium-22 (Z = 11) into neon-22 (Z = 10)?
A is the same, and Z drops by 1
Beta plus (β⁺)

**The neutrino** has almost no mass and no charge. It was suggested because beta decay seemed to lose energy and momentum. The neutrino carries them away.
**In a magnetic field:** α and β⁻ curve in opposite directions, and γ goes straight.
! The electron in beta decay comes from the **nucleus**, not from the electrons around the atom.
: Alpha decay | Giving off a helium nucleus.
: Beta decay | A neutron or proton changing into the other, giving off an electron or positron.
: Gamma decay | A nucleus giving off a high-energy photon.
: Positron | The antiparticle of the electron, with a positive charge.
: Neutrino | A particle with no charge and almost no mass.
`;
