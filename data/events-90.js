/* New stories, 4 December 2026: the suffragettes, civil rights in Derry, the miners' strike, the Prayer Book Rebellion,
   the canuts of Lyon and the Stono Rebellion. Written from the cited sources, with figures checked against them. */
window.EVENTS.push(
/* ------------------------------------------------------------------ SUFFRAGETTES */
{
  id: "suffragettes",
  title: "Deeds Not Words: The Suffragettes",
  place: "Manchester, Westminster and across Britain",
  date: "1903 – 1918",
  year: 1910, lat: 51.4995, lon: -0.1270, theme: "vote",
  teaser: "For half a century women had asked politely for the vote. In 1903 a group of Manchester women decided to stop asking — and for eleven years they marched, heckled, smashed windows, starved in prison and were beaten in the street until Parliament could not ignore them.",
  hero: "sfWomensSunday",
  background: `
<p>Britain's Reform Acts of the nineteenth century gave the vote to more and more men — but the Act of 1832 had specified "male persons", shutting women out by law.[1]</p>
<ul>
  <li>Women had petitioned Parliament since the 1860s. In 1868 John Stuart Mill presented a petition with 21,557 signatures; private members' bills for women's suffrage were debated, and defeated, again and again.[1]</li>
  <li>Some women could vote in local elections: by 1900 more than a million were registered in England. But Parliament remained closed to them.[1]</li>
  <li>In 1897 Millicent Fawcett brought the many local societies together as the National Union of Women's Suffrage Societies (NUWSS), which campaigned by peaceful, lawful means.[1]</li>
  <li>Emmeline Pankhurst and her daughters had been active in the Independent Labour Party, but she came to feel that it was "not there for women".[2]</li>
</ul>`,
  people: [
    { n: "Emmeline Pankhurst", r: "Founder and leader of the Women's Social and Political Union. Repeatedly imprisoned and on hunger strike; sentenced in 1913 to three years' penal servitude for inciting attacks on property." },
    { n: "Sylvia Pankhurst", r: "Her daughter, an artist who designed the movement's logo and banners. She broke with her mother and sister to organise working women in London's East End, where her federation ran cooperative workshops and food kitchens." },
    { n: "Christabel Pankhurst", r: "Emmeline's eldest daughter, who directed the WSPU's militant strategy." },
    { n: "Emily Wilding Davison", r: "A teacher and militant who was arrested nine times and force-fed 49 times. She died after being struck by the King's horse at the 1913 Derby." },
    { n: "Millicent Fawcett", r: "Leader of the non-militant suffragists of the NUWSS, the largest suffrage organisation." },
    { n: "Sophia Duleep Singh", r: "Daughter of the exiled Sikh Maharajah Duleep Singh, and one of the best-known suffragettes of Indian heritage." }
  ],
  happened: `
<p>On 10 October 1903, Emmeline Pankhurst invited a group of Labour women to her house at 62 Nelson Street, Manchester. "Women, we must do the work ourselves," she told them. They founded the Women's Social and Political Union (WSPU), open to women only.[2]</p>
<p>The WSPU's motto was "Deeds, not words". When the <em>Daily Mail</em> mocked its members as "suffragettes" in 1906, they took the name for themselves.[2] Over the next eleven years:[2][3]</p>
<ul>
  <li><strong>They marched.</strong> On "Women's Sunday", 21 June 1908, a rally in Hyde Park drew a crowd put at 300,000. In October 1908, 60,000 people gathered in Parliament Square for a "rush" on the House of Commons.</li>
  <li><strong>They went to prison — and starved.</strong> From 1909 imprisoned suffragettes went on hunger strike. The government had them force-fed, then in 1913 passed the "Cat and Mouse Act", which released hunger strikers when they grew weak and re-arrested them when they recovered.</li>
  <li><strong>They were beaten.</strong> On "Black Friday", 18 November 1910, 300 women marched from Caxton Hall to Parliament. For six hours they were assaulted by police and male bystanders, many of them sexually. A committee later took statements from 135 of them; 29 described sexual assault.</li>
  <li><strong>They escalated.</strong> After that, many turned to tactics that gave them time to escape: smashing windows, then setting fire to postboxes, cutting railway signal wires and, from 1912, a campaign of arson and bombing. In February 1913 a bomb damaged the Chancellor Lloyd George's new house. The fires killed at least five people.</li>
</ul>
<p>In June 1913 Emily Wilding Davison walked onto the course at the Derby and was struck by the King's horse. She died four days later. Some 5,000 women walked behind her coffin through London, and 50,000 people lined the route.[4]</p>`,
  gallery: ["sfBlackFriday", "sfPankhurstArrest", "sfDavisonFuneral", "libCatMouse"],
  sources: [
    ["Wikipedia, 'Women's suffrage in the United Kingdom', on the early petitions, local voting, the NUWSS, the Acts of 1918 and 1928 and the numbers enfranchised.", "https://en.wikipedia.org/wiki/Women%27s_suffrage_in_the_United_Kingdom"],
    ["Wikipedia, 'Women's Social and Political Union', on the founding, the name 'suffragette', the rallies, the hunger strikes, the escalation, the war and the Women's Party.", "https://en.wikipedia.org/wiki/Women%27s_Social_and_Political_Union"],
    ["Wikipedia, 'Black Friday (1910)', on the demonstration of 18 November 1910, the assaults and the inquiry.", "https://en.wikipedia.org/wiki/Black_Friday_(1910)"],
    ["Wikipedia, 'Emily Davison', on her imprisonments, her death and her funeral.", "https://en.wikipedia.org/wiki/Emily_Davison"],
    ["June Purvis, <em>Emmeline Pankhurst: A Biography</em> (Routledge, 2002).", ""],
    ["Jill Liddington and Jill Norris, <em>One Hand Tied Behind Us: The Rise of the Women's Suffrage Movement</em> (Virago, 1978; new edition Rivers Oram, 2000).", ""]
  ],
  next: `
<ul>
  <li><strong>War:</strong> when war broke out in August 1914, the government released all suffragette prisoners, and Emmeline and Christabel Pankhurst suspended the campaign to support the war. Sylvia went the other way, campaigning in the East End for equal pay, food rationing and better allowances for soldiers' wives.[1][2]</li>
  <li><strong>The vote, in part:</strong> the Representation of the People Act 1918 gave the vote to all men over 21 — and to women over 30 who met a property qualification. It added 5.6 million men and 8.4 million women to the electorate.[1]</li>
  <li><strong>The vote, in full:</strong> only in 1928 did women win the vote on the same terms as men, at 21. Emmeline Pankhurst died a few weeks before the Act became law.[1]</li>
</ul>`,
  why: `
<p>The suffragettes turned a polite petition into a mass movement that could not be ignored, and won a basic right that half the population had been denied.</p>
<ul>
  <li>They showed how far a government would go to resist a democratic demand — force-feeding, the Cat and Mouse Act, the violence of Black Friday.</li>
  <li>The movement was much wider than the Pankhursts: working women in the textile towns, the peaceful suffragists of the NUWSS, the East London Federation, and women of every background.</li>
  <li>Their arguments about militancy — when it helps a cause and when it hurts it — are still argued over by campaigners today.</li>
</ul>`,
  debates: `
<h3>At the time</h3>
<p>Opponents called the suffragettes hysterical and dangerous; Lloyd George called their campaign "organised lunacy" and argued that militancy was the main obstacle to women getting the vote.[2] Supporters pointed to the decades of patient campaigning that had achieved nothing, and to the violence used against the women themselves.</p>
<h3>Historians' debates</h3>
<ul>
  <li><strong>Did militancy work?</strong> Some historians argue that the WSPU's violence alienated MPs and delayed reform; others that it forced the question onto the agenda and made the peaceful NUWSS look like a reasonable partner to deal with.</li>
  <li><strong>Who won the vote?</strong> Historians now give much more weight to the suffragists of the NUWSS, to working-class women in the north of England, and to the effect of the war, than the old story that the Pankhursts won the vote alone.</li>
  <li><strong>Democracy within the movement:</strong> the WSPU was tightly controlled by the Pankhursts, accepted the property qualifications that excluded most working women, and in 1917 became the right-wing Women's Party. Critics at the time and since have asked whose vote it was fighting for.[2]</li>
</ul>`,
  evidence: `
<ul>
  <li>The movement's own newspapers, <em>Votes for Women</em> and <em>The Suffragette</em>, and Sylvia Pankhurst's history of the campaign.</li>
  <li>Police and Home Office records, now in the National Archives, including surveillance photographs of suffragettes.</li>
  <li>The 135 statements gathered after Black Friday by the Conciliation Committee.[3]</li>
  <li>Film of the 1913 Derby, and photographs of the great marches.</li>
</ul>`,
  memory: `
<ul>
  <li>Statues of Emmeline Pankhurst stand beside Parliament and, since 2018, in Manchester; Millicent Fawcett's statue was unveiled in Parliament Square in 2018, the centenary of the first votes for women.</li>
  <li>The Pankhurst family home in Manchester is now the Pankhurst Centre.</li>
  <li>The colours purple, white and green are still worn on women's marches.</li>
</ul>`,
  questions: [
    "Was the suffragettes' violence justified, when peaceful campaigning had failed for fifty years?",
    "Why do you think the government chose force-feeding rather than giving women the vote?",
    "Who was left out of the 1918 Act, and why?",
    "Is it fair that the Pankhursts are remembered more than the suffragists and working women of the movement?"
  ],
  similar: [
    { id: "nzvote" }, { id: "senecafalls" }, { id: "matchwomen" }, { id: "kuwait2005" },
    { name: "Votes for women in law: the Acts of 1918 and 1928", text: "The Library's text of the two Acts.", url: "#text/votesforwomenacts" }
  ],
  more: [
    ["read", "Jill Liddington and Jill Norris — <em>One Hand Tied Behind Us</em> (1978)", ""],
    ["read", "Sylvia Pankhurst — <em>The Suffragette Movement</em> (1931)", ""],
    ["visit", "The Pankhurst Centre, 60–62 Nelson Street, Manchester", "https://www.pankhurstcentre.org.uk/"],
    ["online", "Wikipedia: Women's Social and Political Union", "https://en.wikipedia.org/wiki/Women%27s_Social_and_Political_Union"]
  ]
},
/* ------------------------------------------------------------------ DERRY 1968 */
{
  id: "derry1968",
  title: "One Man, One Vote: Civil Rights in Northern Ireland",
  place: "Derry and Belfast, Northern Ireland",
  date: "1967 – 1969",
  year: 1968, lat: 54.9950, lon: -7.3200, theme: "civil",
  teaser: "Inspired by the marchers of Alabama, Catholics and students in Northern Ireland took to the streets for fair votes, fair housing and fair jobs. The police met them with batons on Duke Street in Derry, and the pictures went round the world.",
  hero: "niFreeDerry",
  background: `
<p>Northern Ireland was created in 1921 with a Protestant, unionist majority and a large Catholic, mostly nationalist minority. Its first prime minister, James Craig, called its parliament "a Protestant Parliament and a Protestant State".[2]</p>
<ul>
  <li><strong>Votes:</strong> in local elections only householders and their spouses could vote, and company directors had extra votes. Electoral boundaries were drawn so that Catholic-majority towns, including Derry, were run by unionists.[1][2]</li>
  <li><strong>Housing:</strong> because a council house brought two votes with it, whoever allocated housing controlled elections. Catholic families waited years for homes.[2]</li>
  <li><strong>Jobs:</strong> the 1971 census found 17.3 per cent of Catholic men unemployed, against 6.6 per cent of Protestant men.[2]</li>
  <li><strong>Policing:</strong> the Royal Ulster Constabulary was overwhelmingly Protestant, and the Special Powers Act allowed internment without trial.[2]</li>
</ul>
<p>In the 1960s, a new generation looked to the civil rights movement in the United States. A Catholic doctor and his wife, Conn and Patricia McCluskey, began documenting discrimination; in early 1967 the Northern Ireland Civil Rights Association (NICRA) was founded, bringing together trade unionists, socialists, liberals, republicans and even a few unionists.[1][2]</p>`,
  people: [
    { n: "Bernadette Devlin", r: "A 21-year-old Queen's University student and a leader of People's Democracy. In 1969, at 21, she became the youngest woman yet elected to Westminster." },
    { n: "Eamonn McCann", r: "A Derry socialist and housing activist, a leading figure in the Derry Housing Action Committee." },
    { n: "Conn and Patricia McCluskey", r: "A doctor and a social worker from Dungannon whose Campaign for Social Justice gathered the evidence of discrimination." },
    { n: "Betty Sinclair", r: "A veteran Belfast trade unionist and chair of NICRA, who tried to calm the crowd on 5 October 1968." },
    { n: "Terence O'Neill", r: "Prime Minister of Northern Ireland, who offered limited reforms and asked the movement to 'give him time'." },
    { n: "William Craig", r: "Minister for Home Affairs, who banned the Derry march of 5 October." }
  ],
  happened: `
<p>NICRA's first march, from Coalisland to Dungannon on 24 August 1968, passed off with songs and a sit-down when police blocked the route.[1]</p>
<p>The second was called by the Derry Housing Action Committee, whose members had already blocked a main road with the caravan of a Catholic family refused a house. The Minister for Home Affairs banned the march; the Derry activists went ahead anyway.[1]</p>
<p>On <strong>5 October 1968</strong>, the marchers on Duke Street found themselves trapped between two lines of police, who attacked them with batons. Television cameras caught it. The pictures shocked Northern Ireland and the world, and 5 October is seen as the birth of the civil rights movement.[1]</p>
<ul>
  <li><strong>The students rise:</strong> four days later, 2,000 students marched in Belfast and founded People's Democracy, with demands including one man, one vote and the repeal of the Special Powers Act.[1][3]</li>
  <li><strong>Derry keeps marching:</strong> a new Derry Citizens' Action Committee led sit-downs and marches that defied the ban. When police attacked protesters on 18 November, 400 dockers walked out, and then a thousand workers — mostly young women from the shirt factories — marched through the city.[1]</li>
  <li><strong>Concessions:</strong> on 22 November the government announced the abolition of Derry Corporation, the end of the company vote and a points system for housing.[1]</li>
  <li><strong>Burntollet:</strong> on 1 January 1969 People's Democracy set off on a four-day "Long March" from Belfast to Derry, modelled on Selma to Montgomery. On 4 January, at Burntollet Bridge, a few hundred loyalists, among them off-duty Special Constables, attacked them with stones, iron bars and spiked clubs while police looked on. Eighty-seven marchers went to hospital.[1][4]</li>
</ul>`,
  gallery: ["niCoalisland"],
  sources: [
    ["Wikipedia, 'Northern Ireland civil rights movement', on the voting system, the early campaigns, the marches of August and October 1968, Derry, People's Democracy, the Long March and the aftermath.", "https://en.wikipedia.org/wiki/Northern_Ireland_civil_rights_movement"],
    ["Wikipedia, 'Northern Ireland Civil Rights Association', on its origins, membership and the discrimination in votes, policing, jobs and housing.", "https://en.wikipedia.org/wiki/Northern_Ireland_Civil_Rights_Association"],
    ["Wikipedia, 'People's Democracy (Ireland)', on its founding on 9 October 1968 and its aims.", "https://en.wikipedia.org/wiki/People%27s_Democracy_(Ireland)"],
    ["Wikipedia, 'Burntollet Bridge incident', on the attack of 4 January 1969.", "https://en.wikipedia.org/wiki/Burntollet_Bridge_incident"],
    ["Wikipedia, 'Battle of the Bogside', on August 1969, the arrival of British troops and Free Derry.", "https://en.wikipedia.org/wiki/Battle_of_the_Bogside"],
    ["Bernadette Devlin, <em>The Price of My Soul</em> (André Deutsch, 1969).", ""],
    ["Eamonn McCann, <em>War and an Irish Town</em> (Penguin, 1974; new editions since).", ""]
  ],
  next: `
<ul>
  <li><strong>Free Derry:</strong> after Burntollet, residents of the Bogside barricaded their streets against the police, and the slogan "You are now entering Free Derry" was painted on a gable wall.[5]</li>
  <li><strong>The Battle of the Bogside:</strong> on 12–14 August 1969, Bogside residents fought the police for three days. The British Army was sent in, and the conflict known as the Troubles began.[5]</li>
  <li><strong>From civil rights to war:</strong> as violence grew, the IRA split and the Provisional IRA emerged; in 1971 the government brought in internment without trial, and NICRA answered with a rent and rates strike joined by some 30,000 households.[1]</li>
  <li><strong>Bloody Sunday:</strong> on 30 January 1972, British paratroopers shot dead thirteen people at a civil rights march in Derry; another died later. The civil rights movement as a mass movement did not survive.</li>
</ul>`,
  why: `
<p>The civil rights movement exposed, to the world and to Britain, a system of discrimination that had gone unchallenged for half a century — and it won real reforms in a matter of months.</p>
<ul>
  <li>It used the methods of the American civil rights movement — marches, sit-downs, songs — and its leaders consciously learned from Selma.</li>
  <li>It was led from below: housing campaigners, students, dockers and factory women, often going further than their official leaders wanted.</li>
  <li>The state's violent response to peaceful protest helped turn a campaign for equal rights into thirty years of armed conflict.</li>
</ul>`,
  debates: `
<h3>At the time</h3>
<p>Many unionists saw the movement as a republican front designed to destroy Northern Ireland, and Terence O'Neill called the Long March "a foolhardy and irresponsible undertaking".[4] The marchers saw themselves as asking only for the rights other citizens of the United Kingdom already had.</p>
<h3>Historians' debates</h3>
<ul>
  <li><strong>A republican plot?</strong> Republicans took part in NICRA, and some historians emphasise their role; most see the movement as a broad coalition, led mainly by people outside the republican movement.[2]</li>
  <li><strong>Did the radicals go too far?</strong> Some argue that the Long March, defying a truce, provoked the violence that followed; others that it exposed the sectarian state for what it was.[1]</li>
  <li><strong>Could reform have prevented the Troubles?</strong> Historians still argue over whether faster reform in 1968–69 could have stopped the slide into war.</li>
</ul>`,
  evidence: `
<ul>
  <li>Television film of Duke Street on 5 October 1968, shot by RTÉ.</li>
  <li>The Cameron Report (1969), the official inquiry into the disturbances of 1968–69.</li>
  <li>The Campaign for Social Justice's pamphlets documenting discrimination.</li>
  <li>Memoirs by Bernadette Devlin and Eamonn McCann.</li>
</ul>`,
  memory: `
<ul>
  <li>Free Derry Corner still stands in the Bogside, repainted many times, surrounded by murals.</li>
  <li>Anniversaries of 5 October and Burntollet are marked in Derry, and a memorial in Coalisland commemorates the first march.</li>
  <li>The Museum of Free Derry tells the story of the civil rights era and Bloody Sunday.</li>
</ul>`,
  questions: [
    "Why do you think the civil rights marchers copied the methods of the American civil rights movement?",
    "Why was housing so closely connected to voting in Northern Ireland?",
    "Was the Long March of January 1969 brave or reckless?",
    "Could anything have been done in 1968–69 to prevent the Troubles?"
  ],
  similar: [
    { id: "selma" }, { id: "bristolbus" }, { id: "gaeltacht" }, { id: "easter1916" },
    { name: "Bloody Sunday (1972)", text: "Thirteen civil rights marchers shot dead by British soldiers in Derry.", url: "https://en.wikipedia.org/wiki/Bloody_Sunday_(1972)" }
  ],
  more: [
    ["read", "Bernadette Devlin — <em>The Price of My Soul</em> (1969)", ""],
    ["read", "Eamonn McCann — <em>War and an Irish Town</em> (1974)", ""],
    ["visit", "Museum of Free Derry, Glenfada Park, Derry", "https://www.museumoffreederry.org/"],
    ["online", "Wikipedia: Northern Ireland civil rights movement", "https://en.wikipedia.org/wiki/Northern_Ireland_civil_rights_movement"]
  ]
},
/* ------------------------------------------------------------------ MINERS' STRIKE */
{
  id: "minersstrike",
  title: "The Great Miners' Strike",
  place: "Coalfields across Britain; Orgreave, South Yorkshire",
  date: "6 March 1984 – 3 March 1985",
  year: 1984, lat: 53.3790, lon: -1.3730, theme: "labour",
  teaser: "For a whole year, the miners of Yorkshire, Scotland, Wales, Kent and the north-east stayed out to save their pits and their villages. The government was ready for them. It was the longest and most bitter industrial dispute in modern British history.",
  hero: "mnRally",
  background: `
<p>Britain's coal industry had been nationalised in 1947 and was run by the National Coal Board (NCB). Employment had fallen from a peak of a million in the 1920s to about 231,000; in 1984, 173 pits were still working.[1]</p>
<ul>
  <li>The National Union of Mineworkers (NUM) had won national strikes in 1972 and 1974; the second helped bring down Edward Heath's Conservative government.[1]</li>
  <li>In 1978 a leaked Conservative report, the Ridley Plan, set out how a future government could resist and defeat a strike in a nationalised industry.[1]</li>
  <li>Margaret Thatcher's government built up coal stocks at the power stations, set up mobile police units that could move between counties, and appointed Ian MacGregor to run the Coal Board.[1]</li>
  <li>The NUM, led by Arthur Scargill, had three times failed to win the 55 per cent needed in a national ballot for strike action.[1]</li>
</ul>`,
  people: [
    { n: "Arthur Scargill", r: "President of the NUM, who led the strike and refused to call a national ballot." },
    { n: "Margaret Thatcher", r: "The Conservative Prime Minister, who called the striking miners 'the enemy within'." },
    { n: "Ian MacGregor", r: "Chairman of the National Coal Board." },
    { n: "David Jones and Joe Green", r: "Two pickets who died on picket lines in 1984; striking families remembered them at their marches." },
    { n: "Ann Lilburn", r: "A Northumberland miner's wife and the mother of two strikers, who chaired the national Women Against Pit Closures movement." },
    { n: "The miners of Nottinghamshire", r: "Most of whom kept working, and later formed a breakaway union, the Union of Democratic Mineworkers." }
  ],
  happened: `
<p>On 5 March 1984 the Coal Board announced the "accelerated closure" of five pits, including Cortonwood in South Yorkshire, which its miners had been told was safe. The next day it said that 20 pits would close, with the loss of 20,000 jobs. The strike began at Cortonwood and spread across Yorkshire, Scotland, South Wales, Kent and the north-east.[1]</p>
<p>The NUM called the strike area by area and never held a national ballot. Most miners in Nottinghamshire and other Midlands coalfields kept working, and flying pickets from Yorkshire tried to stop them.[1]</p>
<ul>
  <li><strong>Orgreave:</strong> on 18 June 1984 thousands of pickets tried to stop lorries leaving the coking plant at Orgreave, near Rotherham. Mounted police charged them in one of the most violent clashes in British industrial history. Seventy-one pickets were charged with riot, which could carry a life sentence — but the trials collapsed when the police evidence was found to be unreliable.[2]</li>
  <li><strong>The courts:</strong> in September 1984 the High Court ruled the strike unlawful in England and Wales because there had been no national ballot; in Scotland it was ruled lawful.[1]</li>
  <li><strong>The women:</strong> women in the pit villages organised communal kitchens, food parcels and then picket lines and rallies. Women Against Pit Closures began among working-class women in Barnsley; in August 1984, 23,000 of them marched in London.[3]</li>
  <li><strong>Solidarity:</strong> few unions gave official support, but support groups across the country raised money and food — among them Lesbians and Gays Support the Miners.[1]</li>
</ul>
<p>Through the winter, hardship drove more miners back to work. On 3 March 1985, almost a year after it began, the strike ended, and the miners marched back behind their banners.[1]</p>`,
  gallery: ["mnPolice", "mnOrgreave"],
  sources: [
    ["Wikipedia, 'UK miners' strike (1984–1985)', on the background, the Ridley Plan, the closures, the ballot, the court rulings, the end of the strike and the closure of the pits.", "https://en.wikipedia.org/wiki/UK_miners%27_strike_(1984%E2%80%931985)"],
    ["Wikipedia, 'Battle of Orgreave', on 18 June 1984, the riot charges, the collapse of the trials and the compensation.", "https://en.wikipedia.org/wiki/Battle_of_Orgreave"],
    ["Wikipedia, 'Women Against Pit Closures', on the women's movement in the coalfields.", "https://en.wikipedia.org/wiki/Women_Against_Pit_Closures"],
    ["Seumas Milne, <em>The Enemy Within: The Secret War Against the Miners</em> (Verso, 1994; 4th edition 2014).", ""],
    ["Francis Beckett and David Hencke, <em>Marching to the Fault Line</em> (Constable, 2009).", ""]
  ],
  next: `
<ul>
  <li><strong>The pits close:</strong> the miners' defeat allowed the closure of most of Britain's collieries. Of the 175 pits working in 1983, every one had closed by the end of 2015. The industry was privatised in 1994.[1]</li>
  <li><strong>The villages:</strong> poverty rose in the former coalfields; by 1994, Grimethorpe in South Yorkshire was the poorest settlement in the country.[1]</li>
  <li><strong>The unions:</strong> the defeat weakened the whole trade union movement, and the number of strikes fell sharply.[1]</li>
  <li><strong>Orgreave:</strong> in 1991 South Yorkshire Police paid £425,000 to 39 miners for assault, wrongful arrest and malicious prosecution. Campaigners fought for decades for an inquiry; one was set up in 2025.[2]</li>
</ul>`,
  why: `
<p>The miners' strike was a fight over whether whole communities could be closed down by a decision in London. It became a turning point in British history.</p>
<ul>
  <li>It marked the end of the post-war settlement in industry and the beginning of a Britain with far weaker unions.</li>
  <li>It drew women in the pit villages into politics as never before, and built unexpected alliances, from gay and lesbian Londoners to striking families.</li>
  <li>Orgreave raised lasting questions about the use of the police against strikers and the truthfulness of police evidence.</li>
</ul>`,
  debates: `
<h3>At the time</h3>
<p>The government and most newspapers presented the strike as an illegal attack on democracy led by a union boss who would not let his members vote. Strikers saw it as a fight for jobs, communities and the right of the coalfields to exist, against a government that had planned the confrontation.[1]</p>
<h3>Historians' debates</h3>
<ul>
  <li><strong>The ballot:</strong> many historians see the NUM's refusal to hold a national ballot as its critical mistake, dividing the union and costing it support; others argue that a ballot would have let the government pick off the coalfields one by one.[1]</li>
  <li><strong>Were the closures inevitable?</strong> Coal mining was declining across the developed world. Critics of the government argue that the speed and scale of closure, and its human cost, were political choices.[1]</li>
  <li><strong>The state:</strong> the use of police, the security services and the courts against the strike is still being investigated and argued over.</li>
</ul>`,
  evidence: `
<ul>
  <li>Cabinet papers released under the thirty-year rule, which show the government's preparations.</li>
  <li>Film of Orgreave, and the records of the collapsed riot trials.[2]</li>
  <li>Oral histories collected in mining communities, and the banners, badges and songs of the strike.</li>
</ul>`,
  memory: `
<ul>
  <li>Miners' galas in Durham and elsewhere still march behind the banners of closed pits.</li>
  <li>The strike lives on in films such as <em>Brassed Off</em> (1996), <em>Billy Elliot</em> (2000) and <em>Pride</em> (2014).</li>
  <li>The Orgreave Truth and Justice Campaign kept the demand for an inquiry alive for forty years.</li>
</ul>`,
  questions: [
    "Should the NUM have held a national ballot? What difference might it have made?",
    "Why did the women of the pit villages become so important to the strike?",
    "Were the pit closures an economic necessity, or a political choice?",
    "What does Orgreave tell us about the relationship between the police and the state?"
  ],
  similar: [
    { id: "lgsm" }, { id: "merthyr1831" }, { id: "dockstrike1889" }, { id: "jiuvalley" },
    { name: "1926 United Kingdom general strike", text: "The last time British workers struck on such a scale.", url: "https://en.wikipedia.org/wiki/1926_United_Kingdom_general_strike" }
  ],
  more: [
    ["read", "Seumas Milne — <em>The Enemy Within</em> (1994)", ""],
    ["watch", "<em>Pride</em> (2014), directed by Matthew Warchus", ""],
    ["visit", "National Coal Mining Museum for England, Wakefield", "https://www.ncm.org.uk/"],
    ["online", "Wikipedia: UK miners' strike (1984–1985)", "https://en.wikipedia.org/wiki/UK_miners%27_strike_(1984%E2%80%931985)"]
  ]
},
/* ------------------------------------------------------------------ PRAYER BOOK REBELLION */
{
  id: "prayerbook1549",
  title: "The Prayer Book Rebellion",
  place: "Cornwall and Devon, England",
  date: "June – August 1549",
  year: 1549, lat: 50.4710, lon: -4.7230, theme: "language",
  teaser: "When the government ordered every church to use a new English prayer book, the farmers, tinners and fishermen of Cornwall and Devon rose up. 'We the Cornish men, whereof certain of us understand no English, utterly refuse this new English,' they declared. Thousands were killed.",
  hero: "pbSampford",
  background: `
<p>In the 1530s and 1540s, Henry VIII broke with Rome and dissolved the monasteries. Under his young son Edward VI, the government of the Lord Protector, the Duke of Somerset, pushed the Reformation much further.[1]</p>
<ul>
  <li>Processions and pilgrimages were banned, and commissioners stripped churches of images. In Cornwall, the commissioner William Body was murdered at Helston in 1548.[1]</li>
  <li>The closure of monasteries and colleges such as Glasney had ended the learning that had kept Cornish culture alive.[1]</li>
  <li>Prices were soaring: wheat had quadrupled in two years. Common land was being enclosed, and a new tax on sheep hit a sheep-farming region hard.[1]</li>
  <li>In far west Cornwall, most ordinary people spoke Cornish. The Latin Mass had at least been familiar; an English service was a language many of them did not speak.[1]</li>
</ul>
<p>The Act of Uniformity of 1549 made the Latin services illegal from Whitsunday, 9 June 1549, and ordered the use of Thomas Cranmer's new English Book of Common Prayer.[1]</p>`,
  people: [
    { n: "Sir Humphrey Arundell", r: "A Catholic landowner from Helland, near Bodmin, who led the Cornish rebels. He was hanged, drawn and quartered in 1550." },
    { n: "Henry Bray", r: "The Mayor of Bodmin, where the Cornish army gathered." },
    { n: "John Winslade", r: "A Catholic landowner of Tregarrick, another leader of the Cornish rising." },
    { n: "Lord John Russell", r: "The royal commander sent to crush the rebellion, with an army that included Italian arquebusiers." },
    { n: "Thomas Cranmer", r: "Archbishop of Canterbury, author of the prayer book, who wrote a scornful reply to the rebels' demands." },
    { n: "Robert Welsh", r: "The vicar of St Thomas near Exeter, hanged in chains from his own church tower." }
  ],
  happened: `
<p>On Whit Monday, the parishioners of Sampford Courtenay in Devon made their priest put on his old vestments and say the Mass in Latin, calling the new service "but like a Christmas game". When magistrates came to enforce the change, a supporter of the new book was killed with a pitchfork.[1]</p>
<p>The rising spread fast. In Cornwall an army gathered at Bodmin under Henry Bray, Humphrey Arundell and John Winslade; it besieged gentry who had taken refuge in St Michael's Mount and Trematon Castle, then marched east across the Tamar. Together the Cornish and Devon rebels — farmers, tinners and fishermen, carrying the banner of the Five Wounds of Christ — besieged Exeter for more than a month.[1]</p>
<p>Their demands, the Articles of the Western Rebels, called for the old Mass and ceremonies. The eighth article said: "We the Cornish men (whereof certain of us understand no English) utterly refuse this new English."[1] There was a class edge too. One slogan went: "Kill all the gentlemen and we will have the Six Articles up again"; Somerset himself wrote that the rebels of 1549 had "conceived a wonderful hate against the gentlemen".[1]</p>
<p>The government's answer was an army. In a series of battles in August — Fenny Bridges, Woodbury Common, Clyst St Mary, Clyst Heath and finally Sampford Courtenay — the rebels were destroyed:[1]</p>
<ul>
  <li>At Clyst Heath, according to the chronicler John Hayward, up to 900 bound and gagged prisoners had their throats cut in ten minutes.</li>
  <li>At Sampford Courtenay, Russell reported killing five or six hundred rebels, and seven hundred more as they fled.</li>
  <li>In all, an estimated 5,500 people died.</li>
</ul>`,
  gallery: ["pbBook"],
  sources: [
    ["Wikipedia, 'Prayer Book Rebellion', on the religious and economic background, the Cornish language, the outbreak at Sampford Courtenay, the demands, the battles, the reprisals and the 2007 apology.", "https://en.wikipedia.org/wiki/Prayer_Book_Rebellion"],
    ["Wikipedia, 'Cornish language', on the language's decline after the 16th century and its revival.", "https://en.wikipedia.org/wiki/Cornish_language"],
    ["Frances Rose-Troup, <em>The Western Rebellion of 1549</em> (Smith, Elder, 1913).", ""],
    ["Mark Stoyle, <em>West Britons: Cornish Identities and the Early Modern British State</em> (University of Exeter Press, 2002).", ""],
    ["Anthony Fletcher and Diarmaid MacCulloch, <em>Tudor Rebellions</em> (Routledge, 6th edition 2016).", ""]
  ],
  next: `
<ul>
  <li><strong>Reprisals:</strong> the Provost Marshal, Sir Anthony Kingston, toured the West Country hanging suspected rebels, among them the Mayor of Bodmin and several priests. Arundell and Winslade were taken to London; Arundell was executed, and his lands were given to Sir Gawen Carew.[1]</li>
  <li><strong>A language pushed aside:</strong> the government came to associate Cornish with rebellion. The prayer book was translated into Welsh, but never into Cornish — one reason the language declined so fast. By 1700 it was endangered.[1]</li>
  <li><strong>An apology:</strong> in 2007 the Bishop of Truro, Bill Ind, said that the English government had "behaved brutally and stupidly and killed many Cornish people", and that he was sorry.[1]</li>
</ul>`,
  why: `
<p>The Prayer Book Rebellion was one of the bloodiest risings in English history, and one of the most important moments in the history of Cornwall.</p>
<ul>
  <li>It shows ordinary people defending their faith, their customs and their language against changes imposed from London.</li>
  <li>Its suppression helped push the Cornish language towards extinction — a loss now being slowly reversed.</li>
  <li>It happened in the same summer as Kett's Rebellion in Norfolk: 1549 was a year of rebellion across England.</li>
</ul>`,
  debates: `
<h3>At the time</h3>
<p>The government called the rebels papists and traitors. Cranmer asked why the Cornish should object to an English service when they had not understood the Latin one either.[1]</p>
<h3>Historians' debates</h3>
<ul>
  <li><strong>Religion, money or language?</strong> Historians such as Anthony Fletcher argue the rising was driven above all by religion and economic hardship rather than language; others, such as Mark Stoyle, emphasise Cornish identity.[1]</li>
  <li><strong>A class war?</strong> The attacks on the gentry and the demands to limit their households suggest a social revolt as well as a religious one — a view held by contemporaries such as Cranmer and Somerset.[1]</li>
  <li><strong>How many died?</strong> The figure of about 5,500 is an estimate; contemporary accounts of the battles and reprisals vary.</li>
</ul>`,
  evidence: `
<ul>
  <li>The rebels' own Articles, which survive with Cranmer's reply.</li>
  <li>John Hooker's eyewitness account of the siege of Exeter.</li>
  <li>The town accounts of Plymouth, which record the cost of timber for gallows.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The rebellion is remembered in Cornwall as part of the story of Cornish identity, and the language whose decline it hastened has been revived since the twentieth century.</li>
</ul>`,
  questions: [
    "Why might a new prayer book cause a rebellion?",
    "Was the rebellion about religion, money, language or class — or all of them?",
    "Why do you think the prayer book was translated into Welsh but not into Cornish?",
    "Does an apology made more than 450 years later matter?"
  ],
  similar: [
    { id: "kett" }, { id: "peasants" }, { id: "bluebooks1847" }, { id: "trefechan" },
    { name: "The Cornish rebellion of 1497", text: "An earlier Cornish rising, against taxes for a war in Scotland.", url: "https://en.wikipedia.org/wiki/Cornish_rebellion_of_1497" }
  ],
  more: [
    ["read", "Mark Stoyle — <em>West Britons</em> (2002)", ""],
    ["read", "Anthony Fletcher and Diarmaid MacCulloch — <em>Tudor Rebellions</em>", ""],
    ["visit", "St Andrew's church, Sampford Courtenay, Devon", ""],
    ["online", "Wikipedia: Prayer Book Rebellion", "https://en.wikipedia.org/wiki/Prayer_Book_Rebellion"]
  ]
},
/* ------------------------------------------------------------------ CANUTS */
{
  id: "canuts1831",
  title: "Live Working or Die Fighting: The Silk Weavers of Lyon",
  place: "La Croix-Rousse, Lyon, France",
  date: "November 1831 and April 1834",
  year: 1831, lat: 45.7740, lon: 4.8320, theme: "labour",
  teaser: "The silk weavers of Lyon asked only for a fair price for their work. When the merchants refused, they came down from their hill under a black flag, beat the army, and held France's second city — one of the first great workers' risings of the industrial age.",
  hero: "cnPontMorand",
  background: `
<p>In the early nineteenth century, half the people of Lyon depended on the silk industry. Its products were luxuries, much of them sold to North America, and the trade rose and fell with the world economy.[1]</p>
<ul>
  <li>At the top were about 1,400 merchant-manufacturers, the <em>fabricants</em>, who financed production and sold the silk.[1]</li>
  <li>Below them were about 8,000 master weavers, the <em>canuts</em>, who owned two to six looms each and were paid by the piece. They employed some 30,000 journeymen and apprentices, who usually lived with them. Women did many of the skilled jobs, for lower pay.[1]</li>
  <li>Most workshops were in the tall houses of the Croix-Rousse, a hill above the city, built with high ceilings for the Jacquard looms.[1]</li>
  <li>The law of the French Revolution banned trade unions and strikes. After a crisis in 1825, the canuts formed mutual-aid societies instead.[1]</li>
</ul>`,
  people: [
    { n: "The canuts", r: "The master silk weavers of Lyon and their journeymen, apprentices and women workers." },
    { n: "Louis Bouvier-Dumolart", r: "The prefect of the Rhône, who brokered a minimum price for silk in October 1831, and was dismissed for it." },
    { n: "The fabricants", r: "The merchant-manufacturers, 104 of whom refused to pay the agreed rate." },
    { n: "Marshal Soult", r: "Napoleon's former marshal, who led 20,000 troops to retake the city in December 1831." },
    { n: "Adolphe Thiers", r: "The Interior Minister in 1834, who crushed the second revolt — and, as head of government, the Paris Commune in 1871." }
  ],
  happened: `
<p>In 1831 the silk trade was in slump and the canuts' piece-rates kept falling. On 18 October they asked the prefect to help them negotiate a fixed minimum price, a <em>tarif</em>. He brought weavers and merchants together, and on 26 October a rate was agreed.[1]</p>
<p>But 104 merchants refused to pay it, saying it violated the freedom of enterprise won by the Revolution. On 10 November they rejected the weavers' claims outright.[1]</p>
<ul>
  <li><strong>21 November 1831:</strong> several hundred weavers marched through the Croix-Rousse, closing the workshops still at work, and put up barricades. They came down into Lyon under a black flag. A motto later associated with them read: "Live working or die fighting."[1]</li>
  <li><strong>22 November:</strong> they captured the Bon-Pasteur barracks and its arsenal. The National Guard, recruited largely from the canuts themselves, changed sides. In a day of fighting about 170 people were killed — around 100 soldiers and 69 civilians.[1]</li>
  <li><strong>The city is theirs:</strong> the general and the mayor fled. The weavers held the town hall — but, having risen only to get their tarif, they had no plan to take power, and refused to let their rising be used for politics.[1]</li>
</ul>
<p>On 3 December, Marshal Soult marched into Lyon with 20,000 troops. There was no fighting and no negotiation. The tarif was abolished, the prefect dismissed, the National Guard disbanded, and a fort built to cut the Croix-Rousse off from the city.[1]</p>`,
  gallery: ["cnCroixRousse", "cnFanion", "cn1834"],
  sources: [
    ["Wikipedia, 'Canut revolts', on the silk industry, the tarif, the revolts of 1831 and 1834, the casualties and the consequences.", "https://en.wikipedia.org/wiki/Canut_revolts"],
    ["Fernand Rude, <em>La Révolte des canuts, 1831–1834</em> (La Découverte, 2001).", ""],
    ["Robert J. Bezucha, <em>The Lyon Uprising of 1834: Social and Political Conflict in the Early July Monarchy</em> (Harvard University Press, 1974).", ""]
  ],
  next: `
<ul>
  <li><strong>The second revolt:</strong> in April 1834, with workers' associations now linked to republican secret societies, the trial of strike leaders and a new law against associations sparked a second rising. The canuts dated their orders by the revolutionary calendar. Thiers withdrew the troops, surrounded the city and took it back street by street, shelling the Croix-Rousse. Between 100 and more than 600 people were killed in what Lyon called its "bloody week". The captured insurgents were tried in a huge trial in Paris in 1835 and sentenced to deportation or prison.[1]</li>
  <li><strong>A third rising</strong> came in 1848, the year of revolutions across Europe.[1]</li>
  <li><strong>The idea spreads:</strong> the canut revolts gave workers a new sense of their shared interests, and fed the socialist and anarchist movements of the century that followed.[1]</li>
</ul>`,
  why: `
<p>The canut revolts were among the first great uprisings of the industrial age — workers rising not for a king or a republic, but for a fair price for their labour.</p>
<ul>
  <li>They asked a question that has never gone away: should the price of work be set only by the market, or should workers have a say?</li>
  <li>Their black flag later became a symbol of anarchism.</li>
  <li>The tactics used to crush them in 1834 were used again, by the same man, against the Paris Commune in 1871.</li>
</ul>`,
  debates: `
<h3>At the time</h3>
<p>King Louis-Philippe blamed republicans, and his prime minister blamed socialist propaganda and royalist plotters; one of the king's generals insisted poverty had been "exaggerated".[1] For the radical press, the revolt proved that the July Monarchy served the rich.</p>
<h3>Historians' debates</h3>
<ul>
  <li><strong>Economic or political?</strong> The 1831 revolt was mainly about wages; historians debate how far the 1834 rising was driven by republicans rather than by the weavers' own grievances.[1]</li>
  <li><strong>Workers or masters?</strong> The canuts were small masters who employed others. Historians ask whether this was a revolt of the working class or of a threatened artisan middle.</li>
</ul>`,
  evidence: `
<ul>
  <li><em>L'Écho de la Fabrique</em>, the weavers' own newspaper, founded in 1831.</li>
  <li>The letters of King Louis-Philippe and his ministers, and the reports of Marshal Soult.[1]</li>
  <li>Prints and paintings of the fighting, now in the Musée Gadagne in Lyon.</li>
</ul>`,
  memory: `
<ul>
  <li>The canuts are a proud part of Lyon's identity; the Maison des Canuts in the Croix-Rousse shows their looms and their history.</li>
  <li>In 1834 Franz Liszt wrote a piano piece, "Lyon", headed with the motto "Live working or die fighting".[1]</li>
  <li>The song "Les Canuts", written later in the century by Aristide Bruant, is still sung.</li>
</ul>`,
  questions: [
    "Why did the merchants say a minimum price went against the principles of the French Revolution?",
    "Why do you think the weavers had no plan once they controlled the city?",
    "Who were the canuts: workers, employers, or both?",
    "What does 'live working or die fighting' tell us about how they saw their situation?"
  ],
  similar: [
    { id: "silesia" }, { id: "luddites" }, { id: "commune" }, { id: "lowell1836" },
    { name: "The Paris Commune Deep Dive", text: "The city where Thiers used the same tactics again, in 1871.", url: "#deep/paris" }
  ],
  more: [
    ["read", "Robert J. Bezucha — <em>The Lyon Uprising of 1834</em> (1974)", ""],
    ["visit", "Maison des Canuts, 10–12 rue d'Ivry, Lyon", "https://www.maisondescanuts.fr/"],
    ["online", "Wikipedia: Canut revolts", "https://en.wikipedia.org/wiki/Canut_revolts"]
  ]
},
/* ------------------------------------------------------------------ STONO */
{
  id: "stono",
  title: "The Stono Rebellion",
  place: "Stono River, near Charleston, South Carolina",
  date: "9 – 10 September 1739",
  year: 1739, lat: 32.7900, lon: -80.1300, theme: "freedom",
  teaser: "In September 1739, twenty enslaved Africans led by a man called Jemmy seized guns from a store by the Stono River and marched south toward freedom in Spanish Florida, under a banner that read 'Liberty!'. It was the largest slave rising in Britain's mainland colonies.",
  hero: "stMose",
  background: `
<p>By 1708, enslaved Africans were the majority of the population of South Carolina. Planters grew rich on rice, and kept importing captives from Africa to work the fields.[1]</p>
<ul>
  <li><strong>From Kongo:</strong> many of those enslaved in South Carolina came from the Kingdom of Kongo in central Africa, which had been Catholic since 1491. Some spoke Portuguese; some had been soldiers in Kongo's civil wars before being captured and sold.[1]</li>
  <li><strong>Freedom to the south:</strong> Spanish Florida offered freedom to people who escaped from the British colonies, if they became Catholic and served in its militia. In 1738 Spain founded Fort Mose, near St Augustine, as a settlement for them. Stono was about 150 miles from the Florida border.[1]</li>
  <li><strong>A moment of weakness:</strong> malaria had recently killed many white people in Charleston, and a new law requiring white men to carry guns to church had not yet come into force.[1]</li>
</ul>`,
  people: [
    { n: "Jemmy (or Cato)", r: "A literate enslaved man, described at the time as 'Angolan' and probably from the Kingdom of Kongo, who led the rising." },
    { n: "The Kongolese rebels", r: "About twenty men who began the march, probably former soldiers; around eighty people joined them on the road." },
    { n: "William Bull", r: "The Lieutenant Governor of South Carolina, who came upon the rebels on horseback, escaped and raised the alarm." },
    { n: "The planters' militia", r: "Armed and mounted slaveholders who caught up with the rebels at the Edisto River." }
  ],
  happened: `
<p>On 9 September 1739, Jemmy gathered about twenty Africans near the Stono River, twenty miles south-west of Charleston. They broke into Hutchinson's store by the Stono Bridge, killed the two storekeepers and took guns and ammunition.[1]</p>
<ul>
  <li><strong>"Liberty!":</strong> they marched south down the road with a banner that read "Liberty!", chanting the word together. They burned plantations and killed white people along the way, and gathered recruits — some of them reluctant — until they were about eighty strong.[1]</li>
  <li><strong>The alarm:</strong> Lieutenant Governor William Bull and five companions rode into them, turned and escaped, and raised the militia.[1]</li>
  <li><strong>The Edisto River:</strong> the next day the armed and mounted militia caught them near the Edisto River. In the fight that followed, most of the rebels were killed or captured. Some escaped; a week later, about thirty miles away, they fought another battle.[1]</li>
</ul>
<p>Accounts of the dead vary: roughly 20 to 30 white colonists, and between 35 and 50 or more of the rebels. The colonists put the heads of executed rebels on stakes along the roads as a warning. Most of those captured were executed; a few were sold to the West Indies.[1]</p>`,
  gallery: ["stKongoCross", "stMoseMarker"],
  sources: [
    ["Wikipedia, 'Stono Rebellion', on the colony, the Kongolese background, Spanish Florida, the events of 9–10 September, the casualties and the Negro Act of 1740.", "https://en.wikipedia.org/wiki/Stono_Rebellion"],
    ["John K. Thornton, 'African Dimensions of the Stono Rebellion', <em>American Historical Review</em> 96:4 (1991).", ""],
    ["Peter H. Wood, <em>Black Majority: Negroes in Colonial South Carolina from 1670 through the Stono Rebellion</em> (Knopf, 1974).", ""],
    ["Mark M. Smith (ed.), <em>Stono: Documenting and Interpreting a Southern Slave Revolt</em> (University of South Carolina Press, 2005).", ""]
  ],
  next: `
<ul>
  <li><strong>The Negro Act of 1740:</strong> South Carolina passed a harsh new slave code. It banned enslaved people from growing their own food, gathering in groups, earning money or learning to read, and made it far harder for owners to free them. Parts of it stayed in force until 1865.[1]</li>
  <li><strong>A halt to the trade:</strong> planters blamed newly arrived Africans and stopped imports through Charleston for ten years; when they resumed, they avoided the Kongo-Angola region.[1]</li>
  <li><strong>More risings:</strong> further revolts broke out in South Carolina and Georgia over the next two years.[1]</li>
</ul>`,
  why: `
<p>The Stono Rebellion was the largest rising of enslaved people in Britain's mainland North American colonies, and a declaration — in a single word on a banner — of what slavery denied.</p>
<ul>
  <li>Its leaders were Africans with their own history, faith and military skills, not passive victims.</li>
  <li>It shows how the rivalries of empires — Spain offering freedom to Britain's slaves — could open paths to liberty.</li>
  <li>Its legacy, the Negro Act, shaped the laws of slavery in South Carolina for more than a century.</li>
</ul>`,
  debates: `
<h3>At the time</h3>
<p>Colonial officials blamed Spanish agents in Florida and newly imported Africans, and wrote of the rebels as savages. They passed laws on the assumption that white people could judge the character of Black people.[1]</p>
<h3>Historians' debates</h3>
<ul>
  <li><strong>African or American?</strong> The historian John Thornton showed that the rebels were probably Catholic soldiers from Kongo, which helps explain their discipline and their banner; Mark M. Smith links the timing of the rising, the day after the Catholic feast of the Nativity of Mary, to their faith.[1]</li>
  <li><strong>Why September 1739?</strong> Historians point to the malaria epidemic, the coming gun law and the promise of Fort Mose — and suggest the rebels chose a Sunday, when planters would be at church.[1]</li>
  <li><strong>How many?</strong> The surviving accounts disagree about numbers, and almost all were written by the colonists.</li>
</ul>`,
  evidence: `
<ul>
  <li>A report by an anonymous colonist, sent to Georgia days after the rising, and official reports by William Bull.</li>
  <li>The records of the South Carolina assembly, including the Negro Act of 1740.</li>
  <li>A family account told in the 1930s by George Cato, who said he was the great-great-grandson of the rebel leader.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The site where the rising began was declared a National Historic Landmark in 1974, and a historical marker stands near the Stono River.[1]</li>
  <li>Fort Mose, the free Black settlement the rebels hoped to reach, is now a historic state park in Florida.</li>
</ul>`,
  questions: [
    "What can a single word on a banner — 'Liberty!' — tell us about the rebels?",
    "How did the rebels' African background shape their rising?",
    "Why did Spain offer freedom to people escaping from the British colonies?",
    "Most accounts of Stono were written by the colonists. How should historians read them?"
  ],
  similar: [
    { id: "tacky" }, { id: "germancoast" }, { id: "baptistwar" }, { id: "palmares" },
    { name: "Fort Mose", text: "The free Black settlement in Spanish Florida.", url: "https://en.wikipedia.org/wiki/Fort_Mose_Historic_State_Park" }
  ],
  more: [
    ["read", "Peter H. Wood — <em>Black Majority</em> (1974)", ""],
    ["read", "Mark M. Smith (ed.) — <em>Stono: Documenting and Interpreting a Southern Slave Revolt</em> (2005)", ""],
    ["visit", "Fort Mose Historic State Park, St Augustine, Florida", ""],
    ["online", "Wikipedia: Stono Rebellion", "https://en.wikipedia.org/wiki/Stono_Rebellion"]
  ]
}
);
