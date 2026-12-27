export default String.raw`
# 8.1 | Tell point sources from nonpoint sources
@table | Point source | Nonpoint source
What | One place you can point to | Spread over a wide area
Examples | Factory pipe, smokestack, oil spill | Farm runoff, street runoff, fumes from many cars
Control | Easier to find and limit | Harder to find and limit
@fig 400 170 One pipe or a whole landscape
r 10 30 70 60 S factory
l 80 78 130 78 S 8
a 134 82 160 112 R
r 10 118 180 36 b river
r 220 20 170 70 g farms, lawns, roads
r 220 118 170 36 b river
a 240 94 240 114 R
a 280 94 280 114 R
a 320 94 320 114 R
a 360 94 360 114 R
t 140 40 point source

In the United States, the **Clean Water Act** requires permits for point sources that release waste into surface water. The **Safe Drinking Water Act** sets limits for what can be in tap water.
? Bacteria are high in a river below a town. Tests just above the sewage plant’s pipe show few bacteria, and tests just below it show many. What kind of source is it?
The pollution enters at one place, the pipe.
A point source
@table Common water pollutant | Usually from
Nitrate and phosphate | Farms and lawns (nonpoint)
Oil from streets | Runoff (nonpoint)
Heavy metals | Factories and mines (often point)
! A single farm field can still be a **nonpoint** source, because runoff leaves it everywhere, not from one spot. A feedlot’s waste pipe is a point source.
: Point source | A single, identifiable source of pollution.
: Nonpoint source | Pollution that comes from many places spread over an area.

# 8.2 | Explain how pollutants stress ecosystems and read oxygen sag curves
Organisms have a range of tolerance for pollution. Outside it, they’re stressed, stop reproducing or die.
@table Pollutant | Effect on ecosystems
Oil | Coats feathers and fur, and toxic parts poison animals. Some sinks and kills bottom life
Heavy metals (lead, mercury) | Poison the brain and build up in food chains
Sediment | Blocks light and covers eggs and gravel
Plastic and litter | Animals choke on it or get tangled
Warm water | Holds less oxygen
Organic waste (sewage) | Bacteria use up oxygen

**Coral reefs** are stressed by warm water, sediment runoff and destructive fishing. Stressed corals lose their algae and turn white: **bleaching**.
@graph Distance downstream (km) | Amount (mg/L)
~Dissolved oxygen: 0,9 8,8.8 12,5.5 20,2 32,2.4 45,5.8 60,8.4 75,9
~Biological oxygen demand: 0,1 9,1.2 11,9.5 18,7.8 30,4.6 45,2.2 60,1.2 75,1
| 10 sewage enters

This **oxygen sag curve** shows a river below a sewage pipe. Bacteria break down waste and use oxygen, so **BOD** jumps and **dissolved oxygen (DO)** falls. Farther downstream, the river recovers.
@table Zone | Oxygen | Life
Clean | High | Trout, mayflies
Decomposition | Falling | Fewer species
Septic (dead) | Very low | Worms, bacteria
Recovery | Rising | Fish return
? In the graph, where would you expect the fewest fish, and why?
About 20–30 km, where dissolved oxygen is only about 2 mg/L.
Most fish need at least about 5 mg/L.

Mercury from coal burning is changed by bacteria in water into toxic **methylmercury**, which builds up in fish.
! High BOD means **low** oxygen. The two lines are opposites.
: Biological oxygen demand | How much oxygen decomposers need to break down the waste in water.
: Dissolved oxygen | Oxygen gas mixed in water, which fish breathe.
: Coral bleaching | When stressed corals lose the algae that feed them.

# 8.3 | Explain what endocrine disruptors do
**Endocrine disruptors** are chemicals that act like hormones, or block them, in animals and people.
@fig 390 150 A copycat chemical fits the hormone’s receptor
r 20 80 130 50 g receptor
o 85 50 22 y
t 85 18 real hormone
r 230 80 130 50 g receptor
o 295 50 22 R
t 295 18 disruptor
a 158 104 222 104 K
@table Source | Example
Pesticides | Atrazine (a weed killer), DDT
Plastics | BPA, phthalates
Medicines | Birth control hormones in wastewater
Industry | PCBs, dioxins

**Effects:** birth defects, problems with development, and changes in reproduction. For example, some **male fish** below sewage plants make eggs or egg proteins, and alligators in a polluted Florida lake had trouble reproducing.
@flow How medicine reaches fish
People take hormones | some leaves in urine
Sewage plant | isn’t designed to remove it
River | small amounts stay in the water
Fish | hormones change their development
? Why can a very small amount of an endocrine disruptor have a large effect?
Hormones work as signals at tiny levels.
A chemical that copies one can switch on changes in the body even in small amounts.

**Solutions:** take unused medicine to a collection site instead of flushing it, use fewer pesticides, and improve water treatment.
! Endocrine disruptors usually don’t kill directly. They harm **reproduction and development**.
: Endocrine disruptor | A chemical that interferes with an animal’s hormone system.

# 8.4 | Describe why wetlands and mangroves matter
**Wetlands** are areas where water covers the soil for part or all of the year. Plants there are adapted to wet soil. **Mangroves** are trees that grow along warm, salty coasts.
@table Service | How
Clean water | Plants and soil filter pollutants
Flood control | Soak up water like a sponge
Storm protection | Mangrove roots slow waves
Habitat | Nurseries for fish, and homes for birds
Carbon storage | Wet soil holds a lot of carbon
@fig 400 170 A wetland filters water before it reaches the lake
r 10 40 90 70 o farm or\city
a 104 74 142 74 R
r 148 40 110 70 g wetland
a 262 74 300 74 B
r 306 40 84 70 b clean\lake
t 124 28 nutrients
t 282 28 cleaner
t 203 134 plants take in nutrients, sediment settles

**Threats**
@table Threat | Effect
Commercial development | Filled in for buildings
Dam construction | Less water and sediment arrive
Overfishing | Food web damaged
Pollution from farms and industry | Too much for plants to filter
Shrimp farms | Mangroves cut down
? A coastal town removes its mangroves to build hotels. Predict two effects.
Storm waves hit the shore harder, causing erosion and flooding.
Young fish lose their nursery, so catches fall.
! Wetlands aren’t wasted land. When exams ask for their value, name a specific **ecosystem service**.
: Wetland | Land covered by shallow water for at least part of the year.
: Mangrove | A salt-tolerant tree that grows on warm coasts.

# 8.5 | Explain eutrophication step by step
**Eutrophication** happens when a body of water gets too many **nutrients** (nitrogen and phosphorus).
@flow
Nutrients wash in | from fertilizer, animal waste or sewage
Algal bloom | algae cover the surface
Light is blocked | plants below die
Algae die | and sink
Decomposers multiply | and use up oxygen
Hypoxia | fish and other animals die: a **dead zone**
@graph Time (weeks) | Relative amount
~Algae: 0,8 1,20 2,70 3,95 4,60 5,25 6,12 8,8
~Dissolved oxygen: 0,85 1.5,88 2.5,75 3.5,45 4.5,14 5.5,10 6.5,18 8,30
@table Type of water | Nutrients | Life
Oligotrophic | Low | Clear, cold, lots of oxygen
Eutrophic | High | Green, cloudy, low oxygen at the bottom

**Hypoxic** water has too little oxygen for most animals. A large dead zone forms each summer in the **Gulf of Mexico**, fed by fertilizer from farms along the Mississippi River.
? A student says, “Fertilizer poisoned the fish.” Correct the statement.
Fertilizer made algae grow.
When the algae died, decomposing bacteria used up the oxygen, and the fish suffocated.

**Solutions:** use less fertilizer, plant strips of vegetation along streams (**riparian buffers**), restore wetlands, and ban phosphates in detergents.
! Algae **make** oxygen while alive. The oxygen loss comes from **decomposition** after they die. You must name decomposers to earn the point.
: Eutrophication | Too many nutrients in water, leading to algal blooms and low oxygen.
: Hypoxia | Very low dissolved oxygen in water.
: Dead zone | An area of water with too little oxygen for most life.

# 8.6 | Explain how heat harms water life
**Thermal pollution** is a change in water temperature that harms living things. **Warm water holds less dissolved oxygen.**
@graph Water temperature (°C) | Most oxygen it can hold (mg/L)
~Dissolved oxygen: 0,14.6 5,12.8 10,11.3 15,10.1 20,9.1 25,8.3 30,7.6 35,7
@table Source | How it warms water
Power plants (coal, gas, nuclear) | Take in cool water, release it warm
Factories | Same
Hot pavement | Heats runoff
Cutting trees along streams | Less shade
@flow Double trouble for fish
Water gets warmer | it holds less oxygen
Fish metabolism speeds up | they need more oxygen
Not enough oxygen | fish leave, get sick or die

**Thermal shock** is a sudden change that kills fish even if the final temperature would be safe.
? Use the graph. How much less oxygen can water hold at 30 °C than at 10 °C?
11.3 − 7.6
3.7 mg/L less, about a third

**Solution:** cooling towers or ponds let water lose heat to the air before it returns to the river.
! The problem isn’t that fish “cook.” It’s mostly the drop in **oxygen**.
: Thermal pollution | Harmful change in water temperature caused by people.
: Thermal shock | Harm to organisms from a fast temperature change.

# 8.7 | Explain why persistent organic pollutants are dangerous
**Persistent organic pollutants (POPs)** are human-made carbon chemicals that **don’t break down easily**.
@table Property | Why it’s a problem
Persistent | Stay in the environment for years or decades
Fat-soluble | Collect in animals’ body fat
Travel far | Wind and water carry them, even to the Arctic
Toxic | Can harm reproduction, nerves and immunity
@table Example | Use
DDT | Insecticide, now banned in many countries
PCBs | Electrical equipment, now banned
Dioxins | Made by accident when burning waste
PFAS | Nonstick and waterproof coatings
@fig 400 150 POPs travel far from where they were used
r 10 60 110 50 o used on\warm farms
a 124 74 180 44 K
e 218 36 36 18 w
a 256 44 300 72 K
r 280 78 110 40 b Arctic
t 218 100 wind and\ocean currents
t 324 138 reaches polar bears
? Polar bears have high levels of PCBs even though no factories are near them. Explain.
PCBs travel on wind and currents and don’t break down.
They’re stored in fat and build up as they move up the food chain.

The **Stockholm Convention** is an international agreement to ban or limit POPs.
! “Organic” here means **carbon-based**, not natural or healthy.
: Persistent organic pollutant | A toxic carbon-based chemical that lasts a long time and builds up in fat.
: Fat-soluble | Dissolves in fat, so it stays in body tissue instead of being washed out.

# 8.8 | Tell bioaccumulation from biomagnification
**Bioaccumulation** is the buildup of a substance in **one organism** over its lifetime. **Biomagnification** is the increase in concentration **up the food chain**.
@fig 400 210 DDT in a food chain (parts per million)
f v M200 10L236 56H164Z
f p M162 60H238L274 104H126Z
f o M124 108H276L312 150H88Z
f g M86 154H314L350 198H50Z
t 200 46 25
t 200 88 2
t 200 134 0.5
t 200 182 0.04
tl 252 38 osprey
tl 290 88 large fish
tl 326 134 small fish
tl 4 182 plankton

**Why it grows:** a predator eats many prey in its life. The chemical isn’t broken down or passed out, so all of it stays and adds up.
@table Substance | Effect at the top
DDT | Thin eggshells in ospreys, eagles and pelicans
Methylmercury | Harms the brain and nerves. Pregnant women are told to limit tuna and swordfish
PCBs | Reproductive problems in whales and seals
? In the figure, how many times more DDT is in ospreys than in plankton?
25 ÷ 0.04
625 times
After the United States banned DDT in 1972, bald eagles and ospreys recovered.
! **Accumulate** = one body, over time. **Magnify** = up the levels. Use the right word.
* To earn points on eggshells, say: DDT → thin shells → eggs break → fewer chicks → population falls.
: Bioaccumulation | Buildup of a chemical in an organism over time.
: Biomagnification | Higher concentrations of a chemical at each higher trophic level.

# 8.9 | Explain how solid waste is handled
**Municipal solid waste (MSW)** is trash from homes, schools and shops. Americans throw away about 2 kg per person each day.
@fig 400 220 A sanitary landfill
f o M10 60H390V200H10Z
f s M40 60Q200 20 360 60V160H40Z
l 40 160 360 160 S 6
l 40 172 360 172 O 8
r 184 18 14 110 w
a 191 60 191 12 G
t 270 18 methane collected
t 110 90 trash, covered\with soil daily
t 290 124 trash
t 200 150 leachate pipes
t 200 192 plastic liner and clay
@table Part | Job
Clay and plastic liner | Stops leaks into groundwater
Leachate pipes | Collect dirty liquid for treatment
Methane pipes | Collect gas, which can be burned for energy
Cap of clay and soil | Keeps out rain and animals

**Leachate** is water that has passed through waste and picked up pollutants.
@table Method | Benefit | Problem
Landfill | Cheap, holds a lot | Methane, possible leaks, takes land
Incineration | Cuts volume by about 90%, makes energy | Air pollution, toxic ash
Ocean dumping | None today: it’s illegal in many places | Harms sea life, plastic garbage patches

**E-waste** (old phones, computers) contains lead, mercury and cadmium, so it needs special recycling.
Things **decompose slowly** in a landfill, because there’s little oxygen or water.
? Why do landfills release methane and not mostly CO₂?
Buried trash has no oxygen.
Bacteria that work without oxygen produce methane.
! Old tires left in piles hold water where **mosquitoes** breed, and they can burn for months.
: Leachate | Polluted liquid that drains from a landfill.
: Sanitary landfill | A lined, covered place designed to hold trash safely.
: E-waste | Thrown-away electronic devices.

# 8.10 | Compare ways to reduce waste
Best to worst: **reduce, reuse, recycle**.
@fig 380 180 Do the top one first
f g M20 20H360L320 66H60Z
f y M64 70H316L276 116H104Z
f o M108 120H272L236 164H144Z
t 190 48 reduce: use less
t 190 98 reuse: use again
t 190 148 recycle
@table Method | Benefit | Drawback
Reduce | Prevents waste, saves the most | People must change habits
Reuse | No new energy to remake it | Some things wear out
Recycle | Less mining, less landfill | Uses energy, costs money, must be sorted
Compost | Turns food and yard waste into rich soil | Smell and pests if done badly

**Composting** is letting organic matter decompose with air, water and warmth. It cuts landfill methane too.
**Closed-loop recycling** turns a product into the same thing (can → can). **Open-loop** makes something different (bottle → jacket).
Recycling **aluminum** uses about 95% less energy than making it from ore.
? A family throws out 1,000 kg of trash a year, and 30% could be composted. How much would composting keep out of the landfill in 5 years?
1,000 × 0.30 = 300 kg a year
1,500 kg

Methane from landfills can be burned to make electricity. **Landfill mitigation** also includes turning old landfills into parks.
! Recycling is **not** the best answer to waste. Using less is, because it avoids all of the later steps.
: Composting | Controlled decomposition of organic waste into soil material.
: Closed-loop recycling | Recycling a product into the same product.

# 8.11 | Describe the steps of sewage treatment
@flow
Primary: physical | screens and settling tanks remove solids and grit
Secondary: biological | bacteria break down organic matter in air-filled tanks
Tertiary: chemical or ecological | removes nitrogen, phosphorus and other leftovers
Disinfection | chlorine, ozone or UV light kills germs
Release | clean water goes to a river
@fig 400 150 The order of treatment
r 6 40 84 50 s primary:\settle
a 92 65 104 65 K
r 106 40 88 50 g secondary:\bacteria
a 196 65 208 65 K
r 210 40 80 50 y tertiary:\nutrients
a 292 65 304 65 K
r 306 40 88 50 b disinfect
t 200 122 solids (sludge) can become fertilizer
@table Step | Removes
Primary | About 60% of solids
Secondary | About 90% of organic waste
Tertiary | Nitrate and phosphate
Disinfection | Bacteria and viruses

**Sludge** is the solid that settles out. It can be treated and used as fertilizer, or sent to a landfill.
In rural areas, homes use **septic systems**: solids settle in a tank, and liquid drains into soil that filters it.
? A plant uses only primary and secondary treatment. Why might algae bloom downstream?
Those steps leave most nitrate and phosphate in the water.
Tertiary treatment is needed to remove nutrients.
In heavy rain, some old city systems overflow and send raw sewage into rivers, which raises BOD and spreads disease.
! Tertiary treatment is **not** the same as disinfection. Tertiary removes nutrients. Disinfection kills germs.
: Sludge | Solid material that settles out during sewage treatment.
: Primary treatment | Physical removal of solids.
: Secondary treatment | Breakdown of organic waste by bacteria.
: Tertiary treatment | Removal of nutrients and other remaining pollutants.

# 8.12 | Define and use LD₅₀
**LD₅₀** (lethal dose 50%) is the dose that kills **half** of the test animals. It’s usually given in mg of chemical for each kg of body mass.
@table Lower LD₅₀ | Higher LD₅₀
More toxic | Less toxic
A small amount kills | It takes a large amount
@bars LD₅₀ in rats (mg/kg, approximate, longer bar is safer)
Table sugar | 100 | 29,700
Table salt | 22 | 3,000
Caffeine | 8 | 190
Nicotine | 4 | 50
= dose for a body = LD₅₀ × body mass
? A pesticide has an LD₅₀ of 40 mg/kg in rats. How much would be the lethal dose for half of a group of 0.25 kg rats?
40 × 0.25
10 mg for each rat

**ED₅₀** is similar. It’s the dose that causes a certain effect, but not death, in half of the animals.
**Limits:** results from rats may not match humans, and LD₅₀ measures a single dose, not years of small doses.
Different species can have very different LD₅₀ values for the same chemical, which is how some insecticides kill insects and do little harm to people.
! A **higher** LD₅₀ means **safer**. Students often reverse it.
: LD₅₀ | The dose of a chemical that kills 50% of a test population.
: ED₅₀ | The dose that causes a nonlethal effect in 50% of a test population.

# 8.13 | Read a dose response curve
A **dose response curve** shows how the effect changes as the dose goes up. It’s often S-shaped.
@graph Dose (mg/kg) | Animals that died (%)
~Chemical A: 0,0 8,2 14,14 20,50 26,86 32,98 40,100
~Chemical B: 0,0 20,2 28,14 36,50 44,86 52,98 60,100
. 20 50 LD₅₀ = 20
. 36 50 LD₅₀ = 36

**How to find LD₅₀:** go to 50% on the vertical axis, move across to the curve, then down to the dose.
@table Part of the curve | Meaning
Flat at the start | No effect yet: below the **threshold**
Steep middle | Small increases in dose have a large effect
Flat at the top | Nearly all are affected
? Which chemical in the graph is more toxic?
A has an LD₅₀ of 20, and B has 36.
Chemical A, because less of it kills half

**Acute** exposure is a large amount in a short time. **Chronic** exposure is small amounts over a long time. A curve from acute tests can miss chronic effects such as cancer.
The **threshold** is the lowest dose with a measurable effect. Rules often set safe limits far below it, commonly divided by 100 or more.
! Don’t read the highest point. LD₅₀ is always where the line crosses **50%**.
: Dose response curve | A graph of effect against dose.
: Threshold | The lowest dose at which an effect appears.

# 8.14 | Connect pollution with human diseases
It’s hard to prove that one pollutant causes one disease, because people meet many chemicals and have different genes and habits. Still, some links are clear.
@table Problem | Cause
Dysentery | Untreated sewage in water
Mesothelioma (lung cancer) | Asbestos
Asthma and lung disease | Ozone and particulates
Lead poisoning (brain harm) | Old pipes and paint
Methylmercury poisoning | Fish from polluted water
Skin and other cancers | Arsenic in well water
@flow Why it’s hard to prove
Many chemicals at once | which one did it?
Long delay | cancer can take 20 years
Different people | age, genes, smoking
Few human experiments | testing poison on people is unethical

**Dysentery** causes severe diarrhea. It’s treated with antibiotics and fluids, and prevented by clean water and sewage treatment.
@table Study type | How
Epidemiological | Compare the health of exposed and unexposed groups
Laboratory | Test animals or cells
? Workers who handled asbestos for years have far more mesothelioma than others. Why is this strong evidence?
Many people were compared, and the disease is very rare in people without exposure.

**Synergism** is when two factors together do more harm than you’d expect from adding them. Smoking plus asbestos raises lung cancer risk far more than either one.
! Correlation alone isn’t proof. Look for a strong link, a dose effect and a possible mechanism.
: Synergism | When combined effects are greater than the sum of separate ones.
: Mesothelioma | A cancer mainly caused by asbestos.

# 8.15 | Explain how pathogens spread
A **pathogen** is something that causes disease: a virus, bacterium, parasite or fungus. A **vector** is an animal that carries it to people.
@table Disease | Cause | Spread by
Malaria | Parasite | Mosquitoes
West Nile virus | Virus | Mosquitoes
Zika | Virus | Mosquitoes, sexual contact
Cholera | Bacteria | Dirty water
Tuberculosis | Bacteria | Air
Plague | Bacteria | Fleas on rodents
SARS, MERS | Virus | Close contact, air
@fig 400 160 A mosquito is a vector
r 10 50 100 50 p person\with malaria
a 114 74 150 74 R
o 200 74 42 y mosquito
a 246 74 282 74 R
r 288 50 104 50 b healthy\person
t 200 142 no mosquitoes, no spread

**What helps disease spread**
@table Factor | Why
Poverty | Less clean water, sewage treatment and medicine
Warmer climate | Mosquitoes live in more places and at higher elevations
Standing water | Mosquitoes breed there
Crowding and travel | More contact between people
Antibiotic resistance | Bacteria survive treatment
? Why might climate change bring malaria to mountain areas that never had it?
It becomes warm enough for mosquitoes to live there.
People there have little immunity.

**Solutions:** clean water, sewage treatment, vaccines, mosquito nets, removing standing water.
! The mosquito isn’t the pathogen. It’s the **vector**. For malaria, the pathogen is a parasite called Plasmodium.
: Pathogen | An organism or virus that causes disease.
: Vector | An animal that carries a pathogen from one host to another.
: Infectious disease | A disease that can pass from one person or animal to another.
`;
