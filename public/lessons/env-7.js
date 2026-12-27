export default String.raw`
# 7.1 | Identify the main air pollutants and where they come from
**Primary pollutants** go straight into the air from a source. **Secondary pollutants** form in the air when primary ones react, often with sunlight or water.
@table Pollutant | Main source | Effect
CO (carbon monoxide) | Incomplete burning | Blocks oxygen in blood
SO₂ | Burning coal | Lung irritation, acid rain
NO_{x} (NO and NO₂) | Cars, power plants | Smog, acid rain
Particulates (PM₁₀, PM₂.₅) | Smoke, dust, diesel | Lung and heart disease
Lead (Pb) | Metal processing, old gasoline | Harms the brain
O₃ (ground-level ozone) | Forms from NO_{x} + VOCs | Asthma, crop damage
@fig 400 150 Primary pollutants react to make secondary ones
r 10 30 130 70 s NO, SO₂, VOCs\(primary)
a 146 65 240 65 K
r 246 30 144 70 o ozone, sulfuric acid\(secondary)
t 192 52 sunlight,
t 192 90 water
t 75 126 from cars and coal
t 318 126 formed in the air

The **Clean Air Act** lets the U.S. Environmental Protection Agency (EPA) limit six **criteria pollutants**: CO, SO₂, NO₂, lead, ozone and particulates. Taking lead out of gasoline cut lead in the air by more than 95%.
? Is ground-level ozone primary or secondary? How do you know?
No tailpipe releases it. It forms when NO_{x} and VOCs react in sunlight.
Secondary
! CO₂ is a greenhouse gas, but it isn’t one of the six criteria pollutants.
: Primary pollutant | A pollutant released directly from a source.
: Secondary pollutant | A pollutant that forms in the air from other pollutants.
: Particulate matter | Tiny solid or liquid pieces floating in the air.
: VOCs | Volatile organic compounds, carbon chemicals that evaporate easily.

# 7.2 | Explain how photochemical smog forms
**Photochemical smog** is a brown haze that forms when **NO_{x}** and **VOCs** react with **sunlight and heat**. Its main harmful part is ground-level **ozone**.
@flow
Morning traffic | cars release NO and VOCs
NO becomes NO₂ | brown haze
Sunlight splits NO₂ | into NO and a free O atom
O + O₂ → O₃ | ozone builds up
VOCs react with NO | so ozone isn’t broken down again
Afternoon | ozone reaches its peak
@graph Hour of the day (24-hour clock) | Relative amount in the air
~NO: 0,8 4,10 7,62 9,30 12,8 16,6 20,12 24,8
~NO₂: 0,14 5,16 8,34 10,58 13,28 17,16 21,20 24,14
~Ozone: 0,6 7,6 10,28 14,88 17,62 20,18 24,6
@table More smog when… | Why
Hot, sunny days | Reactions need light and heat
Lots of traffic | More NO_{x} and VOCs
Valleys and still air | Pollutants stay in place

**VOC sources:** gasoline, paint, cleaning products, and even trees.
**Ways to reduce it:** fewer cars, catalytic converters, less use of products with VOCs, and vapor recovery at gas stations.
? Why is ozone low at night?
Making ozone needs sunlight.
Without it, NO breaks the leftover ozone down.
! Order of the daily peaks: **NO, then NO₂, then ozone**. Exam graphs often ask about this.
: Photochemical smog | Smog made when NO_{x} and VOCs react in sunlight.
: Ground-level ozone | Ozone near the ground, which harms lungs and plants.

# 7.3 | Explain how a thermal inversion traps pollution
Usually air gets cooler with height, so warm air near the ground rises and carries pollution away. In a **thermal inversion**, a layer of **warm air sits on top of cooler air** and acts like a lid.
@fig 400 200 A warm layer traps smog near the ground
r 10 14 170 44 b cool air
r 10 58 170 44 y warmer air
r 10 102 170 44 o warm air
a 96 98 96 26 K
r 220 14 170 44 b cool air
r 220 58 170 44 o warm layer
r 220 102 170 44 b cool air + smog
l 220 102 390 102 R 4
t 95 168 normal: pollution rises
t 305 168 inversion: trapped
@table Makes inversions worse | Why
Valleys and mountains | Hold cool air in place
Clear, calm nights | Ground loses heat quickly and cools the air near it
Cold winters | Ground stays cooler than the air above

**Effects:** smog and particulates build up near the ground, causing coughing, asthma attacks and even deaths. In Donora, Pennsylvania, in 1948, an inversion trapped factory pollution and killed about 20 people.
? Los Angeles and Mexico City are partly surrounded by mountains. Why does that make smog worse?
Mountains block wind and hold cool air in.
A warm layer above then seals pollution inside.
! An inversion doesn’t create pollution. It **traps** what’s already there.
: Thermal inversion | A layer of warm air above cooler air that stops air from rising.

# 7.4 | Name natural sources of CO₂ and particulates
Not all of it comes from people.
@table Natural source | Releases
Respiration and decomposition | CO₂
Volcanoes | CO₂, SO₂, ash
Wildfires | CO₂, CO, particulates
Wind and dust storms | Particulates
Sea spray, pollen | Particulates
@fig 400 180 Smaller particles go deeper into the lungs
o 80 80 62 y human hair\about 70 µm
o 214 80 17 o
o 330 80 5 R
t 214 122 PM₁₀
t 214 140 dust, pollen
t 330 122 PM₂.₅
t 330 140 smoke
t 214 24 stopped in nose\and throat
t 330 24 reaches deep\into the lungs

**PM₂.₅** is more dangerous than **PM₁₀**, because the smallest particles get deep into the lungs and even into the blood.
@table Human source | Releases
Burning fossil fuels | CO₂, particulates
Construction and unpaved roads | Dust
Diesel engines | Fine particulates

In small amounts, natural sources are in balance with natural sinks. Human sources add extra CO₂ that sinks can’t fully take in.
? A volcano erupts. Explain why Earth might cool for a year or two.
Ash and SO₂ droplets high in the air reflect sunlight.
Less light reaches the ground, so temperature drops a little.
! A smaller number means a **smaller** particle and **more** danger: PM₂.₅ is worse for you than PM₁₀.
: PM₁₀ | Particles 10 micrometers across or smaller.
: PM₂.₅ | Particles 2.5 micrometers across or smaller.

# 7.5 | Identify indoor air pollutants
Indoor air can be dirtier than outdoor air. In **developing** countries, the main cause is burning wood, dung or charcoal inside. In **developed** countries, it’s chemicals from products and building materials.
@table Pollutant | Source | Effect
Carbon monoxide | Stoves, heaters, blocked chimneys | Can kill. You can’t see or smell it
Radon-222 | Decay of uranium in rock, enters through cracks | Second cause of lung cancer after smoking
Asbestos | Old insulation | Lung disease and cancer
Formaldehyde (VOC) | Furniture, carpets, paneling | Irritation, cancer
Lead | Old paint and pipes | Brain damage in children
Mold, dust | Damp places | Allergies, asthma
Tobacco smoke | Smoking | Lung cancer
@fig 380 200 Radon enters through the basement
r 10 130 360 60 O
f w M110 60L200 16L290 60Z
r 130 60 140 74 w
r 130 134 140 30 s basement
a 60 180 126 158 R
a 330 180 274 158 R
t 48 160 radon
t 200 96 living space
a 180 132 180 112 R
@table Fix | Helps with
Ventilation | Almost all of them
CO detector | Carbon monoxide
Seal cracks, add a vent fan | Radon
Leave asbestos alone, or hire experts to remove it | Asbestos

**Sick building syndrome** is when people feel ill in a building with poor ventilation and many pollutants.
? Why is carbon monoxide called an asphyxiant?
It attaches to hemoglobin more strongly than oxygen does.
Blood carries less oxygen, so the body suffocates.
! Radon is a **natural** gas from rock. It isn’t made by appliances.
: Radon-222 | A radioactive gas made as uranium in rock decays.
: Asphyxiant | A substance that stops the body from getting oxygen.
: Asbestos | Mineral fibers once used for insulation that can scar lungs.

# 7.6 | Explain devices and rules that cut air pollution
You can lower pollution with rules, by using less, by switching fuel, and by cleaning the exhaust.
@table Device | Removes | How
Catalytic converter | NO_{x}, CO, hydrocarbons from cars | Turns them into N₂, CO₂ and H₂O
Electrostatic precipitator | Particulates | Charged plates attract dust
Baghouse filter | Particulates | Fabric bags catch dust
Wet scrubber | SO₂ and particulates | A spray of water or lime catches them
Vapor recovery nozzle | VOCs | Catches gasoline fumes when you fill up
@fig 400 180 An electrostatic precipitator
r 90 40 220 90 w
a 10 85 86 85 S
a 314 85 390 85 B
l 110 46 290 46 R 4
l 110 124 290 124 R 4
o 130 86 5 S
o 158 78 5 S
o 186 94 5 S
a 214 82 236 56 S
a 214 90 236 114 S
t 44 66 dirty gas
t 352 66 clean gas
t 200 24 charged plates
t 200 154 dust sticks, then falls into a bin

**Rules and markets:** the Clean Air Act sets limits. In **cap and trade**, the government sets a total limit and gives out permits. Companies that pollute less can sell their extra permits, which rewards them for cleaning up.
? A coal plant releases too much SO₂. Suggest two solutions.
Add a wet scrubber, which sprays lime into the exhaust.
Burn coal with less sulfur, or switch to natural gas.
! Match the device to the pollutant. A scrubber won’t remove much NO_{x}, and a catalytic converter doesn’t remove CO₂. It actually makes some.
: Catalytic converter | A car part that changes harmful exhaust gases into safer ones.
: Scrubber | A device that sprays liquid to remove SO₂ and particles from exhaust.
: Electrostatic precipitator | A device that uses electric charge to remove particles.

# 7.7 | Explain the causes and effects of acid rain
**Acid rain** (acid deposition) forms when **SO₂** and **NO_{x}** react with water in the air to make sulfuric and nitric acid.
@fig 400 200 From smokestack to lake
r 20 100 26 80 S
r 46 130 60 50 s plant
a 34 94 70 40 S
t 54 18 SO₂, NOₓ
a 92 40 180 40 K
e 238 40 52 24 s acid forms
a 226 70 216 108 R
a 250 70 244 108 R
f g M160 180L205 118L250 180Z
f b M262 160H390V188H262Z
t 326 176 lake
t 326 110 fish die,\soil loses nutrients
t 140 66 wind

Normal rain has a pH of about **5.6**, because CO₂ makes weak carbonic acid. Acid rain is lower, often 4 to 5.
@table Harms | How
Lakes | Lower pH kills fish eggs and small animals
Soil | Washes out nutrients (Ca, Mg) and frees toxic **aluminum**
Trees | Weak and more easily hurt by cold and pests
Buildings | Eats away marble and limestone

**Wind carries it.** Pollution from the Midwest falls on the Northeast, so tall smokestacks only move the problem.
**Buffering:** soil or lakes with **limestone** (CaCO₃) neutralize some acid. Areas with granite bedrock are hurt more.
= pH drops by 1 means 10 times more acidic | because the scale is logarithmic
? Rain has a pH of 3.6. How many times more acidic is it than rain with a pH of 5.6?
2 units: 10 × 10
100 times

**Solutions:** scrubbers, low-sulfur coal, natural gas, renewables. Adding limestone to lakes treats the symptom only.
! Acid rain comes from sulfur and nitrogen oxides, not from CO₂.
: Acid deposition | Acids that fall to Earth in rain, snow, fog or dry particles.
: Buffer | Something that resists a change in pH, such as limestone.

# 7.8 | Describe noise pollution and its effects
**Noise pollution** is sound loud enough to harm health or change animal behavior.
@bars Sound level (decibels, dB)
Quiet talk | 50 | 60 dB
City traffic | 71 | 85 dB
Rock concert | 92 | 110 dB
Jet taking off nearby | 100 | 120+ dB

Decibels are a **logarithmic** scale: +10 dB means 10 times more sound energy. Long exposure to **85 dB** or more can damage hearing.
@table Source | Example
Transport | Trucks, planes, trains
Construction and industry | Drills, factories
Homes and people | Mowers, loud music
@table Who | Effect
People | Stress, poor sleep, hearing loss
Birds | Songs get covered, so it’s harder to find a mate
Whales and dolphins | Ship noise and sonar disturb hunting, calls and migration
Prey animals | Can’t hear predators coming
? Why might birds in a city sing at a higher pitch or at night?
Traffic noise is mostly low in pitch and loudest by day.
Changing pitch or time helps their songs be heard.

**Solutions:** walls beside highways, trees, quieter engines, rules on hours, and slower ships.
! Name the **effect on animals** clearly: it affects communication, hunting and migration, not just “stress.”
: Noise pollution | Sound at levels that harm people or wildlife.
: Decibel | The unit for measuring how loud a sound is.
`;
