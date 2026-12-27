export default String.raw`
# 6.1 | Describe how DNA and RNA are built and how genetic information is stored
DNA is the main hereditary material, and some viruses use RNA. Information is stored in the **sequence of bases**, and it can be copied because bases pair in only one way.
@table | Purines (two rings) | Pyrimidines (one ring)
Bases | A and G | C, T and U
Pairing | A with T (or U), G with C | T (or U) with A, C with G

A purine always pairs with a pyrimidine, so the double helix has an even width.
@fig 380 170 Prokaryotes usually have one circular chromosome. Eukaryotes have several linear ones
o 90 75 50 g
o 86 72 25 w
o 130 100 6 o
t 90 145 prokaryote
e 285 75 80 58 y
e 285 75 50 38 v
p B 4 M258 60V90M275 56V94M294 62V88M311 58V92
t 285 150 eukaryote
@table | Prokaryotes | Eukaryotes
Main chromosome | Usually circular | Linear, several
Where | Nucleoid | Nucleus
Extra DNA | Plasmids | A few have plasmids

**Plasmids** are small circular DNA molecules outside the main chromosome. Bacteria can swap them, and they often carry genes such as antibiotic resistance. Eukaryotic DNA is wrapped around proteins called **histones**.
! Prokaryotes do have chromosomes. What they lack is a nucleus around them.
: Purine | A base with a double-ring structure: adenine or guanine.
: Pyrimidine | A base with a single-ring structure: cytosine, thymine or uracil.
: Plasmid | A small, circular piece of DNA separate from the chromosome.

# 6.2 | Explain how DNA is copied and why one strand is made in pieces
DNA is copied in S phase. Replication is **semiconservative**: each new molecule has one old strand and one new strand.
@fig 400 230 One strand is copied smoothly and the other in short pieces
p B 6 M20 100H150L380 40
p B 6 M20 130H150L380 190
o 168 115 17 y
t 222 116 helicase
p O 6 M182 92L376 60
a 230 84 186 92 O
p R 6 M182 138L230 145
p R 6 M246 148L300 157
p R 6 M316 160L372 169
t 290 24 leading strand (continuous)
t 270 212 lagging strand (Okazaki fragments)
t 60 80 parent DNA
@table Enzyme | Job
Helicase | Unwinds DNA and breaks hydrogen bonds between bases
Topoisomerase | Relieves twisting ahead of the fork
Primase | Lays down a short RNA primer so DNA polymerase can start
DNA polymerase | Adds matching nucleotides to the 3′ end, and checks for mistakes
Ligase | Joins fragments on the lagging strand
## Why two different strands?
DNA polymerase can build only in the **5′ to 3′ direction**, and the two parent strands run opposite ways. The **leading strand** is made toward the fork without stopping. The **lagging strand** is made away from the fork in **Okazaki fragments**, which ligase joins.
? DNA labeled entirely with heavy ¹⁵N is copied twice in normal ¹⁴N. What fraction of the DNA molecules still has a heavy strand?
After 1 round: 2 molecules, both half heavy
After 2 rounds: 4 molecules, 2 of them half heavy
2/4 = 1/2
! New nucleotides are added to the **3′ end**. The template is read from 3′ to 5′.
: Semiconservative replication | Copying in which each new DNA molecule keeps one original strand.
: DNA polymerase | The enzyme that builds new DNA in the 5′ to 3′ direction.
: Okazaki fragment | A short piece of new DNA on the lagging strand.

# 6.3 | Explain how RNA is made from DNA and how eukaryotes edit it
**Transcription** copies a gene from DNA into RNA. **RNA polymerase** binds near the start of the gene, reads the **template strand** from 3′ to 5′, and builds RNA from 5′ to 3′.
? The template strand reads 3′-TAC GGA-5′. What is the mRNA?
Pair with RNA bases: T→A, A→U, C→G, G→C
5′-AUG CCU-3′
@table RNA | Job
mRNA | Carries the message from DNA to the ribosome
tRNA | Brings the right amino acid and matches it to a codon
rRNA | Forms ribosomes and helps join amino acids
## Processing in eukaryotes
Before eukaryotic mRNA leaves the nucleus, it gets three changes.
@fig 400 190 Introns are cut out, exons are joined, and a cap and tail are added
r 20 30 70 30 g exon 1
r 90 30 60 30 s intron
r 150 30 70 30 g exon 2
r 220 30 60 30 s intron
r 280 30 70 30 g exon 3
a 200 68 200 108 K
r 60 118 34 30 o cap
r 94 118 70 30 g exon 1
r 164 118 70 30 g exon 2
r 234 118 70 30 g exon 3
r 304 118 76 30 b AAAAA
t 190 170 finished mRNA
- **5′ cap:** helps the ribosome attach and protects the mRNA.
- **Poly-A tail:** makes the mRNA last longer and helps it leave the nucleus.
- **Splicing:** introns are removed and exons are joined.

**Alternative splicing** joins different exons, so one gene can make several proteins.
! Ex**on**s are **ex**pressed. In**tron**s stay **in** the nucleus. Prokaryotes don’t splice mRNA this way, and they can translate it while it’s still being made.
: Transcription | Making RNA from a DNA template.
: RNA polymerase | The enzyme that builds RNA in the 5′ to 3′ direction.
: Intron | A section of RNA that is removed before translation.
: Exon | A section of RNA kept in the finished mRNA.
: Alternative splicing | Joining different sets of exons to make different proteins from one gene.

# 6.4 | Explain how a ribosome turns an mRNA sequence into a protein
**Translation** happens at ribosomes. The mRNA is read in groups of three bases called **codons**, and each codon stands for one amino acid (or “stop”). The exam gives you a codon chart when you need one.
@fig 400 230 tRNA anticodons match mRNA codons at the ribosome
e 205 118 120 84 y
r 20 165 360 24 b
t 60 177 AUG
t 160 177 GCU
t 250 177 UAC
t 340 177 GGA
p V 5 M160 158V112
p V 5 M250 158V112
tl 168 136 CGA
tl 258 136 AUG
o 160 96 18 o Ala
o 250 96 18 p Tyr
l 178 96 232 96 K 3
o 124 62 18 g Met
l 137 74 147 84 K 3
t 330 60 growing\protein
t 205 212 mRNA, read 5′ to 3′
@flow
Initiation | The ribosome attaches to the mRNA at the start codon, AUG, which codes for methionine
Elongation | tRNAs bring matching amino acids, and the ribosome joins them with peptide bonds
Termination | At a stop codon (UAA, UAG or UGA) the protein is released
## The genetic code
- Nearly all organisms use the **same code**, which is strong evidence of common ancestry.
- It’s **redundant**: most amino acids have more than one codon.

? An mRNA reads 5′-AUG GCU UAC UGA-3′. How many amino acids are in the protein?
AUG = Met, GCU = Ala, UAC = Tyr
UGA = stop, which adds no amino acid
3 amino acids

**Retroviruses** such as HIV go backward. They use **reverse transcriptase** to make DNA from their RNA, and that DNA joins the host’s genome.
! Use the **mRNA codon** in the codon chart, not the tRNA anticodon or the DNA.
: Translation | Building a protein from the information in mRNA.
: Codon | Three mRNA bases that code for one amino acid or a stop signal.
: Anticodon | Three bases on a tRNA that pair with a codon.
: Reverse transcriptase | An enzyme that makes DNA from an RNA template.

# 6.5 | Explain how cells control when genes are switched on and off
Making every protein all the time would waste energy. Cells control genes mostly by controlling **transcription**.
## Operons in prokaryotes
An **operon** is a group of genes with one switch. A **repressor** protein can sit on the **operator** and block RNA polymerase.
@fig 400 220 The lac operon: lactose pulls the repressor off, so transcription can start
r 15 60 80 30 o promoter
r 95 60 80 30 y operator
r 175 60 200 30 g genes for using lactose
o 135 40 20 R off
t 270 34 No lactose: blocked
r 15 160 80 30 o promoter
r 95 160 80 30 y operator
r 175 160 200 30 g genes for using lactose
o 45 128 20 R
o 65 116 8 b
a 100 145 180 145 G
t 290 132 Lactose: transcribed
@table | Inducible (lac operon) | Repressible (trp operon)
Usually | Off | On
Switch | Lactose turns it on | Tryptophan turns it off
Makes sense because | Digest lactose only when it’s there | Make tryptophan only when it’s missing
## Eukaryotes
- **Transcription factors** bind near the promoter or at distant **enhancers** and help or block RNA polymerase.
- **Epigenetic changes** alter access to DNA without changing the sequence. Adding methyl groups to DNA usually turns genes off. Adding acetyl groups to histones loosens the DNA and usually turns genes on.
- Genes used together can share the same control sequences, so one transcription factor switches on a whole group.

! The repressor in the lac operon is on the DNA when lactose is **absent**. Lactose (as allolactose) removes it.
: Operon | A group of genes in prokaryotes transcribed together under one promoter.
: Repressor | A protein that binds DNA and blocks transcription.
: Transcription factor | A protein that helps or blocks RNA polymerase at specific genes.
: Epigenetic change | A change in gene expression that doesn’t change the DNA sequence.

# 6.6 | Explain how cells with the same DNA become different
Nearly every cell in your body has the same genes. A nerve cell and a muscle cell differ because they **express different genes**.
@fig 400 180 The same genes, used differently, give different cells
r 145 10 110 34 s same DNA
a 170 50 90 78 K
a 230 50 310 78 K
o 85 105 24 b
o 315 105 24 p
t 85 140 muscle cell
t 315 140 nerve cell
t 85 162 makes muscle proteins
t 315 162 makes neurotransmitters
@flow How a cell specializes
Signals and transcription factors | differ from one part of an embryo to another
Different genes turn on | so different proteins are made
The cell becomes specialized | this is differentiation
Differentiation usually lasts, because genes stay switched off
## Small RNAs
**microRNA (miRNA)** and small interfering RNA can bind a matching mRNA and block its translation or have it destroyed. That lowers how much protein is made even after transcription.
? A drug blocks a transcription factor needed for insulin. Which cells still have the insulin gene, and which make insulin?
All body cells still have the gene, because the DNA isn’t changed.
Without the transcription factor, pancreas cells can’t transcribe it, so none make insulin.
! Cells don’t lose the genes they don’t use. They just don’t express them.
: Gene expression | Using a gene to make RNA and, usually, a protein.
: Differentiation | The process by which a cell becomes specialized by expressing certain genes.
: microRNA | A short RNA that binds mRNA and blocks its translation.

# 6.7 | Predict how changes in DNA affect proteins and traits
A **mutation** is a change in DNA sequence. It can be harmful, helpful or neutral, and that depends on the environment. Mutations are the original source of new alleles.
@table Mutation | What changes | Effect on the protein
Silent (substitution) | One base, same amino acid | None
Missense (substitution) | One base, different amino acid | Small to large
Nonsense (substitution) | One base, makes a stop codon | Too short, usually broken
Frameshift (insertion or deletion) | Bases added or lost, not in threes | Every codon after it changes
@fig 400 170 Losing one base shifts every codon after it
tr 80 30 Normal
r 95 14 60 32 g AUG
r 160 14 60 32 g GCU
r 225 14 60 32 g UAC
r 290 14 60 32 g GGA
tr 80 100 One U lost
r 95 84 60 32 g AUG
r 160 84 60 32 o GCU
r 225 84 60 32 o ACG
r 290 84 60 32 o GA…
t 225 148 reading frame shifts
## Causes and bigger changes
Mistakes in replication, or damage from radiation and some chemicals, cause mutations. Errors in meiosis can change whole chromosomes, as in trisomy 21, or give plants extra sets of chromosomes (**polyploidy**).
Prokaryotes also gain variation by **horizontal gene transfer**:
- **Transformation:** taking up loose DNA
- **Transduction:** a virus carries DNA between cells
- **Conjugation:** direct transfer from cell to cell
- **Transposition:** DNA segments jumping within or between DNA molecules
! A mutation in a body cell isn’t passed to children. Only mutations in cells that make gametes are.
* When you judge a mutation, always say in which **environment**. The sickle cell allele helps people who live where malaria is common.
: Mutation | A change in the DNA sequence.
: Frameshift mutation | An insertion or deletion that shifts how codons are read.
: Horizontal gene transfer | Movement of genes between organisms other than from parent to offspring.

# 6.8 | Explain how common DNA tools work and read their results
@table Tool | What it does | Used for
PCR | Makes millions of copies of a DNA piece | Testing small samples
Gel electrophoresis | Separates DNA by size (and charge) | Comparing samples, DNA fingerprints
Bacterial transformation | Puts new DNA into bacteria | Making human insulin
DNA sequencing | Reads the order of bases | Finding mutations, comparing species
## Gel electrophoresis
DNA is negatively charged because of its phosphate groups, so it moves toward the **positive** end. **Smaller pieces move farther.**
@fig 360 230 Sample 2 matches the suspect: its bands are in the same places
r 40 20 250 180 b
t 90 34 1
t 165 34 2
t 240 34 suspect
r 72 60 36 8 V
r 72 120 36 8 V
r 72 176 36 8 V
r 147 80 36 8 V
r 147 105 36 8 V
r 147 160 36 8 V
r 222 80 36 8 V
r 222 105 36 8 V
r 222 160 36 8 V
tl 298 34 −
tl 298 190 +
tl 296 80 large
tl 296 160 small
t 165 216 DNA moves this way ↓
## PCR
@cycle Each round doubles the DNA
Heat | strands separate
Cool | primers bind the target
Warm | DNA polymerase builds new strands
= copies = starting copies × 2^{n} | n = number of cycles
? One DNA molecule goes through 10 cycles of PCR. How many copies are there?
2¹⁰ = 1,024 copies
! The bands nearest the wells are the **largest** pieces, not the smallest.
: PCR | Polymerase chain reaction, a way to copy a chosen piece of DNA many times.
: Gel electrophoresis | Separating DNA fragments by size using an electric field.
: Restriction enzyme | A protein that cuts DNA at a specific sequence.
: Recombinant DNA | DNA made by joining pieces from different sources.
`;
