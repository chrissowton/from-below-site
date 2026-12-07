/* New stories, 7 December 2026 (batch 22): the Pullman strike (1894), the Potemkin mutiny (1905), the Kiel mutiny
   (1918), the Battle of Blair Mountain (1921) and the Jeju uprising (1947–49). Written from the cited sources. */
window.EVENTS.push(
/* ------------------------------------------------------------------ PULLMAN */
{
  id: "pullman1894",
  title: "The Pullman Strike",
  place: "Pullman, Chicago, and railways across the United States",
  date: "11 May – 20 July 1894",
  year: 1894, lat: 41.6939, lon: -87.6086, theme: "labour",
  teaser: "In a model company town, the owner cut wages but not rents. When his workers struck, a quarter of a million railway workers refused to move his sleeping cars. The president sent in the army, a court jailed the union leader — and Labor Day became a national holiday.",
  hero: "plStrikers",
  background: `
<p>George Pullman built luxury railway sleeping cars, and a "model" town near Chicago for the workers who made them. The company owned the houses, the shops and the church, and charged for water and gas.[1]</p>
<ul>
  <li><strong>The cut:</strong> in the depression of 1893 Pullman cut wages by 20 to 30%, but did not lower rents or prices in his town.[1]</li>
  <li><strong>The union:</strong> the American Railway Union (ARU), founded by Eugene V. Debs in 1893, was open to all white railway workers, whatever their trade. Many Pullman workers joined.[1]</li>
</ul>`,
  people: [
    { n: "Eugene V. Debs", r: "Leader of the American Railway Union." },
    { n: "Jennie Curtis", r: "President of the Pullman seamstresses' union local, who urged the ARU to act." },
    { n: "George Pullman", r: "Owner of the Pullman Company." },
    { n: "John Altgeld", r: "Governor of Illinois, who objected to federal troops." }
  ],
  happened: `
<p>On 11 May 1894 nearly 4,000 Pullman workers walked out after the company refused to discuss their grievances.[1]</p>
<ul>
  <li><strong>The boycott:</strong> when the company still refused to negotiate, the ARU told its members not to handle any train carrying a Pullman car. At its peak some 250,000 workers in 27 states took part, and traffic west of Detroit was largely stopped.[1]</li>
  <li><strong>The railways unite:</strong> the railway companies' General Managers' Association hired replacement workers, many of them Black workers shut out of the ARU.[1]</li>
  <li><strong>The injunction:</strong> the federal government won a court order forbidding interference with trains carrying mail. When the strikers ignored it, President Cleveland sent in the army, against the wishes of Illinois's governor.[1]</li>
  <li><strong>Violence:</strong> rioting followed. About 30 people were killed in Chicago and perhaps 40 more elsewhere, and rail cars were burned.[1]</li>
</ul>`,
  voices: [
    { q: "The Vanguard of Anarchy.", who: "Cover of Harper's Weekly, showing Debs", when: "21 July 1894", src: ["Wikimedia Commons, Harper's Weekly cover", "https://commons.wikimedia.org/wiki/File:The_Vanguard_of_Anarchy_--_Eugene_Debs_--_Pullman_Strike_1894.jpg"] }
  ],
  gallery: ["plCartoon"],
  sources: [
    ["Wikipedia, 'Pullman Strike', on the company town, the boycott, the injunction and the aftermath.", "https://en.wikipedia.org/wiki/Pullman_Strike"],
    ["Wikipedia, 'In re Debs', the Supreme Court case that upheld the injunction.", "https://en.wikipedia.org/wiki/In_re_Debs"],
    ["Wikipedia, 'Eugene V. Debs'.", "https://en.wikipedia.org/wiki/Eugene_V._Debs"]
  ],
  next: `
<ul>
  <li><strong>Defeat:</strong> the strike collapsed in July. Debs was jailed for six months for defying the court order, and the ARU broke up.[1]</li>
  <li><strong>The courts:</strong> in 1895 the Supreme Court upheld the use of injunctions against strikes. Employers used them for decades.[2]</li>
  <li><strong>Labor Day:</strong> during the strike Congress made Labor Day, in September, a national holiday — partly to offer workers an alternative to the more radical May Day.[1]</li>
  <li><strong>Debs:</strong> in prison Debs turned to socialism. He ran for president five times for the Socialist Party.[1][3]</li>
</ul>`,
  why: `
<p>Pullman showed the power of an industry-wide union — and how quickly the courts and the army could be used to break it. It shaped American labour law for a generation.[1][2]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Mail or strike-breaking?</strong> Cleveland said he sent troops to keep the mail moving. Governor Altgeld said he was putting the government at the service of the employers.[1]</li>
  <li><strong>A whites-only union:</strong> the ARU voted to keep Black workers out. The railways then recruited Black strike-breakers. Did the union's racism help defeat it?[1]</li>
  <li><strong>Paternalism:</strong> George Pullman believed his town made workers better people. His workers saw it as control over every part of their lives.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>A national commission investigated the strike and published hundreds of pages of evidence from workers and managers.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>Much of the town of Pullman survives and is now a national monument.[1]</li>
</ul>`,
  questions: [
    "Why did the workers resent living in a 'model' town?",
    "Why did railway workers across the country refuse to move Pullman cars?",
    "Why did the government use the mail as a reason to intervene?",
    "Was making Labor Day a holiday a victory for workers, or a way of quietening them?"
  ],
  similar: [{ id: "haymarket" }, { id: "flint1936" }, { id: "winnipeg" }, { id: "blairmountain1921" }],
  more: [["online", "Wikipedia: Pullman Strike", "https://en.wikipedia.org/wiki/Pullman_Strike"]]
},
/* ------------------------------------------------------------------ POTEMKIN */
{
  id: "potemkin1905",
  title: "The Mutiny on the Battleship Potemkin",
  place: "Black Sea, off Odessa, Russian Empire (now Ukraine)",
  date: "27 June – 8 July 1905",
  year: 1905, lat: 46.4825, lon: 30.7233, theme: "freedom",
  teaser: "Sailors refused to eat soup made from maggot-ridden meat. When an officer threatened to shoot them, they rose up, took over one of the most powerful ships in the Black Sea and sailed it to Odessa under a red flag.",
  hero: "ptShip",
  background: `
<p>In 1905 Russia was in revolution. After troops shot peaceful marchers in St Petersburg on Bloody Sunday in January, strikes and risings spread across the empire, and Russia was losing a war against Japan.[1]</p>
<ul>
  <li><strong>The fleet:</strong> revolutionaries in the Black Sea Fleet had been planning a mutiny on all its ships, but had not set a date.[1]</li>
</ul>`,
  people: [
    { n: "Grigory Vakulinchuk", r: "One of the leaders of the mutiny, shot by an officer." },
    { n: "Afanasy Matyushenko", r: "Led the sailors' committee that ran the ship." },
    { n: "Ippolit Giliarovsky", r: "The ship's second-in-command." }
  ],
  happened: `
<p>On 27 June 1905, during gunnery practice, many of the crew refused to eat borscht made from rotten meat crawling with maggots. The ship's doctor had passed the meat as fit to eat.[1]</p>
<ul>
  <li><strong>The spark:</strong> the second-in-command, Giliarovsky, reportedly threatened to shoot those who refused, and called for armed guards and a tarpaulin. The crew rose up. Giliarovsky shot Vakulinchuk and was then killed himself.[1]</li>
  <li><strong>The officers:</strong> the mutineers killed seven of the ship's eighteen officers, including the captain and the doctor.[1]</li>
  <li><strong>Odessa:</strong> a committee of 25 sailors took command and sailed the ship to Odessa, where a general strike was under way. Thousands came to see Vakulinchuk's body on the quay.[1]</li>
  <li><strong>Massacre:</strong> that night troops fired on crowds in the port area, and fires swept the docks. Many hundreds were killed.[1]</li>
  <li><strong>Exile:</strong> after other ships of the fleet failed to join them, the sailors sailed to Romania and surrendered the ship at Constanța in return for asylum.[1]</li>
</ul>`,
  voices: [],
  gallery: [],
  sources: [
    ["Wikipedia, 'Russian battleship Potemkin', on the ship, the mutiny and its aftermath.", "https://en.wikipedia.org/wiki/Russian_battleship_Potemkin"],
    ["Wikipedia, 'Russian Revolution of 1905'.", "https://en.wikipedia.org/wiki/Russian_Revolution_of_1905"],
    ["Wikipedia, 'Battleship Potemkin', on Eisenstein's film of 1925.", "https://en.wikipedia.org/wiki/Battleship_Potemkin"]
  ],
  next: `
<ul>
  <li><strong>Renamed:</strong> the navy recovered the ship and renamed it <em>Panteleimon</em>.[1]</li>
  <li><strong>Exile and return:</strong> most mutineers stayed abroad. Matyushenko returned to Russia in 1907, was arrested and hanged.</li>
  <li><strong>The revolution:</strong> the Tsar promised a parliament in October 1905, then crushed much of the revolution by force.[2]</li>
</ul>`,
  why: `
<p>The Potemkin showed that the Tsar's own armed forces could turn against him. Lenin later called 1905 a "dress rehearsal" for 1917, when sailors again played a leading part.[2]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Film and history:</strong> Eisenstein's film of 1925 invented much of the most famous scene, the massacre on the Odessa Steps, combining several events into one. For many people the film has replaced what really happened.[1][3]</li>
  <li><strong>Food or politics?</strong> The mutiny began over food, but revolutionaries were already organising in the fleet. Which mattered more?[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Naval records, newspaper reports and the later memoirs of survivors tell the story, but they often disagree on details.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The steps in Odessa where Eisenstein filmed his massacre scene are now known as the Potemkin Stairs.[1]</li>
</ul>`,
  questions: [
    "How could a complaint about food turn into a mutiny?",
    "Why did the sailors sail to Odessa?",
    "Why did the rest of the fleet not join them?",
    "Why might a film be remembered better than the real event?"
  ],
  similar: [{ id: "kronstadt" }, { id: "chibata" }, { id: "kiel1918" }, { id: "bloodysunday1905" }],
  more: [["online", "Wikipedia: Russian battleship Potemkin", "https://en.wikipedia.org/wiki/Russian_battleship_Potemkin"]]
},
/* ------------------------------------------------------------------ KIEL */
{
  id: "kiel1918",
  title: "The Kiel Mutiny and the German Revolution",
  place: "Kiel, Germany",
  date: "3 – 9 November 1918",
  year: 1918, lat: 54.3233, lon: 10.1228, theme: "peace",
  teaser: "With the war already lost, Germany's admirals ordered the fleet out for one last battle. The sailors refused to die for nothing. Within a week their councils had spread across Germany and the Kaiser was gone.",
  hero: "klSailors",
  background: `
<p>By the autumn of 1918 Germany had lost the First World War. The army's commanders told the Kaiser the situation was hopeless, and a new government asked for peace.[1]</p>
<ul>
  <li><strong>Unrest in the fleet:</strong> the big ships had spent most of the war in harbour. Sailors complained of poor food and harsh officers. In 1917 two sailors had been executed for leading protests.[1]</li>
  <li><strong>The order:</strong> in late October the naval command, without telling the government, planned a final attack on the British fleet. Sailors called it a "death voyage".[1]</li>
</ul>`,
  people: [
    { n: "Karl Artelt", r: "A shipyard worker and sailor who led the Kiel soldiers' council." },
    { n: "Lothar Popp", r: "A shipyard worker who helped lead the rising." },
    { n: "Gustav Noske", r: "A Social Democrat sent from Berlin to calm the revolt, who became governor of Kiel." }
  ],
  happened: `
<p>On 30 October sailors in Wilhelmshaven refused orders to sail. Hundreds were arrested and taken to Kiel.[1]</p>
<ul>
  <li><strong>3 November:</strong> sailors and workers held a mass meeting in Kiel and marched to free the prisoners. A patrol fired on them, killing several people.[1]</li>
  <li><strong>Councils:</strong> sailors formed a soldiers' council and workers a workers' council. Troops sent to crush the revolt joined it instead. By 4 November about 40,000 sailors, soldiers and workers controlled Kiel.[1]</li>
  <li><strong>The Fourteen Points of Kiel:</strong> their demands included the release of prisoners, free speech, and better treatment by officers.[1]</li>
  <li><strong>Spreading:</strong> sailors travelled by train to other cities. Within days councils had taken over in Hamburg, Bremen, Munich and elsewhere.[1]</li>
  <li><strong>9 November:</strong> the revolution reached Berlin, and the Kaiser's abdication was announced. Two days later Germany signed the armistice.[1]</li>
</ul>`,
  voices: [
    { q: "…a death voyage.", who: "The sailors' name for the final battle the admirals planned", when: "October 1918", src: ["Wikipedia, 'Kiel mutiny'", "https://en.wikipedia.org/wiki/Kiel_mutiny"] }
  ],
  gallery: ["klWilhelmshaven"],
  sources: [
    ["Wikipedia, 'Kiel mutiny', on the background, the rising and the spread of the councils.", "https://en.wikipedia.org/wiki/Kiel_mutiny"],
    ["Wikipedia, 'German revolution of 1918–1919'.", "https://en.wikipedia.org/wiki/German_revolution_of_1918%E2%80%931919"],
    ["Wikipedia, 'Spartacist uprising', on the fighting in Berlin in January 1919.", "https://en.wikipedia.org/wiki/Spartacist_uprising"]
  ],
  next: `
<ul>
  <li><strong>A republic:</strong> the monarchies of all the German states fell, and the Weimar Republic was founded in 1919.[1][2]</li>
  <li><strong>Divided:</strong> the Social Democrats wanted a parliament; radicals wanted power to stay with the councils. In January 1919 a rising in Berlin was crushed by army units and the right-wing Freikorps under Noske, now defence minister. Rosa Luxemburg and Karl Liebknecht were murdered.[2][3]</li>
</ul>`,
  why: `
<p>A refusal by ordinary sailors to fight a pointless battle ended the German Empire and helped end the First World War. It is one of the clearest cases of soldiers deciding a war's end.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Stab in the back:</strong> German nationalists later claimed that the army had not been defeated but "stabbed in the back" by revolutionaries at home. Historians reject this: the war was lost before the sailors rose. The myth was later used by the Nazis.[2]</li>
  <li><strong>An unfinished revolution:</strong> did the Social Democrats save Germany from civil war, or betray the revolution by turning to the old army and the Freikorps?[2]</li>
</ul>`,
  evidence: `
<ul>
  <li>Photographs and film of the sailors' demonstrations survive, as do the records of the councils.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>Kiel has a memorial to the revolution, and a plaque on the trade union house where the sailors met.[1]</li>
</ul>`,
  questions: [
    "Why did the sailors refuse to sail in October 1918?",
    "Why did the troops sent to crush the revolt join it?",
    "How did the revolt spread so fast?",
    "Why was the 'stab in the back' myth dangerous?"
  ],
  similar: [{ id: "potemkin1905" }, { id: "kronstadt" }, { id: "georgesquare1919" }, { id: "makhno" }],
  more: [["online", "Wikipedia: Kiel mutiny", "https://en.wikipedia.org/wiki/Kiel_mutiny"]]
},
/* ------------------------------------------------------------------ BLAIR MOUNTAIN */
{
  id: "blairmountain1921",
  title: "The Battle of Blair Mountain",
  place: "Blair Mountain, Logan County, West Virginia, United States",
  date: "25 August – 2 September 1921",
  year: 1921, lat: 37.8592, lon: -81.8237, theme: "labour",
  teaser: "Ten thousand armed coal miners marched to free their comrades and bring the union to the coalfields. Company gunmen and deputies met them on the mountain. Bombs were dropped from private planes before the US Army arrived. It was the largest armed uprising in America since the Civil War.",
  hero: "bmMiner",
  background: `
<p>In southern West Virginia, coal companies owned the towns, the houses and the shops. Joining the United Mine Workers meant being sacked and evicted. Families of strikers lived in tent colonies.[1]</p>
<ul>
  <li><strong>Matewan:</strong> in May 1920 detectives of the Baldwin–Felts agency came to evict miners in Matewan. The town's police chief, Sid Hatfield, and armed miners confronted them; ten people died in the shoot-out, including the mayor and seven detectives.[1]</li>
  <li><strong>Murder:</strong> in August 1921 Hatfield was shot dead by Baldwin–Felts agents on the steps of a courthouse. Miners were furious.[1]</li>
</ul>`,
  people: [
    { n: "Frank Keeney", r: "President of the miners' union district." },
    { n: "Mother Jones", r: "A union organiser in her eighties who had spoken across the coalfields." },
    { n: "Don Chafin", r: "Sheriff of Logan County, paid by the coal companies." },
    { n: "Sid Hatfield", r: "Police chief of Matewan, murdered in 1921." }
  ],
  happened: `
<p>In August 1921 thousands of armed miners gathered at Marmet, near Charleston, and set out to march into Logan and Mingo counties, free imprisoned miners and organise the mines.[1]</p>
<ul>
  <li><strong>The army of miners:</strong> about 10,000 miners took part. Many wore red bandanas so they could recognise each other.</li>
  <li><strong>The defenders:</strong> Sheriff Chafin, paid by the coal companies, gathered some 3,000 deputies, guards and volunteers on Blair Mountain.[1]</li>
  <li><strong>The battle:</strong> for five days the two sides fought along the ridge. Perhaps a million rounds were fired. Private planes hired by the defenders dropped home-made bombs on the miners.[1]</li>
  <li><strong>The army arrives:</strong> President Harding sent federal troops. Most miners would not fire on US soldiers, and they went home.[1]</li>
</ul>`,
  voices: [
    { q: "…all the men that wanted to be let out of slavery to follow her.", who: "An eyewitness describing Mother Jones calling miners to the union", when: "about 1920–21", src: ["Wikipedia, 'Battle of Blair Mountain'", "https://en.wikipedia.org/wiki/Battle_of_Blair_Mountain"] }
  ],
  gallery: ["bmFighting"],
  sources: [
    ["Wikipedia, 'Battle of Blair Mountain', on the background, the march, the battle and the trials.", "https://en.wikipedia.org/wiki/Battle_of_Blair_Mountain"],
    ["Wikipedia, 'Matewan massacre'.", "https://en.wikipedia.org/wiki/Matewan_massacre"],
    ["Wikipedia, 'Coal Wars', on the labour conflicts in the Appalachian coalfields.", "https://en.wikipedia.org/wiki/Coal_Wars"]
  ],
  next: `
<ul>
  <li><strong>Trials:</strong> 985 miners were charged with murder, conspiracy or treason against the state of West Virginia. Most were acquitted by sympathetic juries; some were jailed.[1]</li>
  <li><strong>The union:</strong> in the short term the union was beaten in southern West Virginia. It only won there after new federal laws in 1933 protected the right to organise.[3]</li>
</ul>`,
  why: `
<p>Blair Mountain was the largest labour uprising in American history. It showed how far coal companies would go to keep unions out — and how far miners would go to get them in.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Rebellion or self-defence?</strong> The state called the march an insurrection. The miners said they were defending themselves against a private army.[1]</li>
  <li><strong>The bombs:</strong> one of the bombs dropped on the miners did not explode. The miners kept it, and it was used as evidence for the defence at the trials.[1]</li>
  <li><strong>"Rednecks":</strong> it is often said that the miners' red bandanas gave rise to the word "redneck". The word is older, but the miners helped give it a meaning of pride.</li>
</ul>`,
  evidence: `
<ul>
  <li>Archaeologists have surveyed the battlefield, finding cartridge cases and the positions of the two sides.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>Campaigners have fought to protect the battlefield from mountaintop removal mining, and it was listed on the National Register of Historic Places.[1]</li>
</ul>`,
  questions: [
    "Why did miners in West Virginia take up arms?",
    "Why did the murder of Sid Hatfield matter so much?",
    "Why did the miners go home when the US Army arrived?",
    "Why might this battle have been left out of school history for so long?"
  ],
  similar: [{ id: "pullman1894" }, { id: "tonypandy1910" }, { id: "haymarket" }, { id: "lena1912" }],
  more: [["online", "Wikipedia: Battle of Blair Mountain", "https://en.wikipedia.org/wiki/Battle_of_Blair_Mountain"]]
},
/* ------------------------------------------------------------------ JEJU */
{
  id: "jeju1948",
  title: "The Jeju Uprising and Massacre",
  place: "Jeju Island, South Korea",
  date: "1 March 1947 – 1949 (and after)",
  year: 1948, lat: 33.4996, lon: 126.5312, theme: "freedom",
  teaser: "On an island off Korea, police fired on a crowd marking independence day. A year later left-wing guerrillas rose against the division of Korea. The crackdown that followed killed between 14,000 and 30,000 islanders — and for fifty years it could not be spoken of.",
  hero: "jjMemorial",
  background: `
<p>After Japan's defeat in 1945, Korea was divided, with the United States occupying the south and the Soviet Union the north. On Jeju, a local people's committee at first ran much of the island.[1]</p>
<ul>
  <li><strong>1 March 1947:</strong> police fired on a crowd commemorating the March First independence movement of 1919, killing six people. A general strike followed. Hundreds of police were brought in from the mainland, along with the far-right Northwest Youth League, which was especially brutal.[1]</li>
  <li><strong>Division:</strong> in 1948 the United States arranged elections in the south only. Many Koreans feared this would divide the country for good.[1]</li>
</ul>`,
  people: [
    { n: "Kim Dal-sam", r: "Head of the Workers' Party of South Korea on Jeju, who led the armed rising." },
    { n: "Syngman Rhee", r: "First president of South Korea." },
    { n: "Roh Moo-hyun", r: "President of South Korea who apologised for the massacres in 2003." }
  ],
  happened: `
<p>On 3 April 1948 guerrillas of the Workers' Party of South Korea attacked police stations and right-wing groups across the island.[1]</p>
<ul>
  <li><strong>Both sides:</strong> the guerrillas killed police officers and right-wing civilians. Atrocities were committed by both sides.[1]</li>
  <li><strong>The crackdown:</strong> after South Korea became independent in August 1948, President Syngman Rhee declared martial law on Jeju. Troops burned mountain villages and killed civilians suspected of helping the rebels.[1]</li>
  <li><strong>The dead:</strong> between 14,000 and 30,000 people, about one in ten of the islanders, were killed. Some estimates are higher. About 40,000 fled to Japan.[1]</li>
  <li><strong>Mutiny:</strong> in October 1948 soldiers in Yeosu on the mainland refused orders to go to Jeju and rebelled.[1]</li>
</ul>`,
  voices: [],
  gallery: ["jjCave"],
  sources: [
    ["Wikipedia, 'Jeju uprising', on the background, the rising, the massacres and the truth commission.", "https://en.wikipedia.org/wiki/Jeju_uprising"],
    ["Wikipedia, 'Yeosu–Suncheon rebellion'.", "https://en.wikipedia.org/wiki/Yeosu%E2%80%93Suncheon_rebellion"],
    ["Wikipedia, 'Jeju 4.3 Peace Park'.", "https://en.wikipedia.org/wiki/Jeju_4.3_Peace_Park"]
  ],
  next: `
<ul>
  <li><strong>War:</strong> when the Korean War began in 1950, many imprisoned islanders were executed without trial.[1]</li>
  <li><strong>Silence:</strong> for decades, speaking about the massacres was dangerous in South Korea. The mountain areas of the island stayed closed until 1954.[1]</li>
  <li><strong>Truth:</strong> after democracy came in the late 1980s, survivors began to speak. In 2003 a government commission published a report, and President Roh Moo-hyun apologised. In 2019 the police and defence ministry also apologised.[1]</li>
</ul>`,
  why: `
<p>Jeju shows how a struggle over a divided country turned into the mass killing of civilians, and how a state can silence the memory of its own crimes — until people force it to listen.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Uprising or massacre?</strong> Conservatives stressed that the rising was led by communists. Survivors and many historians stress that most of the dead were civilians killed by government forces.[1]</li>
  <li><strong>The United States:</strong> the island was under American military government when the crackdown began. How much responsibility the US bears is still argued over.[1]</li>
  <li><strong>The start of the Korean War?</strong> Some historians see Jeju as the real beginning of the Korean War.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Much of the record comes from survivors' testimony collected after 1987, and from the government's own report of 2003.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The Jeju 4·3 Peace Park opened in 2008, and 3 April has been a national memorial day since 2014.[3]</li>
  <li>Han Kang's novel <em>We Do Not Part</em> (2021) is about the massacres. She won the Nobel Prize in Literature in 2024.</li>
</ul>`,
  questions: [
    "Why did the shooting of 1 March 1947 make the island so angry?",
    "Why did the division of Korea lead to an armed rising?",
    "Why were so many civilians killed?",
    "Why could the massacres not be talked about for so long?"
  ],
  similar: [{ id: "march1" }, { id: "gwangju" }, { id: "matanza" }, { id: "sharpeville1960" }],
  more: [["online", "Wikipedia: Jeju uprising", "https://en.wikipedia.org/wiki/Jeju_uprising"]]
}
);
