/* New stories, 7 December 2026 (batch 21): the Underground Railroad and Harriet Tubman (1849–60), the Storming of the
   Bastille (1789), the shirtwaist strike and Triangle fire (1909–11), the Flint sit-down strike (1936–37) and the
   Warsaw Ghetto Uprising (1943). Written from the cited sources. */
window.EVENTS.push(
/* ------------------------------------------------------------------ UNDERGROUND RAILROAD */
{
  id: "urr1850",
  title: "Harriet Tubman and the Underground Railroad",
  place: "Eastern Shore of Maryland, United States, to Canada",
  date: "1849 – 1860",
  year: 1849, lat: 38.56, lon: -76.08, theme: "freedom",
  teaser: "It was not underground and it was not a railroad: it was a secret network of people who helped the enslaved escape north. Harriet Tubman escaped in 1849, then went back again and again for others. She later said she never lost a passenger.",
  hero: "urRide",
  background: `
<p>In the 1840s about four million people were enslaved in the southern United States. Escape was dangerous: those caught could be whipped, sold away from their families, or killed.[1]</p>
<ul>
  <li><strong>The network:</strong> from the late 18th century, free and enslaved Black people, together with white abolitionists, many of them Quakers, built a network of routes and safe houses. Those who guided escapers were called "conductors", and the escapers "passengers".[1]</li>
  <li><strong>The name:</strong> the phrase "underground railroad" first appeared in print in 1842, as a joke about how slaveholders could not explain how so many people were vanishing.[1]</li>
  <li><strong>Harder still:</strong> the Fugitive Slave Act of 1850 forced officials in free states to help return escapers. After it, many fled on to Canada.[1]</li>
</ul>`,
  people: [
    { n: "Harriet Tubman", r: "Born Araminta Ross around 1822; escaped in 1849 and became the best-known conductor." },
    { n: "William Still", r: "A free Black man in Philadelphia who helped hundreds escape and kept records of their stories." },
    { n: "Thomas Garrett", r: "A Quaker in Wilmington, Delaware, who sheltered many escapers, Tubman among them." }
  ],
  happened: `
<p>In 1849 Tubman escaped from Maryland to Philadelphia. Soon afterwards she went back to bring out members of her family.[2]</p>
<ul>
  <li><strong>Missions:</strong> she made about 13 journeys back into Maryland and led around 70 people to freedom, including her family and friends. She gave directions to dozens more.[2]</li>
  <li><strong>Methods:</strong> she travelled by night, in great secrecy, and used the marshes and waterways she had known as a slave worker. People called her "Moses".[1][2]</li>
  <li><strong>To Canada:</strong> after 1850 she guided escapers further north, into what is now Canada, and helped them find work.[2]</li>
  <li><strong>Numbers:</strong> one estimate is that about 100,000 people had escaped through the network by 1850. Between 30,000 and 40,000 settled in Canada.[1]</li>
</ul>`,
  voices: [
    { q: "I never ran my train off the track and I never lost a passenger.", who: "Harriet Tubman, as recalled at a women's suffrage convention", when: "1896", src: ["Wikipedia, 'Harriet Tubman'", "https://en.wikipedia.org/wiki/Harriet_Tubman"] }
  ],
  gallery: ["urTubman"],
  sources: [
    ["Wikipedia, 'Underground Railroad', on the network, its routes, numbers and myths.", "https://en.wikipedia.org/wiki/Underground_Railroad"],
    ["Wikipedia, 'Harriet Tubman', on her life, her rescues and her war service.", "https://en.wikipedia.org/wiki/Harriet_Tubman"],
    ["Wikipedia, 'William Still', on the Philadelphia conductor and his records.", "https://en.wikipedia.org/wiki/William_Still"]
  ],
  next: `
<ul>
  <li><strong>John Brown:</strong> in 1858 Tubman met the abolitionist John Brown and helped him plan his raid on Harpers Ferry in 1859.[2]</li>
  <li><strong>War:</strong> in the Civil War she worked for the Union Army as a nurse, scout and spy. In 1863 she guided a raid at Combahee Ferry in South Carolina that freed more than 700 people.[2]</li>
  <li><strong>Unpaid:</strong> she received only $200 for over three years of service, and fought for decades for a pension.[2]</li>
</ul>`,
  why: `
<p>The Underground Railroad shows enslaved people freeing themselves, with help from a network that crossed lines of race and religion. Tubman's courage made her one of the best-known Americans of her century.[1][2]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Whose railroad?</strong> Older histories made white Quakers and abolitionists the heroes. Historians now stress that the network was mainly the work of Black people, free and enslaved, and that most escapers freed themselves.[1]</li>
  <li><strong>Myths:</strong> stories of secret tunnels and of quilts used to signal routes have little evidence behind them.[1]</li>
  <li><strong>"Never lost a passenger":</strong> numbers in many accounts of Tubman were exaggerated. Careful research gives about 13 trips and 70 people — still an extraordinary record.[2]</li>
</ul>`,
  evidence: `
<ul>
  <li>Because the network was secret, few records were kept at the time. William Still's notes, published in 1872, are one of the best sources.[3]</li>
</ul>`,
  memory: `
<ul>
  <li>Maryland's Harriet Tubman Underground Railroad National Historical Park, near where she was enslaved, opened its visitor centre in 2017.[2]</li>
  <li>The US Treasury has planned to put Tubman on the $20 note.[2]</li>
</ul>`,
  questions: [
    "Why was the network called a 'railroad'?",
    "Why did Tubman go back, again and again, after she had escaped?",
    "How did the Fugitive Slave Act of 1850 change the escape routes?",
    "Why have historians changed their view of who the heroes of the Underground Railroad were?"
  ],
  similar: [{ id: "natturner1831" }, { id: "nanny" }, { id: "palmares" }, { id: "germancoast" }],
  more: [["online", "Wikipedia: Underground Railroad", "https://en.wikipedia.org/wiki/Underground_Railroad"]]
},
/* ------------------------------------------------------------------ BASTILLE */
{
  id: "bastille1789",
  title: "The Storming of the Bastille",
  place: "The Bastille, Faubourg Saint-Antoine, Paris, France",
  date: "14 July 1789",
  year: 1789, lat: 48.8532, lon: 2.3692, theme: "freedom",
  teaser: "Paris feared the king's troops were about to crush the new National Assembly. Crowds seized muskets, then marched on the fortress where the gunpowder was kept. After four hours of fighting, the Bastille fell — and its fall became the symbol of the French Revolution.",
  hero: "bsPainting",
  background: `
<p>In 1789 France was nearly bankrupt, taxes fell hardest on the poor, and bad harvests had pushed up the price of bread. King Louis XVI called the Estates General, an assembly that had not met since 1614.[1]</p>
<ul>
  <li><strong>A new assembly:</strong> in June the Third Estate, representing commoners, declared itself the National Assembly and set out to write a constitution.[1]</li>
  <li><strong>Fear:</strong> troops gathered around Paris. On 11 July the king dismissed Jacques Necker, a popular minister. Parisians feared the Assembly was about to be shut down.[1]</li>
  <li><strong>The Bastille:</strong> a medieval fortress and royal prison in the east of the city, a symbol of the king's power to imprison people without trial.[1]</li>
</ul>`,
  people: [
    { n: "Camille Desmoulins", r: "A young journalist who called the crowds at the Palais-Royal to arms on 12 July." },
    { n: "Bernard-René Jourdan de Launay", r: "Governor of the Bastille, killed after he surrendered." },
    { n: "The Gardes Françaises", r: "Soldiers of the Paris garrison, many of whom sided with the people." }
  ],
  happened: `
<p>On 12 July Camille Desmoulins urged a crowd of thousands at the Palais-Royal to take up arms. Over the next two days Parisians searched the city for weapons.[1]</p>
<ul>
  <li><strong>Muskets:</strong> on the morning of 14 July crowds took tens of thousands of muskets from the Invalides, but there was little powder. Some 250 barrels of gunpowder had just been moved to the Bastille.[1]</li>
  <li><strong>The siege:</strong> the crowd surrounded the Bastille and demanded the powder. Firing broke out. Soldiers of the Gardes Françaises joined the attackers and brought cannon.[1]</li>
  <li><strong>The fall:</strong> after about four hours, and 94 deaths among the attackers, the governor surrendered. De Launay and several of the garrison were killed by the crowd, and his head was carried through the streets on a pike.[1]</li>
  <li><strong>Seven prisoners:</strong> the fortress held only seven prisoners: four forgers, two men held as mentally ill, and an aristocrat imprisoned at his family's request.[1]</li>
</ul>`,
  voices: [
    { q: "Citizens, there is no time to lose…", who: "Camille Desmoulins, at the Palais-Royal", when: "12 July 1789", src: ["Wikipedia, 'Storming of the Bastille'", "https://en.wikipedia.org/wiki/Storming_of_the_Bastille"] }
  ],
  gallery: ["bsDiploma"],
  sources: [
    ["Wikipedia, 'Storming of the Bastille', on the background, the siege and its aftermath.", "https://en.wikipedia.org/wiki/Storming_of_the_Bastille"],
    ["Wikipedia, 'Bastille Day', on how 14 July is remembered.", "https://en.wikipedia.org/wiki/Bastille_Day"],
    ["Wikipedia, 'Women's March on Versailles'.", "https://en.wikipedia.org/wiki/Women%27s_March_on_Versailles"]
  ],
  next: `
<ul>
  <li><strong>The king gives way:</strong> Louis XVI withdrew his troops and recalled Necker. A citizens' militia, the National Guard, was formed in Paris.[1]</li>
  <li><strong>Demolished:</strong> a builder, Pierre-François Palloy, was hired to pull down the fortress. He sold pieces of its stone as souvenirs.[1]</li>
  <li><strong>Revolution:</strong> in the countryside peasants attacked manor houses, and in August the Assembly abolished feudal privileges. In October the women of Paris marched on Versailles.[1][3]</li>
</ul>`,
  why: `
<p>The fall of the Bastille showed that ordinary Parisians, armed and organised, could defeat royal power. It made the revolution impossible to reverse, and became a symbol of the end of absolute monarchy across the world.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Symbol or strategy?</strong> The Bastille held only seven prisoners and was already due to be demolished. The crowd wanted its gunpowder — but it was its meaning that mattered.[1]</li>
  <li><strong>Violence:</strong> the killing of the governor after he surrendered began a pattern of crowd violence in the revolution. Was it the price of freedom, or a warning of the Terror to come?[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Several people who were there drew or painted the siege, among them Claude Cholat, a wine seller who fought in it.[1]</li>
  <li>In 1790 the Assembly gave about 950 people the title "Vainqueurs de la Bastille" (Conquerors of the Bastille). Most were craftsmen and shopkeepers from the nearby Faubourg Saint-Antoine.</li>
</ul>`,
  memory: `
<ul>
  <li>14 July is France's national day. It marks both the fall of the Bastille and the Festival of the Federation held a year later.[1][2]</li>
  <li>Nothing of the fortress stands today. Its outline is marked in the paving of the Place de la Bastille.[1]</li>
</ul>`,
  questions: [
    "Why did Parisians want the gunpowder in the Bastille?",
    "Why did the soldiers of the Gardes Françaises change sides?",
    "If the Bastille held only seven prisoners, why did its fall matter so much?",
    "Was the violence after the surrender a sign of what was to come?"
  ],
  similar: [{ id: "versailles" }, { id: "haiti" }, { id: "putney" }, { id: "peasants" }],
  more: [["online", "Wikipedia: Storming of the Bastille", "https://en.wikipedia.org/wiki/Storming_of_the_Bastille"]]
},
/* ------------------------------------------------------------------ TRIANGLE */
{
  id: "triangle1911",
  title: "The Uprising of the 20,000 and the Triangle Fire",
  place: "Asch Building, Washington Place, New York City, United States",
  date: "November 1909 – March 1911",
  year: 1909, lat: 40.7302, lon: -73.9955, theme: "labour",
  teaser: "In 1909 thousands of young immigrant women walked out of New York's blouse factories. Triangle's owners refused to recognise their union. Sixteen months later, a fire trapped their workers behind locked doors, and 146 people died.",
  hero: "trParade",
  background: `
<p>New York was the centre of the American clothing industry. Its workers were mostly young Jewish and Italian immigrant women, working 65 hours a week or more in crowded workshops for low pay. They were fined for lateness and had to buy their own needles and thread.[1]</p>
<ul>
  <li><strong>The shirtwaist:</strong> the fashionable blouse of the day. The Triangle Waist Company, owned by Max Blanck and Isaac Harris, was one of the largest makers, with about 500 workers on the top three floors of the Asch Building.[2]</li>
</ul>`,
  people: [
    { n: "Clara Lemlich", r: "A 23-year-old garment worker who called for the general strike." },
    { n: "Rose Schneiderman", r: "A union organiser who spoke at the memorial meeting after the fire." },
    { n: "Frances Perkins", r: "Saw the fire, campaigned for safety laws and later became the first woman US Secretary of Labor." },
    { n: "Max Blanck and Isaac Harris", r: "Owners of the Triangle Waist Company." }
  ],
  happened: `
<p>In November 1909, at a mass meeting, Clara Lemlich called for a general strike of shirtwaist workers. Thousands walked out in what became known as the Uprising of the 20,000, the largest strike by women workers in America up to that time.[1]</p>
<ul>
  <li><strong>Support:</strong> wealthy women of the Women's Trade Union League joined the picket lines and paid bail for those arrested.[1]</li>
  <li><strong>Settlement:</strong> by February 1910 most employers had agreed to better pay and shorter hours. Triangle's owners gave some improvements but refused to recognise the union.[1]</li>
  <li><strong>The fire:</strong> on 25 March 1911, at the end of the working day, fire broke out on the eighth floor. On the ninth floor one stairway was blocked by flames and the door to the other was locked. The single fire escape collapsed.[2]</li>
  <li><strong>The dead:</strong> 146 workers died — 123 women and girls and 23 men, most aged 14 to 23. Many jumped from the windows in front of crowds in the street.[2]</li>
</ul>`,
  voices: [
    { q: "I make a motion that we go out in a general strike.", who: "Clara Lemlich, at the Cooper Union meeting", when: "22 November 1909", src: ["Wikipedia, 'Clara Lemlich'", "https://en.wikipedia.org/wiki/Clara_Lemlich"] }
  ],
  gallery: ["trCartoon", "trStrikers"],
  sources: [
    ["Wikipedia, 'New York shirtwaist strike of 1909', on the Uprising of the 20,000.", "https://en.wikipedia.org/wiki/New_York_shirtwaist_strike_of_1909"],
    ["Wikipedia, 'Triangle Shirtwaist Factory fire', on the fire, the trial and the reforms.", "https://en.wikipedia.org/wiki/Triangle_Shirtwaist_Factory_fire"],
    ["Wikipedia, 'Clara Lemlich'.", "https://en.wikipedia.org/wiki/Clara_Lemlich"]
  ],
  next: `
<ul>
  <li><strong>No conviction:</strong> Blanck and Harris were tried for manslaughter and acquitted. A civil case in 1913 awarded $75 for each person who died. Their insurers had paid them more than their losses.[2]</li>
  <li><strong>Reform:</strong> New York set up a Factory Investigating Commission, and passed dozens of laws on fire safety, sprinklers, working hours and child labour.[2]</li>
  <li><strong>The union:</strong> the fire helped the International Ladies' Garment Workers' Union grow into one of the largest unions in the country.[2]</li>
</ul>`,
  why: `
<p>The strike showed that young immigrant women, often dismissed as impossible to organise, could lead a mass movement. The fire showed what happened when workers had no power to demand safety — and it changed the law.[1][2]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Law or union?</strong> Rose Schneiderman told the memorial meeting that workers could only save themselves through a strong working-class movement. Others, like Frances Perkins, worked for new laws. Both paths followed.[2]</li>
  <li><strong>Allies:</strong> rich supporters helped the 1909 strike, but some strikers felt they wanted charity more than workers' power.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Newspaper photographs of the fire and the funeral march, and the trial records, survive. The Asch Building still stands, now part of New York University.[2]</li>
</ul>`,
  memory: `
<ul>
  <li>A memorial with the names of all 146 victims was unveiled on the building in 2023.</li>
  <li>The fire is remembered each year on 25 March, and is often recalled after factory disasters elsewhere, such as Rana Plaza in Bangladesh in 2013.</li>
</ul>`,
  questions: [
    "Why did young immigrant women go on strike in 1909?",
    "Why did it matter that Triangle refused to recognise the union?",
    "Who was to blame for the deaths in the fire?",
    "Which did more to protect workers: the laws or the union?"
  ],
  similar: [{ id: "matchwomen" }, { id: "lawrence" }, { id: "ranaplaza2013" }, { id: "flint1936" }],
  more: [["online", "Wikipedia: Triangle Shirtwaist Factory fire", "https://en.wikipedia.org/wiki/Triangle_Shirtwaist_Factory_fire"]]
},
/* ------------------------------------------------------------------ FLINT */
{
  id: "flint1936",
  title: "The Flint Sit-Down Strike",
  place: "General Motors plants, Flint, Michigan, United States",
  date: "30 December 1936 – 11 February 1937",
  year: 1936, lat: 43.0125, lon: -83.6875, theme: "labour",
  teaser: "Car workers stopped the assembly lines and refused to leave. For 44 days they lived inside the factories while police attacked and the courts ordered them out. They won — and the American car industry was unionised within a year.",
  hero: "fsWindow",
  background: `
<p>General Motors was the biggest company in the world. In the Depression its workers' pay had stalled while the lines were speeded up. There was no union: GM used spies, and workers known to support unions were sacked.[1]</p>
<ul>
  <li><strong>A new union:</strong> the United Automobile Workers (UAW), founded in 1935, decided to take on GM at its heart, in Flint, where its key body and engine plants were.[1]</li>
  <li><strong>Secret organising:</strong> organisers met workers in their homes and kept the names of members secret.[1]</li>
</ul>`,
  people: [
    { n: "Bob Travis and Roy Reuther", r: "UAW organisers who led the strike in Flint." },
    { n: "Genora Johnson Dollinger", r: "Organised the Women's Emergency Brigade to defend the strikers." },
    { n: "Frank Murphy", r: "Governor of Michigan, who refused to use troops to throw the strikers out." }
  ],
  happened: `
<p>On 30 December 1936, when they heard GM was moving dies out of the Fisher Body No. 1 plant, workers sat down and occupied the factory. Workers at Fisher No. 2 did the same.[1]</p>
<ul>
  <li><strong>Living inside:</strong> strikers slept on car seats, organised committees for food, cleaning and defence, and held classes and concerts. Families passed food through the windows.[1]</li>
  <li><strong>The Battle of the Running Bulls:</strong> on 11 January police attacked Fisher No. 2 with tear gas and guns. Strikers fought back with hinges, bottles and fire hoses. Fourteen strikers were wounded by gunfire.[1]</li>
  <li><strong>The Emergency Brigade:</strong> women in red berets, organised by Genora Johnson Dollinger, protected the strikers and smashed windows to let gas out.[1]</li>
  <li><strong>Courts:</strong> GM won injunctions ordering the strikers out. One judge turned out to own over 3,000 GM shares. The union ignored the orders.[1]</li>
  <li><strong>The trick:</strong> on 1 February the union pretended to target one plant, then seized Chevrolet Plant No. 4, which made the engines for all Chevrolets.[1]</li>
</ul>`,
  voices: [
    { q: "The Battle of the Running Bulls.", who: "The strikers' name for the fight of 11 January ('bulls' was slang for police)", when: "1937", src: ["Wikipedia, 'Flint sit-down strike'", "https://en.wikipedia.org/wiki/Flint_sit-down_strike"] }
  ],
  gallery: ["fsGuard"],
  sources: [
    ["Wikipedia, 'Flint sit-down strike', on the plan, the occupation, the fighting and the agreement.", "https://en.wikipedia.org/wiki/Flint_sit-down_strike"],
    ["Wikipedia, 'Genora Johnson Dollinger'.", "https://en.wikipedia.org/wiki/Genora_Johnson_Dollinger"],
    ["Wikipedia, 'United Auto Workers'.", "https://en.wikipedia.org/wiki/United_Auto_Workers"]
  ],
  next: `
<ul>
  <li><strong>Agreement:</strong> Governor Murphy sent the National Guard, but to keep the peace, not to evict the strikers. On 11 February GM signed a one-page agreement recognising the UAW for its members.[1]</li>
  <li><strong>Growth:</strong> within a year UAW membership grew from about 30,000 to 500,000. Sit-down strikes spread across the country.[1]</li>
  <li><strong>Banned:</strong> in 1939 the Supreme Court ruled that sit-down strikes were illegal.[1]</li>
</ul>`,
  why: `
<p>Flint broke the resistance of the biggest company in the world to unions. It led to the unionisation of the American car industry, and helped build the large industrial unions of the mid-20th century.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Property:</strong> GM said the strikers were trespassing on its property. The strikers argued that they had a right to their jobs. The courts sided with GM, but the governor refused to use force.[1]</li>
  <li><strong>The role of government:</strong> President Roosevelt pressed GM to negotiate rather than send in troops. Without that, would the strike have won?[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Government photographers recorded the strike from inside and outside the plants.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The documentary <em>With Babies and Banners</em> (1979) recorded the memories of the women of the Emergency Brigade.[1]</li>
  <li>Michael Moore's film <em>Roger &amp; Me</em> (1989), about the decline of Flint after GM closed its plants, includes film of the strike.[1]</li>
</ul>`,
  questions: [
    "Why did the strikers sit down inside the plant instead of walking out?",
    "How did the strikers organise daily life inside the factory?",
    "Why was the governor's decision so important?",
    "Was the sit-down strike a fair tactic?"
  ],
  similar: [{ id: "zanon2001" }, { id: "lip" }, { id: "winnipeg" }, { id: "triangle1911" }],
  more: [["online", "Wikipedia: Flint sit-down strike", "https://en.wikipedia.org/wiki/Flint_sit-down_strike"]]
},
/* ------------------------------------------------------------------ WARSAW GHETTO */
{
  id: "warsawghetto1943",
  title: "The Warsaw Ghetto Uprising",
  place: "Warsaw Ghetto, Warsaw, Poland",
  date: "19 April – 16 May 1943",
  year: 1943, lat: 52.2494, lon: 20.9931, theme: "freedom",
  teaser: "After more than a quarter of a million Jews had been sent to their deaths, the young people left in the Warsaw Ghetto chose to fight. With pistols, home-made bombs and a few rifles they held off the SS for nearly four weeks.",
  hero: "wgMonument",
  background: `
<p>In 1940 the German occupiers forced Warsaw's Jews into a ghetto: 300,000 to 400,000 people in about three square kilometres. Thousands died of hunger and disease.[1]</p>
<ul>
  <li><strong>Deportation:</strong> in the summer of 1942 the SS deported around 250,000 to 300,000 people from the ghetto to the Treblinka death camp, where they were murdered.[1]</li>
  <li><strong>Preparing:</strong> those left built bunkers and smuggled in weapons. Two fighting groups formed: the left-wing Jewish Combat Organisation (ŻOB), led by Mordechai Anielewicz, and the right-wing Jewish Military Union (ŻZW).[1]</li>
  <li><strong>January 1943:</strong> when the Germans began new deportations, fighters resisted. The deportations were halted after a few days.[1]</li>
</ul>`,
  people: [
    { n: "Mordechai Anielewicz", r: "The 24-year-old commander of the ŻOB." },
    { n: "Marek Edelman", r: "A ŻOB commander who survived and lived until 2009." },
    { n: "Jürgen Stroop", r: "The SS general who destroyed the ghetto." },
    { n: "Szmul Zygielbojm", r: "A Jewish member of the Polish government in exile, who took his own life in London in protest." }
  ],
  happened: `
<p>On 19 April 1943, the eve of Passover, German forces entered the ghetto to deport the remaining Jews. They were met with gunfire, grenades and petrol bombs, and pulled back.[1]</p>
<ul>
  <li><strong>Block by block:</strong> SS General Jürgen Stroop then ordered the ghetto burned down, building by building, to force people out of their bunkers.[1]</li>
  <li><strong>Support:</strong> a few fighters of the Polish Home Army and other Polish groups smuggled in weapons and attacked from outside, but help was limited.[1]</li>
  <li><strong>Mila 18:</strong> the ŻOB's command bunker was at 18 Miła Street. On 8 May the Germans surrounded it; Anielewicz and many others died there.</li>
  <li><strong>The end:</strong> on 16 May Stroop blew up the Great Synagogue and reported that "the Jewish quarter of Warsaw no longer exists". At least 13,000 Jews were killed in the fighting; most of the rest were sent to death camps.[1]</li>
</ul>`,
  voices: [
    { q: "…not to allow the Germans alone to pick the time and place of our deaths.", who: "Marek Edelman, ŻOB commander, explaining why they fought", when: "later recollection", src: ["Wikipedia, 'Warsaw Ghetto Uprising'", "https://en.wikipedia.org/wiki/Warsaw_Ghetto_Uprising"] }
  ],
  gallery: ["wgDestruction"],
  sources: [
    ["Wikipedia, 'Warsaw Ghetto Uprising', on the ghetto, the fighting groups, the uprising and its suppression.", "https://en.wikipedia.org/wiki/Warsaw_Ghetto_Uprising"],
    ["Wikipedia, 'Stroop Report', on the SS general's own record of the destruction.", "https://en.wikipedia.org/wiki/Stroop_Report"],
    ["Wikipedia, 'Warschauer Kniefall', on Willy Brandt's gesture at the memorial in 1970.", "https://en.wikipedia.org/wiki/Warschauer_Kniefall"]
  ],
  next: `
<ul>
  <li><strong>Escape:</strong> a small number of fighters, Edelman among them, escaped through the sewers. Some fought again in the Warsaw Uprising of 1944.[1]</li>
  <li><strong>Protest:</strong> on 10 May Szmul Zygielbojm took his own life in London to protest the world's failure to act.[1]</li>
  <li><strong>Justice:</strong> Stroop was tried in Poland after the war and hanged in 1952.[2]</li>
</ul>`,
  why: `
<p>It was the largest single revolt by Jews against the Nazis. The fighters knew they could not win. They fought to choose how they would die, and to show the world that Jews had resisted.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Two organisations:</strong> for decades the left-wing ŻOB's role was better remembered than that of the right-wing ŻZW, partly for political reasons in communist Poland and Israel.[1]</li>
  <li><strong>Polish help:</strong> how much the Polish underground helped the ghetto, and how much it could have, is still argued over.[1]</li>
  <li><strong>Resistance:</strong> some ask why there was not more armed resistance. Historians point out that resistance also meant smuggling food, teaching children and keeping records, like the secret archive of the ghetto.</li>
</ul>`,
  evidence: `
<ul>
  <li>Stroop's own report, with photographs taken by the SS, is one of the main records. It was written to boast of his work, and was used as evidence against him.[2]</li>
</ul>`,
  memory: `
<ul>
  <li>The Ghetto Heroes Monument by Nathan Rapoport was unveiled in 1948. In 1970 the West German chancellor Willy Brandt knelt in front of it.[3]</li>
  <li>Every 19 April, people in Warsaw wear paper daffodils, after the flowers Marek Edelman laid at the monument each year.</li>
</ul>`,
  questions: [
    "Why did the fighters decide to resist when they knew they could not win?",
    "Why did the Germans burn the ghetto building by building?",
    "What does Edelman's explanation tell us about why people resist?",
    "What problems come with using the SS's own photographs as evidence?"
  ],
  similar: [{ id: "ringelblum1940" }, { id: "febstrike" }, { id: "whiterose1942" }, { id: "bulgaria1943" }],
  more: [["online", "Wikipedia: Warsaw Ghetto Uprising", "https://en.wikipedia.org/wiki/Warsaw_Ghetto_Uprising"]]
}
);
