/* New stories, 7 December 2026 (batch 23): the Boxer Uprising (1899–1901), Champaran (1917), Tibet (1959), Attica (1971)
   and Brixton (1981). Written from the cited sources. The Paris Commune is already on the site (id: commune). */
window.EVENTS.push(
/* ------------------------------------------------------------------ BOXERS */
{
  id: "boxer1900",
  title: "The Boxer Uprising",
  place: "Shandong, Beijing and North China",
  date: "1899 – 1901",
  year: 1900, lat: 39.9042, lon: 116.4074, theme: "freedom",
  teaser: "Poor villagers in North China, hit by drought and angry at foreign power and missionaries, formed bands that believed they could not be harmed by bullets. They killed thousands of Chinese Christians and besieged the foreign embassies in Beijing. Eight foreign armies crushed them, looted the capital and made China pay.",
  hero: "bxBoxers",
  background: `
<p>By the 1890s foreign powers had forced China to open its ports, hand over territory and accept foreign control of railways and mines. After China's defeat by Japan in 1895, the powers scrambled for "spheres of influence".[1]</p>
<ul>
  <li><strong>Missionaries:</strong> Christian missionaries could intervene in local courts to protect their converts. Villagers resented what they saw as foreigners and converts above the law.[1]</li>
  <li><strong>Disaster:</strong> in 1898 the Yellow River flooded and drought followed. The Boxers blamed the foreigners and Christians.[1]</li>
  <li><strong>The Boxers:</strong> the Society of Righteous and Harmonious Fists practised martial arts and rituals they believed made them invulnerable. Young women formed their own groups, the Red Lanterns.[1]</li>
</ul>`,
  people: [
    { n: "The Boxers (Yihetuan)", r: "Mostly young peasants and labourers from North China." },
    { n: "Empress Dowager Cixi", r: "The real ruler of China, who backed the Boxers in June 1900." },
    { n: "Kaiser Wilhelm II", r: "German emperor, who told his troops to behave like the Huns." }
  ],
  happened: `
<p>From 1899 the movement spread across Shandong and the North China Plain. Boxers tore up railways and telegraph lines and attacked missionaries and Chinese Christians.[1]</p>
<ul>
  <li><strong>"Support the Qing, destroy the foreigners":</strong> in June 1900 Boxers poured into Beijing. Diplomats, missionaries, soldiers and Chinese Christians took refuge in the Legation Quarter, which was besieged for 55 days.[1]</li>
  <li><strong>War:</strong> foreign troops stormed the Dagu forts. On 21 June Cixi in effect declared war on the foreign powers. Many provincial governors in the south ignored her.[1]</li>
  <li><strong>Killings:</strong> tens of thousands of Chinese Christians, and some two hundred missionaries and their children, were killed during the uprising.</li>
  <li><strong>Relief:</strong> an Eight-Nation Alliance of Britain, the US, Japan, Russia, France, Germany, Italy and Austria-Hungary reached Beijing on 14 August and lifted the siege.[1]</li>
  <li><strong>Revenge:</strong> foreign troops looted the capital and the countryside, and executed people suspected of being Boxers.[1]</li>
</ul>`,
  voices: [
    { q: "Support the Qing, destroy the foreigners.", who: "Slogan of the Boxers", when: "1900", src: ["Wikipedia, 'Boxer Rebellion'", "https://en.wikipedia.org/wiki/Boxer_Rebellion"] }
  ],
  gallery: ["bxCartoon", "bxPrisoners"],
  sources: [
    ["Wikipedia, 'Boxer Rebellion', on the causes, the siege, the foreign invasion and the Boxer Protocol.", "https://en.wikipedia.org/wiki/Boxer_Rebellion"],
    ["Wikipedia, 'Siege of the International Legations'.", "https://en.wikipedia.org/wiki/Siege_of_the_International_Legations"],
    ["Wikipedia, 'Boxer Indemnity'.", "https://en.wikipedia.org/wiki/Boxer_Indemnity"]
  ],
  next: `
<ul>
  <li><strong>The Boxer Protocol:</strong> in 1901 China was forced to execute officials who had backed the Boxers, accept foreign troops in Beijing, and pay 450 million taels of silver — more than a year's government revenue — over 39 years.[1]</li>
  <li><strong>The end of the dynasty:</strong> the defeat further weakened the Qing. Within a decade, in 1911, it was overthrown.[1]</li>
  <li><strong>Some money returned:</strong> the United States and later other countries used part of their share to pay for Chinese students to study abroad.[3]</li>
</ul>`,
  why: `
<p>The Boxer Uprising was a revolt of the poor against foreign domination — and also a wave of killing of fellow Chinese. It shows how anger at real injustice can turn on the wrong targets, and how imperial powers answered with even greater violence.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Patriots or fanatics?</strong> Western accounts long described the Boxers as superstitious fanatics. In the People's Republic they were celebrated as anti-imperialist patriots. Some Chinese historians have since criticised that view, and in 2006 a Chinese magazine was briefly closed after publishing such criticism.</li>
  <li><strong>Who were the victims?</strong> Most people killed by the Boxers were Chinese Christians, not foreigners. Many more were killed in the foreign reprisals.[1]</li>
  <li><strong>The Kaiser's speech:</strong> Wilhelm II told German troops to give no quarter and make their name feared "as the Huns" were. The word later became an insult used against Germans.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Most surviving accounts come from foreigners besieged in Beijing, or from missionaries. The Boxers left few written records of their own.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The Boxer Uprising has been remembered very differently in China and in the West, in films, textbooks and novels.[1]</li>
</ul>`,
  questions: [
    "Why did villagers in North China blame foreigners and Christians for their troubles?",
    "Why were most of the Boxers' victims Chinese?",
    "How did the foreign powers respond, and what did that show?",
    "Can a movement be both anti-imperialist and violent towards its own neighbours?"
  ],
  similar: [{ id: "taiping" }, { id: "india1857" }, { id: "sichuan1911" }, { id: "yellowturban" }],
  more: [["online", "Wikipedia: Boxer Rebellion", "https://en.wikipedia.org/wiki/Boxer_Rebellion"]]
},
/* ------------------------------------------------------------------ CHAMPARAN */
{
  id: "champaran1917",
  title: "Champaran: Gandhi's First Campaign in India",
  place: "Champaran district, Bihar, India",
  date: "April 1917 – 1918",
  year: 1917, lat: 26.6516, lon: 84.9165, theme: "earth",
  teaser: "A farmer named Raj Kumar Shukla kept following Gandhi until he agreed to come and see how indigo planters treated the peasants of Champaran. When the British ordered him to leave, Gandhi refused — his first act of civil disobedience in India.",
  hero: "cpPrasad",
  background: `
<p>In Champaran, in northern Bihar, European planters forced tenant farmers to grow indigo, used for blue dye, on part of their land, often for almost no payment. This was known as the tinkathia system.[1]</p>
<ul>
  <li><strong>The war:</strong> artificial German dyes had made indigo less profitable, and some tenants paid extra rent to be freed from growing it. When the First World War cut off German dye, planters forced tenants to grow indigo again.[1]</li>
  <li><strong>The invitation:</strong> a local farmer, Raj Kumar Shukla, persuaded Gandhi, recently returned from South Africa, to come and see for himself.[1]</li>
</ul>`,
  people: [
    { n: "Raj Kumar Shukla", r: "The farmer who brought Gandhi to Champaran." },
    { n: "Mohandas Gandhi", r: "Then a 47-year-old lawyer and activist back from South Africa." },
    { n: "Rajendra Prasad", r: "A Bihari lawyer who worked with Gandhi, later India's first president." }
  ],
  happened: `
<p>In April 1917 Gandhi arrived in Champaran with a group of lawyers, including Rajendra Prasad, Mazharul Haque and J. B. Kripalani, to record the farmers' grievances.[1]</p>
<ul>
  <li><strong>Defiance:</strong> the district authorities ordered Gandhi to leave. He refused and said he was ready to accept punishment. It was his first act of civil disobedience in India.[1]</li>
  <li><strong>Evidence:</strong> Gandhi and his colleagues took statements from thousands of peasants about their treatment.</li>
  <li><strong>The inquiry:</strong> the government dropped the case against him and set up a commission of inquiry, with Gandhi as a member.[1]</li>
  <li><strong>The settlement:</strong> the planters agreed to repay 25% of the money they had taken unlawfully, and the tinkathia system was abolished.[1]</li>
</ul>`,
  voices: [],
  gallery: [],
  sources: [
    ["Wikipedia, 'Champaran Satyagraha', on the indigo system, Gandhi's campaign and the settlement.", "https://en.wikipedia.org/wiki/Champaran_Satyagraha"],
    ["Wikipedia, 'Indigo revolt', on the earlier rising against indigo planters in Bengal in 1859.", "https://en.wikipedia.org/wiki/Indigo_revolt"],
    ["Wikipedia, 'Kheda Satyagraha of 1918'.", "https://en.wikipedia.org/wiki/Kheda_Satyagraha_of_1918"]
  ],
  next: `
<ul>
  <li><strong>The planters leave:</strong> within ten years most planters had left the district.[1]</li>
  <li><strong>Kheda:</strong> in 1918 Gandhi led a campaign of peasants refusing to pay land tax after a failed harvest in Kheda, Gujarat.[3]</li>
  <li><strong>The national stage:</strong> within three years Gandhi was leading a nationwide non-cooperation movement.[1]</li>
</ul>`,
  why: `
<p>Champaran was the first time Gandhi used satyagraha — non-violent resistance — in India. It showed that the poorest peasants could be at the heart of the freedom movement, and made Gandhi a national figure.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Whose victory?</strong> The story is often told as Gandhi's. Historians point out that the peasants of Champaran had resisted the planters for years before he came, and that Shukla and others did much of the work.[1]</li>
  <li><strong>Compromise:</strong> some felt that repaying only a quarter of what had been taken was too little. Others saw the end of the tinkathia system as the real victory.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>The statements taken from peasants, and Gandhi's own account in his autobiography, are the main records.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>India marked the centenary of Champaran in 2017 with stamps and events in Bihar.[1]</li>
</ul>`,
  questions: [
    "Why were the farmers of Champaran forced to grow indigo?",
    "Why did Gandhi refuse to leave when ordered?",
    "Why did collecting evidence from peasants matter so much?",
    "Who deserves the credit for what happened at Champaran?"
  ],
  similar: [{ id: "indigo" }, { id: "saltmarch" }, { id: "quitindia1942" }, { id: "amritsar1919" }],
  more: [["online", "Wikipedia: Champaran Satyagraha", "https://en.wikipedia.org/wiki/Champaran_Satyagraha"]]
},
/* ------------------------------------------------------------------ TIBET */
{
  id: "tibet1959",
  title: "The Tibetan Uprising of 1959",
  place: "Lhasa, Tibet",
  date: "10 – 23 March 1959",
  year: 1959, lat: 29.6578, lon: 91.1169, theme: "freedom",
  teaser: "Rumours that the Chinese army planned to seize the Dalai Lama brought thousands of Tibetans to surround his palace in Lhasa. Protests grew into a demand for independence. The army shelled the palace, the Dalai Lama fled to India, and thousands of Tibetans were killed.",
  hero: "tbPotala",
  background: `
<p>In 1950 the People's Liberation Army entered Tibet. In 1951 representatives of the Dalai Lama signed the Seventeen Point Agreement, which recognised Chinese rule but promised that Tibet's government and religion would continue.[1]</p>
<ul>
  <li><strong>The east:</strong> in Kham and Amdo, regions of eastern Tibet outside Lhasa's control, China imposed land reform and attacks on monasteries. Armed resistance broke out in 1956, and the fighting grew brutal on both sides. Refugees fled to Lhasa.[1]</li>
  <li><strong>Outside help:</strong> the American CIA gave limited secret support to Tibetan guerrillas.[1]</li>
</ul>`,
  people: [
    { n: "The 14th Dalai Lama", r: "Tibet's spiritual and political leader, then 23 years old." },
    { n: "Pamo Kusang", r: "Leader of the women's protest of 12 March." },
    { n: "Chushi Gangdruk", r: "The Tibetan guerrilla force from Kham." }
  ],
  happened: `
<p>The Dalai Lama was invited to a performance at a Chinese military camp. Rumours spread that it was a plan to arrest him. On 10 March 1959 thousands of Tibetans surrounded the Norbulingka, his summer palace, to protect him.[1]</p>
<ul>
  <li><strong>From loyalty to independence:</strong> over the next ten days the protests grew from support for the Dalai Lama into demands that Chinese rule end.[1]</li>
  <li><strong>Women:</strong> on 12 March thousands of women gathered in front of the Potala Palace in a non-violent protest led by Pamo Kusang.[1]</li>
  <li><strong>Violence:</strong> crowds attacked Tibetan officials they saw as pro-Chinese; one senior lama who worked with the Chinese authorities was killed.[1]</li>
  <li><strong>Escape:</strong> on the night of 17 March the Dalai Lama left Lhasa in disguise and set out for India.[1]</li>
  <li><strong>The shelling:</strong> from 20 March the army shelled the Norbulingka and other strongholds, and used tanks. Thousands of Tibetans were killed; the exact number is disputed.[1]</li>
</ul>`,
  voices: [],
  gallery: [],
  sources: [
    ["Wikipedia, '1959 Tibetan uprising', on the background, the protests, the fighting and its interpretations.", "https://en.wikipedia.org/wiki/1959_Tibetan_uprising"],
    ["Wikipedia, 'Central Tibetan Administration', the Tibetan government in exile.", "https://en.wikipedia.org/wiki/Central_Tibetan_Administration"],
    ["Wikipedia, '14th Dalai Lama'.", "https://en.wikipedia.org/wiki/14th_Dalai_Lama"]
  ],
  next: `
<ul>
  <li><strong>Exile:</strong> the Dalai Lama reached India and set up a government in exile, later based in Dharamsala. Tens of thousands of Tibetans followed him.[2][3]</li>
  <li><strong>Change in Tibet:</strong> China dissolved the Tibetan government and carried out land reform. Many monasteries were later destroyed, especially in the Cultural Revolution.[1]</li>
  <li><strong>Later protests:</strong> protests broke out again in Lhasa in 1987–89 and across Tibetan areas in 2008.[1]</li>
</ul>`,
  why: `
<p>1959 decided the shape of modern Tibet: Chinese rule inside, a government in exile outside. It remains one of the most disputed events in the history of modern China.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Two stories:</strong> the Chinese government describes the uprising as a revolt by the old Tibetan elite against reforms that freed serfs, and marks 28 March as "Serfs' Emancipation Day". Tibetan exiles and many independent historians see it as a popular uprising against Chinese rule, marked each 10 March.[1]</li>
  <li><strong>Old Tibet:</strong> historians agree that traditional Tibet was very unequal. They disagree about whether that justified Chinese rule, or how most Tibetans saw it.[1]</li>
  <li><strong>How many died?</strong> Figures from the government in exile run to tens of thousands; others say they are hard to verify.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Accounts come from Tibetan refugees, from Chinese military records released later, and from the Dalai Lama's own memoirs. They often conflict.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>Tibetans in exile mark 10 March as Tibetan Uprising Day and 12 March as Women's Uprising Day.[1]</li>
</ul>`,
  questions: [
    "Why did the rumour about the Dalai Lama cause such a strong reaction?",
    "How did events in eastern Tibet lead to the uprising in Lhasa?",
    "Why do China and Tibetans in exile mark different anniversaries?",
    "How should historians handle sources that disagree so completely?"
  ],
  similar: [{ id: "hungary1956" }, { id: "taiwan228" }, { id: "jeju1948" }, { id: "tiananmen" }],
  more: [["online", "Wikipedia: 1959 Tibetan uprising", "https://en.wikipedia.org/wiki/1959_Tibetan_uprising"]]
},
/* ------------------------------------------------------------------ ATTICA */
{
  id: "attica1971",
  title: "The Attica Prison Uprising",
  place: "Attica Correctional Facility, New York, United States",
  date: "9 – 13 September 1971",
  year: 1971, lat: 42.8462, lon: -78.2797, theme: "civil",
  teaser: "Nearly 1,300 prisoners took over half of a New York prison and demanded to be treated as human beings. After four days of negotiation, the governor sent in armed police. In fifteen minutes of shooting they killed 29 prisoners and 10 of the hostages they had come to save.",
  hero: "atRetake",
  background: `
<p>Attica was overcrowded. Most prisoners were Black or Puerto Rican; all the guards were white. Prisoners got one shower a week and one roll of toilet paper a month, and their mail and reading were censored.[1]</p>
<ul>
  <li><strong>Demands ignored:</strong> in 1971 prisoners sent a list of demands to the state prisons commissioner. Nothing changed.[1]</li>
  <li><strong>George Jackson:</strong> in August 1971 the Black Panther writer George Jackson was killed during an escape attempt at San Quentin prison in California, in which three guards and two other prisoners were also killed. At Attica, prisoners held a silent protest.[1]</li>
</ul>`,
  people: [
    { n: "Elliott 'L. D.' Barkley", r: "A 21-year-old prisoner who read out the prisoners' demands. He was killed in the retaking." },
    { n: "Frank 'Big Black' Smith", r: "A prisoner who ran security in the yard, later tortured, who campaigned for justice for decades." },
    { n: "Nelson Rockefeller", r: "Governor of New York, who ordered the retaking." },
    { n: "Tom Wicker", r: "A New York Times journalist, one of the outside observers." }
  ],
  happened: `
<p>On 9 September 1971 about 1,281 of Attica's 2,200 prisoners took over part of the prison, including D-yard, and held 42 guards and civilian staff as hostages. A guard, William Quinn, was badly beaten in the takeover and later died.[1]</p>
<ul>
  <li><strong>Organising:</strong> prisoners elected negotiators and set up their own security and medical teams.[1]</li>
  <li><strong>Demands:</strong> they made 28 demands, including better food, education and medical care, religious freedom and an end to censorship. The state accepted most of them, but refused an amnesty or the removal of the warden.[1]</li>
  <li><strong>Observers:</strong> at the prisoners' request a team of outside observers, including journalists and politicians, came to help negotiate.[1]</li>
  <li><strong>The retaking:</strong> Governor Rockefeller refused to come to the prison. On the morning of 13 September tear gas was dropped into the yard, and hundreds of state troopers and guards opened fire into the smoke.[1]</li>
  <li><strong>The dead:</strong> 29 prisoners and 10 hostages were killed in the retaking, nearly all by police gunfire. Altogether 43 people died.[1]</li>
</ul>`,
  voices: [
    { q: "We are men! We are not beasts…", who: "Elliott 'L. D.' Barkley, reading the prisoners' statement", when: "September 1971", src: ["Wikipedia, 'Attica Prison riot'", "https://en.wikipedia.org/wiki/Attica_Prison_riot"] }
  ],
  gallery: ["atMemorial"],
  sources: [
    ["Wikipedia, 'Attica Prison riot', on conditions, the takeover, the negotiations and the retaking.", "https://en.wikipedia.org/wiki/Attica_Prison_riot"],
    ["Wikipedia, 'Blood in the Water (book)', Heather Ann Thompson's Pulitzer Prize-winning history of Attica.", "https://en.wikipedia.org/wiki/Blood_in_the_Water_(book)"],
    ["Wikipedia, 'Prisoners' rights'.", "https://en.wikipedia.org/wiki/Prisoners%27_rights"]
  ],
  next: `
<ul>
  <li><strong>The lie:</strong> officials first said the prisoners had cut the hostages' throats. Within a day medical examiners showed that the hostages had been shot by the police.[1]</li>
  <li><strong>Torture:</strong> after the retaking, prisoners were stripped, beaten and tortured.[1]</li>
  <li><strong>Justice?</strong> Over 60 prisoners were charged with crimes; one state trooper was charged. A prosecutor accused his superiors of covering up crimes by police.[1]</li>
  <li><strong>Settlements:</strong> in 2000 the state paid $8 million to the surviving prisoners, and in 2005 $12 million to surviving staff and the families of those killed.[1]</li>
</ul>`,
  why: `
<p>Attica was the deadliest prison uprising in American history. It exposed the conditions inside prisons and became a turning point in the movement for prisoners' rights.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Could it have ended without bloodshed?</strong> Many observers believed more negotiation would have worked. Rockefeller said he had to act to save the hostages, but nearly all were killed by the forces he sent in.[1]</li>
  <li><strong>Hidden records:</strong> for decades many state records were kept secret. The historian Heather Ann Thompson found documents that showed what officials had covered up.[2]</li>
</ul>`,
  evidence: `
<ul>
  <li>News cameras recorded the negotiations in the yard. Police photographs and official reports, released much later, record the retaking and its aftermath.[1][2]</li>
</ul>`,
  memory: `
<ul>
  <li>A memorial at the prison lists the names of the guards and staff who died. For many years the prisoners who died were not named on it.[1]</li>
</ul>`,
  questions: [
    "What did the prisoners demand, and why?",
    "Why did the state refuse an amnesty?",
    "Why did officials at first say the hostages' throats had been cut?",
    "Who was responsible for the deaths at Attica?"
  ],
  similar: [{ id: "norilsk1953" }, { id: "kentstate1970" }, { id: "bpp1966" }, { id: "mangrove9" }],
  more: [["online", "Wikipedia: Attica Prison riot", "https://en.wikipedia.org/wiki/Attica_Prison_riot"]]
},
/* ------------------------------------------------------------------ BRIXTON */
{
  id: "brixton1981",
  title: "The Brixton Uprising of 1981",
  place: "Railton Road and Atlantic Road, Brixton, London, England",
  date: "10 – 12 April 1981",
  year: 1981, lat: 51.4613, lon: -0.1116, theme: "civil",
  teaser: "Thirteen young Black people died in a fire in New Cross, and many believed the police did not care. Weeks later, police flooded Brixton with stop-and-searches. When officers tried to help a stabbed teenager, rumours spread — and Brixton exploded.",
  hero: "brPolice",
  background: `
<p>In 1981 Britain was in recession. Brixton's African-Caribbean community suffered high unemployment and poor housing, and relations with the mostly white police were bad.[1]</p>
<ul>
  <li><strong>"Sus":</strong> police used an old law allowing them to stop and search people on suspicion. Black people said it was used against them unfairly.[1]</li>
  <li><strong>New Cross:</strong> on 18 January 1981 thirteen young Black people died in a fire at a party in New Cross. Many believed it was a racist attack and that the police investigation was inadequate.[1]</li>
  <li><strong>Day of Action:</strong> on 2 March thousands joined the Black People's Day of Action, marching from Deptford to Hyde Park. Much of the national press reported it with racist stereotypes.[1]</li>
  <li><strong>Swamp 81:</strong> in early April the police began Operation Swamp 81, stopping nearly a thousand people in a few days. It was named after a remark by Margaret Thatcher about Britain being "swamped" by people of a different culture.[1]</li>
</ul>`,
  people: [
    { n: "Darcus Howe", r: "Activist who helped organise the Black People's Day of Action." },
    { n: "Lord Scarman", r: "Judge who led the inquiry into the riots." },
    { n: "Michael Bailey", r: "The stabbed teenager whose treatment by police sparked the first clashes." }
  ],
  happened: `
<p>On Friday 10 April police stopped Michael Bailey, a young Black man with a stab wound. A crowd gathered, believing police were not getting him help fast enough, and there were scuffles.[1]</p>
<ul>
  <li><strong>"Bloody Saturday":</strong> the next day, after another stop and search, clashes broke out across Brixton. Petrol bombs were thrown, shops were looted and buildings and vehicles burned.[1]</li>
  <li><strong>The toll:</strong> 279 police officers and at least 45 members of the public were injured. Over a hundred vehicles were burned and almost 150 buildings damaged. Up to 5,000 people took part.[1]</li>
  <li><strong>Summer:</strong> in July unrest spread to Toxteth in Liverpool, Handsworth in Birmingham, Moss Side in Manchester, Southall and many other places.[1]</li>
</ul>`,
  voices: [],
  gallery: [],
  sources: [
    ["Wikipedia, '1981 Brixton riot', on the background, the riot and the Scarman Report.", "https://en.wikipedia.org/wiki/1981_Brixton_riot"],
    ["Wikipedia, 'New Cross house fire'.", "https://en.wikipedia.org/wiki/New_Cross_house_fire"],
    ["Wikipedia, 'Macpherson Report', the 1999 inquiry that found the Metropolitan Police institutionally racist.", "https://en.wikipedia.org/wiki/Macpherson_Report"]
  ],
  next: `
<ul>
  <li><strong>Scarman:</strong> the government's inquiry, by Lord Scarman, found that "complex political, social and economic factors" lay behind the riots. It led to the end of the "sus" law and to an independent police complaints body.[1]</li>
  <li><strong>Ignored:</strong> in 1999 the Macpherson Report into the murder of Stephen Lawrence found that Scarman's recommendations had been ignored, and called the Metropolitan Police "institutionally racist".[1][3]</li>
  <li><strong>New Cross:</strong> no one has ever been charged over the New Cross fire. Two inquests returned open verdicts.[2]</li>
</ul>`,
  why: `
<p>Brixton forced Britain to confront racism in policing and the anger of young Black people who felt they had no voice. Many in Brixton still call it an uprising, not a riot.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Riot or uprising?</strong> The government and much of the press called it a riot of criminals. Many in the community saw it as a rebellion against unfair policing.[1]</li>
  <li><strong>Race or poverty?</strong> Scarman stressed poverty and unemployment, and rejected the idea that the police were institutionally racist. Macpherson later disagreed.[1][3]</li>
</ul>`,
  evidence: `
<ul>
  <li>Photographs, television film and the Scarman Report, with the evidence given to it, are the main records.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>Linton Kwesi Johnson's poem "Di Great Insohreckshan" (1983) remembers the events as an uprising.</li>
</ul>`,
  questions: [
    "Why had the New Cross fire made people in south London so angry?",
    "What was Operation Swamp 81, and why did its name matter?",
    "Was it a riot or an uprising?",
    "Why did the Macpherson Report say Scarman's recommendations had been ignored?"
  ],
  similar: [{ id: "lewisham1977" }, { id: "southall1979" }, { id: "mangrove9" }, { id: "bristolbus" }],
  more: [["online", "Wikipedia: 1981 Brixton riot", "https://en.wikipedia.org/wiki/1981_Brixton_riot"]]
}
);
