/* New stories, 5 December 2026 (batch 12: before 1800): the Shōchō debt uprising in Japan, the remença peasants of Catalonia,
   Taki Unquy in the Andes and the Tây Sơn rising in Vietnam. Written from the cited sources, with figures checked against them. */
window.EVENTS.push(
/* ------------------------------------------------------------------ SHŌCHŌ */
{
  id: "shocho1428",
  title: "The Shōchō Uprising: Japan's Peasants Cancel Their Debts",
  place: "Ōmi, Kyoto, Nara and the Kinai region, Japan",
  date: "August – November 1428",
  year: 1428, lat: 35.0, lon: 135.86, theme: "labour",
  teaser: "After famine and plague, Japan's peasants were drowning in debt to moneylenders and sake brewers. In 1428 the packhorse drivers of Ōtsu rose first. Soon peasants across central Japan were breaking into storehouses, burning the loan papers — and cancelling their debts themselves.",
  hero: "jpTokusei",
  background: `
<p>The late 1420s were hard years in Japan.[1]</p>
<ul>
  <li><strong>Famine and disease:</strong> extreme weather in 1420 and 1428 brought severe famines, and an epidemic swept the country.[1]</li>
  <li><strong>Debt:</strong> rice prices rose, and many people had to borrow money by pawning their belongings.[1]</li>
  <li><strong>New taxes:</strong> both the shogun and the emperor died, and lords imposed special taxes to pay for the ceremonies to install their successors.[1]</li>
  <li><strong>An old idea:</strong> people believed that when power passed from one ruler to the next, debts should be cancelled — a "virtuous government", or <em>tokusei</em>.[1]</li>
</ul>`,
  people: [
    { n: "The bashaku", r: "Packhorse drivers of Ōtsu and Sakamoto in Ōmi province, who carried goods to Kyoto and rose first." },
    { n: "The peasants of the Kinai", r: "Farmers across the region around Kyoto, who joined in." },
    { n: "Jinson", r: "A monk of Kōfuku-ji in Nara, whose diary is a key record of the rising — written from the lenders' side." },
    { n: "Hatakeyama Mitsuie", r: "The shogun's deputy, who led the effort to suppress it." }
  ],
  happened: `
<p>In the late summer of 1428 the packhorse drivers of Ōtsu and Sakamoto rose, demanding a debt moratorium.[1]</p>
<ul>
  <li><strong>"Independent debt relief":</strong> the revolt spread across the Kinai region. Peasants attacked sake brewers, storehouse moneylenders and Buddhist temples that lent money, and destroyed the records of their debts.[1]</li>
  <li><strong>Into the capital:</strong> the shogunate sent troops, but the rising grew. Rebels entered Kyoto in September and occupied the great temple of Tō-ji.[1]</li>
  <li><strong>Nara:</strong> on 2 November rebels marched on Nara and fought the temples' warrior monks. On the 25th the powerful temple Kōfuku-ji issued its own debt law: old loans were annulled and pawned goods could be redeemed for a third of their value.[1]</li>
  <li><strong>Written in stone:</strong> in the village of Yagyū, someone carved an inscription on a boulder beside a statue of Jizō, declaring that all debts in four villages from before 1428 were wiped out.[1]</li>
</ul>`,
  voices: [{ q: "This is the first time since the founding of Japan that an uprising of commoners ever occurred.", who: "The monk Jinson, writing in his diary", when: "Nara, 1428", src: ["Wikipedia, 'Shōchō uprising'", "https://en.wikipedia.org/wiki/Sh%C5%8Dch%C5%8D_uprising"] }],
  gallery: ["jpTokuseiRub"],
  sources: [
    ["Wikipedia, 'Shōchō uprising', on its causes, course, Jinson's account and the Yagyū inscription.", "https://en.wikipedia.org/wiki/Sh%C5%8Dch%C5%8D_uprising"],
    ["Pierre François Souyri, <em>The World Turned Upside Down: Medieval Japanese Society</em> (2001).", ""]
  ],
  next: `
<ul>
  <li><strong>Cancelled anyway:</strong> the shogunate never issued a debt-cancellation order — but because the proof of the debts had been destroyed, the peasants had in effect cancelled them themselves.[1]</li>
  <li><strong>Spreading:</strong> the risings spread to Yamato, Kawachi and Harima provinces.[1]</li>
  <li><strong>The age of ikki:</strong> it was the first of many peasant "debt-cancellation" risings over the following century.</li>
</ul>`,
  why: `
<p>The monk Jinson called it the first uprising of commoners since Japan was founded — and the end of the country.[1]</p>
<ul>
  <li>The peasants did not wait for rulers to cancel their debts: they did it themselves, by destroying the paper on which debt was written.</li>
  <li>The Yagyū inscription is a rare record of a victory written by the winners from below. It has been in Japanese school textbooks since 1954.[1]</li>
</ul>`,
  debates: `
<h3>Historians' debates</h3>
<ul>
  <li><strong>Riot or movement?</strong> Jinson saw looting and ruin. Historians see an organised claim to an old right — that a new reign should bring debt relief.[1]</li>
  <li><strong>Who carved the stone?</strong> It is believed to have been carved by a local headman to record the debt cancellation, but no one knows for sure.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>The diaries of monks and nobles, all written by people on the side of the lenders.[1]</li>
  <li>The Yagyū inscription, now so weathered that little can be read with the naked eye.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The Yagyū stone was made a National Historic Site in 1983, and given a protective roof in 1998.[1]</li>
</ul>`,
  questions: [
    "Why did the peasants destroy the records of their debts?",
    "Why did people believe a new ruler should bring debt relief?",
    "Why is Jinson's account useful — and why should we be careful with it?",
    "Is cancelling a debt yourself theft, or justice?"
  ],
  similar: [{ id: "shays1786" }, { id: "kagaikki" }, { id: "peasants" }, { id: "iceland2009" }],
  more: [
    ["online", "Wikipedia: Shōchō uprising", "https://en.wikipedia.org/wiki/Sh%C5%8Dch%C5%8D_uprising"]
  ]
},
/* ------------------------------------------------------------------ REMENÇA */
{
  id: "remenca1462",
  title: "The Remença Peasants: Buying Back Freedom",
  place: "The mountains and plains of Old Catalonia",
  date: "1448 – 1486",
  year: 1462, lat: 42.15, lon: 2.48, theme: "labour",
  teaser: "Catalan serfs called remences could leave the land only if they paid their lord a ransom. They formed a peasants' syndicate, fought two wars, and in 1486 forced the king to abolish the 'evil customs' — one of the few medieval peasant risings that won.",
  hero: "esVerntallat",
  background: `
<p>The word remença comes from the Latin for "redemption": the price a serf had to pay to be freed from the land.[1]</p>
<ul>
  <li><strong>Fewer people:</strong> the growth of Catalan cities, and then the Black Death, emptied the countryside.[1]</li>
  <li><strong>The "evil customs":</strong> to keep peasants on the land, lords enforced the <em>mals usos</em>, or "evil customs", more strictly than for centuries, tying peasants to the land and demanding payments.[1]</li>
  <li><strong>The king and the nobles:</strong> the Crown of Aragon was in a long power struggle with the nobility, and had reasons to want the peasants on its side.[1]</li>
</ul>`,
  people: [
    { n: "The remences", r: "Catalan peasants bound to the land, the poorest of whom gave the strongest support to open rebellion." },
    { n: "Francesc de Verntallat", r: "Leader of the peasants in the first war, fought from the mountains." },
    { n: "Pere Joan Sala", r: "Verntallat's former captain, who led the second rising in 1484." },
    { n: "Ferdinand II of Aragon", r: "The king who issued the Sentence of Guadalupe in 1486." }
  ],
  happened: `
<p>In the mid-fifteenth century King Alfonso V allowed the peasants to form a <em>sindicat remença</em> — a peasants' syndicate, an early kind of union.[1]</p>
<ul>
  <li><strong>The syndicate:</strong> its handwritten book of meetings from 1448–49 still survives in Girona.[2]</li>
  <li><strong>Betrayed:</strong> the Bishop of Girona and the nobles opposed the reforms, and Alfonso reversed himself.[1]</li>
  <li><strong>The first war (1462–1472):</strong> when the nobles went to war against King John II, the remences rose too, under Francesc de Verntallat, fighting mainly in the mountains. John won after ten years, but did not abolish serfdom.[1]</li>
  <li><strong>The second war (1484–1486):</strong> on 22 September 1484 Pere Joan Sala led a new rising in the valley of Mieres. It spread across the plain of Vic, Selva, Garrotxa and Gironès. His army was large enough to make a royal commander retreat.[1]</li>
</ul>`,
  gallery: ["esSindicat"],
  sources: [
    ["Wikipedia, 'War of the Remences', on the background, the syndicate, the two wars and the Sentence of Guadalupe.", "https://en.wikipedia.org/wiki/War_of_the_Remences"],
    ["Arxiu Municipal de Girona, <em>Llibre del Sindicat Remença</em> (1448–1449), via Wikimedia Commons.", "https://commons.wikimedia.org/wiki/File:Llom_llibre_Sindicat_Remen%C3%A7a.JPG"],
    ["Paul Freedman, <em>The Origins of Peasant Servitude in Medieval Catalonia</em> (1991).", ""]
  ],
  next: `
<ul>
  <li><strong>The Sentence of Guadalupe:</strong> in 1486 King Ferdinand outlawed the worst abuses and allowed remença households to buy their freedom for 60 sous each.[1]</li>
  <li><strong>Reformed, not overturned:</strong> the countryside remained feudal, but serfdom of this kind was over.[1]</li>
  <li><strong>Sala's fate:</strong> Pere Joan Sala was captured and executed in 1485, before the settlement he had fought for.</li>
</ul>`,
  why: `
<p>Most medieval peasant risings ended in defeat. The remences won the abolition of the "evil customs".[1]</p>
<ul>
  <li>Their syndicate was one of the earliest organisations of its kind in Europe.</li>
  <li>They used the quarrels between king and nobles to their advantage.</li>
</ul>`,
  debates: `
<h3>Historians' debates</h3>
<ul>
  <li><strong>Who won?</strong> The peasants were freed — but had to pay for it, and the lords kept much of their power. Was Guadalupe a victory or a deal?[1][3]</li>
  <li><strong>Rich and poor peasants:</strong> the poorest backed open revolt; better-off peasants preferred to petition the king.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>The syndicate's own book of proceedings, and the text of the Sentence of Guadalupe.[2]</li>
</ul>`,
  memory: `
<ul>
  <li>A monument to the peasant family and Francesc de Verntallat stands in the Vall d'en Bas.</li>
</ul>`,
  questions: [
    "Why did the Black Death make lords tighten their grip?",
    "Why would a king support peasants against nobles?",
    "Is it fair that the remences had to pay for their freedom?",
    "Why did the remences succeed when so many other peasant risings failed?"
  ],
  similar: [{ id: "peasants" }, { id: "jacquerie" }, { id: "dozsa" }, { id: "germanpeasants" }],
  more: [
    ["online", "Wikipedia: War of the Remences", "https://en.wikipedia.org/wiki/War_of_the_Remences"]
  ]
},
/* ------------------------------------------------------------------ TAKI UNQUY */
{
  id: "takiunquy1564",
  title: "Taki Unquy: The Dancing Sickness",
  place: "Huamanga (Ayacucho) and the central Andes, Peru",
  date: "c. 1564 – 1572",
  year: 1564, lat: -13.16, lon: -74.22, theme: "thought",
  teaser: "Thirty years after the Spanish conquest, the old gods of the Andes were said to be returning — not in stones or springs, but in people's bodies, making them shake and dance. The 'dancing sickness' told Andeans to reject the Christian god and everything Spanish. The colonial authorities set out to stamp it out.",
  hero: "peGuamanPoma",
  background: `
<p>The Spanish conquered the Inca empire in the 1530s, and imposed Christianity by force.[1]</p>
<ul>
  <li><strong>The huacas:</strong> for Andeans, huacas were sacred beings and the places where they were worshipped — mountains, springs, stones.[1]</li>
  <li><strong>Angry gods:</strong> many believed the huacas were angry at the spread of Christianity.[1]</li>
</ul>`,
  people: [
    { n: "Juan Chocne", r: "The visible leader of the movement." },
    { n: "The dancers", r: "Men and women who said the huacas had entered their bodies, and who were worshipped as huacas themselves." },
    { n: "Cristóbal de Albornoz", r: "The Spanish Crown's inspector who led the repression." },
    { n: "Felipe Guaman Poma de Ayala", r: "An Andean who worked with Albornoz, and later wrote and drew a great chronicle of colonial Peru." }
  ],
  happened: `
<p>In the 1560s a movement arose in Huamanga, in what is now Ayacucho, and spread to Huancavelica, Lima, Cusco, Arequipa, Chuquisaca and La Paz.[1]</p>
<ul>
  <li><strong>The name:</strong> Taki Unquy means "dancing sickness" or "sickness of the chant". At first it was called "the revolt of the huacas".[1]</li>
  <li><strong>Possession:</strong> people said the huacas had entered their bodies. They trembled, painted their faces red, and were worshipped in enclosures as huacas themselves.[1]</li>
  <li><strong>The message:</strong> reject the Christian god and return to the huacas. The huacas would rise with all their might, defeat the Spanish god and the invaders, and restore balance to a world wrecked by the conquest.[1]</li>
  <li><strong>Repression:</strong> Albornoz took Chocne and other leaders to Cusco and made them renounce their beliefs in public. Women who took part were locked in convents, and local chiefs were fined.[1]</li>
</ul>`,
  gallery: [],
  sources: [
    ["Wikipedia, 'Taki Unquy', on its beliefs, spread, repression and significance.", "https://en.wikipedia.org/wiki/Taki_Unquy"],
    ["Steve J. Stern, <em>Peru's Indian Peoples and the Challenge of Spanish Conquest: Huamanga to 1640</em> (1982).", ""],
    ["Luis Millones, <em>Las informaciones de Cristóbal de Albornoz</em> (1964, 1990).", ""]
  ],
  next: `
<ul>
  <li><strong>Driven underground:</strong> the movement faded within a few years; the practice is thought to have ended around 1572.[1]</li>
  <li><strong>A lasting hope:</strong> the hope of a "reconquest" by the old powers survived in Andean folklore and stories.[1]</li>
  <li><strong>Rediscovered:</strong> it was largely forgotten until the Peruvian historian Luis Millones published the documents in 1964.[1]</li>
</ul>`,
  why: `
<p>Taki Unquy showed that resistance to conquest was not only military but religious and cultural.[1]</p>
<ul>
  <li>Its study changed how historians see later Andean rebellions, such as those of Manco Inca and Túpac Amaru II, revealing their cultural and religious side.[1]</li>
</ul>`,
  debates: `
<h3>Historians' debates</h3>
<ul>
  <li><strong>How big was it?</strong> Almost everything we know comes from Albornoz, who had reasons to make the threat look large — and his own success look larger.[3]</li>
  <li><strong>Religion or politics?</strong> It began as a rejection of Christianity and became a political revolt; historians debate how far it was ever separate from plans for armed rebellion.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>The reports of Cristóbal de Albornoz and the testimony gathered from witnesses.[3]</li>
  <li>Drawings by Felipe Guaman Poma de Ayala.</li>
</ul>`,
  memory: `
<ul>
  <li>The Argentine musician Víctor Heredia released an album called <em>Taki Ongoy</em> in 1986, and the movement has inspired plays in Peru.[1]</li>
</ul>`,
  questions: [
    "Why might a religious movement be a form of resistance?",
    "Why did the movement say the gods were in people's bodies, not in mountains and springs?",
    "Why were women sent to convents rather than to prison?",
    "How reliable is evidence written by the people who crushed a movement?"
  ],
  similar: [{ id: "pueblo" }, { id: "tupacamaru" }, { id: "kimpavita" }, { id: "yellowturban" }],
  more: [
    ["online", "Wikipedia: Taki Unquy", "https://en.wikipedia.org/wiki/Taki_Unquy"]
  ]
},
/* ------------------------------------------------------------------ TÂY SƠN */
{
  id: "tayson1771",
  title: "The Tây Sơn Rising: Three Brothers Against the Lords",
  place: "Tây Sơn, Bình Định, and across Vietnam",
  date: "1771 – 1789",
  year: 1771, lat: 13.95, lon: 108.9, theme: "earth",
  teaser: "Vietnam was split between two warring lords, and its peasants were crushed by taxes, corrupt officials and landlords. In 1771 three brothers from the village of Tây Sơn rose, promising to punish corrupt officials and share out the land. Within twenty years they had swept away both lords and united the country.",
  hero: "vnDrum",
  background: `
<p>In the eighteenth century Vietnam was ruled in name by the Lê emperors, but real power was split between two warring families: the Trịnh lords in the north and the Nguyễn lords in the south.[1]</p>
<ul>
  <li><strong>The land:</strong> ownership of land fell into the hands of a few powerful landlords.[1]</li>
  <li><strong>Corruption:</strong> officials grew corrupt and oppressive; at one point exam degrees were sold to anyone rich enough to buy them.[1]</li>
  <li><strong>War and taxes:</strong> the southern lords fought costly wars against Cambodia and Siam, paid for with heavy taxes.[1]</li>
</ul>`,
  people: [
    { n: "Nguyễn Nhạc, Nguyễn Huệ and Nguyễn Lữ", r: "Three brothers from the village of Tây Sơn — no relation to the Nguyễn lords — who led the rising." },
    { n: "The poor farmers", r: "Who made up much of the Tây Sơn army." },
    { n: "The highland peoples", r: "Some of whom joined the rising." },
    { n: "The merchants of Qui Nhơn", r: "Who funded the rebels after suffering under the lords' trade laws." }
  ],
  happened: `
<p>In 1771 the three brothers rose against the Nguyễn lord.[1]</p>
<ul>
  <li><strong>Champions of the people:</strong> they promised to remove corrupt officials and redistribute land. Nguyễn Huệ said his aim was to end the people's oppression and reunite the country.[1]</li>
  <li><strong>Support:</strong> they drew support from poor farmers and some highland peoples. In 1773 they took the port of Qui Nhơn, whose merchants lent them money.[1]</li>
  <li><strong>The south falls:</strong> as the northern Trịnh lords attacked from the other side, the Tây Sơn took the southern strongholds. In 1776, when they captured Gia Định (later Saigon), they massacred the town's Chinese population.[1]</li>
  <li><strong>Unification:</strong> the Tây Sơn ended the century-long war between the two families, overthrew the Lê dynasty, and united the country for the first time in 200 years.[1]</li>
</ul>`,
  gallery: ["vnCoins"],
  sources: [
    ["Wikipedia, 'Tây Sơn dynasty', on the background, the rising, its leaders and its fall.", "https://en.wikipedia.org/wiki/T%C3%A2y_S%C6%A1n_dynasty"],
    ["George Dutton, <em>The Tây Sơn Uprising: Society and Rebellion in Eighteenth-Century Vietnam</em> (2006).", ""]
  ],
  next: `
<ul>
  <li><strong>Emperor Quang Trung:</strong> Nguyễn Huệ ruled as Emperor Quang Trung, and under him Vietnam had several years of relative peace.[1]</li>
  <li><strong>The fall:</strong> he died young, at 40. His nine-year-old successor could not hold the court together, and the last surviving Nguyễn lord, Nguyễn Ánh, retook the country and founded the Nguyễn dynasty in 1802.[1]</li>
</ul>`,
  why: `
<p>A peasant rising from a single village ended up reshaping a whole country.</p>
<ul>
  <li>It is a sharp example of how a movement from below can turn into a new ruling dynasty — and how its promises can fade.</li>
</ul>`,
  debates: `
<h3>Historians' debates</h3>
<ul>
  <li><strong>Peasant revolution?</strong> Vietnamese historians in the twentieth century hailed the Tây Sơn as a peasant revolution. George Dutton found that ordinary villagers often suffered under Tây Sơn rule as they had before.[2]</li>
  <li><strong>The massacre:</strong> the killing of the Chinese at Gia Định shows the darker side of the rising.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Court chronicles written later by the Nguyễn dynasty, which defeated the Tây Sơn and had reason to blacken them.[2]</li>
  <li>Letters by European missionaries who lived through the wars.[2]</li>
</ul>`,
  memory: `
<ul>
  <li>The Quang Trung Museum stands on the brothers' home ground in Bình Định, and Quang Trung is honoured as a national hero in Vietnam.</li>
</ul>`,
  questions: [
    "Why did peasants, highlanders and merchants all join the same rising?",
    "Why do you think the rising turned into a new dynasty?",
    "How should we remember a movement that freed some people and massacred others?",
    "Why might the Nguyễn dynasty's chronicles be unreliable about the Tây Sơn?"
  ],
  similar: [{ id: "redturbans" }, { id: "huangchao" }, { id: "trung" }, { id: "pugachev" }],
  more: [
    ["online", "Wikipedia: Tây Sơn dynasty", "https://en.wikipedia.org/wiki/T%C3%A2y_S%C6%A1n_dynasty"],
    ["read", "George Dutton — <em>The Tây Sơn Uprising</em> (2006)", ""]
  ]
}
);
