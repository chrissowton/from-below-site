/* National stories, batch 7 (5 December 2026): Nigeria, Chile, the Philippines and Indonesia.
   Same format as data/nations.js. Facts are drawn from the stories on this site and from the sources listed. */
window.NATIONS = window.NATIONS || [];
window.NATIONS.push(
/* ================================================================== NIGERIA */
{
  id: "nigeria", country: "Nigeria",
  title: "Nigeria from below",
  teaser: "Women who 'sat on' a colonial chief, market women who unseated a king, railwaymen who stopped a colony, miners shot at Iva Valley, the Ogoni against Shell, and a generation that marched against police killers: Nigeria's story told by the people who pushed back.",
  hero: "aba",
  intro: `<p>Nigeria is often described through its oil, its coups and its civil war. All three matter. But the country's history is also one of extraordinary organising from below — much of it led by women — against colonial chiefs, kings, oil companies, generals and the police. Many of its victories were partial, and many of those who won them paid heavily.</p>`,
  told: [
    ["Nigeria was an ancient nation that won its freedom in 1960.", "Nigeria was made by Britain, which joined its northern and southern protectorates into one colony on 1 January 1914. It won independence on 1 October 1960.[1]"],
    ["Independence was won by a few great leaders.", "Women's wars, market women's revolts and general strikes kept colonial rule under pressure for decades. In 1945 some 200,000 workers in seventeen unions brought the colony to a halt."],
    ["Military rule kept the country together.", "The military annulled the 1993 presidential election, which unofficial results showed Moshood Abiola had won, and stayed in power until 1999.[2][1]"]
  ],
  chapters: [
    { id: "colonial", years: "1929 – 1949", title: "Against the colonial state",
      lede: "Women, workers and miners challenged British rule long before independence.",
      body: `<p>In 1929 tens of thousands of Igbo and Ibibio women rose against the warrant chiefs and the threat of taxes, using their own tradition of collective protest; the British called it the 'Aba riots', the women called it a war. In 1945 the railway workers led a six-week general strike. In 1947 the market women of Abeokuta, led by Funmilayo Ransome-Kuti, camped outside their king's palace until he left his throne. In 1949 police shot dead 21 striking coal miners at Enugu.</p>`,
      paid: "The more than fifty women shot by colonial troops in 1929; the 21 miners of Iva Valley.",
      stories: ["aba", "nigeria1945", "abeokuta", "enugu1949"] },
    { id: "war", years: "1960 – 1999", title: "Coups, civil war and the generals",
      lede: "Independence was followed by coups, a terrible civil war and decades of military rule.",
      body: `<p>Two military coups in 1966 were followed by massacres of Igbo in the north and the secession of Biafra. In the civil war of 1967–70 a blockade led to mass starvation: between 500,000 and 2 million Biafran civilians died.[3] In 1993 the military annulled an election and Sani Abacha took power.[2] When the Ogoni people campaigned peacefully against oil pollution, his regime hanged Ken Saro-Wiwa and eight others in 1995.</p>`,
      paid: "Biafra's starving civilians; the Ogoni, and the 'Ogoni Nine'.[3]",
      stories: ["ogoni"] },
    { id: "today", years: "1999 – today", title: "#EndSARS",
      lede: "Under civilian rule, a new generation organised online and in the streets.",
      body: `<p>In October 2020 young Nigerians took to the streets against a police squad that robbed, tortured and killed them. They organised without leaders and raised money online. On 20 October soldiers opened fire on protesters at the Lekki toll gate in Lagos; a Lagos panel later found that nine people were killed — a finding the federal government rejected.</p>`,
      paid: "The protesters killed at Lekki and elsewhere, and the victims of SARS.",
      stories: ["endsars2020"] }
  ],
  memory: `<ul>
  <li>In 2018 the government made 12 June, the date of the annulled 1993 election, Nigeria's Democracy Day.[4]</li>
  <li>The women's war of 1929 is remembered in Igbo as <em>Ogu Umunwanyi</em>, "the women's war".</li>
  <li>In 2026 the families of the Iva Valley miners won a judgment in the Enugu High Court ordering Britain to pay compensation.</li>
</ul>`,
  debates: `<ul>
  <li><strong>Biafra:</strong> was the starvation of Biafra's civilians a deliberate policy, an unavoidable consequence of war, or genocide? The question is still bitterly contested.[3]</li>
  <li><strong>Who won independence?</strong> Historians debate how much weight to give the nationalist politicians, and how much the strikes and women's movements that put pressure on colonial rule.</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Nigeria', on the amalgamation of 1914, independence, the coups of 1966 and the return to civilian rule in 1999.", "https://en.wikipedia.org/wiki/Nigeria"],
    ["Wikipedia, '1993 Nigerian presidential election'.", "https://en.wikipedia.org/wiki/1993_Nigerian_presidential_election"],
    ["Wikipedia, 'Nigerian Civil War'.", "https://en.wikipedia.org/wiki/Nigerian_Civil_War"],
    ["Wikipedia, 'Democracy Day (Nigeria)'.", "https://en.wikipedia.org/wiki/Democracy_Day_(Nigeria)"]
  ]
},
/* ================================================================== CHILE */
{
  id: "chile", country: "Chile",
  title: "Chile from below",
  teaser: "Mapuche warriors who destroyed seven Spanish cities, nitrate miners shot in a school, families who built their own neighbourhood, women who stitched the truth about a dictatorship, and teenagers who brought the dictator's laws down: Chile from below.",
  hero: "iquique",
  intro: `<p>Chile is often presented as Latin America's success story — stable, prosperous and, since 1990, democratic. That story leaves out a great deal: the Mapuche who held their land for three centuries, the workers massacred in the nitrate fields, the dictatorship of 1973–90 and its victims, and the young people who have kept asking whether the system the dictatorship left behind is fair.</p>`,
  told: [
    ["Chile was conquered by Spain.", "In 1598 the Mapuche killed the Spanish governor at Curalaba and destroyed every Spanish city south of the Biobío River. They kept their independence until the Chilean state occupied their land in 1883."],
    ["The dictatorship saved Chile from chaos.", "At least 3,200 people were killed or disappeared under Pinochet's regime, according to Chile's truth commissions; the state has officially recognised more than 36,000 survivors of torture and political imprisonment.[1]"],
    ["Pinochet handed back power.", "In 1988, 55% of voters rejected another eight years of Pinochet in a plebiscite, forcing the return of elections.[1]"]
  ],
  chapters: [
    { id: "mapuche", years: "1598 – 1883", title: "The Mapuche frontier",
      lede: "The Spanish empire could not conquer the south.",
      body: `<p>After the ambush at Curalaba in 1598, a general uprising destroyed or emptied all seven Spanish cities in Mapuche territory. The Biobío River became a frontier. The Mapuche kept their independence until the Chilean state occupied Araucanía in 1883.</p>`,
      paid: "The Mapuche, whose lands were taken after 1883.",
      stories: ["curalaba"] },
    { id: "nitrate", years: "1907 – 1973", title: "Nitrate, land and the people's hopes",
      lede: "Workers and the poor organised — and were met with bullets, and sometimes with success.",
      body: `<p>In December 1907 thousands of striking nitrate miners and their families were shot down in and around the Santa María School in Iquique. In 1957 some 1,200 families from a riverside shanty town seized an empty farm in Santiago and built the neighbourhood of La Victoria. In 1970 Chileans elected the socialist Salvador Allende president.[1]</p>`,
      paid: "The miners and their families killed at Iquique.",
      stories: ["iquique", "lavictoria1957"] },
    { id: "dictatorship", years: "1973 – 1990", title: "The dictatorship",
      lede: "A military coup, seventeen years of terror — and the people who resisted it.",
      body: `<p>On 11 September 1973 the armed forces overthrew Allende. The worst violence came in the first three months. At least 3,200 people were killed or disappeared, and tens of thousands were detained and tortured.[1] Poor women stitched scenes of disappearances and soup kitchens onto sacking; smuggled abroad, their arpilleras told the world. La Victoria became a centre of opposition. In the 1988 plebiscite Chileans voted No to Pinochet.[1]</p>`,
      paid: "The dead and the disappeared; the tens of thousands tortured; the priest André Jarlan, killed in La Victoria in 1984.",
      stories: ["arpilleras"] },
    { id: "democracy", years: "1990 – today", title: "The dictatorship's laws",
      lede: "Democracy came back — but much of the system the dictatorship built stayed.",
      body: `<p>In 2006 school students occupied their schools against an education law signed on Pinochet's last day in power; it was repealed in 2009. In 2019 a Metro fare rise set off a vast uprising against inequality. Chileans voted 78% to write a new constitution in 2020 — and in 2022 rejected the draft that was written.</p>`,
      paid: "The 29 people who died in the 2019 protests, and those who lost their eyes to police fire.",
      stories: ["penguins2006", "chile2019"] }
  ],
  memory: `<ul>
  <li>The Museum of Memory and Human Rights in Santiago, opened by President Bachelet in January 2010, documents the dictatorship's crimes.[2]</li>
  <li>La Victoria's streets are named after people and events from the struggles of working people.</li>
  <li>Arpilleras are now held in museums around the world.</li>
</ul>`,
  debates: `<ul>
  <li><strong>Pinochet's legacy:</strong> supporters credit the regime with the economic growth that followed; critics point to the killings, torture and inequality. Chileans remain divided.[1]</li>
  <li><strong>The constitution:</strong> why did Chileans vote overwhelmingly for a new constitution in 2020, then reject the draft in 2022? The argument is still going on.</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Military dictatorship of Chile', on the coup, the number of victims, the Rettig and Valech reports and the 1988 plebiscite.", "https://en.wikipedia.org/wiki/Military_dictatorship_of_Chile"],
    ["Wikipedia, 'Museum of Memory and Human Rights'.", "https://en.wikipedia.org/wiki/Museum_of_Memory_and_Human_Rights"]
  ]
},
/* ================================================================== PHILIPPINES */
{
  id: "philippines", country: "Philippines",
  title: "The Philippines from below",
  teaser: "A revolt that lasted 85 years, a widow who took command, a secret society that tore up its papers, students who marched on the palace, and two million people who stopped the tanks: the Philippines from below.",
  hero: "peoplepower",
  intro: `<p>The Philippines was ruled by Spain for more than three centuries, by the United States for nearly fifty years, and by Ferdinand Marcos for twenty. Each time, Filipinos resisted — from Bohol's mountains in the 1700s to the highway in Manila where, in 1986, unarmed crowds ended a dictatorship.</p>`,
  told: [
    ["The Filipinos accepted Spanish rule until the nationalists of the 1890s.", "Resistance ran through the whole colonial period. In Bohol, Dagohoy's followers held out for 85 years, from 1744 to 1829."],
    ["The United States freed the Philippines from Spain.", "In 1898 the United States took the Philippines from Spain and fought a war against Filipino independence. As many as 200,000 Filipino civilians died, most from famine and disease.[1]"],
    ["Martial law brought order.", "Under the Marcos dictatorship there were 3,257 known extrajudicial killings, 35,000 documented tortures and 70,000 incarcerations, according to human rights monitors.[2]"]
  ],
  chapters: [
    { id: "spain", years: "1744 – 1898", title: "Against Spain",
      lede: "Revolts against tribute, forced labour and foreign rule ran through the Spanish centuries.",
      body: `<p>In 1744 Francisco Dagohoy called Bohol to arms; his followers held the island's mountains until 1829. In 1763 Diego Silang rose in the Ilocos; when he was assassinated, his widow Gabriela took command. In 1892 Andrés Bonifacio founded the Katipunan, a secret society for independence. When it was discovered in 1896, its members tore up their identity papers and began the Philippine Revolution.</p>`,
      paid: "Gabriela Silang, hanged in Vigan in 1763; the rebels of Bohol; José Rizal, executed in 1896.",
      stories: ["dagohoy1744", "gabrielasilang", "katipunan"] },
    { id: "us", years: "1898 – 1946", title: "A new empire",
      lede: "Independence was snatched away by the United States.",
      body: `<p>In 1898 the United States took the Philippines from Spain and fought a war against the Filipino republic. Up to 250,000 Filipino civilians died, most from famine and disease, including a great cholera epidemic.[1] The Philippines became independent in 1946.</p>`,
      paid: "The Filipino civilians who died in the war against the United States.[1]",
      stories: [] },
    { id: "marcos", years: "1970 – 1986", title: "Marcos",
      lede: "Students marched, martial law followed, and in the end the people filled the streets.",
      body: `<p>In the First Quarter Storm of 1970, students, workers and the urban poor marched against President Ferdinand Marcos; four students were killed at Mendiola. In 1972 Marcos declared martial law.[2] After a fraudulent election in 1986, more than two million unarmed people filled the EDSA highway in Manila to protect rebel soldiers, and Marcos fled.</p>`,
      paid: "The thousands killed, tortured and disappeared under martial law.[2]",
      stories: ["fqs1970", "peoplepower"] }
  ],
  memory: `<ul>
  <li>The Bantayog ng mga Bayani in Quezon City honours the martyrs and heroes of the struggle against the Marcos dictatorship.[3]</li>
  <li>The women's organisation GABRIELA, founded in 1984 under Marcos, is named after Gabriela Silang.</li>
  <li>The anniversary of the EDSA revolution, 25 February, is commemorated each year.</li>
</ul>`,
  debates: `<ul>
  <li><strong>Remembering Marcos:</strong> in 2022 the dictator's son, Ferdinand Marcos Jr., was elected president. Supporters remember martial law as a time of order and building; its victims and historians point to the killings, torture and plunder.[2]</li>
  <li><strong>The American war:</strong> estimates of the Filipino dead range from about 200,000 to as many as a million.[1]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Philippine–American War', on the war and the civilian death toll.", "https://en.wikipedia.org/wiki/Philippine%E2%80%93American_War"],
    ["Wikipedia, 'Martial law under Ferdinand Marcos', on the human rights record of the dictatorship.", "https://en.wikipedia.org/wiki/Martial_law_under_Ferdinand_Marcos"],
    ["Wikipedia, 'Bantayog ng mga Bayani'.", "https://en.wikipedia.org/wiki/Bantayog_ng_mga_Bayani"]
  ]
},
/* ================================================================== INDONESIA */
{
  id: "indonesia", country: "Indonesia",
  title: "Indonesia from below",
  teaser: "A prince's holy war, peasants who refused the tax but never fought, the youths who tore the blue from a Dutch flag, students who brought down Suharto, and women who set their feet in cement: Indonesia from below.",
  hero: "surabaya",
  intro: `<p>Indonesia is the world's fourth most populous country, yet its history is little known outside it. It was built by Dutch colonialism, won by revolution, and then ruled for 32 years by a general who came to power over a mountain of bodies. Through all of it, Javanese peasants, young revolutionaries, students and farmers found their own ways to say no.</p>`,
  told: [
    ["The Dutch brought order and prosperity to the Indies.", "From 1830 the Dutch forced Javanese peasants to grow export crops; the system brought the Netherlands enormous wealth and has been linked to famines in the 1840s, when cash crops replaced rice.[1]"],
    ["Indonesia was given its independence in 1949.", "Indonesia declared independence in 1945 and fought four years for it. The Netherlands transferred sovereignty at the end of 1949 under heavy international pressure.[2]"],
    ["Suharto saved Indonesia from communism.", "In the killings of 1965–66 that brought Suharto to power, at least 500,000 to 1 million people were killed, according to the most widely published estimates.[3]"]
  ],
  chapters: [
    { id: "dutch", years: "1825 – 1907", title: "Against the Dutch",
      lede: "A prince's war and a peasants' refusal.",
      body: `<p>In 1825 Prince Diponegoro led peasants and religious teachers in a five-year war against Dutch rule; at least 200,000 Javanese civilians died. After it, the Dutch imposed the Cultivation System, forcing peasants to grow export crops.[1] Around 1890 a peasant called Samin Surosentiko taught a very different resistance: refuse the tax, keep cutting the teak, never fight, never lie.</p>`,
      paid: "The Javanese who died in the Java War, and in the famines of the 1840s.[1]",
      stories: ["javawar", "samin1890"] },
    { id: "revolution", years: "1945 – 1949", title: "Revolution",
      lede: "Independence was declared — and then had to be fought for.",
      body: `<p>Weeks after independence was declared in August 1945, the youths of Surabaya tore the blue stripe from a Dutch flag and then fought British and Indian troops street by street. They lost the city but convinced the world that the Republic had real support. After four years of war, the Dutch handed over sovereignty at the end of 1949.[2]</p>`,
      paid: "The fighters and civilians killed in Surabaya; the victims of Dutch war crimes, not officially recognised until 2015.[2]",
      stories: ["surabaya"] },
    { id: "suharto", years: "1965 – 1998", title: "Suharto",
      lede: "A dictatorship born in mass murder, and brought down by students.",
      body: `<p>In 1965–66, army units and local vigilantes killed actual and alleged members of the Communist Party, and many others, across Java, Bali and Sumatra.[3] General Suharto ruled for 32 years. In 1998, after the Asian financial crisis, students rose against him; four were shot dead at Trisakti University, riots killed more than a thousand, and Suharto resigned.</p>`,
      paid: "The hundreds of thousands killed in 1965–66; the Trisakti students; the Chinese Indonesians targeted in the riots of May 1998.[3]",
      stories: ["reformasi1998"] },
    { id: "today", years: "1998 – today", title: "Land and water",
      lede: "In the democracy that followed, farmers defended their land.",
      body: `<p>When a state cement company set out to quarry the limestone hills that feed their springs, women farmers from the Kendeng mountains — some of them followers of Samin's teaching — sat outside the presidential palace with their feet set in cement.</p>`,
      paid: "The farmers of Kendeng, whose fight against the quarry goes on.",
      stories: ["kendeng2016"] }
  ],
  memory: `<ul>
  <li>10 November, the day the British began their assault on Surabaya in 1945, is celebrated every year in Indonesia as Heroes' Day.[4]</li>
  <li>Joshua Oppenheimer's documentaries <em>The Act of Killing</em> (2012) and <em>The Look of Silence</em> (2014) confronted the killers and the families of the killed.[3]</li>
</ul>`,
  debates: `<ul>
  <li><strong>1965:</strong> was it a politicide, a genocide, or — as the Suharto regime presented it — the crushing of a nationwide communist conspiracy? In January 2024 President Joko Widodo acknowledged that human rights violations had been committed, the second president to do so.[3]</li>
  <li><strong>Colonial violence:</strong> how should the Netherlands account for the violence of 1945–49? A Dutch court held the state responsible for war crimes in 2015.[2]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Cultivation System'.", "https://en.wikipedia.org/wiki/Cultivation_System"],
    ["Wikipedia, 'Indonesian National Revolution'.", "https://en.wikipedia.org/wiki/Indonesian_National_Revolution"],
    ["Wikipedia, 'Indonesian mass killings of 1965–66'.", "https://en.wikipedia.org/wiki/Indonesian_mass_killings_of_1965%E2%80%9366"],
    ["Wikipedia, 'Battle of Surabaya'.", "https://en.wikipedia.org/wiki/Battle_of_Surabaya"]
  ]
}
);
