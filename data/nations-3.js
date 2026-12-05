/* National stories, batch 3 (5 December 2026): Brazil, Mexico and Egypt.
   Same format as data/nations.js. Facts are drawn from the stories on this site and from the sources listed for each. */
window.NATIONS = window.NATIONS || [];
window.NATIONS.push(
/* ================================================================== BRAZIL */
{
  id: "brazil", country: "Brazil",
  title: "Brazil from below",
  teaser: "Runaway kingdoms, Muslim rebels in Salvador, raftsmen who refused to carry slaves, a backlands commune, sailors against the lash — and, after the dictatorship, the landless and the homeless who occupy what stands empty.",
  hero: "chibata",
  intro: `<p>Brazil's story is often told as one of a cordial, mixed nation that avoided the bloodshed of its neighbours: independence without a long war, an emperor who stepped aside, slavery ended by a princess's signature. The stories on this site tell another history — of the enslaved who ran away and built their own societies, of rebels in the Amazon and the backlands crushed by the army, and of a long fight over land that is still going on.</p>`,
  told: [
    ["A racial democracy, where slavery was mild and ended peacefully.", "Brazil was the last country in the Americas to abolish slavery, in 1888. Almost a million enslaved Africans landed at a single wharf in Rio de Janeiro.[1] Abolition came only after mass escapes, strikes and risings."],
    ["A peaceful, cordial country.", "Under the military dictatorship of 1964–85, an estimated 434 people were killed or disappeared and some 20,000 were tortured. Because of a 1979 amnesty law, no one has been punished.[2]"],
    ["A land of plenty for all.", "Land remains concentrated in few hands. In 1996 police shot dead nineteen members of the Landless Workers' Movement at Eldorado dos Carajás as they blocked a road.[3]"]
  ],
  chapters: [
    { id: "slavery", years: "1600s – 1888", title: "Slavery and those who fled it",
      lede: "For more than three centuries Brazil's economy rested on slavery — and the enslaved never stopped resisting.",
      body: `<p>Between 1700 and 1800 alone, 1.7 million enslaved Africans were brought to Brazil, and the coffee boom of the nineteenth century expanded the trade again.[1] Those who escaped built <em>quilombos</em>; the greatest, Palmares, survived for almost a century. In 1835 African Muslims rose in Salvador, and in the Amazon the poorest people seized the capital of Pará. In the 1880s the raftsmen of Ceará refused to carry enslaved people to the ships, and mass escapes from the plantations helped bring slavery down.</p>`,
      paid: "Millions of enslaved Africans and their children; the people of Pará, whose population fell by about a third during the Cabanagem.",
      stories: ["palmares", "male", "cabanagem", "ceara1881"] },
    { id: "republic", years: "1889 – 1930", title: "A republic for whom?",
      lede: "The new republic of 1889 promised order and progress — and turned its guns on the poor.",
      body: `<p>In the drought-stricken backlands of Bahia, thousands followed the preacher Antônio Conselheiro to Canudos. The republic sent four armies, and only about 150 survivors were left in the town. In 1910 Black sailors, still flogged 22 years after abolition, seized the navy's new battleships; they won an amnesty, then were betrayed, and many died in prison.</p>`,
      paid: "The people of Canudos; the sailors of the Revolt of the Lash.",
      stories: ["canudos", "chibata"] },
    { id: "dictatorship", years: "1964 – 1985", title: "The dictatorship",
      lede: "A military coup in 1964 began twenty-one years of rule by the generals.",
      body: `<p>The regime censored the media and tortured, killed and exiled its opponents, even at the height of the "Brazilian miracle" of rapid growth in the early 1970s.[2] As it loosened its grip in the late 1970s, new movements appeared: workers' strikes, the first gay liberation group, Somos, and new movements for land. The 1979 Amnesty Law covered crimes by both the regime and its opponents.[2]</p>`,
      paid: "The dead, the disappeared and the tortured — and Indigenous people, whose deaths some activists say should be added to the toll.[2]",
      stories: ["somos1978"] },
    { id: "land", years: "1984 – today", title: "Land and homes",
      lede: "With democracy came the fight to put empty land and buildings to use.",
      body: `<p>The Landless Workers' Movement (MST) was founded in January 1984 as the dictatorship drew to a close. It occupies unproductive estates and claims to be the largest movement of its kind in Latin America, with an informal membership estimated at 1.5 million.[3] The 1988 constitution recognised the land rights of descendants of quilombos. In the cities, the Homeless Workers' Movement occupies empty plots and buildings.</p>`,
      paid: "Landless families evicted from occupations; the nineteen killed at Eldorado dos Carajás.[3]",
      stories: ["mtst"] }
  ],
  memory: `<ul>
  <li>20 November, the day Zumbi of Palmares was killed in 1695, is marked as Black Consciousness Day.</li>
  <li>The Valongo Wharf in Rio de Janeiro, where almost a million enslaved Africans landed, has been made a memorial.[1]</li>
  <li>The National Truth Commission, set up in 2011, reported on the dictatorship's crimes in 2014.[2]</li>
</ul>`,
  debates: `<ul>
  <li><strong>Who ended slavery?</strong> A princess with a pen, or the enslaved, the abolitionists and the strikers who made it impossible to continue? Historians increasingly stress the second.</li>
  <li><strong>Remembering the dictatorship:</strong> should the 1979 amnesty be overturned so that torturers can be tried? The Inter-American Court of Human Rights has condemned it; many Brazilians defend it as the price of a peaceful transition.[2]</li>
  <li><strong>Occupations:</strong> are land and housing occupations a crime, or a way to make land reform real when courts usually side with landowners?[3]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Slavery in Brazil'.", "https://en.wikipedia.org/wiki/Slavery_in_Brazil"],
    ["Wikipedia, 'Military dictatorship in Brazil'.", "https://en.wikipedia.org/wiki/Military_dictatorship_in_Brazil"],
    ["Wikipedia, 'Landless Workers' Movement'.", "https://en.wikipedia.org/wiki/Landless_Workers%27_Movement"]
  ]
},
/* ================================================================== MEXICO */
{
  id: "mexico", country: "Mexico",
  title: "Mexico from below",
  teaser: "Maya rebels in Yucatán, miners at Cananea, Zapata's Plan of Ayala, the rent strikers of Veracruz, the students of Tlatelolco and the masked Zapatistas of Chiapas: the revolution from below, and the one-party state that claimed its name.",
  hero: "ayala",
  intro: `<p>Mexico's official story was for decades the story of the Revolution: a people's uprising that overthrew a dictator, gave the land back to the villages and founded a modern nation. That revolution was real, and it was made by peasants, miners and workers. But the party that claimed its name ruled Mexico for 71 years, and the people it was meant to serve — Indigenous villagers, students, the poor of the cities — often found themselves on the wrong end of its guns.</p>`,
  told: [
    ["The Revolution gave the land back to the peasants.", "About a million people died in the Revolution of 1910–20.[2] Land reform came slowly, mostly in the 1930s — and in 1991 the constitution was amended to bring it to an end.[5]"],
    ["A democracy born of revolution.", "One party — the PRI and its predecessors — held power without interruption for 71 years, from 1929 to 2000.[3]"],
    ["A nation proud of its Indigenous past.", "Living Indigenous peoples rose against dispossession in the Caste War of Yucatán and again in Chiapas in 1994, demanding land, rights and recognition."]
  ],
  chapters: [
    { id: "independence", years: "1810 – 1901", title: "Independence and the Caste War",
      lede: "Mexico won independence from Spain in 1821 — but for many of its people little changed.",
      body: `<p>The war of independence, which began in 1810, ended with the declaration of an independent Mexican Empire in 1821.[1] In Yucatán, Maya peasants losing their land to sugar and henequen estates rose in 1847. They nearly took the whole peninsula, and an independent Maya state survived in the forest until the Mexican army occupied its capital in 1901.</p>`,
      paid: "The Maya of Yucatán, many of whom were killed or driven from their land.",
      stories: ["castewar"] },
    { id: "revolution", years: "1906 – 1920", title: "The Revolution",
      lede: "Under the long rule of Porfirio Díaz, land and mines passed to the rich and to foreign companies. In 1910 the country exploded.",
      body: `<p>In 1906 copper miners at Cananea struck against lower pay than their American co-workers, and the mine's owner called in Arizona Rangers. In 1911 Emiliano Zapata declared in the Plan of Ayala that the land, woods and waters taken from the villages must be returned. The Revolution lasted a decade and cost around a million lives, most of them civilians.[2] Article 27 of the 1917 constitution allowed land to be returned to villages as <em>ejidos</em>.</p>`,
      paid: "The miners of Cananea; the villages of Morelos; around a million dead, most of them civilians.[2]",
      stories: ["cananea", "ayala"] },
    { id: "state", years: "1920 – 1940", title: "The revolutionary state",
      lede: "The winners built a new state — and the poor kept pushing it to keep its promises.",
      body: `<p>In 1922 the tenants of Veracruz, led by sex workers and anarchists, went on rent strike. In 1929 the National Revolutionary Party was founded; renamed the PRI, it would rule until 2000.[3] President Lázaro Cárdenas redistributed large estates as ejidos and in 1938 nationalised the oil industry.[4]</p>`,
      paid: "Tenant leaders jailed and expelled; peasants who waited decades for land.",
      stories: ["veracruz1922"] },
    { id: "1968", years: "1968 – 1980s", title: "Tlatelolco and the Dirty War",
      lede: "As Mexico prepared to host the Olympics, the state turned its guns on its students.",
      body: `<p>On 2 October 1968 soldiers and secret agents opened fire on students gathered in the Plaza of the Three Cultures at Tlatelolco; for decades the government denied what had happened. Repression continued through the "Dirty War" of the 1970s. Out of the movements of the time came Mexico City's first gay pride march, in 1979.</p>`,
      paid: "The students of Tlatelolco; the disappeared of the Dirty War.",
      stories: ["tlatelolco", "mexico1979"] },
    { id: "now", years: "1991 – today", title: "Free trade, the Zapatistas and the disappeared",
      lede: "The end of land reform and the start of free trade brought a new rising.",
      body: `<p>In 1991 Congress amended Article 27, ending land reform.[5] On 1 January 1994, the day the North American Free Trade Agreement came into force, the Zapatistas rose in Chiapas. In 2000 the PRI lost the presidency for the first time.[3] In September 2014, 43 students from the Ayotzinapa teachers' college were abducted in Iguala and disappeared — one case among tens of thousands of people missing in the drug war.[6]</p>`,
      paid: "The victims of the massacre at Acteal in 1997; the 43 of Ayotzinapa and their families.",
      stories: ["zapatistas"] }
  ],
  memory: `<ul>
  <li>Every 2 October, marchers in Mexico City chant "2 de octubre no se olvida" — 2 October is not forgotten.</li>
  <li>The persistent campaigning of the parents of the 43 Ayotzinapa students has made the case a symbol of the tens of thousands of disappeared.[6]</li>
  <li>Zapata remains a hero claimed by both the state and its opponents.</li>
</ul>`,
  debates: `<ul>
  <li><strong>Whose revolution?</strong> Was the Revolution a peasant revolution, or a revolution taken over by northern generals and businessmen? Historians have argued over this for a century.[2]</li>
  <li><strong>The "perfect dictatorship":</strong> how did one party rule for 71 years while holding regular elections? In 1990 the Peruvian novelist Mario Vargas Llosa called it 'the perfect dictatorship'.[3]</li>
  <li><strong>Ayotzinapa:</strong> the official account of what happened to the 43 students has been rejected by independent investigators, and the case remains unresolved.[6]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Mexican War of Independence'.", "https://en.wikipedia.org/wiki/Mexican_War_of_Independence"],
    ["Wikipedia, 'Mexican Revolution'.", "https://en.wikipedia.org/wiki/Mexican_Revolution"],
    ["Wikipedia, 'Institutional Revolutionary Party'.", "https://en.wikipedia.org/wiki/Institutional_Revolutionary_Party"],
    ["Wikipedia, 'Lázaro Cárdenas'.", "https://en.wikipedia.org/wiki/L%C3%A1zaro_C%C3%A1rdenas"],
    ["Wikipedia, 'Land reform in Mexico'.", "https://en.wikipedia.org/wiki/Land_reform_in_Mexico"],
    ["Wikipedia, '2014 Iguala mass kidnapping'.", "https://en.wikipedia.org/wiki/2014_Iguala_mass_kidnapping"]
  ]
},
/* ================================================================== EGYPT */
{
  id: "egypt", country: "Egypt",
  title: "Egypt from below",
  teaser: "The first recorded strike, a twenty-year revolt against the Ptolemies, the Coptic rebels of the Delta marshes, ʻUrabi, the revolution of 1919, the textile women of Mahalla and the eighteen days of Tahrir — and the army that, again and again, took power in the people's name.",
  hero: "egypt1919",
  intro: `<p>Egypt is often pictured as timeless: pharaohs, pyramids and a patient people ruled from above for five thousand years. In fact Egypt has one of the longest records of protest anywhere, from the tomb-builders who downed tools in 1157 BCE to the millions in Tahrir Square. Again and again, though, those protests ended with power in the hands of soldiers.</p>`,
  told: [
    ["A timeless land of obedient subjects.", "The earliest strike in recorded history took place at Deir el-Medina around 1157 BCE, when the pharaoh's tomb-builders were not paid their grain."],
    ["The 1952 revolution was a revolution of the people.", "It began as a coup by army officers, the Free Officers, on 23 July 1952.[1] Within weeks a strike at the textile town of Kafr el-Dawwar ended with death sentences for two of its leaders.[4]"],
    ["2011 was the revolution that won.", "Mubarak fell — but in 2013 the army removed the elected president, and in a single day in August 2013 security forces killed at least 817 people clearing the sit-in at Rabaa Square, according to Human Rights Watch.[3]"]
  ],
  chapters: [
    { id: "ancient", years: "1157 – 186 BCE", title: "Strikes and revolts in ancient Egypt",
      lede: "The world's oldest state also left the oldest records of people refusing to obey it.",
      body: `<p>Around 1157 BCE the craftsmen who built the royal tombs in the Valley of the Kings stopped work and sat down behind the temples when their rations were eighteen days late. A thousand years later, under the Greek-speaking Ptolemies, Egyptians rose in the Great Theban Revolt, and two native pharaohs ruled from Thebes for twenty years.</p>`,
      paid: "The rebels of Thebes, whose leader was executed after their defeat.",
      stories: ["deirmedina", "thebanrevolt"] },
    { id: "caliphs", years: "749 – 832", title: "The Bashmurians",
      lede: "Under the caliphs, the Coptic Christians of the Delta marshes rose against crushing taxes.",
      body: `<p>In the reed marshes of the Nile Delta, the Bashmurians held out for decades, until in 832 the caliph al-Ma'mun came in person to crush them. Many men were executed, and women and children were deported or sold as slaves.</p>`,
      paid: "The people of the Bashmur, whose land was burned.",
      stories: ["bashmur"] },
    { id: "empire", years: "1879 – 1922", title: "ʻUrabi, the British and 1919",
      lede: "European debt control, then British occupation, provoked two great national movements.",
      body: `<p>Colonel Ahmed ʻUrabi, from a peasant family, demanded an elected government and an end to European control. Britain invaded in 1882 and stayed until 1956. In March 1919, when Britain exiled Saad Zaghlul, Egyptians of every class and faith rose in strikes and demonstrations, and women marched in public for the first time. In 1922 Britain declared Egypt independent — while keeping control of defence, the Suez Canal and Sudan.</p>`,
      paid: "The protesters killed by British troops in 1919; ʻUrabi, exiled to Ceylon.",
      stories: ["urabi", "egypt1919"] },
    { id: "officers", years: "1952 – 1977", title: "The officers' republic",
      lede: "In 1952 the army took power. It promised land, dignity and independence — and allowed no one else to organise.",
      body: `<p>The Free Officers abolished the monarchy, ended the British occupation and carried out sweeping land reform and industrialisation.[1] But independent organising was crushed, beginning with the strikers of Kafr el-Dawwar in 1952.[4] In January 1977, when President Sadat's government cut subsidies on basic foods, riots broke out in the big cities; the army restored order, and around 80 people were killed.[2]</p>`,
      paid: "Workers and political prisoners; those killed in the bread riots of 1977.[2]",
      stories: [] },
    { id: "revolution", years: "2006 – 2013", title: "Mahalla, Tahrir and after",
      lede: "Workers' strikes and a new generation online brought down Mubarak — and the army returned.",
      body: `<p>From December 2006 women textile workers at Mahalla started a wave of strikes; their call for a general strike on 6 April 2008 spread on Facebook. On 25 January 2011, young Egyptians called a protest on National Police Day; after eighteen days, Hosni Mubarak resigned. Mohamed Morsi of the Muslim Brotherhood was elected president in 2012. In July 2013 the army removed him, and in August it cleared the protest camps at Rabaa and al-Nahda.[3]</p>`,
      paid: "Those killed in the eighteen days of 2011; the hundreds killed at Rabaa in 2013; activists of every side imprisoned since.[3]",
      stories: ["mahalla2008", "tahrir2011"] }
  ],
  memory: `<ul>
  <li>The Free Officers claimed ʻUrabi as a forerunner of their revolution, and his name is on streets across Egypt.</li>
  <li>Human Rights Watch called the Rabaa killings one of the largest killings of demonstrators in a single day in recent history.[3]</li>
</ul>`,
  debates: `<ul>
  <li><strong>Coup or revolution?</strong> Was 1952 a coup that won popular support, or a revolution carried out by soldiers? And was July 2013 a second revolution, as its supporters say, or a coup?[1][3]</li>
  <li><strong>How many died at Rabaa?</strong> Estimates range from the health ministry's figure of 595 protesters to Human Rights Watch's 817 and the Muslim Brotherhood's 2,600.[3]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Egyptian revolution of 1952'.", "https://en.wikipedia.org/wiki/Egyptian_revolution_of_1952"],
    ["Wikipedia, '1977 Egyptian bread riots'.", "https://en.wikipedia.org/wiki/1977_Egyptian_bread_riots"],
    ["Wikipedia, 'August 2013 Rabaa massacre'.", "https://en.wikipedia.org/wiki/August_2013_Rabaa_massacre"],
    ["Wikipedia, 'Kafr El Dawwar'.", "https://en.wikipedia.org/wiki/Kafr_El_Dawwar"]
  ]
}
);
