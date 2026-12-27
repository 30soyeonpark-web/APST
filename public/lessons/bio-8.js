export default String.raw`
# 8.1 | Explain how organisms respond to changes and signals around them
Organisms sense their surroundings and respond by changing **behavior** or **physiology**. Responses that help survival and reproduction are favored by natural selection.
@table Response | Meaning | Example
Taxis | Moving toward or away from something | Moths flying toward light
Kinesis | Moving faster or slower at random | Woodlice speeding up in dry places
Phototropism | A plant growing toward light | Seedlings bending to a window
Photoperiodism | Responding to day or night length | Plants flowering in spring
Fight-or-flight | Body gets ready for danger | Faster heartbeat
@fig 400 180 A plant bends toward light because the shaded side grows more
r 20 140 360 26 O
p G 7 M120 140V60
p G 7 M280 140V100Q280 66 318 50
o 372 30 16 y
a 352 36 326 46 O
t 120 40 light from above
t 236 90 shaded side\grows more
## Communication and cooperation
Animals signal with sight, sound, touch, chemicals and electricity. Signals can warn, attract mates, find food and mark territory.
**Innate** behavior is inherited, and **learned** behavior comes from experience. Cooperation can help the whole group survive, as when meerkats take turns watching for predators. Helping relatives can also spread shared genes, which is **kin selection**.
! A plant doesn’t “want” light. Say what happens (cells on the shaded side lengthen) and how it helps (more light for photosynthesis).
: Phototropism | Growth of a plant toward or away from light.
: Photoperiodism | A response to the length of day and night.
: Innate behavior | Behavior an animal is born able to do.
: Kin selection | Selection for behavior that helps relatives, who share genes.

# 8.2 | Follow energy and matter through an ecosystem
**Energy flows** one way through an ecosystem and leaves as heat. **Matter cycles** and is used again.
**Autotrophs** (producers) capture energy from sunlight or chemicals. **Heterotrophs** (consumers and decomposers) eat others.
@fig 380 200 About 10% of the energy reaches the next level
f v M190 10L218 50H162Z
f p M160 54H220L248 94H132Z
f o M130 98H250L278 138H102Z
f g M100 142H280L312 186H68Z
t 190 38 1
t 190 76 10
t 190 120 100
t 190 166 1,000 kJ
tl 226 28 tertiary consumers
tl 256 74 secondary
tl 286 118 primary
tl 312 156 producers

Most energy is lost as **heat from respiration**, or it stays in parts that aren’t eaten or digested. That’s why food chains are short.
= NPP = GPP − R | Net productivity = all the energy captured by photosynthesis − what producers use in respiration
## Warm or cold
@table | Endotherms | Ectotherms
Heat comes from | Their own metabolism | The surroundings
Examples | Birds, mammals | Reptiles, fish, insects
Energy needed | More | Less

If energy gained is more than energy used, an organism grows and stores energy. If it’s less, it loses mass and may die.
## Cycles
Carbon moves by photosynthesis, respiration, decomposition and burning. Nitrogen gas is made usable by **nitrogen-fixing bacteria**. Phosphorus comes from rocks. Water moves by evaporation, transpiration, condensation and rain.
? Producers capture 20,000 kJ and use 12,000 kJ in respiration. How much could reach primary consumers?
NPP = 20,000 − 12,000 = 8,000 kJ
About 10% moves on: 0.10 × 8,000
About 800 kJ
! Energy isn’t recycled. Decomposers recycle **matter**.
: Autotroph | An organism that makes its own food from light or chemical energy.
: Trophic level | An organism’s position in a food chain.
: Net primary productivity | Energy producers store after respiration, available to consumers.
: Endotherm | An animal that keeps its temperature steady using heat from its own metabolism.

# 8.3 | Calculate how populations grow and tell exponential growth apart
A **population** is all the members of one species in an area. It grows through births and immigration and shrinks through deaths and emigration.
= dN/dt = B − D | change in population over time = birth rate − death rate
= dN/dt = r_{max}N | exponential growth: r_{max} is the maximum per capita growth rate, N is population size
@graph Time (years) | Population size (N)
~Exponential growth: 0,10 2,20 4,40 6,80 8,160 10,320

The curve is **J-shaped**: the bigger the population, the faster it grows. It happens when resources are unlimited, such as when a species enters a new habitat.
? A population of 200 rabbits has r_{max} = 0.5 per year. How many rabbits are added in the first year at that rate?
dN/dt = 0.5 × 200
100 rabbits per year
! In exponential growth the **per capita rate** stays the same. The number added each year goes up because N goes up.
: Population | All the individuals of one species living in the same area.
: Exponential growth | Growth at a constant per capita rate, giving a J-shaped curve.
: Per capita growth rate | The growth rate for each individual in the population.

# 8.4 | Explain what limits populations, and use the logistic growth model
No habitat has endless resources. The **carrying capacity (K)** is the largest population an environment can support for a long time.
= dN/dt = r_{max}N × (K − N)/K | logistic growth
@graph Time | Population size
~Logistic growth: 0,5 1,10 2,20 3,38 4,60 5,78 6,90 7,95 9,99 10,99.5
K: 0,100 10,100

The curve is **S-shaped**. Growth is fastest when N is half of K, and it’s zero when N = K.
? A deer population has r_{max} = 0.4 per year, K = 500 and N = 400. Find dN/dt.
(K − N)/K = (500 − 400)/500 = 0.2
dN/dt = 0.4 × 400 × 0.2
32 deer per year
## What limits growth?
@table Density-dependent | Density-independent
Stronger when crowded | Same effect at any density
Competition, disease, predation, waste | Fire, flood, drought, cold
! If N is greater than K, (K − N) is negative and the population shrinks. That’s fine. It isn’t a mistake.
: Carrying capacity | The largest population an environment can support over time, written K.
: Logistic growth | Growth that slows as the population nears carrying capacity, giving an S-shaped curve.
: Density-dependent factor | A limit that gets stronger as a population gets more crowded, such as disease.

# 8.5 | Describe how species in a community affect each other
A **community** is all the populations living in one area. Its **structure** is described by which species are there and how many of each.
@table Interaction | Species 1 | Species 2 | Example
Mutualism | + | + | Bees and flowers
Commensalism | + | 0 | Barnacles on a whale
Parasitism | + | − | Tapeworm in a dog
Predation or herbivory | + | − | Owl and mouse
Competition | − | − | Two weeds needing the same light
@graph Time | Population size
~Prey: 0,50 1.2,90 2.5,50 3.7,20 5,50 6.2,90 7.5,50 8.7,20 10,50
~Predator: 0,25 1.2,30 2.5,50 3.7,30 5,18 6.2,28 7.5,50 8.7,30 10,18

Predator numbers follow prey numbers, a little later.
## Sharing resources
Two species can’t live in exactly the same **niche** for long. One wins (**competitive exclusion**), or they split the resources, which is **niche partitioning**.
A **trophic cascade** is when removing one species changes levels far from it. Fewer sea otters means more urchins, which means less kelp.
## Measuring diversity
= Simpson’s Diversity Index = 1 − Σ (n/N)² | n = number of one species, N = total of all species
? A field has 50 oaks, 30 maples and 20 pines. Find the index.
(0.5)² + (0.3)² + (0.2)² = 0.25 + 0.09 + 0.04 = 0.38
1 − 0.38 = 0.62
Values closer to 1 mean more diversity.
! “Symbiosis” means any close relationship between two species, not only helpful ones.
: Niche | The role a species plays, including the resources it uses and the conditions it needs.
: Mutualism | A relationship in which both species benefit.
: Niche partitioning | Species using resources in different ways or at different times, so they can live together.
: Trophic cascade | Effects that spread through a food web when one level changes.

# 8.6 | Explain why biodiversity makes ecosystems stronger and what keystone species do
**Biodiversity** means variety: of genes, species and ecosystems. Diverse ecosystems are usually more **resilient**, so they recover better from change, because if one species is lost another may fill its job.
@fig 400 200 Losing a keystone species can collapse a community
r 20 20 130 32 b sea otters
a 85 56 85 78 K
r 20 82 130 32 p sea urchins
a 85 118 85 140 K
r 20 144 130 32 g kelp and fish
r 240 20 130 32 w no otters
a 305 56 305 78 R
r 240 82 130 32 p many urchins
a 305 118 305 140 R
r 240 144 130 32 s kelp gone
@table Role | Meaning
Keystone species | Has a large effect compared with how few there are
Producers | Bring energy into the system
Abiotic factors | Climate, water and nutrients also shape diversity
? Scientists remove a sea star from a tide pool, and mussels crowd out the other species. What does this suggest about the sea star?
It ate mussels and kept their numbers down.
Without it, many species lost their space.
The sea star is a keystone species.
! A keystone species isn’t the most common species. Its effect is large **even though** its numbers are small.
: Biodiversity | The variety of life, including genes, species and ecosystems.
: Keystone species | A species with a much larger effect on its community than its numbers suggest.
: Resilience | An ecosystem’s ability to recover after a disturbance.

# 8.7 | Explain how disruptions change ecosystems
Ecosystems change because of natural events and because of people. Organisms that already have helpful traits survive the change.
@table Disruption | How it harms
Invasive species | No natural predators or competitors, so they spread and push out native species
Habitat loss and fragmentation | Fewer resources, smaller isolated populations, less gene flow
Eutrophication | Nutrient runoff feeds algae, and decomposition uses up oxygen
Biomagnification | Toxins build up in animals higher in the food chain
Climate change | Ranges shift, and timing goes out of step
New diseases | Kill species with no resistance, such as American chestnut trees
Geological events | Volcanoes and moving continents change habitats
@flow Why an algal bloom kills fish
Fertilizer washes into a lake | adding nitrogen and phosphorus
Algae grow fast | and then die
Bacteria decompose them | using up dissolved oxygen
Fish suffocate | in the low-oxygen water
@fig 400 160 Splitting a habitat isolates populations
r 20 25 150 100 g one large forest
a 180 75 215 75 K
r 225 25 45 40 g
r 295 25 80 34 g
r 225 90 60 34 g
r 315 82 45 44 g
t 300 145 small, isolated patches
? Zebra mussels arrived in the Great Lakes and spread quickly. Give the most likely reason.
They came from another region, so their usual predators and diseases weren’t there.
With few limits, they grew almost exponentially and outcompeted native mussels.
! Not every introduced species is invasive. **Invasive** means it spreads and does harm.
: Invasive species | A species from somewhere else that spreads and harms its new ecosystem.
: Eutrophication | Extra nutrients causing algal growth that ends in low oxygen.
: Habitat fragmentation | Breaking a large habitat into small, separated pieces.
`;
