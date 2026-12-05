/* National stories, batch 6 (5 December 2026): Argentina and South Korea.
   Same format as data/nations.js. Facts are drawn from the stories on this site and from the sources listed. */
window.NATIONS = window.NATIONS || [];
window.NATIONS.push(
/* ================================================================== ARGENTINA */
{
  id: "argentina", country: "Argentina",
  title: "Argentina from below",
  teaser: "Tenants with brooms, shot shearers in Patagonia, the Cordobazo, the mothers in white headscarves, a factory without bosses and the women of Ni Una Menos: a century of Argentines organising against landlords, generals and bankers.",
  hero: "plazademayo",
  intro: `<p>Argentina is often described through its strongmen — Perón above all — and its cycles of boom and bust. But it also has one of the strongest traditions of organising from below in the Americas: anarchist tenants, militant unions, mothers who defied a dictatorship, workers who took over their factories and women who made violence against women a national issue. Many of their victories were won against regimes that killed, tortured and 'disappeared' their opponents.</p>`,
  told: [
    ["A European nation in South America, built on empty land.", "The 'Conquest of the Desert' of the 1870s and 1880s took Patagonia from its Indigenous peoples: troops killed more than 1,000 Mapuche and displaced more than 15,000.[1]"],
    ["The armed forces saved the nation from subversion.", "Under the dictatorship of 1976–83, some 30,000 people were killed or 'disappeared', according to human rights groups; the official commission documented 8,961 cases and said the true number must be higher.[2]"],
    ["Argentines wait for a strong leader to save them.", "In December 2001, ordinary people banging pots and pans forced a president to resign with the cry 'All of them must go!' — and workers took over factories their owners had abandoned.[3]"]
  ],
  chapters: [
    { id: "early", years: "1907 – 1922", title: "Tenants and shearers",
      lede: "A new nation of immigrants built a militant labour movement — and the state answered with force.",
      body: `<p>In 1907 tenants in the crowded tenements of Buenos Aires refused to pay soaring rents, and women and children marched with brooms to 'sweep away the landlords'. In 1920–22 sheep-farm workers in Patagonia struck; the army shot hundreds of them, perhaps 1,500, many after they had surrendered.</p>`,
      paid: "The evicted tenants; the shearers of Patagonia, shot and buried in unmarked graves.",
      stories: ["tenants1907", "patagonia"] },
    { id: "dictators", years: "1969 – 1983", title: "From the Cordobazo to the Mothers",
      lede: "Workers and students shook one dictatorship; a far crueller one followed.",
      body: `<p>In May 1969 car workers and students took over much of Córdoba for two days, and the dictatorship of General Onganía never recovered. In 1971 a small group founded one of Latin America's first gay liberation fronts. The dictatorship of 1976–83 used torture, murder and forced disappearance on a vast scale; babies born to prisoners were taken and given to military families.[2] From 1977 the mothers of the disappeared walked in silent circles in the Plaza de Mayo.</p>`,
      paid: "The disappeared — students, workers, union delegates, priests, gay activists — and their stolen children.[2]",
      stories: ["cordobazo", "flh1971", "plazademayo"] },
    { id: "crisis", years: "2001 – 2002", title: "'All of them must go'",
      lede: "When the economy collapsed and the banks froze people's savings, Argentines took to the streets — and to the factories.",
      body: `<p>In December 2001, after the government restricted cash withdrawals from banks, protests and riots swept the country; 39 people were killed by police and security forces, and President de la Rúa resigned. Five people held the presidency in quick succession.[3] In Neuquén, the workers of the Zanon tile factory occupied it and restarted production without bosses.</p>`,
      paid: "The 39 killed in December 2001; families who lost their savings and jobs.[3]",
      stories: ["zanon2001"] },
    { id: "women", years: "2015 – today", title: "Ni Una Menos",
      lede: "A new generation of women made violence against women a national cause.",
      body: `<p>After the murder of a fourteen-year-old in 2015, 200,000 people gathered outside Congress under the slogan 'Ni una menos'. In 2016 women held their first mass strike. The movement is credited with helping win legal abortion in December 2020.</p>`,
      paid: "The women killed whose names the movement carries.",
      stories: ["niunamenos2015"] }
  ],
  memory: `<ul>
  <li>The former Navy Mechanics School (ESMA) in Buenos Aires, a secret detention centre under the dictatorship, is now a museum of memory.</li>
  <li>24 March, the anniversary of the 1976 coup, is a national Day of Remembrance for Truth and Justice.</li>
  <li>The Grandmothers of the Plaza de Mayo have traced and identified more than a hundred of the children stolen under the dictatorship.</li>
</ul>`,
  debates: `<ul>
  <li><strong>How many disappeared?</strong> The official commission documented 8,961 cases; human rights groups say 30,000. The number has become a political battleground in itself.[2]</li>
  <li><strong>The 'two demons':</strong> was the violence of the 1970s a war between two sides — guerrillas and the military — or state terror against a whole society? Human rights groups and many historians reject the 'two demons' idea.</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Conquest of the Desert'.", "https://en.wikipedia.org/wiki/Conquest_of_the_Desert"],
    ["Wikipedia, 'National Reorganization Process'.", "https://en.wikipedia.org/wiki/National_Reorganization_Process"],
    ["Wikipedia, 'December 2001 riots in Argentina'.", "https://en.wikipedia.org/wiki/December_2001_riots_in_Argentina"]
  ]
},
/* ================================================================== SOUTH KOREA */
{
  id: "southkorea", country: "South Korea",
  title: "South Korea from below",
  teaser: "Donghak peasants, the March First Movement, a tailor who studied the labour law, Gwangju, the June Struggle, disabled people on the subway tracks and millions of candles: how South Koreans won the democracy their rulers never gave them.",
  hero: "gwangju",
  intro: `<p>South Korea's story is often told as an economic miracle — from war-torn poverty to rich democracy in two generations, thanks to wise leaders and hard-working citizens. The stories on this site show that the democracy, at least, was not a gift. It was won by peasants, students, garment workers and ordinary citizens, many of whom were tortured, jailed or killed by the governments that presided over the miracle.</p>`,
  told: [
    ["The economic miracle made democracy possible.", "The miracle was built under dictators. Park Chung Hee seized power in a coup in 1961, and in 1972 imposed the Yushin Constitution and ruled as a dictator, repressing all opposition.[2]"],
    ["The Korean War began in 1950.", "In 1948 the rising on Jeju island and its repression killed between 14,000 and 30,000 people — a tenth of the island's population. In 2003 the government apologised.[1]"],
    ["Democracy was granted by the regime.", "In June 1987 the regime agreed to direct presidential elections only after weeks of mass protest that followed the torture and death of a student in police custody."]
  ],
  chapters: [
    { id: "early", years: "1894 – 1919", title: "Peasants and independence",
      lede: "Korean peasants rose against corrupt officials, and then the whole nation rose against Japanese rule.",
      body: `<p>In 1894 the Donghak peasants rose against corrupt officials, briefly ran their province through peasant councils, and were crushed by Japanese and government troops. In 1910 Japan annexed Korea. On 1 March 1919 Koreans read out a declaration of independence and up to two million took part in peaceful protests; thousands were killed.</p>`,
      paid: "Tens of thousands of Donghak followers; the protesters killed and arrested in 1919.",
      stories: ["donghak", "march1"] },
    { id: "dictators", years: "1948 – 1980", title: "Under the dictators",
      lede: "Division, war and dictatorship — and the beginnings of a labour movement.",
      body: `<p>On Jeju island a rising in 1948 was met with extreme violence; between 14,000 and 30,000 people were killed.[1] Park Chung Hee took power in 1961 and from 1972 ruled under the Yushin Constitution.[2] In 1970 a young tailor, Jeon Tae-il, died in protest against conditions in Seoul's sweatshops, inspiring a labour movement. In May 1980, after a new military coup, paratroopers killed hundreds of people in Gwangju.</p>`,
      paid: "The people of Jeju; the young garment workers of the Peace Market; the dead of Gwangju.[1]",
      stories: ["jeon1970", "gwangju"] },
    { id: "democracy", years: "1987 – today", title: "Winning democracy",
      lede: "Students, workers and the middle classes forced the generals to give way — and later used the streets to remove a president.",
      body: `<p>In June 1987 mass protests forced the regime to accept direct presidential elections. From 2001 disabled people occupied subway tracks and buses to win the right to travel. In 2016–17 millions gathered with candles every week until President Park Geun-hye was impeached and removed.</p>`,
      paid: "Park Jong-chul and Lee Han-yeol, students killed in 1987; disabled people who died in accidents on inaccessible transport.",
      stories: ["june1987", "oido2001", "candlelight2016"] }
  ],
  memory: `<ul>
  <li>The May 18th National Cemetery in Gwangju honours those killed in 1980; 18 May is a national commemoration day.</li>
  <li>The Jeju April 3 Peace Park remembers the victims of 1948; in 2003 President Roh Moo-hyun apologised on behalf of the state.[1]</li>
  <li>Jeon Tae-il's bust stands on the bridge named after him beside the Peace Market.</li>
</ul>`,
  debates: `<ul>
  <li><strong>Park Chung Hee:</strong> the architect of the economic miracle, or a dictator who crushed workers' rights? South Koreans remain deeply divided over his legacy.[2]</li>
  <li><strong>Jeju:</strong> some historians regard the Jeju uprising as the true beginning of the Korean War. Atrocities were committed by both sides, but historians attribute most of the killing to government forces.[1]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Jeju uprising'.", "https://en.wikipedia.org/wiki/Jeju_uprising"],
    ["Wikipedia, 'Park Chung Hee'.", "https://en.wikipedia.org/wiki/Park_Chung_Hee"]
  ]
}
);
