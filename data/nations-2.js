/* National stories from below, batch 2 (4 December 2026): Britain, the United States, South Africa, Ireland, France,
   Germany, Japan, Australia and Italy. Same template as data/nations.js. Footnotes [n] refer to each country's sources. */
window.NATIONS = window.NATIONS || [];
window.NATIONS.push(
/* ================================================================== BRITAIN */
{
  id: "uk", country: "United Kingdom",
  title: "Britain from below",
  teaser: "Peasants who marched on London, Chartists who waited sixty years for the vote, match women, miners and suffragettes, the Windrush generation and the women of Greenham: how the people of Britain won the rights the country is proud of — and what its empire cost others.",
  hero: "peterloo",
  intro: `<p>Britain likes to tell its history as a story of slow, peaceful progress: the "mother of parliaments", the country that abolished the slave trade, the people who stood alone in 1940 and built the welfare state. There is truth in each of these. But the vote, the right to organise, the eight-hour day and the NHS were not handed down from above — they were fought for, often for generations, by people who were jailed, transported, sacked or shot. And much of Britain's wealth and power was built on an empire whose subjects had no vote at all.</p>`,
  told: [
    ["The mother of parliaments.", "Parliament is old, but democracy is young. Before 1832 only a small minority of men could vote; most working men got the vote only in 1918, and women on equal terms with men only in 1928.[2][3]"],
    ["Britain abolished slavery.", "Britain did abolish slavery in its empire in 1833 — after decades of campaigning and of rebellions by the enslaved. Parliament compensated the slave owners with £20 million; the enslaved received nothing.[1]"],
    ["A peaceful, tolerant nation.", "At home, change often came only after Peterloo, Tonypandy, Cable Street and Southall. Abroad, British troops fired on unarmed crowds at Amritsar in 1919, and in Kenya in the 1950s detainees were tortured; Britain agreed in 2013 to compensate more than 5,000 of them.[4][5]"]
  ],
  chapters: [
    { id: "medieval", years: "60 – 1649", title: "Peasants, rebels and the world turned upside down",
      lede: "Long before there was a working class, the people of these islands rose against taxes, enclosure and lords.",
      body: `<p>In 60 CE Boudica led the Iceni against Roman rule. In 1381 the peasants of Kent and Essex marched on London against a poll tax and serfdom; in 1450 Jack Cade's rebels came back. In 1549 Robert Kett's rebels camped outside Norwich against the enclosure of common land, and in the West Country people rose against an English prayer book in a language many did not speak. In the English Revolution of the 1640s, common soldiers at Putney argued that every man should have a vote, and the Diggers dug up the commons to grow food for the poor.</p>`,
      paid: "Rebels executed in their hundreds after almost every rising.",
      stories: ["boudica", "peasants", "cade1450", "kett", "prayerbook1549", "putney", "diggers"] },
    { id: "industry", years: "1811 – 1848", title: "Machines, Peterloo and the Charter",
      lede: "The world's first industrial nation was built by people who had no say in how they were governed.",
      body: `<p>Handloom weavers broke the machines that were destroying their trade. At Peterloo in 1819 cavalry charged a peaceful crowd that had come to demand the vote. Farm labourers rose in the Swing riots; ironworkers in Merthyr raised the red flag; the Tolpuddle labourers were transported for forming a union. The Reform Act of 1832 gave the vote to many middle-class men but almost no workers, and the Chartists' six demands — votes for all men, the secret ballot and more — were rejected again and again.</p>`,
      paid: "Workers transported to Australia or hanged; women, who were left out of the Charter itself.",
      stories: ["luddites", "peterloo", "swing", "merthyr1831", "tolpuddle", "newport", "kennington1848"] },
    { id: "empire", years: "1807 – 1960s", title: "Empire",
      lede: "Britain's empire was the largest the world has seen. Its subjects told a different story from its rulers.",
      body: `<p>Britain abolished its slave trade in 1807 and slavery in its colonies in 1833, compensating owners with £20 million; around 800,000 freed people were recorded in the claims.[1] In India, British troops under General Dyer fired on a crowd at Amritsar in 1919, killing between 379 and 1,500 or more people.[4] In Kenya in the 1950s the Mau Mau war brought mass detention camps where detainees were tortured.[5] Across the empire, people organised for freedom — and Britain eventually left.</p>`,
      paid: "The enslaved and the colonised, who are often missing from Britain's own story of itself.",
      stories: [] },
    { id: "labour", years: "1880 – 1939", title: "Unions, suffragettes and hunger marches",
      lede: "The organised working class and the women's movement changed what British democracy meant.",
      body: `<p>The match women of Bryant & May and the London dockers showed that unskilled workers could organise. Suffragettes smashed windows and went on hunger strike for the vote. In 1918 most men over 21 and some women over 30 got the vote; in 1928 women got it on the same terms as men.[2][3] In the General Strike of 1926 some 1.7 million workers came out in support of locked-out miners — and lost.[6] In the 1930s hunger marchers walked from Jarrow, ramblers trespassed on Kinder Scout, and East Londoners blocked a fascist march at Cable Street.</p>`,
      paid: "Strikers sacked and blacklisted; miners whose wages were cut after 1926.",
      stories: ["matchwomen", "dockstrike1889", "suffragettes", "tonypandy1910", "glasgow", "kinder", "cablestreet", "jarrow1936"] },
    { id: "welfare", years: "1945 – 1979", title: "The welfare state and who it left out",
      lede: "After the war, Britain built the NHS and the welfare state. New citizens and old minorities fought to be included.",
      body: `<p>The National Health Service opened in 1948, free at the point of use.[7] The same year the <em>Empire Windrush</em> brought one of the first groups of Caribbean migrants. Black Britons fought the colour bar on Bristol's buses, police harassment in Notting Hill and far-right marches at Lewisham and Southall. Women machinists at Dagenham struck for equal pay. In Northern Ireland a civil rights movement demanded fair housing and votes; on Bloody Sunday in Derry in 1972, British soldiers shot 26 unarmed civilians, killing fourteen.[8] More than 3,500 people died in the Troubles before the Good Friday Agreement of 1998.[9]</p>`,
      paid: "Black and Asian Britons facing racism at work, from landlords and from the police; Catholics in Northern Ireland.",
      stories: ["squatters1946", "bristolbus", "dagenham1968", "derry1968", "mangrove9", "grunwick", "lewisham1977", "southall1979"] },
    { id: "now", years: "1979 – today", title: "Miners, Greenham and Grenfell",
      lede: "A harder-edged Britain brought new battles — over work, peace, sexuality, money and safety.",
      body: `<p>The women of Greenham Common camped outside a nuclear missile base for nineteen years. In 1984–85 the miners struck for a year against pit closures, and lesbians and gay men raised money for them. Protesters fought Section 28 and the poll tax. At Hillsborough in 1989, 97 Liverpool supporters died after a crush; it took decades of campaigning by families to overturn the false story told about them.[10]</p>
<p>In 2018 it emerged that members of the Windrush generation had been wrongly detained, denied their rights and, in at least 83 cases, deported.[11] In 2017 the Grenfell Tower fire in west London killed more than 70 people.[12]</p>`,
      paid: "Mining communities after the pits closed; the Windrush generation; the residents of Grenfell.",
      stories: ["greenham", "minersstrike", "lgsm", "section28", "polltax1990", "dan"] }
  ],
  memory: `<ul>
  <li>Peterloo, Tolpuddle and the Chartists are remembered by trade unions and local communities, though rarely in national ceremony.</li>
  <li>Britain has expressed "regret" for Amritsar but never formally apologised.[4] It funded a memorial to the victims of the Kenya Emergency in Nairobi in 2015.[5]</li>
  <li>Statues of slave traders and imperialists have become a focus of argument, as in Bristol in 2020.</li>
</ul>`,
  debates: `<ul>
  <li><strong>Reform or revolution?</strong> Was British democracy won by peaceful reform from above, or forced by the threat of disorder from below? Historians still argue.</li>
  <li><strong>The balance sheet of empire:</strong> some stress the railways, law and institutions it left; others the famines, massacres and extraction. This remains one of the most heated arguments in British public life.[4][5]</li>
  <li><strong>The miners' strike:</strong> was it a fight for jobs and communities, or a political strike that the government had to defeat? Opinion is still divided.</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Slavery Abolition Act 1833'.", "https://en.wikipedia.org/wiki/Slavery_Abolition_Act_1833"],
    ["Wikipedia, 'Representation of the People Act 1918'.", "https://en.wikipedia.org/wiki/Representation_of_the_People_Act_1918"],
    ["Wikipedia, 'Equal Franchise Act 1928'.", "https://en.wikipedia.org/wiki/Representation_of_the_People_(Equal_Franchise)_Act_1928"],
    ["Wikipedia, 'Jallianwala Bagh massacre'.", "https://en.wikipedia.org/wiki/Jallianwala_Bagh_massacre"],
    ["Wikipedia, 'Mau Mau rebellion', including the 2013 compensation settlement.", "https://en.wikipedia.org/wiki/Mau_Mau_rebellion"],
    ["Wikipedia, '1926 United Kingdom general strike'.", "https://en.wikipedia.org/wiki/1926_United_Kingdom_general_strike"],
    ["Wikipedia, 'National Health Service'.", "https://en.wikipedia.org/wiki/National_Health_Service"],
    ["Wikipedia, 'Bloody Sunday (1972)'.", "https://en.wikipedia.org/wiki/Bloody_Sunday_(1972)"],
    ["Wikipedia, 'The Troubles'.", "https://en.wikipedia.org/wiki/The_Troubles"],
    ["Wikipedia, 'Hillsborough disaster'.", "https://en.wikipedia.org/wiki/Hillsborough_disaster"],
    ["Wikipedia, 'Windrush scandal'.", "https://en.wikipedia.org/wiki/Windrush_scandal"],
    ["Wikipedia, 'Grenfell Tower fire'.", "https://en.wikipedia.org/wiki/Grenfell_Tower_fire"]
  ]
},
/* ================================================================== UNITED STATES */
{
  id: "us", country: "United States",
  title: "The United States from below",
  teaser: "A nation founded on the promise that all men are created equal — and built on slavery and stolen land. Its story is the long fight, by the enslaved, Native nations, workers, women, disabled and gay Americans, to make that promise mean everyone.",
  hero: "selma",
  intro: `<p>The United States tells its story as one of liberty: a revolution against a king, a constitution of rights, a land of opportunity. Those ideals have inspired people across the world, including many of the rebels in this atlas. But from the beginning the country held millions in slavery and took the land of its Native nations. Almost every expansion of American freedom — to Black Americans, women, workers, immigrants, disabled and gay people — was won by people who were told to wait, and refused.</p>`,
  told: [
    ["All men are created equal.", "The Declaration of 1776 said so. The Constitution of 1787 counted each enslaved person as three-fifths of a person when sharing out seats in Congress, and slavery was abolished only in 1865, after a civil war.[1][3]"],
    ["A land of opportunity.", "For many immigrants, yes. But the Chinese Exclusion Act of 1882 banned Chinese workers, and in 1942 about 120,000 people of Japanese descent, two-thirds of them citizens, were imprisoned in camps.[7][8]"],
    ["A nation of laws and rights.", "Courts and Congress did extend rights — in 1954, 1964, 1965 and 2015 — but usually after people had marched, been beaten and sometimes died to force the issue.[9][10][11][13]"]
  ],
  chapters: [
    { id: "colony", years: "1680 – 1800", title: "Revolts before the Revolution",
      lede: "Before and alongside the revolution against Britain, other Americans were fighting for their own freedom.",
      body: `<p>In 1680 the Pueblo peoples drove the Spanish out of New Mexico. In 1739 enslaved Africans at Stono in South Carolina marched south towards freedom in Spanish Florida. In 1735 a New York jury acquitted the printer John Peter Zenger, a landmark for the freedom of the press. After independence, indebted farmers in Massachusetts closed the courts in Shays's Rebellion — one of the pressures that produced the Constitution.</p>`,
      paid: "The enslaved, whose bondage the new Constitution protected; Native nations, whose lands the new republic set out to take.[1]",
      stories: ["pueblo", "stono", "zenger1735", "shays1786"] },
    { id: "slavery", years: "1800 – 1877", title: "Slavery, removal and civil war",
      lede: "The young republic expanded west on stolen land and enslaved labour — until the conflict over slavery tore it apart.",
      body: `<p>Under the Indian Removal Act of 1830, more than 60,000 Native people from at least 18 nations were forced west of the Mississippi; on the Trail of Tears many died of exposure, disease and starvation.[2] The enslaved resisted, from the German Coast uprising of 1811 to Nat Turner's revolt of 1831. Mill girls in Lowell struck, and women at Seneca Falls demanded the vote in 1848.</p>
<p>The Civil War ended slavery: the Thirteenth Amendment abolished it in 1865, "except as punishment for a crime".[3] During Reconstruction three amendments promised citizenship and equal rights to freed people — promises that the former Confederate states soon undermined.[4]</p>`,
      paid: "The Cherokee, Muscogee, Seminole, Chickasaw and Choctaw on the Trail of Tears; the four million enslaved.",
      stories: ["germancoast", "natturner1831", "lowell1836", "senecafalls"] },
    { id: "gilded", years: "1877 – 1940", title: "Jim Crow and the labour wars",
      lede: "As the United States became the world's greatest industrial power, its workers fought for an eight-hour day — and Black Americans lived under legal segregation.",
      body: `<p>Across the South, Jim Crow laws enforced segregation and took away Black voting rights.[5] In 1921 a white mob destroyed the Greenwood district of Tulsa, one of the wealthiest Black communities in the country.[6] Workers fought pitched battles for the right to organise: the Haymarket affair in Chicago, the Bread and Roses strike in Lawrence, the massacre of miners' families at Ludlow. Women won the vote with the Nineteenth Amendment in 1920.[12] In 1935 the Wagner Act guaranteed the right to join a union and to strike.[14]</p>`,
      paid: "Black Southerners under Jim Crow; immigrants and strikers blacklisted, jailed or shot.",
      stories: ["haymarket", "lawrence", "ludlow", "scopes", "lph"] },
    { id: "civilrights", years: "1941 – 1975", title: "Civil rights and the movements",
      lede: "A war for freedom abroad sharpened the demand for freedom at home.",
      body: `<p>In 1942 about 120,000 Japanese Americans were imprisoned in camps.[8] In 1954 the Supreme Court ruled school segregation unconstitutional.[9] The civil rights movement's boycotts, sit-ins and marches — at Selma in 1965, marchers were beaten on the Edmund Pettus Bridge — forced the Civil Rights Act of 1964 and the Voting Rights Act of 1965.[10][11] Native activists occupied Alcatraz; trans women fought police at Compton's Cafeteria and the Stonewall uprising began gay liberation; disabled people founded independent living centres.</p>`,
      paid: "Civil rights workers murdered in the South; Japanese Americans who lost homes and businesses.",
      stories: ["selma", "deweys1965", "comptons", "stonewall", "alcatraz", "cil1972"] },
    { id: "now", years: "1975 – today", title: "Unfinished business",
      lede: "The rights won in the 1960s were extended — and fought over — in the decades that followed.",
      body: `<p>Disabled Americans occupied federal buildings in 1977 and crawled up the Capitol steps in 1990. ACT UP fought government neglect of AIDS. Native Hawaiians and the Standing Rock Sioux defended land and water. In 2015 the Supreme Court recognised same-sex marriage across the country.[13] In 2020 the murder of George Floyd by a Minneapolis police officer set off protests across the United States and around the world.[15]</p>`,
      paid: "The arguments over race, policing, immigration and voting rights remain among the most divisive in American life.",
      stories: ["sec504", "actup", "deafpresident", "capitolcrawl", "kahoolawe", "standingrock"] }
  ],
  memory: `<ul>
  <li>Juneteenth, marking the end of slavery in Texas in 1865, became a federal holiday in 2021.</li>
  <li>Statues of Confederate leaders have been taken down in many cities since 2015, amid fierce argument.</li>
  <li>The Japanese American incarceration was formally acknowledged by Congress in 1988, with an apology and compensation to survivors.[8]</li>
</ul>`,
  debates: `<ul>
  <li><strong>A founding on liberty or on slavery?</strong> How central slavery was to the founding is one of the sharpest arguments in American history and politics today.</li>
  <li><strong>Who won civil rights?</strong> Presidents and courts, or the movement that pushed them? Most historians now stress the movement.</li>
  <li><strong>Policing and protest:</strong> Americans disagree deeply about the protests of 2020 — over police reform, public safety and the violence that accompanied some of them.[15]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Three-fifths Compromise'.", "https://en.wikipedia.org/wiki/Three-fifths_Compromise"],
    ["Wikipedia, 'Indian Removal Act' and 'Trail of Tears'.", "https://en.wikipedia.org/wiki/Indian_Removal_Act"],
    ["Wikipedia, 'Thirteenth Amendment to the United States Constitution'.", "https://en.wikipedia.org/wiki/Thirteenth_Amendment_to_the_United_States_Constitution"],
    ["Wikipedia, 'Reconstruction era'.", "https://en.wikipedia.org/wiki/Reconstruction_era"],
    ["Wikipedia, 'Jim Crow laws'.", "https://en.wikipedia.org/wiki/Jim_Crow_laws"],
    ["Wikipedia, 'Tulsa race massacre'.", "https://en.wikipedia.org/wiki/Tulsa_race_massacre"],
    ["Wikipedia, 'Chinese Exclusion Act'.", "https://en.wikipedia.org/wiki/Chinese_Exclusion_Act"],
    ["Wikipedia, 'Internment of Japanese Americans'.", "https://en.wikipedia.org/wiki/Internment_of_Japanese_Americans"],
    ["Wikipedia, 'Brown v. Board of Education'.", "https://en.wikipedia.org/wiki/Brown_v._Board_of_Education"],
    ["Wikipedia, 'Civil Rights Act of 1964'.", "https://en.wikipedia.org/wiki/Civil_Rights_Act_of_1964"],
    ["Wikipedia, 'Voting Rights Act of 1965'.", "https://en.wikipedia.org/wiki/Voting_Rights_Act_of_1965"],
    ["Wikipedia, 'Nineteenth Amendment to the United States Constitution'.", "https://en.wikipedia.org/wiki/Nineteenth_Amendment_to_the_United_States_Constitution"],
    ["Wikipedia, 'Obergefell v. Hodges'.", "https://en.wikipedia.org/wiki/Obergefell_v._Hodges"],
    ["Wikipedia, 'National Labor Relations Act of 1935'.", "https://en.wikipedia.org/wiki/National_Labor_Relations_Act_of_1935"],
    ["Wikipedia, 'George Floyd protests'.", "https://en.wikipedia.org/wiki/George_Floyd_protests"]
  ]
},
/* ================================================================== SOUTH AFRICA */
{
  id: "southafrica", country: "South Africa",
  title: "South Africa from below",
  teaser: "From Bambatha's rebellion to the women's march on Pretoria, the Soweto students, the Durban strikes and the shack dwellers of today: how South Africans dismantled apartheid — and why freedom has not yet brought equality.",
  hero: "soweto",
  intro: `<p>South Africa's story since 1994 has been told as a miracle: a peaceful transition from apartheid to democracy, led by Nelson Mandela, and a truth commission instead of revenge. The transition was real and remarkable. But it was won by decades of struggle by ordinary people — workers, students, women, township residents — many of whom were killed or imprisoned. And the land and wealth taken under colonialism and apartheid have not been returned.</p>`,
  told: [
    ["The rainbow nation.", "In April 1994 South Africans of every race voted together for the first time.[4] Thirty years on, the country remains one of the most unequal in the world, a legacy of laws that kept the Black majority from land, education and jobs.[7]"],
    ["A peaceful transition.", "The transfer of power was negotiated, not fought. But it came after Sharpeville, Soweto and years of township uprisings, and was itself accompanied by political violence.[3]"],
    ["Truth and reconciliation.", "The Truth and Reconciliation Commission heard victims and offered amnesty to perpetrators who told the truth. Many victims felt they received the truth but not justice or reparations.[5]"]
  ],
  chapters: [
    { id: "land", years: "1906 – 1947", title: "Land and conquest",
      lede: "Before apartheid had a name, laws had already taken most of the land.",
      body: `<p>In 1906 Bambatha kaMancinza led a rising in Natal against a poll tax; it was crushed with heavy loss of life. The Natives Land Act of 1913 defined less than a tenth of the country as reserves for Black people and banned them from buying or leasing land outside them.[1]</p>`,
      paid: "Black families removed from land they had farmed for generations.",
      stories: ["bambatha"] },
    { id: "apartheid", years: "1948 – 1975", title: "Apartheid",
      lede: "From 1948 the National Party built a system of total racial segregation.",
      body: `<p>Apartheid classified every South African by race and decided where they could live, work, study and marry.[2] In 1956, some 20,000 women marched on the Union Buildings in Pretoria against the pass laws. At Sharpeville on 21 March 1960 police fired on a crowd protesting against the pass laws; the police record counted 69 dead, and later research at least 91.[3] Political organisations were banned and their leaders imprisoned. In 1973 tens of thousands of workers struck in Durban, beginning the rebirth of Black trade unions.</p>`,
      paid: "Millions forcibly removed from their homes; political prisoners on Robben Island and elsewhere.",
      stories: ["pretoria1956", "durban1973"] },
    { id: "uprising", years: "1976 – 1994", title: "Soweto and the end of apartheid",
      lede: "Schoolchildren, workers and township residents made the country ungovernable.",
      body: `<p>On 16 June 1976 students in Soweto marched against being taught in Afrikaans; police opened fire. The uprising spread across the country. Squatters at Crossroads refused to be moved. In the 1980s unions, civic associations and youth groups fought on, under states of emergency. Negotiations began after Mandela's release in 1990, and in April 1994 South Africa held its first election under universal suffrage.[4]</p>`,
      paid: "Young people shot in 1976 and after; the thousands detained, tortured or killed under the states of emergency.",
      stories: ["soweto", "crossroads", "jozipride"] },
    { id: "now", years: "1994 – today", title: "Freedom and its limits",
      lede: "Democracy brought rights on paper, and new struggles over who benefits.",
      body: `<p>The constitution of 1996 was one of the first in the world to protect people from discrimination on grounds of sexual orientation. The Truth and Reconciliation Commission heard the stories of victims and perpetrators.[5] But on 16 August 2012 police shot dead 34 striking miners at Marikana — the deadliest use of force by the security forces since 1976.[6] In 2008 at least 62 people were killed in attacks on migrants from other African countries.[8] Shack dwellers' movements such as Abahlali baseMjondolo fight for land and housing.</p>`,
      paid: "The unemployed, shack dwellers and migrants — and the families of Marikana.",
      stories: ["abahlali"] }
  ],
  memory: `<ul>
  <li>16 June is Youth Day and 9 August, the anniversary of the 1956 march, is National Women's Day.</li>
  <li>21 March, the anniversary of Sharpeville, is Human Rights Day.</li>
  <li>Marikana is commemorated each year by miners and their families, but not as a national day.[6]</li>
</ul>`,
  debates: `<ul>
  <li><strong>Who ended apartheid?</strong> Mandela and the negotiators, international sanctions, the armed struggle, or the mass movements inside the country? Most historians stress all of these together.</li>
  <li><strong>Reconciliation or justice?</strong> Was the TRC's trade of amnesty for truth the price of peace, or a betrayal of victims?[5]</li>
  <li><strong>Land:</strong> how, and how fast, land taken under colonialism and apartheid should be returned is one of the country's most divisive questions.[1][7]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Natives Land Act, 1913'.", "https://en.wikipedia.org/wiki/Natives_Land_Act,_1913"],
    ["Wikipedia, 'Apartheid'.", "https://en.wikipedia.org/wiki/Apartheid"],
    ["Wikipedia, 'Sharpeville massacre'.", "https://en.wikipedia.org/wiki/Sharpeville_massacre"],
    ["Wikipedia, '1994 South African general election'.", "https://en.wikipedia.org/wiki/1994_South_African_general_election"],
    ["Wikipedia, 'Truth and Reconciliation Commission (South Africa)'.", "https://en.wikipedia.org/wiki/Truth_and_Reconciliation_Commission_(South_Africa)"],
    ["Wikipedia, 'Marikana massacre'.", "https://en.wikipedia.org/wiki/Marikana_massacre"],
    ["Wikipedia, 'Economic inequality in South Africa'.", "https://en.wikipedia.org/wiki/Economic_inequality_in_South_Africa"],
    ["Wikipedia, 'Xenophobia in South Africa', on the attacks of 2008.", "https://en.wikipedia.org/wiki/2008_South_African_riots"]
  ]
},
/* ================================================================== IRELAND */
{
  id: "ireland", country: "Ireland",
  title: "Ireland from below",
  teaser: "United Irishmen, tithe strikers, the Land War, the Gaelic League, Dublin's locked-out workers and the Rising of 1916 — and, after independence, the women and children of the institutions and the referendums that changed a country.",
  hero: "easter1916",
  intro: `<p>Ireland's story is often told as an eight-hundred-year struggle for national freedom, ending in independence for most of the island in 1922. That struggle was real and costly. But it was also a struggle over land, labour and language, led by tenants, labourers and Irish speakers as much as by rebels with rifles. And the independent state that followed was, for decades, harsh to the women, children and poor who did not fit its ideal.</p>`,
  told: [
    ["A nation that won its freedom.", "Most of Ireland became independent in 1922 — and immediately fought a civil war over the terms, while six counties in the north remained in the United Kingdom.[2]"],
    ["A Catholic, family-centred nation.", "In the institutions of that nation, an estimated 30,000 women were confined in Magdalene laundries, and about 9,000 children died in mother and baby homes between 1922 and 1998.[3][4]"],
    ["A conservative country.", "In 2015 Ireland became the first state to legalise same-sex marriage by popular vote, and in 2018 voters repealed the constitutional ban on abortion — changes driven by grassroots campaigns.[5][6]"]
  ],
  chapters: [
    { id: "land", years: "1798 – 1893", title: "Rebellion, famine and the land",
      lede: "For most Irish people in the nineteenth century, the great question was who owned the land.",
      body: `<p>In 1798 the United Irishmen rose for a republic. In the 1830s farmers refused to pay tithes to the established Protestant church. In the Great Famine of 1845–52, between 775,000 and 1.5 million people died and more than a million emigrated.[1] In the Land War from 1879 tenants refused to pay unjust rents and ostracised land-grabbers, giving the world the word "boycott"; the Plan of Campaign continued the fight. The Gaelic League set out to save the Irish language.</p>`,
      paid: "The starving and the emigrants; evicted tenants.",
      stories: ["unitedirish", "tithewar1831", "landwar", "planofcampaign1886", "gaelicleague1893"] },
    { id: "revolution", years: "1913 – 1923", title: "Lockout, Rising and Civil War",
      lede: "Dublin's workers, then its rebels, then the whole country fought for a new Ireland — and then fought each other.",
      body: `<p>In the Dublin Lockout of 1913 some 20,000 workers were shut out for joining a union. Three years later, the Easter Rising proclaimed a republic promising equal rights to all citizens, women included. After the War of Independence, the Anglo-Irish Treaty set up the Irish Free State; the Civil War of 1922–23 was fought between its supporters and opponents.[2]</p>`,
      paid: "Workers starved back to work in 1914; the dead on all sides of the wars that followed.",
      stories: ["dublinlockout", "easter1916"] },
    { id: "state", years: "1923 – 1990s", title: "The institutions",
      lede: "The new state handed much of its welfare to religious orders — and many women and children suffered behind closed doors.",
      body: `<p>An estimated 30,000 women were confined in Magdalene laundries, where they worked unpaid; a formal state apology came only in the 2010s.[3] In the mother and baby homes, around 9,000 children — one in seven of those born there — died between 1922 and 1998.[4] In the Gaeltacht, Irish speakers campaigned in 1969 for the rights and services the state had promised them.</p>`,
      paid: "Unmarried mothers and their children; poor families whose children were taken into care.",
      stories: ["gaeltacht"] },
    { id: "now", years: "1990s – today", title: "A changed country",
      lede: "Survivors, campaigners and voters forced Ireland to face its past and change its laws.",
      body: `<p>In 2015 Irish voters approved same-sex marriage by 62%, the first time any country had done so by popular vote.[5] In 2018, 66.4% voted to repeal the Eighth Amendment, which had banned abortion.[6] In Northern Ireland, part of the United Kingdom, the Good Friday Agreement of 1998 ended most of the violence of the Troubles.</p>`,
      paid: "Survivors of the institutions, many of whom say redress has been slow and inadequate.",
      stories: [] }
  ],
  memory: `<ul>
  <li>The Rising of 1916 was commemorated with major celebrations at its centenary in 2016.</li>
  <li>National Famine Commemoration Day has been held since 2008.</li>
  <li>Survivors of the institutions have campaigned for memorials, access to records and the excavation of graves such as at Tuam.[4]</li>
</ul>`,
  debates: `<ul>
  <li><strong>Was the Famine preventable?</strong> Historians debate how far British government policy turned a crop failure into a catastrophe.[1]</li>
  <li><strong>The Rising:</strong> a heroic founding act, or an undemocratic gamble by a small minority? Both views have strong defenders.</li>
  <li><strong>Who was responsible for the institutions?</strong> The state, the churches, or families and communities that sent people there? Survivors and historians argue that all share the blame.[3][4]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Great Famine (Ireland)'.", "https://en.wikipedia.org/wiki/Great_Famine_(Ireland)"],
    ["Wikipedia, 'Irish Civil War'.", "https://en.wikipedia.org/wiki/Irish_Civil_War"],
    ["Wikipedia, 'Magdalene laundries in Ireland'.", "https://en.wikipedia.org/wiki/Magdalene_laundries_in_Ireland"],
    ["Wikipedia, 'Mother and Baby Homes Commission of Investigation'.", "https://en.wikipedia.org/wiki/Mother_and_Baby_Homes_Commission_of_Investigation"],
    ["Wikipedia, 'Thirty-fourth Amendment of the Constitution of Ireland'.", "https://en.wikipedia.org/wiki/Thirty-fourth_Amendment_of_the_Constitution_of_Ireland"],
    ["Wikipedia, 'Thirty-sixth Amendment of the Constitution of Ireland'.", "https://en.wikipedia.org/wiki/Thirty-sixth_Amendment_of_the_Constitution_of_Ireland"]
  ]
},
/* ================================================================== FRANCE */
{
  id: "france", country: "France",
  title: "France from below",
  teaser: "Jacquerie peasants, the women who marched on Versailles, the silk weavers of Lyon, the Paris Commune, May 68 and the yellow vests: the French tradition of revolt from below — and the colonies, slaves and deportees left out of the Republic's promise.",
  hero: "commune",
  intro: `<p>France tells its story as the birthplace of the Rights of Man: a nation that overthrew its king in the name of liberty, equality and fraternity, and spread those ideas around the world. The Revolution was one of the great turning points in human history, made in large part by ordinary Parisians and peasants. But the Republic's promise was long denied to women, to the enslaved in its colonies, and to the colonised peoples of its empire.</p>`,
  told: [
    ["Liberty, equality, fraternity.", "The Declaration of the Rights of Man of 1789 inspired the world.[1] But French women could not vote until 1944.[6]"],
    ["The country that abolished slavery.", "Revolutionary France abolished slavery in 1794, after the enslaved of Saint-Domingue had risen. Napoleon restored it in 1802; it was finally abolished only in 1848.[2][3]"],
    ["The Republic protects all its citizens.", "In July 1942 French police rounded up 13,152 Jews in Paris for deportation to the Nazi camps; only in 1995 did a French president apologise for the state's role.[4] On 17 October 1961 Paris police killed Algerian demonstrators; the state acknowledged 40 deaths only in 1998.[5]"]
  ],
  chapters: [
    { id: "old", years: "284 – 1789", title: "Bagaudae and Jacquerie",
      lede: "Long before the Revolution, the peasants of Gaul and France rose against their masters.",
      body: `<p>In late Roman Gaul, the Bagaudae — peasants and runaways — rebelled against imperial tax collectors. In 1358, during the Hundred Years' War, the peasants of the Jacquerie rose against the nobles who taxed them and failed to protect them, and were massacred.</p>`,
      paid: "Peasants slaughtered when the risings were put down.",
      stories: ["bagaudae", "jacquerie"] },
    { id: "revolution", years: "1789 – 1848", title: "Revolution and its limits",
      lede: "The Revolution proclaimed universal rights — and fought over who they included.",
      body: `<p>In 1789 the National Assembly adopted the Declaration of the Rights of Man and of the Citizen.[1] In October the women of Paris marched to Versailles and brought the royal family back to the city. In 1794 the Convention abolished slavery in the colonies; in 1802 Napoleon brought it back.[2][3] In 1831 and 1834 the silk weavers of Lyon rose for a fair price for their work, and in 1848 the Paris revolution brought universal male suffrage and the final abolition of slavery.[3]</p>`,
      paid: "The enslaved returned to bondage in 1802; workers shot down in June 1848.",
      stories: ["versailles", "canuts1831", "paris1848"] },
    { id: "commune", years: "1871 – 1945", title: "Commune, Republic and Occupation",
      lede: "The Third Republic was born in the blood of the Commune and ended in defeat and collaboration.",
      body: `<p>In 1871 the people of Paris ran their city as a Commune for 72 days, before government troops killed thousands in the "Bloody Week". The Dreyfus affair, in which a Jewish officer was wrongly convicted of treason, divided the country from 1894 to 1906.[7] Under the Vichy regime, French police carried out the Vel' d'Hiv roundup of July 1942.[4] Women won the vote in 1944.[6]</p>`,
      paid: "The Communards; France's Jews under Vichy.",
      stories: ["commune"] },
    { id: "empire", years: "1945 – 1962", title: "Empire and its end",
      lede: "France fought to hold its empire — in Vietnam and Algeria — and the violence came home.",
      body: `<p>France fought long colonial wars in Indochina and Algeria. On 17 October 1961, Paris police attacked a peaceful march of 30,000 Algerians; some historians estimate that 200 to 300 died, many thrown into the Seine.[5]</p>`,
      paid: "Algerians and Vietnamese; and the soldiers of both sides.",
      stories: [] },
    { id: "now", years: "1968 – today", title: "From May 68 to the yellow vests",
      lede: "Students and workers, farmers, regional minorities and the suburbs have kept France's tradition of protest alive.",
      body: `<p>In May 1968 students occupied the universities and some ten million workers struck. Farmers on the Larzac plateau stopped the army taking their land; watchmakers at Lip ran their own factory; Breton parents built Diwan schools. In 2005, after two teenagers died fleeing the police, riots spread through the suburbs.[8] From November 2018 the yellow vests protested every week against fuel taxes and the cost of living.[9]</p>`,
      paid: "The young people of the banlieues, who say they face discrimination at work and from the police.",
      stories: ["may68", "larzac", "lip", "diwan"] }
  ],
  memory: `<ul>
  <li>14 July, the storming of the Bastille, is the national day.</li>
  <li>In 1995 President Chirac recognised the French state's role in the deportation of Jews.[4]</li>
  <li>France's colonial past, and the Algerian war in particular, remains painful and contested.[5]</li>
</ul>`,
  debates: `<ul>
  <li><strong>Whose revolution?</strong> A bourgeois revolution, a peasant revolution, or a revolution of the Paris crowd? Historians have argued for two centuries.</li>
  <li><strong>The Republic and its colonies:</strong> was colonialism a betrayal of republican values, or part of them?</li>
  <li><strong>Protest and violence:</strong> the French readiness to protest in the street is celebrated by some and criticised by others, as during the yellow vest protests.[9]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Declaration of the Rights of Man and of the Citizen'.", "https://en.wikipedia.org/wiki/Declaration_of_the_Rights_of_Man_and_of_the_Citizen"],
    ["Wikipedia, 'Abolition of slavery in France'.", "https://en.wikipedia.org/wiki/Abolition_of_slavery_in_France"],
    ["Wikipedia, 'Law of 20 May 1802' and 'Victor Schœlcher'.", "https://en.wikipedia.org/wiki/Law_of_20_May_1802"],
    ["Wikipedia, 'Vel' d'Hiv Roundup'.", "https://en.wikipedia.org/wiki/Vel%27_d%27Hiv_Roundup"],
    ["Wikipedia, 'Paris massacre of 1961'.", "https://en.wikipedia.org/wiki/Paris_massacre_of_1961"],
    ["Wikipedia, 'Women's suffrage', on France in 1944.", "https://en.wikipedia.org/wiki/Women%27s_suffrage"],
    ["Wikipedia, 'Dreyfus affair'.", "https://en.wikipedia.org/wiki/Dreyfus_affair"],
    ["Wikipedia, '2005 French riots'.", "https://en.wikipedia.org/wiki/2005_French_riots"],
    ["Wikipedia, 'Yellow vests protests'.", "https://en.wikipedia.org/wiki/Yellow_vests_protests"]
  ]
},
/* ================================================================== GERMANY */
{
  id: "germany", country: "Germany",
  title: "Germany from below",
  teaser: "The Peasants' War, the barricades of 1848, the first gay rights movement, the White Rose, the East German workers of 1953 and the candles of Leipzig: Germany's radical history — and the country's long reckoning with genocide.",
  hero: "leipzig1989",
  intro: `<p>Modern Germany is often held up as a model of how a nation can face the worst crimes in its past. That reckoning was real, and hard-won — much of it pushed by a younger generation, survivors and historians against official reluctance. Germany also has a long, often forgotten history of revolt from below: peasants in 1525, democrats in 1848, workers and sailors in 1918, and the East Germans who brought down a dictatorship in 1989.</p>`,
  told: [
    ["Germany has faced its past.", "Germany has done more than most countries to confront the Holocaust.[3][7] It acknowledged the genocide of the Herero and Nama in Namibia only in 2015, and in 2021 agreed to pay €1.1 billion in development aid while rejecting legal responsibility.[1]"],
    ["Democracy was given to Germany after 1945.", "Germans fought for democracy long before — in 1848, and in the revolution of 1918 that brought down the empire and gave women the vote.[2]"],
    ["Reunification was a gift of history.", "The Wall fell because East Germans took to the streets, from the workers' rising of 1953 to the Monday demonstrations of 1989.[4][5]"]
  ],
  chapters: [
    { id: "early", years: "9 – 1525", title: "Forests and peasants",
      lede: "Germany's radical history begins with peasants demanding to be treated as free Christians.",
      body: `<p>In 1525 peasants across southern and central Germany rose in the Peasants' War, demanding an end to serfdom in their Twelve Articles. Princes' armies killed tens of thousands.</p>`,
      paid: "The peasants slaughtered after their defeat.",
      stories: ["teutoburg", "germanpeasants"] },
    { id: "1848", years: "1848 – 1914", title: "1848 and the first movements",
      lede: "Democrats, workers and pioneers of gay rights challenged the princes and the empire.",
      body: `<p>In March 1848 Berliners fought the army on the barricades for a constitution. In 1867 Karl Heinrich Ulrichs became one of the first people to speak publicly for the rights of men who loved men, and in 1897 the Scientific-Humanitarian Committee began the world's first gay rights campaign. In German South West Africa (Namibia) in 1904–08, German forces killed around 40,000 to 80,000 Herero and 10,000 Nama.[1]</p>`,
      paid: "The Herero and Nama people.",
      stories: ["berlin1848", "ulrichs1867", "whk"] },
    { id: "nazi", years: "1918 – 1945", title: "Revolution, dictatorship and genocide",
      lede: "A revolution brought democracy in 1918. Fifteen years later it was destroyed.",
      body: `<p>In November 1918 sailors and workers brought down the empire; the new republic promised an eight-hour day and votes for women.[2] After 1933 the Nazi regime crushed the unions and parties. In the Holocaust, Nazi Germany and its collaborators murdered around six million Jews, as well as millions of others.[3] A few Germans resisted, among them the students of the White Rose, executed in 1943.</p>`,
      paid: "Europe's Jews, Roma and Sinti, disabled people, gay men, political opponents and the peoples of occupied Europe.",
      stories: ["whiterose1942", "nuremberg1945"] },
    { id: "divided", years: "1949 – 1990", title: "Two Germanys",
      lede: "In East and West, citizens challenged their states.",
      body: `<p>On 16–17 June 1953 East German construction workers struck against higher work quotas, and over a million people protested in about 700 places before Soviet tanks crushed the rising.[4] In the West, a younger generation in the 1960s demanded to know what their parents had done under the Nazis.[7] At Wackersdorf, Bavarians stopped a nuclear reprocessing plant. In autumn 1989 the Monday demonstrations in Leipzig grew to hundreds of thousands; on 9 November the Berlin Wall opened.[5] Germany was reunified on 3 October 1990.[6]</p>`,
      paid: "East Germans killed trying to cross the border, and those imprisoned by the Stasi.",
      stories: ["wackersdorf", "leipzig1989"] },
    { id: "now", years: "1990 – today", title: "United Germany",
      lede: "A united Germany has confronted new questions about who belongs.",
      body: `<p>Between 2000 and 2006 the neo-Nazi National Socialist Underground murdered nine immigrants of Turkish, Greek and Kurdish descent; for years police wrongly suspected the victims' own families.[8]</p>`,
      paid: "Migrants and their families targeted by far-right violence.",
      stories: [] }
  ],
  memory: `<ul>
  <li>Memorials to the murdered Jews of Europe, "stumbling stones" outside victims' homes and preserved camps make the Holocaust part of everyday German space.[7]</li>
  <li>3 October, German Unity Day, is the national holiday.[6]</li>
  <li>Germany's colonial crimes have only recently entered public memory.[1]</li>
</ul>`,
  debates: `<ul>
  <li><strong>How did ordinary Germans come to take part in genocide?</strong> This remains one of the central questions of modern history.[3]</li>
  <li><strong>Reunification:</strong> a triumph of freedom, or a takeover that left many East Germans feeling second-class? Both views are widely held.[6]</li>
  <li><strong>Namibia:</strong> Herero and Nama representatives say the 2021 deal was negotiated without them and is not true reparation.[1]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Herero and Nama genocide'.", "https://en.wikipedia.org/wiki/Herero_and_Nama_genocide"],
    ["Wikipedia, 'German revolution of 1918–1919'.", "https://en.wikipedia.org/wiki/German_revolution_of_1918%E2%80%931919"],
    ["Wikipedia, 'The Holocaust'.", "https://en.wikipedia.org/wiki/The_Holocaust"],
    ["Wikipedia, 'East German uprising of 1953'.", "https://en.wikipedia.org/wiki/East_German_uprising_of_1953"],
    ["Wikipedia, 'Fall of the Berlin Wall'.", "https://en.wikipedia.org/wiki/Fall_of_the_Berlin_Wall"],
    ["Wikipedia, 'German reunification'.", "https://en.wikipedia.org/wiki/German_reunification"],
    ["Wikipedia, 'Vergangenheitsbewältigung'.", "https://en.wikipedia.org/wiki/Vergangenheitsbew%C3%A4ltigung"],
    ["Wikipedia, 'National Socialist Underground'.", "https://en.wikipedia.org/wiki/National_Socialist_Underground"]
  ]
},
/* ================================================================== JAPAN */
{
  id: "japan", country: "Japan",
  title: "Japan from below",
  teaser: "A province held by peasants, Christian rebels at Shimabara, the silk farmers of Chichibu, the rice rioters of 1918, the fishing families of Minamata and the farmers who fought Narita airport: Japan's story from below — and the empire it built.",
  hero: "minamata",
  intro: `<p>Japan's modern story is often told as one of disciplined, consensual progress: a nation that modernised in a generation, rebuilt from the ashes of war and became an economic giant. Behind that story are peasants who defied lords and shoguns, workers and women who fought for a voice, victims of pollution who took on giant companies — and the millions in Asia who suffered under Japan's empire.</p>`,
  told: [
    ["A harmonious, consensual society.", "Japan has a long history of uprisings, from the peasant leagues of the fifteenth century to the farmers who fought Narita airport for decades."],
    ["A victim of the war.", "Japan suffered terribly, including the atomic bombings of Hiroshima and Nagasaki, which killed 150,000 to 246,000 people.[5] But its armies also carried out the Nanjing Massacre and forced tens or hundreds of thousands of women into sexual slavery.[3][4]"],
    ["Democracy came with the Americans.", "Japanese campaigners won votes for all men in 1925, after years of organising.[1] The post-war constitution of 1947, largely written by American officials, added women's suffrage and renounced war.[6]"]
  ],
  chapters: [
    { id: "ikki", years: "1488 – 1637", title: "Leagues and rebellions",
      lede: "In medieval Japan, peasants and believers sometimes ruled themselves.",
      body: `<p>In 1488 a league of peasants and Pure Land Buddhists overthrew the governor of Kaga province and held it for almost a century. In 1637 peasants and Christians at Shimabara rose against crushing taxes and persecution, and were massacred.</p>`,
      paid: "The rebels of Shimabara, almost all of whom were killed.",
      stories: ["kagaikki", "shimabara"] },
    { id: "meiji", years: "1868 – 1925", title: "Modernisation from above, resistance from below",
      lede: "The Meiji state transformed Japan at speed. Not everyone agreed.",
      body: `<p>The Meiji Restoration of 1868 led to rapid industrialisation and westernisation.[7] In 1884 indebted silk farmers in Chichibu rose against moneylenders and the government. In 1918 the rice riots spread across the country. In 1925 the Universal Manhood Suffrage Law gave the vote to all men aged 25 and over, nearly quadrupling the electorate.[1] Burakumin, descendants of outcaste groups, organised against discrimination.[8]</p>`,
      paid: "Indebted farmers; the Burakumin; and from 1910 the people of colonised Korea.[2]",
      stories: ["chichibu1884", "riceriots"] },
    { id: "empire", years: "1910 – 1945", title: "Empire and war",
      lede: "Japan built an empire in Asia — and brought catastrophe on others and on itself.",
      body: `<p>Japan ruled Korea as a colony from 1910 to 1945.[2] In the Nanjing Massacre of 1937–38 Japanese troops killed tens of thousands to hundreds of thousands of Chinese civilians and prisoners.[3] The army forced women from Korea, China, the Philippines and elsewhere into sexual slavery.[4] In August 1945 the United States destroyed Hiroshima and Nagasaki with atomic bombs.[5]</p>`,
      paid: "The peoples of Korea, China and Southeast Asia; Japanese civilians in the firebombing and atomic bombing of their cities.",
      stories: [] },
    { id: "postwar", years: "1945 – today", title: "Peace, pollution and protest",
      lede: "In the post-war democracy, citizens fought over bases, pollution and land.",
      body: `<p>Women voted for the first time in 1946, and the 1947 constitution renounced war.[6] Farmers at Sunagawa stopped a runway for American bombers. In 1959–60 the Anpo protests against the security treaty with the United States became the largest popular protests in modern Japanese history.[9] Fishing families poisoned by mercury at Minamata took on the Chisso company. In Okinawa, residents rose at Koza against American military impunity; at Sanrizuka, farmers fought the new Narita airport; disabled activists in Kawasaki blocked buses to demand access.</p>`,
      paid: "The victims of Minamata disease; the people of Okinawa, who still host most of the US bases.",
      stories: ["sunagawa1955", "minamata", "koza", "sanrizuka", "aoishiba"] }
  ],
  memory: `<ul>
  <li>Hiroshima and Nagasaki are remembered every August, with a strong message against nuclear weapons.[5]</li>
  <li>Japan's wartime record — Nanjing and the "comfort women" — remains a source of bitter dispute with its neighbours and within Japan.[3][4]</li>
