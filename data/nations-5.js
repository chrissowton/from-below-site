/* National stories, batch 5 (5 December 2026): Spain and Vietnam.
   Same format as data/nations.js. Facts are drawn from the stories on this site and from the sources listed. */
window.NATIONS = window.NATIONS || [];
window.NATIONS.push(
/* ================================================================== SPAIN */
{
  id: "spain", country: "Spain",
  title: "Spain from below",
  teaser: "Serfs who bought their freedom, the comuneros of Castile, rent strikers and miners, the revolution of 1936, Basque schools in kitchens under Franco — and, after the crash of 2008, the families who stopped the bailiffs and the young who filled the squares.",
  hero: "spain1936",
  intro: `<p>Spain's twentieth century is often told as a tragedy of two Spains — left and right — that tore each other apart in a civil war, followed by a long dictatorship and a model transition to democracy. The stories on this site show a longer tradition: of peasants, artisans, workers and minority-language communities organising for themselves, often against kings, landlords and the state. They also show that the violence of 1934–39 was not one-sided, and that the transition left many of Franco's victims in unmarked graves.</p>`,
  told: [
    ["The transition to democracy was a model of peaceful reconciliation.", "An amnesty and a 'pact of forgetting' meant no one was tried for the crimes of the dictatorship. Only in 2007 did a law commit the state to help find and exhume victims still buried in mass graves.[2]"],
    ["The Civil War was a war of two equally guilty sides.", "Both sides killed civilians. But historians estimate executions behind the Nationalist lines alone at between 50,000 and 200,000, most of them without trial — and about 50,000 more after the war had ended.[1]"],
    ["Spaniards are passive until a crisis.", "Spain has one of Europe's richest traditions of self-organisation, from the remença peasants' syndicate of the 1440s to the neighbourhood assemblies of 2011."]
  ],
  chapters: [
    { id: "early", years: "1448 – 1521", title: "Serfs and cities",
      lede: "Long before the modern state, Spaniards organised against lords and kings.",
      body: `<p>In Catalonia the remença peasants formed a syndicate in the 1440s and fought two wars until, in 1486, the king abolished the 'evil customs' that bound them to the land — for a price. In 1520 the cities of Castile rose against a foreign-raised young king and his taxes, setting up their own councils before they were crushed.</p>`,
      paid: "The rebels of Castile, whose leaders were executed in 1521; the remences, who had to pay for their freedom.",
      stories: ["remenca1462", "comuneros"] },
    { id: "republic", years: "1931 – 1939", title: "Republic, revolution and war",
      lede: "The Second Republic raised great hopes — and great fears.",
      body: `<p>In 1931 some 100,000 working-class families in Barcelona stopped paying rent. In October 1934 the miners of Asturias rose in arms and ran their valleys for two weeks, before colonial troops crushed them; around 2,000 died. In July 1936 generals rose against the elected government; workers' militias stopped them in the great cities, and in much of the Republic workers took over farms and factories. The war lasted three years.</p>`,
      paid: "The dead of both sides; the tens of thousands executed behind the Nationalist lines, many still in unmarked graves.[1]",
      stories: ["barcelona1931", "asturias1934", "spain1936"] },
    { id: "franco", years: "1939 – 1977", title: "The dictatorship",
      lede: "Franco ruled for 36 years, suppressing the left, the unions and the minority languages.",
      body: `<p>Some 50,000 people were executed after the war ended, and hundreds of thousands went into exile.[1] The dictatorship banned Basque, Catalan and Galician from public life; in the Basque Country parents and teachers ran secret classes in their homes, the beginnings of the ikastolas. Franco died in 1975, and in 1977 Spain held its first free elections in four decades.</p>`,
      paid: "The executed, the imprisoned and the exiled; speakers of minority languages.",
      stories: ["ikastola"] },
    { id: "crisis", years: "2008 – today", title: "Crisis and the squares",
      lede: "The crash of 2008 left millions without work — and gave birth to new movements.",
      body: `<p>As the housing bubble burst, banks evicted families who could not pay their mortgages. From 2009 the PAH organised to stop the bailiffs, halting more than 2,000 evictions by 2016. On 15 May 2011, with youth unemployment above 40%, marches turned into camps in squares across Spain; between 6.5 and 8 million people took part in the 15-M movement's events.[3]</p>`,
      paid: "Evicted families; a generation of young Spaniards who emigrated to find work.",
      stories: ["pah2009", "15m2011"] }
  ],
  memory: `<ul>
  <li>The Historical Memory Law of 2007 condemned the Franco regime and committed the state to help trace and exhume victims buried in mass graves.[2]</li>
  <li>In 2019 Franco's remains were moved out of the Valley of the Fallen, the monument built partly by political prisoners.</li>
  <li>Thousands of mass graves from the war and the repression are still being investigated by families and volunteers.[1][2]</li>
</ul>`,
  debates: `<ul>
  <li><strong>Remember or forget?</strong> Was the 'pact of forgetting' the price of a peaceful transition, or a betrayal of the victims? The memory laws of 2007 and 2022 remain bitterly contested.[2]</li>
  <li><strong>Asturias 1934:</strong> a defence of the Republic against fascism, or a revolt against an elected government that helped lead to war?</li>
  <li><strong>How many were killed?</strong> Estimates of Nationalist executions range from under 50,000 to 200,000; historians such as Hugh Thomas, Julián Casanova and Josep Fontana give different figures.[1]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'White Terror (Spain)'.", "https://en.wikipedia.org/wiki/White_Terror_(Spain)"],
    ["Wikipedia, 'Historical Memory Law'.", "https://en.wikipedia.org/wiki/Historical_Memory_Law"],
    ["Wikipedia, 'Anti-austerity movement in Spain'.", "https://en.wikipedia.org/wiki/Anti-austerity_movement_in_Spain"]
  ]
},
/* ================================================================== VIETNAM */
{
  id: "vietnam", country: "Vietnam",
  title: "Vietnam from below",
  teaser: "The Trưng sisters and Lady Triệu, the Tây Sơn brothers, the soviets of Nghệ-Tĩnh, the August Revolution and thirty years of war — and the writers, monks and peasants who paid a price under the governments that claimed to free them.",
  hero: "trung",
  intro: `<p>Vietnam's official story is one of two thousand years of heroic resistance to foreign invaders — Chinese, French, Japanese and American — ending in victory and reunification in 1975. That resistance was real, and much of it came from below: peasant women, village councils, guerrillas. But the stories on this site also show Vietnamese rising against Vietnamese rulers, and the writers, monks and peasants who suffered under the governments of both North and South.</p>`,
  told: [
    ["A nation united against foreign invaders.", "Vietnamese also rose against Vietnamese rulers: the Tây Sơn brothers against the warring lords in 1771; Buddhists against the government of South Vietnam in 1963."],
    ["The revolution gave the land to the tiller.", "The North's land reform of 1953–56, modelled on China's, led to thousands of executions — at least 13,500 by one historian's estimate. In 1956 the party itself admitted serious errors.[1]"],
    ["Reunification brought peace.", "Between 1975 and 1995 almost 800,000 'boat people' fled by sea and reached other countries; the UN refugee agency estimates that 200,000 to 250,000 more died at sea.[2]"]
  ],
  chapters: [
    { id: "ancient", years: "40 – 248", title: "Rebel queens",
      lede: "Two of Vietnam's most honoured rebels were women who rose against Chinese rule.",
      body: `<p>In 40 CE the Trưng sisters led the peoples of the Red River Delta against the Han, drove out the governor and ruled as queens for three years. In 248 Lady Triệu led another rising. Northern Vietnam remained under Chinese rule, with interruptions, until independence in 938.</p>`,
      paid: "The rebels of the Red River Delta, defeated by the Han general Ma Yuan.",
      stories: ["trung", "trieu"] },
    { id: "tayson", years: "1771 – 1802", title: "The Tây Sơn",
      lede: "Three brothers from a village in Bình Định swept away the old order.",
      body: `<p>In 1771 the Tây Sơn brothers rose against the southern Nguyễn lords, promising to remove corrupt officials and share out the land. They united the country — and massacred the Chinese population of Gia Định on the way. The dynasty they founded fell in 1802.</p>`,
      paid: "The Chinese of Gia Định; the peasants who bore the costs of thirty years of war.",
      stories: ["tayson1771"] },
    { id: "colony", years: "1930 – 1975", title: "Against the French, and thirty years of war",
      lede: "Peasant soviets, a revolution and two wars for independence.",
      body: `<p>In 1930–31 peasants and workers in Nghệ An and Hà Tĩnh set up their own village councils; the French bombed them from the air. In August 1945, after a famine that killed hundreds of thousands, the Việt Minh took power. Thirty years of war followed, first against France and then against the United States and South Vietnam, until reunification in 1975.</p>`,
      paid: "Millions of dead: the Vietnamese government estimated 1.1 million communist soldiers and 2 million civilians killed between 1955 and 1975.",
      stories: ["nghetinh", "vietnam1945"] },
    { id: "northsouth", years: "1953 – 1963", title: "Under two Vietnams",
      lede: "Both the North and the South turned on their own people.",
      body: `<p>In the North, the land reform campaign of 1953–56 saw many landlords — some of them supporters of the resistance — tried and executed.[1] Writers who asked for freedom of expression in the journals Nhân Văn and Giai Phẩm were silenced. In the South, Buddhists protesting discrimination in 1963 were shot, gassed and arrested, until the government of Ngô Đình Diệm fell.</p>`,
      paid: "Those executed in the land reform; the silenced writers; the Buddhists killed in 1963.",
      stories: ["nhanvan1956", "buddhist1963"] },
    { id: "after", years: "1975 – today", title: "After the war",
      lede: "Peace brought re-education camps, an exodus by sea — and, eventually, reform.",
      body: `<p>After 1975 many South Vietnamese were sent to re-education camps, and hundreds of thousands fled by boat.[2] In 1986 the Communist Party launched Đổi Mới, economic reforms towards a 'socialist-oriented market economy'.[3] Many of the writers silenced in the 1950s were rehabilitated, often after their deaths.</p>`,
      paid: "The boat people who died at sea; those held in re-education camps.[2]",
      stories: [] }
  ],
  memory: `<ul>
  <li>The Trưng sisters and Lady Triệu are national heroines, with temples, streets and festivals in their honour.</li>
  <li>The boat people are remembered above all in the Vietnamese diaspora; even the number who died at sea is disputed, partly because the subject became so political.[2]</li>
  <li>The Buddhists who died in 1963 are honoured at an altar in Tu Hiếu temple in Huế.</li>
</ul>`,
  debates: `<ul>
  <li><strong>How many died in the land reform?</strong> Estimates range from about 3,000 to 15,000 executions; documents from Vietnamese archives have led to new figures.[1]</li>
  <li><strong>A national war or a civil war?</strong> Was the war of 1955–75 a war of national liberation, a civil war between Vietnamese, or both?</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Land reform in North Vietnam'.", "https://en.wikipedia.org/wiki/Land_reform_in_North_Vietnam"],
    ["Wikipedia, 'Vietnamese boat people'.", "https://en.wikipedia.org/wiki/Vietnamese_boat_people"],
    ["Wikipedia, 'Đổi Mới'.", "https://en.wikipedia.org/wiki/%C4%90%E1%BB%95i_M%E1%BB%9Bi"]
  ]
}
);
