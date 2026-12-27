export default String.raw`
q 4.1 | A hormone released from the pituitary gland reaches every organ, but only cells in the thyroid respond. Why?
+ Only thyroid cells have receptors for that hormone
- The blood carries the hormone only to the thyroid
- Other cells break the hormone down before it arrives
- The hormone is too large to leave the blood anywhere else
= Hormones travel everywhere in the blood. A cell responds only if it has a receptor whose shape matches.

q 4.2 | Testosterone is a steroid. Where would you expect to find its receptor, and why?
+ Inside the cell, because steroids are hydrophobic and cross the membrane
- On the cell surface, because steroids are too large to enter
- On the cell surface, because steroids are charged
- Inside a lysosome, because steroids must be digested first
= Steroid hormones are small and hydrophobic, so they pass through the bilayer and bind receptors inside.

q 4.3 | A drug blocks phosphatases in a cell. What is the most likely effect on a pathway that uses a phosphorylation cascade?
+ The response lasts longer, because relay proteins stay phosphorylated
- The response never starts, because the receptor can’t bind the ligand
- The response stops sooner, because ATP is used up
- There is no effect, because phosphatases work only outside the cell
= Phosphatases remove phosphates and switch relay proteins off. Block them, and the proteins stay on.

q 4.4 | When body temperature rises, sweating increases and temperature falls back to normal. Which type of control is this?
+ Negative feedback, because the response reverses the change
- Positive feedback, because sweating increases
- Positive feedback, because temperature falls
- Neither, because sweating uses water
= The response (cooling) works against the original change (warming), which is what defines negative feedback.

q 4.5 | A cell in G₁ has 8 chromosomes. How many chromosomes will each daughter cell have after mitosis and cytokinesis?
+ 8
- 4
- 16
- 32
= Mitosis makes identical copies. The DNA doubles in S phase and is split evenly, so each daughter has 8.

q 4.5 | A drug stops spindle fibers from forming. In which stage will dividing cells get stuck?
+ Metaphase or just before it, because chromosomes can’t line up and separate
- S phase, because DNA can’t be copied
- G₁, because the cell can’t grow
- Cytokinesis, because the membrane can’t pinch
= The spindle moves chromosomes. Without it, the M checkpoint isn’t passed, so sister chromatids don’t separate.

q 4.6 | Which change would most likely lead to uncontrolled cell division?
+ A mutation that stops a tumor suppressor gene from working
- A mutation that lowers cyclin production
- A mutation that makes CDKs unable to bind cyclin
- A drug that triggers apoptosis
= Tumor suppressors act like brakes. Losing them removes a stop signal. Less cyclin or a broken CDK would slow division.

f 4.2, 4.3 | A pathway that releases sugar
In liver cells, epinephrine binds a G protein-coupled receptor. The G protein activates an enzyme that makes cAMP. cAMP activates kinase A, which leads to the breakdown of glycogen into glucose. Researchers tested liver cells in four conditions.
@table Condition | cAMP | Glucose released
No epinephrine | Low | Low
Epinephrine | High | High
Epinephrine + drug X | Low | Low
Epinephrine + drug Y | High | Low

a 1 | Identify the ligand in this pathway.
* Epinephrine
= Epinephrine is the ligand.
a 1 | Describe the role of cAMP.
* It is a second messenger that relays (and amplifies) the signal inside the cell by activating kinase A
= cAMP is a second messenger. It spreads through the cytosol and activates kinase A, which carries the signal on.
a 2 | Use the data to determine which part of the pathway each drug could block.
* Drug X acts at or before the step that makes cAMP, such as the receptor, G protein or enzyme
* Drug Y acts after cAMP is made, such as on kinase A
= With drug X, cAMP stays low, so the block is at or before cAMP production (receptor, G protein or enzyme). With drug Y, cAMP is high but glucose isn’t released, so the block comes after cAMP, for example at kinase A.
a 1 | Predict the effect of a mutation that keeps the G protein active all the time.
* cAMP and glucose release stay high even without epinephrine
= The cell would make cAMP and release glucose all the time, even with no epinephrine, because the pathway after the receptor would always be on.
`;
