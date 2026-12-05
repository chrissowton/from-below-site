/* New stories, 5 December 2026 (batch 13): the Thammasat massacre, Bloody May Day in Istanbul, Iran's revolution of 1978–79
   and the Green Movement of 2009, the Peace Community of San José de Apartadó, the Hirak of the Rif and Myanmar's
   Civil Disobedience Movement. Written from the cited sources, with figures checked against them. */
window.EVENTS.push(
/* ------------------------------------------------------------------ THAMMASAT */
{
  id: "thammasat1976",
  title: "6 October 1976: The Thammasat Massacre",
  place: "Thammasat University and Sanam Luang, Bangkok",
  date: "6 October 1976",
  year: 1976, lat: 13.757, lon: 100.49, theme: "vote",
  teaser: "Three years after students had driven Thailand's military rulers out, one of the exiled field marshals came home dressed as a monk. Students protested at Thammasat University. At dawn on 6 October, police and right-wing paramilitaries stormed the campus. That evening the army took power again.",
  hero: "thMemorial",
  background: `
<p>In October 1973 a student-led uprising overthrew the military regime of Field Marshal Thanom Kittikachorn, who fled the country with two other leaders.[1]</p>
<ul>
  <li><strong>A divided country:</strong> in the three years that followed, Thai society split between a socialist-minded left and a conservative, royalist right. There were frequent strikes and protests, fragile coalition governments, and fear of the communist victories in neighbouring countries.[1]</li>
  <li><strong>A plan for a coup:</strong> at least two factions of the armed forces concluded that they needed another coup. One planned to bring Thanom back to provoke turmoil that would justify it.[1]</li>
  <li><strong>Violence:</strong> on 24 September 1976, two labour activists putting up anti-Thanom posters in Nakhon Pathom were beaten to death and hung from a gate. The killers were later shown to be police.[1]</li>
</ul>`,
  people: [
    { n: "The students", r: "Of Thammasat and other universities, with workers and others, who protested against Thanom's return." },
    { n: "Thanom Kittikachorn", r: "The field marshal overthrown in 1973, who returned on 19 September 1976 and was ordained as a monk." },
    { n: "The Red Gaurs and Nawaphon", r: "Right-wing paramilitary groups who joined the police at the university." },
    { n: "Neal Ulevich", r: "An Associated Press photographer whose picture of the killings won the Pulitzer Prize." }
  ],
  happened: `
<p>On 19 September 1976 Thanom returned and was ordained as a monk at a temple closely linked to the royal family. Mass protests followed.[1]</p>
<ul>
  <li><strong>The mock hanging:</strong> on 4 October students staged a play at Thammasat re-enacting the hanging of the two activists. A newspaper printed a photograph, claiming one actor looked like the Crown Prince. Army radio stations accused the students of insulting the monarchy, and police and right-wing groups gathered outside the university.[1]</li>
  <li><strong>The assault:</strong> between 5.30 and 11.30 on the morning of 6 October, police used assault rifles, grenade launchers and anti-tank weapons against the students trapped inside. Paramilitaries followed them in. Students were beaten, sexually abused and shot, some after they had surrendered; some were hanged from trees or set on fire.[1]</li>
  <li><strong>The dead:</strong> official reports said 46 were killed, on both sides, and 167 wounded. The organisation that handled the bodies put the number of dead at more than 100.[1]</li>
  <li><strong>The coup:</strong> that evening the military announced that it had seized power to "prevent a Vietnamese-backed communist plot".[1]</li>
</ul>`,
  gallery: ["thCampus"],
  sources: [
    ["Wikipedia, '6 October 1976 massacre', on its background, the events of the day, the death toll and the aftermath.", "https://en.wikipedia.org/wiki/6_October_1976_massacre"],
    ["Thongchai Winichakul, <em>Moments of Silence: The Unforgetting of the October 6, 1976, Massacre in Bangkok</em> (2020).", ""],
    ["Documentation of Oct 6 (Bantuek 6 Tula) project.", "https://doct6.com/"]
  ],
  next: `
<ul>
  <li><strong>Branded communists:</strong> the state branded students, workers and farmers as communists, though there was little evidence for it.[1] Many students fled to join the communist insurgency in the countryside.</li>
  <li><strong>Trial and amnesty:</strong> the last 18 detainees were released two years later under an amnesty. Its broad wording also shielded the perpetrators from any prosecution.[1]</li>
  <li><strong>No one punished:</strong> no one has ever been held to account for the killings.[1]</li>
</ul>`,
  why: `
<p>The massacre ended Thailand's brief democratic opening of 1973–76 and has shaped its politics ever since.</p>
<ul>
  <li>For decades it was barely mentioned in schools or the media. Historians speak of a deliberate "silence" around it.[2]</li>
</ul>`,
  debates: `
<h3>Contested history</h3>
<ul>
  <li><strong>How many died?</strong> Official figures say 46; unofficial figures more than 100. The historian Thongchai Winichakul, himself a student leader at Thammasat in 1976, argues the official toll should be 45.[1]</li>
  <li><strong>Who was responsible?</strong> Some scholars argue that the monarchy contributed to the events by supporting Thanom's return; contemporary American and British diplomats reported its apparent approval of the coup.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Photographs, including Neal Ulevich's Pulitzer-winning image, and autopsy reports.[1]</li>
  <li>The Documentation of Oct 6 project, which has gathered evidence and testimony.[3]</li>
</ul>`,
  memory: `
<ul>
  <li>A memorial sculpture stands at Thammasat University, where the anniversary is marked each year.</li>
</ul>`,
  questions: [
    "Why might bringing back an exiled ruler have been meant to provoke violence?",
    "How was an accusation of insulting the monarchy used against the students?",
    "Why do you think the massacre was surrounded by silence for so long?",
    "What happens to a society when no one is ever punished for a massacre?"
  ],
  similar: [{ id: "thailand1973" }, { id: "tlatelolco" }, { id: "gwangju" }, { id: "fqs1970" }],
  more: [
    ["online", "Wikipedia: 6 October 1976 massacre", "https://en.wikipedia.org/wiki/6_October_1976_massacre"],
    ["read", "Thongchai Winichakul — <em>Moments of Silence</em> (2020)", ""]
  ]
},
/* ------------------------------------------------------------------ TAKSIM 1977 */
{
  id: "taksim1977",
  countryOverride: "Turkey",
  title: "Bloody May Day: Taksim Square, 1977",
  place: "Taksim Square, Istanbul",
  date: "1 May 1977",
  year: 1977, lat: 41.037, lon: 28.985, theme: "labour",
  teaser: "Half a million people filled Taksim Square for May Day. Then shots rang out from the rooftops, armoured vehicles drove into the crowd, and dozens died in the crush. No one was ever convicted. For decades afterwards, the square was closed to workers on May Day.",
  hero: "trTaksim",
  background: `
<p>May Day had not been celebrated publicly in Turkey for almost half a century.[1]</p>
<ul>
  <li><strong>A banned holiday:</strong> Labour Day was first celebrated in Istanbul in 1912, but no celebrations could be held between 1928 and 1975.[1]</li>
  <li><strong>Taksim, 1976:</strong> in 1976 the Confederation of Revolutionary Trade Unions (DİSK) organised a mass rally in Taksim Square.[1]</li>
  <li><strong>Political violence:</strong> the late 1970s in Turkey were years of escalating violence between left and right.[1]</li>
</ul>`,
  people: [
    { n: "The workers of Istanbul", r: "Hundreds of thousands of trade unionists, students and their families who came to the rally." },
    { n: "DİSK", r: "The Confederation of Revolutionary Trade Unions, which organised it." },
    { n: "Meral Özkol", r: "One of the dead; witnesses said she was run over by an armoured vehicle." }
  ],
  happened: `
<p>On 1 May 1977 an estimated 500,000 people gathered in Taksim Square.[1]</p>
<ul>
  <li><strong>Shots:</strong> before many marchers had even entered the square, shots were heard. Most witnesses said they came from the water company building and the Sheraton Hotel, then the tallest building in Istanbul.[1]</li>
  <li><strong>Panic:</strong> security forces drove into the crowd in armoured vehicles with sirens wailing and explosives going off, and turned water cannon on people. As they fled down the nearest street, a police vehicle blocked the way.[1]</li>
  <li><strong>The dead:</strong> estimates range from 34 to 42 killed and 126 to 220 injured. According to the autopsies, only four were killed by bullets; most were crushed.[1]</li>
  <li><strong>Arrests:</strong> more than 500 demonstrators were detained and 98 put on trial. None of those who fired on the crowd were ever caught.[1]</li>
</ul>`,
  gallery: [],
  sources: [
    ["Wikipedia, 'Bloody May Day (1977)', on its background, the events, the casualties and the legal aftermath.", "https://en.wikipedia.org/wiki/Bloody_May_Day_(1977)"]
  ],
  next: `
<ul>
  <li><strong>Suspicion:</strong> suspicion fell on the "Counter-Guerrilla", a secret network linked to the state, and on right-wing groups.[1]</li>
  <li><strong>The coup:</strong> the violence of the late 1970s ended with a military coup in 1980, after which DİSK was banned.</li>
  <li><strong>A closed square:</strong> for years afterwards May Day rallies in Taksim were banned. Since 2013 police have repeatedly used tear gas to stop workers marching there.</li>
</ul>`,
  why: `
<p>Bloody May Day became a defining memory for the Turkish left and labour movement, and Taksim Square a contested symbol.[1]</p>
<ul>
  <li>It was one of the worst single acts of the political violence that ended in the 1980 coup.</li>
</ul>`,
  debates: `
<h3>Unanswered questions</h3>
<ul>
  <li><strong>Who fired?</strong> The gunmen were never identified. Many in Turkey believe the attack was a provocation by forces within the state.[1]</li>
  <li><strong>How many died?</strong> The official indictment named 34 victims; DİSK listed 36; taken together, the names raise the toll to 42.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Autopsy reports, the official indictment, and lists of the dead compiled by DİSK.[1]</li>
  <li>The testimony of witnesses in the square.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The names of the dead are read out at May Day commemorations.</li>
</ul>`,
  questions: [
    "Why might the authorities have wanted to keep May Day out of Taksim Square?",
    "Why were most victims killed in the crush rather than by bullets?",
    "Why do you think no one was ever convicted?",
    "Why do some public squares become fought-over symbols?"
  ],
  similar: [{ id: "haymarket" }, { id: "gezi" }, { id: "tlatelolco" }, { id: "haziran1970" }],
  more: [
    ["online", "Wikipedia: Bloody May Day (1977)", "https://en.wikipedia.org/wiki/Bloody_May_Day_(1977)"]
  ]
},
/* ------------------------------------------------------------------ IRAN 1978–79 */
{
  id: "iran1979",
  title: "Iran 1978–79: The Strikes That Toppled the Shah",
  place: "Tehran, Abadan, Qom and the oilfields of Khuzestan",
  date: "January 1978 – March 1979",
  year: 1978, lat: 35.7, lon: 51.4, theme: "vote",
  teaser: "Seminary students, bazaar merchants, oil workers, leftists, liberals and Islamists — a vast coalition brought Iran to a standstill and drove out the Shah. Within weeks of victory, women were marching against the new rulers' plans for compulsory veiling.",
  hero: "irAshura",
  background: `
<p>Mohammad Reza Shah Pahlavi ruled Iran with the help of his secret police, SAVAK.[1]</p>
<ul>
  <li><strong>A broad opposition:</strong> communists, socialists, liberals of the National Front, religious nationalists and Islamists all opposed him.[1]</li>
  <li><strong>The networks:</strong> the informal networks of mosques and bazaars, long used for religious events, became an organisation for protest.[1]</li>
</ul>`,
  people: [
    { n: "The oil workers", r: "Whose strikes cut Iran's oil production and the Shah's income." },
    { n: "The bazaar merchants", r: "Who closed their shops and funded the movement." },
    { n: "Students and seminarians", r: "Who began the protests in Qom in January 1978." },
    { n: "Ayatollah Ruhollah Khomeini", r: "The exiled cleric who became the movement's leader, and then Iran's Supreme Leader." },
    { n: "The women of Tehran", r: "Who marched for six days in March 1979 against compulsory veiling." }
  ],
  happened: `
<p>On 9 January 1978 security forces fired on demonstrating seminary students in Qom. Mourning ceremonies held forty days later became new protests, and the cycle repeated.[1]</p>
<ul>
  <li><strong>Cinema Rex:</strong> on 19 August arsonists set fire to the Cinema Rex in Abadan, killing more than 400 people. Many blamed the Shah's secret police; it was later found that Islamist militants had started it.[1]</li>
  <li><strong>Black Friday:</strong> on 8 September troops fired into a crowd in Jaleh Square in Tehran. The opposition death toll that day was 89.[1]</li>
  <li><strong>The strikes:</strong> from the autumn, oil workers struck, cutting production by 4.8 million barrels a day — about 7% of world supply. By late October a general strike had spread through almost every major industry, run by strike committees.[1]</li>
  <li><strong>Ashura:</strong> on 10 and 11 December 1978, between 6 and 9 million people marched across Iran — possibly the largest protest in history.[1]</li>
  <li><strong>The fall:</strong> the Shah left Iran on 16 January 1979. Khomeini returned on 1 February, and by 11 February the monarchy had fallen.[1]</li>
</ul>`,
  gallery: ["irShahreza"],
  sources: [
    ["Wikipedia, 'Iranian Revolution', on the opposition, the course of the revolution, the strikes and its outcome.", "https://en.wikipedia.org/wiki/Iranian_Revolution"],
    ["Wikipedia, '1979 International Women's Day protests in Tehran'.", "https://en.wikipedia.org/wiki/1979_International_Women%27s_Day_protests_in_Tehran"],
    ["Ervand Abrahamian, <em>Iran Between Two Revolutions</em> (1982).", ""]
  ],
  next: `
<ul>
  <li><strong>The women's march:</strong> on 8 March 1979, International Women's Day, thousands of women marched in Tehran against the newly announced compulsory veiling. They protested for six days, and were met with violence by Islamist supporters of Khomeini.[2]</li>
  <li><strong>An Islamic republic:</strong> in a referendum in March 1979, 98% voted for an Islamic republic. Khomeini became Supreme Leader in December 1979.[1]</li>
  <li><strong>The coalition destroyed:</strong> by June 1981 most of Iran's liberal and left-wing opposition had been destroyed by the new regime. In 1983 parliament passed a law punishing women who refused to veil.[2]</li>
</ul>`,
  why: `
<p>The revolution was one of the largest popular uprisings in history, and its strikes showed the power of workers to stop a state.[1]</p>
<ul>
  <li>It is also a sharp lesson in how a broad revolution can be captured by one of its factions, and turned against many of the people who made it.</li>
</ul>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Whose revolution?</strong> Was it an Islamic revolution from the start, or a broad popular revolution taken over by the clergy? Historians such as Ervand Abrahamian stress the role of workers and the left.[3]</li>
  <li><strong>Cinema Rex:</strong> at the time many believed the fire was set by the Shah's secret police; later evidence pointed to Islamist militants. The fire shows how rumour could drive a revolution.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Photographs of the great marches, many taken by Iranian photographers such as Bahman Jalali.</li>
  <li>Strike committee records and the memories of oil workers.[3]</li>
</ul>`,
  memory: `
<ul>
  <li>The revolution is officially celebrated in Iran each February. The women's protests of March 1979 are remembered by those who see them as the first resistance to the new order.[2]</li>
</ul>`,
  questions: [
    "Why were the oil strikes so damaging to the Shah?",
    "How did mourning ceremonies help to keep the protests going?",
    "Why did so many different groups unite — and why did the coalition fall apart?",
    "What did the women's march of March 1979 show about the new regime?"
  ],
  similar: [{ id: "tobacco" }, { id: "iran1906" }, { id: "iran2022" }, { id: "green2009" }],
  more: [
    ["online", "Wikipedia: Iranian Revolution", "https://en.wikipedia.org/wiki/Iranian_Revolution"],
    ["read", "Ervand Abrahamian — <em>Iran Between Two Revolutions</em> (1982)", ""]
  ]
},
/* ------------------------------------------------------------------ GREEN 2009 */
{
  id: "green2009",
  title: "\"Where Is My Vote?\": Iran's Green Movement",
  place: "Tehran and cities across Iran",
  date: "June 2009 – 2010",
  year: 2009, lat: 35.7, lon: 51.42, theme: "vote",
  teaser: "When the government declared President Ahmadinejad re-elected with 63% of the vote, millions of Iranians who believed the election had been stolen took to the streets in green. The death of a young woman, Neda Agha-Soltan, filmed on a phone, was seen around the world.",
  hero: "irGreen",
  background: `
<p>In the June 2009 presidential election, the reformist candidates Mir-Hossein Mousavi and Mehdi Karroubi challenged the incumbent, Mahmoud Ahmadinejad. Mousavi's campaign colour was green.[1]</p>
<ul>
  <li><strong>The result:</strong> on the night of 12 June the government announced that Ahmadinejad had won nearly 63% of the vote. All three opposition candidates said the vote had been rigged.[1]</li>
</ul>`,
  people: [
    { n: "The protesters", r: "Many of them young, educated and urban, who asked 'Where is my vote?'" },
    { n: "Neda Agha-Soltan", r: "A young woman shot dead on a Tehran street on 20 June 2009; her death was filmed and seen around the world." },
    { n: "Mir-Hossein Mousavi and Mehdi Karroubi", r: "The opposition candidates, later placed under house arrest." }
  ],
  happened: `
<p>Protests began on the night the result was announced, and grew into the largest in Iran since the revolution of 1979.[1]</p>
<ul>
  <li><strong>Mourning:</strong> on 18 June more than 100,000 people held a candlelit vigil in Tehran for those already killed.[1]</li>
  <li><strong>Repression:</strong> police and the Basij militia beat, pepper-sprayed, arrested and shot protesters. Universities were closed, websites blocked and mobile phone signals cut.[1]</li>
  <li><strong>Neda:</strong> on 20 June Neda Agha-Soltan was shot and died in front of cameras on Kargar Avenue. Videos of her death spread across the internet.[1]</li>
  <li><strong>The prisons:</strong> thousands were arrested. Former prisoners described torture and rape in prisons such as Kahrizak and Evin.[1]</li>
  <li><strong>The toll:</strong> the government confirmed 36 deaths; opposition supporters said at least 72 were killed in the three months after the election.[1]</li>
</ul>`,
  gallery: [],
  sources: [
    ["Wikipedia, '2009 Iranian presidential election protests', on the election, the protests, the repression and the casualties.", "https://en.wikipedia.org/wiki/2009_Iranian_presidential_election_protests"]
  ],
  next: `
<ul>
  <li><strong>Crushed:</strong> the protests continued into 2010 but were suppressed. Mousavi and Karroubi were placed under house arrest in 2011.</li>
  <li><strong>The next waves:</strong> Iran saw new waves of protest in 2017–18, 2019 and 2022, each broader than the last in their demands.</li>
</ul>`,
  why: `
<p>The Green Movement was called the "Twitter Revolution" because protesters used social media to organise and to show the world what was happening.[1]</p>
<ul>
  <li>It showed both the power of phones and the internet to spread images of repression — and the power of a state to shut them down.</li>
</ul>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Was the election stolen?</strong> The government insisted it was free; the opposition and many independent analysts pointed to irregularities.[1]</li>
  <li><strong>Reform or revolution?</strong> The movement began by asking for a recount, not the end of the Islamic Republic. Later protest movements went much further.</li>
</ul>`,
  evidence: `
<ul>
  <li>Thousands of amateur videos and photographs shared online.[1]</li>
  <li>Testimony from former prisoners of Kahrizak and Evin.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>Neda Agha-Soltan became a worldwide symbol of the protests. The government did not allow a memorial service for her.[1]</li>
</ul>`,
  questions: [
    "What did 'Where is my vote?' tell people about what the protesters wanted?",
    "Why did one video of one death matter so much?",
    "How can a government fight against images on the internet?",
    "How did later Iranian protests differ from the Green Movement?"
  ],
  similar: [{ id: "iran1979" }, { id: "iran2022" }, { id: "orange2004" }, { id: "belarus2020" }],
  more: [
    ["online", "Wikipedia: 2009 Iranian presidential election protests", "https://en.wikipedia.org/wiki/2009_Iranian_presidential_election_protests"]
  ]
},
/* ------------------------------------------------------------------ APARTADÓ */
{
  id: "apartado1997",
  title: "The Peace Community of San José de Apartadó",
  place: "San José de Apartadó, Antioquia, Colombia",
  date: "23 March 1997 onwards",
  year: 1997, lat: 7.84, lon: -76.53, theme: "peace",
  teaser: "Caught between guerrillas, paramilitaries and the army, the farmers of San José de Apartadó refused to flee — and refused to take sides. They declared themselves a Peace Community: no weapons, no information, no help to any armed group. Hundreds have paid with their lives.",
  hero: "coApartado",
  background: `
<p>For decades, the people of the hills around San José de Apartadó, in the Urabá region of north-west Colombia, had lived in the middle of the armed conflict.[3]</p>
<ul>
  <li><strong>Displaced:</strong> by the late 1990s many farmers had been driven from their homes by massacres and the killing of their leaders.[3][4]</li>
  <li><strong>Workshops:</strong> one of Colombia's oldest human rights organisations, the Inter-Congregational Commission for Justice and Peace, helped them work out a response.[5]</li>
</ul>`,
  people: [
    { n: "The farmers of San José", r: "Around 1,350 displaced farmers founded the community in 1997." },
    { n: "Luis Eduardo Guerra", r: "A founding leader of the community, killed with his family in 2005." },
    { n: "Father Javier Giraldo", r: "A Jesuit priest and human rights defender who has accompanied the community." },
    { n: "Peace Brigades International", r: "Whose international volunteers have accompanied the community since 1999." }
  ],
  happened: `
<p>On Palm Sunday, 23 March 1997, some 1,350 displaced farmers gathered in the village of San José and declared a Peace Community.[1][8]</p>
<ul>
  <li><strong>The rules:</strong> members would not take part in the war, directly or indirectly; would not carry weapons; and would not give information or logistical support to any armed group — guerrilla, paramilitary or army.[2][4]</li>
  <li><strong>A way of life:</strong> they also committed to communal work, and banned alcohol and illegal drugs in the community.[6]</li>
  <li><strong>Staying put:</strong> rather than flee, they stayed on their land as an act of non-violent resistance.[3]</li>
  <li><strong>The cost:</strong> the community has been attacked by every side. In February 2005 soldiers and paramilitaries massacred eight people, including Luis Eduardo Guerra and three children.[1] By 2009 Amnesty International counted more than 170 members killed or forcibly disappeared.[2]</li>
</ul>`,
  voices: [{ q: "We don't participate in war, neither directly nor indirectly.", who: "Sign at the entrance to the Peace Community", when: "San José de Apartadó", src: ["Taipei Times / AFP (25 October 2011)", "https://www.taipeitimes.com/News/world/archives/2011/10/25/2003516658"] }],
  gallery: [],
  sources: [
    ["Wikipedia, 'San José de Apartadó massacre', on the 2005 massacre and the founding of the community.", "https://en.wikipedia.org/wiki/San_Jos%C3%A9_de_Apartad%C3%B3_massacre"],
    ["Amnesty International, 'Colombia: The Peace Community of San José de Apartadó: Communities in resistance' (2009).", "https://www.amnesty.org/en/latest/press-release/2009/02/colombia-thousands-civilians-punished-not-participating-conflict-2009022/"],
    ["Peace Brigades International Colombia, 'Peace Community of San José de Apartadó'.", "https://pbicolombia.org/accompanied-organisations/peace-community/"],
    ["Peace Insight, 'A peace community in Colombia'.", "https://www.peaceinsight.org/en/articles/a-peace-community-in-colombia/"],
    ["Beyond Intractability, 'Mitigating the impact of armed conflict in Colombia'.", "https://bep.carterschool.gmu.edu/?p=2188"],
    ["PBI Canada, on the community's 28th anniversary (2025).", "https://pbicanada.org/?p=40213"],
    ["Amnesty International, 'Colombia: Spike in attacks against peace community shows conflict still alive' (March 2017).", "https://www.amnesty.org/en/latest/news/2017/03/colombia-spike-in-attacks-against-peace-community-shows-conflict-still-alive/"],
    ["Common Dreams, 'Reporting human rights abuses is not a crime' (20 April 2021).", "https://www.commondreams.org/views/2021/04/20/reporting-human-rights-abuses-not-crime"]
  ],
  next: `
<ul>
  <li><strong>Justice, slowly:</strong> in 2008 the Attorney General brought charges against nine military officers over the 2005 massacre.[1]</li>
  <li><strong>Still under attack:</strong> killings and threats continued after the peace agreement of 2016. In 2024 President Gustavo Petro said that 400 members of the community had been murdered since its founding.[6]</li>
  <li><strong>Still there:</strong> the community marks its anniversary every 23 March.[3]</li>
</ul>`,
  why: `
<p>The Peace Community insisted on something rare in war: the right of civilians to belong to no side at all.</p>
<ul>
  <li>On its twentieth anniversary Amnesty International called it an example of the fight to protect human rights in Colombia.[7]</li>
</ul>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Can neutrality survive?</strong> Every armed group has accused the community of helping its enemies. The community argues that refusing all of them is the only way to survive.[2]</li>
  <li><strong>How many killed?</strong> Estimates range from more than 170 to 400, depending on the source and the years counted.[2][6]</li>
</ul>`,
  evidence: `
<ul>
  <li>The community's own records of every killing and attack, and reports by human rights organisations.[2]</li>
</ul>`,
  memory: `
<ul>
  <li>The community has built memorials to its dead, painted with their names.[2]</li>
</ul>`,
  questions: [
    "Why might refusing to take any side be dangerous?",
    "Why did the community choose to stay rather than flee?",
    "What does international accompaniment do for a community like this?",
    "Is neutrality in a war a form of resistance?"
  ],
  similar: [{ id: "liberia" }, { id: "colombia2021" }, { id: "bananas1928" }, { id: "greenham" }],
  more: [
    ["online", "PBI Colombia: Peace Community of San José de Apartadó", "https://pbicolombia.org/accompanied-organisations/peace-community/"]
  ]
},
/* ------------------------------------------------------------------ HIRAK */
{
  id: "hirak2016",
  title: "The Hirak of the Rif",
  place: "Al Hoceima and the Rif, Morocco",
  date: "October 2016 – June 2017",
  year: 2016, lat: 35.25, lon: -3.93, theme: "rights",
  teaser: "A fish seller in Al Hoceima climbed into a rubbish truck to save the catch the police had seized — and was crushed to death. For eight months the people of the Rif marched, demanding hospitals, a university, jobs and dignity. Their leader was sentenced to twenty years.",
  hero: "maHirak",
  background: `
<p>The Rif, in northern Morocco, has a long history of rebellion — from Abd el-Krim's republic of the 1920s to a rising in 1957–58 that was crushed by the army, killing about 3,000 people.[1]</p>
<ul>
  <li><strong>Neglected:</strong> the region felt marginalised for decades. Unemployment was more than 20%, twice the national average, and many families depended on relatives working in Europe.[1]</li>
  <li><strong>Hogra:</strong> people spoke of <em>hogra</em> — the humiliating treatment of ordinary people by an abusive state.[1]</li>
</ul>`,
  people: [
    { n: "Mouhcine Fikri", r: "A 31-year-old fish seller, crushed to death on 28 October 2016." },
    { n: "Nasser Zefzafi", r: "The movement's leader, who spoke in Rifian Amazigh, Moroccan Arabic and standard Arabic." },
    { n: "Silya Ziani", r: "A singer who joined the protests, was jailed, and later pardoned." }
  ],
  happened: `
<p>On 28 October 2016 police in Al Hoceima confiscated Mouhcine Fikri's catch of fish, saying he had no licence. As he tried to rescue it from a rubbish truck, he was crushed to death.[1]</p>
<ul>
  <li><strong>The protests:</strong> his death set off the largest display of public anger in Morocco since 2011, centred on Al Hoceima, Driouch and Nador.[1]</li>
  <li><strong>The demands:</strong> respect for the Rif's Amazigh identity and language; the release of political prisoners; a trial of those responsible for Fikri's death; demilitarisation of the region; and a cancer hospital, a university, a library, roads and fish-processing plants.[1]</li>
  <li><strong>Peaceful at first:</strong> for the first six weeks the marches were peaceful. Zefzafi bypassed the political parties and appealed directly to the king.[1]</li>
  <li><strong>The arrest:</strong> in May 2017 Zefzafi interrupted a Friday sermon that called the protests a source of discord, and called for more demonstrations. He was arrested and flown by military helicopter to Casablanca, 500 km away.[1]</li>
  <li><strong>The crackdown:</strong> on 26 June 2017, the day of Eid, police broke up a planned march. More than 150 people were arrested.[1]</li>
</ul>`,
  gallery: ["maFikri"],
  sources: [
    ["Wikipedia, 'Hirak Rif Movement', on its background, demands, organisation, the crackdown and the trials.", "https://en.wikipedia.org/wiki/Hirak_Rif_Movement"]
  ],
  next: `
<ul>
  <li><strong>Pardons:</strong> in July 2017 the king blamed local officials for delays in a development project and pardoned some detainees, including Silya Ziani.[1]</li>
  <li><strong>Twenty years:</strong> Zefzafi and several others were sentenced to twenty years in prison for sedition. When the sentences were upheld in 2019, thousands protested in Rabat.[1]</li>
</ul>`,
  why: `
<p>The Hirak showed how a single death could expose the grievances of a whole region — and how a state can answer demands for hospitals with prison sentences.</p>
<ul>
  <li>Its marchers carried pictures of Abd el-Krim, linking a modern protest to a century of resistance in the Rif.[1]</li>
</ul>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Separatists?</strong> The authorities accused activists of being separatists funded from abroad; the movement denied it, insisting its demands were social.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Videos of the protests shared online, and the records of the trials in Casablanca.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The jailed leaders remain a cause for Rifians in Morocco and in Europe.</li>
</ul>`,
  questions: [
    "What does 'hogra' mean, and why did Fikri's death feel like an example of it?",
    "Why do you think the protesters asked for a cancer hospital and a university?",
    "Why did Zefzafi appeal to the king rather than to the political parties?",
    "Why might the authorities have flown him 500 km away?"
  ],
  similar: [{ id: "rif" }, { id: "tunisia" }, { id: "berberspring1980" }, { id: "masaniello1647" }],
  more: [
    ["online", "Wikipedia: Hirak Rif Movement", "https://en.wikipedia.org/wiki/Hirak_Rif_Movement"]
  ]
},
/* ------------------------------------------------------------------ MYANMAR 2021 */
{
  id: "myanmar2021",
  title: "Myanmar's Spring Revolution and the Civil Disobedience Movement",
  place: "Yangon, Naypyidaw, Mandalay and across Myanmar",
  date: "February 2021 onwards",
  year: 2021, lat: 16.8, lon: 96.15, theme: "vote",
  teaser: "The morning after the army seized power, doctors and nurses walked out of more than a hundred hospitals. Civil servants, railway workers and bank staff followed. Every evening, people banged pots and pans to drive out evil. The army answered with bullets.",
  hero: "mmSalute",
  background: `
<p>On the morning of 1 February 2021 Myanmar's army, the Tatmadaw, seized power, deposing the elected government of the National League for Democracy.[1]</p>
<ul>
  <li><strong>A short democracy:</strong> the country had held elections in 2015 and 2020 after decades of military rule.</li>
  <li><strong>Memories of 1988:</strong> protesters revived the songs and tactics of the 8888 Uprising.[1]</li>
</ul>`,
  people: [
    { n: "The health workers", r: "Who began the strike on 3 February 2021, from more than 110 hospitals and health agencies." },
    { n: "The civil servants", r: "About three-quarters of Myanmar's estimated one million civil servants walked off their jobs." },
    { n: "Min Ko Naing", r: "A leader of the 1988 uprising, who urged 'no recognition, no participation'." }
  ],
  happened: `
<p>On 2 February 2021 health workers and civil servants across the country, including in the capital, Naypyidaw, launched a Civil Disobedience Movement.[1]</p>
<ul>
  <li><strong>Walking out:</strong> from 3 February health workers in more than 110 hospitals and health agencies went on strike. Bank staff, including at the Central Bank, joined them. One expert estimated that three-quarters of the country's civil servants walked off their jobs.[1]</li>
  <li><strong>Pots and pans:</strong> every evening people in Yangon and other cities banged pots and pans to drive away evil.[1]</li>
  <li><strong>Symbols:</strong> protesters wore red, the colour of the National League for Democracy, raised the three-finger salute, and sang "Kamba Ma Kyay Buu", the anthem of 1988.[1]</li>
  <li><strong>Boycotts:</strong> people boycotted products of businesses owned by the military, including its cigarette brands.[1]</li>
  <li><strong>The answer:</strong> the army cut the internet and shot protesters. By June 2022 at least 2,000 protesters had been killed, 14,000 arrested and 700,000 displaced.[1]</li>
</ul>`,
  gallery: ["mmCDM"],
  sources: [
    ["Wikipedia, 'Myanmar protests (2021–present)', on the coup, the Civil Disobedience Movement, the strikes and the repression.", "https://en.wikipedia.org/wiki/Myanmar_protests_(2021%E2%80%93present)"]
  ],
  next: `
<ul>
  <li><strong>Civil war:</strong> as the army killed peaceful protesters, many young people joined armed resistance groups, and the conflict became a civil war.</li>
  <li><strong>Strikers punished:</strong> many health workers and civil servants who joined the movement lost their jobs, homes or freedom.</li>
</ul>`,
  why: `
<p>The Civil Disobedience Movement was one of the largest walk-outs of public servants in modern history.</p>
<ul>
  <li>It showed that a state depends on the doctors, clerks and engineers who run it — and that they can refuse.</li>
</ul>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Non-violence or arms?</strong> Was the turn to armed resistance a betrayal of the non-violent movement, or the only response left to an army that shot unarmed people?</li>
</ul>`,
  evidence: `
<ul>
  <li>Photographs and videos shared despite internet shutdowns, and records kept by human rights groups of the dead and detained.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The three-finger salute, borrowed from Thailand's protesters and from fiction, became a symbol of resistance across Southeast Asia.</li>
</ul>`,
  questions: [
    "Why might health workers have been the first to strike?",
    "What can civil servants do that street protesters cannot?",
    "Why did protesters bang pots and pans every evening?",
    "Why do some non-violent movements turn to arms?"
  ],
  similar: [{ id: "myanmar8888" }, { id: "sayasan" }, { id: "thailand1973" }, { id: "belarus2020" }],
  more: [
    ["online", "Wikipedia: Myanmar protests (2021–present)", "https://en.wikipedia.org/wiki/Myanmar_protests_(2021%E2%80%93present)"]
  ]
}
);
