/* New stories, 4 December 2026 (batch 8): the Zenger trial, the Sunagawa Struggle, Turkey's 15–16 June 1970,
   the Bastion Point occupation, Nepal's 2007 Supreme Court ruling and Korea's fight for the right to move.
   Written from the cited sources, with figures checked against them. */
window.EVENTS.push(
/* ------------------------------------------------------------------ ZENGER */
{
  id: "zenger1735",
  title: "The Printer and the Governor: The Zenger Trial",
  place: "City Hall, New York",
  date: "November 1734 – 5 August 1735",
  year: 1735, lat: 40.7069, lon: -74.0092, theme: "thought",
  teaser: "A German immigrant printer who had started out as an apprentice was jailed for printing attacks on New York's royal governor. The judge told the jury that the only question was whether he had printed them. The jury, ignoring him, said 'not guilty'.",
  hero: "znTrial",
  background: `
<p>For years New York had only one newspaper, the <em>New York Gazette</em>, and it supported the governor.[2][3]</p>
<ul>
  <li><strong>A greedy governor:</strong> William Cosby arrived as royal governor in 1732 and quarrelled with the colony's council over money. When the chief justice, Lewis Morris, ruled against him, Cosby removed him and put in a loyal judge, James De Lancey.[1][2]</li>
  <li><strong>An opposition paper:</strong> Morris and his allies, including the lawyers James Alexander and William Smith, set up the <em>New-York Weekly Journal</em> in November 1733. Alexander edited it; it was printed by John Peter Zenger.[2]</li>
  <li><strong>The printer:</strong> Zenger had come to New York in 1710 as a child among a large group of poor German refugees from the Palatinate. His father died on the way, and he was bound as an apprentice to the city's first printer for eight years.[1]</li>
  <li><strong>The law:</strong> under English law, printing anything that brought the government into disrepute was "seditious libel" — and it was no defence that what you printed was true.[4]</li>
</ul>`,
  people: [
    { n: "John Peter Zenger", r: "The printer of the <em>Weekly Journal</em>, jailed for about nine months before his trial." },
    { n: "Anna Zenger", r: "His wife, who with his apprentices kept the paper coming out while he was in jail, missing only one issue." },
    { n: "Andrew Hamilton", r: "A leading Philadelphia lawyer who defended Zenger and appealed directly to the jury." },
    { n: "James Alexander", r: "The paper's editor and Zenger's first lawyer, struck off by the court for challenging the judges." },
    { n: "William Cosby", r: "The royal governor of New York, the target of the paper's attacks." },
    { n: "The twelve jurors", r: "New Yorkers led by their foreman, Thomas Hunt, who acquitted Zenger against the judge's direction." }
  ],
  happened: `
<p>The <em>Weekly Journal</em> mocked Cosby in articles, satires and fake advertisements, and accused his government of trampling on the people's "liberties and properties".[2][3]</p>
<ul>
  <li><strong>Burning:</strong> the colony's Assembly refused to order the hangman to burn copies of the paper. The governor's council ordered the sheriff to do it instead, and in the end the sheriff had them burned by his own servant.[2]</li>
  <li><strong>Arrest:</strong> after grand juries refused to indict him, Zenger was arrested on 17 November 1734. Bail was set at £400, far more than he could pay, so he stayed in the Old City Jail. His wife Anna and his apprentices kept printing.[1][2]</li>
  <li><strong>Lawyers removed:</strong> in April 1735 the court struck Alexander and Smith off the list of lawyers for questioning whether the judges had been lawfully appointed.[2]</li>
  <li><strong>The trial:</strong> it opened on 4 August 1735 in the courtroom of City Hall. Andrew Hamilton admitted at once that Zenger had printed the papers. But, he argued, the words were true — and a jury could judge for itself whether true words could be a crime.[2][3]</li>
  <li><strong>The verdict:</strong> the chief justice told the jurors that their only task was to decide whether Zenger had printed the papers. They retired, came back after a short time and found him not guilty. Zenger was freed the next day.[1][2]</li>
</ul>`,
  gallery: [],
  voices: [{ q: "It is the cause of liberty.", who: "Andrew Hamilton, closing his defence of Zenger", when: "New York, 4 August 1735", src: ["Historical Society of the New York Courts, 'Crown v. John Peter Zenger, 1735'", "https://history.nycourts.gov/case/crown-v-zenger/"] }],
  sources: [
    ["Wikipedia, 'John Peter Zenger', on his life, the libel case and its legacy.", "https://en.wikipedia.org/wiki/John_Peter_Zenger"],
    ["Historical Society of the New York Courts, 'Crown v. John Peter Zenger, 1735', on the arrest, bail, the burning of the papers, the disbarment of his lawyers and the trial.", "https://history.nycourts.gov/case/crown-v-zenger/"],
    ["National Constitution Center, 'A huge free-press victory by the original Philadelphia lawyer', on the <em>Weekly Journal</em> and the trial.", "https://constitutioncenter.org/blog/a-huge-free-press-victory-by-the-original-philadelphia-lawyer"],
    ["Free Speech Center, Middle Tennessee State University, 'John Peter Zenger', on the law of seditious libel and jury nullification.", "https://firstamendment.mtsu.edu/article/john-peter-zenger/"]
  ],
  next: `
<ul>
  <li><strong>A famous pamphlet:</strong> an account of the trial, <em>A Brief Narrative of the Case and Tryal of John Peter Zenger</em>, probably written by James Alexander, was published in 1736 and reprinted on both sides of the Atlantic.[2]</li>
  <li><strong>Not yet the law:</strong> the verdict freed Zenger but did not change the law. Later governors still clamped down on the press, and as late as 1804 a New York journalist lost his case because truth was still no defence; the state changed the law the following year.[1]</li>
  <li>Zenger kept printing until he died in 1746, and his wife carried on the business after him.[1]</li>
</ul>`,
  why: `
<p>The Zenger trial is remembered as a founding moment for the freedom of the press in America.</p>
<ul>
  <li>It showed that ordinary jurors could refuse to convict under a law they thought unjust.</li>
  <li>The man in the dock was not one of the gentlemen who wrote the paper but the working printer who set its type — the person most easily punished.</li>
  <li>The argument that truth should be a defence against charges of libel later became law in the United States and elsewhere.</li>
</ul>`,
  debates: `
<h3>At the time</h3>
<p>To Cosby's supporters the <em>Journal</em> was a factional paper run by his political rivals, not a disinterested voice of the people.[2]</p>
<h3>Historians' debates</h3>
<ul>
  <li><strong>Foundation or myth?</strong> Historians point out that the case set no legal precedent: it was the groundwork for press freedom, not its legal beginning.[1]</li>
  <li><strong>Whose victory?</strong> The <em>Journal</em> was the weapon of one faction of the colony's elite in a quarrel with another, and Zenger was its employee. The case can be read as a battle within the elite as much as a stand for ordinary people.</li>
</ul>`,
  evidence: `
<ul>
  <li>Surviving issues of the <em>New-York Weekly Journal</em> and the <em>Gazette</em>.</li>
  <li>The 1736 <em>Brief Narrative</em>, written from Zenger's side.[2]</li>
  <li>Court and council records of the colony of New York.</li>
</ul>`,
  memory: `
<ul>
  <li>A Liberty ship in the Second World War was named after Zenger, and a stone statue of him stands on a school in the Bronx.[1]</li>
  <li>The site of the old City Hall, now Federal Hall, tells the story of the trial.</li>
</ul>`,
  questions: [
    "Why was it no defence, under the law of the time, that what Zenger printed was true?",
    "Why was the printer, rather than the writers, put on trial?",
    "Was the jury right to ignore the judge's instructions?",
    "Does it matter that the paper was funded by the governor's political rivals?"
  ],
  similar: [{ id: "unstamped" }, { id: "scopes" }, { id: "charter77" }, { id: "whiterose1942" }],
  more: [
    ["read", "James Alexander — <em>A Brief Narrative of the Case and Tryal of John Peter Zenger</em> (1736)", ""],
    ["online", "Historical Society of the New York Courts: Crown v. Zenger", "https://history.nycourts.gov/case/crown-v-zenger/"],
    ["visit", "Federal Hall National Memorial, Wall Street, New York — the site of the trial", ""]
  ]
},
/* ------------------------------------------------------------------ SUNAGAWA */
{
  id: "sunagawa1955",
  title: "Bloody Sunagawa: Farmers against the Runway",
  place: "Sunagawa, near Tachikawa, western Tokyo, Japan",
  date: "May 1955 – 1957",
  year: 1955, lat: 35.7150, lon: 139.4080, theme: "peace",
  teaser: "When the United States Air Force wanted a longer runway, 140 farming families near Tokyo were told to give up their land. They barricaded their fields, students and trade unionists came to stand with them, and the police were filmed beating people who would not hit back. The runway was never built.",
  hero: "sgPolice",
  background: `
<p>After the American occupation of Japan ended in 1952, the United States kept military bases across the country under a security treaty. Opponents argued that the bases threatened Japan's "Peace Constitution", which renounced war.[1]</p>
<ul>
  <li><strong>The plan:</strong> on 4 May 1955 an official told the mayor of Sunagawa that the runway of the US Air Force's Tachikawa base would be extended so that it could take larger jet aircraft.[1]</li>
  <li><strong>The cost:</strong> the extension meant taking farmland and evicting 140 families.[1]</li>
</ul>`,
  people: [
    { n: "The farmers of Sunagawa", r: "Who formed the Sunagawa Anti-Base Expansion Alliance and barricaded their fields." },
    { n: "Zengakuren", r: "The national federation of student associations, which bussed in students from Tokyo's universities." },
    { n: "Sōhyō unions", r: "Regional and national trade unions that joined the protests." },
    { n: "Buddhist monks", r: "Who beat drums in white robes; the sound became a symbol of the struggle." },
    { n: "Judge Date Akio", r: "Of the Tokyo District Court, who in 1959 ruled that US bases in Japan were unconstitutional — a ruling quickly overturned." }
  ],
  happened: `
<p>The families formed the Sunagawa Anti-Base Expansion Alliance and put up barricades to keep the government's surveyors off their land.[1]</p>
<ul>
  <li><strong>Support:</strong> left-wing trade unions, Socialist members of parliament and the student federation Zengakuren came to help. Because Sunagawa was close to Tokyo, students arrived by the busload.[1]</li>
  <li><strong>A new tactic:</strong> the students sat in unarmed and let the police beat them without fighting back. Some wore white shirts and headbands so that the blood would show. In front of the television cameras, the one-sided violence won the protesters sympathy — and the name "Bloody Sunagawa".[1]</li>
  <li><strong>October 1956:</strong> on 12 and 13 October police attacked lines of farmers, students and workers so that the surveyors could do their work. Reports at the time counted 260 people injured on the first day and 730 on the second. In all, about a thousand people were hurt.[1][2]</li>
  <li><strong>The surveyors stopped:</strong> despite the violence, the police could not clear the protesters, and they did not attempt such an attack again.[1]</li>
</ul>`,
  gallery: ["sgWoman"],
  sources: [
    ["Wikipedia, 'Sunagawa Struggle', drawing on Nick Kapur, <em>Japan at the Crossroads</em> (2018), on the plan, the protests, the outcome and the Sunagawa Case.", "https://en.wikipedia.org/wiki/Sunagawa_Struggle"],
    ["Global Nonviolent Action Database, Swarthmore College, 'Sunagawa farmers prevent expansion of Tachikawa Air Force Base, 1956-57', drawing on reports in <em>Peace News</em> (1956–57).", "https://nvdatabase.swarthmore.edu/content/sunagawa-farmers-prevent-expansion-tachikawa-air-force-base-1956-57"],
    ["The Japan Times, '1957 Sunagawa base incident puts spotlight on new security laws' (2 July 2016).", "https://www.japantimes.co.jp/news/2016/07/02/national/politics-diplomacy/1957-sunagawa-base-incident-puts-spotlight-new-security-laws/"],
    ["Yamagata International Documentary Film Festival, notes on Kamei Fumio's film <em>Record of Blood: Sunagawa</em> (1956).", "https://yidff.jp/2001/cat113/01c122-2-e.html"],
    ["The Japan Times, 'Judicial biases shape the American way' (8 September 2002), on the 1959 'Date Decision'.", "https://www.japantimes.co.jp/opinion/2002/09/08/commentary/judicial-biases-shape-the-american-way/"],
    ["'Rioting in Japan', <em>The Press</em> (Christchurch), 15 October 1956, via Papers Past — giving the police estimate of injuries.", "https://paperspast.natlib.govt.nz/newspapers/CHP19561015.2.120"]
  ],
  next: `
<ul>
  <li><strong>Shelved:</strong> with the surveyors unable to work, the extension was "indefinitely shelved" in late 1957. The US Air Force formally cancelled it in 1968, and the base was handed to Japan's Self-Defense Forces in 1977. Much of the land is now a national park.[1][2]</li>
  <li><strong>The Sunagawa Case:</strong> on 8 July 1957 protesters broke into the base and seven were charged. In 1959 Judge Date Akio of the Tokyo District Court acquitted them, ruling that US bases — and the whole security treaty — broke the constitution. The Supreme Court overturned the ruling that December.[1][3][5]</li>
  <li><strong>Troops cut:</strong> in 1957 the US announced a large reduction of its forces in Japan, including all ground troops, partly in response to the strength of feeling the protests revealed.[1]</li>
</ul>`,
  why: `
<p>Sunagawa was a small farming village that stopped a superpower's runway.</p>
<ul>
  <li>The students' tactic of unarmed sitting-in, used again in the huge 1960 protests against the security treaty, showed the power of being seen to suffer violence without returning it.[1]</li>
  <li>It linked farmers defending their fields with a national argument about war, bases and the constitution.</li>
  <li>Its success inspired the long struggle of farmers against Narita Airport.[2]</li>
</ul>`,
  debates: `
<h3>At the time</h3>
<p>The government said the extension was needed for Japan's defence under the treaty. The protesters said it dragged Japan into America's wars and broke its constitution.[1][2]</p>
<h3>Historians' debates</h3>
<ul>
  <li><strong>How many hurt?</strong> Figures differ widely: on 14 October 1956 the police estimated 79 injured, far fewer than the protesters' own counts.[2][6]</li>
  <li><strong>What did it change?</strong> The historian Jennifer Miller argues that the protests helped convince the United States to renegotiate the security treaty on terms more favourable to Japan.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Kamei Fumio's documentary <em>Record of Blood: Sunagawa</em>, filmed while the crew lived with a Sunagawa farmer in October 1956.[4]</li>
  <li>Newspaper photographs and television footage of the clashes.</li>
  <li>The court records of the Sunagawa Case.[3]</li>
</ul>`,
  memory: `
<ul>
  <li>The Sunagawa Case still matters in Japan: the 1959 Supreme Court ruling has been cited in modern arguments over security laws.[3]</li>
  <li>Dennis Banks, later a founder of the American Indian Movement, was an airman at the base. He recalled being ordered to "shoot to kill" protesters, and said the experience helped turn him into an activist.[1]</li>
</ul>`,
  questions: [
    "Why did the students choose not to fight back against the police?",
    "Why did a dispute over farmland become a national argument about peace?",
    "What part did television play in the outcome?",
    "Can a court ruling that is quickly overturned still matter?"
  ],
  similar: [{ id: "sanrizuka" }, { id: "koza" }, { id: "larzac" }, { id: "vieques" }],
  more: [
    ["read", "Nick Kapur — <em>Japan at the Crossroads: Conflict and Compromise after Anpo</em> (Harvard, 2018)", ""],
    ["watch", "Kamei Fumio — <em>Record of Blood: Sunagawa</em> (1956)", ""],
    ["online", "Wikipedia: Sunagawa Struggle", "https://en.wikipedia.org/wiki/Sunagawa_Struggle"]
  ]
},
/* ------------------------------------------------------------------ TURKEY 1970 */
{
  id: "haziran1970",
  title: "15–16 June 1970: Istanbul's Great Workers' Resistance",
  place: "Istanbul and Kocaeli, Turkey",
  date: "15–16 June 1970",
  year: 1970, lat: 40.9905, lon: 29.0240, theme: "labour",
  teaser: "When Turkey's two biggest parties changed the law to shut down a fast-growing left-wing union confederation, its workers walked out of more than a hundred factories and marched on the centre of Istanbul. The government opened the bridges to keep them apart, declared martial law — and the law was later struck down.",
  hero: "trDisk",
  background: `
<p>DİSK, the Confederation of Progressive Trade Unions, was founded in 1967 as a left-wing rival to Turkey's largest union confederation, Türk-İş. Workers began moving from Türk-İş unions to DİSK.[1][5]</p>
<ul>
  <li><strong>A new law:</strong> in 1970 parliament passed changes to the laws on unions and on collective bargaining and strikes. Both the governing Justice Party and the opposition Republican People's Party supported them.[1]</li>
  <li><strong>The aim:</strong> a union could now operate nationally only if it had signed up a third of all the workers in its industry, and it became much harder to leave a union. The changes were mainly aimed at stopping workers leaving Türk-İş for DİSK; DİSK saw them as an attempt to destroy it.[1][2]</li>
</ul>`,
  people: [
    { n: "The workers of Istanbul and Kocaeli", r: "Tens of thousands from more than a hundred workplaces, members of DİSK and of Türk-İş." },
    { n: "Kemal Türkler", r: "President of DİSK, later prosecuted over the events and acquitted." },
    { n: "Yaşar Yıldırım, Mustafa Bayram and Mehmet Gıdak", r: "Workers from the Mutlu battery, Vinylex and Tekel factories, killed on 16 June." },
    { n: "Süleyman Demirel", r: "The prime minister, whose government declared martial law." }
  ],
  happened: `
<p>On the morning of 15 June 1970 workers came out of their factories and marched towards the centre of Istanbul from several directions.[1]</p>
<ul>
  <li><strong>Day one:</strong> on the Asian side columns came along the Ankara highway from Kartal and down from Beykoz; on the European side they marched from Bakırköy through Topkapı. Between 70,000 and 75,000 workers from more than a hundred workplaces took part. Many members of Türk-İş unions joined them.[1]</li>
  <li><strong>Day two:</strong> on 16 June about 150,000 marched. Workers from Gebze and Kocaeli joined those from Kartal and reached the square by Kadıköy pier. On the European side marchers reached Eminönü.[1]</li>
  <li><strong>The bridges:</strong> to stop the two halves of the city's workers meeting, the authorities opened the Galata and Unkapanı bridges over the Golden Horn and stopped the ferries. Some workers crossed by boat.[1]</li>
  <li><strong>Deaths:</strong> near Kadıköy pier police opened fire. Three workers, a police officer and a passer-by were killed, and more than 200 workers, police and soldiers were injured.[1][2]</li>
  <li><strong>Martial law:</strong> that evening the government declared 60 days of martial law in Istanbul and Kocaeli, saying the protest had been planned by communists and amounted to a rebellion.[1][2]</li>
</ul>`,
  gallery: [],
  sources: [
    ["Wikipedia, 'June 15–16 events (Turkey)', on the law, the marches, the deaths, martial law and the court ruling.", "https://en.wikipedia.org/wiki/June_15%E2%80%9316_events_(Turkey)"],
    ["Bianet, '15-16 Haziran Direnişi 51. yılında' (15 June 2021), in Turkish, on the law, the shootings at Kadıköy, martial law and the sackings.", "https://bianet.org/haber/15-16-haziran-direnisi-51-yilinda-245657"],
    ["Bianet, '50th anniversary of June 15-16 Worker Resistance: A brief history' (2020), drawing on Canan and Yıldırım Koç's history of DİSK.", "https://bianet.org/yazi/50th-anniversary-of-june-15-16-worker-resistance-a-brief-history-225687"],
    ["Evrensel, 'Büyük işçi direnişi: 15-16 Haziran' (2015), in Turkish.", "https://www.evrensel.net/haber/115298/buyuk-isci-direnisi-15-16-haziran"],
    ["Bianet, 'Faydalı bir virüsün yayılması: 15-16 Haziran Direnişi' — interview with Zafer Aydın (2023), in Turkish, on DİSK's founding in 1967 and the road to June 1970.", "https://bianet.org/haber/faydali-bir-virusun-yayilmasi-15-16-haziran-direnisi-280322"],
    ["Bianet, '15-16 Haziranın Dayanılmaz Gücü', in Turkish, on the dismissals, arrests and the move of workers to DİSK afterwards.", "https://bianet.org/haber/15-16-haziranin-dayanilmaz-gucu-2866"]
  ],
  next: `
<ul>
  <li><strong>Punishment:</strong> according to most accounts more than 5,000 workers were sacked and 21 DİSK officials were arrested; other accounts give lower figures. DİSK's leaders were later prosecuted — and acquitted.[1][2][4][6]</li>
  <li><strong>Struck down:</strong> the Workers' Party of Turkey, and then the Republican People's Party's leaders, took the law to the Constitutional Court, which annulled the changes in February 1971.[1]</li>
  <li><strong>Growth:</strong> in the months that followed, many workers left Türk-İş unions for DİSK. After the military coup of 1980 DİSK's leaders were tried once more, and again acquitted.[1][6]</li>
</ul>`,
  why: `
<p>15–16 June is remembered as one of the largest workers' protests in Turkey's history.</p>
<ul>
  <li>Labour historians describe it as the first protest by workers from different confederations, industries and cities over something other than wages — the right to choose their own union.[1]</li>
  <li>It showed workers defending their own organisation against both main parties at once.</li>
</ul>`,
  debates: `
<h3>At the time</h3>
<p>The government said the protest was a communist-planned rebellion. DİSK said workers were defending their freedom to organise.[1][2]</p>
<h3>Historians' debates</h3>
<ul>
  <li><strong>Planned or spontaneous?</strong> The labour historian Aziz Çelik argues that it followed a decision by DİSK's leaders rather than being a spontaneous outburst — an act of self-defence of the right to organise.[1]</li>
  <li><strong>How many died?</strong> Accounts give different numbers of dead, and some also count two union members who died in connected events.[1][2]</li>
</ul>`,
  evidence: `
<ul>
  <li>DİSK's archive of photographs and documents, and its interactive map of the marches.[1]</li>
  <li>Newspapers of June 1970 and the records of the martial-law trials.</li>
  <li>Memoirs and interviews with workers who took part.[2]</li>
</ul>`,
  memory: `
<ul>
  <li>DİSK and the Turkish left mark the anniversary every year.[1][2]</li>
  <li>Vasıf Öngören's 1977 play <em>Zengin Mutfağı</em> ("The Rich Man's Kitchen"), later filmed, is set in a wealthy house during the two days.[1]</li>
</ul>`,
  questions: [
    "Why would two rival parties agree on a law about trade unions?",
    "Why did the authorities open the bridges over the Golden Horn?",
    "Why did members of the rival confederation join the marches?",
    "Was it a strike, a protest or, as the government said, a rebellion?"
  ],
  similar: [{ id: "gezi" }, { id: "saturdaymothers" }, { id: "belgium1960" }, { id: "jiuvalley" }],
  more: [
    ["read", "Zafer Aydın — <em>İşçilerin Haziranı: 15-16 Haziran 1970</em> (in Turkish)", ""],
    ["online", "Wikipedia: June 15–16 events (Turkey)", "https://en.wikipedia.org/wiki/June_15%E2%80%9316_events_(Turkey)"]
  ]
},
/* ------------------------------------------------------------------ BASTION POINT */
{
  id: "bastionpoint",
  title: "Takaparawhau: The 506 Days of Bastion Point",
  place: "Takaparawhau (Bastion Point), Ōrākei, Auckland, Aotearoa New Zealand",
  date: "5 January 1977 – 25 May 1978",
  year: 1977, lat: -36.8442, lon: 174.8242, theme: "earth",
  teaser: "When the government planned luxury houses on the last of their ancestral land overlooking Auckland harbour, Ngāti Whātua families moved onto it, built a meeting house and planted gardens. They stayed for 506 days, until 800 police and soldiers removed them. Ten years later the land was given back.",
  hero: "bpCampaign",
  background: `
<p>Ngāti Whātua Ōrākei had once held most of the land on which Auckland was built. In 1840 they gave 3,500 acres to the new governor for his capital. Over the next century almost everything else was bought, taken or lost.[1]</p>
<ul>
  <li><strong>"Inalienable":</strong> in 1869 the remaining 700-acre Ōrākei block was granted to the hapū, and in 1873 the Native Land Court declared it could never be sold. Later laws reversed that, and from 1886 the Crown took land at Bastion Point for defence.[1]</li>
  <li><strong>Not given back:</strong> when the Crown no longer needed the point for defence in 1941, it gave it to Auckland City Council instead of returning it.[1]</li>
  <li><strong>Evicted:</strong> in 1951 the people still living by the shore at Ōkahu Bay were evicted and their houses knocked down.[1]</li>
  <li><strong>The plan:</strong> in 1976 the government announced it would develop the remaining Crown land at Bastion Point for high-income housing.[1][2]</li>
</ul>`,
  people: [
    { n: "Joe Hawke", r: "A Ngāti Whātua man raised at Ōrākei, who led the Ōrākei Māori Action Committee and the occupation. He later became a member of parliament." },
    { n: "Joanna Hawke", r: "Joe Hawke's young niece (her name is also given as Joanne), who died in a fire in a tent during the occupation in September 1977." },
    { n: "The Ōrākei Māori Action Committee", r: "The group formed in 1976 to stop the housing development." },
    { n: "Robert Muldoon", r: "The prime minister, whose government sent in the police and army." }
  ],
  happened: `
<p>On 5 January 1977, days before work on the subdivision was due to begin, the Ōrākei Māori Action Committee occupied the land.[1][2]</p>
<ul>
  <li><strong>A village:</strong> the occupiers built a marae and houses and grew crops. In April 1977 a disused warehouse was put up as a meeting house, Arohanui Marae. The point was exposed and bleak in winter.[1][2]</li>
  <li><strong>Support and division:</strong> the occupation was supported by radical Māori and Pākehā groups, but some Ngāti Whātua elders distanced themselves from it.[2]</li>
  <li><strong>A death:</strong> on 26 September 1977 a fire in a tent killed Joe Hawke's young niece, Joanna.[1]</li>
  <li><strong>An offer refused:</strong> in February 1978 the government offered to return some land and houses if the iwi paid $200,000 in development costs. The occupiers stayed.[2][4]</li>
  <li><strong>Eviction:</strong> in April 1978 the Supreme Court ruled that the land belonged to the Crown. On 25 May about 800 police, backed by the army, moved in. They arrested 222 people and demolished the marae, houses and gardens — 506 days after the occupation began.[1][2][3]</li>
</ul>`,
  gallery: ["bpPou"],
  voices: [{ q: "This land was not sold – it was confiscated under the Public Works Lands Act.", who: "Joe Hawke, leader of the occupation", when: "On the government's claim that the land had been sold", src: ["Wikipedia, 'Bastion Point'", "https://en.wikipedia.org/wiki/Bastion_Point"] }],
  sources: [
    ["Wikipedia, 'Bastion Point', on the history of the land, the occupation and its return.", "https://en.wikipedia.org/wiki/Bastion_Point"],
    ["NZHistory (Manatū Taonga — Ministry for Culture and Heritage), 'Occupation of Bastion Point begins'.", "https://nzhistory.govt.nz/occupation-bastion-point-begins"],
    ["NZHistory, 'Bastion Point protesters evicted'.", "https://nzhistory.govt.nz/eviction-of-protestors-from-bastion-point"],
    ["Wikipedia, 'Joe Hawke', on his life, the occupation and the Waitangi Tribunal claim.", "https://en.wikipedia.org/wiki/Joe_Hawke"]
  ],
  next: `
<ul>
  <li><strong>The Waitangi Tribunal:</strong> after a law change in 1985 let the Tribunal hear claims going back to 1840, Ngāti Whātua's Ōrākei claim was among the first historical claims it heard. Its 1987 report recommended that land taken under the Public Works Act be returned.[2][4]</li>
  <li><strong>Returned:</strong> in 1988 the government returned Bastion Point and Ōrākei Marae to Ngāti Whātua Ōrākei, with compensation. The Ōrākei Act of 1991 completed the settlement.[1][2]</li>
  <li>Joe Hawke served as a Labour member of parliament from 1996 to 2002. When he died in 2022 he was buried at Bastion Point.[1][4]</li>
</ul>`,
  why: `
<p>The occupation became a landmark in the history of Māori protest.[1]</p>
<ul>
  <li>It made visible how Māori land had been lost through laws as much as through war.</li>
  <li>The use of police and soldiers against families on their ancestral land shocked many New Zealanders.</li>
  <li>The return of the land showed that a protest which "lost" on the day could win in the end.</li>
</ul>`,
  debates: `
<h3>At the time</h3>
<p>The government said the land had been lawfully acquired by the Crown. The occupiers said it had been taken, not sold, and should come home.[1]</p>
<h3>Historians' debates</h3>
<ul>
  <li><strong>Simple dispossession?</strong> The historian Ranginui Walker described a long legal battle — dozens of court actions, commissions and petitions — which the state won each time, showing how dispossession worked through the law itself.[1]</li>
  <li><strong>Who spoke for the iwi?</strong> Some elders did not support the occupation, and historians discuss the differences between the activists and tribal leaders.[2]</li>
</ul>`,
  evidence: `
<ul>
  <li>The films <em>Bastion Point: Day 507</em> (1978), made by Merata Mita, Leon Narbey and Gerd Pohlmann, and television news of the eviction.</li>
  <li>The Waitangi Tribunal's <em>Ōrākei Report</em> (1987).[2]</li>
  <li>Photographs and oral histories of the occupiers.</li>
</ul>`,
  memory: `
<ul>
  <li>Takaparawhau is now the home of Ōrākei Marae and reserve land open to the public.[1] A carved pou was put up on the point in 2019.</li>
</ul>`,
  questions: [
    "How could land declared 'inalienable' in 1873 end up owned by the Crown?",
    "Why did the occupiers refuse the government's offer in 1978?",
    "Was the occupation a failure, since it ended in eviction?",
    "Why did the Waitangi Tribunal's powers matter so much?"
  ],
  similar: [{ id: "tentembassy1972" }, { id: "parihaka" }, { id: "wavehill" }, { id: "maoripetition" }],
  more: [
    ["watch", "Merata Mita, Leon Narbey and Gerd Pohlmann — <em>Bastion Point: Day 507</em> (1978)", ""],
    ["online", "NZHistory: Occupation of Bastion Point begins", "https://nzhistory.govt.nz/occupation-bastion-point-begins"],
    ["visit", "Takaparawhau and the Michael Joseph Savage Memorial, Tāmaki Drive, Auckland", ""]
  ]
},
/* ------------------------------------------------------------------ NEPAL 2007 */
{
  id: "nepal2007",
  title: "Nepal's Supreme Court and the Third Gender",
  place: "Supreme Court, Kathmandu, Nepal",
  date: "April – 21 December 2007",
  year: 2007, lat: 27.6995, lon: 85.3215, theme: "queer",
  teaser: "A year after Nepal's king was forced to give up power, four groups of gay, lesbian and third-gender Nepalis went to the Supreme Court. Its ruling ordered the government to scrap every law that discriminated against them and to recognise a third gender — one of the most far-reaching judgments of its kind anywhere.",
  hero: "npPant",
  background: `
<p>In the early 2000s gay and transgender people in Nepal faced abuse and discrimination at work, in hospitals and in the street. Nepali law treated sex between people of the same sex as "unnatural".[1][3]</p>
<ul>
  <li><strong>Blue Diamond Society:</strong> in 2001 Sunil Babu Pant, who had come out publicly, founded Nepal's first LGBT organisation. It began with work on HIV and AIDS and went on to record abuses against the community.[1][2]</li>
  <li><strong>A new Nepal:</strong> in 2006 a people's movement forced King Gyanendra to restore parliament, and an interim constitution promised equal rights. Activists saw a chance to claim those rights.[1]</li>
  <li><strong>No papers:</strong> people who did not identify as male or female were often refused citizenship certificates, and without them could not get passports, go to school or claim public services.[1]</li>
</ul>`,
  people: [
    { n: "Sunil Babu Pant", r: "Founder of the Blue Diamond Society and lead petitioner. From 2008 to 2013 he was Nepal's first openly gay member of parliament." },
    { n: "Manisha Dhakal", r: "A transgender activist who took part in the case and later led the Blue Diamond Society." },
    { n: "Blue Diamond Society, Mitini Nepal, Cruse AIDS Nepal and Parichaya Nepal", r: "The four organisations that brought the petition." },
    { n: "The Supreme Court of Nepal", r: "Whose division bench gave judgment on 21 December 2007." }
  ],
  happened: `
<p>In April 2007 four organisations representing lesbians, gay men and "people of the third gender" filed a petition to the Supreme Court under the interim constitution.[1]</p>
<ul>
  <li><strong>The claim:</strong> they asked the court to order laws that would protect them, and to end discrimination on the grounds of sexual orientation and gender identity, including in the issuing of citizenship papers.[1]</li>
  <li><strong>The government's answer:</strong> it said the petition was based on assumptions, not on real cases, and that the constitution already gave enough protection.[1]</li>
  <li><strong>The judgment:</strong> on 21 December 2007 the court ruled for the petitioners. It held that being gay or transgender was natural, not a "mental perversion", and drew on international human rights law, including the 2006 Yogyakarta Principles, which Pant had signed.[1][2][3]</li>
  <li><strong>Three orders:</strong> the government was to scrap all laws that discriminated against LGBT people; to recognise a third gender on citizenship papers, based on how people identified themselves; and to form a committee to study same-sex marriage.[3][4]</li>
</ul>`,
  gallery: [],
  sources: [
    ["Wikipedia, 'Blue Diamond Society', on the organisation, the 2007 petition and the ruling.", "https://en.wikipedia.org/wiki/Blue_Diamond_Society"],
    ["Wikipedia, 'Sunil Babu Pant', on his life and campaigning.", "https://en.wikipedia.org/wiki/Sunil_Babu_Pant"],
    ["International Commission of Jurists, SOGI Casebook, 'Sunil Babu Pant and Others v. Nepal Government and Others, Supreme Court of Nepal (21 December 2007)'.", "https://www.icj.org/sogicasebook/sunil-babu-pant-and-others-v-nepal-government-and-others-supreme-court-of-nepal-21-december-2007/"],
    ["Human Rights Watch, 'We Have to Beg So Many People': Human Rights Violations in Nepal's Legal Gender Recognition (15 February 2024).", "https://www.hrw.org/report/2024/02/15/we-have-beg-so-many-people/human-rights-violations-nepals-legal-gender"],
    ["Wikipedia, 'Same-sex marriage in Nepal'.", "https://en.wikipedia.org/wiki/Same-sex_marriage_in_Nepal"],
    ["Centre for Law and Policy Research, Trans Law Database, 'Sunil Babu Pant vs. Nepal Government'.", "https://translaw.clpr.org.in/?p=83"],
    ["International Commission of Jurists, 'Nepal: Implement Supreme Court Ruling on Protecting the Rights of LGBTI Persons' (21 December 2017).", "https://www.icj.org/nepal-implement-supreme-court-ruling-on-protecting-the-rights-of-lgbti-persons/"]
  ],
  next: `
<ul>
  <li><strong>In parliament:</strong> in 2008 Pant won a seat in the Constituent Assembly, where he worked on the fundamental rights in the new constitution.[2]</li>
  <li><strong>On paper:</strong> Nepal began to offer "other" or "third gender" on citizenship certificates, passports and the census. Human Rights Watch found in 2024 that many people still faced humiliating demands for medical proof to get them.[4]</li>
  <li><strong>The constitution:</strong> Nepal's 2015 constitution included protections for gender and sexual minorities.[1]</li>
  <li><strong>Marriage:</strong> the government did not legislate. After further court rulings, the first same-sex marriages were registered in late 2023, and in 2026 the Supreme Court dismissed a challenge to those registrations.[5]</li>
</ul>`,
  why: `
<p>The 2007 ruling has been described as the first judgment in South Asia to recognise the rights of LGBT people.[6]</p>
<ul>
  <li>Its recognition of a third gender based on self-identification has been cited as an example by courts and campaigners in other countries.[4]</li>
  <li>It showed a small, poor movement using a moment of national change to claim rights for itself.</li>
</ul>`,
  debates: `
<h3>At the time</h3>
<p>The government argued that no new protections were needed. The petitioners said the law as practised left them without papers, safety or dignity.[1]</p>
<h3>Debates since</h3>
<ul>
  <li><strong>From ruling to reality:</strong> human rights groups say implementation has been slow and uneven.[4]</li>
  <li><strong>One "third gender"?</strong> Some transgender Nepalis say the category does not fit them — they identify as women or men — and the Blue Diamond Society has been criticised for promoting a single "third gender" identity.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>The text of the Supreme Court's judgment, published in English translation.[3]</li>
  <li>The Blue Diamond Society's records of violence against LGBT Nepalis.[1]</li>
  <li>Human rights reports on how the ruling has been carried out.[4]</li>
</ul>`,
  memory: `
<ul>
  <li>Nepal's Pride, held on the day of the Gai Jatra festival since 2010, celebrates the community the case made visible.[1]</li>
  <li>The ICJ marked the tenth anniversary in 2017 by calling for the ruling to be fully carried out.[7]</li>
</ul>`,
  questions: [
    "Why did the end of the monarchy create a chance for this case?",
    "Why were citizenship papers so important?",
    "What does it mean to recognise gender 'based on self-identification'?",
    "Why might a court ruling take many years to change people's lives?"
  ],
  similar: [{ id: "section377" }, { id: "jozipride" }, { id: "nepal2006" }, { id: "flh1971" }],
  more: [
    ["online", "International Commission of Jurists: the case summary", "https://www.icj.org/sogicasebook/sunil-babu-pant-and-others-v-nepal-government-and-others-supreme-court-of-nepal-21-december-2007/"],
    ["online", "Human Rights Watch: 'We Have to Beg So Many People' (2024)", "https://www.hrw.org/report/2024/02/15/we-have-beg-so-many-people/human-rights-violations-nepals-legal-gender"]
  ]
},
/* ------------------------------------------------------------------ KOREA MOBILITY */
{
  id: "oido2001",
  title: "Oido Station and Korea's Fight for the Right to Move",
  place: "Oido Station and the Seoul subway, South Korea",
  date: "22 January 2001 – August 2026",
  year: 2001, lat: 37.3622, lon: 126.7388, theme: "disability",
  teaser: "In 2001 a wheelchair lift at a new subway station snapped and an elderly woman fell to her death. Disabled people occupied the tracks at Seoul Station, then buses and trains and, twenty years later, began boarding rush-hour trains in their wheelchairs. Seoul now has lifts in almost every station — and the argument is not over.",
  hero: "krOido",
  background: `
<p>Around 2000, wheelchair users on Seoul's subway often had to rely on platform lifts, and the city had no low-floor buses.[1][2]</p>
<ul>
  <li><strong>Accidents:</strong> Lee Gyu-sik, later a leader of the movement, was seriously injured in 1999 when he fell from a lift at Hyehwa station.[4]</li>
  <li><strong>Oido:</strong> on 22 January 2001 an elderly couple, both wheelchair users, were travelling to see their son for the Lunar New Year. As they rode a vertical lift at Oido station, which was less than a year old, its cable snapped and they fell about seven metres. The woman died; her husband was badly hurt.[1][2]</li>
  <li><strong>A cover-up?</strong> According to campaigners, the railway authority did not report the accident for nine hours, until the woman had died.[1]</li>
</ul>`,
  people: [
    { n: "Park Kyung-seok", r: "Principal of the Nodeul night school for disabled adults and a leader of Solidarity Against Disability Discrimination (SADD)." },
    { n: "Lee Gyu-sik", r: "Injured in a lift fall in 1999, later head of SADD in Seoul." },
    { n: "Solidarity Against Disability Discrimination (SADD)", r: "Known in Korea as Jeonjangyeon, the group behind the subway protests of the 2020s." }
  ],
  happened: `
<p>Disabled people and their supporters formed a committee in response to the Oido accident, and began what they called the struggle for mobility rights.[1]</p>
<ul>
  <li><strong>On the tracks:</strong> on 26 February 2001 activists occupied the subway tracks at Seoul Station for almost an hour, demanding a lift. About a hundred were arrested and many paid heavy fines.[3]</li>
  <li><strong>Buses and trains:</strong> over the following months protesters occupied subway cars and buses. Seoul's mayor promised a lift in every subway station by 2004.[2]</li>
  <li><strong>Laws:</strong> Seoul introduced its first low-floor buses in 2003, and in 2005 the National Assembly passed a law to promote transport for people with limited mobility.[1]</li>
  <li><strong>Rush hour:</strong> on 3 December 2021 SADD began boarding rush-hour subway trains in wheelchairs, slowing them down, to demand money for accessible transport, jobs and support to live outside institutions. Over more than four years it held 73 such protests.[4]</li>
  <li><strong>Backlash:</strong> in March 2022 Lee Jun-seok, leader of the party that had just won the presidency, accused the protesters of "playing the minority card" and called their methods backward. Online abuse of the group rose sharply. Seoul's city government took a "zero-tolerance" line and went to court for damages.[1][2]</li>
</ul>`,
  gallery: [],
  sources: [
    ["Asia Economy, '22nd Anniversary of Oido Station Wheelchair Tragedy... Disability Rights Still \"No Stop\"' (22 January 2023).", "https://view.asiae.co.kr/en/article/2023012210471873802"],
    ["Lee Hyun Choi, 'Wheelchair Users Block the Seoul Subway as the Right Takes Power', <em>The Nation</em> (2022).", "https://www.thenation.com/article/world/korea-disability-protest/"],
    ["International Strategy Center, 'Making History: Solidarity Against Disability Discrimination in South Korea' — interview with Park Kyung-seok (2015).", "https://www.kpolicy.org/post/making-history-solidarity-against-disability-discrimination-in-south-korea"],
    ["Chung Joo-won, 'Disability rights group ends 4-year subway protest campaign after 73 demonstrations', <em>Korea Herald</em> (24 August 2026).", "https://mbiz.heraldcorp.com/article/10850229"]
  ],
  next: `
<ul>
  <li><strong>Lifts:</strong> by 2021 lifts had been installed at 254 of the 275 stations on Seoul's subway lines 1 to 8. Campaigners count 17 lift accidents on the capital's subway between 1999 and 2017.[1]</li>
  <li><strong>Buses:</strong> in 2022, according to one report, only about three in ten buses had low floors.[1]</li>
  <li><strong>An agreement:</strong> in August 2026 SADD ended its subway protests after the Democratic Party majority on Seoul's city council promised to pass ordinances guaranteeing mobility rights and creating public jobs for people with severe disabilities. Its weekly bus protests continue.[4]</li>
</ul>`,
  why: `
<p>A single accident at Oido turned a question of convenience into a question of rights.</p>
<ul>
  <li>Seoul's subway, once almost closed to wheelchair users, became one of the more accessible in the world because disabled people blocked it until it changed.[2]</li>
  <li>The movement linked transport to the wider demands to work, learn and live in the community rather than in institutions.</li>
</ul>`,
  debates: `
<h3>At the time</h3>
<p>Many commuters and politicians said the protests punished ordinary people who were late for work. The protesters said disabled people had been kept out of trains, schools and jobs for decades.[2][4]</p>
<h3>Debates</h3>
<ul>
  <li><strong>Disruption:</strong> was slowing down the rush hour fair, or the only way to be heard? The city put the economic cost of the protests in the hundreds of billions of won; supporters said that was the price of decades of exclusion.[1]</li>
  <li><strong>How far has Seoul come?</strong> Officials point to the lifts; campaigners point to the buses, the taxis and the cities outside Seoul.[1][4]</li>
</ul>`,
  evidence: `
<ul>
  <li>News reports and photographs of the protests from 2001 onward.[1]</li>
  <li>Interviews with Park Kyung-seok and other leaders.[3]</li>
  <li>Seoul Metro's figures on lifts and accessible stations.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>Disabled activists mark the anniversary of the accident in January, as they did in 2023 at Oido and Seoul stations.[1]</li>
</ul>`,
  questions: [
    "Why did the Oido accident change the way people talked about disability and transport?",
    "Is it fair to delay commuters to win rights for disabled people?",
    "Why did the protesters link transport to jobs and living outside institutions?",
    "How does this compare with the Section 504 sit-in and the Capitol Crawl in the United States?"
  ],
  similar: [{ id: "aoishiba" }, { id: "sec504" }, { id: "capitolcrawl" }, { id: "dan" }],
  more: [
    ["online", "The Nation: 'Wheelchair Users Block the Seoul Subway as the Right Takes Power'", "https://www.thenation.com/article/world/korea-disability-protest/"],
    ["online", "International Strategy Center: interview with Park Kyung-seok", "https://www.kpolicy.org/post/making-history-solidarity-against-disability-discrimination-in-south-korea"]
  ]
}
);
