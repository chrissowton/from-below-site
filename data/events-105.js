/* New stories, 5 December 2026 (batch 16): the Nigerian general strike of 1945, the Iva Valley shooting at Enugu in 1949,
   the Dagohoy rebellion in Bohol (1744–1829), Chile's 'Penguin Revolution' of 2006, Chile's estallido social of 2019,
   and the Polish protests of June 1976 that gave birth to KOR.
   Written from the cited sources, with figures checked against them. */
window.EVENTS.push(
/* ------------------------------------------------------------------ NIGERIA 1945 */
{
  id: "nigeria1945",
  title: "The Nigerian General Strike of 1945",
  place: "Lagos and across Nigeria",
  date: "22 June – 4 August 1945",
  year: 1945, lat: 6.455, lon: 3.394, theme: "labour",
  teaser: "Railway workers announced it by blowing their train whistles at midnight. For six weeks some 200,000 workers in seventeen unions brought colonial Nigeria to a halt — the first general strike in its history.",
  hero: "ngImoudu",
  background: `
<p>Britain ruled Nigeria as a colony from 1914 to 1960. During the Second World War, which Nigeria was drawn into, prices rose sharply while wages stood still, and many workers felt overworked in the service of the war effort. Government attempts to control prices largely failed.[1]</p>
<ul>
  <li><strong>The demand:</strong> on 22 March 1945 the Joint Executive of Government Technical Workers asked for a higher minimum wage. On 2 May the government said no.[1]</li>
  <li><strong>The deadline:</strong> the workers warned that if their demands were not met by 21 June they would "seek their own remedy with due regard to law and order on the one hand and starvation on the other".[1]</li>
  <li><strong>A release that backfired:</strong> to calm things down, the government freed the labour leader Michael Imoudu, in prison since 1943, and offered a small wage rise. The workers rejected it — and Imoudu became a leader of the strike.[1]</li>
</ul>`,
  people: [
    { n: "Michael Imoudu", r: "Railway union leader, released from prison weeks before the strike, who became its best-known leader." },
    { n: "Nnamdi Azikiwe", r: "Nationalist journalist and politician, who became known for championing the strikers' cause." },
    { n: "T. O. Okpareke", r: "A strike leader in eastern Nigeria, who won so much public support that goods were sold to strikers cheaply." },
    { n: "The railway workers", r: "Who spearheaded the strike from Lagos." }
  ],
  happened: `
<p>The strike began on 22 June 1945. In Lagos, railway workers announced it by blowing train whistles at midnight.[1]</p>
<ul>
  <li><strong>Spreading:</strong> led by the railway workers, the strike spread from Lagos across the colony, run on the ground by local labour leaders. It grew to some 200,000 workers in seventeen unions.[1]</li>
  <li><strong>Support:</strong> nationalists including Herbert Macaulay, Nnamdi Azikiwe, Adunni Oluwole and Obafemi Awolowo backed the strikers. In the east, traders sold goods to strikers at low prices and many did not have to pay rent; in the north, strikers raised funds door to door.[1]</li>
  <li><strong>A country on foot:</strong> most transport between towns shut down, leaving bicycles and walking as the most practical way to travel.[1]</li>
  <li><strong>Divisions:</strong> not all workers joined — some thought the strike unconstitutional — and some strikers attacked those who carried on working.[1]</li>
  <li><strong>Threats:</strong> the government spread propaganda and warned that anyone still on strike in August would be sacked. The strike went on.[1]</li>
</ul>
<p>By late July the strikers were increasingly divided. On 3 August a compromise was reached: the strike would end, lawsuits against strikers would be dropped, and no one would be sacked.[1]</p>`,
  voices: [{ q: "…the workers of Nigeria shall proceed to seek their own remedy with due regard to law and order on the one hand and starvation on the other.", who: "Statement by Nigeria's government technical workers", when: "May 1945", src: ["Wikipedia, '1945 Nigerian general strike'", "https://en.wikipedia.org/wiki/1945_Nigerian_general_strike"] }],
  gallery: [],
  sources: [
    ["Wikipedia, '1945 Nigerian general strike', on the background, the course of the strike, the settlement and its impact.", "https://en.wikipedia.org/wiki/1945_Nigerian_general_strike"],
    ["Saint Ekpali, 'In 1949 Britain killed 21 miners in Nigeria. Their families are still seeking justice', openDemocracy (2026), on the Enugu miners' part in the strike.", "https://www.opendemocracy.net/en/in-1949-britain-killed-21-miners-in-nigeria-their-families-are-still-seeking-justice/"]
  ],
  next: `
<ul>
  <li><strong>Higher wages:</strong> a commission set up in September raised workers' wages in 1946.[1]</li>
  <li><strong>A lockout in Enugu:</strong> the coal miners of Enugu joined the strike; the colonial authorities locked them out, fearing they would take control of the coal. The bitterness fed the dispute that ended in the shooting of 1949.[2]</li>
  <li><strong>Nineteen years:</strong> Nigeria did not see another general strike until 1964.[1]</li>
</ul>`,
  why: `
<p>The strike became a focal point for criticism of British rule, and has been called a "turning point" in Nigerian labour relations.[1]</p>
<ul>
  <li>It joined the cause of wages to the cause of independence — and made Azikiwe a national figure as the strikers' champion.[1]</li>
</ul>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Victory or compromise?</strong> The strike ended in a compromise with no immediate rise; the higher wages came a year later through a commission. One historian's verdict was that its main legacy was "the need for mutual sobriety".[1]</li>
  <li><strong>Labour or nationalism?</strong> Was this a workers' strike about wages, or an early battle for independence? Nationalist leaders backed it, and it became a focal point for criticism of British rule.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Much of what we know comes from colonial government records and from the nationalist press of the time, which took the strikers' side.</li>
</ul>`,
  memory: `
<ul>
  <li>The playwright Hubert Ogunde wrote an opera, <em>Strike and Hunger</em>, inspired by the strike.[1]</li>
</ul>`,
  questions: [
    "Why did the government's release of Michael Imoudu make the strike more likely, not less?",
    "How did people who were not on strike help the strikers?",
    "Was the strike about wages, about independence, or both?",
    "Why might a general strike be harder to hold together than a strike in one workplace?"
  ],
  similar: [{ id: "enugu1949" }, { id: "dakarniger" }, { id: "mombasa1947" }, { id: "copperbelt1935" }],
  more: [
    ["online", "Wikipedia: 1945 Nigerian general strike", "https://en.wikipedia.org/wiki/1945_Nigerian_general_strike"]
  ]
},
/* ------------------------------------------------------------------ ENUGU 1949 */
{
  id: "enugu1949",
  title: "The Iva Valley Shooting: Enugu, 1949",
  place: "Iva Valley Coal Mine, Enugu, Nigeria",
  date: "18 November 1949",
  year: 1949, lat: 6.47, lon: 7.47, theme: "labour",
  teaser: "Coal miners at Enugu, forbidden to strike, slowed down instead — and then occupied their mine. A British police officer ordered his men to open fire. Twenty-one miners died, and the shooting became a rallying cry for Nigerian independence.",
  hero: "ngIva",
  background: `
<p>Enugu, in eastern Nigeria, grew up around its coal mines, owned by the British-run Enugu Colliery. In 1948 some 6,000 miners worked there.[1]</p>
<ul>
  <li><strong>Conditions:</strong> under colonial rule, working conditions were harsh, with physical punishment, humiliation and irregular payment of money owed to workers.[1]</li>
  <li><strong>Arrears:</strong> by late 1949 the miners believed large sums of back pay were owed to them and were being withheld by management — a belief encouraged by the nationalist "Zikist" press, named for Nnamdi Azikiwe.[1]</li>
  <li><strong>An old grievance:</strong> four years earlier the miners had joined the general strike of 1945, and the authorities had locked them out.[3]</li>
</ul>`,
  people: [
    { n: "The miners of Iva Valley", r: "Hewers, tubmen and others, who slowed down and then occupied their mine." },
    { n: "Isaiah Okwudili Ojiyi", r: "Union general secretary who, according to one account, taught the miners a go-slow because striking was illegal." },
    { n: "F. S. Philip", r: "The British Superintendent of Police who ordered the shooting." }
  ],
  happened: `
<p>In November 1949 the miners began a "go-slow", cutting production sharply. One account says it was modelled on the British miners' "ca'canny", taught in Igbo as <em>welu nwayo</em>.[3][4]</p>
<ul>
  <li><strong>Occupation:</strong> when men were sacked, the miners occupied and picketed the mine so that management could not lock them out. They were unarmed.[3][4]</li>
  <li><strong>The explosives:</strong> police were sent to remove the mine's explosives.[4]</li>
  <li><strong>The shooting:</strong> on 18 November 1949, Superintendent F. S. Philip, commanding British and Nigerian police officers, ordered his men to fire on the unarmed miners. Twenty-one were killed and 51 wounded.[1][2]</li>
</ul>
<p>According to one account, a wounded blacksmith told Philip, "I surrender, take me to hospital," and Philip answered, "I don't care."[4]</p>`,
  voices: [{ q: "I surrender, take me to hospital.", who: "Emmanuel Okafor, a wounded miner, according to an account of the shooting", when: "18 November 1949", src: ["libcom.org, 'The Iva Valley miners strike and massacre at Enugu colliery, 1949'", "https://libcom.org/history/iva-valley-miners-strike-massacre-enugu-colliery-1949"] }],
  gallery: [],
  sources: [
    ["Wikipedia, '1949 Enugu Colliery Massacre', on the background, the shooting and the aftermath.", "https://en.wikipedia.org/wiki/1949_Enugu_Colliery_Massacre"],
    ["JURIST, 'Nigeria court orders UK to pay reparations for deaths of 21 coal miners' (February 2026).", "https://www.jurist.org/news/2026/02/nigeria-court-orders-uk-to-pay-reparations-for-deaths-of-21-coal-miners/"],
    ["Saint Ekpali, 'In 1949 Britain killed 21 miners in Nigeria. Their families are still seeking justice', openDemocracy (2026).", "https://www.opendemocracy.net/en/in-1949-britain-killed-21-miners-in-nigeria-their-families-are-still-seeking-justice/"],
    ["libcom.org, 'The Iva Valley miners strike and massacre at Enugu colliery, 1949' — a sympathetic labour-history account, drawing on Agwu Akpala's study in the Journal of the Historical Society of Nigeria (1965).", "https://libcom.org/history/iva-valley-miners-strike-massacre-enugu-colliery-1949"],
    ["Hansard, House of Commons debate, 'Enugu Colliery, Nigeria (Disturbance)', 23 November 1949.", "https://api.parliament.uk/historic-hansard/commons/1949/nov/23/enugu-colliery-nigeria-disturbance"],
    ["The Guardian (Nigeria), 'The Iva Valley massacre and Iva Valley books'.", "https://guardian.ng/?p=2434049"]
  ],
  next: `
<ul>
  <li><strong>Inquiry:</strong> the colonial government set up a commission of inquiry under Sir William Fitzgerald. In the House of Commons, MPs demanded that miners sit on it so that it would not become "a whitewashing commission".[5]</li>
  <li><strong>A national cause:</strong> nationalist groups used the shooting to press for independence. Unions formed a National Emergency Committee, which spread the news across Nigeria and organised anti-colonial demonstrations.[1]</li>
  <li><strong>London:</strong> on 5 December 1949 a rally in Trafalgar Square protested against the shooting.[3]</li>
  <li><strong>Judgment, 2026:</strong> in February 2026 the Enugu High Court ordered the British government to pay £20 million to the family of each of the 21 victims and to publish a formal apology.[2]</li>
</ul>`,
  why: `
<p>The shooting fuelled nationalist anger across Nigeria, especially in the east, and the movement for independence, which came in 1960.[1]</p>
<ul>
  <li>Seventy-seven years later, the families were still in court — a reminder that colonial violence is not only history.[2][3]</li>
</ul>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Why did the police fire?</strong> Accounts sympathetic to the miners say the officer, who spoke neither Igbo nor Hausa, misread their singing and dancing as a threat. A commission of inquiry was set up to establish what had happened.[4][5]</li>
  <li><strong>Can Britain be held liable?</strong> The 2026 judgment raised the question of whether a former colonial power can be made to pay for killings in its colonies; the British government had not responded when it was reported.[2]</li>
</ul>`,
  evidence: `
<ul>
  <li>The records of the commission of inquiry, Hansard debates and the nationalist press of 1949 are the main sources. Accounts written from the miners' side, such as the one quoted here, draw on later research and oral testimony.</li>
</ul>`,
  memory: `
<ul>
  <li>A bookshop selling labour books to Nigerian workers was named Iva Valley Books in memory of the miners.[6]</li>
</ul>`,
  questions: [
    "Why might a 'go-slow' have seemed safer than a strike?",
    "Why did the miners occupy the mine rather than walk out?",
    "How did a shooting at one mine become a national cause?",
    "Should a former colonial power pay compensation for killings in its colonies? What are the arguments on each side?"
  ],
  similar: [{ id: "nigeria1945" }, { id: "pidjiguiti" }, { id: "iquique" }, { id: "copperbelt1935" }],
  more: [
    ["online", "Wikipedia: 1949 Enugu Colliery Massacre", "https://en.wikipedia.org/wiki/1949_Enugu_Colliery_Massacre"],
    ["online", "Hansard, 23 November 1949: Enugu Colliery", "https://api.parliament.uk/historic-hansard/commons/1949/nov/23/enugu-colliery-nigeria-disturbance"]
  ]
},
/* ------------------------------------------------------------------ DAGOHOY */
{
  id: "dagohoy1744",
  title: "Dagohoy: Bohol's Eighty-Five-Year Revolt",
  place: "Bohol, Philippines",
  date: "24 January 1744 – 31 August 1829",
  year: 1744, lat: 9.95, lon: 124.2, theme: "freedom",
  teaser: "When a Spanish priest refused to bury his brother, Francisco Dagohoy called Bohol to arms. His followers held the island's mountains for 85 years — the longest revolt in Philippine history — outlasting twenty Spanish governors-general.",
  hero: "phDagohoyMarker",
  background: `
<p>In the eighteenth century Bohol, an island in the central Philippines, was ruled by Spain, with Jesuit priests in charge of its parishes.[1]</p>
<ul>
  <li><strong>Burdens:</strong> like most revolts of the time, this one grew out of forced labour (<em>polo y servicios</em>), compulsory sales of produce to the government (<em>bandala</em>), excessive taxes and tribute.[1]</li>
  <li><strong>An earlier rising:</strong> Bohol had already seen the Tamblot uprising of 1621, led by a native priest — a religious revolt. Dagohoy's would be different.[1]</li>
</ul>`,
  people: [
    { n: "Francisco Dagohoy (Francisco Sendrijas)", r: "A Boholano who called the island to arms in 1744. He probably died before the revolt ended, of old age or illness." },
    { n: "Sagarino", r: "Dagohoy's brother, a constable, whose refused burial sparked the revolt." },
    { n: "Gaspar Morales", r: "The Jesuit priest of Inabanga who refused to bury Sagarino." },
    { n: "Manuel Sanz", r: "The Spanish captain who finally defeated the rebels in 1829." }
  ],
  happened: `
<p>In 1744 the Jesuit curate of Inabanga, Gaspar Morales, ordered Dagohoy's brother Sagarino, a constable, to capture a fugitive. The fugitive killed him. Morales refused Sagarino a Christian burial because he had died in a duel, which the Church banned.[1]</p>
<ul>
  <li><strong>The rising:</strong> Dagohoy called the people to arms. The signal was the killing of the Italian Jesuit Giuseppe Lamberti, curate of Jagna, on 24 January 1744. The rebellion swept the island, and Morales too was killed.[1]</li>
  <li><strong>A free government:</strong> Dagohoy defeated the forces sent against him and set up an independent government in the mountains of Bohol. His followers grew from about 3,000 to some 20,000.[1]</li>
  <li><strong>Eighty-five years:</strong> twenty Spanish governors-general tried and failed to end the revolt. Dagohoy's followers fought on long after his death.[1][2]</li>
  <li><strong>The end:</strong> in 1827 a force of 2,200 troops invaded Bohol but could not crush the rebels. From April 1828 Captain Manuel Sanz fought a year of hard campaigning, and Spanish rule was restored on 31 August 1829.[1][2]</li>
</ul>`,
  gallery: ["phDagohoy"],
  sources: [
    ["Wikipedia, 'Dagohoy rebellion', on the causes, the course and the end of the revolt.", "https://en.wikipedia.org/wiki/Dagohoy_rebellion"],
    ["EBSCO Research Starters, 'Dagohoy Rebellion', on the final campaign and the pardon of the survivors.", "https://www.ebsco.com/research-starters/history/dagohoy-rebellion"],
    ["Wikipedia, 'Francisco Dagohoy'.", "https://en.wikipedia.org/wiki/Francisco_Dagohoy"]
  ],
  next: `
<ul>
  <li><strong>Pardon and resettlement:</strong> some 19,000 surviving rebels were pardoned and moved to new lowland villages, which became towns such as Batuan, Bilar and Catigbian.[2][1]</li>
  <li><strong>Atrocities:</strong> during the final campaign, a civil governor of Cebu reported abuses by the Spanish military, backed by the testimony of friars.[1]</li>
  <li><strong>An example:</strong> Dagohoy's long success inspired other risings across the colony.[2]</li>
</ul>`,
  why: `
<p>For 85 years, a whole island held out against an empire. The Dagohoy rebellion is remembered as the longest revolt in Philippine history.[1][3]</p>
<ul>
  <li>It shows that resistance to Spanish rule was not only the work of nineteenth-century nationalists — it ran through the colony's whole history.</li>
</ul>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>How much do we really know?</strong> Little is known of Dagohoy's life, and many popular stories about him — such as escaping the Spaniards through an underwater cave — are legends. Even the date of his death is uncertain.[1][3]</li>
  <li><strong>Religion or tribute?</strong> The spark was a refused burial, but historians stress the burdens of forced labour and taxes underneath.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Most of the written record comes from Spanish officials and priests. Boholano memory of the revolt was passed down in local tradition.</li>
</ul>`,
  memory: `
<ul>
  <li>Schools in Bohol are named after him, and a national historical marker stands at the Dagohoy monument in Danao.[3]</li>
  <li>The revolt appears on Bohol's provincial flag.[1]</li>
</ul>`,
  questions: [
    "Why might a refused burial spark a revolt, when forced labour and taxes had not?",
    "How could rebels hold out for 85 years against an empire?",
    "Why did Spain pardon the survivors rather than punish them?",
    "What can we trust in stories about a leader we know so little about?"
  ],
  similar: [{ id: "gabrielasilang" }, { id: "palmares" }, { id: "nanny" }, { id: "tupacamaru" }],
  more: [
    ["online", "Wikipedia: Dagohoy rebellion", "https://en.wikipedia.org/wiki/Dagohoy_rebellion"]
  ]
},
/* ------------------------------------------------------------------ PENGUINS 2006 */
{
  id: "penguins2006",
  title: "The Penguin Revolution: Chile's School Students, 2006",
  place: "Santiago and cities across Chile",
  date: "April – June 2006",
  year: 2006, lat: -33.443, lon: -70.654, theme: "civil",
  teaser: "They were nicknamed 'penguins' for their black-and-white school uniforms. In 2006 Chile's secondary-school students occupied their schools and called a national strike against an education law Pinochet had signed on his last day in power. At the peak, 790,000 joined.",
  hero: "clLoce",
  background: `
<p>On 10 March 1990, the last day of General Pinochet's dictatorship, a new education law came into force: the Organic Constitutional Law of Teaching, known as the LOCE.[1]</p>
<ul>
  <li><strong>Hands off:</strong> critics said the LOCE reduced the state to a regulator, handing responsibility for education to private and municipal bodies and leaving students, parents and teachers with less say.[1]</li>
  <li><strong>Unequal:</strong> critics said the system left poorer pupils in under-funded state schools, in one of the most unequal countries in the world.[1][3]</li>
  <li><strong>Unchanged:</strong> despite criticism from students, teachers and even the governing coalition, the LOCE had survived sixteen years of democracy almost untouched.[1]</li>
</ul>`,
  people: [
    { n: "The secondary-school students", r: "The 'penguins', organised in school assemblies and in ACES, the Coordinating Assembly of Secondary Students." },
    { n: "Michelle Bachelet", r: "President of Chile, who had taken office weeks earlier." },
    { n: "Martín Zilic", r: "Education minister, who refused to negotiate while schools were occupied." }
  ],
  happened: `
<p>On 25 April 2006 students in Lota took over their school, which flooded every year in the rains. The next day, after news of higher university entrance-test fees and limits on student bus passes, students in Santiago marched along the Alameda.[1]</p>
<ul>
  <li><strong>Arrests:</strong> on May Day, 1,024 students were arrested across the country.[1]</li>
  <li><strong>Occupations:</strong> on the night of 19 May students occupied the Instituto Nacional and the Liceo de Aplicación, demanding the end of the LOCE and of municipal control of schools. Occupations spread to schools across Santiago — including the girls' school Bachelet herself had attended — and to Arica, Valparaíso and Concepción.[1]</li>
  <li><strong>Peaceful:</strong> the occupations were peaceful, but the minister refused to negotiate while they continued.[1]</li>
  <li><strong>National strike:</strong> on 30 May, 790,000 students joined strikes and protests across the country — Chile's largest student demonstration in three decades. More than 400 schools stopped all classes.[1]</li>
</ul>
<p>On 1 June Bachelet announced measures on television that met most of the students' short-term demands, and a 73-member advisory council on education, with six seats for school students. On 9 June the students called off their strikes and occupations.[1]</p>`,
  voices: [{ q: "La LOCE es loser.", who: "Banner on the occupied Liceo Carmela Carvajal", when: "2006", src: ["Wikimedia Commons, 'La LOCE es loser.jpg'", "https://commons.wikimedia.org/wiki/File:La_LOCE_es_loser.jpg"] }],
  gallery: ["clPinguino", "clToma"],
  sources: [
    ["Wikipedia, '2006 student protests in Chile', on the LOCE, the occupations, the strike and the government's response.", "https://en.wikipedia.org/wiki/2006_student_protests_in_Chile"],
    ["Biblioteca del Congreso Nacional de Chile, 'Ley 20.370: Establece la Ley General de Educación' (2009).", "https://www.bcn.cl/leychile/navegar?idNorma=1006043"],
    ["Wikipedia, '2011–2013 Chilean student protests'.", "https://en.wikipedia.org/wiki/2011%E2%80%932013_Chilean_student_protests"]
  ],
  next: `
<ul>
  <li><strong>A new law:</strong> in August 2009 Bachelet signed the General Education Law, which repealed the LOCE for primary and secondary schools.[2]</li>
  <li><strong>Unfinished:</strong> students marched again in August 2006 against the slow pace of reform. The much larger student protests of 2011 traced their roots to the 'Penguin Revolution'.[1][3]</li>
</ul>`,
  why: `
<p>Teenagers who could not yet vote forced the first political crisis of Bachelet's presidency, and made the dictatorship's education system a national issue.[1]</p>
<ul>
  <li>Their movement began a decade of student protest that reshaped Chilean politics.[3]</li>
</ul>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Did they win?</strong> The LOCE was repealed — but Bachelet later said the right-wing opposition had stopped her government from ending profit-making in education, and students marched again in 2011.[2][3]</li>
  <li><strong>Occupations and violence:</strong> the government condemned the violence at some marches; the students pointed out that their occupations were peaceful.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>The movement was recorded in student photographs and banners, many now on Wikimedia Commons, as well as in the press and government statements of the time.</li>
</ul>`,
  memory: `
<ul>
  <li>The student movement of 2011 saw itself as the heir of the 'penguins' of 2006.[3]</li>
</ul>`,
  questions: [
    "Why did a law from the last day of the dictatorship become the target?",
    "Why might school occupations work better than street marches?",
    "Why do you think the government refused to talk while schools were occupied?",
    "Did the students win? What would winning have looked like?"
  ],
  similar: [{ id: "chile2019" }, { id: "soweto" }, { id: "mcgill1969" }, { id: "fqs1970" }],
  more: [
    ["online", "Wikipedia: 2006 student protests in Chile", "https://en.wikipedia.org/wiki/2006_student_protests_in_Chile"]
  ]
},
/* ------------------------------------------------------------------ CHILE 2019 */
{
  id: "chile2019",
  title: "Chile's Estallido Social, 2019",
  place: "Santiago and cities across Chile",
  date: "18 October 2019 – March 2020",
  year: 2019, lat: -33.437, lon: -70.634, theme: "civil",
  teaser: "It began with school students jumping the Metro barriers over a 30-peso fare rise. Within a week, 1.2 million people filled the streets of Santiago — and they won a vote on a new constitution.",
  hero: "clDrone",
  background: `
<p>Chile had been politically stable since the end of the dictatorship in 1990. But anger over the cost of living and inequality had been building.[1]</p>
<ul>
  <li><strong>The fare:</strong> on 1 October 2019 a panel of experts raised Santiago Metro fares at peak hours by 30 pesos, about 4%. Public transport already cost the average person 13.8% of the minimum wage.[1]</li>
  <li><strong>The deeper grievances:</strong> the cost of living, unemployment among graduates, privatisation, scandals among the powerful, and inequality.[1]</li>
</ul>`,
  people: [
    { n: "The secondary-school students", r: "Who started the mass fare-dodging." },
    { n: "Sebastián Piñera", r: "President of Chile, who declared a state of emergency." },
    { n: "Gabriel Boric", r: "A former student leader who helped negotiate the constitutional agreement, and was elected president in 2021." }
  ],
  happened: `
<p>The protests began as a coordinated campaign of fare-dodging by secondary-school students, who took over Santiago's main Metro stations.[1]</p>
<ul>
  <li><strong>18 October:</strong> violence escalated. Many Metro stations were attacked and burned — 81 suffered major damage — and the whole network was closed. President Piñera declared a state of emergency and sent the army onto the streets; a curfew followed.[1]</li>
  <li><strong>Spreading:</strong> protests and riots spread to Concepción, Valparaíso and other cities, with widespread looting.[1]</li>
  <li><strong>The biggest march:</strong> on 25 October more than 1.2 million people marched in Santiago against inequality — "the biggest march of Chile".[1]</li>
  <li><strong>The cost:</strong> by 28 December, 29 people had died, nearly 2,500 had been injured and 2,840 arrested. Human rights organisations received reports of serious abuses by the security forces, including eye injuries, torture and sexual assault.[1]</li>
</ul>
<p>On 15 November, Congress agreed to hold a referendum on writing a new constitution.[1]</p>`,
  voices: [{ q: "Hasta que la dignidad se haga costumbre.", who: "'Until dignity becomes a habit' — a slogan of the protests", when: "2019", src: ["Wikimedia Commons, 'Hasta que la dignidad se haga costumbre.jpg'", "https://commons.wikimedia.org/wiki/File:Hasta_que_la_dignidad_se_haga_costumbre.jpg"] }],
  gallery: ["clMarcha"],
  sources: [
    ["Wikipedia, 'Estallido social' (2019–2022 Chilean protests), on the causes, the protests, the casualties and the constitutional process.", "https://en.wikipedia.org/wiki/Estallido_social"]
  ],
  next: `
<ul>
  <li><strong>A new constitution?</strong> On 25 October 2020, 78% of voters chose to write a new constitution, and in May 2021 Chileans elected the 155-member convention to draft it.[1]</li>
  <li><strong>A new president:</strong> in December 2021 Gabriel Boric, a former student leader, was elected president with almost 56% of the vote.[1]</li>
  <li><strong>Rejected:</strong> on 4 September 2022 voters rejected the convention's draft constitution by 62% to 38%.[1]</li>
  <li><strong>The cost:</strong> damage to the Metro and other property was estimated at 3.5 billion dollars and 300,000 jobs.[1]</li>
</ul>`,
  why: `
<p>The estallido was the most serious unrest in Chile since the end of Pinochet's dictatorship, and it forced a country to vote on replacing the constitution the dictatorship had left behind.[1]</p>
<ul>
  <li>Its story — a vast movement that won a vote, then lost the result — is one of the great puzzles of recent protest.</li>
</ul>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Revolt or riot?</strong> Supporters see a popular uprising against inequality; critics point to the burning of the Metro, the looting and the cost to ordinary workers. Both happened.[1]</li>
  <li><strong>Why was the new constitution rejected?</strong> Chileans voted 78% to write a new constitution and then 62% to reject the draft. Explanations differ, and are argued over along political lines.[1]</li>
  <li><strong>Foreign hands?</strong> Some claimed Cuban and Venezuelan agents were involved; Chile's security services found no conclusive evidence.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Phone videos, the reports of human rights organisations and Chile's own prosecutors documented the abuses by security forces.</li>
</ul>`,
  memory: `
<ul>
  <li>Protesters renamed Plaza Baquedano in central Santiago "Plaza de la Dignidad" — Dignity Square.</li>
</ul>`,
  questions: [
    "How could a 30-peso fare rise lead to a vote on a new constitution?",
    "Why do you think the protests started with school students?",
    "Why might people vote for a new constitution and then reject the one that was written?",
    "How should we weigh peaceful marches and violent riots that happened in the same movement?"
  ],
  similar: [{ id: "penguins2006" }, { id: "lebanon2019" }, { id: "15m2011" }, { id: "sudanwomen" }],
  more: [
    ["online", "Wikipedia: Estallido social", "https://en.wikipedia.org/wiki/Estallido_social"]
  ]
},
/* ------------------------------------------------------------------ RADOM 1976 */
{
  id: "radom1976",
  title: "Radom, June 1976: The Price Rise and the Birth of KOR",
  place: "Radom, Ursus and Płock, Poland",
  date: "24 June – 23 September 1976",
  year: 1976, lat: 51.4027, lon: 21.1471, theme: "labour",
  teaser: "When Poland's communist government announced that meat would cost 70% more overnight, workers in Radom burned the party headquarters. The government cancelled the rise within a day — then beat and sacked the workers. A group of intellectuals came to their defence, and Polish opposition was never the same again.",
  hero: "plRadom",
  background: `
<p>In the early 1970s Poland's leader Edward Gierek raised consumption with loans from the West, and the government was falling deeper into debt. Food prices had been held at their 1971 levels.[1]</p>
<ul>
  <li><strong>Propaganda:</strong> in the weeks before, the state press ran stories about rising food prices in the capitalist world. Party leaders told the media to avoid the phrase "price increase".[1]</li>
  <li><strong>Prepared:</strong> expecting trouble, the government secretly launched "Operation Summer 76", ready to arrest protesters and making room in the prisons.[1]</li>
</ul>`,
  people: [
    { n: "The workers of Radom, Ursus and Płock", r: "Who struck and marched on 25 June 1976." },
    { n: "Piotr Jaroszewicz", r: "The prime minister who announced the increases." },
    { n: "Jacek Kuroń and Jerzy Andrzejewski", r: "Among the founders of the Workers' Defence Committee, KOR." },
    { n: "Father Roman Kotlarz", r: "A priest who blessed the Radom demonstrators, and died after being beaten by the secret police." }
  ],
  happened: `
<p>On 24 June 1976 the prime minister announced new prices: meat up by 69%, butter and cheese by 50%, sugar by 100%. The next morning, strikes broke out.[1]</p>
<ul>
  <li><strong>Radom:</strong> at 6.30 a.m. workers at the Łucznik metal works set out to see the director. Others joined from factory after factory. By 11 a.m. some 4,000 people stood outside the party headquarters chanting "We are hungry" and "We want bread and freedom".[1]</li>
  <li><strong>The fire:</strong> when the answer came that the rise would not be cancelled, the crowd broke into the building — finding canned ham ordinary people could not buy — and set it on fire. Some 20,000 people fought the police into the evening. Three people died.[1]</li>
  <li><strong>Ursus:</strong> outside Warsaw, tractor workers sat on the main railway line to Paris and Moscow and stopped the trains.[1]</li>
  <li><strong>Nationwide:</strong> up to 70,000–80,000 workers in some 90–112 factories went on strike across Poland.[1]</li>
  <li><strong>Backing down:</strong> the price rise was cancelled.[1]</li>
</ul>
<p>Then came revenge. Hundreds of workers were beaten; in Radom, police treated anyone with dirty hands as a demonstrator. Hundreds were arrested, nearly a thousand sacked in Radom alone, and dozens given prison sentences of up to ten years.[1]</p>`,
  voices: [{ q: "We want bread and freedom.", who: "Chant of the crowd in Radom", when: "25 June 1976", src: ["Wikipedia, '1976 protests in Poland'", "https://en.wikipedia.org/wiki/1976_protests_in_Poland"] }],
  gallery: ["plKOR", "plKuron"],
  sources: [
    ["Wikipedia, '1976 protests in Poland', on the price rises, the events in Radom, Ursus and Płock, the repression and the founding of KOR.", "https://en.wikipedia.org/wiki/1976_protests_in_Poland"],
    ["Wikipedia, 'Workers' Defence Committee'.", "https://en.wikipedia.org/wiki/Workers%27_Defence_Committee"]
  ],
  next: `
<ul>
  <li><strong>KOR:</strong> on 23 September 1976 a group of intellectuals founded the Workers' Defence Committee, KOR, to give legal and financial help to the punished workers and their families. It kept a list of 604 families in need, and raised money in Poland and abroad.[1][2]</li>
  <li><strong>Amnesty:</strong> in July 1977, after KOR's campaign, all the imprisoned workers were freed.[1][2]</li>
  <li><strong>Underground:</strong> KOR's newsletter reached a circulation of about 20,000, and its paper <em>Robotnik</em> ("The Worker") and the NOWA publishing house printed banned writing.[2]</li>
</ul>`,
  why: `
<p>For the first time, Poland's workers and its intellectual opposition joined forces. That alliance led straight to Solidarity in 1980.[1][2]</p>
<ul>
  <li>KOR was the first major anti-communist civic group in Poland and in Eastern Europe.[2]</li>
</ul>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Riot or rising?</strong> The regime called the protesters "hooligans"; the workers and their defenders saw a just revolt against hunger. The burning of the party building and the looting fed both views.[1]</li>
  <li><strong>Who cancelled the rise?</strong> Some say the price increases were withdrawn on Moscow's orders.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>KOR's own reports, gathered from the punished workers, became key evidence of police brutality — presented, with doctors' reports, in court.[2]</li>
</ul>`,
  memory: `
<ul>
  <li>In 2016 the 40th anniversary of KOR was marked at a ceremony held by the Polish prime minister's office.</li>
</ul>`,
  questions: [
    "Why did the government avoid the phrase 'price increase'?",
    "Why did the government cancel the rise so quickly — and then punish the workers so hard?",
    "Why did intellectuals decide to help workers they had never met?",
    "How did Radom 1976 lead to Solidarity in 1980?"
  ],
  similar: [{ id: "poznan1956" }, { id: "solidarity" }, { id: "novocherkassk" }, { id: "malta1919" }],
  more: [
    ["online", "Wikipedia: 1976 protests in Poland", "https://en.wikipedia.org/wiki/1976_protests_in_Poland"],
    ["online", "Wikipedia: Workers' Defence Committee", "https://en.wikipedia.org/wiki/Workers%27_Defence_Committee"]
  ]
}
);
