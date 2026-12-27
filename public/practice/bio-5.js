export default String.raw`
q 5.1 | A cell with 2n = 20 finishes meiosis I. How many chromosomes does each of the two cells have?
+ 10, each with two chromatids
- 20, each with two chromatids
- 10, each with one chromatid
- 5, each with two chromatids
= Homologous pairs separate in meiosis I, so the number is halved to 10. Sister chromatids stay together until meiosis II.

q 5.2 | What is the number of possible chromosome combinations in gametes from independent assortment alone if 2n = 8?
+ 16
- 4
- 8
- 64
= n = 4, and the number of combinations is 2ⁿ = 2⁴ = 16.

q 5.3 | In a cross of AaBbCc × AaBbCc with unlinked genes, what fraction of offspring should be aabbcc?
+ 1/64
- 1/16
- 1/8
- 3/64
= Each gene has a 1/4 chance of being homozygous recessive. 1/4 × 1/4 × 1/4 = 1/64.

q 5.3 | A chi-square test with 3 degrees of freedom gives χ² = 5.2. The critical value at p = 0.05 is 7.81. What is the right conclusion?
+ Fail to reject the null hypothesis, because the difference could be due to chance
- Reject the null hypothesis, because 5.2 is greater than 0.05
- Reject the null hypothesis, because the results are different from expected
- The null hypothesis has been proven true
= 5.2 is below 7.81, so the data don’t differ enough from expected values. We never say a hypothesis is proven.

q 5.4 | A color-blind woman and a man with normal vision have children. The trait is X-linked recessive. What do you expect?
+ All sons are color blind, and all daughters are carriers
- All daughters are color blind, and all sons are carriers
- Half of the sons and half of the daughters are color blind
- None of the children are color blind
= Sons get their only X from their mother, and both of hers carry the allele. Daughters get one normal X from their father.

q 5.4 | Two genes have a recombination frequency of 4%. Which statement is best supported?
+ They are close together on the same chromosome
- They are on different chromosomes
- They are far apart on the same chromosome
- They are both on the mitochondrial chromosome
= Crossing over rarely separates genes that are close together, so few offspring are recombinant.

q 5.4 | A plant with red flowers is crossed with one with white flowers. All offspring are pink. When two pink plants are crossed, what ratio is expected?
+ 1 red : 2 pink : 1 white
- 3 red : 1 white
- All pink
- 1 red : 1 white
= Pink is the heterozygote in incomplete dominance. A cross of two heterozygotes gives genotypes 1 : 2 : 1, and each genotype has its own color.

q 5.5 | Cuttings from one plant are grown at sea level and on a mountain. The mountain plants are shorter. What best explains this?
+ The environment affected how the same genotype was expressed
- The mountain plants have different alleles
- Mutations made the mountain plants short
- Natural selection changed the plants during growth
= Cuttings are clones, so their genotype is the same. The difference comes from the environment.

f 5.3, 5.4 | Are the genes linked?
In fruit flies, gray body (G) is dominant to black (g), and normal wings (N) are dominant to short (n). A GgNn female was crossed with a ggnn male. The table shows 400 offspring.
@table Phenotype | Observed
Gray, normal | 162
Black, short | 158
Gray, short | 42
Black, normal | 38

a 1 | State the number expected in each group if the genes are unlinked.
* 100 in each group
= An unlinked test cross gives 1 : 1 : 1 : 1, so 400 ÷ 4 = 100 in each group.
a 2 | Calculate χ² and state whether to reject the hypothesis that the genes are unlinked. The critical value for 3 degrees of freedom is 7.81.
* χ² of about 144
* Reject, because 144 is greater than 7.81
= χ² = 62²/100 + 58²/100 + 58²/100 + 62²/100 = 38.44 + 33.64 + 33.64 + 38.44 = 144.2. This is far above 7.81, so reject the hypothesis that the genes are unlinked.
a 1 | Calculate the recombination frequency.
* 20%
= (42 + 38) ÷ 400 × 100 = 20%, or 20 map units.
a 1 | Explain how the gray, short offspring were produced.
* Crossing over between homologous chromosomes in the mother during prophase I
= In the female, homologous chromosomes crossed over between the two genes in prophase I of meiosis. That put G and n together on one chromosome, which went into an egg.
`;
