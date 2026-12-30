export default String.raw`
q 7.1 | Which individual has the highest evolutionary fitness?
+ A bird that lives 3 years and raises 9 fertile offspring
- A bird that lives 10 years and raises 2 fertile offspring
- The largest and strongest bird, which raises 1 offspring
- A bird that defends the biggest territory but doesn’t mate
= Fitness is measured by reproductive success, not by strength, size or length of life.

q 7.2 | Babies of very low or very high birth weight survive less often than babies of average weight. What pattern is this?
+ Stabilizing selection
- Directional selection
- Disruptive selection
- Artificial selection
= Selection against both extremes keeps the average form common.

q 7.4 | A storm carries 12 lizards to an empty island. Generations later, a rare allele from the mainland is very common there. What best explains this?
+ The founder effect
- Stabilizing selection
- Gene flow from the mainland
- Convergent evolution
= A small group started the population, and by chance it carried the rare allele at a higher frequency. That is a form of genetic drift.

q 7.5 | In a population in Hardy–Weinberg equilibrium, 16% show a recessive trait. What percentage is heterozygous?
+ 48%
- 24%
- 36%
- 84%
= q² = 0.16, so q = 0.4 and p = 0.6. 2pq = 2(0.6)(0.4) = 0.48.

q 7.6 | Which pair is an example of homologous structures?
+ A bat’s wing and a human arm
- A bird’s wing and an insect’s wing
- A shark’s fin and a dolphin’s flipper
- A cactus spine and a porcupine quill
= Bat wings and human arms have the same bones inherited from a common ancestor. The others do similar jobs but evolved separately.

q 7.8 | Doctors see more infections that a common antibiotic can’t treat. Which explanation is best?
+ Resistant bacteria already present survived treatment and reproduced
- Bacteria learned to resist the antibiotic and taught others
- The antibiotic caused the exact mutations the bacteria needed
- Patients became immune to the antibiotic
= Mutations arise at random. The antibiotic kills bacteria without resistance, so resistant ones make up more of the next generation.

q 7.9 | On a cladogram, species P and Q share a node that is more recent than the node either shares with species R. What can you conclude?
+ P and Q are more closely related to each other than to R
- P evolved from Q
- R is more advanced than P and Q
- P and Q live in the same habitat
= A more recent shared node means a more recent common ancestor. It says nothing about one species coming from another living one.

q 7.10 | Two frog populations live in the same pond, but one breeds in March and the other in June. What kind of barrier is this?
+ Prezygotic, because they never mate at the same time
- Postzygotic, because their hybrids are sterile
- Geographic, because they’re separated by distance
- None, because they live in the same pond
= Breeding at different times stops a zygote from forming, so it’s a prezygotic (temporal) barrier.

f 7.2, 7.5 | Color in beetles
A beetle’s color is controlled by one gene. Green (G) is dominant to brown (g). In 2015, 64% of 500 beetles were green. A fire then turned the forest floor dark. In 2025, 91% of 500 beetles were brown.

a 2 | Calculate the frequency of the g allele and of the G allele in 2015, assuming Hardy–Weinberg equilibrium.
* q = 0.6, from q² = 0.36
* p = 0.4
= In 2015, 36% were brown, so q² = 0.36 and q = 0.6. Then p = 1 − 0.6 = 0.4.
a 1 | Calculate the expected number of heterozygous beetles in 2015.
* 240 beetles
= 2pq = 2(0.4)(0.6) = 0.48, and 0.48 × 500 = 240 beetles.
a 1 | Describe the evidence that the population evolved.
* The brown phenotype rose from 36% to 91%, so the g allele frequency increased
= Brown beetles rose from 36% to 91%. That means q rose from 0.60 to about 0.95, and a change in allele frequency is evolution.
a 2 | Explain how natural selection could have caused this change.
* Brown beetles were harder for predators to see on the dark ground, so more survived
* They reproduced more and passed on the g allele
= After the fire, brown beetles matched the dark ground, so predators ate fewer of them. More brown beetles survived to reproduce and passed on the g allele, so it became more common each generation.

f 7.1, 7.2 | Beaks in a dry year
On a small island, a drought killed most plants with small, soft seeds. Large, hard seeds were left. Scientists measured finches’ beaks before and after.
@table Year | Average beak depth (mm) | Number of birds
Before the drought | 9.4 | 1,200
After the drought | 10.1 | 180

a 1 | Identify the type of selection.
* Directional
= Directional selection, because the average moved in one direction.
a 2 | Explain how natural selection caused the change.
* Beak depth varied and could be inherited
* Birds with deeper beaks could crack the hard seeds, so more of them survived and reproduced
= Beaks already varied, and offspring get beak size from their parents. Birds with deep beaks could eat the seeds that were left, so more of them lived and had young.
a 1 | A student says that individual birds grew deeper beaks because they needed them. Correct this statement.
* Individuals don’t evolve; the share of birds with deep beaks changed
= A bird’s beak didn’t change. Birds with shallow beaks died more often, so the average of the population changed.

f 7.4, 7.5 | Finding carriers in a population
In a population of 10,000 people, 4 have a recessive disease. Assume Hardy–Weinberg equilibrium.
a 1 | Calculate the frequency of the recessive allele.
~ sqrt(4/10000) = 0.02
* 0.02
= q² = 4/10,000 = 0.0004, so q = 0.02.
a 1 | Calculate the number of carriers.
~ 2*0.98*0.02*10000 = 392
* 392
= 2pq = 2(0.98)(0.02) = 0.0392. In 10,000 people that’s 392.
a 1 | State two conditions needed for Hardy–Weinberg equilibrium.
* Two of: large population, random mating, no mutation, no migration, no selection
= The population must be very large, and no one can move in or out. Mating must also be random, with no mutation or selection.
a 1 | Carriers are less likely to get a certain infection. Predict how the allele frequency compares between places with and without the infection, and explain.
* Higher where the infection is common, because carriers survive better
= It should be higher where the infection is common. Carriers survive and reproduce more, so the allele stays in the population.

f 7.4 | Few founders, few alleles
A storm carried 12 lizards from a large island to a small one with no lizards. Fifty years later, scientists compared the two populations.
@table Island | Lizards | Number of alleles at 10 genes
Large | 40,000 | 61
Small | 900 | 24

a 1 | Identify the process that explains the small island’s low diversity.
* The founder effect (genetic drift)
= The founder effect, a kind of genetic drift.
a 1 | Explain how this process lowered the number of alleles.
* Twelve lizards carried only some of the alleles
= Twelve lizards can carry only a small part of the alleles found among 40,000, and chance decided which.
a 1 | Describe how gene flow would change the small population.
* New alleles would arrive, so diversity would rise and the two would become more alike
= Lizards arriving from the large island would bring alleles that the small one lost, so diversity would rise.
a 1 | Explain why the small population is at greater risk if a new disease appears.
* Fewer different alleles means it’s less likely that some are resistant
= With less variation, there’s a smaller chance that some lizards have alleles that protect them, so the disease could kill most of them.

f 7.6, 7.7 | Evidence from bones and molecules
Scientists compared the number of amino acid differences in one protein between humans and four animals.
@table Animal | Differences from humans
Chimpanzee | 0
Rhesus monkey | 1
Dog | 13
Tuna | 31

a 1 | Identify the animal most distantly related to humans.
* Tuna
= Tuna, with the most differences.
a 1 | Explain why the number of differences can show how closely species are related.
* Changes build up over time after two species split
= After species split from a common ancestor, mutations add up in each line. More differences mean more time since the split.
a 1 | The forelimbs of a human, a whale and a bat have the same bones in the same order. Identify what such structures are called and what they show.
* Homologous structures, which show common ancestry
= They’re homologous structures. They show that these animals inherited the plan from a common ancestor.
a 1 | The wings of a bat and a fly do the same job but are built differently. Explain what this shows.
* Similar selection in separate lines (convergent evolution), not a shared winged ancestor
= They’re analogous. Wings evolved separately because flying was an advantage in both lines.

f 7.9 | Building a family tree from traits
The table shows whether each animal has a trait (1) or not (0).
@table Animal | Jaws | Lungs | Amniotic egg | Hair
Lamprey | 0 | 0 | 0 | 0
Trout | 1 | 0 | 0 | 0
Frog | 1 | 1 | 0 | 0
Lizard | 1 | 1 | 1 | 0
Mouse | 1 | 1 | 1 | 1

a 1 | Identify the outgroup.
* The lamprey
= The lamprey, which has none of the traits.
a 2 | Describe the order in which these animals branch off on a cladogram, and where each trait goes.
* Order: lamprey, trout, frog, lizard and mouse
* Each trait is placed just before the first animal that has it
= Lamprey branches first, then trout, frog, and last lizard and mouse. Jaws go after the lamprey, lungs after the trout, the amniotic egg after the frog, and hair on the mouse’s branch.
a 1 | Identify which animal shares the most recent common ancestor with the lizard.
* The mouse
= The mouse, because both have an amniotic egg and share the latest branch point.
a 1 | DNA evidence disagrees with a tree made from body traits. Explain why scientists usually trust the DNA more.
* There’s much more data, and body traits can look alike because of similar environments
= DNA gives thousands of positions to compare. Body traits can be alike because of convergent evolution and not a shared ancestor.

f 7.10 | How one species becomes two
A new river divided a population of ground squirrels. After thousands of years, squirrels from the two sides were brought together in a lab and wouldn’t mate, because their mating calls were different.
a 1 | Identify the type of speciation.
* Allopatric
= Allopatric speciation, because the groups were separated by a physical barrier.
a 1 | Identify the type of reproductive barrier in the lab.
* Behavioral, a prezygotic barrier
= Behavioral isolation. It stops mating, so it’s prezygotic.
a 2 | Explain how the river led to two species.
* It stopped gene flow
* Mutation, drift or different selection made the two gene pools different until they couldn’t interbreed
= Without gene flow, each side changed on its own. Different mutations, selection and drift added up until their calls no longer matched.
a 1 | Describe a postzygotic barrier that could exist between two species that do mate.
* Hybrids die or can’t reproduce
= The hybrid may be unable to have offspring, like a mule.

f 7.8, 7.2 | Bacteria that resist an antibiotic
A hospital recorded the use of an antibiotic and the percent of infections caused by resistant bacteria.
@table Year | Doses used per 1,000 patients | Resistant (%)
2005 | 120 | 4
2010 | 340 | 19
2015 | 520 | 41
2020 | 180 | 23

a 1 | Describe the relationship between doses and resistance.
* They rise and fall together
= Resistance rose from 4% to 41% as use rose and fell to 23% when use fell.
a 2 | Explain why resistance rose from 2005 to 2015.
* A few bacteria already had a mutation for resistance
* The antibiotic killed the others, so resistant ones reproduced and became common
= Some bacteria were resistant by chance. The drug killed the rest, so the resistant ones had less competition and passed on their genes.
a 1 | Explain why resistance fell after 2015.
* Without the drug, resistance has a cost, so nonresistant bacteria do as well or better
= When there’s less drug, resistance isn’t much of an advantage. It can cost energy, so nonresistant bacteria grow faster and become more common.
a 1 | Explain why bacteria evolve much faster than humans.
* Very short generations and very large populations
= Bacteria can divide every 20 minutes and there are billions of them, so new mutations appear and spread quickly.

f 7.12 | Life’s first building blocks
In the 1950s, scientists put water, methane, ammonia and hydrogen in a closed flask and passed electric sparks through it. After a week, they found amino acids.
a 1 | Describe what the sparks stood for.
* Lightning, a source of energy on early Earth
= They stood for lightning, which gave energy for reactions.
a 1 | Explain what the results support.
* Organic molecules can form from inorganic ones under early Earth conditions
= They support the idea that the building blocks of life could form from simple molecules without living things.
a 1 | Explain why the lack of O₂ in the flask matters.
* O₂ would react with and break down the organic molecules
= Early Earth’s air had almost no O₂. Oxygen would have broken down the new molecules.
a 1 | RNA can store information and speed up reactions. Explain why this supports the RNA world hypothesis.
* RNA could have done the jobs of both DNA and protein
= One kind of molecule could have copied itself and carried out reactions, so life could have started before DNA and proteins.

f 7.3, 7.11 | Dogs, corn and limits to breeding
Farmers planted seeds only from the corn plants with the most oil each year.
@graph Generation | Oil in kernels (%)
Oil: 0,5 10,8 20,10.5 40,14 60,17 80,18.5 100,19

a 1 | Identify the process.
* Artificial selection
= Artificial selection.
a 1 | Compare it with natural selection.
* Humans choose which reproduce instead of the environment
= In both, only some individuals reproduce and pass on their traits. Here, people choose which ones instead of the environment.
a 1 | Propose a reason that the oil content levels off near generation 100.
* Little variation is left for the trait
= After many generations, nearly all plants have the same high-oil alleles, so there’s little variation left to select.
a 1 | Explain a risk of planting only this corn over a large area.
* All plants are alike, so one disease or change could destroy them all
= The plants have very little genetic diversity, so one new pest or disease could kill most of the crop.
`;
