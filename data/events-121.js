/* Three Manchester stories (2026-12-07, batch 26): the 1842 general strike, the cotton workers and Lincoln, the Fifth Pan-African Congress. */
window.EVENTS.push(
{
  id: "plugplot1842",
  title: "The 1842 General Strike: The Plug Plot",
  place: "Ashton-under-Lyne, Stalybridge and Manchester",
  date: "July – September 1842",
  year: 1842, lat: 53.4808, lon: -2.2400, theme: "labour",
  teaser: "In the summer of 1842, after Parliament threw out a Chartist petition signed by over three million people, nearly half a million workers stopped work. In Lancashire they marched from mill to mill, pulling the plugs from the boilers, and met in Manchester to demand the vote.",
  hero: "cyPlugStatue",
  background: `
<p>From 1841 Britain was in a deep depression. Factory owners cut wages by up to a quarter, and the cotton industry fell into a slump with widespread unemployment.[1]</p>
<ul>
  <li><strong>The Charter:</strong> the Chartists demanded votes for all men, a secret ballot, equal constituencies, pay for MPs, no property qualification for MPs, and annual elections.[1]</li>
  <li><strong>The petition:</strong> in May 1842 they presented a second petition with over 3.3 million signatures, stitched into a roll weighing more than 300 kilograms. The House of Commons rejected it by 287 votes to 49.[1]</li>
</ul>`,
  people: [
    { n: "The cotton workers of Ashton and Stalybridge", r: "Faced with a 25% wage cut, they called the 'Grand National Turn-Out'." },
    { n: "Alexander Hutchinson", r: "A Manchester wiredrawer, elected chairman of the Manchester Trades Conference." },
    { n: "Sir Robert Peel and Sir James Graham", r: "The Prime Minister and the Home Secretary, who sent in the troops." }
  ],
  happened: `
<p>The strike began among coal miners in Staffordshire on 18 July, and spread when Lancashire cotton masters demanded a 25% wage cut in Ashton-under-Lyne and Stalybridge.[1]</p>
<ul>
  <li><strong>The turn-out:</strong> on 7 August mass meetings on Mottram Moor backed a "Grand National Turn-Out" from the next day. Workers marched from mill to mill, "turning out" the workers inside.[1]</li>
  <li><strong>Pulling the plugs:</strong> they stopped the steam engines by pulling the plugs from the boilers — which gave the strike its mocking name, the "Plug Plot".[1]</li>
  <li><strong>Manchester:</strong> roving crowds carried the stoppage to Manchester and the towns around it. On 15 August the Manchester Trades Conference opened, and voted overwhelmingly for the Charter and a return to the wages of 1840.[1]</li>
  <li><strong>Women:</strong> women marched from early morning and pulled plugs at the mills; sometimes women and girls joined the strike while men stayed at work.[1]</li>
  <li><strong>Deaths:</strong> in Preston four men were shot on 13 August after the Riot Act was read, and at least six people died in riots at Halifax.[1]</li>
</ul>
<p>At its height the strike involved nearly half a million workers, from Dundee to Cornwall.[1]</p>`,
  voices: [
    { q: "Nothing but the People's Charter can give us a fair day's wage for a fair day's work.", who: "Resolution of a miners' meeting in Staffordshire", when: "July 1842", src: ["Wikipedia, '1842 general strike'", "https://en.wikipedia.org/wiki/1842_general_strike"] }
  ],
  gallery: [],
  sources: [
    ["Wikipedia, '1842 general strike', on the depression, the petition, the turn-out, the Trades Conference, the repression, the trials and the debates.", "https://en.wikipedia.org/wiki/1842_general_strike"],
    ["Mick Jenkins, <em>The General Strike of 1842</em> (Lawrence and Wishart, 1980).", ""],
    ["Dorothy Thompson, <em>The Chartists</em> (1984).", ""]
  ],
  next: `
<ul>
  <li><strong>Troops:</strong> the government sent the Grenadier Guards with artillery and other regiments north. By 20 August Hutchinson and many union and Chartist leaders had been arrested.[1]</li>
  <li><strong>Trials:</strong> in the North-West alone over 1,500 strikers were brought to trial, and 59 leaders were tried in 1843.[1]</li>
  <li><strong>Back to work:</strong> the strike collapsed, though Manchester's power-loom weavers stayed out until 26 September.[1]</li>
  <li><strong>Some gains:</strong> almost all factories dropped the planned wage cuts, and many restored the wages of 1840. The Factory Act of 1844 limited the hours of women and children.[1]</li>
</ul>`,
  why: `
<p>The 1842 strike was one of the first general strikes anywhere, and one of the largest of the nineteenth century.[1]</p>
<ul>
  <li>It joined demands about wages to demands for the vote.</li>
  <li>It showed how far the state would go to put down a mass movement.[1]</li>
  <li>The Chartists' demands, refused in 1842, were nearly all won in the decades that followed — except annual elections.</li>
</ul>`,
  debates: `
<h3>About wages or the vote?</h3>
<p>Some historians argue the strike was mostly about wages and hours, and only looked political. The Marxist historian Mick Jenkins argued that the strike's main aim became the People's Charter. John Foster says Jenkins' work makes us ask why the vote was withheld from working people for so long.[1][2]</p>
<h3>How big?</h3>
<p>Jenkins called it "the most massive industrial action" of the nineteenth century, and Dorothy Thompson called 1842 the year when "more energy was hurled against the authorities" than in any other. Others stress how quickly it was crushed.[1][3]</p>`,
  evidence: `
<ul>
  <li>The records of the trials of 1842–43.[1]</li>
  <li>Newspaper reports, including the Chartist <em>Northern Star</em>.</li>
  <li>Home Office papers on the troop movements.</li>
</ul>`,
  memory: `
<ul>
  <li>A statue outside the Corn Exchange in Preston remembers the four men shot there.</li>
</ul>`,
  questions: [
    "Why did the miners say only the Charter could give them a fair wage?",
    "What does the name 'Plug Plot' suggest about how the authorities saw the strike?",
    "Why do you think women and girls sometimes joined the strike when men did not?",
    "Was the strike a failure? What would you count as success?"
  ],
  similar: [
    { id: "kennington1848" }, { id: "peterloo" }, { id: "generalstrike1926" }, { id: "merthyr1831" }
  ],
  more: [
    ["read", "Mick Jenkins — <em>The General Strike of 1842</em> (1980)", ""],
    ["visit", "People's History Museum, Manchester", "https://phm.org.uk/"],
    ["online", "Wikipedia: 1842 general strike", "https://en.wikipedia.org/wiki/1842_general_strike"]
  ]
},
{
  id: "lincoln1862",
  title: "The Cotton Workers and Abraham Lincoln",
  place: "Free Trade Hall, Manchester",
  date: "31 December 1862",
  year: 1862, lat: 53.4778, lon: -2.2475, theme: "civil",
  teaser: "The American Civil War cut off the cotton that fed Lancashire's mills, and tens of thousands lost their work. Yet on New Year's Eve 1862 a meeting of Manchester working people wrote to Abraham Lincoln to back the fight against slavery — and Lincoln wrote back.",
  hero: "cyLincolnStatue",
  background: `
<p>Most of the raw cotton spun and woven in Lancashire came from the slave plantations of the American South. When the Civil War began in 1861, the Union blockaded Southern ports, and the cotton stopped coming.[1]</p>
<ul>
  <li><strong>The Cotton Famine:</strong> mills cut back or closed, and Lancashire's mill workers went from being among the best-paid workers in Britain to among the poorest.[1]</li>
  <li><strong>Relief:</strong> relief committees, soup kitchens and the Poor Law kept many families alive.[1]</li>
  <li><strong>Which side?</strong> The Confederacy hoped hardship in Europe would push Britain to intervene. Many mill owners and workers resented the blockade, and Confederate flags flew in many cotton towns. After Lincoln's Emancipation Proclamation of September 1862, supporters of the Union argued the war was now plainly about slavery.[1]</li>
</ul>`,
  people: [
    { n: "The working people of Manchester", r: "Cotton workers and others who met at the Free Trade Hall." },
    { n: "Abraham Lincoln", r: "President of the United States." }
  ],
  happened: `
<p>On 31 December 1862, the night before the Emancipation Proclamation took effect, a meeting of working people at the Free Trade Hall in Manchester voted to support the Union in its fight against slavery, despite their own hardship.[1]</p>
<ul>
  <li><strong>The letter:</strong> they wrote an address "to His Excellency Abraham Lincoln", hoping that "the erasure of that foul blot on civilisation and Christianity – chattel slavery" would happen during his presidency.[1]</li>
  <li><strong>The reply:</strong> on 19 January 1863 Lincoln wrote back to "the workingmen of Manchester". He said he deplored their sufferings, and called their stand "an instance of sublime Christian heroism which has not been surpassed in any age or in any country".[1]</li>
</ul>`,
  voices: [
    { q: "I cannot but regard your decisive utterance upon the question as an instance of sublime Christian heroism which has not been surpassed in any age or in any country.", who: "Abraham Lincoln, to the workingmen of Manchester", when: "19 January 1863", src: ["Wikipedia, 'Lancashire Cotton Famine'", "https://en.wikipedia.org/wiki/Lancashire_Cotton_Famine"] }
  ],
  gallery: ["cyCottonWindow"],
  sources: [
    ["Wikipedia, 'Lancashire Cotton Famine', on the famine, relief, the politics, the Free Trade Hall meeting, Lincoln's reply and the monument.", "https://en.wikipedia.org/wiki/Lancashire_Cotton_Famine"],
    ["Mary Ellison, <em>Support for Secession: Lancashire and the American Civil War</em> (University of Chicago Press, 1972).", ""]
  ],
  next: `
<ul>
  <li><strong>Food ships:</strong> the United States sent ships of food for the people of Lancashire; the first was the <em>George Griswold</em>.[1]</li>
  <li><strong>Public works:</strong> from 1864 councils could borrow money to employ people building sewers, cleaning rivers and laying out parks.[1]</li>
  <li><strong>Cotton returns:</strong> American cotton began to arrive again in 1864, and the war ended in April 1865.[1]</li>
  <li><strong>Elsewhere:</strong> to replace American cotton, Britain pushed farmers in India, Egypt and elsewhere to grow cotton for export, often in place of food.[1]</li>
</ul>`,
  why: `
<p>The Manchester letter became one of the most famous examples of international working-class solidarity.</p>
<ul>
  <li>People suffering from the war chose to support the side that was hurting them, because it was fighting slavery.[1]</li>
  <li>It was used at the time to argue that Britain should not intervene for the South.[1]</li>
  <li>It still shapes how Manchester sees itself.</li>
</ul>`,
  debates: `
<h3>How united were the workers?</h3>
<p>The story was long told as all Lancashire workers standing by the Union. In 1972 the historian Mary Ellison argued that many cotton workers in fact supported the South, hoping its victory would bring back cotton and work, and that meetings for recognising the Confederacy were common. Others reply that Ellison underplays the anti-slavery meetings. The Wikipedia account notes that Confederate flags flew in many cotton towns.[1][2]</p>
<h3>Whose voice?</h3>
<p>Historians also ask who organised meetings like the one at the Free Trade Hall, and how far middle-class radicals spoke in workers' names.[2]</p>`,
  evidence: `
<ul>
  <li>The address of 31 December 1862 and Lincoln's reply of 19 January 1863, both published at the time.[1]</li>
  <li>Records of the relief committees.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>A statue of Lincoln by George Grey Barnard (1919) now stands in Lincoln Square, Manchester. Its base reproduces parts of the letter and Lincoln's reply.[1]</li>
  <li>A stained-glass window of 1896 remembers the Cotton Famine.</li>
</ul>`,
  questions: [
    "Why might Lancashire's cotton workers have wanted the South to win?",
    "Why did the Manchester meeting back Lincoln instead?",
    "What did Lincoln mean by 'sublime Christian heroism'?",
    "How could we find out what most cotton workers really thought?"
  ],
  similar: [
    { id: "peterloo" }, { id: "plugplot1842" }, { id: "baptistwar" }, { id: "dunnes1984" }
  ],
  more: [
    ["visit", "The Lincoln statue, Lincoln Square, Manchester", ""],
    ["online", "Wikipedia: Lancashire Cotton Famine", "https://en.wikipedia.org/wiki/Lancashire_Cotton_Famine"]
  ]
},
{
  id: "panafrican1945",
  title: "The Fifth Pan-African Congress",
  place: "Chorlton-on-Medlock Town Hall, Manchester",
  date: "15 – 21 October 1945",
  year: 1945, lat: 53.4703, lon: -2.2387, theme: "freedom",
  teaser: "In October 1945, in a town hall in Manchester, about ninety delegates from Africa, the Caribbean and Britain demanded an end to colonial rule. Among them were three future presidents of independent African nations.",
  hero: "cyPanAfPlaque",
  background: `
<p>Four Pan-African Congresses had been held since 1919, in Paris, Brussels, London, Lisbon and New York. They had been led mainly by Black intellectuals from Britain, the Caribbean and the United States.[1]</p>
<ul>
  <li><strong>After the war:</strong> many Africans and West Indians had fought for Britain in the Second World War, and expected self-government in return.[1]</li>
  <li><strong>The plan:</strong> W. E. B. Du Bois and George Padmore both called for a new congress. It was held in Manchester, a week after a world trade union conference, and organised from the city by the new Pan-African Federation.[1]</li>
</ul>`,
  people: [
    { n: "W. E. B. Du Bois", r: "The African American scholar, aged 77, who chaired most of the sessions." },
    { n: "Amy Ashwood Garvey", r: "Jamaican activist, who chaired the opening session." },
    { n: "Kwame Nkrumah, Jomo Kenyatta and Hastings Banda", r: "Delegates who went on to lead Ghana, Kenya and Malawi." },
    { n: "George Padmore and Ras Makonnen", r: "Members of the International African Service Bureau, who helped organise the congress." }
  ],
  happened: `
<p>The congress met at Chorlton-on-Medlock Town Hall from 15 to 21 October 1945.[1]</p>
<ul>
  <li><strong>Who came:</strong> about 87 to 90 delegates from some 50 organisations, with around 200 people in the audience. Far more came from Africa itself than at earlier congresses, including trade unionists and students.[1]</li>
  <li><strong>The colour bar:</strong> the first session, chaired by Amy Ashwood Garvey, discussed racism in Britain — the colour bar, unemployment and discrimination at work.[1]</li>
  <li><strong>Independence:</strong> delegates demanded independence for African nations. They were split over whether to win political freedom first or control of the economy; Nkrumah argued for revolutionary methods.[1]</li>
  <li><strong>The whole map:</strong> sessions covered South Africa, land seized by white settlers in East Africa, Ethiopia and the Caribbean, where some delegates wanted full independence and others self-government.[1]</li>
</ul>`,
  voices: [],
  gallery: ["cyPanAfHall"],
  sources: [
    ["Wikipedia, 'Pan-African Congress', section on the 1945 Manchester Congress: planning, delegates, issues, women's role, reception, outcomes and commemoration.", "https://en.wikipedia.org/wiki/Pan-African_Congress"],
    ["Hakim Adi and Marika Sherwood, <em>The 1945 Manchester Pan-African Congress Revisited</em> (New Beacon Books, 1995).", ""]
  ],
  next: `
<ul>
  <li><strong>Little noticed:</strong> the British press barely mentioned it. <em>Picture Post</em> was an exception, sending the photographer John Deakin.[1]</li>
  <li><strong>A shift:</strong> the congress moved Pan-Africanism away from appeals to the colonial powers and towards Africans as the main agents of their own liberation.[1]</li>
  <li><strong>Independence:</strong> within twenty years Nkrumah led Ghana to independence (1957), Kenyatta led Kenya (1963) and Banda led Malawi (1964).</li>
</ul>`,
  why: `
<p>The Manchester congress is often seen as a turning point on the road to African independence.[1]</p>
<ul>
  <li>For the first time, Africans from the continent led the movement.[1]</li>
  <li>It linked the fight against empire with the fight against racism in Britain itself.[1]</li>
  <li>It happened not in a capital city but in a northern industrial town hall, organised largely by people living in Manchester.[1]</li>
</ul>`,
  debates: `
<h3>How important?</h3>
<p>Many see 1945 as the moment the independence movements took shape. Others argue its importance has been read back from later events, and point out that it got little attention at the time.[1][2]</p>
<h3>Hidden figures</h3>
<p>Historians Hakim Adi and Marika Sherwood have drawn attention to the role of women, such as Amy Ashwood Garvey and Alma La Badie, and of Manchester's own Black community, which are often left out of accounts focused on the future presidents.[1][2]</p>`,
  evidence: `
<ul>
  <li>John Deakin's photographs for <em>Picture Post</em>, shown in an exhibition for the 70th anniversary in 2015.[1]</li>
  <li>Archives at the Ahmed Iqbal Ullah Race Relations Resource Centre in Manchester Central Library, and the papers of Len Johnson at the Working Class Movement Library.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>A red plaque on the old town hall remembers the congress; the Manchester activist Kath Locke is said to have persuaded the council to put it up.[1]</li>
  <li>Manchester Metropolitan University marked the 75th anniversary in 2020.[1]</li>
</ul>`,
  questions: [
    "Why do you think the congress was held in Manchester?",
    "Why did it matter that more delegates came from Africa itself?",
    "What did racism in Britain have to do with empire abroad?",
    "Why might an event that was hardly reported at the time later be seen as a turning point?"
  ],
  similar: [
    { id: "ghana" }, { id: "accra1948" }, { id: "nigeria1945" }, { id: "maumau" }
  ],
  more: [
    ["read", "Hakim Adi and Marika Sherwood — <em>The 1945 Manchester Pan-African Congress Revisited</em> (1995)", ""],
    ["visit", "Ahmed Iqbal Ullah RACE Archive, Manchester Central Library", ""],
    ["online", "Wikipedia: Pan-African Congress", "https://en.wikipedia.org/wiki/Pan-African_Congress"]
  ]
}
);
