/* National stories, batch 4 (5 December 2026): Iran.
   Same format as data/nations.js. Facts are drawn from the stories on this site and from the sources listed. */
window.NATIONS = window.NATIONS || [];
window.NATIONS.push(
{
  id: "iran", country: "Iran",
  title: "Iran from below",
  teaser: "Babak's mountain rebels, the tobacco boycott, the first parliament in the Middle East, a Kurdish republic, the oil strikes of 1978, the Green Movement and Woman, Life, Freedom: more than a century of Iranians trying to rule themselves — against shahs, foreign powers and clerics alike.",
  hero: "iran1906",
  intro: `<p>Iran is often seen from outside only through its rulers: the shahs, and then the clerics who replaced them. But few countries have such a long record of mass movements from below. Merchants, clerics, workers, students, women and minorities have risen again and again — for a constitution, for control of their own oil, for votes that counted and for the right to dress as they choose. Many of those movements won, at least for a time. Again and again, their victories were taken from them, by foreign powers or by new rulers at home.</p>`,
  told: [
    ["A nation that has always been ruled from the top.", "In 1906 merchants, clerics and craftsmen forced the Shah to grant a constitution and an elected parliament — the first in the Middle East."],
    ["The revolution of 1979 was an Islamic revolution.", "It was made by a vast coalition — oil workers, bazaar merchants, students, leftists, liberals and Islamists — that brought the country to a standstill. Within two years most of that coalition had been destroyed by the new regime.[1]"],
    ["Iranian women accept the veil.", "In March 1979 thousands of women marched for six days against compulsory veiling.[4] In 2022 women burned their headscarves in the streets under the slogan 'Woman, Life, Freedom'."]
  ],
  chapters: [
    { id: "early", years: "816 – 1892", title: "Rebels and boycotters",
      lede: "From a mountain fortress to the bazaars, Iranians long resisted rulers who served themselves or foreigners.",
      body: `<p>In the ninth century Babak Khorramdin led the Khurramites against the Abbasid caliphs for more than twenty years. A thousand years later, when Naser al-Din Shah sold control of the country's whole tobacco trade to a British subject in 1890, merchants and clerics organised a nationwide boycott; a fatwa against smoking in December 1891 was widely obeyed.[6] The Shah had to cancel the concession.</p>`,
      paid: "Babak, executed in 838; Iran, which had to pay the tobacco company £500,000 in compensation.",
      stories: ["babak", "tobacco"] },
    { id: "constitution", years: "1905 – 1953", title: "A constitution, a republic and the oil",
      lede: "Iranians won a parliament — and then watched foreign powers take their gains away.",
      body: `<p>The Constitutional Revolution of 1905–11 won Iran a parliament, the Majlis. In 1911 Russian troops helped the Shah's ministers expel it. In 1946 Kurds in the north-west ran their own republic at Mahabad for eleven months, until its president was hanged. In 1951 the Majlis nationalised Iran's oil; in August 1953 a coup organised by British and American intelligence overthrew Prime Minister Mohammad Mosaddegh and strengthened the rule of the Shah.[2]</p>`,
      paid: "The constitutionalists of Tabriz; the leaders of the Mahabad republic; Mosaddegh and his supporters.[2]",
      stories: ["iran1906", "mahabad"] },
    { id: "revolution", years: "1978 – 1983", title: "The revolution and its aftermath",
      lede: "Millions marched and the oilfields stopped — and the revolution was captured by one of its factions.",
      body: `<p>In 1978 a vast coalition rose against the Shah. Oil workers' strikes cut production by 4.8 million barrels a day, and on 10–11 December between 6 and 9 million people marched across Iran.[1] The Shah left in January 1979. In March 1979 women marched against compulsory veiling; by 1983 a law punished women who refused to veil.[4] By June 1981 most of the liberal and left-wing opposition had been destroyed.[4]</p>`,
      paid: "The left, the liberals and the Kurdish and other minorities who had joined the revolution; women.[4]",
      stories: ["iran1979"] },
    { id: "republic", years: "1988 – today", title: "Under the Islamic Republic",
      lede: "The new state crushed its opponents — and new generations kept rising.",
      body: `<p>In the summer of 1988 Khomeini ordered the execution of thousands of political prisoners; human rights organisations estimate that between 2,800 and 5,000 were killed.[5] In 2009 millions protested what they saw as a stolen election; the government confirmed 36 deaths.[3] In September 2022 the death in custody of Mahsa Amini set off the largest protests in decades, led by women under the slogan "Woman, Life, Freedom".</p>`,
      paid: "The prisoners of 1988; the protesters killed and executed in 2009, 2019 and 2022.",
      stories: ["green2009", "iran2022"] }
  ],
  memory: `<ul>
  <li>The 1953 coup remains a powerful memory in Iran of foreign interference; in 2013 the CIA publicly acknowledged its role.[2]</li>
  <li>The executions of 1988 were carried out in secret, and great care was taken to conceal them — which has made remembering them a political act.[5]</li>
  <li>The anthem of the Mahabad republic, Ey Reqîb, became the Kurdish national anthem.</li>
</ul>`,
  debates: `<ul>
  <li><strong>Whose revolution was 1979?</strong> An Islamic revolution from the start, or a popular revolution captured by the clergy? Historians still argue.[1]</li>
  <li><strong>Foreign hands:</strong> how far were Iran's democratic movements defeated by foreign powers — Russia in 1911, Britain and the United States in 1953 — and how far by forces at home?[2]</li>
  <li><strong>How many died in 1988?</strong> Human rights organisations estimate 2,800 to 5,000; the opposition People's Mujahedin claims 30,000.[5]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Iranian Revolution'.", "https://en.wikipedia.org/wiki/Iranian_Revolution"],
    ["Wikipedia, '1953 Iranian coup d'état'.", "https://en.wikipedia.org/wiki/1953_Iranian_coup_d%27%C3%A9tat"],
    ["Wikipedia, '2009 Iranian presidential election protests'.", "https://en.wikipedia.org/wiki/2009_Iranian_presidential_election_protests"],
    ["Wikipedia, '1979 International Women's Day protests in Tehran'.", "https://en.wikipedia.org/wiki/1979_International_Women%27s_Day_protests_in_Tehran"],
    ["Wikipedia, '1988 executions of Iranian political prisoners'.", "https://en.wikipedia.org/wiki/1988_executions_of_Iranian_political_prisoners"],
    ["Wikipedia, 'Tobacco Protest'.", "https://en.wikipedia.org/wiki/Tobacco_Protest"]
  ]
}
);
