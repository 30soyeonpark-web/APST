export default String.raw`
# 4.1 | Describe the ways cells send signals to each other
Cells talk mostly with chemicals. One cell releases a signal molecule called a **ligand**, and a cell with the matching **receptor** responds. How far the signal travels gives each type its name.
@table Type | How far | How it travels | Example
Direct contact | Touching cells | Through junctions or surface molecules | Plasmodesmata between plant cells, immune cells checking other cells
Paracrine (local) | Nearby cells | Diffuses a short way | Growth factors
Synaptic | Across a tiny gap | Neurotransmitter crosses a synapse | A nerve cell signaling a muscle
Endocrine (long distance) | Whole body | Hormones in the blood | Insulin
@fig 400 190 Local signals reach neighbors. Hormones travel in the blood to distant cells
o 45 80 26 g
o 130 50 20 b
o 130 110 20 b
o 80 72 4 R
o 92 88 4 R
o 86 58 4 R
t 90 165 local signal
r 215 70 170 30 p blood
o 240 32 20 g
o 355 140 22 b
a 240 54 240 76 R
a 340 92 350 116 R
o 262 85 4 R
o 340 85 4 R
t 300 180 hormone

A hormone reaches nearly every cell, but only cells with the right receptor answer. Those are its **target cells**.
**Quorum sensing** is a bacterial example. Each bacterium releases a signal. When there are enough bacteria, the signal builds up and they all switch on a group behavior, such as glowing or forming a biofilm.
! A hormone doesn’t “look for” its target. It drifts everywhere, and only cells with the receptor respond.
: Ligand | A signaling molecule that binds to a specific receptor.
: Target cell | A cell that has the receptor for a signal and can respond to it.
: Quorum sensing | Communication among bacteria that depends on how crowded they are.

# 4.2 | Explain the three stages of signal transduction and where receptors are found
A signal has to be turned into action. That happens in three stages.
@flow
Reception | A ligand binds its receptor, and the receptor changes shape
Transduction | The message is relayed and often amplified inside the cell
Response | The cell does something: turns on a gene, opens a channel, starts an enzyme, divides or dies
@fig 400 230 A signal at the surface becomes a response inside the cell
r 5 60 390 26 y
r 40 46 50 54 v
o 65 28 11 R
tl 84 24 ligand
t 65 120 receptor
a 100 108 146 130 K
o 166 142 18 g 1
a 188 146 214 152 K
o 234 158 18 g 2
a 256 160 286 166 K
r 292 146 96 44 o response
t 198 192 relay proteins
## Where is the receptor?
@table Ligand | Can it cross the membrane? | Receptor | Usual response
Hydrophilic or large (insulin, epinephrine) | No | On the cell surface | Fast relay inside the cell
Small and hydrophobic (steroid hormones) | Yes | Inside the cell | Binds DNA and turns genes on or off

**G protein-coupled receptors** are a common surface type. The ligand binds, the receptor activates a G protein, and the G protein activates an enzyme inside. **Ligand-gated ion channels** open when their signal binds, so ions rush through.
! The ligand of a surface receptor never enters the cell. Only the message does.
* Start your explanation with the shape: the ligand binds the receptor’s **ligand-binding domain** because their shapes and charges match, and that changes the shape of the part inside the cell.
: Signal transduction | Turning a signal received at a receptor into a response in the cell.
: Receptor | A protein that binds a specific ligand and starts a response.
: G protein-coupled receptor | A surface receptor that passes its message on by activating a G protein.

# 4.3 | Describe how signals are amplified, and predict what happens when a pathway is changed
Relays let one signal molecule cause a huge response. At each step, one active molecule can switch on many more. That’s **amplification**.
@bars How one epinephrine molecule is amplified (illustrative numbers)
Epinephrine at the receptor | 1 | 1
cAMP made | 22 | about 100
Kinases activated | 50 | about 1,000
Glucose released | 100 | millions
## Two common tools
**Second messengers** are small molecules, such as **cyclic AMP (cAMP)** and Ca²⁺, that spread a message quickly through the cytosol.
A **phosphorylation cascade** is a chain of enzymes called **kinases**. Each adds a phosphate from ATP to the next, which switches it on. **Phosphatases** remove the phosphates and switch the pathway off.
@cycle An on-off switch
Kinase adds a phosphate | the relay protein becomes active
The active protein passes the signal on | and more proteins switch on
Phosphatase removes the phosphate | the protein becomes inactive
## When pathways change
Mutations and chemicals can change any step, and everything after it changes too.
@table Change | Result
Receptor has the wrong shape | Ligand can’t bind, so no response
Receptor is stuck “on” | Response even without a signal
A chemical blocks a relay enzyme | Steps after it stop
A chemical blocks phosphatase | Response lasts too long
? Cholera toxin keeps a G protein active in intestine cells. The cells make lots of cAMP and pump out Cl⁻. Why does the patient lose water?
The G protein can’t switch off, so cAMP stays high.
Cl⁻ leaves the cells, and Na⁺ follows into the intestine.
Water follows by osmosis, which causes severe diarrhea.
* Work step by step from the broken part to the response. Name what goes up or down at each step.
: Amplification | Each step in a pathway activating many molecules, so a small signal has a large effect.
: Second messenger | A small molecule or ion, such as cAMP or Ca²⁺, that relays a signal inside the cell.
: Kinase | An enzyme that adds a phosphate group to another molecule, often switching it on.
: Phosphatase | An enzyme that removes a phosphate group.

# 4.4 | Explain how negative and positive feedback control conditions in the body
**Homeostasis** means keeping conditions inside the body near a **set point**. Feedback is how the body does it.
@table | Negative feedback | Positive feedback
Effect on the change | Reverses it | Makes it bigger
Goal | Keeps conditions stable | Finishes a process
Examples | Blood sugar, body temperature | Childbirth contractions, fruit ripening, blood clotting
@fig 400 230 Blood sugar is held steady by two hormones
r 130 95 140 40 y normal\blood sugar
r 125 10 150 34 o sugar too high
r 125 186 150 34 b sugar too low
r 285 60 105 46 p insulin from\pancreas
r 10 124 105 46 v glucagon from\pancreas
a 277 27 325 56 K
a 325 110 276 120 G
a 123 203 76 174 K
a 76 120 126 108 G
t 336 140 cells take\in glucose
t 56 84 liver releases\glucose

Here, high blood sugar causes a response that lowers it, and low blood sugar causes a response that raises it. Both are negative feedback.
In **positive feedback**, the response adds to the change. In childbirth, the baby’s head presses the cervix, which releases oxytocin, which causes stronger contractions, which press harder. It ends when the baby is born.
! Positive doesn’t mean good and negative doesn’t mean bad. Negative feedback is the one that keeps you alive all day.
? In type 1 diabetes the pancreas makes little or no insulin. What happens after a meal, and why?
Digested food raises blood glucose.
Without insulin, cells aren’t told to take in glucose.
Blood glucose stays high, because the negative feedback loop is broken.
: Homeostasis | Keeping internal conditions fairly constant.
: Negative feedback | A response that reverses a change and returns the system to its set point.
: Positive feedback | A response that increases a change, moving the system further from where it began.

# 4.5 | Describe what happens in each part of the cell cycle and why it matters
Eukaryotic cells divide to grow, to replace dead cells and to reproduce asexually. The result is **two genetically identical daughter cells**.
@fig 380 230 Most of the cell cycle is spent growing and copying DNA
f g M190 110L190 15A95 95 0 0 1 257 177Z
f b M190 110L257 177A95 95 0 0 1 107 157Z
f y M190 110L107 157A95 95 0 0 1 118 48Z
f o M190 110L118 48A95 95 0 0 1 190 15Z
t 232 86 G₁: grow
t 184 168 S: copy DNA
t 128 104 G₂: get\ready
t 164 42 M
t 326 24 interphase =\G₁ + S + G₂
t 50 40 mitosis and\cytokinesis

Cells that stop dividing leave the cycle and rest in **G₀**. Many nerve cells stay there for life.
## Mitosis
@table Phase | What happens
Prophase | Chromosomes condense, and the spindle forms. The nuclear envelope breaks down as this stage ends
Metaphase | Chromosomes line up in the middle of the cell
Anaphase | Sister chromatids separate and move to opposite ends
Telophase | Two nuclei form, and chromosomes uncoil
@fig 400 130 Chromosomes in mitosis
o 50 55 42 y
p B 5 M34 38L46 66M46 38L34 66
p R 5 M58 40L70 68M70 40L58 68
o 150 55 42 y
p B 5 M144 26L156 50M156 26L144 50
p R 5 M144 60L156 84M156 60L144 84
d 150 14 150 96 S
o 250 55 42 y
p B 5 M236 34L226 40L236 46M264 34L274 40L264 46
p R 5 M236 64L226 70L236 76M264 64L274 70L264 76
o 332 55 28 y
o 372 55 26 y
p B 4 M322 44V64M380 44V64
p R 4 M338 44V64M366 44V64
t 50 114 prophase
t 150 114 metaphase
t 250 114 anaphase
t 350 114 telophase

**Cytokinesis** then splits the cytoplasm. Animal cells pinch in with a **cleavage furrow**. Plant cells build a **cell plate** that becomes a new wall.
! DNA is copied in **S phase**, before mitosis starts. Copying doubles the DNA, but not the chromosome count, because sister chromatids stay joined at the centromere.
? A cell with 46 chromosomes goes through mitosis. How many chromosomes and how many chromatids are present in metaphase?
S phase copied each chromosome, so each has 2 sister chromatids.
46 chromosomes and 92 chromatids. Each daughter cell ends with 46 chromosomes.
: Interphase | The part of the cell cycle when the cell grows and copies its DNA: G₁, S and G₂.
: Sister chromatids | Two identical copies of a chromosome joined at the centromere.
: Mitosis | Division of the nucleus that gives two genetically identical nuclei.
: Cytokinesis | Division of the cytoplasm into two cells.

# 4.6 | Explain how checkpoints control cell division and what happens when they fail
A cell shouldn’t divide if it’s damaged or not ready. **Checkpoints** stop the cycle until conditions are right.
@table Checkpoint | What it checks
G₁ | Is the cell big enough? Is the DNA undamaged? Are there growth signals?
G₂ | Was all the DNA copied correctly?
M (spindle) | Is every chromosome attached to the spindle?
## Cyclins and CDKs
**Cyclin-dependent kinases (CDKs)** push the cycle forward, but only when joined to a **cyclin**. CDK levels stay steady. Cyclin levels rise and fall, so they set the timing.
@graph Time through the cell cycle | Amount
~Cyclin: 0,1 2,1.6 4,3.4 6,7 7,9 7.8,3 8.4,1 10,1.1
CDK: 0,5 10,5
| 7 mitosis starts
## When control fails
If damage can’t be repaired, a healthy cell triggers **apoptosis**, or programmed cell death. When control genes are mutated, cells can divide without limits, which is **cancer**.
@table Gene type | Normal job | Mutated
Proto-oncogene | Tells the cell to divide when it should | Becomes an oncogene, stuck “on” like a jammed gas pedal
Tumor suppressor gene (such as p53) | Stops division or starts apoptosis | Lost, like failed brakes
! Cancer usually needs several mutations, not one. And not every fast-dividing cell is cancer: healthy skin cells divide all the time.
* You don’t need the names of specific cyclin-CDK pairs or growth factors. Know how the partnership works.
: Checkpoint | A control point where the cell cycle stops until conditions are right.
: Cyclin | A protein whose level rises and falls through the cell cycle and that activates CDKs.
: Apoptosis | Programmed cell death that removes damaged or unneeded cells.
: Oncogene | A mutated gene that pushes a cell to divide too often.
`;
