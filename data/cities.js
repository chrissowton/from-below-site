/* Radical cities — written 7 December 2026.
   Each city page gathers every story within `r` km of the centre (plus any listed in `extra`), and adds an introduction,
   a walking route, places to visit today and a note for teachers. Coordinates of walk stops are for the places named
   (memorials, buildings, squares), checked against maps; they are approximate to within a few tens of metres.
   Sources are listed for facts in the introductions, walks and places that are not already in the stories. */
window.CITIES = [
{
  id: "london", name: "London", country: "United Kingdom", lat: 51.507, lon: -0.128, r: 30,
  title: "Radical London", heroStory: "cablestreet",
  teaser: "Five centuries of rebels in one city — from Jack Cade's peasants at Blackheath to the matchwomen of Bow, the dockers, the suffragettes, Cable Street, Grunwick and Brixton.",
  intro: `<p>London has always been where protest came to be seen: to Parliament, to Trafalgar Square, to the doors of the powerful. But much of its radical history was made far from Westminster — in the docks, factories and terraced streets of the East End and south London, by people whose names rarely made the history books.</p>
<p>The city's stories fall into rough waves. The 1640s brought the Putney Debates and the Diggers. The 19th century brought the Chartists on Kennington Common and the great strikes of the matchwomen and dockers, which helped build the modern trade unions. The 20th century brought the suffragettes, Cable Street, rent strikes, and a new generation of Black, gay and disabled Londoners who organised for themselves. The record has its silences too: much of what is here was won after defeats, and many who took part are known only by the police reports written about them.</p>`,
  walks: [
    { title: "The East End: matches, docks and Cable Street", time: "Half a day, or 2 hours using the DLR between stops", dist: "About 8 km",
      stops: [
        { name: "Gardiner's Corner, Aldgate East", lat: 51.5154, lon: -0.0717, story: "cablestreet", note: "Where tens of thousands blocked the way of Mosley's Blackshirts on 4 October 1936." },
        { name: "The Cable Street mural, St George's Town Hall", lat: 51.5110, lon: -0.0553, story: "cablestreet", note: "The great mural of the battle, begun in 1976 and finished in 1983, on the side of the old town hall." },
        { name: "West India Quay and the Museum of London Docklands", lat: 51.5075, lon: -0.0235, story: "dockstrike1889", note: "The 1889 dock strike began in the West India Docks. The museum tells the story of the port and its workers." },
        { name: "The Bryant & May factory, Bow", lat: 51.5310, lon: -0.0210, story: "matchwomen", note: "Now flats called the Bow Quarter. In 1888 the matchwomen walked out from here." }
      ] },
    { title: "Westminster to Brixton: votes, marches and uprisings", time: "About 3 hours", dist: "About 6 km",
      stops: [
        { name: "Trafalgar Square", lat: 51.5080, lon: -0.1281, story: "polltax1990", note: "The great rallying point: the Blind March of 1920, the first Pride in 1972, anti-apartheid vigils and the poll tax riot of 1990 all came here." },
        { name: "Parliament Square", lat: 51.5005, lon: -0.1265, story: "suffragettes", note: "Where suffragettes tried again and again to reach Parliament, and where disabled activists chained themselves in the 1990s." },
        { name: "Emmeline Pankhurst's statue, Victoria Tower Gardens", lat: 51.4968, lon: -0.1255, story: "suffragettes", note: "Put up in 1930, two years after women won the vote on equal terms with men." },
        { name: "Kennington Park (once Kennington Common)", lat: 51.4840, lon: -0.1110, story: "kennington1848", note: "Where the Chartists gathered in April 1848 to present their great petition." },
        { name: "Railton Road, Brixton", lat: 51.4613, lon: -0.1116, story: "brixton1981", note: "The heart of the uprising of April 1981. Nearby, the Black Cultural Archives on Windrush Square." }
      ] }
  ],
  visit: [
    { name: "Bishopsgate Institute", note: "A library and archive of protest, the labour movement and London's radical history, near Liverpool Street.", url: "https://www.bishopsgate.org.uk/" },
    { name: "Marx Memorial Library, Clerkenwell Green", note: "A library of working-class history in an 18th-century building where Lenin once worked.", url: "https://www.marx-memorial-library.org.uk/" },
    { name: "Museum of London Docklands", note: "The story of the port, the dockers and the 1889 strike.", story: "dockstrike1889" },
    { name: "The Cable Street mural", note: "On the wall of St George's Town Hall, Cable Street.", story: "cablestreet" },
    { name: "Black Cultural Archives, Brixton", note: "The national heritage centre for Black British history, on Windrush Square.", url: "https://blackculturalarchives.org/" },
    { name: "The Women's Library, London School of Economics", note: "The largest library of women's history in Europe, including suffrage collections.", story: "suffragettes" }
  ],
  teach: "London has stories for almost every period of the history curriculum. The East End walk works well for a Key Stage 3 or GCSE trip on industrial Britain and the rise of the labour movement, or on fascism and anti-fascism in the 1930s. Westminster to Brixton suits the struggle for the vote and the history of migration and policing.",
  sources: [
    ["Wikipedia, 'Cable Street mural'.", "https://en.wikipedia.org/wiki/Cable_Street_mural"],
    ["Wikipedia, 'Emmeline Pankhurst Memorial'.", "https://en.wikipedia.org/wiki/Emmeline_Pankhurst_Memorial"],
    ["Wikipedia, 'Bow Quarter'.", "https://en.wikipedia.org/wiki/Bow_Quarter"],
    ["Wikipedia, 'Marx Memorial Library'.", "https://en.wikipedia.org/wiki/Marx_Memorial_Library"]
  ]
},
{
  id: "paris", name: "Paris", country: "France", lat: 48.857, lon: 2.352, r: 25,
  title: "Radical Paris", heroStory: "commune",
  teaser: "The city of barricades: 1789, 1848, the Commune of 1871, May 1968 — and the gilets jaunes on the Champs-Élysées.",
  intro: `<p>No city is more associated with revolution than Paris. Again and again, its people built barricades across narrow streets and changed the course of French — and world — history: the fall of the Bastille in 1789, the women's march on Versailles, the revolution of February 1848 and the bloody June Days that followed, and the Paris Commune of 1871, when workers ran the city for 72 days before it was crushed.</p>
<p>The city itself was rebuilt partly to stop it happening again: in the 1850s and 1860s Baron Haussmann drove wide boulevards through the old working-class districts, harder to barricade and easier for troops to cross. Revolt came anyway — the students and workers of May 1968, and the gilets jaunes of 2018. The Paris stories are full of argument too: about violence, about who the revolutions were for, and about who paid when they failed.</p>`,
  walks: [
    { title: "Barricades: from the Sorbonne to the Wall of the Communards", time: "About 3 hours", dist: "About 6 km",
      stops: [
        { name: "The Sorbonne and the Latin Quarter", lat: 48.8488, lon: 2.3430, story: "may68", note: "Where the student revolt of May 1968 came to a head, with barricades in the rue Gay-Lussac on the night of 10 May." },
        { name: "Hôtel de Ville", lat: 48.8565, lon: 2.3525, story: "paris1848", note: "Paris's city hall, where the Second Republic was proclaimed in 1848 and the Commune was declared in 1871. It was burned in the last days of the Commune." },
        { name: "Place de la Bastille", lat: 48.8532, lon: 2.3692, story: "bastille1789", note: "Nothing is left of the fortress. The July Column honours those who died in the revolutions of 1830 and 1848." },
        { name: "The Wall of the Communards, Père Lachaise", lat: 48.8590, lon: 2.3990, story: "commune", note: "Where 147 Communards were shot on 28 May 1871, in the last days of the Bloody Week." }
      ] }
  ],
  visit: [
    { name: "Musée Carnavalet", note: "The museum of the history of Paris, with rooms on the Revolution and the Commune.", url: "https://www.carnavalet.paris.fr/" },
    { name: "Mur des Fédérés, Père Lachaise cemetery", note: "A place of pilgrimage for the left every May.", story: "commune" },
    { name: "Palace of Versailles", note: "Where the women of Paris marched in October 1789 and brought the king back to the city.", story: "versailles" }
  ],
  teach: "Paris is the obvious place to teach the French Revolution and the revolutions of 1848 side by side. Ask students to compare the barricades of 1830, 1848, 1871 and 1968: who built them, what they wanted, and why Haussmann's boulevards did not stop them.",
  sources: [
    ["Wikipedia, 'Communards' Wall'.", "https://en.wikipedia.org/wiki/Communards%27_Wall"],
    ["Wikipedia, 'Haussmann's renovation of Paris'.", "https://en.wikipedia.org/wiki/Haussmann%27s_renovation_of_Paris"],
    ["Wikipedia, 'July Column'.", "https://en.wikipedia.org/wiki/July_Column"]
  ]
},
{
  id: "newyork", name: "New York", country: "United States", lat: 40.71, lon: -74.0, r: 30,
  title: "Radical New York", heroStory: "stonewall",
  teaser: "From a printer's trial in 1735 to the Triangle fire, Stonewall, ACT UP and Occupy Wall Street — in a few square miles of Manhattan.",
  intro: `<p>New York's radical history is packed into a remarkably small area of lower Manhattan. Here a jury acquitted the printer John Peter Zenger in 1735, a landmark for the freedom of the press. A century and a half later the Lower East Side and Greenwich Village were crowded with immigrant workers, and in 1909 young women garment workers led the Uprising of the 20,000 — followed in 1911 by the Triangle fire, which changed America's labour laws.</p>
<p>Greenwich Village was also where, in June 1969, the patrons of the Stonewall Inn fought back against a police raid, and where, in 1987, ACT UP was founded to fight the AIDS crisis. In 2011 Occupy Wall Street camped a few streets from the stock exchange. Beyond Manhattan, in the Bronx, the tenants of Co-op City held one of the largest rent strikes in American history.</p>`,
  walks: [
    { title: "Lower Manhattan to the Village", time: "About 2½ hours", dist: "About 4.5 km",
      stops: [
        { name: "Federal Hall, Wall Street", lat: 40.7073, lon: -74.0103, story: "zenger1735", note: "On the site of New York's old City Hall, where Zenger was tried in 1735." },
        { name: "Zuccotti Park", lat: 40.7094, lon: -74.0111, story: "occupy2011", note: "Where Occupy Wall Street camped for 59 days in 2011." },
        { name: "The Brown Building (the Asch Building), Washington Place", lat: 40.7302, lon: -73.9955, story: "triangle1911", note: "The Triangle factory was on the top three floors. A memorial with the names of the 146 dead was unveiled here in 2023." },
        { name: "The Stonewall Inn, Christopher Street", lat: 40.7338, lon: -74.0021, story: "stonewall", note: "The bar and Christopher Park opposite are now the Stonewall National Monument." },
        { name: "The LGBT Community Center, West 13th Street", lat: 40.7381, lon: -74.0010, story: "actup", note: "Where ACT UP held its first meeting in March 1987." }
      ] }
  ],
  visit: [
    { name: "Stonewall National Monument", note: "The first US national monument to LGBTQ history, created in 2016.", story: "stonewall" },
    { name: "Triangle Fire Memorial", note: "On the corner of Washington Place and Greene Street.", story: "triangle1911" },
    { name: "Tamiment Library, New York University", note: "One of the great archives of American labour and radical history.", url: "https://library.nyu.edu/locations/tamiment-library/" }
  ],
  teach: "The walk links three big themes of American history: freedom of speech, workers' rights and the fight for LGBTQ equality. The Triangle fire is a strong case study for how disasters — and protest — change the law.",
  sources: [
    ["Wikipedia, 'Federal Hall'.", "https://en.wikipedia.org/wiki/Federal_Hall"],
    ["Wikipedia, 'Stonewall National Monument'.", "https://en.wikipedia.org/wiki/Stonewall_National_Monument"],
    ["Wikipedia, 'Brown Building (Manhattan)'.", "https://en.wikipedia.org/wiki/Brown_Building_(Manhattan)"]
  ]
},
{
  id: "glasgow", name: "Glasgow", country: "United Kingdom", lat: 55.86, lon: -4.25, r: 25,
  title: "Radical Glasgow", heroStory: "georgesquare1919",
  teaser: "From the Calton weavers shot in 1787, through 'Red Clydeside' and the rent strikes, to the shipyard work-in of 1971 and the neighbours of Kenmure Street.",
  intro: `<p>In the years around the First World War, Glasgow and the shipyards and factories of the Clyde became known as "Red Clydeside". The city was crowded and its housing among the worst in Europe. When landlords raised rents in 1915, while men were away at war, working-class women in Govan and Partick led a rent strike that forced the government to freeze rents across Britain.</p>
<p>Women from the same streets marched for peace in 1916. In January 1919 a strike for a 40-hour week ended in the Battle of George Square, and the government — fearing revolution — sent troops and tanks into the city. Glasgow's radicals went on to shape British politics for decades, though historians still argue about how close to revolution the city really came.</p>
<p>The story runs both earlier and later. In 1787 soldiers shot six striking weavers in Calton, and in 1820 the city was at the heart of the Radical War. In 1971 shipyard workers took over the yards of Upper Clyde Shipbuilders rather than see them closed, and in 2021 hundreds of neighbours in Pollokshields surrounded an immigration van until the two men inside were freed.</p>`,
  walks: [
    { title: "From George Square to Govan", time: "About 2½ hours, using the Subway to Govan", dist: "About 6 km",
      stops: [
        { name: "George Square", lat: 55.8612, lon: -4.2502, story: "georgesquare1919", note: "Where police charged the strikers on 31 January 1919." },
        { name: "Calton Burial Ground, Abercromby Street", lat: 55.8540, lon: -4.2318, story: "calton1787", note: "Founded by the Calton weavers in 1787. Three of the weavers shot in Duke Street that September are buried here." },
        { name: "Glasgow Green and the People's Palace", lat: 55.8513, lon: -4.2368, story: "peacecrusade1916", note: "The city's meeting ground for protests for two centuries. The People's Palace museum tells the history of the city's people." },
        { name: "The Fairfield yard, Govan Road", lat: 55.8636, lon: -4.3048, story: "ucs1971", note: "One of the yards occupied in the Upper Clyde Shipbuilders work-in of 1971–72. The old Fairfield offices are now a heritage centre." },
        { name: "Mary Barbour's statue, Govan Cross", lat: 55.8622, lon: -4.3117, story: "glasgow", note: "Unveiled in 2018, the statue of the leader of the rent strike shows her leading a crowd of tenants." }
      ] }
  ],
  visit: [
    { name: "The People's Palace, Glasgow Green", note: "Glasgow's museum of social history, with collections on Red Clydeside.", url: "https://www.glasgowlife.org.uk/museums/venues/peoples-palace-and-winter-gardens" },
    { name: "Mary Barbour statue, Govan", note: "Paid for by public donations and unveiled on International Women's Day 2018.", story: "glasgow" }
  ],
  teach: "The Glasgow rent strike is an excellent case study of women's activism in the First World War, and of protest that won a change in national law. George Square can be used to ask how close Britain came to revolution in 1919.",
  sources: [
    ["Wikipedia, 'Red Clydeside'.", "https://en.wikipedia.org/wiki/Red_Clydeside"],
    ["Wikipedia, 'Mary Barbour'.", "https://en.wikipedia.org/wiki/Mary_Barbour"],
    ["Wikipedia, 'People's Palace, Glasgow'.", "https://en.wikipedia.org/wiki/People%27s_Palace,_Glasgow"]
  ]
},
{
  id: "manchester", name: "Manchester", country: "United Kingdom", lat: 53.48, lon: -2.24, r: 20, extra: ["suffragettes"],
  title: "Radical Manchester", heroStory: "peterloo",
  teaser: "The first industrial city: the Blanketeers, Peterloo, the 1842 general strike, the cotton workers who backed Lincoln, the suffragettes and the Pan-African Congress of 1945.",
  intro: `<p>Manchester was the world's first industrial city, and its cotton mills made it the birthplace of new kinds of protest. In 1817 unemployed weavers set out to march to London with blankets on their backs. Two years later, on St Peter's Field, cavalry charged a peaceful crowd of some 60,000 people demanding the vote, killing at least 15 — the Peterloo Massacre.</p>
<p>In 1903 Emmeline Pankhurst founded the Women's Social and Political Union in her home on Nelson Street, starting the militant suffragette campaign. In 1842 the city was at the centre of a great general strike, and on New Year's Eve 1862 cotton workers, thrown out of work by the American Civil War, wrote to Abraham Lincoln to support the fight against slavery. In 1945 the Fifth Pan-African Congress met in a town hall on Grosvenor Street, with future leaders of Ghana, Kenya and Malawi among the delegates. And in 1988 Manchester saw one of the largest demonstrations against Section 28, the law banning the "promotion" of homosexuality. The city's People's History Museum is now Britain's national museum of democracy.</p>`,
  walks: [
    { title: "From Peterloo to the Pankhurst Centre", time: "About 2½ hours (with a short bus ride)", dist: "About 4.5 km",
      stops: [
        { name: "People's History Museum", lat: 53.4817, lon: -2.2532, note: "The national museum of democracy, with the world's largest collection of trade union and protest banners." },
        { name: "Lincoln Square", lat: 53.4806, lon: -2.2464, story: "lincoln1862", note: "Abraham Lincoln's statue, with words from the Manchester workers' letter of 1862 and Lincoln's reply." },
        { name: "The Peterloo Memorial, Windmill Street", lat: 53.4772, lon: -2.2470, story: "peterloo", note: "Unveiled in 2019 for the 200th anniversary, near where the crowd gathered on St Peter's Field." },
        { name: "The Free Trade Hall, Peter Street", lat: 53.4778, lon: -2.2475, story: "lincoln1862", note: "Built on the site of Peterloo. Here, on New Year's Eve 1862, working people voted to back Lincoln against slavery. It is now a hotel." },
        { name: "Emmeline Pankhurst's statue, St Peter's Square", lat: 53.4778, lon: -2.2433, story: "suffragettes", note: "'Rise Up, Women', unveiled in 2018." },
        { name: "Albert Square", lat: 53.4794, lon: -2.2453, story: "section28", note: "Where thousands rallied against Section 28 in February 1988." },
        { name: "Chorlton-on-Medlock Town Hall, Grosvenor Street", lat: 53.4703, lon: -2.2387, story: "panafrican1945", note: "The Fifth Pan-African Congress met here in October 1945. Only the front survives; look for the plaques." },
        { name: "The Pankhurst Centre, Nelson Street", lat: 53.4613, lon: -2.2290, story: "suffragettes", note: "Emmeline Pankhurst's home, where the WSPU was founded in 1903. Now a women's centre and museum." }
      ] }
  ],
  visit: [
    { name: "People's History Museum", note: "Britain's national museum of democracy.", url: "https://phm.org.uk/" },
    { name: "The Pankhurst Centre", note: "Emmeline Pankhurst's former home.", story: "suffragettes" },
    { name: "Working Class Movement Library, Salford", note: "A library of radical and labour history.", url: "https://www.wcml.org.uk/" }
  ],
  teach: "Manchester is ideal for teaching the long struggle for the vote, from Peterloo in 1819 to the suffragettes a century later. The People's History Museum runs sessions for schools.",
  sources: [
    ["Wikipedia, 'Peterloo Memorial'.", "https://en.wikipedia.org/wiki/Peterloo_Memorial"],
    ["Wikipedia, 'Pankhurst Centre'.", "https://en.wikipedia.org/wiki/Pankhurst_Centre"],
    ["Wikipedia, 'People's History Museum'.", "https://en.wikipedia.org/wiki/People%27s_History_Museum"]
  ]
},
{
  id: "santiago", name: "Santiago", country: "Chile", lat: -33.45, lon: -70.67, r: 30,
  title: "Radical Santiago", heroStory: "chile2019",
  teaser: "Land seizures, the arpilleras sewn under dictatorship, the vote that ended Pinochet, and the school students who led the protests of 2006 and 2019.",
  intro: `<p>Santiago's radical history runs through its poor neighbourhoods as much as its grand squares. In 1957 homeless families seized land on the city's southern edge and built La Victoria. After the military coup of 1973, the city became a place of terror — and of quiet resistance, as women in the shantytowns sewed arpilleras telling of their disappeared relatives.</p>
<p>In 1988 Chileans voted No to Pinochet. But the dictatorship's constitution and economic model survived, and Santiago's school students led the next waves of protest: the Penguin Revolution of 2006 and the estallido social of 2019, which brought more than a million people to the square they renamed Plaza Dignidad.</p>`,
  walks: [
    { title: "From Plaza Dignidad to the Museum of Memory", time: "About 2½ hours, with the metro for the last stop", dist: "About 6 km",
      stops: [
        { name: "Plaza Baquedano ('Plaza Dignidad')", lat: -33.4372, lon: -70.6345, story: "chile2019", note: "The centre of the protests of 2019, renamed Plaza Dignidad by the protesters." },
        { name: "Instituto Nacional", lat: -33.4447, lon: -70.6496, story: "penguins2006", note: "One of the secondary schools at the heart of the student protests of 2006 and after." },
        { name: "La Moneda Palace", lat: -33.4430, lon: -70.6537, story: "chile1988", note: "The presidential palace, bombed during the coup of 11 September 1973." },
        { name: "Museum of Memory and Human Rights", lat: -33.4398, lon: -70.6797, story: "arpilleras", note: "Opened in 2010, it tells the story of the dictatorship and its victims, and holds arpilleras." }
      ] }
  ],
  visit: [
    { name: "Museum of Memory and Human Rights", note: "The national museum of the dictatorship and its victims.", url: "https://web.museodelamemoria.cl/" },
    { name: "Londres 38", note: "A former secret police detention centre in the city centre, now a place of memory.", url: "https://www.londres38.cl/" },
    { name: "Villa Grimaldi Peace Park", note: "The site of the regime's largest torture centre, in the east of the city." },
    { name: "La Victoria", note: "The neighbourhood built by the land seizure of 1957, famous for its murals.", story: "lavictoria1957" }
  ],
  teach: "Santiago's stories cover dictatorship and democracy, memory and human rights, and the power of young people. The arpilleras are a powerful way into how people resist when open protest is impossible.",
  sources: [
    ["Wikipedia, 'Museum of Memory and Human Rights'.", "https://en.wikipedia.org/wiki/Museum_of_Memory_and_Human_Rights"],
    ["Wikipedia, 'Londres 38'.", "https://en.wikipedia.org/wiki/Londres_38"],
    ["Wikipedia, 'Villa Grimaldi'.", "https://en.wikipedia.org/wiki/Villa_Grimaldi"]
  ]
},
{
  id: "istanbul", name: "Istanbul", country: "Turkey", lat: 41.01, lon: 28.98, r: 40,
  title: "Radical Istanbul", heroStory: "gezi",
  teaser: "A janissary's revolt, the great workers' resistance of 1970, Bloody May Day 1977, the Saturday Mothers and Gezi Park — around one square.",
  intro: `<p>Istanbul's protest history keeps coming back to one place: Taksim Square and the streets around it. In 1977 more than half a million people gathered there for May Day, and dozens died when shots were fired and the crowd stampeded. In 2013 a protest to save the trees of Gezi Park, beside the square, grew into the largest wave of protest in modern Turkish history.</p>
<p>Down İstiklal Avenue, at Galatasaray Square, the Saturday Mothers have gathered since 1995 with photographs of relatives who disappeared in custody. Further back, the workers of 1970 brought the city's industry to a standstill, and in 1730 a revolt led by a former janissary, Patrona Halil, overthrew a sultan. Since Gezi, protest in Taksim has often been banned.</p>`,
  walks: [
    { title: "Taksim to Galatasaray", time: "About 1 hour", dist: "About 1.5 km",
      stops: [
        { name: "Taksim Square", lat: 41.0370, lon: 28.9850, story: "taksim1977", note: "Where the May Day rally of 1977 ended in massacre." },
        { name: "Kazancı Yokuşu", lat: 41.0352, lon: 28.9893, story: "taksim1977", note: "The steep street below the square where many of the 1977 victims were crushed. People gather here every May Day." },
        { name: "Gezi Park", lat: 41.0386, lon: 28.9870, story: "gezi", note: "The park whose trees sparked the protests of 2013." },
        { name: "Galatasaray Square", lat: 41.0335, lon: 28.9775, story: "saturdaymothers", note: "Where the Saturday Mothers have held their vigil, when allowed, since 1995." }
      ] }
  ],
  visit: [
    { name: "Galatasaray Square on a Saturday", note: "The Saturday Mothers' vigil has often been banned or broken up by police; check before you go.", story: "saturdaymothers" }
  ],
  teach: "Istanbul shows how a single public square can carry layers of memory, and how governments try to control who may gather there.",
  sources: [
    ["Wikipedia, 'Taksim Square'.", "https://en.wikipedia.org/wiki/Taksim_Square"],
    ["Wikipedia, '1977 Taksim Square massacre'.", "https://en.wikipedia.org/wiki/1977_Taksim_Square_massacre"]
  ]
},
{
  id: "seoul", name: "Seoul", country: "South Korea", lat: 37.57, lon: 126.98, r: 30,
  title: "Radical Seoul", heroStory: "candlelight2016",
  teaser: "From the March First Movement of 1919 to Jeon Tae-il's sacrifice, the June Struggle of 1987 and the candlelight protests that removed a president.",
  intro: `<p>Modern Korean democracy was made in the streets of central Seoul. On 1 March 1919, under Japanese rule, a declaration of independence was read in Tapgol Park, starting a movement that spread across the country. In 1970 a young garment worker, Jeon Tae-il, set himself alight at the Peace Market in protest at sweatshop conditions; his death helped start South Korea's labour movement.</p>
<p>In June 1987 students and office workers filled the streets until the military government agreed to direct presidential elections. And in the winter of 2016–17 millions gathered with candles in Gwanghwamun Square, week after week, until President Park Geun-hye was impeached and removed — without a single death.</p>`,
  walks: [
    { title: "Gwanghwamun to the Peace Market", time: "About 2½ hours", dist: "About 5 km",
      stops: [
        { name: "Gwanghwamun Square", lat: 37.5720, lon: 126.9769, story: "candlelight2016", note: "The centre of the candlelight protests of 2016–17." },
        { name: "Tapgol Park", lat: 37.5710, lon: 126.9882, story: "march1", note: "Where the declaration of independence was read on 1 March 1919." },
        { name: "Myeongdong Cathedral", lat: 37.5633, lon: 126.9873, story: "june1987", note: "Students took refuge here during the June Struggle of 1987, and the church protected them." },
        { name: "Jeon Tae-il's statue, Cheonggyecheon stream", lat: 37.5690, lon: 127.0055, story: "jeon1970", note: "On the bridge renamed after him, beside the Peace Market where he worked." }
      ] }
  ],
  visit: [
    { name: "Seodaemun Prison History Hall", note: "The prison where Japanese rulers held independence activists, including Yu Gwan-sun, who died there after the March First Movement.", story: "march1" },
    { name: "National Museum of Korean Contemporary History", note: "On Gwanghwamun Square, telling the story of modern Korea.", url: "https://www.much.go.kr/en/" }
  ],
  teach: "Seoul's stories trace how a country moved from colonial rule and dictatorship to democracy — and how workers, students and ordinary citizens drove each step.",
  sources: [
    ["Wikipedia, 'Seodaemun Prison'.", "https://en.wikipedia.org/wiki/Seodaemun_Prison"],
    ["Wikipedia, 'Myeongdong Cathedral'.", "https://en.wikipedia.org/wiki/Myeongdong_Cathedral"],
    ["Wikipedia, 'Jeon Tae-il'.", "https://en.wikipedia.org/wiki/Jeon_Tae-il"]
  ]
},
{
  id: "buenosaires", name: "Buenos Aires", country: "Argentina", lat: -34.60, lon: -58.38, r: 30,
  title: "Radical Buenos Aires", heroStory: "plazademayo",
  teaser: "Tenants with brooms in 1907, the Mothers of the Plaza de Mayo walking under dictatorship, and Ni Una Menos filling the streets in 2015.",
  intro: `<p>In 1907 the tenants of Buenos Aires's crowded conventillos — tenement houses, many of them full of immigrant families — went on rent strike. Women and children swept landlords' agents away with brooms in what became known as the March of the Brooms.</p>
<p>Seventy years later, under the military dictatorship, which human rights groups estimate disappeared some 30,000 people, a group of mothers began walking in circles in front of the presidential palace every Thursday, wearing white headscarves, to ask where their children were. The Mothers of the Plaza de Mayo are still there. In 2015 the Ni Una Menos movement against violence against women began here and spread across Latin America.</p>`,
  walks: [
    { title: "From the Plaza de Mayo to La Boca", time: "About 2 hours, with a bus to La Boca", dist: "About 5 km",
      stops: [
        { name: "Plaza de Mayo", lat: -34.6083, lon: -58.3712, story: "plazademayo", note: "The white headscarves are painted on the paving where the Mothers walk each Thursday afternoon." },
        { name: "Congress Square", lat: -34.6098, lon: -58.3925, story: "niunamenos2015", note: "Where hundreds of thousands gathered for the first Ni Una Menos march on 3 June 2015." },
        { name: "La Boca", lat: -34.6345, lon: -58.3631, story: "tenants1907", note: "The old port district, home to many of the conventillos where the tenants' strike of 1907 began." }
      ] }
  ],
  visit: [
    { name: "ESMA Museum and Site of Memory", note: "The former naval school, the dictatorship's largest secret detention centre, now a museum and a UNESCO World Heritage Site.", url: "https://www.museositioesma.gob.ar/" },
    { name: "The Thursday march, Plaza de Mayo", note: "The Mothers still walk every Thursday afternoon.", story: "plazademayo" }
  ],
  teach: "Buenos Aires shows how protest can take very different forms — a rent strike, a silent weekly walk, a mass movement on social media — and how women led all three.",
  sources: [
    ["Wikipedia, 'ESMA Museum and Site of Memory'.", "https://en.wikipedia.org/wiki/ESMA_Museum_and_Site_of_Memory"],
    ["Wikipedia, 'Conventillo'.", "https://en.wikipedia.org/wiki/Conventillo"]
  ]
},
{
  id: "berlin", name: "Berlin", country: "Germany", lat: 52.52, lon: 13.40, r: 30,
  title: "Radical Berlin", heroStory: "berlin1848",
  teaser: "Barricades in 1848, the world's first gay rights organisation, the Spartacists, the women of Rosenstrasse and the uprising of 17 June 1953.",
  intro: `<p>Berlin has been the capital of a kingdom, an empire, a republic, a dictatorship and a divided country — and at every stage its people pushed back. In March 1848 Berliners built barricades and forced the King of Prussia to bow before the dead. In 1897 Magnus Hirschfeld and others founded the Scientific-Humanitarian Committee, the world's first organisation to campaign for gay rights.</p>
<p>In January 1919 the city's revolutionaries rose against the new republic and were crushed. In 1943, at the height of Nazi terror, non-Jewish women stood in Rosenstrasse until their Jewish husbands were released. And on 17 June 1953 building workers in East Berlin began an uprising against the communist government. Berlin's memorials to all of these are scattered across both halves of the once-divided city.</p>`,
  walks: [
    { title: "From the Stalinallee to the Landwehr Canal", time: "About 3 hours", dist: "About 8 km",
      stops: [
        { name: "Strausberger Platz, Karl-Marx-Allee", lat: 52.5180, lon: 13.4290, story: "berlin1953", note: "Then the Stalinallee, where building workers began the uprising of 1953." },
        { name: "Alexanderplatz", lat: 52.5219, lon: 13.4132, story: "berlin1848", note: "Scene of some of the fiercest barricade fighting in March 1848." },
        { name: "Block der Frauen, Rosenstrasse", lat: 52.5222, lon: 13.4026, story: "rosenstrasse1943", note: "The memorial to the women's protest of 1943." },
        { name: "Detlev-Rohwedder-Haus, Leipziger Strasse", lat: 52.5076, lon: 13.3828, story: "berlin1953", note: "The former House of Ministries, where the strikers marched on 16 June 1953. A memorial lies in front of it." },
        { name: "The Landwehr Canal at the Lichtenstein Bridge", lat: 52.5085, lon: 13.3420, story: "spartacist1919", note: "Where Rosa Luxemburg's body was thrown into the canal in January 1919. A memorial marks the spot." }
      ] }
  ],
  visit: [
    { name: "Memorial to the Homosexuals Persecuted under Nazism, Tiergarten", note: "Opened in 2008, near the site of Hirschfeld's Institute for Sexual Science, destroyed by the Nazis in 1933.", story: "whk" },
    { name: "Berlin Wall Memorial, Bernauer Strasse", note: "The main memorial to the division of the city.", url: "https://www.stiftung-berliner-mauer.de/en" },
    { name: "Graves of Rosa Luxemburg and Karl Liebknecht, Friedrichsfelde", note: "Where thousands march every January.", story: "spartacist1919" }
  ],
  teach: "Berlin is a powerful place to teach the 20th century: revolution, the Nazi dictatorship and the Cold War. Rosenstrasse raises hard questions for students about what ordinary people could have done.",
  sources: [
    ["Wikipedia, 'Memorial to Homosexuals Persecuted Under Nazism'.", "https://en.wikipedia.org/wiki/Memorial_to_Homosexuals_Persecuted_Under_Nazism"],
    ["Wikipedia, 'Berlin Wall Memorial'.", "https://en.wikipedia.org/wiki/Berlin_Wall_Memorial"],
    ["Wikipedia, 'Karl-Marx-Allee'.", "https://en.wikipedia.org/wiki/Karl-Marx-Allee"]
  ]
}
,{
  id: "barcelona", name: "Barcelona", country: "Spain", lat: 41.39, lon: 2.17, r: 25,
  title: "Radical Barcelona", heroStory: "spain1936",
  teaser: "The 'rose of fire': the Tragic Week of 1909, the rent strike of 1931, the anarchist revolution of 1936 and the movement that stops evictions today.",
  intro: `<p>In the early 20th century Barcelona was Spain's great industrial city, and the stronghold of its anarchist movement — so much so that it was called "the rose of fire". In 1909 workers rose against being sent to fight in Morocco, in the Tragic Week. In 1910 the anarcho-syndicalist union, the CNT, was founded here, and in 1931 tens of thousands of tenants refused to pay rent.</p>
<p>When the army rose against the Republic in July 1936, Barcelona's workers defeated the soldiers in the streets, and for a time the city was run by its unions: factories, trams and restaurants were collectivised, and George Orwell described a city "where the working class was in the saddle". The revolution ended in conflict within the left and then defeat by Franco. Since 2009 the PAH, a movement against evictions founded in Barcelona, has carried the city's tradition of direct action into the housing crisis.</p>`,
  walks: [
    { title: "From Montjuïc to Plaça de Catalunya", time: "About 2½ hours (with the cable car or a steep walk down Montjuïc)", dist: "About 4 km",
      stops: [
        { name: "Montjuïc Castle", lat: 41.3636, lon: 2.1662, story: "tragicweek1909", note: "The fortress where Francisco Ferrer was shot in October 1909, and where many others were imprisoned and executed." },
        { name: "Avinguda del Paral·lel", lat: 41.3755, lon: 2.1700, story: "tragicweek1909", note: "The working-class avenue of theatres and cafés at the edge of the Raval, where barricades went up in 1909 and 1936." },
        { name: "Plaça George Orwell", lat: 41.3805, lon: 2.1774, story: "spain1936", note: "A small square in the Gothic Quarter named after the writer who fought for the Republic and described revolutionary Barcelona." },
        { name: "Plaça de Catalunya and the Telefónica building", lat: 41.3867, lon: 2.1700, story: "spain1936", note: "Scene of fierce fighting in July 1936 and again in May 1937, when government forces attacked the CNT-held telephone exchange." }
      ] }
  ],
  visit: [
    { name: "Refugi 307, Poble-sec", note: "An air-raid shelter dug by local people during the Civil War, now part of the city history museum (MUHBA).", story: "spain1936" },
    { name: "The Bon Pastor 'cheap houses'", note: "The workers' housing estate at the heart of the 1931 rent strike.", story: "barcelona1931" }
  ],
  teach: "Barcelona is a good place to teach the Spanish Civil War from below: what workers did when they took over their city, and why the revolution divided the Republic's supporters.",
  sources: [
    ["Wikipedia, 'Montjuïc Castle'.", "https://en.wikipedia.org/wiki/Montju%C3%AFc_Castle"],
    ["Wikipedia, 'Homage to Catalonia', Orwell's account of revolutionary Barcelona.", "https://en.wikipedia.org/wiki/Homage_to_Catalonia"],
    ["Wikipedia, 'May Days', the fighting in Barcelona in May 1937.", "https://en.wikipedia.org/wiki/May_Days"]
  ]
},
{
  id: "johannesburg", name: "Johannesburg", country: "South Africa", lat: -26.20, lon: 28.05, r: 45,
  title: "Radical Johannesburg", heroStory: "soweto",
  teaser: "Sophiatown's 'We won't move', the students of Soweto in 1976, disabled workers who built their own factory, and Africa's first Pride march.",
  intro: `<p>Johannesburg was built on gold, mined by Black workers who were forced to live in compounds and townships far from the white city. Apartheid tried to shape the city by force: in 1955 the government began bulldozing Sophiatown, one of the few places where Black people could own land, and moved its people to the new townships of Soweto.</p>
<p>Soweto became the heart of resistance. On 16 June 1976 its school students marched against being taught in Afrikaans, and police opened fire. In 1981 disabled people in Soweto set up their own factory. And in 1990 Johannesburg hosted Africa's first Pride march. Today the city's memorials and museums — from the Hector Pieterson Memorial to Constitution Hill — make it one of the best places in the world to learn about apartheid and the struggle against it.</p>`,
  walks: [
    { title: "Soweto: the route of 16 June 1976", time: "About 2 hours", dist: "About 4 km",
      stops: [
        { name: "Morris Isaacson High School, Jabavu", lat: -26.2445, lon: 27.8740, story: "soweto", note: "One of the schools where students gathered on the morning of 16 June 1976." },
        { name: "Hector Pieterson Memorial and Museum, Orlando West", lat: -26.2349, lon: 27.9081, story: "soweto", note: "Near where 12-year-old Hector Pieterson was shot. The museum tells the story of the uprising." },
        { name: "Vilakazi Street, Orlando West", lat: -26.2385, lon: 27.9075, story: "soweto", note: "The street where Nelson Mandela and Desmond Tutu both lived. Mandela's house is now a museum." }
      ] }
  ],
  visit: [
    { name: "Apartheid Museum", note: "The country's major museum of apartheid and resistance.", url: "https://www.apartheidmuseum.org/" },
    { name: "Constitution Hill", note: "The old prison where Gandhi, Mandela and thousands of ordinary people were held, now home to the Constitutional Court.", url: "https://www.constitutionhill.org.za/" },
    { name: "Church of Christ the King, Sophiatown", note: "Trevor Huddleston's church, one of the few buildings left from old Sophiatown.", story: "sophiatown1955" }
  ],
  teach: "Johannesburg's stories help students see apartheid as something done to places as well as people — and how young people in Soweto changed the struggle.",
  sources: [
    ["Wikipedia, 'Hector Pieterson Museum'.", "https://en.wikipedia.org/wiki/Hector_Pieterson_Museum"],
    ["Wikipedia, 'Vilakazi Street'.", "https://en.wikipedia.org/wiki/Vilakazi_Street"],
    ["Wikipedia, 'Constitution Hill, Johannesburg'.", "https://en.wikipedia.org/wiki/Constitution_Hill,_Johannesburg"]
  ]
},
{
  id: "mexicocity", name: "Mexico City", country: "Mexico", lat: 19.43, lon: -99.13, r: 30,
  title: "Radical Mexico City", heroStory: "tlatelolco",
  teaser: "The student movement crushed at Tlatelolco in 1968, Mexico's first Pride march in 1979, and the seamstresses and neighbours who organised after the 1985 earthquake.",
  intro: `<p>Mexico City was the capital of a one-party state. For most of the 20th century the PRI ruled through a mix of reform, patronage and, when it felt threatened, force. In 1968, as the city prepared to host the Olympic Games, a student movement filled the streets demanding democracy. On 2 October soldiers opened fire on a rally in the Plaza de las Tres Culturas at Tlatelolco, killing many — the true number has never been established.</p>
<p>A decade later, in 1979, Mexico's first Pride march went through the city. And when the earthquake of 1985 destroyed much of the centre, it was ordinary people — seamstresses, tenants, young volunteers — who dug out survivors and then organised to win back their homes, while the government faltered.</p>`,
  walks: [
    { title: "From Tlatelolco to San Antonio Abad", time: "About 2 hours, using the metro between stops", dist: "About 6 km",
      stops: [
        { name: "Plaza de las Tres Culturas, Tlatelolco", lat: 19.4510, lon: -99.1370, story: "tlatelolco", note: "Where soldiers fired on the student rally on 2 October 1968. A memorial stone lists names of the dead." },
        { name: "The Zócalo", lat: 19.4326, lon: -99.1332, story: "tlatelolco", note: "The city's great square, where the student movement held its huge rallies in August 1968, weeks before Tlatelolco." },
        { name: "San Antonio Abad", lat: 19.4180, lon: -99.1340, story: "mexico1985", note: "The garment district where workshops collapsed in the 1985 earthquake, and where the seamstresses organised." }
      ] }
  ],
  visit: [
    { name: "Memorial del 68, Centro Cultural Universitario Tlatelolco", note: "A museum of the 1968 student movement, beside the square.", story: "tlatelolco" }
  ],
  teach: "Mexico City shows how a government that called itself revolutionary dealt with protest — and how disasters can bring out a society's ability to organise itself.",
  sources: [
    ["Wikipedia, 'Plaza de las Tres Culturas'.", "https://en.wikipedia.org/wiki/Plaza_de_las_Tres_Culturas"],
    ["Wikipedia, 'Zócalo'.", "https://en.wikipedia.org/wiki/Z%C3%B3calo"]
  ]
},
{
  id: "chicago", name: "Chicago", country: "United States", lat: 41.88, lon: -87.63, r: 30,
  title: "Radical Chicago", heroStory: "haymarket",
  teaser: "Haymarket and the birth of May Day, the Pullman strike, and the Memorial Day massacre of 1937 — the capital of America's labour wars.",
  intro: `<p>In the late 19th century Chicago grew faster than any city in the world, on railways, stockyards and steel — and on the labour of immigrants who worked long hours for low pay. It became the capital of America's labour wars. In May 1886, during the campaign for an eight-hour day, a bomb at a rally in Haymarket Square led to the hanging of anarchists on flimsy evidence; the date of the eight-hour strikes became May Day, workers' day around the world.</p>
<p>In 1894 the workers of George Pullman's model town struck, and railway workers across the country refused to handle his cars, until federal troops broke the strike. In 1937 Chicago police shot dead ten striking steelworkers and supporters outside the Republic Steel mill. Chicago's radical history also includes Jane Addams's Hull House, and the Black Panthers of the West Side in the 1960s.</p>`,
  walks: [
    { title: "From Haymarket to Pullman, by foot and train", time: "Half a day, with the Metra train to Pullman", dist: "About 2 km on foot, plus the train",
      stops: [
        { name: "Haymarket Memorial, Desplaines Street", lat: 41.8846, lon: -87.6442, story: "haymarket", note: "A sculpture of a speakers' wagon marks the spot where the rally was held and the bomb exploded." },
        { name: "Jane Addams Hull-House Museum", lat: 41.8717, lon: -87.6478, note: "The settlement house where Addams and others worked with immigrant families and campaigned for workers' rights." },
        { name: "Pullman National Historical Park", lat: 41.6939, lon: -87.6086, story: "pullman1894", note: "The model company town, now a national park. Take the Metra Electric train south from the Loop." }
      ] }
  ],
  visit: [
    { name: "Haymarket Martyrs' Monument, Forest Home Cemetery", note: "The grave of the executed Haymarket men in Forest Park, west of the city, a place of pilgrimage for labour movements.", story: "haymarket" },
    { name: "Memorial Day massacre plaque, Avenue O", note: "Outside the former steelworkers' union hall in South Chicago, with the names of the ten who died.", story: "memorialday1937" }
  ],
  teach: "Chicago is the place to teach the history of May Day and the eight-hour day, and to ask why the state so often sided with employers in America's labour disputes.",
  sources: [
    ["Wikipedia, 'Haymarket Martyrs' Monument'.", "https://en.wikipedia.org/wiki/Haymarket_Martyrs%27_Monument"],
    ["Wikipedia, 'Pullman National Historical Park'.", "https://en.wikipedia.org/wiki/Pullman_National_Historical_Park"],
    ["Wikipedia, 'Hull House'.", "https://en.wikipedia.org/wiki/Hull_House"]
  ]
},
{
  id: "dublin", name: "Dublin", country: "Ireland", lat: 53.35, lon: -6.26, r: 20,
  title: "Radical Dublin", heroStory: "easter1916",
  teaser: "The Lockout of 1913 and the Easter Rising, the Contraceptive Train, the fight to save Viking Wood Quay, and the shop workers who struck against apartheid.",
  intro: `<p>At the start of the 20th century Dublin had some of the worst slums in Europe: tens of thousands of families lived in single rooms in decaying tenements. Out of this came two great movements. One was cultural: the Gaelic League, founded in 1893 to save the Irish language. The other was labour: in 1913 Jim Larkin's Irish Transport and General Workers' Union fought the employers in the Dublin Lockout, and lost after five months of hunger.</p>
<p>Three years later, at Easter 1916, members of the Irish Volunteers and James Connolly's Irish Citizen Army — born in the Lockout — seized the General Post Office and declared an Irish Republic. The Rising was crushed in a week and its leaders executed, but it changed Irish history. Almost everything happened within a short walk of O'Connell Street.</p>
<p>Later generations found new causes. In 1971 women of the Irish Women's Liberation Movement took the train to Belfast to buy contraceptives, illegal in the Republic. In 1978 some 20,000 people marched to save the Viking remains at Wood Quay. And in 1984 workers at Dunnes Stores on Henry Street began a strike against apartheid that lasted almost three years.</p>`,
  walks: [
    { title: "Liberty Hall to the Garden of Remembrance", time: "About 2 hours", dist: "About 3 km",
      stops: [
        { name: "Liberty Hall, Eden Quay", lat: 53.3478, lon: -6.2547, story: "dublinlockout", note: "Headquarters of Larkin's union during the Lockout. The Citizen Army marched from here on Easter Monday 1916; the hall today is a modern building on the same site." },
        { name: "Connolly Station", lat: 53.3531, lon: -6.2467, story: "contraceptivetrain1971", note: "A short walk north-east along the quays. Where the women of the Contraceptive Train set off for Belfast on 22 May 1971, and came back waving their purchases." },
        { name: "Jim Larkin's statue, O'Connell Street", lat: 53.3489, lon: -6.2602, story: "dublinlockout", note: "Larkin, arms raised, outside the former Clerys store, where he addressed a banned meeting in 1913 before police charged the crowd." },
        { name: "The General Post Office", lat: 53.3494, lon: -6.2603, story: "easter1916", note: "The rebels' headquarters in 1916. Bullet marks can still be seen on its columns, and it houses a museum." },
        { name: "Henry Street", lat: 53.3497, lon: -6.2627, story: "dunnes1984", note: "In the Dunnes Stores shop here, Mary Manning refused to sell a South African grapefruit in 1984. A plaque remembers the strikers." },
        { name: "Garden of Remembrance, Parnell Square", lat: 53.3540, lon: -6.2640, story: "easter1916", note: "Opened in 1966 for all who died for Irish freedom." }
      ] }
  ],
  visit: [
    { name: "GPO Witness History", note: "The museum of the Rising inside the General Post Office.", story: "easter1916" },
    { name: "14 Henrietta Street", note: "A museum of Dublin tenement life, telling how families lived in the slums of the Lockout years.", url: "https://14henriettastreet.ie/" },
    { name: "Kilmainham Gaol", note: "Where the leaders of the Rising were executed in May 1916.", story: "easter1916" }
  ],
  teach: "Dublin links labour history and national history: the Lockout and the Rising involved many of the same people, and students can ask how they shaped each other.",
  sources: [
    ["Wikipedia, 'Liberty Hall'.", "https://en.wikipedia.org/wiki/Liberty_Hall"],
    ["Wikipedia, 'General Post Office, Dublin'.", "https://en.wikipedia.org/wiki/General_Post_Office,_Dublin"],
    ["Wikipedia, 'Garden of Remembrance (Dublin)'.", "https://en.wikipedia.org/wiki/Garden_of_Remembrance_(Dublin)"]
  ]
},
{
  id: "bayarea", name: "San Francisco Bay Area", country: "United States", lat: 37.80, lon: -122.35, r: 25,
  title: "The Radical Bay Area", heroStory: "alcatraz",
  teaser: "Compton's Cafeteria, the Black Panthers, the occupation of Alcatraz, the disabled students of Berkeley and the longest sit-in in a federal building.",
  intro: `<p>In the late 1960s and 1970s the cities around San Francisco Bay were a laboratory of new movements. In 1966 transgender women and drag queens fought back against police at Compton's Cafeteria in the Tenderloin, three years before Stonewall. The same year, in Oakland, two students founded the Black Panther Party.</p>
<p>In 1969 Native American activists occupied Alcatraz Island, and held it for nineteen months. In Berkeley, disabled students who called themselves the Rolling Quads founded the first Center for Independent Living in 1972. And in 1977 disabled activists occupied the federal building in San Francisco for nearly a month until the government signed the rules that made discrimination against disabled people illegal.</p>`,
  walks: [
    { title: "The Tenderloin to the Bay", time: "About 1½ hours on foot, plus the ferry to Alcatraz", dist: "About 3.5 km",
      stops: [
        { name: "Site of Compton's Cafeteria, Turk and Taylor Streets", lat: 37.7835, lon: -122.4105, story: "comptons", note: "A plaque marks the site of the 1966 riot. The area is now the Compton's Transgender Cultural District." },
        { name: "Federal Building, 50 United Nations Plaza", lat: 37.7808, lon: -122.4130, story: "sec504", note: "Where disabled activists occupied the fourth floor for 25 days in 1977." },
        { name: "Alcatraz Landing, Pier 33", lat: 37.8080, lon: -122.4050, story: "alcatraz", note: "Ferries leave here for the island. Graffiti from the 1969–71 occupation can still be seen there." }
      ] }
  ],
  visit: [
    { name: "Alcatraz Island", note: "Now a national park; the occupiers' messages are preserved.", story: "alcatraz" },
    { name: "GLBT Historical Society Museum, the Castro", note: "One of the first museums of LGBTQ history in the United States.", url: "https://www.glbthistory.org/" },
    { name: "Ed Roberts Campus, Berkeley", note: "A centre for disability organisations named after one of the founders of the independent living movement.", story: "cil1972" }
  ],
  teach: "The Bay Area shows how different movements — Black, Native American, LGBTQ, disabled — learned from one another in the same few years and the same few square miles.",
  sources: [
    ["Wikipedia, 'Compton's Cafeteria riot'.", "https://en.wikipedia.org/wiki/Compton%27s_Cafeteria_riot"],
    ["Wikipedia, 'Ed Roberts Campus'.", "https://en.wikipedia.org/wiki/Ed_Roberts_Campus"],
    ["Wikipedia, 'Alcatraz Island'.", "https://en.wikipedia.org/wiki/Alcatraz_Island"]
  ]
}
];
