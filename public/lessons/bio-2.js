export default String.raw`
# 2.1 | Describe the parts of a cell and explain how each part’s structure fits its job
All cells have a plasma membrane, cytosol, DNA and ribosomes. **Prokaryotes** (bacteria and archaea) stop about there. **Eukaryotes** (plants, animals, fungi, protists) also have a nucleus and other membrane-bound organelles.
@fig 400 250 A simplified animal cell
e 200 122 180 112 y
e 150 118 54 44 v nucleus
e 292 75 34 17 o
t 272 48 mitochondrion
p O 2 M270 75L277 65L284 84L291 65L298 84L305 65L312 80
p B 4 M212 86C228 100 228 138 212 154M224 80C242 98 242 142 224 160
t 256 172 rough ER
p P 4 M288 128C306 120 326 120 344 128M286 138C306 130 326 130 346 138M290 148C306 141 326 141 342 148
t 316 168 Golgi
o 92 176 13 p
t 128 196 lysosome
o 236 92 2.5 K
o 244 112 2.5 K
o 246 132 2.5 K
o 180 200 2.5 K
o 190 206 2.5 K
t 232 210 ribosomes
@table Part | Structure | Job
Ribosome | rRNA and protein, no membrane | Builds proteins from mRNA. Found in every cell on Earth
Rough ER | Folded membrane with ribosomes | Makes and ships proteins for membranes and export
Smooth ER | Folded membrane, no ribosomes | Makes lipids, breaks down toxins
Golgi complex | Stack of flat membrane sacs | Folds, tags and sorts proteins and lipids into vesicles
Mitochondrion | Double membrane, inner one highly folded | Makes ATP by aerobic respiration
Chloroplast | Double membrane, with stacks of thylakoids | Photosynthesis, in plants and algae
Lysosome | Sac of hydrolytic enzymes | Digests old organelles, food and invaders. Takes part in programmed cell death
Vacuole | Large sac | Stores water and wastes. In plants, a big central vacuole keeps the cell firm (turgor)
Nucleus | Double membrane with pores | Holds the DNA and makes RNA
## How a protein leaves the cell
@flow
Ribosome on the rough ER | builds the protein into the ER
Vesicle | carries it to the Golgi
Golgi | modifies and sorts it
Vesicle | fuses with the plasma membrane and releases the protein outside
* The folded inner membrane of a mitochondrion gives more surface area, so more room for the proteins that make ATP. Structure, then job.
! Ribosomes aren’t membrane-bound organelles, so prokaryotes have them too. Plant cells have mitochondria as well as chloroplasts.
: Prokaryote | A cell without a nucleus or membrane-bound organelles, such as a bacterium.
: Eukaryote | A cell with a nucleus and membrane-bound organelles.
: Endomembrane system | The connected system that makes and ships proteins and lipids: nuclear envelope, ER, Golgi, lysosomes, vesicles and plasma membrane.

# 2.2 | Use surface area-to-volume ratio to explain why cells are small and how they stay efficient
A cell trades materials through its surface but uses them through its whole volume. As a cell grows, **volume grows faster than surface area**, so a big cell has too little surface to feed itself, get rid of waste or lose heat fast enough.
@fig 400 180 As a cube gets bigger, its surface area-to-volume ratio falls
r 35 100 25 25 g 1
r 125 80 45 45 g 2
r 260 35 90 90 g 4
t 48 145 6 : 1
t 148 145 3 : 1
t 305 145 1.5 : 1
t 200 168 surface area : volume
= Cube: SA = 6s², V = s³ | s is the length of one side
= Sphere: SA = 4πr², V = (4/3)πr³ | r is the radius. These are on the exam’s formula sheet
? A cube-shaped cell has sides of 2 μm. Another has sides of 5 μm. Which exchanges materials more efficiently?
2 μm: SA = 6 × 4 = 24, V = 8, ratio = 3
5 μm: SA = 6 × 25 = 150, V = 125, ratio = 1.2
The 2 μm cell, because it has more surface for each unit of volume.
## How organisms get more surface
- **Folds:** the lining of the small intestine has villi and microvilli.
- **Thin extensions:** root hair cells absorb water and minerals.
- **Many small sacs:** alveoli in the lungs.
- **Staying small:** a cell divides instead of growing forever.

The same idea works for whole animals. Small animals have a high ratio, so they lose heat fast and need a higher metabolic rate for each gram of body.
! Bigger cells do have more surface area. What falls is the ratio. Always write “surface area-to-volume **ratio**.”
: Surface area-to-volume ratio | Surface area divided by volume. A higher ratio means faster exchange for the cell’s size.
: Microvilli | Tiny finger-like folds of a cell’s membrane that increase its surface area.

# 2.3 | Describe the parts of the plasma membrane and what each one does
The plasma membrane is a **phospholipid bilayer** with proteins, cholesterol and carbohydrates in it. The heads face the water on both sides, and the tails hide inside. Scientists call it the **fluid mosaic model**: fluid because the parts drift sideways, mosaic because it’s made of many different pieces.
@fig 400 220 The fluid mosaic model of the plasma membrane
t 200 14 outside the cell
o 30 70 11 b
o 56 70 11 b
o 82 70 11 b
o 190 70 11 b
o 216 70 11 b
o 242 70 11 b
o 300 70 11 b
o 326 70 11 b
o 352 70 11 b
o 30 150 11 b
o 56 150 11 b
o 82 150 11 b
o 190 150 11 b
o 216 150 11 b
o 242 150 11 b
o 300 150 11 b
o 326 150 11 b
o 352 150 11 b
p O 2.5 M27 81V108M33 81V108M53 81V108M59 81V108M79 81V108M85 81V108M187 81V108M193 81V108M213 81V108M219 81V108M239 81V108M245 81V108M297 81V108M303 81V108M323 81V108M329 81V108M349 81V108M355 81V108
p O 2.5 M27 112V139M33 112V139M53 112V139M59 112V139M79 112V139M85 112V139M187 112V139M193 112V139M213 112V139M219 112V139M239 112V139M245 112V139M297 112V139M303 112V139M323 112V139M329 112V139M349 112V139M355 112V139
r 100 58 76 104 g channel\protein
r 256 58 32 104 v
p G 3 M272 58V40M272 40L258 28M272 40L286 28
t 334 34 carbohydrate
r 200 84 10 24 y
r 226 112 10 24 y
t 216 184 cholesterol
t 200 208 inside the cell
@table Part | What it does
Phospholipids | Form the barrier between inside and outside
Transport proteins | Let chosen ions and molecules through
Receptor proteins | Bind signals from outside the cell
Enzymes | Speed up reactions at the membrane
Cholesterol | Keeps animal membranes from getting too fluid when warm or too stiff when cold
Glycoproteins and glycolipids | Carbohydrate tags that let cells recognize each other

Membrane proteins fit because of their amino acids: **hydrophobic R groups** touch the tails, and **hydrophilic R groups** face the water.
! Phospholipids are held together mostly by hydrophobic interactions, not by covalent bonds to each other. That’s why they can drift.
: Fluid mosaic model | The description of the membrane as a moving bilayer of phospholipids with many different proteins, steroids and carbohydrates in it.
: Integral protein | A membrane protein that reaches into or through the bilayer.
: Glycoprotein | A protein with a carbohydrate attached, often used for cell recognition.

# 2.4 | Predict which substances can cross a membrane on their own and which need help
The membrane is **selectively permeable**: some things cross easily and others don’t. The hydrophobic middle is what does the sorting.
@table Substance | Example | Can it cross by itself?
Small and nonpolar | O₂, CO₂, N₂ | Yes, easily
Small and polar, uncharged | H₂O, NH₃ | A little, slowly
Large and polar | Glucose, amino acids | No, needs a transport protein
Charged ions, any size | Na⁺, K⁺, H⁺, Cl⁻ | No, needs a transport protein
@fig 390 190 Only small nonpolar molecules slip straight through the hydrophobic middle
r 10 80 370 40 o hydrophobic tails
a 60 40 60 160 G O₂, CO₂
a 160 30 160 74 S
a 285 30 285 74 R
l 270 66 300 66 R 3
t 160 16 H₂O (slow)
t 285 16 ions, glucose
t 285 146 blocked
## Cell walls
Plants, fungi and bacteria (prokaryotes) also have a **cell wall** outside the membrane. It gives support, and it stops the cell from bursting when water moves in. Plant walls are cellulose, fungal walls are chitin, and most bacterial walls contain peptidoglycan. Animal cells have no wall.
* Explain permeability with both the substance and the membrane: “Na⁺ is charged, so it can’t pass through the hydrophobic interior of the bilayer.”
! Size isn’t the only test. H⁺ is the smallest ion there is, and it still can’t cross, because it’s charged.
: Selectively permeable | Letting some substances cross more easily than others.
: Cell wall | A stiff layer outside the membrane of plants, fungi and prokaryotes that supports the cell.

# 2.5 | Compare passive and active transport, and describe how large things enter and leave a cell
A **concentration gradient** is a difference in concentration between two places. Which way a substance moves along it decides whether the cell must spend energy.
@fig 400 190 Passive transport goes down the gradient. Active transport goes up it
r 15 20 170 130 w
r 215 20 170 130 w
l 15 85 185 85 O 6
l 215 85 385 85 O 6
o 40 40 7 b
o 70 55 7 b
o 100 38 7 b
o 130 60 7 b
o 158 42 7 b
o 60 120 7 b
a 100 66 100 128 G
o 250 40 7 p
o 240 108 7 p
o 270 125 7 p
o 345 112 7 p
o 365 132 7 p
o 330 135 7 p
a 300 120 300 50 R
t 345 62 + ATP
t 100 172 Passive: high to low
t 300 172 Active: low to high
@table | Passive transport | Active transport
Direction | High to low concentration | Low to high concentration
Cell energy needed | No | Yes, often from ATP
Examples | Simple diffusion, osmosis, facilitated diffusion | Na⁺/K⁺ pump, proton pumps
Importance | Brings in O₂ and nutrients, removes CO₂ and waste | Builds and keeps gradients the cell can use
## Moving big things
**Endocytosis:** the membrane folds in around material and pinches off a vesicle. **Exocytosis:** a vesicle fuses with the membrane and releases its contents outside. Both need energy.
! “Passive” doesn’t mean only in one direction forever. Molecules keep moving both ways. At equilibrium there’s no **net** movement.
: Concentration gradient | A difference in the concentration of a substance between two areas.
: Passive transport | Net movement from high to low concentration without the cell spending energy.
: Active transport | Movement from low to high concentration, which needs energy.
: Endocytosis | Taking in large material by wrapping it in membrane to form a vesicle.
: Exocytosis | Releasing material when a vesicle fuses with the plasma membrane.

# 2.6 | Explain how membrane proteins let charged and large polar molecules cross
**Facilitated diffusion** is passive transport through a protein. The substance still moves from high to low concentration, and no ATP is used. The protein just offers a path past the hydrophobic tails.
@fig 400 200 A channel is an open tunnel. A carrier changes shape around one molecule at a time
r 10 80 50 44 o
r 110 80 80 44 o
r 300 80 90 44 o
r 60 70 16 64 g
r 94 70 16 64 g
a 85 30 85 160 G
t 85 14 Na⁺
t 85 184 channel protein
f v M196 66H232V104H222V82H206V136H196Z
f v M294 66H258V104H268V82H284V136H294Z
f v M206 104H284V136H206Z
o 245 90 11 y
t 245 40 glucose
a 245 50 245 74 G
t 245 184 carrier protein
@table Protein | Moves | Notes
Ion channel | Na⁺, K⁺, Ca²⁺, Cl⁻ | Often gated: opens for a voltage change or a signal
Aquaporin | Water | Lets large amounts of water cross quickly
Carrier | Glucose, amino acids | Changes shape, so it can become saturated

When ions move, charge moves too. If one side gains more positive charge than the other, the membrane is **polarized**. Nerve cells use this to send signals.
@graph Concentration difference | Rate of movement
~Simple diffusion: 0,0 10,8
~Facilitated diffusion (carrier): 0,0 1,3.4 2,5.2 4,6.8 7,7.4 10,7.5

The carrier line levels off because every carrier is busy. That’s saturation.
! “Facilitated” means helped by a protein. It doesn’t mean powered by ATP.
: Facilitated diffusion | Passive movement of a substance through a transport protein, from high to low concentration.
: Aquaporin | A channel protein that lets water cross a membrane quickly.
: Membrane polarization | A difference in electric charge across a membrane, caused by the movement of ions.

# 2.7 | Predict which way water moves using tonicity and water potential
**Osmosis** is the diffusion of water through a selectively permeable membrane. Water moves toward the side with **more solute**, because that side has less free water.
@table Solution outside the cell | Water moves | Animal cell | Plant cell
Hypotonic (less solute) | Into the cell | Swells, may burst (lysis) | Firm (turgid), which is healthy
Isotonic (equal solute) | Both ways equally | Normal | Limp (flaccid)
Hypertonic (more solute) | Out of the cell | Shrivels | Membrane pulls off the wall (plasmolysis)
@fig 400 180 Red blood cells in three solutions
o 65 75 42 p
a 6 75 26 75 B
a 124 75 104 75 B
t 65 140 hypotonic\swells
o 200 75 30 p
b 236 75 262 75 B
t 200 140 isotonic\stays the same
f p M310 60Q322 74 306 84Q326 88 330 104Q340 92 354 100Q350 84 362 76Q346 72 346 56Q334 66 310 60Z
a 360 60 384 44 B
a 306 90 284 106 B
t 336 140 hypertonic\shrinks
## Water potential
**Water potential (Ψ)** measures how likely water is to move. Water always moves from **higher Ψ to lower Ψ**.
= Ψ = Ψ_{P} + Ψ_{S} | total = pressure potential + solute potential, in bars
= Ψ_{S} = −iCRT | i = particles each formula unit makes, C = molarity, R = 0.0831 L·bar/(mol·K), T = temperature in kelvin
Pure water in an open container has Ψ = 0. Adding solute makes Ψ_{S} negative. In an open container Ψ_{P} = 0.
? A 0.20 M sucrose solution sits in an open beaker at 22 °C. Find its water potential.
T = 22 + 273 = 295 K, and sucrose doesn’t split, so i = 1.
Ψ_{S} = −(1)(0.20)(0.0831)(295) = −4.9 bars
Open beaker, so Ψ_{P} = 0 and Ψ = −4.9 bars.

Living things control this. **Osmoregulation** keeps water and solute balanced, as when a contractile vacuole pumps out extra water in a freshwater protist.
! Hypotonic and hypertonic compare two solutions. A solution is never hypertonic by itself, so say “hypertonic **to the cell**.”
* NaCl splits into two ions, so i = 2. Forgetting i is the most common calculation slip.
: Osmosis | The diffusion of water across a selectively permeable membrane.
: Hypertonic | Having a higher solute concentration than the other solution.
: Hypotonic | Having a lower solute concentration than the other solution.
: Water potential | A measure of water’s tendency to move, Ψ = Ψp + Ψs. Water moves from higher to lower.
: Osmoregulation | Keeping the balance of water and solutes in an organism.

# 2.8 | Explain how pumps and gradients work together to move substances
Cells spend energy to build gradients, then use the gradients to do work, the way a dam stores water to run a turbine.
## The sodium-potassium pump
For each ATP, the **Na⁺/K⁺ pump** moves **3 Na⁺ out** and **2 K⁺ in**, both against their gradients. More positive charge leaves than enters, so the inside of the cell becomes negative.
@fig 380 210 The Na⁺/K⁺ pump moves 3 Na⁺ out and 2 K⁺ in for each ATP
r 10 85 130 40 o
r 240 85 130 40 o
r 140 65 100 80 v Na⁺/K⁺\pump
a 165 185 165 25 G
a 215 25 215 185 B
t 118 34 3 Na⁺ out
t 264 180 2 K⁺ in
t 60 14 outside
t 60 196 inside
tl 262 60 ATP → ADP + Pᵢ
## Cotransport
In **cotransport**, one substance flowing down its gradient pulls another one up its own gradient. In the intestine, Na⁺ flowing into a cell brings glucose with it. The glucose isn’t moved by ATP directly, but the Na⁺ gradient was built with ATP.
@table Type | Energy comes from | Example
Primary active transport | ATP directly | Na⁺/K⁺ pump, H⁺ pump
Secondary (cotransport) | A gradient made earlier | Na⁺ and glucose together
Facilitated diffusion | The substance’s own gradient | Glucose carrier in red blood cells
? A poison stops a cell from making ATP. What happens to glucose uptake by Na⁺-glucose cotransport?
Without ATP, the Na⁺/K⁺ pump stops.
Na⁺ leaks in and its gradient fades.
With no Na⁺ gradient, cotransport of glucose slows and stops.
! The pump’s numbers are easy to swap. Remember that a banana (K⁺) goes **in**, and salt (Na⁺) goes **out**.
: Sodium-potassium pump | A membrane protein that uses one ATP to move 3 Na⁺ out and 2 K⁺ in.
: Cotransport | Moving one substance against its gradient by coupling it to another moving down its gradient.

# 2.9 | Explain how internal membranes make eukaryotic cells more efficient
Eukaryotic cells are divided into rooms by membranes. This is **compartmentalization**, and it helps in three ways.
- **Separation:** reactions that would interfere stay apart. Lysosomes keep digestive enzymes away from the rest of the cell.
- **Surface area:** folded membranes hold more enzymes and reaction sites.
- **Right conditions:** each compartment can have its own pH and concentrations.
@fig 400 180 A lysosome keeps its own acidic conditions inside
r 10 10 380 160 y
o 130 90 58 p
t 130 78 lysosome
t 130 98 pH about 5
tl 210 60 cytosol, pH about 7.2
a 235 105 192 95 V
tl 242 105 H⁺ pumped in
t 290 145 enzymes work only inside
? A lysosome bursts and spills its enzymes into the cytosol. Why might the cell survive one burst lysosome?
Lysosomal enzymes work best near pH 5.
The cytosol is near pH 7.2.
At that pH the enzymes work poorly, so little damage is done.

Prokaryotes usually have no internal membrane-bound organelles, but they still have special regions, such as the **nucleoid**, where their DNA is.
* Good answers name the compartment, the condition it keeps, and the reaction that depends on it. Example: the space between mitochondrial membranes holds a high H⁺ concentration that drives ATP synthesis.
: Compartmentalization | Dividing a cell into membrane-bound spaces so that different reactions can happen at once.
: Nucleoid | The region of a prokaryotic cell where its DNA is found. It has no membrane.

# 2.10 | Use evidence to explain how mitochondria and chloroplasts began as free-living prokaryotes
The **endosymbiotic theory** says mitochondria and chloroplasts came from prokaryotes that were taken in by a larger cell and stayed.
@flow
An early cell engulfs an aerobic prokaryote | but doesn’t digest it
Both benefit | the guest gets food and shelter, and the host gets extra ATP
It becomes the mitochondrion | passed on when the cell divides
Some of these cells engulf a photosynthetic prokaryote | which becomes the chloroplast
## The evidence
@table Feature of mitochondria and chloroplasts | Why it points to a prokaryote
Their own circular DNA | Prokaryotes have circular DNA
Their own ribosomes, like bacterial ones | Different from the ribosomes in the cytosol
Double membrane | The outer one fits with being engulfed
Divide on their own by splitting | Like binary fission in bacteria

Mitochondria are in nearly all eukaryotes and chloroplasts only in some, so mitochondria most likely came first.
The other internal membranes, such as the ER and nuclear envelope, probably formed when the plasma membrane folded inward.
! The theory is about mitochondria and chloroplasts. It isn’t the explanation for the nucleus, the ER or the Golgi.
* If you’re asked for evidence, give a feature **and** link it to prokaryotes. “They have DNA” isn’t enough. “They have their own circular DNA, as bacteria do” is.
: Endosymbiotic theory | The idea that mitochondria and chloroplasts evolved from free-living prokaryotes engulfed by another cell.
`;
