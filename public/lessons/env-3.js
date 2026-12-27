export default String.raw`
# 3.1 | Compare generalist and specialist species
**Generalists** can live in many conditions and eat many foods. **Specialists** need very particular ones. Each does well in a different kind of world.
@table | Generalist | Specialist
Niche | Broad | Narrow
Does best when | Conditions keep changing | Conditions stay the same
Extinction risk | Lower | Higher
Examples | Raccoon, rat, coyote | Panda (bamboo), koala (eucalyptus)
@fig 390 160 A generalist tolerates a wider range of conditions
f g M20 130C90 130 110 60 195 60S300 130 370 130Z
f o M150 130C180 130 180 20 195 20S210 130 240 130Z
t 72 60 generalist
t 262 30 specialist
t 195 150 range of conditions

In a **stable** habitat, specialists use their resource so well that they beat generalists. In a **changing** one, generalists can switch.
? A new road breaks a bamboo forest into pieces. Which struggles more, pandas or wild pigs?
Pandas eat almost only bamboo, so losing it leaves them without food.
Wild pigs eat many things and can live in many places.
Pandas, the specialists
! Invasive species are often generalists, but “generalist” isn’t another word for invasive.
: Generalist species | A species with a broad niche that can use many resources.
: Specialist species | A species with a narrow niche that needs specific resources.

# 3.2 | Compare K-selected and r-selected species
Species have different strategies for having young.
@table | K-selected | r-selected
Offspring | Few, large | Many, small
Parental care | A lot | Little or none
Maturity | Late | Early
Life span | Long | Short
Population | Near carrying capacity, stable | Goes up and down sharply
Examples | Elephants, whales, humans | Insects, mice, weeds
@graph Time | Population size
~K-selected: 0,10 1,18 2,34 3,55 4,72 5,80 7,82 10,81
~r-selected: 0,10 0.8,45 1.5,96 2.1,40 2.8,12 3.6,50 4.3,98 5,38 5.8,10 6.7,55 7.3,94 8,36 9,12 10,40

Many species are somewhere in between.
? Which is more at risk of extinction from hunting: whales or sardines?
Whales have few young and mature late, so their numbers recover slowly.
Whales, a K-selected species

**Invasive species are mostly r-selected**, because they reproduce fast. K-selected species suffer most from invaders.
! K stands for carrying capacity, and r for growth rate. Use that to remember which is which.
: K-selected species | A species with few offspring, much parental care and a stable population.
: r-selected species | A species with many offspring, little care and fast growth.
: Biotic potential | The highest growth rate a population could have in ideal conditions.

# 3.3 | Read survivorship curves
A **survivorship curve** shows how many of a group born at the same time (a **cohort**) are still alive at each age.
@graph Percent of maximum life span (%) | Survivors out of 1,000 (log scale)
~Type I: 0,3 30,2.98 60,2.92 75,2.7 88,2 97,0.6 100,0
Type II: 0,3 100,0
~Type III: 0,3 4,1.7 10,1 25,0.62 60,0.3 100,0
@table Type | Pattern | Strategy | Example
I | Most live to old age | K-selected | Humans, elephants
II | Same death rate at every age | In between | Many songbirds, squirrels
III | Most die young | r-selected | Fish, insects, oysters
? A frog lays 4,000 eggs, and most tadpoles are eaten within weeks. Which type is this?
Very high death early, with a few that live long
Type III
! A steep drop means many deaths **at that age**. Type III drops at the beginning, and Type I at the end.
* The y-axis is usually a **log** scale. That’s why a constant death rate looks like a straight line.
: Survivorship curve | A graph of the share of a group still alive at each age.
: Cohort | A group of individuals born at about the same time.

# 3.4 | Explain carrying capacity and overshoot
**Carrying capacity (K)** is the largest population that an environment can support for a long time with its food, water, shelter and space.
@graph Time (years) | Reindeer population
~Population: 0,50 5,150 10,500 15,1500 18,3200 20,4600 21.5,2200 23,700 26,300 30,250
Carrying capacity: 0,1900 30,1900

If a population grows past K, it **overshoots**. Resources get used up faster than they come back, and a **dieback** (crash) follows. K itself can drop if the habitat was damaged.
@table Lowers K | Raises K
Drought | More rain, more plants
Overgrazing | Restored habitat
Pollution | New food supply
? In the graph, what happened after year 20?
The reindeer had overshot carrying capacity and eaten the slow-growing lichens.
With little food left, most of them starved: a dieback.
! A population can be above K for a short time. K isn’t a wall. It’s what can be **supported long term**.
: Carrying capacity | The largest population an environment can support over time.
: Overshoot | When a population grows past its carrying capacity.
: Dieback | A sharp fall in population after resources run out.

# 3.5 | Explain how resources control population growth
Population growth depends on resources. With plenty, a population grows **exponentially** (J-shape). When something runs short, growth slows and levels off: **logistic** (S-shape).
@graph Time | Population size
~Exponential: 0,5 2,14 4,40 5,67 6,100
~Logistic: 0,5 2,14 4,34 5,46 6,55 8,64 10,66 12,66
@table Density-dependent | Density-independent
Gets worse with crowding | Same at any density
Food, disease, predators, territory | Fire, flood, cold, hurricane

When resources shrink, more individuals die or fewer are born, and the population falls until resources are enough.
= rate of growth (%) = (births − deaths) ÷ population × 100 | add immigrants and subtract emigrants if there are any
? A herd of 400 deer has 60 births and 20 deaths in a year. Find the growth rate.
(60 − 20) ÷ 400 × 100
10% per year
! A limiting factor doesn’t have to kill. It can also lower the birth rate.
: Limiting resource | A resource whose shortage holds back a population.
: Exponential growth | Growth at a constant rate with unlimited resources, giving a J-shaped curve.
: Logistic growth | Growth that slows near carrying capacity, giving an S-shaped curve.

# 3.6 | Use age structure diagrams to predict growth
An **age structure diagram** (population pyramid) shows how many males and females are in each age group. The **shape** tells you the future.
@fig 400 200 Wide base, straight sides or narrow base
r 45 40 40 24 b
r 35 66 60 24 b
r 22 92 86 24 y
r 8 118 114 24 g
r 172 40 50 24 b
r 164 66 66 24 b
r 160 92 74 24 y
r 160 118 74 24 g
r 300 40 66 24 b
r 290 66 86 24 b
r 298 92 70 24 y
r 308 118 50 24 g
t 65 164 fast growth
t 197 164 stable
t 333 164 shrinking
t 200 188 green: 0–14, yellow: 15–44, blue: older
@table Shape | Growth | Example
Pyramid, wide base | Fast | Niger, Nigeria
Nearly straight sides | Slow or stable | United States
Narrow base | Shrinking | Japan, Germany

A country with a large share **under 15** will keep growing for years, because those children will have children. This is **population momentum**.
? Country X has 45% of its people under 15. Predict its needs over the next 20 years.
More schools now, then more jobs and housing
Its population will keep growing even if families get smaller.
! Look at the base compared with the ages 15–44, not at the total size of the diagram.
: Age structure diagram | A graph of a population by age and sex.
: Population momentum | Continued growth because many people are young, even after birth rates fall.

# 3.7 | Explain what changes the total fertility rate
**Total fertility rate (TFR)** is the average number of children a woman has in her lifetime. **Replacement level** is about **2.1**, just over 2 because some children don’t live to be parents.
@table TFR | Population (without migration)
Above 2.1 | Grows
About 2.1 | Stays stable over time
Below 2.1 | Shrinks over time
@bars Things that lower TFR (stronger bars mean a stronger link)
Education for girls | 100 | strong
Access to family planning | 95 | strong
Women marrying later, with careers | 80 | strong
Government policy | 50 | varies
@flow Why educating girls lowers TFR
Girls stay in school longer |
They marry and have their first child later |
More choose careers and plan their families |
They have fewer children on average

**Infant mortality** matters as well. When more babies survive, thanks to clean water, vaccines and health care, families tend to choose **fewer** children.
? A country’s TFR falls from 5.0 to 2.1. Will its population stop growing right away?
There are many young people from the time when TFR was high.
No. Population momentum keeps it growing for decades.
! Better health care lowers death rates first, so population can rise at first and slow only later.
: Total fertility rate | The average number of children born per woman.
: Replacement level fertility | The TFR that keeps a population the same size, about 2.1.
: Infant mortality rate | Deaths of babies under age 1 for every 1,000 births.

# 3.8 | Calculate human population growth and doubling time
Human population grows when births and immigration are greater than deaths and emigration.
= growth rate (%) = (CBR − CDR) ÷ 10 | crude birth and death rates are per 1,000 people each year
= doubling time (years) = 70 ÷ growth rate in % | the rule of 70
? A country has 32 births and 12 deaths per 1,000 people. Find its growth rate and doubling time.
(32 − 12) ÷ 10 = 2.0% per year
70 ÷ 2.0
35 years
@graph Year (CE) | World population (billions)
~People: 1800,1 1900,1.65 1927,2 1960,3 1987,5 2011,7 2022,8

**Malthus** warned that people would grow faster than the food supply. So far, technology has raised how much food we can grow, though limits still exist.
@table Limits on human growth | Type
Disease, clean water, food | Density-dependent
Storms, fires, heat waves | Density-independent
! In the rule of 70, put the rate in as a **percent**: 70 ÷ 2, not 70 ÷ 0.02.
* Calculations on the exam need the setup **with units** to earn full points.
: Crude birth rate | Births per 1,000 people per year.
: Crude death rate | Deaths per 1,000 people per year.
: Rule of 70 | Doubling time in years equals 70 divided by the percent growth rate.

# 3.9 | Describe the four stages of the demographic transition
As a country develops from farming to industry, it usually moves from high birth and death rates to low ones. This is the **demographic transition**.
@graph Stage (1 to 4) | Rate per 1,000 people (per year)
~Birth rate: 0.5,42 1.5,42 2.4,40 3,28 3.6,17 4.5,12
~Death rate: 0.5,40 1.4,38 2,22 2.6,13 3.2,10 4.5,11
| 1.5 1 → 2
| 2.5 2 → 3
| 3.5 3 → 4
@table Stage | Birth rate | Death rate | Growth
1. Preindustrial | High | High | Little or none
2. Transitional | High | Falling fast | Very fast
3. Industrial | Falling | Low | Slowing
4. Postindustrial | Low | Low | None or shrinking

**Why:** in stage 2, better food, clean water and medicine lower deaths. In stage 3, education, city life and family planning lower births.
@table Developing countries | Developed countries
Higher infant mortality | Lower infant mortality
More child workers | More money per person
Higher TFR | Lower TFR
? A country has a birth rate of 38 and a death rate of 14 per 1,000. Which stage is it in?
Births are high, and deaths have fallen.
Stage 2, growing at 2.4% a year
! Growth is the **gap** between the lines. It’s fastest in stage 2, not stage 1, though birth rates are high in both.
: Demographic transition | The change from high to low birth and death rates as a country develops.
`;
