/* National stories, batch 8 (5 December 2026): Kenya, Pakistan, Turkey and Canada.
   Same format as data/nations.js. Facts are drawn from the stories on this site and from the sources listed. */
window.NATIONS = window.NATIONS || [];
window.NATIONS.push(
/* ================================================================== KENYA */
{
  id: "kenya", country: "Kenya",
  title: "Kenya from below",
  teaser: "Dockers who stopped a colonial port, Mau Mau fighters and the detainees of the camps, crowds who defied a one-party state on Saba Saba, women who planted millions of trees, and a generation that read the Finance Bill line by line: Kenya from below.",
  hero: "maumau",
  intro: `<p>Kenya's official story often begins with a peaceful handover of power in 1963. The stories here begin earlier and run later: with workers who struck for equal pay, a rebellion over land crushed with mass detention, and a long struggle — still going on — to make the independent state answer to its people.</p>`,
  told: [
    ["Kenya's highlands were empty land, made productive by settlers.", "From 1902 to 1961 the colonial government officially reserved the highlands — the heart of settler farming — for the exclusive use of Europeans.[1]"],
    ["Independence was negotiated peacefully.", "It followed the Mau Mau rebellion and a colonial emergency of mass detention and torture, for which Britain paid £19.9 million in compensation to 5,228 Kenyan victims in 2013."],
    ["Multi-party democracy came in 1992.", "It was forced on a one-party state by protest: on Saba Saba, 7 July 1990, at least twenty people were killed demanding it."]
  ],
  chapters: [
    { id: "colony", years: "1947 – 1963", title: "Land and freedom",
      lede: "Workers struck and fighters took to the forests.",
      body: `<p>In January 1947, 15,000 workers brought the port of Mombasa to a halt for equal pay, and won higher wages. In 1952 the colonial government declared a State of Emergency against the Mau Mau rebellion over land and freedom. Fighters held out in the forests; tens of thousands were detained in camps. Kenya became independent on 12 December 1963.</p>`,
      paid: "The Mau Mau fighters and the detainees of the camps.",
      stories: ["mombasa1947", "maumau"] },
    { id: "secondliberation", years: "1990 – 2010", title: "The second liberation",
      lede: "Independent Kenya became a one-party state — and Kenyans fought to open it up.",
      body: `<p>On 7 July 1990 crowds defied a ban to rally for multi-party democracy; in December 1991 the one-party law was repealed. Wangari Maathai's Green Belt Movement had women plant millions of trees, and in 1989 she stopped a skyscraper in Nairobi's main park. After a disputed election in 2007, violence killed around 1,300 people and displaced up to 600,000.[2] In 2010 Kenyans approved a new constitution by 67% in a referendum.[3]</p>`,
      paid: "The dead of Saba Saba; the victims of the violence of 2007–08.[2]",
      stories: ["sabasaba1990", "greenbelt"] },
    { id: "genz", years: "2024 – today", title: "Gen Z",
      lede: "A generation that organised online forced a president to back down.",
      body: `<p>In 2024 young Kenyans translated the Finance Bill into local languages, shared MPs' phone numbers and filled the streets. The bill was withdrawn — but at least 60 people were killed in 2024, and dozens more when protests returned in 2025.</p>`,
      paid: "The young people shot by police in 2024 and 2025.",
      stories: ["kenya2024"] }
  ],
  memory: `<ul>
  <li>Mau Mau remained officially banned in Kenya until 2003; a statue of the Mau Mau leader Dedan Kimathi now stands in central Nairobi.</li>
  <li>Every 7 July, Saba Saba is marked with demonstrations.</li>
  <li>In 2004 Wangari Maathai became the first African woman to win the Nobel Peace Prize.</li>
</ul>`,
  debates: `<ul>
  <li><strong>Mau Mau:</strong> a war of liberation, or also a civil war among the Kikuyu, between rebels and loyalists? Historians stress both — and independent Kenya kept the movement banned until 2003.</li>
  <li><strong>The 2010 constitution:</strong> has it lived up to its promise? The killings of protesters in 2024 and 2025 have made the question urgent.</li>
</ul>`,
  sources: [
    ["Wikipedia, 'White Highlands'.", "https://en.wikipedia.org/wiki/White_Highlands"],
    ["Wikipedia, '2007–2008 Kenyan crisis'.", "https://en.wikipedia.org/wiki/2007%E2%80%932008_Kenyan_crisis"],
    ["Wikipedia, 'Constitution of Kenya'.", "https://en.wikipedia.org/wiki/Constitution_of_Kenya"]
  ]
},
/* ================================================================== PAKISTAN */
{
  id: "pakistan", country: "Pakistan",
  title: "Pakistan from below",
  teaser: "Pashtun 'Servants of God' who would not run from machine guns, students who brought down a field marshal, women who marched against martial law, tenant farmers who told the army 'ownership or death', and lawyers in black coats: Pakistan from below.",
  hero: "lahore1983",
  intro: `<p>For much of its history Pakistan has been ruled by its army, directly or from behind the scenes. Yet it also has a deep tradition of resistance: non-violent Pashtuns in the 1930s, students and workers in 1968, women under General Zia, peasants against the army's own farms, and lawyers who defended the courts.</p>`,
  told: [
    ["Pakistan was born in a peaceful transfer of power.", "Partition in 1947 displaced between 12 and 20 million people. Estimates of the dead range from 200,000 to 2 million; most scholars accept about a million.[1]"],
    ["The army has saved Pakistan from its politicians.", "General Zia overthrew the elected prime minister Zulfikar Ali Bhutto in 1977; Bhutto was executed less than two years later.[2]"],
    ["Pakistan lost its east to Indian intervention.", "In 1971 Pakistani soldiers and allied militias killed between 300,000 and 3 million Bengalis, by the range of estimates; Pakistan's own commission put civilian deaths at 26,000.[3]"]
  ],
  chapters: [
    { id: "raj", years: "1930 – 1947", title: "Against the Raj",
      lede: "A non-violent army of Pashtuns.",
      body: `<p>In 1930 British troops opened fire on members of the Khudai Khidmatgar, the 'Servants of God', in Peshawar's Storytellers' Bazaar. Many stood their ground without fighting back; Indian soldiers who refused to shoot were jailed. In 1947 the British left, and India was partitioned in an explosion of violence.[1]</p>`,
      paid: "The dead of Qissa Khwani; the victims of Partition.[1]",
      stories: ["qissakhwani"] },
    { id: "generals", years: "1968 – 1988", title: "Against the generals",
      lede: "Students toppled one military ruler; women defied another.",
      body: `<p>In 1968–69 a student killed by police in Rawalpindi set off an uprising across both halves of Pakistan that forced Ayub Khan out. The army's refusal to hand power to the winners of the 1970 election led to war and the independence of Bangladesh.[3] In 1983, under General Zia's martial law, women marched in Lahore against a law that would make a woman's testimony worth half a man's — the first public protest against the dictatorship.[2]</p>`,
      paid: "The Bengalis killed in 1971; the women beaten on Mall Road.[3]",
      stories: ["pakistan1968", "lahore1983"] },
    { id: "land", years: "2000 – 2009", title: "Land and law",
      lede: "Peasants defied the army as landlord, and lawyers defied a general.",
      body: `<p>From 2000, tenant farmers on the army's farms in Okara refused new contracts under the slogan 'ownership or death', and faced paramilitary Rangers. In 2007 General Musharraf suspended the chief justice; lawyers in black coats marched for two years until the judges were restored.</p>`,
      paid: "The Okara farmers killed and the children beaten; the more than 40 killed in Karachi on 12 May 2007.",
      stories: ["okara2000", "lawyers2007"] }
  ],
  memory: `<ul>
  <li>Since 2012, 12 February — the date of the women's march in Lahore — has been Pakistan's National Women's Day.</li>
</ul>`,
  debates: `<ul>
  <li><strong>1971:</strong> how many died, and was it genocide? Bangladesh says up to 3 million; Pakistan's official inquiry gave far lower figures. The question still divides the two countries.[3]</li>
  <li><strong>The army's role:</strong> many Pakistanis credit the army with holding the country together; its critics say it has blocked democracy and grown rich on land and business.</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Partition of India'.", "https://en.wikipedia.org/wiki/Partition_of_India"],
    ["Wikipedia, 'Muhammad Zia-ul-Haq'.", "https://en.wikipedia.org/wiki/Muhammad_Zia-ul-Haq"],
    ["Wikipedia, '1971 Bangladesh genocide'.", "https://en.wikipedia.org/wiki/1971_Bangladesh_genocide"]
  ]
},
/* ================================================================== TURKEY */
{
  id: "turkey", country: "Turkey",
  title: "Turkey from below",
  teaser: "Workers who marched across Istanbul to save their union, the May Day crowd shot from the rooftops, mothers who sit every Saturday for the disappeared, tobacco workers who camped in the Ankara winter, and a park that became a nation's protest: Turkey from below.",
  hero: "gezi",
  intro: `<p>Modern Turkey has been shaped by three military coups and an army that long saw itself as the guardian of the state. Through it all, workers, Kurds, mothers and young people have organised — and been met, again and again, by the batons, courts and prisons of governments of every stripe.</p>`,
  told: [
    ["The Republic was founded on a clean slate.", "It was founded on the ruins of an empire whose government, in 1915–16, deported between 800,000 and 1.2 million Armenians on death marches. Most historians call it genocide; the Turkish state rejects the term.[1]"],
    ["The 1980 coup restored order.", "After the coup of 1980, between 250,000 and 650,000 people were detained, hundreds of thousands tortured and 50 executed.[2]"],
    ["The Kurdish conflict was a fight against terrorism.", "Between 1984 and 2012 an estimated 40,000 people died, most of them Kurdish civilians, and both sides were accused of grave abuses.[3]"]
  ],
  chapters: [
    { id: "workers", years: "1970 – 1980", title: "Workers and the square",
      lede: "A new left-wing union movement filled the streets — and was shot at.",
      body: `<p>In June 1970, when the government changed the law to shut down the DİSK union confederation, workers walked out of more than a hundred factories and marched on Istanbul. On 1 May 1977, half a million people filled Taksim Square; shots from the rooftops and the crush that followed killed dozens. No one was convicted. The violence of the late 1970s ended in the coup of 1980.[2]</p>`,
      paid: "The dead of Taksim; the detainees and the tortured after 1980.[2]",
      stories: ["haziran1970", "taksim1977"] },
    { id: "disappeared", years: "1984 – 2010", title: "The disappeared, and the tents",
      lede: "Mothers searched for their children; workers camped in the snow.",
      body: `<p>In the war in the south-east, many people disappeared in state custody.[3] From 1995 their mothers sat every Saturday in Istanbul's Galatasaray Square holding their photographs. In the winter of 2009–10, tobacco workers — Turkish and Kurdish together — camped for 78 days in Ankara against the closure of their factories.</p>`,
      paid: "The disappeared of the 1990s, and their families.[3]",
      stories: ["saturdaymothers", "tekel2009"] },
    { id: "gezi", years: "2013 – today", title: "Gezi",
      lede: "A sit-in to save a park became a nationwide revolt.",
      body: `<p>In 2013 a protest to save the trees of Gezi Park grew into demonstrations by millions against Recep Tayyip Erdoğan's government. The park was saved. Many protesters were prosecuted, and in 2022 the philanthropist Osman Kavala was sentenced to aggravated life imprisonment.</p>`,
      paid: "Those killed and injured in 2013; Osman Kavala and the others imprisoned.",
      stories: ["gezi"] }
  ],
  memory: `<ul>
  <li>For decades after 1977, May Day rallies in Taksim Square were banned; police still use tear gas to stop workers marching there.</li>
  <li>The Saturday Mothers held their 700th vigil in 2018 — and were banned and detained.</li>
</ul>`,
  debates: `<ul>
  <li><strong>1915:</strong> the Turkish state maintains that the deportation of Armenians was a legitimate wartime measure; most historians and many states call it genocide.[1]</li>
  <li><strong>The army:</strong> was it a guardian of the secular republic, or the main obstacle to democracy? Turks have argued over it through every coup and attempted coup.</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Armenian genocide'.", "https://en.wikipedia.org/wiki/Armenian_genocide"],
    ["Wikipedia, '1980 Turkish coup d'état'.", "https://en.wikipedia.org/wiki/1980_Turkish_coup_d%27%C3%A9tat"],
    ["Wikipedia, 'Kurdish–Turkish conflict (1978–present)'.", "https://en.wikipedia.org/wiki/Kurdish%E2%80%93Turkish_conflict_(1978%E2%80%93present)"]
  ]
},
/* ================================================================== CANADA */
{
  id: "canada", country: "Canada",
  title: "Canada from below",
  teaser: "The Métis who made their own government, a city that went on strike for six weeks, students who marched for French, the Mohawk at Kanehsatà:ke, and the Inuit who won a territory of their own: Canada from below.",
  hero: "winnipeg",
  intro: `<p>Canada likes to see itself as peaceful, tolerant and fair. Its history from below is rougher: Indigenous peoples whose land and children were taken, workers who struck and were charged by mounted police, and French-speaking Quebecers who fought to live in their own language.</p>`,
  told: [
    ["Canada was settled peacefully.", "For more than a century, around 150,000 Indigenous children were placed in residential schools designed to assimilate them. In 2015 the Truth and Reconciliation Commission concluded that the system was a cultural genocide.[1]"],
    ["Canada has always been a refuge.", "From 1942 to 1949 Canada forcibly relocated and interned more than 22,000 Japanese Canadians, most of them citizens by birth. The government apologised in 1988.[2]"],
    ["Canadians won their rights through polite negotiation.", "Workers fought for the right to bargain collectively: the Winnipeg General Strike of 1919 ended with mounted police charging the crowd on 'Bloody Saturday'."]
  ],
  chapters: [
    { id: "west", years: "1885", title: "The North-West",
      lede: "The Métis and their allies resisted the new Dominion.",
      body: `<p>In 1885 the Métis, threatened by surveyors who ignored their river farms, set up their own government under Louis Riel; starving Cree and Assiniboine fighters joined them. Riel was hanged for treason, and eight Indigenous men were hanged in the largest mass hanging in Canadian history.</p>`,
      paid: "Louis Riel; the eight men hanged at Battleford.",
      stories: ["riel"] },
    { id: "workers", years: "1919 – 1969", title: "Workers and language",
      lede: "A general strike, and a fight over French.",
      body: `<p>In 1919, 30,000 workers brought Winnipeg to a halt for six weeks. In 1969, ten to fifteen thousand students and workers marched on McGill demanding a French-language university in Montreal; UQAM was founded within a month.</p>`,
      paid: "The strikers killed and injured on Bloody Saturday; the strike leaders jailed.",
      stories: ["winnipeg", "mcgill1969"] },
    { id: "indigenous", years: "1990 – today", title: "Land and self-government",
      lede: "Indigenous peoples defended their land and won new rights.",
      body: `<p>In 1990, when a town planned to extend a golf course over a Mohawk burial ground, Kanien'kehá:ka people barricaded the road, beginning a 78-day standoff with police and the army. In 1999, after the largest land claim in Canadian history, the Inuit won a territory of their own: Nunavut. The last federally funded residential school had closed in 1996, only three years before.[3]</p>`,
      paid: "The children who never came home from the residential schools.[1]",
      stories: ["oka", "nunavut"] }
  ],
  memory: `<ul>
  <li>Since 2021, 30 September has been Canada's National Day for Truth and Reconciliation, a federal statutory holiday honouring residential school survivors.[4]</li>
  <li>In 1988 the government apologised to Japanese Canadians and announced a compensation package.[2]</li>
  <li>In 2010 Canada apologised for the High Arctic relocation of Inuit families.</li>
</ul>`,
  debates: `<ul>
  <li><strong>Genocide?</strong> The Truth and Reconciliation Commission called the residential schools a cultural genocide; some have gone further, and others reject the word. The debate goes on.[1]</li>
  <li><strong>Riel:</strong> traitor or founder? Riel's execution divided French and English Canada in 1885; today he is widely honoured as a founder of Manitoba.</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Canadian Indian residential school system'.", "https://en.wikipedia.org/wiki/Canadian_Indian_residential_school_system"],
    ["Wikipedia, 'Internment of Japanese Canadians'.", "https://en.wikipedia.org/wiki/Internment_of_Japanese_Canadians"],
    ["The Canadian Encyclopedia, 'Residential Schools in Canada'.", "https://www.thecanadianencyclopedia.ca/en/article/pensionnats"],
    ["Government of Canada, 'National Day for Truth and Reconciliation'.", "https://www.canada.ca/en/canadian-heritage/campaigns/national-day-truth-reconciliation.html"]
  ]
}
);
