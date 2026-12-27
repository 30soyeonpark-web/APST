export default String.raw`
# 7.1 | Explain the conditions that make natural selection happen
**Natural selection** is the main way populations become better suited to their environment. Darwin’s idea can be put in four steps.
@flow
Variation | Individuals in a population differ, and some differences are inherited
Competition | More offspring are born than resources can support
Different success | Those with helpful traits survive and reproduce more
Change over time | Helpful alleles become more common in the population
@fig 400 150 On dark rock, birds see and eat light mice more often
r 10 100 380 36 S
o 40 86 13 w
o 80 86 13 w
o 120 86 13 w
o 155 86 13 S
a 180 86 230 86 K
o 260 86 13 w
o 300 86 13 S
o 335 86 13 S
o 370 86 13 S
t 95 50 generation 1
t 315 50 many generations later

**Evolutionary fitness** is measured by **reproductive success**: how many surviving, fertile offspring an individual has. A strong animal with no offspring has a fitness of zero.
! Individuals don’t evolve. **Populations** do, over generations. And organisms don’t change because they need to.
* Useful pattern: “Individuals with [trait] were more likely to survive and reproduce in [environment], so they passed on the alleles, and the trait became more common.”
: Natural selection | The process in which individuals with helpful inherited traits leave more offspring.
: Fitness | Reproductive success compared with others in the population.
: Adaptation | An inherited trait that improves survival and reproduction in a certain environment.

# 7.2 | Explain how environments select phenotypes, and recognize three patterns of selection
Selection acts on **phenotypes**, not directly on genes. An environment puts **selective pressure** on a population, and when the environment changes, the best phenotype can change too.
@graph Trait value (such as body size) | Number of individuals
~Before: 0,0.2 2,1.5 4,6 5,8 6,6 8,1.5 10,0.2
~Directional: 0,0.1 2,0.3 4,1.2 6,5 7.3,8 8.6,5 10,1
~Stabilizing: 0,0.1 2,0.2 3.6,2 5,11 6.4,2 8,0.2 10,0.1
~Disruptive: 0,1 1.8,7 3.4,4 5,1 6.6,4 8.2,7 10,1
@table Pattern | Who does best | Example
Directional | One extreme | Larger beaks in finches during a drought
Stabilizing | The middle | Human birth weight
Disruptive | Both extremes | Small and large beaks when only small and large seeds exist

**Heterozygote advantage** keeps two alleles around. People with one sickle cell allele resist malaria better and don’t have the full disease.
? In a drought, only large hard seeds are left on an island. What happens to finch beaks over generations?
Birds with deep, strong beaks can crack the seeds, so more of them survive.
They pass on alleles for deep beaks.
The average beak gets deeper: directional selection.
! The variation was there **before** the environment changed. Drought didn’t create big beaks. It favored birds that already had them.
: Selective pressure | Any part of the environment that affects survival and reproduction, such as predators or climate.
: Directional selection | Selection that favors one extreme of a trait.
: Stabilizing selection | Selection that favors the average form.
: Disruptive selection | Selection that favors both extremes over the average.

# 7.3 | Compare artificial selection with natural selection
In **artificial selection**, humans choose which individuals reproduce.
@table | Natural selection | Artificial selection
Who selects | The environment | People
Traits that increase | Those that help survival and reproduction | Those people want
Example | Camouflage | Dog breeds, sweeter corn, cows that give more milk
@fig 400 170 One wild plant, many crops, all from the same species
o 60 80 34 g wild\mustard
a 100 60 160 34 K leaves: kale
a 100 74 160 66 K buds: Brussels sprouts
a 100 88 160 98 K flowers: broccoli
a 100 100 160 130 K stem: kohlrabi
## The cost
Breeding from a few individuals lowers **genetic diversity**. Many purebred dogs share inherited diseases, and a field of identical crops can be wiped out by one disease.
**Convergent evolution** also shows selection at work: similar environments select for similar traits in unrelated species. Sharks and dolphins both have streamlined bodies, but their last common ancestor didn’t.
! Artificial selection still needs variation that already exists. Breeders choose. They don’t create the alleles.
: Artificial selection | Humans choosing which organisms reproduce, to increase traits they want.
: Convergent evolution | Unrelated species evolving similar traits because of similar environments.
: Genetic diversity | The variety of alleles in a population.

# 7.4 | Explain how chance and other processes change allele frequencies
Evolution is a **change in allele frequencies** in a population over time. Natural selection is one cause. Here are the others.
@table Process | What happens | Random?
Mutation | New alleles appear | Yes
Genetic drift | Chance changes frequencies, most strongly in small populations | Yes
Gene flow | Individuals or gametes move between populations | Not adaptive by itself
Natural selection | Helpful alleles increase | No
@fig 400 200 A bottleneck: a few survivors happen to carry a different mix of alleles
r 20 40 100 100 w
o 38 58 7 b
o 60 56 7 o
o 84 60 7 b
o 104 58 7 g
o 38 84 7 o
o 62 82 7 g
o 86 86 7 b
o 104 84 7 o
o 40 112 7 g
o 64 112 7 b
o 86 114 7 o
o 104 112 7 b
a 128 90 160 90 K
o 180 80 7 b
o 200 96 7 b
o 184 112 7 o
a 222 90 254 90 K
r 266 40 100 100 w
o 284 58 7 b
o 306 56 7 b
o 330 60 7 b
o 350 58 7 o
o 284 84 7 b
o 308 82 7 b
o 332 86 7 o
o 350 84 7 b
o 286 112 7 b
o 310 112 7 b
o 332 114 7 b
o 350 112 7 o
t 70 164 original
t 190 164 disaster
t 316 164 green allele lost
- **Bottleneck effect:** a disaster kills most of a population, and the survivors’ alleles become the new mix.
- **Founder effect:** a few individuals start a new population somewhere else.

! Drift isn’t selection. In a bottleneck, survivors aren’t better adapted. They’re lucky.
* **Gene flow** makes two populations more alike. **Drift** usually makes them more different and lowers diversity.
: Genetic drift | Random change in allele frequencies, strongest in small populations.
: Bottleneck effect | Loss of genetic variation when a population shrinks sharply.
: Founder effect | Genetic drift when a few individuals start a new population.
: Gene flow | Movement of alleles between populations.

# 7.5 | Use the Hardy–Weinberg equations and explain what they tell you
The Hardy–Weinberg model describes a population that is **not evolving**. Compare a real population with it to see whether something is changing.
= p + q = 1 | p = frequency of the dominant allele, q = frequency of the recessive allele
= p² + 2pq + q² = 1 | p² = homozygous dominant, 2pq = heterozygous, q² = homozygous recessive
@fig 340 200 With p = 0.6 and q = 0.4, the areas give the genotype frequencies
r 60 30 120 84 g AA 0.36
r 180 30 80 84 b Aa 0.24
r 60 114 120 56 b Aa 0.24
r 180 114 80 56 o aa 0.16
t 120 16 p = 0.6
t 220 16 q = 0.4
tr 54 72 0.6
tr 54 142 0.4
## Five conditions for no evolution
@table Condition | If it’s broken
Very large population | Genetic drift
No migration | Gene flow
No new mutations | New alleles
Random mating | Genotype frequencies shift
No natural selection | Some alleles increase
? In a population, 9% of people have a recessive condition. What percentage are carriers?
Affected people are q² = 0.09, so q = √0.09 = 0.3
p = 1 − 0.3 = 0.7
2pq = 2(0.7)(0.3) = 0.42, so 42% are carriers.
! Start from the **recessive phenotype**, which is q². You can’t take the square root of the dominant phenotype, because it includes both p² and 2pq.
: Hardy–Weinberg equilibrium | A state in which allele frequencies stay the same from one generation to the next.
: Allele frequency | How common an allele is among all copies of that gene in a population.

# 7.6 | Describe the kinds of evidence that support evolution
Evidence for evolution comes from many fields, and they agree with each other.
@table Evidence | What it shows
Fossils | Changes over time, and species that no longer exist
Homologous structures | The same bones used in different ways point to a shared ancestor
Vestigial structures | Reduced leftovers, such as hip bones in whales
DNA and protein sequences | More similar sequences mean a more recent common ancestor
Biogeography | Where species live matches where their ancestors lived
@fig 400 200 The same three groups of bones in three limbs
r 50 20 20 50 o
r 44 76 12 44 b
r 64 76 12 44 b
r 40 126 40 26 g
t 60 172 human arm
r 188 20 24 34 o
r 182 60 14 26 b
r 204 60 14 26 b
r 176 92 48 60 g
t 200 172 whale flipper
r 332 20 14 40 o
r 328 66 8 46 b
r 342 66 8 46 b
r 324 118 32 34 g
t 340 172 bat wing
## Dating fossils
- **Relative:** in undisturbed rock, deeper layers are older.
- **Absolute:** radioactive isotopes such as carbon-14 decay at a known rate.

? A sample has 1/8 of its original carbon-14. The half-life is 5,730 years. How old is it?
1/8 = (1/2)³, so 3 half-lives have passed.
3 × 5,730 = 17,190 years
! **Homologous** structures share ancestry. **Analogous** ones, such as bird and insect wings, share only a function, and they come from convergent evolution.
: Homologous structures | Body parts with the same origin that may do different jobs.
: Vestigial structure | A reduced structure left over from an ancestor.
: Analogous structures | Body parts that do the same job but evolved separately.

# 7.7 | Use shared features of cells to support common ancestry of all eukaryotes and all life
Some features are so basic and so widespread that the simplest explanation is a **shared ancestor**.
@table Shared by all living things | Shared by all eukaryotes
DNA and RNA store and use information | Membrane-bound organelles
The nearly universal genetic code | Linear chromosomes
Ribosomes make proteins | Genes that contain introns
Pathways such as glycolysis |
@fig 380 170 The three domains of life share one ancestor
l 40 85 110 85 K 4
l 110 85 270 25 K 4
l 160 66 270 95 K 4
l 110 85 270 150 K 4
tl 280 25 Eukarya
tl 280 95 Archaea
tl 280 150 Bacteria
tl 6 62 common ancestor

All life is sorted into three **domains**: Bacteria, Archaea and Eukarya. Archaea look like bacteria, but in many of their molecules they’re closer to eukaryotes.
? Why is the shared genetic code such strong evidence for common ancestry?
There are many possible ways to match 64 codons to 20 amino acids.
It’s very unlikely that every group arrived at the same one separately.
So the code was most likely inherited from one common ancestor.
! Common ancestry doesn’t mean humans came from bacteria living today. Both descend from the same ancient ancestor.
: Common ancestry | Descent of different species from the same ancestor.
: Domain | One of the three largest groups of life: Bacteria, Archaea and Eukarya.

# 7.8 | Give evidence that evolution is still happening
Evolution isn’t only in the past. Populations are changing now.
@table Example | What’s changing
Bacteria | Antibiotic resistance spreads
Insects | Pesticide resistance spreads
Viruses | New flu and COVID-19 variants appear
Tumor cells | Resistance to chemotherapy
Genomes | Mutations keep adding differences
@fig 400 160 An antibiotic selects bacteria that are already resistant
r 15 30 90 80 w
o 35 50 7 b
o 60 48 7 b
o 85 54 7 b
o 36 80 7 R
o 62 84 7 b
o 86 86 7 b
a 112 70 150 70 K
r 158 30 90 80 w
o 180 80 7 R
a 255 70 293 70 K
r 301 30 90 80 w
o 320 50 7 R
o 345 48 7 R
o 370 54 7 R
o 322 82 7 R
o 348 84 7 R
o 372 80 7 R
t 60 134 before
t 203 134 antibiotic
t 338 134 mostly resistant

Bacteria evolve quickly because generations are short, sometimes 20 minutes, and because they can share resistance genes on plasmids.
? Why should a patient finish the full course of an antibiotic as prescribed?
Stopping early can leave the more resistant bacteria alive.
They reproduce with little competition.
The next infection may be harder to treat.
! Antibiotics don’t **cause** resistance mutations. They kill the others, so the resistant ones take over. Bacteria become resistant. People don’t.
: Antibiotic resistance | The inherited ability of bacteria to survive an antibiotic.

# 7.9 | Read and build phylogenetic trees and cladograms
A **phylogenetic tree** and a **cladogram** both show a hypothesis about how species are related. A phylogenetic tree also shows the amount of time or change.
@fig 400 230 Each branch point (node) is a common ancestor
l 30 200 370 30 K 4
l 90 170 130 30 K 4
l 170 130 200 30 K 4
l 250 90 280 30 K 4
t 125 14 lamprey
t 200 14 frog
t 285 14 lizard
t 365 14 cat
o 130 150 6 R
o 210 110 6 R
o 310 60 6 R
tl 142 162 jaws
tl 222 120 amniotic egg
tl 322 72 hair
t 60 222 ancestor
- Species that share a more **recent** node are more closely related. Above, lizard and cat are closest.
- A **shared derived character** is a new trait passed to all the species after it.
- The **out-group** (here, lamprey) is the least related one and is used for comparison.

DNA and protein sequences usually give better evidence than looks, because convergent evolution can fool the eye.
? A protein differs from the human version by 0 amino acids in species A, 8 in species B and 31 in species C. Rank them from closest to most distant.
Fewer differences mean a more recent common ancestor.
A, then B, then C.
! Don’t judge by how close the tips are on the page. Branches can rotate. Trace back to the shared node.
: Phylogenetic tree | A diagram of evolutionary relationships whose branches can show time or amount of change.
: Node | A branch point that stands for the most recent common ancestor of two groups.
: Shared derived character | A trait that evolved in an ancestor and is shared by its descendants.
: Out-group | The least related group, used as a point of comparison.

# 7.10 | Explain how one species becomes two
Under the **biological species concept**, a species is a group that can interbreed and have **viable, fertile** offspring. New species form when gene flow stops and populations become different.
@flow
A population is split | gene flow stops
Different mutations, selection and drift | change each group separately
Reproductive isolation | the groups can no longer have fertile offspring together
@table | Allopatric | Sympatric
Where | Separated by a barrier such as a river | In the same place
Common cause | Geography | Extra chromosome sets in plants, or different habitats
@fig 400 170 Allopatric speciation: a barrier divides one population
e 65 70 55 38 g
a 125 70 155 70 K
e 195 45 32 22 g
e 195 100 32 22 g
l 163 72 228 72 B 6
a 236 70 266 70 K
e 310 45 32 22 b
e 310 100 32 22 o
l 276 72 344 72 B 6
t 65 140 one species
t 195 140 split
t 312 140 two species
## Barriers that keep species apart
@table Before a zygote forms (prezygotic) | After (postzygotic)
Different habitat, season or courtship | Hybrid dies young
Bodies or gametes don’t match | Hybrid is sterile, like a mule

**Punctuated equilibrium** is fast change after long quiet periods. **Gradualism** is slow, steady change. When many new niches open, one species can quickly become many, which is **adaptive radiation**.
! A geographic barrier alone isn’t speciation. The groups must become unable to interbreed.
: Speciation | The formation of a new species.
: Reproductive isolation | Barriers that stop two groups from producing fertile offspring together.
: Allopatric speciation | Speciation after a population is split by geography.
: Adaptive radiation | Rapid evolution of many species from one as they fill new niches.

# 7.11 | Explain why genetic variation helps a population survive change
Variation is the raw material for selection. If everyone is the same, one new disease can kill them all. If some differ, some may survive.
@fig 400 160 A diverse population has survivors when a disease strikes
o 40 50 10 g
o 70 50 10 g
o 100 50 10 g
o 130 50 10 g
t 85 20 low diversity
a 160 50 210 50 R
t 300 50 no survivors
o 40 115 10 g
o 70 115 10 b
o 100 115 10 o
o 130 115 10 g
t 85 145 high diversity
a 160 115 210 115 R
o 245 115 10 b
o 275 115 10 o
tl 296 115 some survive
@table Population | Risk
Few individuals, low diversity | High risk of decline or extinction
Large, diverse | More likely to include individuals that survive a new pressure

Examples: the California condor and Florida panther fell to very small numbers and lost diversity. The potato famine in Ireland was so severe partly because the potatoes were nearly identical.
Variation at the molecular level matters too. Having different forms of a molecule, such as several kinds of hemoglobin or chlorophyll, lets an organism cope with more conditions.
? Why would moving a few panthers from Texas to Florida help the Florida panthers?
New animals bring new alleles (gene flow).
Genetic diversity rises, and fewer harmful recessive traits appear.
The population is healthier and better able to adapt.
! An allele isn’t good or bad everywhere. One that helps in one environment can harm in another.
: Genetic variation | Differences in alleles among the individuals of a population.
: Monoculture | A crop of nearly identical plants, which one disease or pest can destroy.

# 7.12 | Describe scientific models for how life began and the evidence for them
Earth formed about **4.6 billion years ago**. It was too hostile for life until about 3.9 billion years ago, and the earliest fossil evidence is about **3.5 billion years** old.
@flow A model for the origin of life
Small organic molecules | formed from simple inorganic ones, using energy from lightning, sunlight or vents
Polymers | small molecules joined into larger ones
Protocells | membranes enclosed molecules
Self-copying molecules | could be passed on, so natural selection could begin
@fig 400 210 The Miller-Urey experiment made organic molecules from simple gases
o 280 65 42 b
p R 4 M270 100L282 84L276 80L290 62
o 90 150 34 y water
l 108 122 240 78 K 3
p K 3 M280 107V160H126
r 250 138 60 26 g cooler
t 92 200 heat
t 262 46 gases
t 344 118 sparks =\lightning
t 200 186 amino acids collected

**Miller and Urey** passed sparks through water vapor and simple gases and got amino acids. Organic molecules have also been found in **meteorites**, so some may have come from space.
The **RNA world hypothesis** says RNA came first, because RNA can both store information and act as an enzyme.
! Miller and Urey didn’t create life. They showed that the building blocks can form without life.
* Know why RNA is a good candidate: it carries information like DNA **and** speeds up reactions like a protein.
: RNA world hypothesis | The idea that RNA was the first genetic material, because it can store information and catalyze reactions.
: Protocell | A simple membrane-enclosed structure thought to come before true cells.
`;
