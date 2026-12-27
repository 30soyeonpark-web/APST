export default String.raw`
# 3.1 | Explain how enzymes speed up reactions and why each one works on only certain substrates
Enzymes are **biological catalysts**, almost always proteins. They speed up reactions by lowering the **activation energy**, the energy needed to get a reaction started. The enzyme isn’t used up, so it works again and again.
@graph Reaction progress | Free energy
~Without enzyme: 0,5 1.5,5.2 3.2,9 4,10 4.8,9 6.5,2.3 8,2
~With enzyme: 0,5 1.5,5.1 3.2,6.6 4,7 4.8,6.4 6.5,2.2 8,2

Both curves start and end at the same heights. An enzyme doesn’t change the energy of the reactants or products, so **ΔG is the same**.
## The active site
@fig 400 150 The substrate fits the active site, the reaction happens, and the enzyme is free again
f g M10 60H100V120H10Z
f w M38 58H72L55 88Z
f o M40 14H72L56 44Z
a 110 90 136 90 K
f g M145 60H235V120H145Z
f o M173 58H207L190 88Z
a 245 90 271 90 K
f g M280 60H370V120H280Z
f w M308 58H342L325 88Z
f o M312 12H326V38Z
f o M344 12H330V38Z
t 55 138 enzyme
t 190 134 enzyme-substrate\complex
t 325 138 products leave

The **active site** is a pocket whose shape and charge match the substrate. Only a compatible substrate can bind. The enzyme can shift slightly to grip it better, which is called **induced fit**.
! Enzymes don’t add energy, and they can’t make an impossible reaction happen. They make a possible reaction happen faster.
* Use the words **shape** and **charge** for both the active site and the substrate, and say “lowers activation energy.”
: Enzyme | A biological catalyst, usually a protein, that speeds up a reaction by lowering its activation energy.
: Active site | The region of an enzyme where the substrate binds.
: Substrate | The molecule an enzyme acts on.
: Activation energy | The energy needed to start a reaction.

# 3.2 | Predict how temperature, pH, concentration and inhibitors change an enzyme’s activity
An enzyme works only while it holds its shape, and only when it meets its substrate. Everything on this page changes one of those two things.
@graph Temperature (°C) | Rate of reaction
~Human enzyme: 0,0.5 10,1.3 20,3 30,7 37,10 42,7 48,2 55,0
| 37 optimum

Warming speeds molecules up, so there are more collisions. Past the **optimum**, weak bonds break and the enzyme **denatures**, so the rate crashes. Cold only slows enzymes. It doesn’t usually denature them.
**pH** works the same way: moving away from the optimum changes the charges on R groups, which disrupts hydrogen and ionic bonds. Pepsin in the stomach works best near pH 2, and most cell enzymes near pH 7. In some cases denaturation can be reversed.
## Concentration
@graph Substrate concentration | Rate of reaction
~Enzyme only: 0,0 1,4 2,6.3 4,8.4 7,9.5 10,9.8
~Competitive inhibitor: 0,0 1,1.8 2,3.4 4,5.8 7,8 10,9
~Noncompetitive inhibitor: 0,0 1,2 2,3.1 4,4.2 7,4.8 10,4.9

The rate levels off when every active site is full (**saturation**). After that, only more enzyme makes it faster.
@table Inhibitor | Where it binds | Can more substrate overcome it?
Competitive | The active site, in place of the substrate | Yes
Noncompetitive | Another place (an allosteric site), changing the active site’s shape | No
= pH = −log[H⁺] | One pH step is a tenfold change in H⁺
? A solution goes from pH 7 to pH 5. How does its H⁺ concentration change?
Each step down is 10 times more H⁺.
Two steps: 10 × 10
It becomes 100 times higher.
! Enzymes aren’t alive, so never write that heat “kills” them. Write “denatures.”
: Optimum | The temperature or pH at which an enzyme works fastest.
: Competitive inhibitor | A molecule that binds the active site and blocks the substrate.
: Noncompetitive inhibitor | A molecule that binds away from the active site and changes the enzyme’s shape.
: Saturation | The point where every active site is busy, so adding substrate doesn’t raise the rate.

# 3.3 | Explain why living things need a constant energy supply and how cells couple reactions
Life is highly ordered, and order needs a constant input of energy. If energy stops coming in, order is lost and the cell dies. This fits the **second law of thermodynamics**: a cell stays ordered only because it releases heat and simpler molecules to its surroundings, which raises the total disorder.
@table | Exergonic reaction | Endergonic reaction
ΔG | Negative | Positive
Energy | Released | Needed
Happens by itself? | Yes, energetically favorable | No, must be coupled
Example | Breaking down glucose, ATP → ADP + Pᵢ | Building proteins, active transport
## Energy coupling
Cells pay for endergonic reactions with exergonic ones. The usual currency is **ATP**.
@fig 380 200 ATP carries energy between reactions that release it and reactions that need it
r 130 10 120 40 y ATP
r 130 150 120 40 s ADP + Pᵢ
p G 3 M128 170C40 160 40 40 122 30
p G 3 M112 22L122 30L112 38
p O 3 M252 30C340 40 340 160 258 170
p O 3 M268 162L258 170L268 178
t 108 95 energy in:\respiration
t 272 95 energy out:\cell work
## Pathways
Energy is released in many small steps, not one big one, so the cell can catch some of it. The **product of one step is the reactant of the next**. Glycolysis and oxidative phosphorylation happen in nearly all living things, which is evidence of common ancestry.
! Breaking a bond always takes energy. ATP hydrolysis releases energy overall because the products are more stable, not because energy sits “inside the bond.”
: Exergonic | Releasing free energy. ΔG is negative.
: Endergonic | Needing an input of free energy. ΔG is positive.
: Energy coupling | Using the energy released by one reaction to drive another.
: ATP | Adenosine triphosphate, the molecule cells use to carry energy to where work is done.

# 3.4 | Follow energy and atoms through the two stages of photosynthesis
Photosynthesis captures light energy and stores it in sugar. It first evolved in prokaryotes: cyanobacteria put the oxygen in Earth’s atmosphere.
= 6 CO₂ + 6 H₂O + light → C₆H₁₂O₆ + 6 O₂ | The oxygen gas comes from the water, not from the CO₂
@fig 400 210 The two stages trade ATP and NADPH for ADP and NADP⁺
e 200 100 190 85 g
r 40 62 115 76 w Light reactions\(thylakoids)
r 245 62 115 76 w Calvin cycle\(stroma)
a 162 84 236 84 O
t 199 68 ATP, NADPH
a 236 118 162 118 V
t 199 134 ADP, NADP⁺
a 70 20 85 58 O
tl 10 10 light, H₂O
a 110 142 95 192 B
tl 104 196 O₂ out
a 330 14 312 58 K
tr 390 10 CO₂
a 300 142 318 184 K
tr 388 196 sugar out
## Stage 1: light reactions
@flow
Photosystem II absorbs light | electrons in chlorophyll jump to a higher energy level
Water is split | replacing the lost electrons and releasing O₂ and H⁺
Electron transport chain | electrons pass along carriers, and the energy pumps H⁺ into the thylakoid
Photosystem I absorbs light | boosts the electrons again
NADP⁺ takes the electrons | and becomes NADPH
ATP synthase | H⁺ flows back out through it, and ADP becomes ATP (photophosphorylation)
## Stage 2: the Calvin cycle
In the **stroma**, the enzyme rubisco attaches CO₂ to a 5-carbon molecule (RuBP). **ATP and NADPH** from stage 1 supply energy and electrons to turn it into a sugar (G3P). Most G3P is recycled to rebuild RuBP.
## What limits the rate?
@graph Light intensity | Rate of photosynthesis
~Normal CO₂: 0,0 1,3 2,5 3.5,6.4 6,7 9,7.1
~Extra CO₂: 0,0 1,3.2 2,5.8 3.5,8.2 6,9.7 9,10

When more light no longer helps, something else, such as CO₂ or temperature, is limiting.
! The Calvin cycle doesn’t use light directly, but it stops soon after dark because it runs out of ATP and NADPH.
* Know inputs, outputs and locations. You don’t need to memorize every enzyme or intermediate of the Calvin cycle.
: Photosystem | A cluster of chlorophyll and proteins in the thylakoid membrane that captures light.
: Calvin cycle | The reactions in the stroma that use ATP and NADPH to build sugar from CO₂.
: Stroma | The fluid inside a chloroplast, around the thylakoids.
: Photophosphorylation | Making ATP with energy from light.

# 3.5 | Follow energy and electrons from glucose to ATP, with and without oxygen
Cellular respiration releases the energy in food step by step and stores some of it in ATP. All living things do some form of it.
= C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ATP + heat
@table Stage | Where | In | Out
Glycolysis | Cytosol | Glucose, 2 ATP | 2 pyruvate, 4 ATP (net 2), 2 NADH
Pyruvate oxidation | Mitochondrial matrix | 2 pyruvate | 2 acetyl-CoA, 2 CO₂, 2 NADH
Krebs cycle | Matrix | 2 acetyl-CoA | 4 CO₂, 2 ATP, 6 NADH, 2 FADH₂
Electron transport and chemiosmosis | Inner membrane | NADH, FADH₂, O₂ | H₂O and most of the ATP
## The electron transport chain
@fig 400 220 Electrons power H⁺ pumps, and H⁺ flowing back makes ATP
r 5 90 390 36 y
r 40 74 44 68 v
r 125 74 44 68 v
r 210 74 44 68 v
r 318 66 40 84 g
a 62 138 62 34 R
a 147 138 147 34 R
a 232 138 232 34 R
a 338 40 338 168 G
t 148 14 high H⁺ in the intermembrane space
d 48 116 246 116 K 2.5
t 52 162 NADH → NAD⁺
t 222 162 O₂ → H₂O
t 338 186 ADP → ATP
t 110 208 matrix (low H⁺)
t 334 206 ATP synthase
@flow
NADH and FADH₂ drop off electrons | at the inner mitochondrial membrane
Electrons pass down the chain | and the energy pumps H⁺ out of the matrix
Oxygen takes the electrons at the end | and forms water. O₂ is the final electron acceptor
H⁺ flows back through ATP synthase | and that flow makes ATP

Making ATP this way is **oxidative phosphorylation**. If H⁺ leaks back without passing ATP synthase, the energy comes out as heat, which some animals use to stay warm.
## Without oxygen
With no O₂, the chain backs up and NAD⁺ runs out. **Fermentation** solves that: it turns NADH back into **NAD⁺** so glycolysis can keep making 2 ATP per glucose.
- Lactic acid fermentation: pyruvate → lactate (muscle cells, some bacteria)
- Alcohol fermentation: pyruvate → ethanol + CO₂ (yeast)
! Fermentation itself makes no ATP. The 2 ATP come from glycolysis. Fermentation only recycles NAD⁺.
! Plants do cellular respiration too, day and night.
* If a question breaks one part, trace the chain: no O₂ → electrons stop moving → no H⁺ pumping → no gradient → ATP synthase stops.
: Glycolysis | The splitting of glucose into 2 pyruvate in the cytosol, with a net gain of 2 ATP and 2 NADH. No oxygen needed.
: Krebs cycle | The cycle in the matrix that finishes breaking down fuel into CO₂ and loads electrons onto NADH and FADH₂.
: Chemiosmosis | H⁺ flowing down its gradient through ATP synthase to make ATP.
: Final electron acceptor | The molecule that takes electrons at the end of the chain. In aerobic respiration it’s oxygen.
: Fermentation | Recycling NADH to NAD⁺ without oxygen so that glycolysis can continue.
`;
