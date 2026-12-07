/* New stories, 7 December 2026 (batch 25): four city stories for the Radical Cities section — Barcelona's Tragic Week
   (1909), the Chicago Memorial Day massacre (1937), Sophiatown (1955) and the seamstresses and neighbours of Mexico City
   after the 1985 earthquake. Written from the cited sources. */
window.EVENTS.push(
/* ------------------------------------------------------------------ TRAGIC WEEK */
{
  id: "tragicweek1909",
  title: "Barcelona's Tragic Week",
  place: "Barcelona, Catalonia, Spain",
  date: "26 July – 2 August 1909",
  year: 1909, lat: 41.3790, lon: 2.1690, theme: "peace",
  teaser: "When the government called up reservists — many of them poor fathers — to fight a colonial war in Morocco, Barcelona's workers rose up. Trams were overturned, troop trains stopped, and dozens of churches and convents burned. The army crushed the revolt, and an educator was shot for a crime he did not commit.",
  hero: "twStreet",
  background: `
<p>In July 1909 Spain renewed its war against Rif tribesmen in northern Morocco. The prime minister, Antonio Maura, called up reserve troops from Catalonia.[1]</p>
<ul>
  <li><strong>Who went:</strong> many reservists were the only breadwinners for their families. Richer men could pay for a substitute.[1]</li>
  <li><strong>The ships:</strong> the troops sailed on ships owned by the Marquess of Comillas, a leading Catholic industrialist with mining interests in Morocco. As well-dressed ladies handed out religious medals, the crowd on the quay jeered.[1]</li>
  <li><strong>Anger at the Church:</strong> many Barcelona workers saw the Catholic Church as part of the wealthy establishment whose sons did not have to fight.[1]</li>
</ul>`,
  people: [
    { n: "Francisco Ferrer", r: "An anarchist educator, founder of the Modern School, executed for supposedly leading the revolt." },
    { n: "Antonio Maura", r: "Prime minister of Spain." },
    { n: "Alejandro Lerroux", r: "A radical republican politician with a large following among Barcelona's workers." }
  ],
  happened: `
<p>On Monday 26 July a general strike against the call-up began. By Tuesday workers held much of central Barcelona, halting troop trains and overturning trams.[1]</p>
<ul>
  <li><strong>Fire:</strong> by Thursday there was street fighting. Crowds burned dozens of churches, convents and religious schools, and even dug up graves.[1]</li>
  <li><strong>Crushed:</strong> the army brought in reinforcements and put down the revolt within a week. More than a hundred people were killed, and around a thousand arrested.[1]</li>
  <li><strong>The scapegoat:</strong> Francisco Ferrer, whose secular Modern School the Church hated, was arrested and accused of masterminding the revolt.[2]</li>
</ul>`,
  voices: [
    { q: "Aim well, my friends. You are not responsible. I am innocent.", who: "Francisco Ferrer, before the firing squad at Montjuïc", when: "13 October 1909", src: ["Wikipedia, 'Francesc Ferrer i Guàrdia'", "https://en.wikipedia.org/wiki/Francesc_Ferrer_i_Gu%C3%A0rdia"] }
  ],
  gallery: ["twRoundup", "twParis"],
  sources: [
    ["Wikipedia, 'Tragic Week (Spain)', on the call-up, the revolt and its causes.", "https://en.wikipedia.org/wiki/Tragic_Week_(Spain)"],
    ["Wikipedia, 'Francesc Ferrer i Guàrdia', on the educator, his trial and execution.", "https://en.wikipedia.org/wiki/Francesc_Ferrer_i_Gu%C3%A0rdia"],
    ["Wikipedia, 'Confederación Nacional del Trabajo', the anarcho-syndicalist union founded in Barcelona in 1910.", "https://en.wikipedia.org/wiki/Confederaci%C3%B3n_Nacional_del_Trabajo"]
  ],
  next: `
<ul>
  <li><strong>Ferrer shot:</strong> after a military trial widely seen as a sham, Ferrer was executed at Montjuïc castle on 13 October 1909. Protests broke out across Europe and the Americas.[2]</li>
  <li><strong>Maura falls:</strong> the outcry helped bring down Maura's government that October.[2]</li>
  <li><strong>A new union:</strong> in 1910 Barcelona's anarchists founded the CNT, which would become one of the largest unions in Spain.[3]</li>
</ul>`,
  why: `
<p>The Tragic Week showed the anger of workers sent to die in a colonial war fought for the rich. It deepened the bitter divide between the Spanish left and the Church that would explode again in the Civil War.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Anti-war or anti-Church?</strong> The revolt began against the war, but most of its violence was aimed at churches and convents. Historians debate which mattered more.[1]</li>
  <li><strong>Ferrer:</strong> historians agree Ferrer did not plan the revolt; some think he was not as uninvolved as his defenders claimed.[2]</li>
</ul>`,
  evidence: `
<ul>
  <li>Photographs of burned convents and of the arrests were published across Europe, and the record of Ferrer's trial survives.[1][2]</li>
</ul>`,
  memory: `
<ul>
  <li>Monuments to Ferrer were put up in several countries; Modern Schools named after him opened in the United States and elsewhere. A monument to him stands on Montjuïc in Barcelona.[2]</li>
</ul>`,
  questions: [
    "Why did the call-up of reservists cause such anger?",
    "Why was so much of the violence aimed at churches?",
    "Why was Ferrer blamed?",
    "How does the Tragic Week help explain the Spanish Civil War?"
  ],
  similar: [{ id: "spain1936" }, { id: "barcelona1931" }, { id: "potemkin1905" }, { id: "kentstate1970" }],
  more: [["online", "Wikipedia: Tragic Week (Spain)", "https://en.wikipedia.org/wiki/Tragic_Week_(Spain)"]]
},
/* ------------------------------------------------------------------ MEMORIAL DAY 1937 */
{
  id: "memorialday1937",
  title: "The Memorial Day Massacre",
  place: "Outside the Republic Steel mill, South Chicago, United States",
  date: "30 May 1937",
  year: 1937, lat: 41.6890, lon: -87.5490, theme: "labour",
  teaser: "Striking steelworkers and their families held a picnic, then set off across a field to picket the mill. A line of Chicago police opened fire. Ten people were killed, many shot in the back — and the newsreel that showed it was kept from the public.",
  hero: "mdField",
  background: `
<p>In 1937 the giant U.S. Steel signed a contract with the new steelworkers' union. The smaller "Little Steel" companies, among them Republic Steel, refused.[1]</p>
<ul>
  <li><strong>The strike:</strong> the Steel Workers Organizing Committee (SWOC) of the CIO called a strike against Little Steel in May 1937.[1]</li>
</ul>`,
  people: [
    { n: "The ten who died", r: "Steelworkers and supporters, aged 17 to 50." },
    { n: "Mollie West", r: "A young striker who later remembered a policeman threatening to shoot her in the back." },
    { n: "Dorothy Day", r: "The Catholic activist, who was there and wrote about it." }
  ],
  happened: `
<p>On Memorial Day, 30 May 1937, between 1,500 and 2,500 strikers, their families and supporters gathered at the union's headquarters in South Chicago for a picnic, speeches and songs.[1]</p>
<ul>
  <li><strong>The march:</strong> the crowd set off across an open field towards the Republic Steel mill to picket. About 300 police blocked the way.[1]</li>
  <li><strong>The shooting:</strong> after an argument at the front of the crowd, the police opened fire. As people fled, police kept shooting and clubbing.[1]</li>
  <li><strong>The dead:</strong> ten people were killed, many shot in the back. Nine were permanently disabled and 28 suffered serious head injuries.[1]</li>
</ul>`,
  voices: [
    { q: "Get off the field or I'll put a bullet in your back.", who: "A policeman, as remembered by the striker Mollie West", when: "30 May 1937", src: ["Wikipedia, '1937 Memorial Day massacre'", "https://en.wikipedia.org/wiki/1937_Memorial_Day_massacre"] }
  ],
  gallery: ["mdHearing"],
  sources: [
    ["Wikipedia, '1937 Memorial Day massacre', on the strike, the shooting, the press and the inquiry.", "https://en.wikipedia.org/wiki/1937_Memorial_Day_massacre"],
    ["Wikipedia, 'Little Steel strike'.", "https://en.wikipedia.org/wiki/Little_Steel_strike"],
    ["Wikipedia, 'La Follette Committee', the Senate committee that investigated.", "https://en.wikipedia.org/wiki/La_Follette_Committee"]
  ],
  next: `
<ul>
  <li><strong>"Justifiable homicide":</strong> a coroner's jury ruled the killings justified. No police officer was ever prosecuted.[1]</li>
  <li><strong>The film:</strong> Paramount withheld its newsreel for fear of causing "mass hysteria". When a Senate committee screened it in July, it showed police shooting fleeing people.[1][3]</li>
  <li><strong>The union:</strong> the Little Steel strike was lost in 1937, but the companies were forced to recognise the union a few years later, during the Second World War.[2]</li>
</ul>`,
  why: `
<p>The Memorial Day Massacre showed how far police would go to protect employers — and how the press could turn victims into rioters. The hidden film became one of the most powerful pieces of evidence in American labour history.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Who attacked whom?</strong> The police and much of the press described a riot, with police acting in self-defence. The film, and the wounds in the victims' backs, told another story.[1]</li>
  <li><strong>The President:</strong> asked to intervene, President Roosevelt said that most people were saying "a plague on both your houses".[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>The Paramount newsreel, shown to the Senate's La Follette Committee, is the key evidence. It was kept from cinemas at the time.[1][3]</li>
</ul>`,
  memory: `
<ul>
  <li>A plaque with the names of the ten who died stands outside the former steelworkers' union hall on Avenue O in South Chicago.[1]</li>
</ul>`,
  questions: [
    "Why did the Little Steel companies refuse to sign with the union?",
    "Why did a family picnic end in a massacre?",
    "Why was the newsreel kept from the public?",
    "How can film change what people believe about an event?"
  ],
  similar: [{ id: "haymarket" }, { id: "pullman1894" }, { id: "flint1936" }, { id: "kentstate1970" }],
  more: [["online", "Wikipedia: 1937 Memorial Day massacre", "https://en.wikipedia.org/wiki/1937_Memorial_Day_massacre"]]
},
/* ------------------------------------------------------------------ SOPHIATOWN */
{
  id: "sophiatown1955",
  title: "Sophiatown: 'We Won't Move'",
  place: "Sophiatown, Johannesburg, South Africa",
  date: "1952 – 1959",
  year: 1955, lat: -26.1760, lon: 27.9790, theme: "housing",
  teaser: "Sophiatown was one of the few places in Johannesburg where Black people could own land — a crowded, mixed, lively suburb of jazz, writers and politics. The apartheid government decided to destroy it. Residents campaigned under the slogan 'We won't move'. On 9 February 1955, two thousand armed police moved them.",
  hero: "soChurch",
  background: `
<p>Sophiatown, four miles west of the centre of Johannesburg, was laid out in 1903. Before the Natives Land Act of 1913, Black South Africans could buy land there, and many did.[1]</p>
<ul>
  <li><strong>A mixed suburb:</strong> by the late 1940s about 54,000 Africans lived there, along with Coloured, Indian and Chinese families, owners and tenants together.[1]</li>
  <li><strong>Culture:</strong> it was home to writers of <em>Drum</em> magazine such as Can Themba and Bloke Modisane, musicians like Miriam Makeba, and the anti-apartheid priest Trevor Huddleston.[1]</li>
  <li><strong>Too close:</strong> the government called it a slum, and it lay next to white suburbs. Under the Western Areas Removal Scheme it was to be cleared.[1]</li>
</ul>`,
  people: [
    { n: "Trevor Huddleston", r: "An English Anglican priest at the Church of Christ the King, who campaigned against the removals." },
    { n: "Can Themba", r: "A writer for Drum magazine who described Sophiatown's life." },
    { n: "A. B. Xuma", r: "A doctor and former ANC president who lived in Sophiatown." }
  ],
  happened: `
<p>From 1952 the ANC and residents campaigned against the removal, with mass meetings and the slogan "We won't move". The campaign drew worldwide publicity.[1]</p>
<ul>
  <li><strong>9 February 1955:</strong> before dawn, 2,000 police armed with guns, rifles and clubs began moving families onto trucks, to Meadowlands in what became Soweto.[1]</li>
  <li><strong>Destroyed:</strong> over the following years all the Black, Coloured, Indian and Chinese residents were removed and their homes bulldozed.[1]</li>
  <li><strong>Triomf:</strong> the government rebuilt the area as a white suburb and named it Triomf — Afrikaans for "triumph".[1]</li>
</ul>`,
  voices: [
    { q: "We won't move.", who: "Slogan of the campaign against the removals", when: "1950s", src: ["Wikipedia, 'Sophiatown'", "https://en.wikipedia.org/wiki/Sophiatown"] }
  ],
  gallery: ["soMural", "soXuma"],
  sources: [
    ["Wikipedia, 'Sophiatown', on its history, the removals and the return of its name.", "https://en.wikipedia.org/wiki/Sophiatown"],
    ["Wikipedia, 'Trevor Huddleston'.", "https://en.wikipedia.org/wiki/Trevor_Huddleston"],
    ["Wikipedia, 'Group Areas Act'.", "https://en.wikipedia.org/wiki/Group_Areas_Act"]
  ],
  next: `
<ul>
  <li><strong>The model for apartheid:</strong> the destruction of Sophiatown was followed by forced removals across South Africa under the Group Areas Act, including District Six in Cape Town.[3]</li>
  <li><strong>The name returns:</strong> in 2006 Johannesburg changed the suburb's name from Triomf back to Sophiatown.[1]</li>
</ul>`,
  why: `
<p>Sophiatown became a symbol of everything apartheid set out to destroy: a place where people of different races lived, owned land and made art together. Its destruction showed that the government would use force to separate people by race.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Slum or community?</strong> The government called Sophiatown an overcrowded, crime-ridden slum. Former residents remember poverty and crime too — but also a community and a culture that the new townships never had.[1]</li>
  <li><strong>Could it have been stopped?</strong> The campaign failed to stop the removals. Some activists criticised the ANC for not preparing more forceful resistance.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Drum magazine's photographs and stories, and the autobiographies of writers who lived there, are the richest record of Sophiatown.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The Church of Christ the King, where Huddleston preached, still stands and houses a heritage centre. A mural honours him on its wall.[1]</li>
</ul>`,
  questions: [
    "What made Sophiatown different from other places where Black people lived in Johannesburg?",
    "Why did the government want to destroy it?",
    "Why might the government have named the new suburb 'Triumph'?",
    "Why does returning the name Sophiatown matter?"
  ],
  similar: [{ id: "crossroads" }, { id: "soweto" }, { id: "pretoria1956" }, { id: "lavictoria1957" }],
  more: [["online", "Wikipedia: Sophiatown", "https://en.wikipedia.org/wiki/Sophiatown"]]
},
/* ------------------------------------------------------------------ MEXICO 1985 */
{
  id: "mexico1985",
  title: "After the Earthquake: Mexico City Organises",
  place: "San Antonio Abad and the city centre, Mexico City, Mexico",
  date: "19 September 1985 – 1987",
  year: 1985, lat: 19.4180, lon: -99.1340, theme: "housing",
  teaser: "The earthquake of 1985 killed thousands and left tens of thousands homeless. While the government faltered, ordinary people dug out survivors with their bare hands. Seamstresses pulled from collapsed sweatshops formed their own union, and the homeless forced the state to rebuild their neighbourhoods.",
  hero: "mxCUD",
  background: `
<p>Mexico had been ruled by the Institutional Revolutionary Party (PRI) since 1929. Many poor families lived in crumbling buildings in the city centre, and thousands of women worked in garment workshops with long hours and low pay.[1]</p>
<ul>
  <li><strong>The earthquake:</strong> on 19 September 1985 an earthquake of magnitude 8.0 struck. At least 5,000 people died, 412 buildings collapsed and tens of thousands of homes were destroyed.[1]</li>
</ul>`,
  people: [
    { n: "The seamstresses of San Antonio Abad", r: "Garment workers who formed the 19 September union." },
    { n: "The 'topos' (moles)", r: "Young volunteers who crawled into the rubble to find survivors." },
    { n: "Miguel de la Madrid", r: "President of Mexico." }
  ],
  happened: `
<p>The government was slow to respond and at first refused foreign aid. Ordinary people formed brigades to dig out survivors and to feed and shelter the homeless.[1]</p>
<ul>
  <li><strong>The sweatshops:</strong> around San Antonio Abad, hundreds of garment workshops collapsed. At one, workers' colleagues pulled about 150 bodies out by hand, while the owners were reported to be hurrying to demolish the building.[1]</li>
  <li><strong>A union of their own:</strong> the conditions exposed by the collapse led surviving seamstresses to form an independent union, named after the day of the earthquake.</li>
  <li><strong>The homeless organise:</strong> neighbourhood groups and the seamstresses' union formed the Coordinadora Única de Damnificados (CUD). The government tried to make them join the PRI first; they refused.[1]</li>
  <li><strong>Victory:</strong> after marches and a meeting with the President in October, the government expropriated 5,500 damaged properties in the worst-hit districts and rebuilt homes for their residents.[1]</li>
</ul>`,
  voices: [],
  gallery: ["mxQuake"],
  sources: [
    ["Wikipedia, '1985 Mexico City earthquake', on the disaster, the government's response and the popular movements.", "https://en.wikipedia.org/wiki/1985_Mexico_City_earthquake"],
    ["Wikipedia, 'Institutional Revolutionary Party'.", "https://en.wikipedia.org/wiki/Institutional_Revolutionary_Party"],
    ["Wikipedia, 'Tlatelolco massacre'.", "https://en.wikipedia.org/wiki/Tlatelolco_massacre"]
  ],
  next: `
<ul>
  <li><strong>Rebuilding:</strong> tens of thousands of new homes were built for those who had lost them, many on the same sites.[1]</li>
  <li><strong>Politics:</strong> the movements that grew out of the earthquake weakened the PRI's hold on the capital and fed into the opposition that challenged it in 1988 and after.[1][2]</li>
</ul>`,
  why: `
<p>The earthquake revealed both how badly the state cared for the poor and how well the poor could organise for themselves. Many Mexicans date the birth of an independent civil society to September 1985.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>How many died?</strong> The official figure was about 5,000; other estimates are several times higher. The true number is still disputed.[1]</li>
  <li><strong>A turning point?</strong> Some historians see 1985 as the moment Mexicans lost faith in the one-party state; others stress that the PRI kept power nationally until 2000.[1][2]</li>
</ul>`,
  evidence: `
<ul>
  <li>Press reports, photographs and survivors' accounts record the collapse of the workshops and the organising that followed.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>Every 19 September Mexico City holds earthquake drills and memorials. The seamstresses' association marks the anniversary each year.[1]</li>
  <li>In 2017 another earthquake struck on the same date, and volunteers again filled the streets.[1]</li>
</ul>`,
  questions: [
    "Why did ordinary people step in where the government did not?",
    "What did the collapse of the workshops reveal?",
    "Why did the government want the homeless to join the ruling party?",
    "Can a disaster change a country's politics?"
  ],
  similar: [{ id: "tlatelolco" }, { id: "ranaplaza2013" }, { id: "triangle1911" }, { id: "abahlali" }],
  more: [["online", "Wikipedia: 1985 Mexico City earthquake", "https://en.wikipedia.org/wiki/1985_Mexico_City_earthquake"]]
}
);
