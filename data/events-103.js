/* New stories, 5 December 2026 (batch 14): the Asturian rising of 1934, the PAH and the 15-M movement in Spain, Vietnam's
   Buddhist crisis of 1963 and the Nhân Văn–Giai Phẩm affair, the Tekel workers of Ankara and the Zanon factory in Argentina.
   Written from the cited sources, with figures checked against them. */
window.EVENTS.push(
/* ------------------------------------------------------------------ ASTURIAS 1934 */
{
  id: "asturias1934",
  title: "Asturias 1934: The Miners' Commune",
  place: "The mining valleys of Asturias and Oviedo, Spain",
  date: "4 – 19 October 1934",
  year: 1934, lat: 43.36, lon: -5.85, theme: "labour",
  teaser: "When a right-wing party entered Spain's government, the miners of Asturias rose with rifles and dynamite, took Oviedo and declared a workers' revolution. For two weeks the valleys were run by revolutionary committees. Then the army came — led by colonial troops — and the repression was savage.",
  hero: "esGijon1934",
  background: `
<p>The conservative CEDA won the most votes in Spain's 1933 election. In October 1934 three of its members entered the government.[1]</p>
<ul>
  <li><strong>Fear of fascism:</strong> CEDA's leader spoke of a "totalitarian polity" and of eliminating parliament if it did not submit. Many on the left feared the Republic would go the way of Italy and Germany.[1]</li>
  <li><strong>A legal government:</strong> yet CEDA had entered government through a normal parliamentary process, after winning a free election.[1]</li>
  <li><strong>Armed:</strong> the Asturian rebels had stockpiled rifles and pistols, and the miners had their dynamite — "the artillery of the revolution".[1]</li>
</ul>`,
  people: [
    { n: "The miners of Asturias", r: "Socialists, anarchists and communists who rose together under the slogan UHP — 'Unite, proletarian brothers'." },
    { n: "Ramón González Peña and Belarmino Tomás", r: "Moderate socialist leaders who tried to restrain the violence." },
    { n: "General López Ochoa and Colonel Yagüe", r: "Commanders of the government forces." },
    { n: "Francisco Franco", r: "The general who helped co-ordinate the repression from Madrid — two years before he led the rising against the Republic." }
  ],
  happened: `
<p>On 4 October 1934 the miners of Asturias began a general strike that turned into an armed rising.[1]</p>
<ul>
  <li><strong>Oviedo:</strong> by 6 October miners had taken the provincial capital, except for two barracks, and seized 24,000 rifles and machine guns from its arsenal.[1]</li>
  <li><strong>The committees:</strong> in the towns they held, such as Mieres and La Felguera, revolutionary committees took over local government.[1]</li>
  <li><strong>Revolutionary violence:</strong> in Mieres and Sama the revolutionaries summarily executed priests, seminarians, businessmen and civil guards; 58 churches, convents and other buildings were burned, including part of Oviedo university.[1]</li>
  <li><strong>The army:</strong> the government sent the Foreign Legion and colonial troops from Morocco; warships shelled Gijón and bombers attacked the coalfields. After two weeks the rising was crushed.[1]</li>
</ul>`,
  gallery: ["esAsturiasMural"],
  sources: [
    ["Wikipedia, 'Asturian Revolution of 1934', on its background, course, casualties and repression.", "https://en.wikipedia.org/wiki/Asturian_Revolution_of_1934"],
    ["Hugh Thomas, <em>The Spanish Civil War</em> (1961, revised 2001).", ""],
    ["Adrian Shubert, <em>The Road to Revolution in Spain: The Coal Miners of Asturias, 1860–1934</em> (1987).", ""]
  ],
  next: `
<ul>
  <li><strong>The toll:</strong> estimates range from 1,200 to 2,000 dead. The historian Hugh Thomas counted about 2,000, including 1,500 miners killed in combat and some 200 killed in the repression.[1]</li>
  <li><strong>Repression:</strong> 30,000 to 40,000 people were taken prisoner. Colonial troops looted, raped and carried out summary executions; prisoners were tortured. The journalist Luis de Sirval, who exposed the torture, was killed by Legion officers.[1]</li>
  <li><strong>Amnesty:</strong> the left demanded an amnesty; after the Popular Front won the election of February 1936, the prisoners were freed.</li>
</ul>`,
  why: `
<p>Asturias 1934 has been called the "first battle" of the Spanish Civil War.[1]</p>
<ul>
  <li>The historian Gabriel Jackson wrote that every form of fanaticism and cruelty of the Civil War appeared in the October revolution and its aftermath.[1]</li>
</ul>`,
  debates: `
<h3>Historians' debates</h3>
<ul>
  <li><strong>Defence or revolt?</strong> Was the rising a defence of the Republic against fascism, or a revolt against an elected government? Some historians, including the anti-Franco Salvador de Madariaga, argued it cost the left its moral authority to condemn the coup of 1936.[1]</li>
  <li><strong>How many died?</strong> Estimates vary widely; the right published inflated accounts of revolutionary atrocities, and an independent inquiry confirmed widespread torture by the authorities.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Press reports, censored under martial law, and later inquiries.[1]</li>
  <li>The memories of miners and their families, gathered by historians such as Adrian Shubert.[3]</li>
</ul>`,
  memory: `
<ul>
  <li>In Asturias "Ochobre del 34" is still painted on union buildings, with the slogan "Freedom is not asked for, it is won!"</li>
</ul>`,
  questions: [
    "Why did the left see CEDA's entry into government as a threat?",
    "Can a rising against an elected government be justified?",
    "Why did the government use colonial troops against Spanish miners?",
    "How did 1934 prepare the ground for the Civil War?"
  ],
  similar: [{ id: "spain1936" }, { id: "minersstrike" }, { id: "bloodysunday1905" }, { id: "barcelona1931" }],
  more: [
    ["online", "Wikipedia: Asturian Revolution of 1934", "https://en.wikipedia.org/wiki/Asturian_Revolution_of_1934"]
  ]
},
/* ------------------------------------------------------------------ PAH */
{
  id: "pah2009",
  title: "The PAH: Stopping Evictions in Spain",
  place: "Barcelona and cities across Spain",
  date: "February 2009 onwards",
  year: 2009, lat: 41.39, lon: 2.17, theme: "housing",
  teaser: "When Spain's housing bubble burst, banks began evicting families who could no longer pay their mortgages — and many still owed the debt after losing the house. A group in Barcelona started turning up at the door to stop the bailiffs. By 2016 they had stopped more than 2,000 evictions.",
  hero: "esPAH",
  background: `
<p>The 2008 financial crisis burst Spain's housing bubble. As unemployment soared, many families could not pay their mortgages.[1][2]</p>
<ul>
  <li><strong>Foreclosures:</strong> banks repossessed homes, and families were evicted.[1]</li>
  <li><strong>V de Vivienda:</strong> before the crash, activists in the "V for Housing" movement had already been campaigning against the cost of housing.[1]</li>
</ul>`,
  people: [
    { n: "The families", r: "Facing eviction, who joined the PAH's assemblies to defend each other." },
    { n: "Ada Colau", r: "A founding member and the PAH's spokesperson until 2014; later Mayor of Barcelona (2015–2023)." }
  ],
  happened: `
<p>The Platform for People Affected by Mortgages (PAH) was set up in Barcelona in February 2009.[1]</p>
<ul>
  <li><strong>Assemblies:</strong> it is organised horizontally, by assembly, and allows no politician or party member to speak for it.[1]</li>
  <li><strong>At the door:</strong> members organise non-violent resistance to evictions, gathering outside homes to stop the bailiffs.[1]</li>
  <li><strong>Demands:</strong> they campaign for a social rent and more help for people who cannot pay their mortgages.[1]</li>
  <li><strong>Escraches:</strong> PAH members protested outside the homes and offices of politicians. The prime minister, Mariano Rajoy, called these "escraches" undemocratic; a PAH lawyer replied: "They've left us with no other choice."[1]</li>
  <li><strong>Growth:</strong> by 2016 the PAH had stopped more than 2,000 evictions, and by 2017 it had 220 local groups across Spain.[1]</li>
</ul>`,
  voices: [{ q: "We don't like to carry out escraches but they've left us with no other choice.", who: "A lawyer for the PAH", when: "On protests at politicians' homes, 2013", src: ["Wikipedia, 'Plataforma de Afectados por la Hipoteca'", "https://en.wikipedia.org/wiki/Plataforma_de_Afectados_por_la_Hipoteca"] }],
  gallery: ["esStopDesahucios"],
  sources: [
    ["Wikipedia, 'Plataforma de Afectados por la Hipoteca', on its founding, organisation, campaigns and awards.", "https://en.wikipedia.org/wiki/Plataforma_de_Afectados_por_la_Hipoteca"],
    ["Wikipedia, 'Anti-austerity movement in Spain', on the crisis and unemployment.", "https://en.wikipedia.org/wiki/Anti-austerity_movement_in_Spain"]
  ],
  next: `
<ul>
  <li><strong>Awards:</strong> in 2013 the PAH received Spain's national human rights prize and the European Citizens' Prize.[1]</li>
  <li><strong>Into politics:</strong> its former spokesperson Ada Colau was elected Mayor of Barcelona in 2015, though the PAH itself remains non-partisan.[1]</li>
</ul>`,
  why: `
<p>The PAH turned private shame into collective action: families who had lost their homes stopped seeing themselves as failures and began to fight together.</p>
<ul>
  <li>Its methods — mass presence at evictions, assemblies, pressure on politicians — spread to housing movements across Europe.</li>
</ul>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Escraches:</strong> are protests outside politicians' homes legitimate pressure, or harassment? Leaders of the governing party compared them to Nazism; the PAH said it had no other choice.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>The PAH's own records of evictions stopped, and press coverage of the escraches.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The green PAH T-shirt and the slogan "Stop desahucios" (Stop evictions) became symbols of Spain's crisis years.</li>
</ul>`,
  questions: [
    "Why might people facing eviction feel ashamed — and how did the PAH change that?",
    "Is it right to block an eviction ordered by a court?",
    "Are protests outside politicians' homes acceptable?",
    "Why might the PAH refuse to let politicians speak for it?"
  ],
  similar: [{ id: "barcelona1931" }, { id: "tenants1907" }, { id: "mtst" }, { id: "15m2011" }],
  more: [
    ["online", "Wikipedia: Plataforma de Afectados por la Hipoteca", "https://en.wikipedia.org/wiki/Plataforma_de_Afectados_por_la_Hipoteca"]
  ]
},
/* ------------------------------------------------------------------ 15-M */
{
  id: "15m2011",
  title: "15-M: Spain's Indignados",
  place: "Puerta del Sol, Madrid, and squares across Spain",
  date: "15 May 2011 onwards",
  year: 2011, lat: 40.417, lon: -3.703, theme: "vote",
  teaser: "With almost half of young Spaniards out of work, a march on 15 May 2011 turned into an occupation of Madrid's central square. The camps spread across Spain. 'We are not goods in the hands of politicians and bankers,' the marchers said. Between 6.5 and 8 million people took part.",
  hero: "esSol",
  background: `
<p>After the 2008 crash, Spain had one of the highest unemployment rates in Europe. By March 2011 nearly 4.9 million people were out of work, and youth unemployment stood at 43.5%, the highest in the European Union.[1]</p>
<ul>
  <li><strong>Cuts:</strong> the government cut welfare and loosened labour laws, making it easier to fire workers.[1]</li>
  <li><strong>Online:</strong> in January 2011 the platform ¡Democracia Real YA! ("Real Democracy Now!") began calling on the unemployed, the poorly paid and the young to take to the streets on 15 May.[1]</li>
</ul>`,
  people: [
    { n: "¡Democracia Real YA!", r: "The online platform that called the 15 May marches." },
    { n: "Juventud Sin Futuro", r: "'Youth Without a Future', a student group that had marched in April." },
    { n: "The acampadas", r: "The protest camps in Puerta del Sol and dozens of other squares." }
  ],
  happened: `
<p>On 15 May 2011 marches were held across Spain under the motto "We are not goods in the hands of politicians and bankers".[1]</p>
<ul>
  <li><strong>Madrid:</strong> organisers said 50,000 marched in Madrid; police said 20,000. The march ended in the Puerta del Sol.[1]</li>
  <li><strong>The camp:</strong> after police arrests that night, about 100 people began camping in the middle of Puerta del Sol. The camp grew, and others sprang up across Spain.[1]</li>
  <li><strong>The demands:</strong> protesters rallied against unemployment, welfare cuts, the two-party system, the banks and corruption, and for the basic rights of housing, work, culture, health and education.[1]</li>
  <li><strong>Assemblies:</strong> the camps ran themselves through open assemblies. When they ended, neighbourhood assemblies took their place.[1]</li>
  <li><strong>Millions:</strong> according to the Spanish public broadcaster RTVE, between 6.5 and 8 million people took part in the movement's events.[1]</li>
</ul>`,
  voices: [{ q: "We are not goods in the hands of politicians and bankers.", who: "Motto of the 15 May 2011 marches", when: "Spain, 2011", src: ["Wikipedia, 'Anti-austerity movement in Spain'", "https://en.wikipedia.org/wiki/Anti-austerity_movement_in_Spain"] }],
  gallery: ["esSolCamp"],
  sources: [
    ["Wikipedia, 'Anti-austerity movement in Spain', on its background, organisation, events and influence.", "https://en.wikipedia.org/wiki/Anti-austerity_movement_in_Spain"]
  ],
  next: `
<ul>
  <li><strong>Into the neighbourhoods:</strong> the movement fed neighbourhood assemblies, the defence of hospitals against privatisation, occupations of empty homes, co-operatives and community gardens.[1]</li>
  <li><strong>Across the world:</strong> the protest camp model, borrowed from the Arab Spring, helped inspire Occupy Wall Street later in 2011.[1]</li>
  <li><strong>New parties:</strong> new parties and citizens' platforms that grew out of the movement's networks won seats and city halls from 2014–15, breaking the two-party system.</li>
</ul>`,
  why: `
<p>15-M brought millions of Spaniards — many of them young and never active before — into politics, and changed the country's party system.</p>
<ul>
  <li>It carried the protest camp from Cairo's Tahrir Square to Europe, and from there to New York.[1]</li>
</ul>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Did it achieve anything?</strong> Austerity continued. But supporters point to a transformed political landscape and a generation of activists.</li>
  <li><strong>Movement or party?</strong> Many in 15-M rejected political parties altogether; others argued that only by entering institutions could the movement change policy.</li>
</ul>`,
  evidence: `
<ul>
  <li>The minutes of the camp assemblies, social media archives and press coverage.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The anniversary of 15 May is marked by gatherings in Puerta del Sol.</li>
</ul>`,
  questions: [
    "Why might young people with no jobs turn to occupying squares rather than voting?",
    "What did 'real democracy' mean to the protesters?",
    "Why did the camps spread so quickly?",
    "Should a protest movement become a political party?"
  ],
  similar: [{ id: "tahrir2011" }, { id: "israel2011" }, { id: "iceland2009" }, { id: "pah2009" }],
  more: [
    ["online", "Wikipedia: Anti-austerity movement in Spain", "https://en.wikipedia.org/wiki/Anti-austerity_movement_in_Spain"]
  ]
},
/* ------------------------------------------------------------------ BUDDHIST CRISIS */
{
  id: "buddhist1963",
  title: "The Buddhist Crisis: South Vietnam, 1963",
  place: "Huế and Saigon, South Vietnam",
  date: "May – November 1963",
  year: 1963, lat: 16.46, lon: 107.59, theme: "thought",
  teaser: "On the Buddha's birthday in 1963, South Vietnam's government banned the Buddhist flag. When Buddhists in Huế protested, troops fired into the crowd. Months of marches, hunger strikes and self-immolations followed — and the regime of President Ngô Đình Diệm fell.",
  hero: "vnHueAltar",
  background: `
<p>President Ngô Đình Diệm, a Catholic, ruled South Vietnam with his family. His brother, Ngô Đình Thục, was Archbishop of Huế.[1]</p>
<ul>
  <li><strong>Favouritism:</strong> many Buddhists believed the government favoured Catholics with land, business deals and promotions. In 1959 Diệm dedicated the country to the Virgin Mary.[1]</li>
  <li><strong>Unequal rules:</strong> a French-era rule that required Buddhists to get permission for public activities was never repealed.[1]</li>
  <li><strong>How many Buddhists?</strong> Foreign journalists said 70% or more of the population was Buddhist; historians now think the true figure was much lower.[1]</li>
</ul>`,
  people: [
    { n: "Thích Trí Quang", r: "A Buddhist leader in Huế who issued the 'manifesto of the monks'." },
    { n: "Thích Quảng Đức", r: "A monk who burned himself to death at a Saigon crossroads on 11 June 1963." },
    { n: "Ngô Đình Diệm", r: "President of South Vietnam, overthrown and killed in November 1963." },
    { n: "Madame Nhu", r: "The president's sister-in-law, who mocked the self-immolations." }
  ],
  happened: `
<p>In May 1963 a rarely enforced law was used to ban the Buddhist flag on Vesak, the Buddha's birthday — a week after Catholics had flown Vatican flags at a celebration for the Archbishop.[1]</p>
<ul>
  <li><strong>Huế:</strong> on 8 May a crowd in Huế protested. Police and soldiers fired into it and threw grenades, killing nine.[1]</li>
  <li><strong>Five demands:</strong> Buddhist leaders demanded the right to fly their flag, religious equality, compensation for the victims, an end to arbitrary arrests and punishment of those responsible.[1]</li>
  <li><strong>Chemicals:</strong> in June troops poured chemicals on the heads of praying Buddhists in Huế; 67 people were taken to hospital.[1]</li>
  <li><strong>11 June:</strong> the monk Thích Quảng Đức burned himself to death at a busy Saigon intersection. Madame Nhu said that if the Buddhists wanted "another barbecue", she would supply the gasoline.[1]</li>
  <li><strong>The pagoda raids:</strong> on 18 August some 15,000 people rallied at Saigon's Xá Lợi pagoda. Three days later, Special Forces raided pagodas across the country; more than 1,400 Buddhists were arrested, and hundreds are thought to have been killed or disappeared.[1]</li>
</ul>`,
  gallery: ["vnXaLoi"],
  sources: [
    ["Wikipedia, 'Buddhist crisis', on its background, the events of 1963 and the coup.", "https://en.wikipedia.org/wiki/Buddhist_crisis"],
    ["Edward Miller, <em>Misalliance: Ngo Dinh Diem, the United States, and the Fate of South Vietnam</em> (2013).", ""]
  ],
  next: `
<ul>
  <li><strong>America turns:</strong> after the pagoda raids the United States government told its ambassador to seek the removal of Diệm's brother Nhu.[1]</li>
  <li><strong>The coup:</strong> on 1 November 1963 the army overthrew the government; Diệm and Nhu were killed the next day.[1]</li>
</ul>`,
  why: `
<p>A movement of monks, nuns, students and lay Buddhists helped bring down a government backed by the United States.</p>
<ul>
  <li>The image of Thích Quảng Đức's self-immolation, photographed by Malcolm Browne, was seen around the world.[1]</li>
</ul>`,
  debates: `
<h3>Historians' debates</h3>
<ul>
  <li><strong>Religion or politics?</strong> Diệm's supporters said the movement was infiltrated by communists; most historians see a genuine protest against discrimination, though Buddhist leaders also had political aims.[1][2]</li>
  <li><strong>A majority?</strong> The claim that Buddhists were a large majority, repeated by foreign journalists, is now doubted.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Reporting by journalists such as Malcolm Browne and Peter Arnett, whom the police attacked and questioned.[1]</li>
  <li>US diplomatic cables, now public.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>An altar to the Buddhists who died in 1963 stands in the main hall of Tu Hiếu temple in Huế. Thích Quảng Đức's heart, which did not burn, is kept as a relic.</li>
</ul>`,
  questions: [
    "Why did a ban on a flag spark such a large movement?",
    "Why might a monk choose to burn himself as a protest?",
    "What did Madame Nhu's words reveal about the government?",
    "How did foreign photographs change the course of the crisis?"
  ],
  similar: [{ id: "myanmar8888" }, { id: "kimpavita" }, { id: "peoplepower" }, { id: "nhanvan1956" }],
  more: [
    ["online", "Wikipedia: Buddhist crisis", "https://en.wikipedia.org/wiki/Buddhist_crisis"]
  ]
},
/* ------------------------------------------------------------------ NHÂN VĂN */
{
  id: "nhanvan1956",
  title: "Nhân Văn–Giai Phẩm: Hanoi's Hundred Flowers",
  place: "Hanoi, North Vietnam",
  date: "1955 – 1958",
  year: 1956, lat: 21.028, lon: 105.852, theme: "thought",
  teaser: "Writers, poets and scholars who had fought for Vietnam's independence began to ask for something more: freedom to write. For a few months in 1956 two journals, Nhân Văn and Giai Phẩm, printed their demands. Then the journals were closed, and their writers were silenced for thirty years.",
  hero: "vnPhanKhoi",
  background: `
<p>After the defeat of France in 1954, the Vietnamese Workers' Party ruled North Vietnam.[1]</p>
<ul>
  <li><strong>Land reform:</strong> from 1953 to 1956 a land reform campaign modelled on China's caused deep suffering in the villages. In August 1956 the party admitted serious errors.[1]</li>
  <li><strong>Thaw:</strong> after Khrushchev denounced Stalin in February 1956, a wave of demands for freedom swept the communist world.[1]</li>
  <li><strong>A poet arrested:</strong> in February 1956 the poet Trần Dần was arrested; he was released in April.[1]</li>
</ul>`,
  people: [
    { n: "Phan Khôi", r: "A veteran anti-colonial writer from Quảng Nam, editor of both journals." },
    { n: "Trần Dần and Lê Đạt", r: "Young poets who demanded freedom from the party's cultural line." },
    { n: "Nguyễn Hữu Đang", r: "An organiser of the 1945 independence celebrations, later jailed." },
    { n: "Trần Đức Thảo, Đào Duy Anh, Văn Cao", r: "A philosopher, a historian and the composer of the national anthem, all linked to the movement." }
  ],
  happened: `
<p>Most of the intellectuals had fought against French rule. After the first phase of land reform they became disillusioned and began demanding political freedom and democracy.[1]</p>
<ul>
  <li><strong>The journals:</strong> the first <em>Giai Phẩm</em> ("Masterpieces") appeared in March 1956; <em>Nhân Văn</em> ("Humanities") followed. By December 1956 two issues of Giai Phẩm and five of Nhân Văn had been published, all edited by Phan Khôi.[1]</li>
  <li><strong>The demands:</strong> they called for freedom of speech, freedom to create, and human rights.[1]</li>
  <li><strong>Speaking out:</strong> at a meeting with senior party figures, the young poet Lê Đạt condemned the party's intolerant cultural policy and the imprisonment of Trần Dần.[1]</li>
  <li><strong>Closed:</strong> the journals were shut down at the end of 1956.[1]</li>
</ul>`,
  gallery: [],
  sources: [
    ["Wikipedia, 'Nhân Văn–Giai Phẩm affair', on its context, the journals, their writers and the repression.", "https://en.wikipedia.org/wiki/Nh%C3%A2n_V%C4%83n%E2%80%93Giai_Ph%E1%BA%A9m_affair"],
    ["Peter Zinoman, 'Nhân Văn–Giai Phẩm and Vietnamese ‘Reform Communism’ in the 1950s', <em>Journal of Cold War Studies</em> (2011).", ""]
  ],
  next: `
<ul>
  <li><strong>Re-education:</strong> in January 1958 the party ordered the expulsion of "subversive elements" from literary organisations. Nearly 500 writers and artists went through re-education, and 304 were made to write self-criticisms.[1]</li>
  <li><strong>Silenced:</strong> the movement's writers were condemned as "reactionary"; some were imprisoned, others banned from publishing for decades.[1]</li>
  <li><strong>Rehabilitated:</strong> after the Đổi Mới reforms of the late 1980s many were rehabilitated, and in the 1990s and 2000s several received state awards — often after their deaths.[1]</li>
</ul>`,
  why: `
<p>Nhân Văn–Giai Phẩm was North Vietnam's brief "Hundred Flowers" — a moment when revolutionaries asked their own revolution for freedom.</p>
<ul>
  <li>Its fate shows that independence and freedom are not the same thing.</li>
</ul>`,
  debates: `
<h3>Historians' debates</h3>
<ul>
  <li><strong>Dissidents or reformers?</strong> Were the writers opponents of the revolution, as the party said, or communists trying to reform it from within? Historians such as Peter Zinoman see them as reform communists.[2]</li>
</ul>`,
  evidence: `
<ul>
  <li>The surviving issues of the journals, and the official denunciations of 1958.[1]</li>
  <li>Later memoirs by surviving writers.</li>
</ul>`,
  memory: `
<ul>
  <li>The state awards given to the writers decades later amounted to a quiet admission that they had been wronged.[1]</li>
</ul>`,
  questions: [
    "Why might people who fought for independence then demand freedom of speech?",
    "How did the land reform turn intellectuals against the party?",
    "Why did the party allow the journals at first — and then close them?",
    "What does it mean to rehabilitate someone after their death?"
  ],
  similar: [{ id: "hungary1956" }, { id: "vietnam1945" }, { id: "redsquare1968" }, { id: "buddhist1963" }],
  more: [
    ["online", "Wikipedia: Nhân Văn–Giai Phẩm affair", "https://en.wikipedia.org/wiki/Nh%C3%A2n_V%C4%83n%E2%80%93Giai_Ph%E1%BA%A9m_affair"]
  ]
},
/* ------------------------------------------------------------------ TEKEL */
{
  id: "tekel2009",
  title: "The Tekel Resistance: Tobacco Workers in Ankara",
  place: "Ankara, Turkey",
  date: "December 2009 – March 2010",
  year: 2009, lat: 39.93, lon: 32.86, theme: "labour",
  teaser: "When the state tobacco company was sold off and its factories closed, thousands of workers from across Turkey came to Ankara in midwinter. They pitched tents in front of the union headquarters and stayed for 78 days — Turkish and Kurdish, men and women — in the biggest labour struggle since the 1980 coup.",
  hero: "trTekel",
  background: `
<p>From 2002 the Justice and Development Party government privatised many state enterprises.[1]</p>
<ul>
  <li><strong>The sale:</strong> in 2008 the cigarette business of the state monopoly Tekel was auctioned. British American Tobacco bought its factories for $1.72 billion, then laid off 8,247 of Tekel's 10,818 workers and closed all but one factory.[1]</li>
  <li><strong>4/C:</strong> the government offered the workers transfer to "4/C" status: temporary contracts of 4 to 10 months a year, with no overtime pay or paid leave, and wages cut roughly in half.[1]</li>
</ul>`,
  people: [
    { n: "The Tekel workers", r: "From tobacco towns across Turkey, including the Kurdish south-east." },
    { n: "Tekgıda-İş", r: "The food workers' union that organised the protest." },
    { n: "Their families", r: "Wives and children who came to Ankara to join the sit-in." }
  ],
  happened: `
<p>On 15 December 2009 workers began marching on Ankara. Police stopped them outside the city, but they got through and marched to the ruling party's headquarters.[1]</p>
<ul>
  <li><strong>Tear gas:</strong> on 18 December police used tear gas against workers in Abdi İpekçi Park. The workers regrouped outside the headquarters of the Türk-İş union confederation.[1]</li>
  <li><strong>The tent city:</strong> there they set up a tent city to survive Ankara's harsh winter. The Ankara Chamber of Doctors opened a field clinic.[1]</li>
  <li><strong>Hunger strikes:</strong> in January some workers began hunger strikes.[1]</li>
  <li><strong>Against their own leaders:</strong> at a rally of 10,000 in January, workers called for a general strike and for the union confederation's president to resign.[1]</li>
  <li><strong>The strike:</strong> on 4 February 2010 unions held a nationwide solidarity strike — the biggest in Turkey since the 1980 coup.[1]</li>
</ul>`,
  gallery: [],
  sources: [
    ["Wikipedia, 'Tekel workers' protests', on the privatisation, the 4/C status and the chronology of the protests.", "https://en.wikipedia.org/wiki/Tekel_workers%27_protests"],
    ["Bülent Batuman, 'Political Encampment and the Architecture of Public Space: TEKEL Resistance in Ankara', <em>International Journal of Urban and Regional Research</em> (2013).", ""]
  ],
  next: `
<ul>
  <li><strong>A partial win:</strong> on 1 March 2010 the Council of State suspended part of the government's decision on the workers' transfer.[1]</li>
  <li><strong>Tents down:</strong> on 2 March the union took the tents down after 78 days, promising to return. Protests continued into the spring.[1]</li>
</ul>`,
  why: `
<p>The Tekel resistance brought together Turkish and Kurdish workers, men and women, in a country deeply divided along those lines.</p>
<ul>
  <li>Some writers have seen its tent city in the centre of Ankara as a forerunner of the occupation of Gezi Park three years later.</li>
</ul>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Union leaders:</strong> many workers felt their own confederation's leadership held back from a general strike.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Press coverage, the union's records and studies of the tent city.[1][2]</li>
</ul>`,
  memory: `
<ul>
  <li>The workers' slogan — "death before retreat" — became the title of a study of their struggle.[1]</li>
</ul>`,
  questions: [
    "Why did the workers refuse the 4/C status?",
    "What did the tent city make possible that a one-day march could not?",
    "Why might workers turn against their own union leaders?",
    "What might Turkish and Kurdish workers have learned from camping together?"
  ],
  similar: [{ id: "haziran1970" }, { id: "gezi" }, { id: "taksim1977" }, { id: "minersstrike" }],
  more: [
    ["online", "Wikipedia: Tekel workers' protests", "https://en.wikipedia.org/wiki/Tekel_workers%27_protests"]
  ]
},
/* ------------------------------------------------------------------ ZANON */
{
  id: "zanon2001",
  title: "Zanon: The Factory Without Bosses",
  place: "Neuquén, Argentina",
  date: "2001 onwards",
  year: 2001, lat: -38.95, lon: -68.06, theme: "labour",
  teaser: "When the owner of Argentina's biggest tile factory locked out his workers in the 2001 crisis, they occupied it — and in March 2002 they started the machines themselves. They renamed it FaSinPat, 'Factory Without Bosses', hired the unemployed and built a clinic for the neighbourhood.",
  hero: "arFasinpat",
  background: `
<p>The Zanon ceramic tile factory opened in the early 1980s, under the military dictatorship. Workers said it was built on public land with public money that was never repaid.[1]</p>
<ul>
  <li><strong>The union:</strong> in 2000 the workers took back their union local from leaders they said had colluded with the owners, and began demanding better conditions.[1]</li>
  <li><strong>The crisis:</strong> Argentina's economy collapsed in 2001. The owner fired workers and then locked them out, hoping to rehire a more obedient workforce.[1]</li>
</ul>`,
  people: [
    { n: "The Zanon workers", r: "Some 240 when they restarted production; 410 by 2005." },
    { n: "Luigi Zanon", r: "The owner, who later tried to reclaim the factory." },
    { n: "The unemployed workers' movements", r: "Who supported the occupation, and whose members were hired." }
  ],
  happened: `
<p>After the lockout, the workers occupied the factory, saying they were owed back pay and that it had been built with public funds.[1]</p>
<ul>
  <li><strong>Staying in:</strong> on 2 October 2001 they voted to stay in the factory. For months they camped there without wages.[1]</li>
  <li><strong>Production:</strong> on 2 March 2002, 240 workers restarted production without management.[1]</li>
  <li><strong>Growing:</strong> by April 2005 they had hired more than 170 new workers, bringing the total to 410.[1]</li>
  <li><strong>The neighbourhood:</strong> they donated tiles to community centres and hospitals. In 2005 they built a health clinic in the poor Nueva España neighbourhood, which had been asking the province for one for twenty years — in three months.[1]</li>
  <li><strong>Threats:</strong> the owner went to court and pressed for eviction; in 2005 a woman worker was kidnapped and tortured.[1]</li>
</ul>`,
  gallery: [],
  sources: [
    ["Wikipedia, 'FaSinPat', on the factory's history, the occupation, production under workers' control, the community and the expropriation.", "https://en.wikipedia.org/wiki/FaSinPat"],
    ["Naomi Klein and Avi Lewis, <em>The Take</em> (documentary, 2004).", ""]
  ],
  next: `
<ul>
  <li><strong>Expropriated:</strong> on 14 August 2009 the provincial legislature voted 26 to 9 to expropriate the factory and hand it to the workers' co-operative.[1]</li>
  <li><strong>A wider movement:</strong> Zanon became one of the best known of Argentina's "recovered factories", taken over by their workers after the crisis.[1]</li>
</ul>`,
  why: `
<p>Zanon showed that workers could run a large modern factory themselves — and use it to serve their community.[1]</p>
<ul>
  <li>Its rank-and-file union, run by assemblies, challenged the bureaucratic unions that had long dominated Argentina.[1]</li>
</ul>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Theft or justice?</strong> The owner called it theft; the workers said the factory had been built with public money and run into fraudulent bankruptcy.[1]</li>
  <li><strong>Can it last?</strong> Recovered factories face hostile courts, unpaid debts and higher costs: FaSinPat paid full price for gas and electricity, while the old owner had paid only 20%.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>The workers' own records and assemblies, and documentaries such as <em>The Take</em>.[2]</li>
</ul>`,
  memory: `
<ul>
  <li>The writer Eduardo Galeano worked with FaSinPat on a book printed on its ceramic tiles.[1]</li>
</ul>`,
  questions: [
    "Why did the workers decide to occupy the factory?",
    "How did they decide things without bosses?",
    "Why did the community matter to the factory's survival?",
    "Who should own a factory built with public money?"
  ],
  similar: [{ id: "cordobazo" }, { id: "bosnia2014" }, { id: "solidarity" }, { id: "tenants1907" }],
  more: [
    ["online", "Wikipedia: FaSinPat", "https://en.wikipedia.org/wiki/FaSinPat"],
    ["watch", "<em>The Take</em> (2004)", ""]
  ]
}
);
