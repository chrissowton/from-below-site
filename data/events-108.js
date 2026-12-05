/* New stories, 5 December 2026 (batch 19): four more stories from before 1800 — Doman and the first Khoikhoi–Dutch war
   at the Cape (1659–60), the Toubenan movement of Nasir al-Din in the Senegal valley (1673–77), the Patrona Halil revolt
   in Istanbul (1730) and the Sannyasi and Fakir rebellion in Bengal (1763–1800). Written from the cited sources. */
window.EVENTS.push(
/* ------------------------------------------------------------------ DOMAN */
{
  id: "doman1659",
  title: "Doman and the First Khoikhoi–Dutch War",
  place: "Cape of Good Hope, South Africa",
  date: "May 1659 – 1660",
  year: 1659, lat: -33.93, lon: 18.42, theme: "earth",
  teaser: "Seven years after the Dutch East India Company planted a fort at the Cape, its own interpreter led the Khoikhoi against it. Doman had been to Java and seen what the Company did there. He attacked on rainy days, when Dutch muskets would not fire.",
  hero: "zaKhoikhoi",
  background: `
<p>In 1652 the Dutch East India Company (VOC) built a fort at the Cape of Good Hope to supply its ships. The Khoikhoi, herders who moved their cattle across the land with the seasons, had traded with Europeans for more than a century.[1]</p>
<ul>
  <li><strong>Land taken:</strong> in 1657 the Company granted nine settlers farms along the Liesbeek River, on land the Khoikhoi used for grazing. When the Khoikhoi objected, the commander Jan van Riebeeck ignored them, and built a line of forts and hedges to protect the farms.[1]</li>
  <li><strong>Hostages:</strong> settlers committed acts of violence against the Khoikhoi, and in 1658 the Company took Khoikhoi leaders hostage. Doman was the only voice to speak out.[1][2]</li>
</ul>`,
  people: [
    { n: "Doman (Nommoa)", r: "A Khoikhoi interpreter for the Company who led the resistance." },
    { n: "Krotoa", r: "A Khoikhoi woman who also interpreted for the Dutch, and Doman's rival." },
    { n: "Jan van Riebeeck", r: "Commander of the Dutch settlement at the Cape." }
  ],
  happened: `
<p>Doman had worked for the Company as one of its first interpreters. In 1657–58 the Dutch took him to Java, where he saw how the Company had forced the local people to submit — and how the people of Bantam had resisted.[2]</p>
<ul>
  <li><strong>Turning:</strong> to get home faster, he told the Dutch he wanted to become a Christian. Back at the Cape he turned against them; after he tried to intervene in a cattle deal in May 1659, he was publicly beaten.[2]</li>
  <li><strong>War:</strong> in May 1659 Doman led a coalition of Khoikhoi leaders in a series of successful cattle raids on the settlers' farms. He timed the attacks for the rainy season, when the Company's matchlock muskets could not fire.[1][2]</li>
  <li><strong>Panic:</strong> a settler was killed in a raid during the very council meeting that decided on war. Settlers fortified their houses or fled to the fort.[1]</li>
  <li><strong>The fort:</strong> Doman's fighters overran most of the outlying farms, but they could not storm the fort. On 19 July 1659 he was shot and paralysed in one arm.[2]</li>
</ul>
<p>Peace was negotiated in April and May 1660.[2]</p>`,
  voices: [{ q: "…too knowing.", who: "Dutch officials at the Cape, describing Doman after his return from Java", when: "1659", src: ["Wikipedia, 'Doman (Khoikhoi)'", "https://en.wikipedia.org/wiki/Doman_(Khoikhoi)"] }],
  gallery: ["zaHedge"],
  sources: [
    ["Wikipedia, 'Khoikhoi–Dutch Wars', on the causes and course of the first war.", "https://en.wikipedia.org/wiki/Khoikhoi%E2%80%93Dutch_Wars"],
    ["Wikipedia, 'Doman (Khoikhoi)', on Doman's life, his time in Java and his part in the war.", "https://en.wikipedia.org/wiki/Doman_(Khoikhoi)"],
    ["South African History Online, 'The Khoikhoi–Dutch wars'.", "https://www.sahistory.org.za/article/khoikhoi-dutch-wars"]
  ],
  next: `
<ul>
  <li><strong>Back to work:</strong> after the peace, Doman returned to work for the Dutch as an interpreter. He died in 1663; the governor wrote that "none of us will have cause to grieve".[2]</li>
  <li><strong>More war:</strong> a second Khoikhoi–Dutch war followed in 1673–77, and ended with the defeat of the Khoikhoi.[1]</li>
</ul>`,
  why: `
<p>The war of 1659 was one of the first wars of resistance to European colonisation in southern Africa — led by a man who had learned the coloniser's methods from inside its service.[1][2]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Traitor or patriot?</strong> To the Dutch, Doman was "mischievous and malicious"; Doman in turn accused his fellow interpreter Krotoa of currying favour with the Dutch and betraying her people. Both stood between two worlds.[2]</li>
  <li><strong>Who started it?</strong> The Company's records blame Khoikhoi cattle raids; the Khoikhoi had lost grazing land and seen their leaders taken hostage.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Almost everything we know comes from the journal kept at the Dutch fort — the Company's own account.[2]</li>
</ul>`,
  memory: `
<ul>
  <li>In 2019 a reserve unit of the South African National Defence Force was renamed the Doman Field Workshop in his honour.[2]</li>
  <li>Part of Van Riebeeck's hedge of wild almond, planted to keep the Khoikhoi out, still grows in Kirstenbosch Botanical Garden.</li>
</ul>`,
  questions: [
    "Why might a trip to Java have changed how Doman saw the Dutch?",
    "Why did Doman attack on rainy days?",
    "Why couldn't the Khoikhoi take the fort, even though they overran the farms?",
    "What does it mean to stand 'between two worlds', as Doman and Krotoa did?"
  ],
  similar: [{ id: "pueblo" }, { id: "curalaba" }, { id: "mixton1540" }, { id: "boudica" }],
  more: [
    ["online", "Wikipedia: Doman (Khoikhoi)", "https://en.wikipedia.org/wiki/Doman_(Khoikhoi)"]
  ]
},
/* ------------------------------------------------------------------ CHAR BOUBA */
{
  id: "charbouba1673",
  title: "The Toubenan: A Revolt against the Slave-Trading Kings",
  place: "Senegal River valley (Senegal and Mauritania)",
  date: "1673 – 1677",
  year: 1673, lat: 16.65, lon: -14.96, theme: "freedom", countryOverride: "Senegal",
  teaser: "In the Senegal valley, kings were selling their own people to French slave ships. In 1673 a Muslim preacher, Nasir al-Din, toured the villages calling for repentance and an end to slave raids. The peasants rose, the kings fled, and village assemblies took their place — until the kings and the French struck back.",
  hero: "snSaintLouis",
  background: `
<p>In the seventeenth century the Atlantic slave trade tore through the kingdoms of the Senegal River valley.[1]</p>
<ul>
  <li><strong>Kings who sold their people:</strong> rulers of Futa Toro, Waalo, Jolof and Cayor paid for their armies and their imported luxuries by selling captives. When there was no foreign enemy, they accused whole villages of disloyalty on flimsy pretexts and sold the inhabitants. Enslavement became a standard punishment even for minor crimes.[1]</li>
  <li><strong>The French:</strong> from 1659 the French trading post at Saint-Louis, at the mouth of the river, bought slaves and grain. European slavers sometimes encouraged or even bribed rulers to start new wars.[1]</li>
  <li><strong>A counterweight:</strong> many Wolof and Fula turned to Islam as a counterweight to their rulers.[1]</li>
</ul>`,
  people: [
    { n: "Nasir al-Din (Awbek b. Ashfaga)", r: "A Berber scholar and preacher from what is now Mauritania who led the movement." },
    { n: "The Torodbe and the peasants of Futa Toro", r: "Muslim scholars long oppressed by the ruling class, and the villagers who rose with them." },
    { n: "Yacine Bubu", r: "A royal woman of Cayor who first joined the movement and later helped destroy it." }
  ],
  happened: `
<p>Nasir al-Din sent seven messengers to the king of Futa Toro, demanding that he stop pillaging and enslaving his own subjects. Each time the king refused.[1]</p>
<ul>
  <li><strong>Repentance:</strong> in early 1673 Nasir al-Din and a small group entered Futa Toro. Rather than fight the king's army, they toured the countryside preaching <em>toubenan</em> — repentance — an end to slave raids and oppression.[1]</li>
  <li><strong>Revolution:</strong> the message spread quickly among the peasants. Old power structures were torn down and village assemblies appeared in their place. With the whole population against him, the king fled. Within a month the movement controlled Futa Toro.[1]</li>
  <li><strong>Across the valley:</strong> the Toubenan spread to Jolof, Cayor and Waalo, where kings were overthrown and killed.[1]</li>
  <li><strong>No slaves for the French:</strong> the movement now held the whole valley. Its refusal to sell Muslims to Christians as slaves struck at the heart of French trade, and bottled the French up on their island.[1]</li>
</ul>
<p>But Nasir al-Din was killed in battle in 1674, fighting desert warrior clans who refused to pay him tax. His successors quarrelled, and the old aristocracies struck back. The French armed a flotilla and sailed up the river raiding Muslim areas for slaves. The kings used scorched-earth tactics against their own rebellious subjects. By 1677 the last of the movement's leaders was dead.[1]</p>`,
  gallery: ["snSenegalMap"],
  sources: [
    ["Wikipedia, 'Char Bouba war', on the background, the Toubenan movement, its defeat and its consequences.", "https://en.wikipedia.org/wiki/Char_Bouba_war"],
    ["Boubacar Barry, Senegambia and the Atlantic Slave Trade (Cambridge University Press, 1998)."]
  ],
  next: `
<ul>
  <li><strong>Famine:</strong> from 1676 a terrible famine gripped the land. People ate leather and grass, and whole families sold themselves into slavery rather than starve. The slave trade boomed.[1]</li>
  <li><strong>The kings return:</strong> with the old aristocracies back in power, wars and slave raids became endemic.[1]</li>
  <li><strong>A long echo:</strong> survivors of the movement founded new states in Bundu and the Futa Jallon. The Toubenan inspired a long series of religious revolutions across West Africa, culminating in the nineteenth century in the Sokoto jihad and the Toucouleur Empire.[1]</li>
</ul>`,
  why: `
<p>For a few years, the peasants of the Senegal valley overthrew the kings who were selling them and shut down the slave trade on their river.[1]</p>
<ul>
  <li>It shows that the Atlantic slave trade was resisted in Africa itself — and how the alliance of local rulers and European traders crushed that resistance.[1][2]</li>
</ul>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Why did it happen?</strong> The historian Boubacar Barry argued that the French trade at Saint-Louis, competing with the desert peoples for slaves and grain, caused a crisis that drove the movement. Others say the trans-Saharan trade stayed strong, and see the movement as an attempt to unite the valley's farmers in an Islamic state led by Berber clerics.[1][2]</li>
  <li><strong>Liberation or theocracy?</strong> The movement freed people from slave-raiding kings, but sought to replace them with a state ruled by religious law — and refused to sell only Muslims, not slaves as such.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Sources include the records of the French at Saint-Louis and Arabic chronicles and hagiographies of Nasir al-Din written in the desert.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>In Mauritania the war is known as Char Bouba, after a man who called for help against Nasir al-Din's tax; in Senegal it is the Marabout War.[1]</li>
</ul>`,
  questions: [
    "Why might preaching 'repentance' have been more powerful than an army?",
    "Why did the movement's refusal to sell Muslims as slaves threaten the French?",
    "How did local kings and European traders depend on each other?",
    "Was this a movement for freedom, for religion, or both?"
  ],
  similar: [{ id: "kimpavita" }, { id: "haiti" }, { id: "tacky" }, { id: "dagohoy1744" }],
  more: [
    ["online", "Wikipedia: Char Bouba war", "https://en.wikipedia.org/wiki/Char_Bouba_war"]
  ]
},
/* ------------------------------------------------------------------ PATRONA HALIL */
{
  id: "patrona1730",
  title: "The Patrona Halil Revolt: Istanbul, 1730",
  place: "Istanbul, Ottoman Empire",
  date: "28 September – 25 November 1730",
  year: 1730, lat: 41.01, lon: 28.97, theme: "civil", countryOverride: "Turkey",
  teaser: "While the court of the 'Tulip Sultan' held lavish garden parties, Istanbul's shopkeepers and soldiers paid for losing wars with Persia. A former sailor who worked in a bathhouse drew his sword in the Grand Bazaar — and within days the sultan had abdicated.",
  hero: "trPatrona",
  background: `
<p>The years from 1718 to 1730 are remembered as the Ottoman "Tulip Period", after the craze for tulips among the court elite. It was a time of building, art and display.[1]</p>
<ul>
  <li><strong>Extravagance:</strong> the court's lavish festivities caused great unrest among the people of the city.[3]</li>
  <li><strong>War with Persia:</strong> repeated campaigns against Iran laid a heavy financial burden on the public.[4]</li>
  <li><strong>The guilds:</strong> according to the historian Robert Olson, Istanbul's guilds of artisans and shopkeepers were hit hard by inflation.[5]</li>
</ul>`,
  people: [
    { n: "Patrona Halil", r: "An Albanian former sailor and Janissary who worked as a bathhouse attendant and petty trader." },
    { n: "Ahmed III", r: "The 'Tulip Sultan'." },
    { n: "Nevşehirli Damat İbrahim Pasha", r: "Grand vizier and the sultan's son-in-law." }
  ],
  happened: `
<p>On 28 September 1730 Patrona Halil and a small group of fellow Janissaries roused the people of the city against the government.[6][2]</p>
<ul>
  <li><strong>The demand:</strong> the crowd, swelled by soldiers, marched on the Topkapı Palace and demanded the death of the grand vizier and the abdication of the sultan.[6]</li>
  <li><strong>The fall:</strong> Ahmed III gave way. The grand vizier and two of his sons-in-law were executed on 2 October, and the sultan abdicated in favour of his nephew, Mahmud I.[4][6]</li>
  <li><strong>The rebels in charge:</strong> for weeks the capital was in the hands of the insurgents. Patrona Halil rode beside the new sultan at his enthronement — bare-legged, in his old common soldier's uniform — and dictated the appointment of officials. He even made a Greek butcher who had lent him money the ruler of Moldavia.[2]</li>
</ul>
<p>On 25 November 1730 Patrona Halil was killed in the palace, in the sultan's presence, and other leaders of the revolt were executed. Thousands of his supporters were put to death.[4][2]</p>`,
  gallery: ["trPatronaDeath"],
  sources: [
    ["Wikipedia, 'Tulip period'.", "https://en.wikipedia.org/wiki/Tulip_period"],
    ["Wikipedia, 'Patrona Halil'.", "https://en.wikipedia.org/wiki/Patrona_Halil"],
    ["Rijksmuseum, Jean-Baptiste Vanmour, 'The Murder of Patrona Halil and his Followers' (SK-A-2012).", "https://www.rijksmuseum.nl/en/collection/SK-A-2012"],
    ["İstanbul Tarihi, 'The 1730 Rebellion'.", "https://istanbultarihi.ist/413-the-1730-rebellion"],
    ["Robert W. Olson, 'The Esnaf and the Patrona Halil Rebellion of 1730: A Realignment in Ottoman Politics?', Journal of the Economic and Social History of the Orient 17 (1974)."],
    ["Wikipedia, 'Mahmud I'.", "https://en.wikipedia.org/wiki/Mahmud_I"],
    ["Encyclopædia Britannica, 'Patrona Halil'.", "https://www.britannica.com/biography/Patrona-Halil"]
  ],
  next: `
<ul>
  <li><strong>The end of the Tulip Period:</strong> the revolt ended the era, and is remembered as its full stop.[1]</li>
  <li><strong>Control:</strong> fears of crime and disorder after the revolt led to stronger state policing of life in the capital.[2]</li>
</ul>`,
  why: `
<p>Britannica calls it the only Turkish rising of its kind not to originate in the army: a bath attendant and the crowd of a great city unmade a sultan.[7]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Who rose?</strong> Britannica describes a mob uprising; Wikipedia counts 12,000 Janissaries among the rebels; Robert Olson argued that the city's guilds were central to it.[7][2][5]</li>
  <li><strong>Against what?</strong> Was it a revolt against the cost of a losing war, or against the court's extravagance? Different groups had different reasons.[1][3][4]</li>
</ul>`,
  evidence: `
<ul>
  <li>The Flemish painter Jean-Baptiste Vanmour painted both Patrona Halil and his killing; the paintings are now in the Rijksmuseum in Amsterdam.[3]</li>
</ul>`,
  memory: `
<ul>
  <li>In 1730 the revolt was called simply "the event" or "the mischief"; in Turkey today it is the Patrona Halil Revolt.[4]</li>
</ul>`,
  questions: [
    "Why might lavish court festivals anger people who were paying for a war?",
    "How could a bath attendant briefly control the capital of an empire?",
    "Why did the new sultan turn on the man who had put him on the throne?",
    "Was this a revolution, a riot, or a change of rulers?"
  ],
  similar: [{ id: "masaniello1647" }, { id: "ciompi" }, { id: "zealots1342" }, { id: "versailles" }],
  more: [
    ["online", "Wikipedia: Patrona Halil", "https://en.wikipedia.org/wiki/Patrona_Halil"]
  ]
},
/* ------------------------------------------------------------------ SANNYASI */
{
  id: "sannyasi1763",
  title: "The Sannyasi and Fakir Rebellion",
  place: "Bengal and Bihar, India and Bangladesh",
  date: "1763 – 1800",
  year: 1763, lat: 25.75, lon: 89.25, theme: "freedom",
  teaser: "Hindu ascetics and Muslim fakirs had crossed Bengal on pilgrimage for centuries, living on alms. When the East India Company took over the province's taxes — and a famine killed millions — they fought the Company for nearly forty years. A novel about them gave India its national song.",
  hero: "inVandeMataram",
  background: `
<p>After the Battle of Buxar in 1764, the British East India Company won the right to collect the land revenue of Bengal and Bihar, the <em>diwani</em>.[1]</p>
<ul>
  <li><strong>Pilgrims:</strong> large bands of Hindu sannyasis and Muslim fakirs travelled to shrines across Bengal each year. By custom, village headmen and landlords gave them gifts along the way.[1]</li>
  <li><strong>Taxes:</strong> under the Company, tax demands rose so high that landlords could no longer pay both the Company and the pilgrims. The Company treated the wandering ascetics as bandits.[1]</li>
  <li><strong>Famine:</strong> the Bengal famine of 1769–70 killed vast numbers of people — estimates vary widely — and much of the farmland lay fallow.[1][2]</li>
</ul>`,
  people: [
    { n: "Majnu Shah", r: "A fakir leader." },
    { n: "Bhawani Pathak and Debi Chaudhurani", r: "Leaders in north Bengal, the latter immortalised in a novel." }
  ],
  happened: `
<p>From the 1760s, armed bands of ascetics clashed with the Company's forces across Bengal and Bihar.[1]</p>
<ul>
  <li><strong>Executions:</strong> in 1771 the Company executed 150 ascetics, which helped spread the revolt.[1]</li>
  <li><strong>Allies:</strong> some discontented landlords in Bihar gave the rebels men and money.[1]</li>
  <li><strong>Jungle and hills:</strong> the Company could not stamp out the clashes, because its control of the remote hill and forest districts was weak. They went on, though less often, into the 1800s.[1]</li>
</ul>`,
  gallery: [],
  sources: [
    ["Wikipedia, 'Sannyasi rebellion', on the causes, the clashes, the debate over its nature and its legacy.", "https://en.wikipedia.org/wiki/Sannyasi_rebellion"],
    ["Wikipedia, 'Great Bengal famine of 1770'.", "https://en.wikipedia.org/wiki/Great_Bengal_famine_of_1770"],
    ["Wikipedia, 'Anandamath'.", "https://en.wikipedia.org/wiki/Anandamath"]
  ],
  next: `
<ul>
  <li><strong>More revolts:</strong> the Sannyasi rebellion was the first of a series of risings in the province, including the Chuar revolt of 1799 and the Santhal rebellion of 1855–56.[1]</li>
  <li><strong>A novel:</strong> in 1882 Bankim Chandra Chatterjee published <em>Anandamath</em>, set during the rebellion, which included the song "Vande Mataram". The song was later declared India's national song.[1][3]</li>
</ul>`,
  why: `
<p>The rebellion is often called the first major armed challenge to East India Company rule in India — though historians disagree about what it really was.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Freedom fighters or bandits?</strong> Some see an early war for independence from foreign rule. Other historians see acts of violent banditry after the famine, and argue that the movement never gained popular support.[1]</li>
  <li><strong>Hindu or shared?</strong> Hindu sannyasis and Muslim fakirs both took part; <em>Anandamath</em> retold the story as a Hindu one, and its portrayal of Muslims has long been criticised.[1][3]</li>
</ul>`,
  evidence: `
<ul>
  <li>Most of the record comes from the East India Company, which called the ascetics plunderers.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The rebellion lives on mainly through Bankim Chandra Chatterjee's novels <em>Anandamath</em> (1882) and <em>Devi Chaudhurani</em> (1884).[1]</li>
</ul>`,
  questions: [
    "Why did the Company's taxes make it impossible for landlords to support the pilgrims?",
    "Why is it so hard to tell rebels from bandits in the records?",
    "How did a novel written a century later shape the way the rebellion is remembered?",
    "Why might Hindu and Muslim ascetics have fought on the same side?"
  ],
  similar: [{ id: "satnami" }, { id: "banda" }, { id: "tupacamaru" }, { id: "pugachev" }],
  more: [
    ["online", "Wikipedia: Sannyasi rebellion", "https://en.wikipedia.org/wiki/Sannyasi_rebellion"]
  ]
}
);
