/* New stories, 7 December 2026 (batch 21, part 2): the Black Panther Party (1966–82), the Anti-Apartheid Movement
   (1959–94), Kent State and the student strike (1970), the occupation of Wounded Knee (1973) and the Māori Land March
   (1975). Written from the cited sources. */
window.EVENTS.push(
/* ------------------------------------------------------------------ BLACK PANTHERS */
{
  id: "bpp1966",
  title: "The Black Panther Party",
  place: "Oakland, California, and cities across the United States",
  date: "October 1966 – 1982",
  year: 1966, lat: 37.8044, lon: -122.2712, theme: "civil",
  teaser: "Two students in Oakland founded a party to watch the police — openly carrying guns. It grew into a national movement that fed tens of thousands of children breakfast, ran free clinics, and was called by the head of the FBI the greatest threat to the country's internal security.",
  hero: "bppPoster",
  background: `
<p>In the mid-1960s, laws against segregation had been won, but Black neighbourhoods in Northern and Western cities still faced poverty, bad housing and police violence.[1]</p>
<ul>
  <li><strong>Founding:</strong> in October 1966 Huey P. Newton and Bobby Seale, students at a college in Oakland, founded the Black Panther Party for Self-Defense.[1]</li>
  <li><strong>Watching the police:</strong> California law then allowed people to carry loaded guns openly. Armed Panthers followed police patrols to watch arrests.[1]</li>
</ul>`,
  people: [
    { n: "Huey P. Newton and Bobby Seale", r: "Founders of the party." },
    { n: "Fred Hampton", r: "Leader of the Chicago chapter, killed in a police raid in 1969 at the age of 21." },
    { n: "Elaine Brown", r: "Led the party from 1974 to 1977 and put more women in leading roles." },
    { n: "J. Edgar Hoover", r: "Director of the FBI, who set out to destroy the party." }
  ],
  happened: `
<p>On 2 May 1967, 26 armed Panthers walked into the California State Capitol in Sacramento to protest a bill to ban carrying loaded guns in public. The pictures made the party famous. The bill passed.[1]</p>
<ul>
  <li><strong>Ten-Point Program:</strong> the party demanded freedom, full employment, decent housing, education that taught Black history, an end to police brutality, and exemption of Black men from the draft.[1]</li>
  <li><strong>Survival programmes:</strong> the Panthers ran free breakfasts for children — claiming to have fed 20,000 in 1968–69 — and free clinics in 13 places, testing for sickle-cell disease, and buses to prisons for families.[1]</li>
  <li><strong>Shootouts:</strong> members were involved in deadly gunfights with police. In 1967 Newton was accused of killing an officer; in 1968 the 17-year-old Panther Bobby Hutton was killed after an ambush of police led by Eldridge Cleaver.[1]</li>
  <li><strong>COINTELPRO:</strong> the FBI's secret programme used informers, forged letters and police raids against the party. In December 1969 Chicago police, working with the FBI, killed Fred Hampton and Mark Clark as they slept.[1]</li>
</ul>`,
  voices: [
    { q: "…the greatest threat to the internal security of the country.", who: "J. Edgar Hoover, director of the FBI, on the Black Panther Party", when: "1969", src: ["Wikipedia, 'Black Panther Party'", "https://en.wikipedia.org/wiki/Black_Panther_Party"] }
  ],
  gallery: ["bppConvention"],
  sources: [
    ["Wikipedia, 'Black Panther Party', on its founding, programmes, conflicts and decline.", "https://en.wikipedia.org/wiki/Black_Panther_Party"],
    ["Wikipedia, 'COINTELPRO', on the FBI's secret programme.", "https://en.wikipedia.org/wiki/COINTELPRO"],
    ["Wikipedia, 'Fred Hampton'.", "https://en.wikipedia.org/wiki/Fred_Hampton"]
  ],
  next: `
<ul>
  <li><strong>Decline:</strong> membership peaked in 1970. Repression, splits and reports of crime and violence inside the party weakened it. Members were murdered by other members, among them Alex Rackley and Betty Van Patter.[1]</li>
  <li><strong>The end:</strong> the party closed its last school in 1982.[1]</li>
  <li><strong>Exposed:</strong> COINTELPRO was revealed in 1971, after activists stole files from an FBI office, and was condemned by a Senate committee in 1976.[2]</li>
</ul>`,
  why: `
<p>The Panthers challenged police violence head-on and offered a picture of what communities could do for themselves. Many historians argue that their breakfast programme pushed the government to expand free school breakfasts. Their story is also a warning about what a state may do to a movement it fears.[1][2]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Criminals or victims?</strong> Some historians described the party as more criminal than political; others saw its members mainly as victims of a repressive state. More recent work argues it was both influential and deeply flawed.[1]</li>
  <li><strong>Guns:</strong> did carrying guns protect Black communities, or invite the violence that destroyed the party?[1]</li>
  <li><strong>Women:</strong> women made up a large part of the membership and ran many programmes, but faced sexism inside the party.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>The party's own newspaper, <em>The Black Panther</em>, and the FBI's COINTELPRO files, released later, give two very different accounts.[1][2]</li>
</ul>`,
  memory: `
<ul>
  <li>The Panthers' image — black berets and leather jackets — became one of the best-known in the history of protest, and inspired groups around the world, including Black Panthers in Britain, Israel and India.[1]</li>
</ul>`,
  questions: [
    "Why did the Panthers start by watching the police?",
    "Why did the 'survival programmes' worry the FBI?",
    "How did COINTELPRO try to destroy the party?",
    "Was the party mainly a victim of repression, or did it also destroy itself?"
  ],
  similar: [{ id: "blackpanthers" }, { id: "dalitpanthers" }, { id: "mangrove9" }, { id: "alcatraz" }],
  more: [["online", "Wikipedia: Black Panther Party", "https://en.wikipedia.org/wiki/Black_Panther_Party"]]
},
/* ------------------------------------------------------------------ ANTI-APARTHEID MOVEMENT */
{
  id: "aam1959",
  title: "The Anti-Apartheid Movement",
  place: "London, and around the world",
  date: "June 1959 – 1994",
  year: 1959, lat: 51.5074, lon: -0.1278, theme: "civil",
  teaser: "It began with a call not to buy South African fruit. Over 35 years it grew into one of the largest international solidarity movements ever — boycotts, sports protests, bank campaigns, a shop workers' strike and a concert watched around the world.",
  hero: "aamAmsterdam",
  background: `
<p>Under apartheid, South Africa's white minority government denied the Black majority the vote and controlled where they could live and work. Britain was South Africa's biggest foreign investor, and South Africa was one of Britain's biggest export markets.[1]</p>
<ul>
  <li><strong>The call:</strong> Chief Albert Luthuli, president of the African National Congress, appealed for an international boycott of South African goods.[1]</li>
</ul>`,
  people: [
    { n: "Albert Luthuli", r: "President of the ANC, who called for the boycott." },
    { n: "Abdul Minty", r: "A South African exile who led the movement for many years." },
    { n: "Mary Manning", r: "A 21-year-old Dublin shop worker who refused to handle South African fruit." },
    { n: "Nelson Mandela", r: "The imprisoned ANC leader whose release became the movement's central demand." }
  ],
  happened: `
<p>On 26 June 1959 South African exiles and their supporters founded the Boycott Movement in London. After the Sharpeville massacre in March 1960 it became the Anti-Apartheid Movement, campaigning for South Africa's complete isolation.[1]</p>
<ul>
  <li><strong>Early wins:</strong> South Africa left the Commonwealth in 1961, and in 1962 the UN General Assembly called for a trade boycott.[1]</li>
  <li><strong>Sport:</strong> protests against tours by whites-only South African teams led to South Africa being banned from the Olympics, and from most international sport.[1]</li>
  <li><strong>Banks:</strong> students and campaigners boycotted Barclays, the biggest British bank in South Africa. In 1986 it sold its South African business.[1]</li>
  <li><strong>Shop workers:</strong> in July 1984 Mary Manning, a cashier at Dunnes Stores in Dublin, refused to sell South African grapefruit, following her union's instruction. She and her colleagues were suspended and stayed on strike for nearly three years, until Ireland banned South African imports.[2]</li>
  <li><strong>Music:</strong> in June 1988 a concert at Wembley Stadium for Nelson Mandela's 70th birthday was broadcast around the world.[1]</li>
</ul>`,
  voices: [
    { q: "…withdraw your support from apartheid by not buying South African goods.", who: "Julius Nyerere, on the purpose of the boycott", when: "1959", src: ["Wikipedia, 'Anti-Apartheid Movement'", "https://en.wikipedia.org/wiki/Anti-Apartheid_Movement"] }
  ],
  gallery: ["aamHull"],
  sources: [
    ["Wikipedia, 'Anti-Apartheid Movement', on its founding, campaigns and achievements.", "https://en.wikipedia.org/wiki/Anti-Apartheid_Movement"],
    ["Wikipedia, 'Dunnes Stores strike', on the Dublin shop workers' strike of 1984–87.", "https://en.wikipedia.org/wiki/Dunnes_Stores_strike"],
    ["Wikipedia, 'Disinvestment from South Africa', on the international campaign to withdraw investment.", "https://en.wikipedia.org/wiki/Disinvestment_from_South_Africa"]
  ],
  next: `
<ul>
  <li><strong>Release:</strong> Mandela was freed in February 1990. In April he spoke at a second concert at Wembley to thank the movement.[1]</li>
  <li><strong>Victory:</strong> in 1994 South Africa held its first election in which all could vote, and Mandela became president. The movement renamed itself Action for Southern Africa.[1]</li>
</ul>`,
  why: `
<p>The Anti-Apartheid Movement showed how ordinary people far away — shoppers, students, sports fans, shop workers — could put pressure on a government by refusing to do business with it. It became a model for later boycott campaigns.[1][3]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Did sanctions work?</strong> Some argue that boycotts and disinvestment pushed the South African government to negotiate. Others say the resistance inside South Africa, and economic decline, mattered far more.[3]</li>
  <li><strong>Who paid?</strong> Opponents of sanctions, including the British government under Margaret Thatcher, argued that they would hurt Black South Africans most. Many Black South African leaders asked for them anyway.[3]</li>
</ul>`,
  evidence: `
<ul>
  <li>The movement's archive, with its posters, leaflets and records, is kept at the Bodleian Library in Oxford.</li>
</ul>`,
  memory: `
<ul>
  <li>Mandela met the Dunnes Stores strikers when he visited Dublin in 1990.[2]</li>
  <li>Songs such as "Free Nelson Mandela" (1984) carried the movement's message into the charts.[1]</li>
</ul>`,
  questions: [
    "Why did the movement start with a boycott of fruit?",
    "Why was sport such an important target?",
    "How could a shop worker in Dublin affect apartheid?",
    "How much difference did the movement outside South Africa make?"
  ],
  similar: [{ id: "sharpeville1960" }, { id: "soweto" }, { id: "durban1973" }, { id: "landwar" }],
  more: [["online", "Wikipedia: Anti-Apartheid Movement", "https://en.wikipedia.org/wiki/Anti-Apartheid_Movement"]]
},
/* ------------------------------------------------------------------ KENT STATE */
{
  id: "kentstate1970",
  title: "Kent State and the Student Strike against the Vietnam War",
  place: "Kent State University, Kent, Ohio, United States",
  date: "1 – 14 May 1970",
  year: 1970, lat: 41.1497, lon: -81.3433, theme: "peace",
  teaser: "When President Nixon sent troops into Cambodia, students across America protested. At Kent State, National Guard soldiers fired 67 shots in 13 seconds, killing four students. More than four million students then walked out — the largest student strike in US history.",
  hero: "ksMemorial",
  background: `
<p>By 1968 more than 500,000 American troops were fighting in Vietnam. Young men could be drafted, and opposition to the war had grown from small teach-ins to marches of hundreds of thousands. Richard Nixon was elected in 1968 promising to end the war.[2]</p>
<ul>
  <li><strong>Cambodia:</strong> on 30 April 1970 Nixon announced that US forces had entered Cambodia. To many, the war was spreading, not ending.[1]</li>
  <li><strong>Kent:</strong> after protests and some rioting in the town of Kent, and the burning of the university's military training (ROTC) building, the governor of Ohio sent in the National Guard.[1]</li>
</ul>`,
  people: [
    { n: "Allison Krause, Jeffrey Miller, Sandra Scheuer and William Schroeder", r: "The four students killed. Scheuer and Schroeder had been walking between classes." },
    { n: "Phillip Gibbs and James Earl Green", r: "Students killed by police at Jackson State College on 14 May." },
    { n: "Richard Nixon", r: "US President." }
  ],
  happened: `
<p>On Monday 4 May 1970 about 2,000 people gathered on the university's Commons for a banned rally. The Guard used tear gas, then advanced with bayonets.[1]</p>
<ul>
  <li><strong>The shooting:</strong> at 12.24 pm, 28 guardsmen fired about 67 rounds in 13 seconds. Four students were killed and nine wounded, one of them paralysed for life.[1]</li>
  <li><strong>Distance:</strong> the nearest of the dead, Jeffrey Miller, was about 80 metres away. Some victims were not protesting at all.[1]</li>
  <li><strong>The strike:</strong> a national student strike had begun on 1 May. After Kent State more than four million students walked out at hundreds of universities, colleges and high schools.[1]</li>
  <li><strong>Jackson State:</strong> ten days later, police fired on students at Jackson State, a historically Black college in Mississippi, killing two. It drew far less attention.[1]</li>
</ul>`,
  voices: [
    { q: "Dare to struggle, dare to win! Strike May 4th.", who: "Student strike poster", when: "May 1970", src: ["Wikimedia Commons, 'May 4th Strike Poster'", "https://commons.wikimedia.org/wiki/File:May_4th_Strike_Poster.jpg"] }
  ],
  gallery: ["ksGuardView"],
  sources: [
    ["Wikipedia, 'Kent State shootings', on the background, the shooting, the strike and the aftermath.", "https://en.wikipedia.org/wiki/Kent_State_shootings"],
    ["Wikipedia, 'Opposition to United States involvement in the Vietnam War'.", "https://en.wikipedia.org/wiki/Opposition_to_United_States_involvement_in_the_Vietnam_War"],
    ["Wikipedia, 'Jackson State killings'.", "https://en.wikipedia.org/wiki/Jackson_State_killings"]
  ],
  next: `
<ul>
  <li><strong>Blame:</strong> a Gallup poll the day after found that 58% of Americans blamed the students and 11% the National Guard.[1]</li>
  <li><strong>The commission:</strong> a presidential commission called the shooting "unnecessary, unwarranted, and inexcusable".[1]</li>
  <li><strong>No convictions:</strong> eight guardsmen were charged, and acquitted in 1974. A civil case ended in 1979 with a settlement and a statement of regret.[1]</li>
  <li><strong>The war:</strong> US combat troops left Vietnam in 1972–73, and the draft ended in 1973.[2]</li>
</ul>`,
  why: `
<p>Kent State showed Americans their own government killing its own students. It deepened the divide over the war, and made the anti-war movement impossible to ignore.[1][2]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Was there an order?</strong> Whether the guardsmen were ordered to fire, or feared for their lives, has never been settled.[1]</li>
  <li><strong>Who is remembered?</strong> The killings at Jackson State, where the victims were Black, received much less attention than those at Kent State.[1][3]</li>
  <li><strong>A divided country:</strong> many Americans supported the Guard. Days later, construction workers in New York attacked anti-war protesters in what became known as the Hard Hat Riot.[2]</li>
</ul>`,
  evidence: `
<ul>
  <li>A student, John Filo, photographed a 14-year-old girl kneeling over Jeffrey Miller's body. The picture won the Pulitzer Prize and became one of the best-known images of the era.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>Kent State holds a candlelight vigil every year on 4 May. Markers show where each student fell.[1]</li>
  <li>The site was listed as a National Historic Landmark in 2016.[1]</li>
</ul>`,
  questions: [
    "Why did the invasion of Cambodia set off protests across the country?",
    "Why did so many Americans blame the students?",
    "Why did the deaths at Jackson State get less attention?",
    "How might the shootings have changed how people saw the war?"
  ],
  similar: [{ id: "tlatelolco" }, { id: "athens1973" }, { id: "tiananmen" }, { id: "soweto" }],
  more: [["online", "Wikipedia: Kent State shootings", "https://en.wikipedia.org/wiki/Kent_State_shootings"]]
},
/* ------------------------------------------------------------------ WOUNDED KNEE */
{
  id: "woundedknee1973",
  title: "The Occupation of Wounded Knee",
  place: "Wounded Knee, Pine Ridge Reservation, South Dakota, United States",
  date: "27 February – 8 May 1973",
  year: 1973, lat: 43.1450, lon: -102.3640, theme: "civil",
  teaser: "At the site of the 1890 massacre, Oglala Lakota and American Indian Movement activists took over a village and held it for 71 days against the FBI and federal marshals. They demanded an end to a corrupt tribal government — and that the US keep its treaties.",
  hero: "wkBunker",
  background: `
<p>In 1890 the US Army killed some 250 or more Lakota men, women and children at Wounded Knee Creek. By the 1970s the Pine Ridge Reservation was one of the poorest places in the United States.[1]</p>
<ul>
  <li><strong>A divided reservation:</strong> many Oglala accused the tribal president, Richard Wilson, of corruption and of using a private militia, the "GOONs", against opponents. An attempt to impeach him failed.[1]</li>
  <li><strong>The movement:</strong> the American Indian Movement (AIM), founded in Minneapolis in 1968, had drawn attention to Native rights with protests such as the occupation of Alcatraz.[1]</li>
</ul>`,
  people: [
    { n: "Russell Means and Dennis Banks", r: "AIM leaders at Wounded Knee." },
    { n: "Richard Wilson", r: "President of the Oglala Sioux Tribe." },
    { n: "Frank Clearwater and Buddy Lamont", r: "Two of the occupiers, shot dead during the siege." },
    { n: "Sacheen Littlefeather", r: "Spoke about Wounded Knee at the Academy Awards on Marlon Brando's behalf." }
  ],
  happened: `
<p>On 27 February 1973 about 200 Oglala Lakota and AIM activists seized the village of Wounded Knee. They chose it for the memory of the 1890 massacre.[1]</p>
<ul>
  <li><strong>The siege:</strong> federal marshals, the FBI and other forces surrounded the village with armoured vehicles. The two sides exchanged gunfire for weeks.[1]</li>
  <li><strong>Deaths:</strong> a US marshal was shot and paralysed. Frank Clearwater was fatally wounded in April, and Buddy Lamont, an Oglala, was killed. A Black civil rights activist, Ray Robinson, who had joined the occupiers, disappeared; it was later said he had been killed by AIM members.[1]</li>
  <li><strong>Sympathy:</strong> polls showed widespread public sympathy. At the Oscars in March, Sacheen Littlefeather refused Brando's award in protest at the treatment of Native Americans.[1]</li>
  <li><strong>The end:</strong> after Lamont's death, the two sides agreed a truce, and the occupation ended on 8 May.[1]</li>
</ul>`,
  voices: [
    { q: "The Independent Oglala Nation.", who: "The name the occupiers declared for their territory", when: "March 1973", src: ["Wikipedia, 'Wounded Knee Occupation'", "https://en.wikipedia.org/wiki/Wounded_Knee_Occupation"] }
  ],
  gallery: ["wkCemetery"],
  sources: [
    ["Wikipedia, 'Wounded Knee Occupation', on the causes, the siege and the aftermath.", "https://en.wikipedia.org/wiki/Wounded_Knee_Occupation"],
    ["Wikipedia, 'American Indian Movement'.", "https://en.wikipedia.org/wiki/American_Indian_Movement"],
    ["Wikipedia, 'Wounded Knee Massacre', on the killings of 1890.", "https://en.wikipedia.org/wiki/Wounded_Knee_Massacre"]
  ],
  next: `
<ul>
  <li><strong>Trials:</strong> Banks and Means were charged, but in 1974 a federal judge dismissed the case because of misconduct by the prosecution.[1]</li>
  <li><strong>Violence:</strong> Wilson was re-elected in 1974 amid claims of fraud. In the following three years many people died violently on the reservation. AIM counted 64 unsolved murders; an FBI report in 2000 disputed this.[1]</li>
</ul>`,
  why: `
<p>Wounded Knee brought Native American grievances — broken treaties, poverty and control of their own government — to the whole world. It was a turning point in the fight for Native self-determination.[1][2]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Who spoke for the Lakota?</strong> The occupiers said they represented traditional Oglala; Wilson and his supporters called them outsiders. The conflict divided families on the reservation for years.[1]</li>
  <li><strong>Violence inside the movement:</strong> the disappearance of Ray Robinson, and the later murder of the AIM activist Anna Mae Aquash, raised hard questions about AIM itself.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Journalists were inside the village for much of the siege, until the government restricted access. Their photographs and reports, and FBI files, are the main records.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>Mary Brave Bird, who gave birth during the siege, described it in her memoir <em>Lakota Woman</em> (1990).[1]</li>
</ul>`,
  questions: [
    "Why did the occupiers choose Wounded Knee?",
    "Why were the occupiers angry with their own tribal government, as well as the US government?",
    "Why did so many Americans sympathise with the occupation?",
    "What does Wounded Knee tell us about the link between the past and protest?"
  ],
  similar: [{ id: "alcatraz" }, { id: "standingrock" }, { id: "landmarch1975" }, { id: "dayofmourning" }],
  more: [["online", "Wikipedia: Wounded Knee Occupation", "https://en.wikipedia.org/wiki/Wounded_Knee_Occupation"]]
},
/* ------------------------------------------------------------------ LAND MARCH */
{
  id: "landmarch1975",
  title: "The Māori Land March",
  place: "Te Hāpua to Parliament, Wellington, New Zealand",
  date: "14 September – 13 October 1975",
  year: 1975, lat: -41.2784, lon: 174.7767, theme: "earth",
  teaser: "Led by 79-year-old Whina Cooper, fifty people set out from the northern tip of New Zealand to walk to Parliament. A month and 1,100 kilometres later, 5,000 marchers arrived with a petition: 'Not one more acre of Māori land.'",
  hero: "lmBridge",
  background: `
<p>Since the Treaty of Waitangi in 1840, Māori had lost most of their land, through war, confiscation and sales. Laws in the 1950s and 1960s allowed the government to take or convert land it called "unproductive" or "uneconomic".[1]</p>
<ul>
  <li><strong>The plan:</strong> in March 1975 a hui (meeting) at Māngere decided on a march the length of the North Island. It brought together elders like Whina Cooper and the young activists of Ngā Tamatoa.[1]</li>
</ul>`,
  people: [
    { n: "Whina Cooper", r: "A 79-year-old leader from Northland who led the march." },
    { n: "Titewhai Harawira", r: "One of the main organisers." },
    { n: "Bill Rowling", r: "Prime Minister of New Zealand, who received the petition." }
  ],
  happened: `
<p>On 14 September 1975 about 50 marchers set out from Te Hāpua, near the northern tip of New Zealand.[1]</p>
<ul>
  <li><strong>Marae to marae:</strong> each night they stayed at a marae, a Māori meeting place. Cooper spoke with local people, who signed the petition and often joined the march.[1]</li>
  <li><strong>Young and old:</strong> young organisers did much of the daily work of the march, while elders spoke on the marae.[1]</li>
  <li><strong>Arrival:</strong> on 13 October, after 29 days and 1,100 kilometres, about 5,000 marchers reached Parliament in Wellington. Cooper handed the Prime Minister a petition with 60,000 signatures.[1]</li>
  <li><strong>The embassy:</strong> some marchers then camped on the Parliament grounds as a "Māori embassy".[1]</li>
</ul>`,
  voices: [
    { q: "Not one more acre of Māori land.", who: "Slogan of the march", when: "1975", src: ["Wikipedia, 'Māori land march'", "https://en.wikipedia.org/wiki/M%C4%81ori_land_march"] }
  ],
  gallery: ["lmParliament"],
  sources: [
    ["Wikipedia, 'Māori land march', on its background, route and impact.", "https://en.wikipedia.org/wiki/M%C4%81ori_land_march"],
    ["Wikipedia, 'Whina Cooper'.", "https://en.wikipedia.org/wiki/Whina_Cooper"],
    ["Wikipedia, 'Waitangi Tribunal'.", "https://en.wikipedia.org/wiki/Waitangi_Tribunal"]
  ],
  next: `
<ul>
  <li><strong>Bastion Point:</strong> the march was followed by other land protests, such as the 506-day occupation of Bastion Point in Auckland in 1977–78.[1]</li>
  <li><strong>The Tribunal:</strong> the Waitangi Tribunal, set up in 1975 to hear Māori claims, was given power in 1985 to look at claims going back to 1840.[3]</li>
</ul>`,
  why: `
<p>The march was a turning point in the Māori renaissance of the 1970s. It made the loss of Māori land a national issue, and set a pattern of hīkoi — protest marches — used again and again since.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Elders and activists:</strong> the march joined traditional leaders and young radicals, but they did not always agree. Cooper later disagreed with those who stayed at the "embassy".[2]</li>
  <li><strong>What changed?</strong> The march won no new law at once, but it changed how many New Zealanders saw the Treaty of Waitangi.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>The petition and the march's own leaflets are kept at Archives New Zealand.</li>
</ul>`,
  memory: `
<ul>
  <li>Photographs of Whina Cooper walking hand in hand with her granddaughter at the start of the march became famous. The film <em>Whina</em> (2022) tells her story.[1][2]</li>
</ul>`,
  questions: [
    "Why did the march start at the very top of New Zealand?",
    "Why did the march stop at marae each night?",
    "Why might it matter that the march was led by an elder in her late seventies?",
    "How can a march change things without winning a new law at once?"
  ],
  similar: [{ id: "parihaka" }, { id: "maoripetition" }, { id: "dayofmourning" }, { id: "woundedknee1973" }],
  more: [["online", "Wikipedia: Māori land march", "https://en.wikipedia.org/wiki/M%C4%81ori_land_march"]]
}
);
