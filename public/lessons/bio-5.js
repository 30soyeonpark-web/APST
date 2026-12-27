export default String.raw`
# 5.1 | Describe how meiosis makes haploid cells, and compare it with mitosis
Sexual reproduction joins two gametes (egg and sperm). To keep the chromosome number from doubling each generation, gametes must have half. **Meiosis** does this: one **diploid (2n)** cell divides twice and makes four **haploid (n)** cells.
**Homologous chromosomes** are a pair, one from each parent, with the same genes in the same places. They may carry different versions (alleles).
@fig 400 250 DNA is copied once, then the cell divides twice
o 200 38 32 y
p B 5 M184 24L192 52M192 24L184 52
p R 5 M208 24L216 52M216 24L208 52
tl 240 38 2n, DNA copied
a 180 70 130 96 K
a 220 70 270 96 K
o 120 124 26 y
p B 5 M116 112L124 136M124 112L116 136
o 280 124 26 y
p R 5 M276 112L284 136M284 112L276 136
t 200 124 meiosis I\splits pairs
a 108 152 78 178 K
a 132 152 158 178 K
a 268 152 242 178 K
a 292 152 322 178 K
o 70 202 22 y
o 162 202 22 y
o 238 202 22 y
o 330 202 22 y
p B 5 M70 190V214M162 190V214
p R 5 M238 190V214M330 190V214
t 200 238 meiosis II splits sister chromatids: four n cells
@table | Mitosis | Meiosis
Divisions | 1 | 2
Cells made | 2 | 4
Chromosome number | Same as parent (2n → 2n) | Half (2n → n)
Genetically | Identical | All different
Homologous pairs line up together? | No | Yes, in meiosis I
Used for | Growth, repair, asexual reproduction | Making gametes
! The number is halved in **meiosis I**, when homologous pairs separate. Meiosis II is like mitosis: sister chromatids separate.
? An organism has 2n = 12. How many chromosomes are in one of its sperm cells?
Gametes are haploid, so n = 12 ÷ 2
6 chromosomes
: Diploid | Having two sets of chromosomes, written 2n.
: Haploid | Having one set of chromosomes, written n.
: Homologous chromosomes | A pair of chromosomes with the same genes, one from each parent.
: Meiosis | Two divisions that turn one diploid cell into four haploid cells.

# 5.2 | Explain the three ways sexual reproduction makes offspring different
Brothers and sisters have the same parents but different DNA. Three things cause that.
@table Source | When | What happens
Crossing over | Prophase I | Homologous chromosomes trade matching pieces, making new allele combinations
Independent assortment | Metaphase I | Each pair lines up randomly, so mothers’ and fathers’ chromosomes are mixed
Random fertilization | Fertilization | Any sperm can join any egg
@fig 400 170 Crossing over makes recombinant chromosomes
r 30 20 16 110 b
r 50 20 16 110 b
r 80 20 16 110 p
r 100 20 16 110 p
a 135 75 215 75 K
t 175 56 swap
r 245 20 16 110 b
r 265 20 16 75 b
r 265 95 16 35 p
r 295 20 16 75 p
r 295 95 16 35 b
r 315 20 16 110 p
t 74 150 homologous pair
t 288 150 two are recombinant
= Combinations from independent assortment = 2^{n} | n is the haploid number. For humans, 2²³ is over 8 million, before crossing over
## Nondisjunction
Sometimes chromosomes don’t separate. That’s **nondisjunction**, and it gives gametes with one too many or one too few. Down syndrome comes from three copies of chromosome 21 (trisomy 21).
! Crossing over happens between **homologous** chromosomes. Swapping between identical sister chromatids would change nothing.
: Crossing over | The exchange of matching segments between homologous chromosomes in prophase I.
: Independent assortment | Random lining up of homologous pairs in metaphase I.
: Nondisjunction | Failure of chromosomes to separate in meiosis, giving gametes with an extra or missing chromosome.

# 5.3 | Predict offspring using Mendel’s laws, Punnett squares and probability
A gene can come in versions called **alleles**. The **genotype** is the pair of alleles (Tt). The **phenotype** is what you see (tall). A **dominant** allele shows with one copy. A **recessive** one shows only with two.
- **Law of segregation:** the two alleles of a gene separate into different gametes.
- **Law of independent assortment:** genes on different chromosomes are sorted independently.
@fig 380 190 A cross between two heterozygotes, Tt × Tt
r 70 40 60 55 g TT
r 130 40 60 55 g Tt
r 70 95 60 55 g Tt
r 130 95 60 55 y tt
t 100 24 T
t 160 24 t
t 52 68 T
t 52 123 t
tl 215 60 Genotypes 1 : 2 : 1
tl 215 90 Phenotypes 3 : 1
tl 215 120 (3 tall to 1 short)
@table Cross | Phenotype ratio in offspring
Tt × Tt | 3 : 1
Tt × tt (test cross) | 1 : 1
AaBb × AaBb, unlinked genes | 9 : 3 : 3 : 1
AaBb × aabb, unlinked genes | 1 : 1 : 1 : 1
## Probability rules
= P(A and B) = P(A) × P(B) | Multiply for events that both happen
= P(A or B) = P(A) + P(B) | Add for events that can’t happen together
? For AaBb × AaBb, what is the chance of an aabb child?
P(aa) = 1/4 and P(bb) = 1/4
1/4 × 1/4 = 1/16
## Is the result close enough? Chi-square
= χ² = Σ (o − e)² / e | o = observed number, e = expected number
@table Degrees of freedom | 1 | 2 | 3
Critical value at p = 0.05 | 3.84 | 5.99 | 7.81

Degrees of freedom = number of groups − 1. If χ² is **larger** than the critical value, reject the null hypothesis: the difference is probably not chance.
? A 3 : 1 ratio is expected in 100 plants. You count 84 tall and 16 short. Does it fit?
Expected: 75 tall, 25 short
χ² = (84 − 75)²/75 + (16 − 25)²/25 = 1.08 + 3.24 = 4.32
df = 1, critical value 3.84. Since 4.32 > 3.84, reject 3 : 1.
## Reading pedigrees
- Two unaffected parents with an affected child: the trait is **recessive**.
- Two affected parents with an unaffected child: the trait is **dominant**.
! Use counts in chi-square, never percentages. And we never “prove” the null hypothesis. We fail to reject it.
: Allele | One version of a gene.
: Genotype | The alleles an organism has for a gene.
: Phenotype | The observable trait.
: Test cross | Crossing an organism with a homozygous recessive one to find its unknown genotype.

# 5.4 | Recognize inheritance patterns that don’t give Mendel’s ratios
Many traits break the simple dominant-recessive pattern. Learn the clue for each one.
@table Pattern | Clue | Example
Incomplete dominance | Heterozygote is a blend | Red × white snapdragons give pink
Codominance | Both alleles show fully | AB blood type
Multiple alleles | More than two alleles in the population | Blood type: Iᴬ, Iᴮ, i
Sex-linked | More common in one sex | Red-green color blindness on the X
Linked genes | Parental types far more common than expected | Genes close together on one chromosome
Polygenic | A smooth range of phenotypes | Height, skin color
Nonnuclear (mitochondrial) | Passed only from the mother | Some mitochondrial disorders
@fig 380 200 A carrier mother and an unaffected father: half of the sons are color blind
r 90 45 95 55 g X^{B}X^{B}
r 185 45 95 55 g X^{B}Y
r 90 100 95 55 g X^{B}X^{b}
r 185 100 95 55 o X^{b}Y
t 137 26 X^{B}
t 232 26 Y
t 66 72 X^{B}
t 66 127 X^{b}
t 185 178 X^{b}Y is an affected son

Males have one X, so one recessive allele on it is enough to show the trait.
## Linked genes and map distance
Genes on the same chromosome tend to travel together. Crossing over separates them more often when they’re far apart.
= Recombination frequency = recombinant offspring ÷ total offspring × 100 | 1% = 1 map unit
? In a test cross, 1,000 offspring include 415 and 425 parental types and 85 and 75 recombinants. How far apart are the genes?
Recombinants: 85 + 75 = 160
160 ÷ 1,000 × 100 = 16%
16 map units

A frequency near **50%** means the genes act as if unlinked.
! Fathers never pass an X-linked allele to their sons. A son gets his X from his mother.
: Incomplete dominance | A heterozygote with a phenotype between the two homozygotes.
: Codominance | Both alleles are fully expressed in a heterozygote.
: Sex-linked gene | A gene on a sex chromosome, usually the X.
: Linked genes | Genes close together on the same chromosome that tend to be inherited together.
: Polygenic trait | A trait controlled by many genes, giving a range of phenotypes.

# 5.5 | Explain how the environment can change the phenotype of the same genotype
Genes don’t act alone. The same genotype can give different phenotypes in different environments. This is **phenotypic plasticity**.
@table Organism | Environment factor | Effect
Hydrangea | Soil acidity | Flowers blue in acidic soil and pink in basic soil
Siamese cat | Temperature | Dark fur only on cool areas such as ears and paws
Himalayan rabbit, arctic fox | Season or cold | Coat color changes
Reptiles such as turtles | Nest temperature | Sex of the hatchlings
Humans | Food, sunlight | Height, skin darkness
@fig 400 160 One genotype, two environments, two phenotypes
r 130 10 140 34 s same genotype
a 175 50 95 78 K
a 225 50 305 78 K
o 85 106 22 b
o 315 106 22 p
t 85 146 acidic soil
t 315 146 basic soil
? Siamese cats have a pigment enzyme that works only below about 35 °C. A shaved patch on a cat’s warm back is kept under an ice pack. What color is the new fur?
Cooling the skin keeps the enzyme’s shape working.
Working enzyme makes dark pigment.
The new fur grows in dark, though the DNA hasn’t changed.
! The environment changes the phenotype, not the DNA sequence. A hydrangea’s color change isn’t passed on in its genes.
* To test for an environmental effect, keep the genotype the same (clones or identical twins) and change one environmental factor.
: Phenotypic plasticity | The ability of one genotype to produce different phenotypes in different environments.
`;