</ul>`,
  debates: `<ul>
  <li><strong>Apology:</strong> Japanese governments have apologised for wartime suffering several times; critics in Korea and China say the apologies have been undermined by later statements and textbooks.[4]</li>
  <li><strong>The constitution:</strong> whether to revise the "peace clause" that renounces war is one of Japan's most important political arguments.[6]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Universal Manhood Suffrage Law'.", "https://en.wikipedia.org/wiki/Universal_Manhood_Suffrage_Law"],
    ["Wikipedia, 'Korea under Japanese rule'.", "https://en.wikipedia.org/wiki/Korea_under_Japanese_rule"],
    ["Wikipedia, 'Nanjing Massacre'.", "https://en.wikipedia.org/wiki/Nanjing_Massacre"],
    ["Wikipedia, 'Comfort women'.", "https://en.wikipedia.org/wiki/Comfort_women"],
    ["Wikipedia, 'Atomic bombings of Hiroshima and Nagasaki'.", "https://en.wikipedia.org/wiki/Atomic_bombings_of_Hiroshima_and_Nagasaki"],
    ["Wikipedia, 'Constitution of Japan'.", "https://en.wikipedia.org/wiki/Constitution_of_Japan"],
    ["Wikipedia, 'Meiji Restoration'.", "https://en.wikipedia.org/wiki/Meiji_Restoration"],
    ["Wikipedia, 'Burakumin'.", "https://en.wikipedia.org/wiki/Burakumin"],
    ["Wikipedia, 'Anpo protests'.", "https://en.wikipedia.org/wiki/Anpo_protests"]
  ]
},
/* ================================================================== AUSTRALIA */
{
  id: "australia", country: "Australia",
  title: "Australia from below",
  teaser: "Diggers at Eureka, stonemasons who won the eight-hour day, the Day of Mourning, the Freedom Ride, the Wave Hill walk-off, the Green Bans and the Tent Embassy: Australia's story from below — and the First Nations whose land it was.",
  hero: "wavehill",
  intro: `<p>Australia likes to see itself as the land of the "fair go": a young democracy that pioneered the eight-hour day and the secret ballot, and gave women the vote before most of the world. Much of that was won by workers and women. But the country was built on land taken from Aboriginal and Torres Strait Islander peoples, who were long excluded from the fair go altogether.</p>`,
  told: [
    ["A land of the fair go.", "Australia pioneered workers' and women's rights. But the Commonwealth Franchise Act of 1902, which gave white women the federal vote, excluded most Aboriginal people.[3]"],
    ["A peaceful settlement.", "The colonisation of Australia was accompanied by frontier wars between Aboriginal people and settlers that lasted from 1788 into the twentieth century.[1]"],
    ["A nation that has said sorry.", "In 2008 the Parliament apologised to the Stolen Generations.[5] In 2023 Australians rejected a proposal to recognise Indigenous Australians in the constitution through a Voice to Parliament.[7]"]
  ],
  chapters: [
    { id: "frontier", years: "1788 – 1900", title: "Invasion and the frontier",
      lede: "For First Nations peoples, 1788 was the beginning of an invasion.",
      body: `<p>The first conflicts between Aboriginal people and British colonists began months after the First Fleet landed in 1788; the frontier wars continued into the twentieth century. Estimates of the number killed vary considerably.[1] Among the settlers, gold miners rose at the Eureka Stockade in 1854 against licence fees and for the vote, and in 1856 Melbourne's stonemasons won the eight-hour day.</p>`,
      paid: "Aboriginal and Torres Strait Islander peoples, who lost land, lives and law.",
      stories: ["eureka", "eighthour1856"] },
    { id: "white", years: "1901 – 1966", title: "White Australia",
      lede: "The new nation was built on a promise of equality — for some.",
      body: `<p>The White Australia policy restricted non-European immigration from Federation in 1901.[2] White women won the federal vote in 1902, but most Aboriginal people were excluded.[3] Between about 1910 and 1970, between one in ten and one in three Indigenous children in some regions were forcibly removed from their families — the Stolen Generations.[4] On Australia Day 1938 Aboriginal activists held a Day of Mourning; in 1965 students on the Freedom Ride exposed segregation in country towns; in 1966 Gurindji workers walked off Wave Hill station.</p>`,
      paid: "The Stolen Generations and their families; Asian and Pacific Islander migrants.",
      stories: ["dayofmourning", "freedomride", "wavehill"] },
    { id: "rights", years: "1967 – today", title: "Land rights and recognition",
      lede: "From the 1967 referendum to Mabo and the Voice, First Nations people pushed for rights and recognition.",
      body: `<p>In 1967, 90.77% of voters approved changes allowing the Commonwealth to make laws for Indigenous Australians and count them in the census.[6] In 1972 activists pitched a Tent Embassy outside Parliament House. Builders' labourers' Green Bans saved historic Sydney neighbourhoods; gay activists marched at the first Mardi Gras in 1978. In 1992 the High Court's Mabo decision rejected the idea that Australia had been "terra nullius" and recognised native title.[8] In 2008 the Parliament apologised to the Stolen Generations.[5] In 2023 the proposed Voice to Parliament was rejected in every state.[7]</p>`,
      paid: "Indigenous Australians, who still face large gaps in health, income and imprisonment.",
      stories: ["tentembassy1972", "greenbans", "mardigras78"] }
  ],
  memory: `<ul>
  <li>26 January, Australia Day, is marked by many Indigenous Australians as Invasion Day or Survival Day.</li>
  <li>National Sorry Day is held each year on 26 May.[5]</li>
</ul>`,
  debates: `<ul>
  <li><strong>The "history wars":</strong> historians and politicians have argued fiercely over the extent of frontier violence.[1]</li>
  <li><strong>The Voice:</strong> supporters saw it as overdue recognition; opponents argued it would divide Australians by race or lacked detail. The vote was decisive.[7]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'Australian frontier wars'.", "https://en.wikipedia.org/wiki/Australian_frontier_wars"],
    ["Wikipedia, 'White Australia policy'.", "https://en.wikipedia.org/wiki/White_Australia_policy"],
    ["Wikipedia, 'Commonwealth Franchise Act 1902'.", "https://en.wikipedia.org/wiki/Commonwealth_Franchise_Act_1902"],
    ["Wikipedia, 'Stolen Generations'.", "https://en.wikipedia.org/wiki/Stolen_Generations"],
    ["Wikipedia, 'National Apology to the Stolen Generations'.", "https://en.wikipedia.org/wiki/National_Apology_to_the_Stolen_Generations"],
    ["Wikipedia, '1967 Australian referendum (Aboriginals)'.", "https://en.wikipedia.org/wiki/1967_Australian_referendum_(Aboriginals)"],
    ["Wikipedia, '2023 Australian Indigenous Voice referendum'.", "https://en.wikipedia.org/wiki/2023_Australian_Indigenous_Voice_referendum"],
    ["Wikipedia, 'Mabo v Queensland (No 2)'.", "https://en.wikipedia.org/wiki/Mabo_v_Queensland_(No_2)"]
  ]
},
/* ================================================================== ITALY */
{
  id: "italy", country: "Italy",
  title: "Italy from below",
  teaser: "The plebs who walked out of Rome, Spartacus's slaves, the wool-carders of Florence, the fisherman who ruled Naples, the Sicilian Fasci, the partisans and the Hot Autumn: Italy's long history of revolt from below — and of the fascism it gave the world.",
  hero: "hotautumn",
  intro: `<p>Italy's own story celebrates the Risorgimento that unified the country, the Resistance that freed it from fascism, and the Republic founded in 1946. Each of these involved ordinary people — peasants, workers, partisans. But Italy also invented fascism, ruled colonies in Africa, and for decades has fought organised crime and political terror.</p>`,
  told: [
    ["Italians, good people.", "A popular myth holds that Italians were reluctant fascists. But Mussolini's regime, in power from 1922, passed racial laws against Jews and Africans from 1938.[1][2]"],
    ["Liberated by the Resistance.", "Italian partisans fought the German occupiers and their Fascist allies from 1943 to 1945, alongside the Allied armies.[3]"],
    ["A stable republic.", "In 1946 Italians voted, by universal suffrage, to abolish the monarchy.[4] The decades that followed brought the 'Years of Lead' of political terror and the long battle against the Mafia.[5][6]"]
  ],
  chapters: [
    { id: "rome", years: "494 BCE – 73 BCE", title: "Plebs and slaves",
      lede: "Some of the oldest revolts in this atlas took place in and around Rome.",
      body: `<p>In 494 BCE the plebeians of Rome walked out of the city until they won tribunes to protect them. Slaves rose in Sicily under Eunus, the Gracchi brothers tried to give land to the poor, and in 73 BCE Spartacus led a slave army through Italy.</p>`,
      paid: "The thousands of slaves crucified after Spartacus's defeat.",
      stories: ["secessio", "eunus", "gracchi", "spartacus"] },
    { id: "cities", years: "1282 – 1893", title: "Cities, Sicily and the Risorgimento",
      lede: "Craftsmen, fishermen and peasants rose again and again against foreign rulers and their own masters.",
      body: `<p>Palermo rose against French rule in the Sicilian Vespers of 1282. The wool-carders of Florence briefly took power in the Ciompi revolt of 1378. In 1647 a fisherman, Masaniello, led Naples against Spanish taxes. Palermo began the revolutions of 1848. In 1893 the peasants and sulphur miners of the Fasci Siciliani organised for land and fair wages, and were crushed.</p>`,
      paid: "Southern peasants, whose hopes of land after unification were largely disappointed.",
      stories: ["vespers", "ciompi", "masaniello1647", "palermo1848", "fasci"] },
    { id: "fascism", years: "1922 – 1946", title: "Fascism and Resistance",
      lede: "Italy invented fascism — and Italians fought to overthrow it.",
      body: `<p>In October 1922 Mussolini's Blackshirts marched on Rome, and the king made him prime minister.[1] His regime destroyed the unions and opposition parties and in 1938 passed racial laws.[2] From 1943 to 1945 the Resistance fought the German occupation and Mussolini's puppet republic.[3] On 2 June 1946 a referendum held by universal suffrage made Italy a republic.[4]</p>`,
      paid: "Anti-fascists jailed or killed; Italian Jews deported; the peoples of Libya and Ethiopia under Italian rule.",
      stories: [] },
    { id: "republic", years: "1946 – today", title: "Hot Autumn, lead and the Mafia",
      lede: "The Republic's workers and citizens fought for rights — and against terror and organised crime.",
      body: `<p>In the Hot Autumn of 1969 factory workers — many of them migrants from the south — struck across the industrial north and won a charter of workers' rights. On 12 December 1969 a neo-fascist bomb in Piazza Fontana, Milan, killed 17 people, opening the Years of Lead of left- and right-wing terrorism.[5] In 1974 Italians voted by 59% to keep the right to divorce.[7] In 1992 the Mafia murdered the anti-Mafia judges Giovanni Falcone and Paolo Borsellino; their deaths brought Sicilians out against the Mafia.[6]</p>`,
      paid: "Victims of terror bombings; those murdered by the Mafia and those who stood up to it.",
      stories: ["hotautumn"] }
  ],
  memory: `<ul>
  <li>25 April, Liberation Day, and 2 June, Republic Day, are national holidays.[3][4]</li>
  <li>How Italy remembers fascism — and Mussolini — remains disputed.</li>
</ul>`,
  debates: `<ul>
  <li><strong>"Italiani brava gente":</strong> historians have challenged the idea that Italians were "good people" under fascism, pointing to colonial atrocities and the racial laws.[2]</li>
  <li><strong>The Years of Lead:</strong> the role of parts of the state in some right-wing attacks is still investigated and argued over.[5]</li>
</ul>`,
  sources: [
    ["Wikipedia, 'March on Rome'.", "https://en.wikipedia.org/wiki/March_on_Rome"],
    ["Wikipedia, 'Italian racial laws'.", "https://en.wikipedia.org/wiki/Italian_racial_laws"],
    ["Wikipedia, 'Italian resistance movement'.", "https://en.wikipedia.org/wiki/Italian_resistance_movement"],
    ["Wikipedia, '1946 Italian institutional referendum'.", "https://en.wikipedia.org/wiki/1946_Italian_institutional_referendum"],
    ["Wikipedia, 'Years of Lead (Italy)' and 'Piazza Fontana bombing'.", "https://en.wikipedia.org/wiki/Years_of_Lead_(Italy)"],
    ["Wikipedia, 'Giovanni Falcone'.", "https://en.wikipedia.org/wiki/Giovanni_Falcone"],
    ["Wikipedia, '1974 Italian divorce referendum'.", "https://en.wikipedia.org/wiki/1974_Italian_divorce_referendum"]
  ]
}
);
