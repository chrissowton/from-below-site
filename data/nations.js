/* National stories from below: how a country came to be what it is, told through the people who pushed it — warts and all.
   Each has the same shape, so that no country is judged by a different standard:
   told: the stories a country tells about itself, set against the record;
   chapters: an era each, with the gains, who paid and who was left out, and the stories on this site that show it;
   memory, debates, sources. Footnotes [n] refer to the sources. Written 4 December 2026. */
window.NATIONS = [
/* ================================================================== INDIA */
{
  id: "india", country: "India",
  title: "India from below",
  teaser: "From caste rebels and forest risings to the Salt March, Partition, the Emergency and the farmers' camps outside Delhi: how the people of India pushed, and paid for, the making of the world's largest democracy.",
  hero: "saltmarch",
  intro: `<p>India's own story of itself is a proud one: an ancient civilisation that threw off empire by non-violence and built the world's largest democracy. Much of that is true. But it was not won by leaders alone, and it was not won by everyone at once. Low-caste devotees, forest peoples, indigo growers, mill workers, Dalit activists, women and farmers forced the questions that the nation's founders had to answer — and some of them are still waiting for an answer.</p>`,
  told: [
    ["Freedom was won by non-violence.", "Gandhi's mass non-violent campaigns were central. But the struggle also included peasant and forest risings, mutinies, armed revolutionaries and the pressures of the Second World War — and in 1942 the British jailed almost the entire Congress leadership within hours.[1][12]"],
    ["Unity in diversity.", "Independence came with Partition. Between 12 and 20 million people were displaced and estimates of the dead run from 200,000 to 2 million. Religious violence has returned since, in 1984 and 2002 among other years.[2][7][8]"],
    ["The world's largest democracy.", "Every adult could vote from the very first general election in 1951–52 — a radical step for a poor, newly free country. But democracy has also been suspended: during the Emergency of 1975–77 more than 100,000 people were imprisoned without trial.[5][6]"]
  ],
  chapters: [
    { id: "faith", years: "c. 1100 – 1750", title: "Faith, caste and the right to land",
      lede: "Long before there was a nation, people at the bottom of a deeply unequal society challenged the hierarchies that held them down.",
      body: `<p>Some of the sharpest challenges came through religion. In twelfth-century Karnataka, Basava and the Sharanas preached that work was worship and welcomed people of every caste. In Varanasi the weaver poet Kabir mocked priests and mullahs alike. In the seventeenth and early eighteenth centuries the Satnamis rose against Mughal tax collectors, and Banda Singh Bahadur's Sikh rebels gave land to the people who tilled it.</p>`,
      paid: "These movements were often crushed, and caste survived them. But they left songs, poems and ideas that later reformers took up again.",
      stories: ["basava", "kabir", "satnami", "banda"] },
    { id: "raj", years: "1757 – 1914", title: "Company and Crown: a century of risings",
      lede: "The British told a story of order, railways and law. The people they ruled told a story of rents, debts, lost forests and repeated revolt.",
      body: `<p>As the East India Company, and then the British Crown, took control of the subcontinent, risings broke out again and again — often among peasants and forest peoples far from the cities. The Paika of Odisha, the Santals of the Rajmahal hills, the indigo growers of Bengal and Birsa Munda's followers in Chotanagpur all fought for land and for the right to govern themselves.</p>
<p>The great rising of 1857 began among the Company's own Indian soldiers and spread to peasants, artisans and princes. The British called it a mutiny; Indian nationalists later called it the first war of independence.</p>`,
      paid: "Adivasi (forest) communities and peasants bore the brunt of repression — and their risings are still less well known than the nationalist movement of the cities.",
      stories: ["paika", "santhal", "india1857", "indigo", "ulgulan"] },
    { id: "freedom", years: "1915 – 1945", title: "Many roads to freedom",
      lede: "The independence movement was not one movement but many — and its leaders argued fiercely about what freedom should mean.",
      body: `<p>Gandhi's first campaign in India, in 1917, was for indigo farmers in Champaran in Bihar.[13] Over the next three decades the Indian National Congress built mass campaigns of non-cooperation and civil disobedience, most famously the Salt March of 1930.[1]</p>
<p>Others asked: freedom for whom? At Vaikom in 1924–25, campaigners demanded that "untouchables" be allowed to use the roads around a temple.[14] At Mahad in 1927, B. R. Ambedkar led Dalits to drink from a public tank and burned a copy of the ancient law code that justified caste. In Peshawar in 1930, British troops fired on Pashtun followers of the non-violent Khudai Khidmatgar.</p>
<p>In August 1942 Gandhi called on the British to "Quit India". Almost the whole Congress leadership was arrested within hours, and the Viceroy called the uprising that followed the most serious rebellion since 1857.[12]</p>`,
      paid: "In 1943, while Britain was at war, famine in Bengal killed an estimated 800,000 to 3.8 million people, made worse by wartime policies and the lack of relief.[3]",
      stories: ["mahad", "saltmarch", "qissakhwani"] },
    { id: "partition", years: "1946 – 1951", title: "Freedom and Partition",
      lede: "At midnight on 14–15 August 1947 India became free — and was divided.",
      body: `<p>British India was split into two states, India and Pakistan, by dividing the provinces of Punjab and Bengal along religious lines.[2] Partition displaced between 12 and 20 million people, and in the violence that came with it estimates of the dead range from 200,000 to 2 million.[2]</p>
<p>Freedom did not end struggles from below. In Telangana, in the princely state of Hyderabad, a communist-led peasant insurrection against the great landlords ran from 1946 to 1951.[15]</p>`,
      paid: "Refugees above all — and women, many of whom were abducted, raped or killed on both sides of the new borders.[2]",
      stories: [] },
    { id: "republic", years: "1950 – 1974", title: "The Republic's promise",
      lede: "The new constitution promised equality to every citizen. Making that promise real became the work of the next generations.",
      body: `<p>The Constituent Assembly adopted the constitution on 26 November 1949, and it came into force on 26 January 1950. Much of the drafting fell to B. R. Ambedkar, the Dalit lawyer who chaired its drafting committee.[4] At the first general election, in 1951–52, every adult had the vote.[5]</p>
<p>But equality on paper was not equality in life. In Tamil Nadu, students rose against the imposition of Hindi. In Bombay in 1972, young Dalit writers formed the Dalit Panthers. In the Himalayas, village women placed themselves between the loggers and the forest.</p>`,
      paid: "Dalits, Adivasis and religious minorities, who found that the constitution's promises were often not kept where they lived.",
      stories: ["antihindi", "dalitpanthers", "chipko"] },
    { id: "emergency", years: "1975 – 1990", title: "Emergency, disaster and dissent",
      lede: "India's democracy was suspended, restored — and tested again and again.",
      body: `<p>From 25 June 1975 to 21 March 1977 Prime Minister Indira Gandhi ruled by decree. Elections were postponed, the press was censored, more than 100,000 opponents, journalists and dissenters were imprisoned, and a mass sterilisation campaign was pushed by her son Sanjay.[6] When elections were held in 1977, she lost.</p>
<p>In 1982 around 250,000 workers in Bombay's textile mills went on strike.[16] After Indira Gandhi was assassinated by her Sikh bodyguards in 1984, mobs killed Sikhs in Delhi and other cities: the government's figure was about 3,350 dead nationwide; other estimates are far higher.[7] The same year, gas from the Union Carbide plant in Bhopal poisoned the city, and survivors began a long fight for justice. In the Narmada valley, villagers faced being flooded out by dams.</p>`,
      paid: "Sikh families in 1984; the poisoned people of Bhopal; villagers displaced in the name of development.",
      stories: ["bhopal", "narmada"] },
    { id: "now", years: "1991 – today", title: "New freedoms, new fault lines",
      lede: "A faster-growing, more confident India has also seen deep arguments over who belongs.",
      body: `<p>In 2002, after a fire on a train at Godhra killed 58 Hindu pilgrims, violence in Gujarat left 1,044 dead by official count, most of them Muslims; other estimates are higher.[8] In 2018 the Supreme Court struck down the colonial-era law that criminalised gay sex.</p>
<p>In 2019 the government revoked the special status of Jammu and Kashmir, cutting communications in the Kashmir Valley for months; it said the change would bring development and equal rights, while critics said it was imposed without consent.[11] The Citizenship Amendment Act of December 2019, which offered faster citizenship to non-Muslim refugees from three neighbouring countries, set off protests across the country.[10] And in 2020–21 farmers camped on the roads into Delhi for a year against three new farm laws, until Parliament repealed them on 29 November 2021.[9]</p>`,
      paid: "The questions are still open: who is a citizen, who gets a say, and who gets left behind by growth.",
      stories: ["section377"] }
  ],
  memory: `<ul>
  <li>Independence Day, 15 August, and Republic Day, 26 January, are national celebrations.</li>
  <li>Partition was long remembered mostly within families. A Partition Museum opened in Amritsar in 2017, and since 2021 India has marked 14 August as Partition Horrors Remembrance Day.[17][18]</li>
  <li>Ambedkar, once marginalised in the nationalist story, is now honoured across the political spectrum — though what his legacy demands is fiercely argued over.</li>
</ul>`,
  debates: `<ul>
  <li><strong>Who won freedom?</strong> Historians debate the weight of Gandhi's campaigns, of peasant and worker risings, of the armed revolutionaries and of Britain's exhaustion after the Second World War.[1]</li>
  <li><strong>Who is to blame for Partition?</strong> Responsibility is still argued over between the British, the Congress and the Muslim League — and over whether it could have been avoided.[2]</li>
  <li><strong>Development for whom?</strong> Dams, mines and factories have brought growth, and displaced millions. Movements such as Narmada Bachao Andolan ask who pays.</li>
  <li><strong>The present:</strong> supporters of recent governments point to national confidence, welfare schemes and growth; critics warn of pressure on minorities, dissent and the press. These are live political arguments.[9][10][11]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Indian independence movement'.", "https://en.wikipedia.org/wiki/Indian_independence_movement"],
    ["Wikipedia, 'Partition of India'.", "https://en.wikipedia.org/wiki/Partition_of_India"],
    ["Wikipedia, 'Bengal famine of 1943'.", "https://en.wikipedia.org/wiki/Bengal_famine_of_1943"],
    ["Wikipedia, 'Constitution of India'.", "https://en.wikipedia.org/wiki/Constitution_of_India"],
    ["Wikipedia, '1951–52 Indian general election'.", "https://en.wikipedia.org/wiki/1951%E2%80%9352_Indian_general_election"],
    ["Wikipedia, 'The Emergency (India)'.", "https://en.wikipedia.org/wiki/The_Emergency_(India)"],
    ["Wikipedia, '1984 anti-Sikh riots'.", "https://en.wikipedia.org/wiki/1984_anti-Sikh_riots"],
    ["Wikipedia, '2002 Gujarat violence'.", "https://en.wikipedia.org/wiki/2002_Gujarat_violence"],
    ["Wikipedia, '2020–2021 Indian farmers' protest'.", "https://en.wikipedia.org/wiki/2020%E2%80%932021_Indian_farmers%27_protest"],
    ["Wikipedia, 'Citizenship Amendment Act protests'.", "https://en.wikipedia.org/wiki/Citizenship_Amendment_Act_protests"],
    ["Wikipedia, 'Revocation of the special status of Jammu and Kashmir'.", "https://en.wikipedia.org/wiki/Revocation_of_the_special_status_of_Jammu_and_Kashmir"],
    ["Wikipedia, 'Quit India Movement'.", "https://en.wikipedia.org/wiki/Quit_India_Movement"],
    ["Wikipedia, 'Champaran Satyagraha'.", "https://en.wikipedia.org/wiki/Champaran_Satyagraha"],
    ["Wikipedia, 'Vaikom Satyagraha'.", "https://en.wikipedia.org/wiki/Vaikom_Satyagraha"],
    ["Wikipedia, 'Telangana Rebellion'.", "https://en.wikipedia.org/wiki/Telangana_Rebellion"],
    ["Wikipedia, 'Great Bombay textile strike'.", "https://en.wikipedia.org/wiki/Great_Bombay_textile_strike"],
    ["Wikipedia, 'Partition Museum'.", "https://en.wikipedia.org/wiki/Partition_Museum"],
    ["Wikipedia, 'Partition Horrors Remembrance Day'.", "https://en.wikipedia.org/wiki/Partition_Horrors_Remembrance_Day"]
  ]
},
/* ================================================================== CHINA */
{
  id: "china", country: "China",
  title: "China from below",
  teaser: "Two thousand years of peasant risings that toppled dynasties; a century of war and foreign invasion; a revolution made in the villages; famine, terror and the fastest escape from poverty in history: China's story, told by the people who lived it.",
  hero: "tiananmen",
  intro: `<p>The story taught in China today runs from a "century of humiliation" at the hands of foreign powers to national rejuvenation under the Communist Party. There is real history in it: foreign wars and occupation did enormous harm, and the lives of hundreds of millions have been transformed. But it leaves out a great deal — the peasant rebels who brought down emperors, the students and workers who argued for democracy, and the millions who died in campaigns launched by the party itself.</p>`,
  told: [
    ["A century of humiliation by foreign powers.", "Foreign wars, from the Opium War of 1839–42 to the Japanese invasion, did immense damage. But the idea of 'national humiliation' was itself shaped by nationalist writers after 1895, and much of the turmoil of those years came from revolts against China's own rulers.[1][2]"],
    ["The party rescued China from poverty.", "Since economic reforms began in 1978, more than 850 million people have been lifted out of extreme poverty, by the World Bank's count — one of the great changes in human history.[11][12] But the reforms followed a famine in 1959–61, caused largely by the party's own policies, that killed tens of millions.[8]"],
    ["Stability above all.", "The party presents order as the condition of prosperity. Again and again, from 1957 to 1989 to Hong Kong in 2020, the price of that order has been paid by people who asked to speak freely.[7][13][16]"]
  ],
  chapters: [
    { id: "dynasties", years: "209 BCE – 1368", title: "Rebels and the Mandate of Heaven",
      lede: "China's long history is often told as an unbroken line of dynasties. It is just as much a history of peasant risings that brought them down.",
      body: `<p>In 209 BCE, conscripted labourers led by Chen Sheng rose against the Qin dynasty. Over the following centuries the Red Eyebrows, the Yellow Turbans, Huang Chao's rebels and the Red Turbans all challenged — and in several cases helped to destroy — the empires of their day. The idea that rulers held a "Mandate of Heaven" which they could lose gave rebellion a kind of legitimacy.</p>`,
      paid: "Peasants on every side, in wars that often killed far more people than the injustices that began them.",
      stories: ["chensheng", "redeyebrows", "yellowturban", "huangchao", "fangla", "redturbans"] },
    { id: "opium", years: "1839 – 1911", title: "Opium, war and rebellion",
      lede: "As foreign powers forced their way in, the Qing dynasty faced rebellion from within.",
      body: `<p>When the Qing government tried to stop the opium trade, Britain went to war on behalf of its merchants. The First Opium War of 1839–42 is often treated as the beginning of modern Chinese history.[2]</p>
<p>Inside China, the Taiping Heavenly Kingdom of the 1850s and 1860s — led by a man who believed he was the brother of Jesus — fought one of the bloodiest civil wars in history. In 1899–1901 the Boxers, angry at missionaries and foreign power, attacked Chinese Christians and foreigners before they were crushed by an alliance of eight foreign powers.[3] In 1911, protests in Sichuan against the sale of railway rights to foreign banks helped bring the dynasty down.</p>`,
      paid: "Millions of civilians in the Taiping war; Chinese Christians killed by the Boxers; the people of north China punished by foreign armies afterwards.",
      stories: ["taiping", "sichuan1911"] },
    { id: "revolution", years: "1911 – 1953", title: "Students, workers and a revolution in the villages",
      lede: "After the empire fell, students and workers demanded a new China. The Communist Party won it in the countryside.",
      body: `<p>On 4 May 1919, students in Beijing protested against a peace treaty that handed German territories in China to Japan, starting a movement for science, democracy and a new culture. From June 1925 to October 1926 workers in Canton and Hong Kong struck against British power, and some 250,000 people left Hong Kong. The Communist Party, founded in 1921, came to power in 1949 after decades of civil war and the Japanese invasion.[4]</p>
<p>In the land reform that followed, hundreds of millions of peasants received land of their own for the first time. Landlords had their land seized and many were killed, often at mass meetings, with estimates ranging from hundreds of thousands to millions of dead.[5]</p>`,
      paid: "Landlords and those labelled as landlords during land reform. On Taiwan, ruled by the Nationalists, the killings that followed the February 28 Incident of 1947 were followed by 38 years of martial law.",
      stories: ["may4", "cantonhk", "taiwan228"] },
    { id: "mao", years: "1956 – 1976", title: "The campaigns",
      lede: "Under Mao Zedong, waves of political campaigns transformed China — and devoured many of its own people.",
      body: `<p>In 1956–57, in the Hundred Flowers campaign, the party invited criticism. When it came, the Anti-Rightist Campaign that followed persecuted at least 550,000 people by official count, and perhaps one to two million.[6][7]</p>
<p>The Great Leap Forward of 1958 tried to industrialise overnight. Grain was over-collected, harvests exaggerated and reports of starvation suppressed. In the famine of 1959–61, estimates of excess deaths mostly fall between 15 and 46 million.[8]</p>
<p>In 1966 Mao launched the Cultural Revolution, calling on young Red Guards to "bombard the headquarters". Teachers were attacked by their own students, temples and books destroyed, and factions fought pitched battles. Estimates of the dead range from about one to two million.[9] In 1981 the party itself called it the most severe setback since the founding of the People's Republic.[9]</p>`,
      paid: "Villagers above all in the famine; intellectuals, teachers and anyone with the wrong class background in the campaigns.",
      stories: [] },
    { id: "reform", years: "1978 – 1989", title: "Reform and the Beijing Spring",
      lede: "After Mao's death, economic reform opened China — and many people hoped politics would follow.",
      body: `<p>From November 1978 to December 1979, thousands of people put up posters on a wall in Xidan, in central Beijing, criticising the government and calling for democracy: the Democracy Wall.[10] In December 1978 the party launched the economic reforms of "reform and opening up".[11]</p>
<p>In the spring of 1989, students occupied Tiananmen Square, and workers and citizens in Beijing and other cities joined them. On 3–4 June the army cleared the city by force. Estimates of the dead range from several hundred to the low thousands.[13] Parents of the dead, led by Ding Zilin, founded the Tiananmen Mothers in September 1989 to demand that the government change its verdict.[14]</p>`,
      paid: "Those killed on 4 June, and the many imprisoned afterwards. Political reform halted.[11]",
      stories: ["tiananmen"] },
    { id: "rising", years: "1990 – 2012", title: "The great rise — and who pays for it",
      lede: "China became the world's workshop. Its people grew richer, and argued over the cost.",
      body: `<p>According to the World Bank, China's extreme poverty rate fell from 88 percent in 1981 to 0.7 percent in 2015.[12] Hundreds of millions moved from the countryside to work in factories and cities.</p>
<p>Growth also brought land seizures, corruption and pollution, and protests over them. In 2011 the villagers of Wukan in Guangdong drove out their officials over land sold off by local cadres, and briefly won the right to elect their own leaders.</p>`,
      paid: "Villagers whose land was taken; migrant workers in the factories; communities living with polluted air, water and soil.",
      stories: ["wukan"] },
    { id: "now", years: "2012 – today", title: "The limits of dissent",
      lede: "Under Xi Jinping, the space for independent voices has narrowed sharply.",
      body: `<p>In 2015 five young feminists were detained for 37 days for planning to hand out stickers against sexual harassment on public transport.[19] From 2017, an estimated one million or more Uyghurs and other Turkic Muslims in Xinjiang were held without legal process in what the government called "vocational education and training centres". In 2022 the UN human rights office said China's actions there may constitute crimes against humanity; China rejects this and says its policies counter terrorism and extremism.[17]</p>
<p>In Hong Kong in 2019 the largest demonstrations in the city's history began against a bill to allow extradition to mainland China.[15] In June 2020 Beijing imposed a national security law on the city.[16] In November 2022, after a fire in Ürümqi under lockdown killed at least ten people, protesters in many Chinese cities held up blank sheets of paper against the government's zero-COVID policy.[18]</p>`,
      paid: "Uyghurs, Tibetans and other minorities; Hong Kong's democracy movement; lawyers, feminists and anyone who organises independently.",
      stories: [] }
  ],
  memory: `<ul>
  <li>The party's official history praises the revolution and reform, while treating the Great Leap and the Cultural Revolution as mistakes. Public discussion of the famine and of 4 June 1989 is tightly restricted.[8][13]</li>
  <li>Families, writers and independent historians have kept other memories alive, from the Tiananmen Mothers' list of the dead to oral histories of the famine.[14]</li>
  <li>In Taiwan and, until 2020, in Hong Kong, 4 June was openly commemorated every year.</li>
</ul>`,
  debates: `<ul>
  <li><strong>How many died in the famine?</strong> Estimates range from 3.5 to 55 million; most fall between 15 and 46 million. A figure of 30 million is widely accepted in China, but has been questioned by some researchers.[8]</li>
  <li><strong>What explains China's rise?</strong> Some stress the party's planning; others the reforms that let farmers and entrepreneurs act for themselves; others the low-paid labour of migrant workers.[11][12]</li>
  <li><strong>Humiliation as history?</strong> Historians point out that the "century of humiliation" is a powerful idea that has been used for political purposes, as well as a description of real suffering.[1]</li>
  <li><strong>Xinjiang:</strong> some governments and parliaments have called China's policies genocide; the UN human rights office spoke of possible crimes against humanity; the Chinese government denies all such charges.[17]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Century of humiliation'.", "https://en.wikipedia.org/wiki/Century_of_humiliation"],
    ["Wikipedia, 'First Opium War'.", "https://en.wikipedia.org/wiki/First_Opium_War"],
    ["Wikipedia, 'Boxer Rebellion'.", "https://en.wikipedia.org/wiki/Boxer_Rebellion"],
    ["Wikipedia, 'Chinese Communist Revolution'.", "https://en.wikipedia.org/wiki/Chinese_Communist_Revolution"],
    ["Wikipedia, 'Land Reform Movement'.", "https://en.wikipedia.org/wiki/Land_Reform_Movement"],
    ["Wikipedia, 'Hundred Flowers Campaign'.", "https://en.wikipedia.org/wiki/Hundred_Flowers_Campaign"],
    ["Wikipedia, 'Anti-Rightist Campaign'.", "https://en.wikipedia.org/wiki/Anti-Rightist_Campaign"],
    ["Wikipedia, 'Great Chinese Famine'.", "https://en.wikipedia.org/wiki/Great_Chinese_Famine"],
    ["Wikipedia, 'Cultural Revolution'.", "https://en.wikipedia.org/wiki/Cultural_Revolution"],
    ["Wikipedia, 'Democracy Wall'.", "https://en.wikipedia.org/wiki/Democracy_Wall"],
    ["Wikipedia, 'Reform and opening up'.", "https://en.wikipedia.org/wiki/Reform_and_opening_up"],
    ["Wikipedia, 'Poverty in China', citing World Bank figures.", "https://en.wikipedia.org/wiki/Poverty_in_China"],
    ["Wikipedia, '1989 Tiananmen Square protests and massacre'.", "https://en.wikipedia.org/wiki/1989_Tiananmen_Square_protests_and_massacre"],
    ["Wikipedia, 'Tiananmen Mothers'.", "https://en.wikipedia.org/wiki/Tiananmen_Mothers"],
    ["Wikipedia, '2019–2020 Hong Kong protests'.", "https://en.wikipedia.org/wiki/2019%E2%80%932020_Hong_Kong_protests"],
    ["Wikipedia, '2020 Hong Kong national security law'.", "https://en.wikipedia.org/wiki/2020_Hong_Kong_national_security_law"],
    ["Wikipedia, 'Persecution of Uyghurs in China', including the UN human rights office's 2022 assessment.", "https://en.wikipedia.org/wiki/Persecution_of_Uyghurs_in_China"],
    ["Wikipedia, '2022 COVID-19 protests in China'.", "https://en.wikipedia.org/wiki/2022_COVID-19_protests_in_China"],
    ["Wikipedia, 'The Feminist Five'.", "https://en.wikipedia.org/wiki/Feminist_Five"]
  ]
},
/* ================================================================== RUSSIA */
{
  id: "russia", country: "Russia",
  title: "Russia from below",
  teaser: "Cossack rebels and freed serfs, the women who started a revolution, peasants who fought the Bolsheviks, prisoners who struck in the Gulag, eight people on Red Square and the mothers who marched to Grozny: Russia's story, told by those who paid for it.",
  hero: "womensday1917",
  intro: `<p>Russia tells its history as the story of a great power: an empire that defeated Napoleon and Hitler, built the world's first socialist state and sent the first human into space. The sacrifices were enormous, and many of the achievements real. But the record also shows a state that again and again turned its strength on its own people — serfs, peasants, workers, prisoners, dissidents and soldiers — and the people who, again and again, refused to stay silent.</p>`,
  told: [
    ["Victory in the Great Patriotic War.", "The Soviet Union lost about 27 million people in the Second World War, and its victory over Nazi Germany was decisive.[8] But the same state had, a few years earlier, executed 681,692 of its own citizens in two years of the Great Terror.[6]"],
    ["The world's first workers' state.", "In 1917 workers and soldiers formed soviets and overthrew a tsar. Within four years the Bolshevik state was shooting striking sailors at Kronstadt and gassing peasant rebels in Tambov; in 1962 it shot striking workers at Novocherkassk."],
    ["A strong state brings order.", "The record shows order often imposed by force: famine from forced collectivisation, the Gulag, the shelling of parliament in 1993, two wars in Chechnya and mass arrests of anti-war protesters since 2022.[5][7][11][12][15]"]
  ],
  chapters: [
    { id: "rebels", years: "1670 – 1825", title: "Cossacks, serfs and pretenders",
      lede: "In the empire of the tsars, most people were serfs — and the great risings came from the frontier.",
      body: `<p>In 1670 the Cossack Stenka Razin led runaway serfs and the peoples of the Volga against the nobles and officials. A century later Yemelyan Pugachev, claiming to be the murdered Tsar Peter III, raised a vast rebellion of Cossacks, serfs, factory workers and Bashkirs. Both were crushed and executed. In December 1825 liberal army officers, the Decembrists, attempted a coup in St Petersburg and failed.[2]</p>`,
      paid: "Serfs who rose and were punished; the peoples of the Volga and the Urals.",
      stories: ["razin", "pugachev"] },
    { id: "serfs", years: "1861 – 1904", title: "Freedom without land",
      lede: "The serfs were freed in 1861. Many found that freedom came with debt.",
      body: `<p>The Emancipation of 1861 freed more than 23 million people. But household serfs got no land at all, and peasants could only gain land by buying it from their former lords.[1]</p>
<p>In 1874 thousands of young radicals went "to the people", trying to rouse the peasants for revolution. Most villagers were unmoved, and more than a thousand of the students were arrested.</p>`,
      paid: "The freed serfs, who paid for their land for decades.",
      stories: ["narod1874"] },
    { id: "revolution", years: "1905 – 1921", title: "Revolution",
      lede: "In sixteen years the empire went from Bloody Sunday to revolution, civil war and a new dictatorship.",
      body: `<p>In January 1905 troops fired on a peaceful procession of workers in St Petersburg. The revolution that followed forced the tsar to create a parliament, the Duma, and grant a constitution, though both were later undermined.[3] In 1912 the shooting of striking miners at the Lena goldfields set off a new strike wave.</p>
<p>In February 1917 women textile workers in Petrograd walked out on International Women's Day, and within days the monarchy fell. In October the Bolsheviks seized power in Petrograd.[4] They promised peace, land and bread — but in 1921 they crushed the sailors of Kronstadt who demanded free soviets, and the peasants of Tambov who rose against grain requisitions.</p>`,
      paid: "The millions who died in civil war, terror and famine; the workers, sailors and peasants who found the revolution turned against them.",
      stories: ["bloodysunday1905", "lena1912", "womensday1917", "kronstadt", "tambov1920"] },
    { id: "terror", years: "1929 – 1953", title: "Famine, terror and war",
      lede: "Under Stalin the Soviet Union industrialised at enormous speed — and at an enormous human cost.",
      body: `<p>Forced collectivisation of agriculture and grain procurement caused the famine of 1930–33, in which an estimated 5.7 to 8.7 million people died, in Ukraine, Kazakhstan, the Volga and elsewhere.[5] In the Great Terror of 1937–38 official figures record 681,692 executions.[6] About 18 million prisoners passed through the Gulag's camps and colonies between 1930 and 1953, and roughly 1.5 to 1.7 million died there or soon after release.[7]</p>
<p>In the Second World War the Soviet Union lost about 27 million people, soldiers and civilians.[8] In 1953, after Stalin's death, more than 16,000 prisoners at Norilsk went on strike.</p>`,
      paid: "Peasants, above all in Ukraine and Kazakhstan; national minorities deported in their entirety; millions of prisoners; the Khanty of Kazym, who rose in 1933.",
      stories: ["kazym", "norilsk1953"] },
    { id: "thaw", years: "1953 – 1985", title: "Thaw and dissent",
      lede: "After Stalin, the terror ended — but the one-party state remained.",
      body: `<p>In 1956 Nikita Khrushchev denounced Stalin in his "Secret Speech", and censorship eased for a time.[9] But in 1962 troops fired on striking workers at Novocherkassk, and the shooting was kept secret for decades. In 1968, when Soviet tanks crushed the Prague Spring, eight people sat down on Red Square in protest; all were punished.</p>`,
      paid: "Strikers, dissidents and believers, sent to camps, exile and psychiatric hospitals.",
      stories: ["novocherkassk", "redsquare1968"] },
    { id: "collapse", years: "1985 – 1999", title: "Collapse and the 1990s",
      lede: "Openness let people speak — and the Soviet Union came apart.",
      body: `<p>In 1989 some 400,000 coal miners went on strike, the largest strike in Soviet history. Soldiers' mothers organised to protect their sons. On 26 December 1991 the Soviet Union was dissolved.[10]</p>
<p>The new Russia was born in turmoil. In October 1993 President Boris Yeltsin used the army to shell the parliament building and arrest the deputies who opposed him.[11] In 1994 he sent the army into Chechnya; thousands of Chechen civilians were killed in bombing and street fighting.[12]</p>`,
      paid: "The millions impoverished in the economic collapse of the 1990s; the people of Chechnya; conscript soldiers.",
      stories: ["miners1989", "soldiersmothers"] },
    { id: "now", years: "2000 – today", title: "Protest under Putin",
      lede: "As power has been concentrated, protest has become ever more dangerous.",
      body: `<p>In December 2011, claims of fraud in parliamentary elections brought some of the largest protests in Moscow since the 1990s.[13] Memorial, the society founded to record the crimes of the Soviet era, was ordered dissolved in Russia in early 2022, and later that year was awarded the Nobel Peace Prize.[14]</p>
<p>After Russia's full-scale invasion of Ukraine on 24 February 2022, anti-war protests broke out across the country. According to the human rights group OVD-Info, at least 14,906 people were detained in the first three weeks; after the mobilisation of reservists in September, more than 2,000 were detained in days.[15]</p>`,
      paid: "Protesters, journalists and human rights defenders; the people of Ukraine; conscripts and their families.",
      stories: [] }
  ],
  memory: `<ul>
  <li>Victory Day, 9 May, is Russia's most important national holiday, and the war dead are honoured in every town.[8]</li>
  <li>Memorial spent three decades collecting the names of the victims of Soviet repression. Its closure in Russia in 2022 left that work to its members abroad and to individual families.[14]</li>
  <li>Many of the protests on this site — Kronstadt, Tambov, Novocherkassk, Norilsk — were hidden for decades and became widely known only after 1991.</li>
</ul>`,
  debates: `<ul>
  <li><strong>Revolution or coup?</strong> Soviet history called October 1917 the Great October Socialist Revolution; others call it a Bolshevik coup. Many historians stress the revolution from below — in factories, villages and the army — that the Bolsheviks rode and then controlled.[4]</li>
  <li><strong>The famine of 1932–33:</strong> Ukraine and many other countries recognise the famine in Ukraine, the Holodomor, as a genocide; others see it as a crime of collectivisation that struck many regions, including Kazakhstan, the Volga and the North Caucasus.[5]</li>
  <li><strong>How many died?</strong> Figures for the Terror, the Gulag and the war are still debated as archives open and close.[6][7][8]</li>
  <li><strong>Stalin today:</strong> Russians remain divided over whether Stalin should be remembered first as a war leader or as the author of the terror.</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Emancipation reform of 1861'.", "https://en.wikipedia.org/wiki/Emancipation_reform_of_1861"],
    ["Wikipedia, 'Decembrist revolt'.", "https://en.wikipedia.org/wiki/Decembrist_revolt"],
    ["Wikipedia, 'Russian Revolution of 1905'.", "https://en.wikipedia.org/wiki/Russian_Revolution_of_1905"],
    ["Wikipedia, 'October Revolution'.", "https://en.wikipedia.org/wiki/October_Revolution"],
    ["Wikipedia, 'Soviet famine of 1930–1933'.", "https://en.wikipedia.org/wiki/Soviet_famine_of_1930%E2%80%931933"],
    ["Wikipedia, 'Great Purge', on the number executed.", "https://en.wikipedia.org/wiki/Great_Purge"],
    ["Wikipedia, 'Gulag'.", "https://en.wikipedia.org/wiki/Gulag"],
    ["Wikipedia, 'World War II casualties of the Soviet Union'.", "https://en.wikipedia.org/wiki/World_War_II_casualties_of_the_Soviet_Union"],
    ["Wikipedia, 'Khrushchev thaw'.", "https://en.wikipedia.org/wiki/Khrushchev_thaw"],
    ["Wikipedia, 'Dissolution of the Soviet Union'.", "https://en.wikipedia.org/wiki/Dissolution_of_the_Soviet_Union"],
    ["Wikipedia, '1993 Russian constitutional crisis'.", "https://en.wikipedia.org/wiki/1993_Russian_constitutional_crisis"],
    ["Wikipedia, 'First Chechen War'.", "https://en.wikipedia.org/wiki/First_Chechen_War"],
    ["Wikipedia, '2011–2013 Russian protests'.", "https://en.wikipedia.org/wiki/2011%E2%80%932013_Russian_protests"],
    ["Wikipedia, 'Memorial (society)'.", "https://en.wikipedia.org/wiki/Memorial_(society)"],
    ["Wikipedia, 'Anti-war protests in Russia (2022–present)', citing OVD-Info.", "https://en.wikipedia.org/wiki/Anti-war_protests_in_Russia_(2022%E2%80%93present)"]
  ]
}
];
