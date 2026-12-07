/* Teaching pathways: eight routes built around topics commonly taught in schools,
   and a teacher's box ("teach") for every pathway, old and new.
   teach = { age, lessons, words: [key words], tasks: [activity ideas], fits: where it fits in a course } */
(function () {
  const P = window.PATHWAYS = window.PATHWAYS || [];
  P.push(
  {
    id: "britain", classroom: true,
    title: "Protest and democracy in Britain, 1819–1918",
    teaser: "From the field at Peterloo to the vote for women: a century of petitions, marches, riots and strikes that changed who had a say.",
    intro: "In 1819 only a small minority of men in Britain could vote. By 1918 almost all men and many women could. Follow the people who pushed for that change, and ask how much their methods mattered.",
    steps: [
      { id: "peterloo", look: "What were the crowd asking for, and how did the authorities respond?" },
      { id: "bristol1831", look: "Why did the rejection of the Reform Bill lead to violence in Bristol?" },
      { id: "tolpuddle", look: "Why were six farm labourers punished so harshly for forming a society?" },
      { id: "newport", look: "What did the People's Charter demand, and why did some Chartists turn to force?" },
      { id: "kennington1848", look: "Why was the government so afraid of a petition in 1848?" },
      { id: "matchwomen", look: "How did women and girls with little power win their strike?" },
      { id: "suffragettes", look: "Why did the suffragettes decide to stop 'asking politely'? Did it help or harm their cause?" }
    ],
    closing: "Did change come mainly from peaceful pressure, from the fear of disorder, or from something else?",
    teach: {
      age: "11–16", lessons: "3–4 lessons",
      words: ["franchise", "petition", "Chartism", "reform", "trade union", "transportation", "suffrage", "militancy"],
      tasks: [
        "Make a living graph: plot each story on a timeline, and mark how many people could vote at each date.",
        "Methods card sort: sort the stories into petitions, marches, strikes and violence, then debate which methods worked.",
        "Use each story's 'What do others say?' section to compare two interpretations of the same event."
      ],
      fits: "Units on the struggle for the vote and on protest and reform in 19th- and early 20th-century Britain, at Key Stage 3 and GCSE."
    }
  },
  {
    id: "industry", classroom: true,
    title: "Workers and the Industrial Revolution",
    teaser: "Machine-breakers, mill girls and dockers: how working people responded when industry changed their lives.",
    intro: "The Industrial Revolution made some people rich and turned many others' lives upside down. These stories show how workers in Britain, the United States and Germany fought back, from smashing machines to building unions.",
    steps: [
      { id: "luddites", look: "Were the Luddites against machines, or against what the machines were doing to their wages?" },
      { id: "swing", look: "Why did farm labourers attack threshing machines, and how did the state respond?" },
      { id: "merthyr1831", look: "Why did ironworkers and miners take over a whole town?" },
      { id: "lowell1836", look: "What did young women in America's first big mills object to, and how did they organise?" },
      { id: "silesia", look: "Why did the weavers' rising become a symbol for writers and thinkers?" },
      { id: "matchwomen", look: "What working conditions did the matchwomen face, and what did they win?" },
      { id: "dockstrike1889", look: "How did casual dock workers, hired by the hour, manage to shut down the port?" }
    ],
    closing: "Did industrial change make workers weaker or stronger? How did their ways of fighting back change over the century?",
    teach: {
      age: "11–16", lessons: "2–3 lessons",
      words: ["Industrial Revolution", "piece rates", "machine-breaking", "combination", "strike", "trade union", "casual labour"],
      tasks: [
        "Change and continuity: compare the Luddites (1811) with the dock strike (1889). What changed in how workers fought back?",
        "Where a story has a source from the time, ask who made it, and why.",
        "Map task: open 'See it on the map' and discuss why these protests happened where they did."
      ],
      fits: "Units on the Industrial Revolution and on working life in the 19th century, at Key Stage 3 and GCSE."
    }
  },
  {
    id: "y1848", classroom: true,
    title: "1848: the year of revolutions",
    teaser: "In one year, revolts swept from Palermo to Paris, Berlin, Budapest and the Caribbean. What did they want, and why did most of them fail?",
    intro: "1848 is sometimes called the 'Springtime of Peoples'. Within months, kings fell or gave way across Europe, slavery was ended in the French Caribbean, and women in New York demanded the vote. Follow the year around the map.",
    steps: [
      { id: "palermo1848", look: "Why did the first revolution of 1848 break out in Sicily?" },
      { id: "paris1848", look: "Why did the new French republic turn on the workers who had made it?" },
      { id: "berlin1848", look: "How did news from Paris and Vienna spread the revolution to Berlin?" },
      { id: "pest1848", look: "What were Hungary's twelve demands, and which were achieved?" },
      { id: "kennington1848", look: "Why did Britain avoid revolution in 1848?" },
      { id: "martinique1848", look: "Why did the enslaved people of Martinique not wait for the news from Paris?" },
      { id: "senecafalls", look: "How did the 'rights of woman' fit into the hopes of 1848?" }
    ],
    closing: "Most of the revolutions of 1848 were defeated within two years. Were they failures?",
    teach: {
      age: "14–18", lessons: "2–3 lessons",
      words: ["liberalism", "nationalism", "republic", "constitution", "serfdom", "abolition", "counter-revolution"],
      tasks: [
        "Revolution relay: groups each take one story and report back on causes, demands and outcome, then build a class table.",
        "Success or failure? Rank the seven stories by what they achieved, in the short term and the long term.",
        "Connections: trace how news of one revolution helped start another."
      ],
      fits: "Units on 19th-century Europe, nationalism and revolution, at GCSE and A level."
    }
  },
  {
    id: "britempire", classroom: true,
    title: "Resisting the British Empire",
    teaser: "From Jamaica to India, Iraq, Nigeria and Kenya: people who challenged British rule, and how the empire responded.",
    intro: "At its height, the British Empire ruled about a quarter of the world's people. These stories show some of the many ways they resisted, from strikes and marches to armed rebellion, and what it cost them.",
    steps: [
      { id: "baptistwar", look: "How did an enslaved strike for wages become the largest rising in the British Caribbean?" },
      { id: "india1857", look: "Why did a mutiny by soldiers become a wider rebellion?" },
      { id: "morantbay", look: "What were the marchers asking for, and why did the governor's response cause a scandal in Britain?" },
      { id: "champaran1917", look: "How did peasants and Gandhi challenge the indigo planters?" },
      { id: "amritsar1919", look: "Why did one massacre turn so many Indians against British rule?" },
      { id: "iraq1920", look: "Why did people with different religions and backgrounds unite against British rule?" },
      { id: "aba", look: "How did Igbo and Ibibio women use their own traditions of protest?" },
      { id: "saltmarch", look: "Why was salt such a powerful symbol?" },
      { id: "quitindia1942", look: "What happened when the British jailed the leaders of the movement?" },
      { id: "maumau", look: "How did the British respond to the rebellion, and how has that been remembered since?" }
    ],
    closing: "How did people under British rule resist, and why did the empire respond as it did? How should Britain remember these events today?",
    teach: {
      age: "13–18", lessons: "3–4 lessons",
      words: ["empire", "colony", "mandate", "rebellion", "civil disobedience", "emergency", "decolonisation"],
      tasks: [
        "Compare methods: which stories used non-violence and which used arms? What shaped that choice?",
        "Use each story's 'How is it remembered?' and 'What do others say?' sections to discuss how these events are remembered in Britain and in the places they happened.",
        "Write the missing chapter: pick one story and write the paragraph a textbook about the empire should include."
      ],
      fits: "Units on the British Empire, migration and empire, and decolonisation, at Key Stage 3, GCSE and A level."
    }
  },
  {
    id: "nazism", classroom: true,
    title: "Standing up to Nazism",
    teaser: "From the East End of London to Amsterdam, Warsaw, Munich and Copenhagen: people who refused to go along with fascism and the Nazis.",
    intro: "Most people in Nazi Germany and occupied Europe did not resist. These stories are about some who did, in very different ways, and about what that took.",
    steps: [
      { id: "cablestreet", look: "Who blocked the fascist march, and why?" },
      { id: "ringelblum1940", look: "Why was collecting and hiding documents a form of resistance?" },
      { id: "warsawghetto1943", look: "Why did the fighters choose to resist when they knew they could not win?" },
      { id: "febstrike", look: "What made the workers of Amsterdam walk out, and what happened to them?" },
      { id: "whiterose1942", look: "What did the White Rose leaflets say, and why was spreading them so dangerous?" },
      { id: "denmark1943", look: "What made the rescue of Denmark's Jews possible?" }
    ],
    closing: "Why did some people resist when most did not? What different forms could resistance take?",
    teach: {
      age: "13–18", lessons: "2–3 lessons",
      words: ["fascism", "antisemitism", "occupation", "resistance", "collaboration", "rescue", "bystander"],
      tasks: [
        "Spectrum of resistance: place each story on a line from 'quiet' to 'open' resistance, and discuss the risks at each point.",
        "Choices and context: what made resistance more or less possible in each country?",
        "Read the source from the time in the Ringelblum story, and discuss why the archive was buried and how it survived."
      ],
      fits: "Units on Nazi Germany, the Second World War and the Holocaust, at GCSE and A level. Handle with care: some stories describe persecution and killing."
    }
  },
  {
    id: "russia", classroom: true,
    title: "Russia from below, 1905–1989",
    teaser: "Workers, peasants, sailors and miners: the Russian and Soviet story told by the people who protested against tsars and commissars alike.",
    intro: "Russia's 20th century is often told through Nicholas II, Lenin and Stalin. These stories follow the workers, peasants and soldiers who marched, struck and rebelled, before and after 1917.",
    steps: [
      { id: "bloodysunday1905", look: "Why did a peaceful march to the tsar end in a massacre, and what did it start?" },
      { id: "potemkin1905", look: "How did a complaint about rotten food turn into a mutiny?" },
      { id: "lena1912", look: "What did the Lena gold miners strike over, and why did the shootings spread unrest across Russia?" },
      { id: "womensday1917", look: "Who started the February Revolution, and why do textbooks often leave them out?" },
      { id: "kronstadt", look: "Why did sailors who had helped the Bolsheviks rise against them?" },
      { id: "tambov1920", look: "Why did peasants who had welcomed the revolution rebel against it?" },
      { id: "novocherkassk", look: "Why did the Soviet state keep this massacre secret for thirty years?" },
      { id: "miners1989", look: "Why could the state not simply crush the miners' strike of 1989?" }
    ],
    closing: "Did the revolution of 1917 change how the state treated protest? What stayed the same?",
    teach: {
      age: "14–18", lessons: "3–4 lessons",
      words: ["tsar", "autocracy", "soviet", "Bolshevik", "requisitioning", "War Communism", "glasnost"],
      tasks: [
        "Continuity and change: compare Bloody Sunday (1905) with Novocherkassk (1962).",
        "Whose revolution? Use the Women's Day and Kronstadt stories to discuss who made the revolution and who it served.",
        "Memory: use the 'How is it remembered?' sections to discuss why some of these events were hidden for decades."
      ],
      fits: "Units on Russia and the Soviet Union, from the tsars to the end of communism, at GCSE and A level."
    }
  },
  {
    id: "ironcurtain", classroom: true,
    title: "Behind the Iron Curtain",
    teaser: "From the Arctic camps to the Baltic Way: how people in the Soviet bloc protested, and how communist rule finally ended.",
    intro: "For forty years, open protest in the Soviet Union and Eastern Europe was dangerous. Yet it happened again and again, from prison camps to shipyards, until 1989 brought the system down.",
    steps: [
      { id: "norilsk1953", look: "How did unarmed prisoners hold out for 69 days?" },
      { id: "poznan1956", look: "What did the workers of Poznań demand, and how did the government respond?" },
      { id: "hungary1956", look: "Why did the Hungarian revolution succeed for twelve days, and then fail?" },
      { id: "prague1968", look: "How did Czechs and Slovaks resist an invasion without weapons?" },
      { id: "solidarity", look: "How did a strike over one sacking become a union of ten million?" },
      { id: "balticway", look: "What made a human chain such a powerful protest?" },
      { id: "velvet1989", look: "Why did one-party rule in Czechoslovakia end without a shot?" }
    ],
    closing: "Why did protests in 1956 and 1968 fail, while those of 1989 succeeded?",
    teach: {
      age: "14–18", lessons: "2–3 lessons",
      words: ["Iron Curtain", "Warsaw Pact", "satellite state", "de-Stalinisation", "Prague Spring", "Solidarity", "glasnost"],
      tasks: [
        "Why 1989? Compare 1956, 1968 and 1989, and list what had changed.",
        "Methods and risks: which protests used force, and which did not? Did it make a difference?",
        "Map task: use 'See it on the map' to follow protest across Eastern Europe."
      ],
      fits: "Units on the Cold War and on Eastern Europe under communism, at GCSE and A level."
    }
  },
  {
    id: "civilrights", classroom: true,
    title: "Civil rights in Britain and America",
    teaser: "Montgomery's buses and Bristol's, a lunch counter in Greensboro, the bridge at Selma, a Philadelphia diner, the streets of Derry and Notting Hill: campaigns for equal rights on both sides of the Atlantic.",
    intro: "The civil rights movement in the United States is well known. It also inspired, and was echoed by, campaigns in Britain and Northern Ireland, and by other groups demanding equal treatment.",
    steps: [
      { id: "montgomery1955", look: "How did a whole community keep a boycott going for more than a year?" },
      { id: "greensboro1960", look: "Why did four students sitting at a lunch counter start a movement?" },
      { id: "bristolbus", look: "What was the 'colour bar' on Bristol's buses, and how did the boycott end it?" },
      { id: "mow1963", look: "What did the marchers demand, and whose voices were left out?" },
      { id: "selma", look: "Why were marchers in Alabama still fighting for the vote in 1965?" },
      { id: "deweys1965", look: "How did three teenagers use a sit-in, and what did they win?" },
      { id: "derry1968", look: "How did the marchers in Alabama inspire campaigners in Northern Ireland?" },
      { id: "stonewall", look: "Why did a police raid on a bar start a movement?" },
      { id: "mangrove9", look: "How did the Mangrove Nine turn their own trial against the police?" },
      { id: "sec504", look: "How did disabled campaigners use the tactics of earlier civil rights movements?" }
    ],
    closing: "What did these campaigns learn from each other? Was the struggle for civil rights in Britain different from the one in the United States?",
    teach: {
      age: "13–18", lessons: "3–4 lessons",
      words: ["civil rights", "discrimination", "colour bar", "boycott", "sit-in", "direct action", "segregation"],
      tasks: [
        "Connections web: draw lines between the stories to show who inspired or copied whom.",
        "Compare Britain and the US: what was similar and different about discrimination and protest?",
        "Use each story's 'Why does it matter?' section to discuss what changed in law, and what changed in everyday life."
      ],
      fits: "Units on civil rights in the USA, migration to Britain and post-war British society, at GCSE and A level."
    }
  },
  {
    id: "ourtime", classroom: true,
    title: "Protest in our time, 2011–2020",
    teaser: "From Tahrir Square to Minneapolis, Hong Kong and a school strike in Stockholm: the protests that shaped the world today's students grew up in.",
    intro: "Many of these movements were organised on phones, spread across borders in days and had no single leader. Their outcomes are still argued over. Read them as recent history: what do we know, how do we know it, and what might we learn as more evidence appears?",
    steps: [
      { id: "tahrir2011", look: "How did eighteen days of protest bring down a president, and what came after?" },
      { id: "occupy2011", look: "What did 'We are the 99%' mean, and why did Occupy refuse to make demands?" },
      { id: "gezi", look: "How did a protest about trees in a park become something much bigger?" },
      { id: "euromaidan2014", look: "How did a protest about the EU become a revolution, and what followed?" },
      { id: "standingrock", look: "Why did a pipeline bring thousands of people to North Dakota?" },
      { id: "climatestrike2018", look: "How did one student's protest become a worldwide movement?" },
      { id: "hongkong2019", look: "Why did the protesters keep going after the bill was withdrawn, and what did it cost them?" },
      { id: "floyd2020", look: "Why did one killing lead to protests around the world?" },
      { id: "endsars2020", look: "How did young Nigerians use social media against police abuse?" }
    ],
    closing: "What do these movements have in common? Did social media make them stronger or weaker?",
    teach: {
      age: "13–18", lessons: "2–3 lessons",
      words: ["social media", "leaderless movement", "police brutality", "extradition", "climate change", "civil disobedience", "authoritarian"],
      tasks: [
        "Compare methods: which movements used occupations, marches, strikes or online campaigns? Which worked best?",
        "Evidence in the phone age: these protests were filmed by thousands of people. What does that change for historians?",
        "Use each story's 'What do others say?' section to set out two views of the same movement, then judge between them."
      ],
      fits: "Units on the modern world, citizenship and human rights, and on the history of protest, at Key Stage 3, GCSE and in citizenship lessons."
    }
  }
  );

  /* a teacher's box for each of the original pathways */
  const T = {
    vote: { age: "11–16", lessons: "2–3 lessons", words: ["franchise", "suffrage", "petition", "democracy", "voter registration"], tasks: ["Timeline: put the seven stories in order and note who won the vote at each step.", "Debate the big question: was the vote won by petitions, by protest or by fear of revolution?"], fits: "Units on democracy and the vote, in Britain and around the world, at Key Stage 3 and GCSE." },
    women: { age: "11–16", lessons: "2 lessons", words: ["suffrage", "strike", "collective protest", "colonial rule", "dictatorship"], tasks: ["Hidden histories: why might these women have been left out of the textbooks? Check what each story's sources say.", "Compare the methods the women used in different countries and centuries."], fits: "Units on women's history and on protest, at Key Stage 3 and GCSE." },
    empire: { age: "13–18", lessons: "2–3 lessons", words: ["colonialism", "independence", "liberation movement", "decolonisation", "armed struggle"], tasks: ["Peaceful or armed? Sort the stories and debate the big question.", "Map task: use 'See it on the map' to see how independence spread across Africa."], fits: "Units on empire and decolonisation in Africa, at GCSE and A level." },
    nonviolence: { age: "13–18", lessons: "2 lessons", words: ["non-violence", "civil disobedience", "general strike", "regime", "repression"], tasks: ["Success and failure: compare the stories that won with Tiananmen, and list what made the difference.", "Hold a structured debate on the big question."], fits: "Units on protest, civil rights and the end of the Cold War, and citizenship lessons, at GCSE and A level." },
    workers: { age: "11–16", lessons: "2–3 lessons", words: ["trade union", "strike", "picket", "wages", "collective bargaining"], tasks: ["Tactics table: list each strike's tactics and outcome, then judge which worked best.", "Change over time: compare Tolpuddle (1834) with Grunwick (1976)."], fits: "Units on industry, work and trade unions, at Key Stage 3 and GCSE." },
    land: { age: "11–16", lessons: "2 lessons", words: ["common land", "pollution", "deforestation", "environmental justice", "indigenous rights"], tasks: ["Who decides? For each story, identify who wanted the land or water and why.", "Connect past to present: link one story to an environmental issue in the news today."], fits: "Units on the environment and land rights, and cross-curricular work with geography and citizenship." },
    language: { age: "11–16", lessons: "1–2 lessons", words: ["minority language", "identity", "language rights", "immersion school", "cultural survival"], tasks: ["Why does language matter? Pick a story and list what the community feared losing.", "Link to languages spoken by students in the class, where appropriate."], fits: "Units on identity, nationalism and culture, and cross-curricular work with modern languages." },
    disability: { age: "11–16", lessons: "1–2 lessons", words: ["disability rights", "social model", "direct action", "accessibility", "independent living"], tasks: ["'Rights, not charity': discuss what the slogan means using two of the stories.", "Audit: what barriers would these campaigners find in your school or town today?"], fits: "Units on civil rights and equality, and citizenship and PSHE lessons." },
    slavery: { age: "11–16", lessons: "2–3 lessons", words: ["enslavement", "maroon", "rebellion", "abolition", "emancipation"], tasks: ["Challenge the story: compare these stories with an account of abolition that focuses on Parliament.", "Use the sources from the time in these stories to discuss whose voices survive, and why."], fits: "Units on the transatlantic slave trade and abolition, at Key Stage 3 and GCSE." },
    disappeared: { age: "14–18", lessons: "1–2 lessons", words: ["the disappeared", "dictatorship", "human rights", "memory", "truth commission"], tasks: ["Memory and history: what is the difference? Use two stories to discuss.", "Look at how each story is remembered today, in its 'How is it remembered?' section."], fits: "Units on dictatorships in Latin America and on human rights, at GCSE and A level. Handle with care: the stories deal with loss and violence." },
    early: { age: "11–14", lessons: "2 lessons", words: ["peasant", "serf", "revolt", "chronicle", "primary source"], tasks: ["How do we know? For each story, look at the sources and ask who wrote them, and whose side they were on.", "Then and now: compare the demands of one medieval revolt with a protest today."], fits: "Units on medieval and early modern history at Key Stage 3, such as the Peasants' Revolt." },
    indigenous: { age: "11–16", lessons: "2 lessons", words: ["indigenous", "colonisation", "sovereignty", "land rights", "occupation"], tasks: ["Compare strategies: which stories used armed resistance, occupation, law or protest?", "Map task: use 'See it on the map' to see how widely these struggles spread."], fits: "Units on colonisation of the Americas and Australia, and on indigenous rights." },
    recent: { age: "14–18", lessons: "1–2 lessons", words: ["Gen Z", "social media", "corruption", "election", "ongoing situation"], tasks: ["History in the making: what is hard about writing history of events that have not finished?", "Use each story's 'ongoing situation' box and discuss how to judge news sources."], fits: "Citizenship, politics and media literacy lessons, and units on the contemporary world." }
  };
  P.forEach(p => { if (!p.teach && T[p.id]) p.teach = T[p.id]; });
})();
