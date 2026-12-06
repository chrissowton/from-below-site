/* New stories, 6 December 2026 (batch 20, part 2): Quit India (1942), the British General Strike (1926), Hong Kong
   (2019–20), the George Floyd protests (2020) and the school strikes for climate (2018–19). Written from the cited sources.
   Recent events: cautious wording, figures attributed. */
window.EVENTS.push(
/* ------------------------------------------------------------------ QUIT INDIA */
{
  id: "quitindia1942",
  title: "Quit India",
  place: "Gowalia Tank Maidan, Bombay, and across India",
  date: "8 August 1942 – 1945",
  year: 1942, lat: 18.9621, lon: 72.8097, theme: "freedom",
  teaser: "In the middle of the Second World War, Gandhi told the British to leave India and told Indians to 'do or die'. Within hours the whole Congress leadership was in jail. What followed was the biggest rising against British rule since 1857.",
  hero: "qiPicket",
  background: `
<p>In 1939 the Viceroy took India into the Second World War without asking any Indian leader. The Congress party offered to support the war in return for independence, and was refused.[1]</p>
<ul>
  <li><strong>The Cripps Mission:</strong> in 1942, with Japan's army at India's border, Britain sent Sir Stafford Cripps to win Indian support. He offered self-rule only after the war, and the talks failed.[1]</li>
  <li><strong>Hardship:</strong> prices had doubled and taxes risen sharply during the war.[1]</li>
</ul>`,
  people: [
    { n: "Mahatma Gandhi", r: "Launched the movement and was jailed the next morning." },
    { n: "Aruna Asaf Ali", r: "A young Congress member who raised the flag in Bombay after the leaders' arrest, then went underground." },
    { n: "Matangini Hazra", r: "A 73-year-old woman shot dead while leading a march in Bengal." },
    { n: "Kanaklata Barua", r: "A 17-year-old shot dead in Assam while carrying the national flag." }
  ],
  happened: `
<p>On 8 August 1942, at the Gowalia Tank Maidan in Bombay, the All India Congress Committee demanded an end to British rule, and Gandhi called on Indians to "do or die".[1]</p>
<ul>
  <li><strong>Arrests:</strong> within hours almost the entire Congress leadership was imprisoned without trial. Most stayed in jail until the end of the war.[1]</li>
  <li><strong>Without leaders:</strong> people acted on their own. There were strikes, boycotts and marches. In places, government buildings were burned, and railway and telegraph lines were cut.[1]</li>
  <li><strong>Parallel governments:</strong> in Ballia, Satara and Tamluk, local people overthrew the British administration and set up their own. In Tamluk it lasted until 1944.[1]</li>
  <li><strong>Underground:</strong> leaders in hiding ran secret radio stations and printed pamphlets.[1]</li>
  <li><strong>Repression:</strong> the British made over 100,000 arrests, imposed mass fines and flogged demonstrators in public. Hundreds of people were killed, many shot by police or the army.[1]</li>
</ul>`,
  voices: [
    { q: "Do or die.", who: "Mahatma Gandhi, Quit India speech", when: "8 August 1942", src: ["Wikipedia, 'Quit India Movement'", "https://en.wikipedia.org/wiki/Quit_India_Movement"] }
  ],
  gallery: ["qiStamp"],
  sources: [
    ["Wikipedia, 'Quit India Movement', on its causes, course, repression and opponents.", "https://en.wikipedia.org/wiki/Quit_India_Movement"],
    ["Wikipedia, 'Aruna Asaf Ali'.", "https://en.wikipedia.org/wiki/Aruna_Asaf_Ali"],
    ["Wikipedia, 'Usha Mehta', on the secret Congress Radio of 1942.", "https://en.wikipedia.org/wiki/Usha_Mehta"]
  ],
  next: `
<ul>
  <li><strong>Crushed:</strong> by 1943 the rising had largely been put down. The jailed leaders were released in 1945.[1]</li>
  <li><strong>Independence:</strong> two years later, in 1947, Britain left India. Historians argue about how much Quit India had to do with it.[1]</li>
</ul>`,
  why: `
<p>The Viceroy, Lord Linlithgow, called it "by far the most serious rebellion since 1857". Quit India showed that ordinary Indians would act even without their leaders, and that Britain could hold India only by force.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Not everyone joined:</strong> the Muslim League, the Hindu Mahasabha and the Communist Party of India all opposed the movement. The Communists backed the war once the Soviet Union was attacked.[1]</li>
  <li><strong>Non-violent?</strong> Gandhi's movement included sabotage and attacks on government buildings. Was this a betrayal of his ideas, or what happens when leaders are jailed?[1]</li>
  <li><strong>In wartime:</strong> critics argued that a rising during a war against fascism helped Japan. Supporters replied that India could not fight for freedom abroad while being denied it at home.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Much of what we know comes from British police and army reports, and from memoirs written after independence.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>9 August, the day of the arrests, is remembered in India as August Kranti Day. The Gowalia Tank Maidan is now called August Kranti Maidan.[1]</li>
  <li>India has issued stamps and a coin marking the anniversary.[1]</li>
</ul>`,
  questions: [
    "Why did Gandhi launch the movement in the middle of a war?",
    "What happened when the leaders were taken away?",
    "Why did some Indian groups oppose the movement?",
    "How much did Quit India have to do with independence five years later?"
  ],
  similar: [{ id: "saltmarch" }, { id: "amritsar1919" }, { id: "india1857" }, { id: "egypt1919" }],
  more: [["online", "Wikipedia: Quit India Movement", "https://en.wikipedia.org/wiki/Quit_India_Movement"]]
},
/* ------------------------------------------------------------------ GENERAL STRIKE */
{
  id: "generalstrike1926",
  title: "The General Strike of 1926",
  place: "London and across Britain",
  date: "4 – 12 May 1926",
  year: 1926, lat: 51.4950, lon: -0.1440, theme: "labour",
  teaser: "When the coal owners cut miners' pay, 1.7 million other workers walked out in support. For nine days Britain's trains, buses and printing presses stopped. Then the union leaders gave in, and the miners fought on alone.",
  hero: "gsTroops",
  background: `
<p>After the First World War, Britain's coal industry was in decline. Coal from Germany flooded the market, and the return to the gold standard in 1925 made British exports more expensive. The mine owners' answer was to cut wages and lengthen hours.[1]</p>
<ul>
  <li><strong>Not a penny:</strong> the Miners' Federation refused, with the slogan "Not a penny off the pay, not a minute on the day". The Trades Union Congress (TUC) promised its support.[1]</li>
  <li><strong>Time to prepare:</strong> in 1925 the government paid a subsidy to keep wages up for nine months, and set up a commission under Sir Herbert Samuel. In March 1926 it recommended a cut of 13.5%. The owners locked the miners out.[1]</li>
</ul>`,
  people: [
    { n: "A. J. Cook", r: "Secretary of the Miners' Federation." },
    { n: "Stanley Baldwin", r: "Conservative Prime Minister." },
    { n: "Winston Churchill", r: "Chancellor of the Exchequer, who ran the government's newspaper during the strike." }
  ],
  happened: `
<p>On 4 May 1926 the TUC called out workers in transport, printing, the docks, iron and steel and other industries. About 1.7 million workers struck in support of 1.2 million locked-out miners.[1]</p>
<ul>
  <li><strong>Organising:</strong> local Councils of Action ran the strike in many towns, issuing permits for food deliveries and supporting pickets.[1]</li>
  <li><strong>Volunteers:</strong> the government had prepared. Middle- and upper-class volunteers, many of them students, drove buses and trains and unloaded ships. Troops and police escorted convoys.[1]</li>
  <li><strong>Newspapers:</strong> with the printers out, the government published the <em>British Gazette</em>, edited by Churchill, and the TUC published the <em>British Worker</em>.[1]</li>
  <li><strong>Violence:</strong> there were clashes between police and pickets in some places, and on 10 May striking miners derailed the Flying Scotsman at Cramlington, near Newcastle. But there was little violence overall.[1]</li>
  <li><strong>The end:</strong> on 12 May the TUC called off the strike, without any guarantee for the miners.[1]</li>
</ul>`,
  voices: [
    { q: "Not a penny off the pay, not a minute on the day.", who: "Slogan of the Miners' Federation of Great Britain", when: "1925–26", src: ["Wikipedia, '1926 United Kingdom general strike'", "https://en.wikipedia.org/wiki/1926_United_Kingdom_general_strike"] }
  ],
  gallery: ["gsVolunteers", "gsTyldesley"],
  sources: [
    ["Wikipedia, '1926 United Kingdom general strike', on the causes, the nine days and the aftermath.", "https://en.wikipedia.org/wiki/1926_United_Kingdom_general_strike"],
    ["Wikipedia, 'Trade Disputes and Trade Unions Act 1927'.", "https://en.wikipedia.org/wiki/Trade_Disputes_and_Trade_Unions_Act_1927"],
    ["Wikipedia, 'A. J. Cook', on the miners' leader.", "https://en.wikipedia.org/wiki/A._J._Cook"]
  ],
  next: `
<ul>
  <li><strong>The miners alone:</strong> the miners held out for months. By the end of November hunger had driven most back to work, on longer hours and lower pay. Many were never taken back.[1]</li>
  <li><strong>Victimisation:</strong> many strikers in other industries were punished when they returned to work.[1]</li>
  <li><strong>The law:</strong> in 1927 the government passed an act making sympathy strikes and general strikes illegal. It was repealed by the Labour government in 1946.[2]</li>
</ul>`,
  why: `
<p>The General Strike was the largest act of solidarity in British history: millions of workers struck for others, not for themselves. Its defeat turned the labour movement away from strikes and towards winning power through Parliament.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Betrayal?</strong> Many miners saw the TUC's surrender as a betrayal. Others argue that the TUC never wanted a revolution, and that the government had won before the strike began.[1]</li>
  <li><strong>Revolution or industrial dispute?</strong> Baldwin called the strike "the road to anarchy". The TUC insisted it was "not making war on the people".[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Both sides' newspapers survive, so we can read how the government and the unions each told the story day by day.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>In mining areas, 1926 was remembered for generations as a time of hunger and of the soup kitchens that kept families alive.[1]</li>
  <li>Memories of 1926 were often recalled during the miners' strike of 1984–85.</li>
</ul>`,
  questions: [
    "Why would workers who were not miners go on strike for them?",
    "Why did the government want to delay the conflict in 1925?",
    "Who were the volunteers, and why did they volunteer?",
    "Was calling off the strike a betrayal or common sense?"
  ],
  similar: [{ id: "minersstrike" }, { id: "winnipeg" }, { id: "tonypandy1910" }, { id: "belgium1893" }],
  more: [["online", "Wikipedia: 1926 United Kingdom general strike", "https://en.wikipedia.org/wiki/1926_United_Kingdom_general_strike"]]
},
/* ------------------------------------------------------------------ HONG KONG */
{
  id: "hongkong2019",
  title: "Hong Kong's Protests of 2019",
  place: "Admiralty and across Hong Kong, China",
  date: "March 2019 – 2020",
  year: 2019, lat: 22.2793, lon: 114.1650, theme: "freedom",
  teaser: "A bill to allow extradition to mainland China brought hundreds of thousands, then far more, onto the streets. The bill was withdrawn, but the protests grew into a movement. A year later, a national security law ended it.",
  hero: "hkRain",
  background: `
<p>When Britain handed Hong Kong back to China in 1997, China promised that the city would keep its own legal system and freedoms for fifty years, under the idea of "one country, two systems".[1]</p>
<ul>
  <li><strong>The bill:</strong> in 2019 the Hong Kong government proposed a law allowing suspects to be sent for trial to places with which it had no extradition treaty, including mainland China. Critics feared it would be used against government opponents.[1]</li>
  <li><strong>Earlier protest:</strong> in 2014 the "Umbrella Movement" had occupied streets for 79 days demanding free elections, without success.</li>
</ul>`,
  people: [
    { n: "Carrie Lam", r: "Chief Executive of Hong Kong." },
    { n: "Chow Tsz-lok", r: "A student who died after a fall near a police operation in November 2019." },
    { n: "Luo Changqing", r: "An elderly cleaner killed by a brick thrown during a clash between protesters and residents." }
  ],
  happened: `
<p>Hundreds of thousands marched on 9 June 2019. On 12 June protesters surrounded the Legislative Council and stopped the bill's second reading; police used tear gas and rubber bullets. The government suspended the bill, and on 16 June an even larger march demanded its withdrawal. Organisers claimed nearly two million people; the police counted far fewer.[1]</p>
<ul>
  <li><strong>Five demands:</strong> protesters demanded the full withdrawal of the bill, an inquiry into the police, an amnesty for those arrested, no description of the protests as "riots", and free elections.[1]</li>
  <li><strong>Escalation:</strong> in July protesters stormed the Legislative Council. At Yuen Long, men in white shirts attacked people in a railway station while police were slow to arrive. Some protesters attacked opponents, journalists and property.[1]</li>
  <li><strong>"Be water":</strong> the movement had no leaders. People organised online and moved quickly from place to place.[1]</li>
  <li><strong>Sieges:</strong> in November police besieged the Chinese University and the Polytechnic University, where protesters had barricaded themselves in.[1]</li>
  <li><strong>The vote:</strong> on 24 November pro-democracy candidates won a landslide in local elections, with a record turnout.[1]</li>
</ul>`,
  voices: [
    { q: "Five demands, not one less.", who: "Slogan of the protesters", when: "2019", src: ["Wikipedia, '2019–2020 Hong Kong protests'", "https://en.wikipedia.org/wiki/2019%E2%80%932020_Hong_Kong_protests"] }
  ],
  gallery: ["hkMarch"],
  sources: [
    ["Wikipedia, '2019–2020 Hong Kong protests', on the bill, the five demands, the course of the protests and the national security law.", "https://en.wikipedia.org/wiki/2019%E2%80%932020_Hong_Kong_protests"],
    ["Wikipedia, 'Hong Kong national security law'.", "https://en.wikipedia.org/wiki/Hong_Kong_national_security_law"],
    ["Wikipedia, 'Umbrella Movement', on the occupation of 2014.", "https://en.wikipedia.org/wiki/Umbrella_Movement"]
  ],
  next: `
<ul>
  <li><strong>The bill withdrawn:</strong> Carrie Lam withdrew the bill on 4 September 2019, but refused the other four demands. In October she banned face masks at protests.[1]</li>
  <li><strong>The pandemic:</strong> COVID-19 largely ended the street protests in early 2020.[1]</li>
  <li><strong>National security law:</strong> in June 2020 Beijing imposed a national security law on Hong Kong. Leading activists, politicians and journalists were arrested, opposition groups and newspapers closed, and many people left the city.[1][2]</li>
</ul>`,
  why: `
<p>These were the largest protests in Hong Kong's history. They won their first demand but led to the end of the city's freedom to protest. Their leaderless tactics were copied by movements around the world.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Who was to blame?</strong> Beijing said foreign powers were behind the unrest. Most observers describe a leaderless movement from within Hong Kong.[1]</li>
  <li><strong>Violence:</strong> protesters were divided over the use of force. Many agreed not to criticise one another's tactics, so that the movement would not split; others feared that violence lost them support.[1]</li>
  <li><strong>The police:</strong> supporters of the government saw the police as restoring order; protesters accused them of brutality. The independent inquiry the protesters demanded was never held.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>The protests were filmed live by thousands of phones and by journalists, making them some of the most recorded protests in history.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>Since 2020, public commemoration of the protests in Hong Kong has become very risky, and they are marked mainly by Hong Kong people living abroad.</li>
</ul>`,
  questions: [
    "Why did an extradition bill cause such a huge reaction?",
    "Why did the protesters keep going after the bill was withdrawn?",
    "What are the strengths and weaknesses of a movement with no leaders?",
    "How did the national security law change Hong Kong?"
  ],
  similar: [{ id: "cantonhk" }, { id: "tiananmen" }, { id: "belarus2020" }, { id: "candlelight2016" }],
  more: [["online", "Wikipedia: 2019–2020 Hong Kong protests", "https://en.wikipedia.org/wiki/2019%E2%80%932020_Hong_Kong_protests"]]
},
/* ------------------------------------------------------------------ GEORGE FLOYD */
{
  id: "floyd2020",
  title: "The George Floyd Protests",
  place: "Minneapolis, United States, and around the world",
  date: "26 May 2020 – late 2020",
  year: 2020, lat: 44.9343, lon: -93.2622, theme: "civil",
  teaser: "A bystander's video showed a police officer kneeling on George Floyd's neck for over nine minutes. In the following weeks between 15 and 26 million Americans protested — probably the largest protest movement in US history — and people marched in more than 60 countries.",
  hero: "flMemorial",
  background: `
<p>Black Americans had long protested against police violence. The Black Lives Matter movement began in 2013, after the man who killed the teenager Trayvon Martin was acquitted, and grew after police killings in Ferguson and elsewhere.[1]</p>
<ul>
  <li><strong>25 May 2020:</strong> in Minneapolis, police arrested George Floyd, a 46-year-old Black man, accused of using a fake $20 note. Officer Derek Chauvin knelt on his neck for 9 minutes and 29 seconds while three other officers looked on. Floyd said he could not breathe, and died.[1][2]</li>
  <li><strong>The video:</strong> a teenager, Darnella Frazier, filmed the killing on her phone. It spread around the world.[2]</li>
</ul>`,
  people: [
    { n: "George Floyd", r: "A 46-year-old man killed by police in Minneapolis." },
    { n: "Darnella Frazier", r: "The 17-year-old who filmed his death." },
    { n: "Derek Chauvin", r: "The police officer convicted of his murder." }
  ],
  happened: `
<p>Protests began in Minneapolis the next day, at the corner where Floyd died, and soon spread to more than 2,000 towns and cities in the United States and over 60 countries.[1]</p>
<ul>
  <li><strong>Mostly peaceful:</strong> researchers found that over 90% of protests involved no injuries or damage.[1]</li>
  <li><strong>And destruction:</strong> in some cities there was arson and looting; in Minneapolis a police station was burned. Insured damage was the highest from civil disorder in US history.[1]</li>
  <li><strong>Force:</strong> some police used violence against protesters and journalists. More than 200 cities imposed curfews, and over 96,000 National Guard and other troops were deployed. By the end of June at least 14,000 people had been arrested.[1]</li>
  <li><strong>Statues:</strong> in Britain, protesters in Bristol toppled the statue of the slave trader Edward Colston and threw it into the harbour.[1]</li>
</ul>`,
  voices: [
    { q: "I can't breathe.", who: "George Floyd, as he was held down", when: "25 May 2020", src: ["Wikipedia, 'Murder of George Floyd'", "https://en.wikipedia.org/wiki/Murder_of_George_Floyd"] }
  ],
  gallery: ["flLafayette"],
  sources: [
    ["Wikipedia, 'George Floyd protests', on the protests, the response and the debate.", "https://en.wikipedia.org/wiki/George_Floyd_protests"],
    ["Wikipedia, 'Murder of George Floyd', on his death and the trial of Derek Chauvin.", "https://en.wikipedia.org/wiki/Murder_of_George_Floyd"],
    ["Wikipedia, 'Black Lives Matter'.", "https://en.wikipedia.org/wiki/Black_Lives_Matter"]
  ],
  next: `
<ul>
  <li><strong>The trial:</strong> in April 2021 Chauvin was found guilty of murder, and sentenced to 22½ years in prison. The other three officers were also convicted.[2]</li>
  <li><strong>Reform:</strong> many cities and states debated or passed police reforms. Calls to "defund the police" divided even supporters of the protests.[1]</li>
  <li><strong>Backlash:</strong> in the years that followed, some reforms were reversed and support for Black Lives Matter fell.[3]</li>
</ul>`,
  why: `
<p>The protests were probably the largest in American history, and they started a worldwide debate about policing, racism and how countries remember their past.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Riots or protests?</strong> Critics focused on looting and arson; supporters pointed out that the great majority of protests were peaceful. Both things were true.[1]</li>
  <li><strong>"Defund":</strong> some meant abolishing police forces, others moving some money to social services. The slogan was popular with some activists but unpopular with most voters.[1]</li>
  <li><strong>Statues:</strong> was toppling statues like Colston's a reckoning with history, or an attack on it? In 2022 the four people charged over Colston were acquitted by a jury.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Darnella Frazier's video was central evidence at the trial. She was given a special Pulitzer Prize citation in 2021.[2]</li>
</ul>`,
  memory: `
<ul>
  <li>The corner where Floyd died, 38th Street and Chicago Avenue, became George Floyd Square, a memorial kept by local people.[2]</li>
  <li>Murals of Floyd were painted in cities around the world.[1]</li>
</ul>`,
  questions: [
    "Why did one video lead to protests around the world?",
    "Can a protest movement be mostly peaceful and still involve violence?",
    "What did 'defund the police' mean, and why was it so disputed?",
    "Why did protests about American policing lead to arguments about statues in Britain?"
  ],
  similar: [{ id: "endsars2020" }, { id: "mangrove9" }, { id: "selma" }, { id: "bristolbus" }],
  more: [["online", "Wikipedia: George Floyd protests", "https://en.wikipedia.org/wiki/George_Floyd_protests"]]
},
/* ------------------------------------------------------------------ CLIMATE STRIKE */
{
  id: "climatestrike2018",
  title: "The School Strikes for Climate",
  place: "Outside the Riksdag, Stockholm, Sweden, and around the world",
  date: "August 2018 – 2019",
  year: 2018, lat: 59.3275, lon: 18.0666, theme: "earth",
  teaser: "A fifteen-year-old sat alone outside Sweden's parliament with a hand-painted sign. Within a year, millions of school students in more than 150 countries were walking out of class on Fridays to demand action on climate change.",
  hero: "csBike",
  background: `
<p>Scientists had warned for decades that burning fossil fuels was heating the planet, but emissions kept rising. In the summer of 2018 Sweden had heatwaves and wildfires.[1]</p>
<ul>
  <li><strong>Earlier strikes:</strong> students had walked out over climate change before, for example on the first day of the Paris climate conference in 2015.[1]</li>
  <li><strong>One student:</strong> Greta Thunberg was fifteen. She said she was inspired by American students who had protested against gun violence after a school shooting in Parkland, Florida.[1]</li>
</ul>`,
  people: [
    { n: "Greta Thunberg", r: "The Swedish student who began the strike." },
    { n: "Vanessa Nakate", r: "A Ugandan climate activist who began striking in Kampala in 2019." }
  ],
  happened: `
<p>On 20 August 2018 Thunberg stopped going to school and sat outside the Riksdag, the Swedish parliament, every day with a sign reading "Skolstrejk för klimatet" — school strike for the climate. After the election in September she carried on every Friday.[1]</p>
<ul>
  <li><strong>Fridays for Future:</strong> students in other countries copied her. By December strikes had taken place in at least 270 cities.[1]</li>
  <li><strong>15 March 2019:</strong> more than a million students took part in 2,200 strikes in 125 countries.[1]</li>
  <li><strong>20 September 2019:</strong> about 4 million people, many of them schoolchildren, joined the largest climate protests in history, including 1.4 million in Germany.[1]</li>
  <li><strong>Criticism:</strong> some politicians in Britain and Australia called the strikes truancy. Australia's prime minister asked for "more learning in schools and less activism". Some students were punished.[1]</li>
</ul>`,
  voices: [
    { q: "Skolstrejk för klimatet. (School strike for the climate.)", who: "Greta Thunberg's sign outside the Riksdag", when: "August 2018", src: ["Wikipedia, 'Fridays for Future'", "https://en.wikipedia.org/wiki/Fridays_for_Future"] }
  ],
  gallery: ["csHelsinki"],
  sources: [
    ["Wikipedia, 'Fridays for Future' (School Strike for Climate), on the beginnings, the global strikes and the reactions.", "https://en.wikipedia.org/wiki/Fridays_for_Future"],
    ["Wikipedia, 'Greta Thunberg'.", "https://en.wikipedia.org/wiki/Greta_Thunberg"],
    ["Wikipedia, 'Vanessa Nakate'.", "https://en.wikipedia.org/wiki/Vanessa_Nakate"]
  ],
  next: `
<ul>
  <li><strong>Support:</strong> thousands of scientists signed letters backing the strikers.[1]</li>
  <li><strong>The pandemic:</strong> COVID-19 ended the mass strikes in 2020. Later global strikes were much smaller.[1]</li>
  <li><strong>Emergency declared:</strong> in 2019 several parliaments, including Britain's, declared a "climate emergency".</li>
</ul>`,
  why: `
<p>The school strikes made young people a powerful voice in climate politics, and turned a scientific warning into a mass movement in a little over a year.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Truancy or citizenship?</strong> Was skipping school a fair way for people too young to vote to be heard?[1]</li>
  <li><strong>Whose movement?</strong> In January 2020 Vanessa Nakate was cropped out of a news agency photograph of white activists at Davos. Many said this showed how activists from the Global South, who often face the worst effects of climate change, were overlooked.[3]</li>
  <li><strong>Did it work?</strong> The strikes changed the conversation, but global emissions kept rising.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>The strikes were organised mostly online, so photographs, videos and posts from thousands of towns record them.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>Greta Thunberg was named Time magazine's Person of the Year in 2019.[2]</li>
</ul>`,
  questions: [
    "Why did one student's protest spread so fast?",
    "Is skipping school a fair way to protest?",
    "Why did the cropping of Vanessa Nakate from a photograph matter to so many people?",
    "How would you judge whether the strikes succeeded?"
  ],
  similar: [{ id: "standingrock" }, { id: "penguins2006" }, { id: "kendeng2016" }, { id: "soweto" }],
  more: [["online", "Wikipedia: Fridays for Future", "https://en.wikipedia.org/wiki/Fridays_for_Future"]]
}
);
