/* New stories, 6 December 2026 (batch 20): stories that any atlas of protest should have — the Montgomery bus boycott
   (1955–56), the Greensboro sit-ins (1960), the March on Washington (1963), the Delano grape strike (1965–70),
   the Sharpeville massacre (1960) and the Amritsar massacre (1919). Written from the cited sources. */
window.EVENTS.push(
/* ------------------------------------------------------------------ MONTGOMERY */
{
  id: "montgomery1955",
  title: "The Montgomery Bus Boycott",
  place: "Montgomery, Alabama, United States",
  date: "5 December 1955 – 20 December 1956",
  year: 1955, lat: 32.377, lon: -86.300, theme: "civil",
  teaser: "For 381 days, most of Black Montgomery refused to ride the city's segregated buses. They walked, shared cars and ran their own taxi service. Rosa Parks's arrest lit the fuse, but the plan had been ready for years.",
  hero: "mgParks",
  background: `
<p>In Montgomery, as across the American South, Black passengers had to sit at the back of city buses and give up their seats to white people when the front filled up. Drivers could order them to move, and many were rude or violent. Black riders made up about three-quarters of the passengers.[1]</p>
<ul>
  <li><strong>Earlier arrests:</strong> in March 1955 a fifteen-year-old, Claudette Colvin, was arrested for refusing to give up her seat. Local leaders decided her case was not the one to build a campaign on.[1]</li>
  <li><strong>Ready to act:</strong> the Women's Political Council, led by the college teacher Jo Ann Robinson, had been pressing the city about the buses for years and had already discussed a boycott.[1]</li>
</ul>`,
  people: [
    { n: "Rosa Parks", r: "A seamstress and secretary of the local NAACP branch, arrested on 1 December 1955." },
    { n: "Jo Ann Robinson", r: "Leader of the Women's Political Council, who printed the first call for the boycott overnight." },
    { n: "E. D. Nixon", r: "A union organiser and NAACP leader who bailed Parks out and helped launch the boycott." },
    { n: "Martin Luther King Jr.", r: "A 26-year-old pastor chosen to lead the Montgomery Improvement Association." }
  ],
  happened: `
<p>On 1 December 1955 Rosa Parks was arrested for refusing a driver's order to give up her seat. That night Jo Ann Robinson and her colleagues ran off tens of thousands of leaflets calling on Black residents to stay off the buses on Monday 5 December, the day of Parks's trial.[1]</p>
<ul>
  <li><strong>The first day:</strong> almost all Black riders stayed away. That evening a mass meeting voted to carry on, and formed the Montgomery Improvement Association (MIA), with Martin Luther King Jr. as its president.[1]</li>
  <li><strong>Modest demands:</strong> at first the MIA did not ask for an end to segregation, only courteous treatment, first-come seating within the segregated system, and the hiring of Black drivers. The city refused.[1]</li>
  <li><strong>Getting to work:</strong> people walked, sometimes for miles. Black taxi drivers charged the same ten cents as the bus, and when the city stopped that, the MIA ran a car pool of hundreds of vehicles. When local firms would not insure it, it was insured through Lloyd's of London.[1]</li>
  <li><strong>Backlash:</strong> King's house was bombed in January 1956. The city used an old anti-boycott law to indict 89 people, King among them.[1]</li>
  <li><strong>The courts:</strong> four Black women — Aurelia Browder, Susie McDonald, Claudette Colvin and Mary Louise Smith — sued the city. In June 1956 a federal court ruled bus segregation unconstitutional, and in November the Supreme Court upheld the ruling.[1][2]</li>
</ul>`,
  voices: [
    { q: "Don't ride the buses to work, to town, to school, or anywhere on Monday.", who: "Leaflet of the Women's Political Council", when: "2 December 1955", src: ["Wikipedia, 'Montgomery bus boycott'", "https://en.wikipedia.org/wiki/Montgomery_bus_boycott"] }
  ],
  gallery: ["mgFlyer", "mgBus"],
  sources: [
    ["Wikipedia, 'Montgomery bus boycott', on the boycott, the MIA, the car pool and the backlash.", "https://en.wikipedia.org/wiki/Montgomery_bus_boycott"],
    ["Wikipedia, 'Browder v. Gayle', on the court case that ended bus segregation in Montgomery.", "https://en.wikipedia.org/wiki/Browder_v._Gayle"],
    ["Wikipedia, 'Rosa Parks', on her life before and after the boycott.", "https://en.wikipedia.org/wiki/Rosa_Parks"]
  ],
  next: `
<ul>
  <li><strong>Victory:</strong> the boycott ended on 20 December 1956, when the Supreme Court's order reached Montgomery, after 381 days.[1]</li>
  <li><strong>Violence:</strong> in January 1957 churches and the homes of boycott leaders were bombed. The white men charged were acquitted.[1]</li>
  <li><strong>A price paid:</strong> Parks lost her job and received threats, and in 1957 she left Montgomery for Detroit.[3]</li>
</ul>`,
  why: `
<p>Montgomery showed that a whole community could sustain mass non-violent action for more than a year — and win. It made Martin Luther King Jr. a national figure, and the method spread across the South.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>The tired seamstress?</strong> Parks is often remembered as a woman too tired to move. She was in fact an experienced activist, and she later said the only tiredness she felt was of giving in.[3]</li>
  <li><strong>Boycott or court case?</strong> Segregation on the buses was ended by a court ruling, not by the city giving in. Some historians argue that the boycott mattered most because it held people together and made the case impossible to ignore.[1][2]</li>
  <li><strong>Who gets remembered?</strong> Claudette Colvin, arrested nine months before Parks, was for decades left out of the story.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>The MIA's own leaflets, the court records of Browder v. Gayle and the police photographs of those arrested all survive.[1][2]</li>
</ul>`,
  memory: `
<ul>
  <li>The bus on which Parks was arrested is now in the Henry Ford Museum in Michigan.[3]</li>
  <li>In 2021 a court in Alabama cleared Claudette Colvin's record.[1]</li>
</ul>`,
  questions: [
    "Why did the boycott need so many people to take part to work?",
    "Why did the first demands not ask for an end to segregation?",
    "Why was Claudette Colvin's case not used to start the boycott?",
    "Which mattered more in the end: the boycott or the court case?"
  ],
  similar: [{ id: "bristolbus" }, { id: "greensboro1960" }, { id: "selma" }, { id: "freedomride" }],
  more: [["online", "Wikipedia: Montgomery bus boycott", "https://en.wikipedia.org/wiki/Montgomery_bus_boycott"]]
},
/* ------------------------------------------------------------------ GREENSBORO */
{
  id: "greensboro1960",
  title: "The Greensboro Sit-ins",
  place: "Woolworth's, South Elm Street, Greensboro, North Carolina, United States",
  date: "1 February – 25 July 1960",
  year: 1960, lat: 36.0726, lon: -79.7910, theme: "civil",
  teaser: "Four students sat down at a whites-only lunch counter and asked for coffee. They were refused, and stayed until closing. Within days hundreds had joined them, and within weeks sit-ins had spread across the South.",
  hero: "gbFour",
  background: `
<p>In 1960 shops in the American South happily took Black customers' money at most counters but refused to serve them food at the lunch counter. Sit-ins against this had happened before, in cities such as Baltimore, Wichita and Oklahoma City, but they had drawn little national attention.[1]</p>
<ul>
  <li><strong>The four:</strong> Joseph McNeil, Franklin McCain, Ezell Blair Jr. and David Richmond were first-year students at North Carolina A&amp;T, a Black college. They talked in their dorm rooms about how to act against segregation.[1]</li>
  <li><strong>The spark:</strong> over Christmas 1959 McNeil was refused service at the Greyhound bus station. The four decided to sit at the Woolworth's counter and stay until they were served.[1]</li>
</ul>`,
  people: [
    { n: "Joseph McNeil, Franklin McCain, Ezell Blair Jr. and David Richmond", r: "The 'Greensboro Four', students at North Carolina A&T." },
    { n: "Clarence Harris", r: "The Woolworth's store manager, who did not call the police." },
    { n: "Geneva Tisdale", r: "A Black Woolworth's employee, one of the first four people served at the counter." }
  ],
  happened: `
<p>On 1 February 1960 the four bought toothpaste and other items, then sat at the lunch counter and asked for coffee. They were refused, but stayed until the store closed.[1]</p>
<ul>
  <li><strong>Growing:</strong> the next day more than twenty students came, bringing their schoolwork. By 4 February more than 300 people took part, including students from Bennett College, a Black women's college, and three white women students.[1]</li>
  <li><strong>Opposition:</strong> white customers heckled them, and Ku Klux Klan members came to the store. Woolworth's head office said it would follow local custom.[1]</li>
  <li><strong>Boycott:</strong> students boycotted stores with segregated counters. Sales fell by a third.[1]</li>
  <li><strong>Spreading:</strong> sit-ins spread to other Southern cities, then to libraries, pools, parks and beaches. In Nashville, students trained in non-violence won desegregation of downtown lunch counters in May 1960.[1]</li>
</ul>`,
  voices: [
    { q: "…our money is not acceptable because of the color of our skins.", who: "Student Executive Committee for Justice, letter to the president of Woolworth's", when: "February 1960", src: ["Wikipedia, 'Greensboro sit-ins'", "https://en.wikipedia.org/wiki/Greensboro_sit-ins"] }
  ],
  gallery: ["gbCounter"],
  sources: [
    ["Wikipedia, 'Greensboro sit-ins', on the four students, the protests day by day and the outcome.", "https://en.wikipedia.org/wiki/Greensboro_sit-ins"],
    ["Wikipedia, 'Student Nonviolent Coordinating Committee', on the organisation formed by sit-in students in 1960.", "https://en.wikipedia.org/wiki/Student_Nonviolent_Coordinating_Committee"]
  ],
  next: `
<ul>
  <li><strong>Served:</strong> on 25 July 1960, after heavy losses, the manager quietly had four Black employees — Geneva Tisdale, Susie Morrison, Anetha Jones and Charles Bess — order a meal at the counter. They were the first Black people served there.[1]</li>
  <li><strong>A new organisation:</strong> sit-in students founded the Student Nonviolent Coordinating Committee (SNCC) in April 1960, which became one of the most important groups in the movement.[2]</li>
  <li><strong>The law:</strong> the Civil Rights Act of 1964 banned segregation in places like lunch counters across the country.[1]</li>
</ul>`,
  why: `
<p>Greensboro showed that young people did not have to wait for leaders or courts. A simple action, repeated every day, could be copied anywhere — and the sit-in movement that followed drew some 70,000 people.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>The first?</strong> Greensboro was not the first sit-in. Why it caught fire when earlier ones did not — timing, television, the students' persistence — is still discussed.[1]</li>
  <li><strong>Divided reactions:</strong> not all Black people supported the four at first. One told them they were "hurting race relations".[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Newspaper photographs from the first days survive, and the students' letter to Woolworth's president was published.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The Woolworth's building is now the International Civil Rights Center and Museum. Part of the counter is in the Smithsonian in Washington.[1]</li>
  <li>A statue of the Greensboro Four stands on the campus of North Carolina A&amp;T.[1]</li>
</ul>`,
  questions: [
    "Why did the four buy things before sitting at the counter?",
    "Why did bringing schoolwork matter?",
    "Why did the sit-ins spread so quickly?",
    "Was the first meal at the counter a victory, or a way of avoiding one?"
  ],
  similar: [{ id: "deweys1965" }, { id: "montgomery1955" }, { id: "sec504" }, { id: "bristolbus" }],
  more: [["online", "Wikipedia: Greensboro sit-ins", "https://en.wikipedia.org/wiki/Greensboro_sit-ins"]]
},
/* ------------------------------------------------------------------ MARCH ON WASHINGTON */
{
  id: "mow1963",
  title: "The March on Washington for Jobs and Freedom",
  place: "Lincoln Memorial, Washington, D.C., United States",
  date: "28 August 1963",
  year: 1963, lat: 38.8893, lon: -77.0502, theme: "civil",
  teaser: "About 250,000 people marched for 'jobs and freedom' and heard Martin Luther King Jr. describe his dream. Behind the scenes, the organisers argued over whether to censor a speech, and not one woman was among the main speakers.",
  hero: "mowLeaders",
  background: `
<p>By 1963 segregation and the denial of the vote still held across the South, and civil rights protesters were being attacked in many towns. President Kennedy had sent a civil rights bill to Congress, but many activists thought it too weak.[1]</p>
<ul>
  <li><strong>An old idea:</strong> in 1941 A. Philip Randolph, leader of the railway porters' union, had threatened a mass march on Washington. Roosevelt banned racial discrimination in the defence industry, and the march was called off.[1]</li>
  <li><strong>The organiser:</strong> Bayard Rustin, Randolph's deputy, planned the 1963 march. Some leaders objected to him because he was gay, a former Communist and had refused military service.[1]</li>
</ul>`,
  people: [
    { n: "A. Philip Randolph", r: "Trade union leader and head of the march." },
    { n: "Bayard Rustin", r: "Chief organiser of the march." },
    { n: "Martin Luther King Jr.", r: "Gave the final speech, 'I Have a Dream'." },
    { n: "John Lewis", r: "The 23-year-old chairman of SNCC, whose speech was toned down." }
  ],
  happened: `
<p>On 28 August 1963 about 250,000 people marched from the Washington Monument to the Lincoln Memorial. Observers estimated that three-quarters or more were Black. Unions, churches and civil rights groups had organised buses and trains from across the country.[1]</p>
<ul>
  <li><strong>The speech:</strong> the last speaker, Martin Luther King Jr., called for an end to racism and segregation in the speech now known as "I Have a Dream".[1]</li>
  <li><strong>Censorship:</strong> John Lewis's draft called the President's bill "too little and too late". Under pressure from other leaders, he cut those passages minutes before speaking. Many young activists were angry.[1]</li>
  <li><strong>Women:</strong> none of the official speeches was by a woman. Women were given a short "tribute", at which Daisy Bates spoke briefly.[1]</li>
  <li><strong>Smears:</strong> the FBI warned celebrities that the march had Communist links, and Senator Strom Thurmond attacked Rustin as a Communist and a gay man.[1]</li>
</ul>`,
  voices: [
    { q: "Mr. Kennedy is trying to take the revolution out of the streets…", who: "John Lewis, a passage cut from his speech", when: "August 1963", src: ["Wikipedia, 'March on Washington for Jobs and Freedom'", "https://en.wikipedia.org/wiki/March_on_Washington_for_Jobs_and_Freedom"] }
  ],
  gallery: ["mowCrowd"],
  sources: [
    ["Wikipedia, 'March on Washington for Jobs and Freedom', on its organisation, speakers and disputes.", "https://en.wikipedia.org/wiki/March_on_Washington_for_Jobs_and_Freedom"],
    ["Wikipedia, 'Bayard Rustin', on the march's chief organiser.", "https://en.wikipedia.org/wiki/Bayard_Rustin"],
    ["Wikipedia, '16th Street Baptist Church bombing'.", "https://en.wikipedia.org/wiki/16th_Street_Baptist_Church_bombing"]
  ],
  next: `
<ul>
  <li><strong>Violence:</strong> eighteen days later a bomb at the 16th Street Baptist Church in Birmingham, Alabama, killed four Black girls.[3]</li>
  <li><strong>The law:</strong> the march is credited with helping to pass the Civil Rights Act of 1964. The Voting Rights Act followed in 1965, after Selma.[1]</li>
</ul>`,
  why: `
<p>The march was one of the largest rallies for human rights in American history, and it put the demand for equal rights — and for jobs — at the centre of national politics.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Jobs and freedom:</strong> the march demanded jobs and a higher minimum wage as well as civil rights. That half of its message is often forgotten.[1]</li>
  <li><strong>Protest or show?</strong> Malcolm X called it the "farce on Washington", arguing it had been tamed to suit the government. Others saw its discipline as its strength.[1]</li>
  <li><strong>Who speaks?</strong> The exclusion of women speakers, and the treatment of Rustin, show the limits of who the movement put in front.[1][2]</li>
</ul>`,
  evidence: `
<ul>
  <li>The march was filmed and broadcast live. Government photographers recorded it, and their photographs are now in the US National Archives.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>An inscription on the steps of the Lincoln Memorial marks the spot where King stood.[1]</li>
  <li>Large anniversary marches were held in 1983, 2013 and 2023.[1]</li>
</ul>`,
  questions: [
    "Why did the organisers ask for jobs as well as freedom?",
    "Why was John Lewis's speech changed, and was that right?",
    "Why might the organisers have kept women off the list of speakers?",
    "Was Malcolm X right to call it a 'farce'?"
  ],
  similar: [{ id: "montgomery1955" }, { id: "selma" }, { id: "saltmarch" }, { id: "capitolcrawl" }],
  more: [["online", "Wikipedia: March on Washington for Jobs and Freedom", "https://en.wikipedia.org/wiki/March_on_Washington_for_Jobs_and_Freedom"]]
},
/* ------------------------------------------------------------------ DELANO */
{
  id: "delano1965",
  title: "The Delano Grape Strike",
  place: "Delano, California, United States",
  date: "8 September 1965 – 29 July 1970",
  year: 1965, lat: 35.7688, lon: -119.2471, theme: "labour",
  teaser: "Filipino grape pickers walked out first. A week later Mexican workers voted to join them, chanting 'Huelga!'. Five years and a national boycott later, the growers signed — and America's farmworkers had a union.",
  hero: "dlStrike",
  background: `
<p>Farmworkers in California were among the lowest-paid workers in the United States, with no health insurance, no pensions and no union. In Delano, growers offered the Filipino grape pickers $1.20 an hour, below the federal minimum wage and less than they had just won in the Coachella Valley.[1]</p>
<ul>
  <li><strong>The manongs:</strong> many of the Filipino workers were men over fifty who had followed the harvests for decades. Laws against marriage between races had left many of them without families.[1]</li>
  <li><strong>Two unions:</strong> the Filipinos belonged to the Agricultural Workers Organizing Committee (AWOC), led by Larry Itliong. Mexican and Mexican-American workers were organising in the National Farm Workers Association (NFWA) of Cesar Chavez and Dolores Huerta.[1]</li>
</ul>`,
  people: [
    { n: "Larry Itliong", r: "Leader of the Filipino workers, who began the strike." },
    { n: "Cesar Chavez", r: "Leader of the National Farm Workers Association." },
    { n: "Dolores Huerta", r: "Co-founder of the union, who organised the boycott in New York." },
    { n: "Philip Vera Cruz", r: "A Filipino strike leader, later a vice-president of the union." }
  ],
  happened: `
<p>On 8 September 1965 more than a thousand Filipino workers walked out of the vineyards. The growers brought in Mexican workers to break the strike.[1]</p>
<ul>
  <li><strong>Joining forces:</strong> Itliong asked Chavez for help. On 16 September, Mexican Independence Day, more than 1,200 NFWA members voted to join the strike.[1]</li>
  <li><strong>Non-violence:</strong> growers pushed and hit pickets, drove cars at them and sprayed them with chemicals. The union held to non-violence.[1]</li>
  <li><strong>The march:</strong> in March 1966 Chavez led a 300-mile march from Delano to Sacramento, the state capital.[1]</li>
  <li><strong>One union:</strong> in August 1966 the two groups merged to form what became the United Farm Workers (UFW).[1]</li>
  <li><strong>The boycott:</strong> the union asked shoppers across the country, and abroad, not to buy California grapes. In 1968 Chavez fasted for 25 days to recommit the movement to non-violence.[1]</li>
</ul>`,
  voices: [
    { q: "Huelga!", who: "The NFWA meeting at Our Lady of Guadalupe Church, voting to join the strike (Spanish for 'strike')", when: "16 September 1965", src: ["Wikipedia, 'Delano grape strike'", "https://en.wikipedia.org/wiki/Delano_grape_strike"] }
  ],
  gallery: ["dlHuelga"],
  sources: [
    ["Wikipedia, 'Delano grape strike', on the strike, the boycott and the contracts of 1970.", "https://en.wikipedia.org/wiki/Delano_grape_strike"],
    ["Wikipedia, 'Larry Itliong', on the Filipino leader who began the strike.", "https://en.wikipedia.org/wiki/Larry_Itliong"],
    ["Wikipedia, 'United Farm Workers'.", "https://en.wikipedia.org/wiki/United_Farm_Workers"]
  ],
  next: `
<ul>
  <li><strong>Victory:</strong> on 29 July 1970 the table grape growers signed contracts with the union, with pay rises and health benefits, covering more than 10,000 workers.[1]</li>
  <li><strong>Divisions:</strong> Itliong left the union in 1971. He felt that Filipino members were being pushed aside.[2]</li>
  <li><strong>Rivals:</strong> in the 1970s the union fought the Teamsters union for the right to represent farmworkers.[3]</li>
</ul>`,
  why: `
<p>The strike created the first lasting union of farmworkers in the United States, and showed how a consumer boycott could reach growers that a strike alone could not. It also joined Filipino and Mexican workers whom the growers had played against each other.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Whose strike?</strong> The strike is often remembered as Chavez's, but it was started by Filipino workers. Itliong and the manongs have only recently been given their place.[1][2]</li>
  <li><strong>Strike or boycott?</strong> The growers could replace strikers. What won in the end was the boycott, which depended on support from far beyond the fields.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>The union's own newspaper, <em>El Malcriado</em>, reported the strike from the workers' side, and much of it survives.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>In California, 31 March is Cesar Chavez Day, and 25 October is Larry Itliong Day.[2][3]</li>
  <li>The Filipino Community Hall in Delano, where the strike vote was taken, still stands.[1]</li>
</ul>`,
  questions: [
    "Why did the growers bring in Mexican workers against the Filipinos?",
    "Why was it important that the vote to join was held on Mexican Independence Day?",
    "Why did the boycott work when the strike alone could not?",
    "Why has Itliong's part been less well remembered than Chavez's?"
  ],
  similar: [{ id: "lowell1836" }, { id: "honduras1954" }, { id: "costarica1934" }, { id: "lawrence" }],
  more: [["online", "Wikipedia: Delano grape strike", "https://en.wikipedia.org/wiki/Delano_grape_strike"]]
},
/* ------------------------------------------------------------------ SHARPEVILLE */
{
  id: "sharpeville1960",
  title: "The Sharpeville Massacre",
  place: "Sharpeville police station, Vereeniging, South Africa",
  date: "21 March 1960",
  year: 1960, lat: -26.6886, lon: 27.8724, theme: "civil",
  teaser: "Thousands came to the police station without their passbooks and asked to be arrested. The police opened fire without warning. Most of the dead were shot in the back — and South Africa's resistance turned to armed struggle.",
  hero: "spPainting",
  background: `
<p>Under apartheid, Black South Africans over sixteen had to carry a passbook, showing where they were allowed to live and work. Police could demand it at any time. In 1959–60 the government extended the pass laws to women.[1]</p>
<ul>
  <li><strong>The plan:</strong> the Pan Africanist Congress (PAC), led by Robert Sobukwe, called on people to leave their passbooks at home and present themselves at police stations to be arrested.[1]</li>
  <li><strong>Sharpeville:</strong> a township of about 10,000 people forcibly moved there in the late 1950s, with high unemployment.[1]</li>
</ul>`,
  people: [
    { n: "Robert Sobukwe", r: "Leader of the Pan Africanist Congress, arrested the same day." },
    { n: "Ian Berry", r: "A photographer who recorded the shooting." },
    { n: "Lieutenant Colonel Pienaar", r: "Commanding officer of the police reinforcements." }
  ],
  happened: `
<p>On 21 March 1960 several thousand people gathered at the Sharpeville police station. The mood at first was peaceful. The PAC had urged people to come; there is also evidence that some were pressured, for example by stopping buses from running.[1]</p>
<ul>
  <li><strong>Pressure:</strong> during the day the crowd grew, and police reinforcements arrived with armoured cars. Military jets flew low over the crowd to scare it.[1]</li>
  <li><strong>The shooting:</strong> at about 1.30 pm, without a warning, police fired 1,344 rounds into the crowd. Many were shot in the back as they ran.[1]</li>
  <li><strong>The dead:</strong> the police record listed 69 killed and 180 injured. Later research found at least 91 dead and 238 wounded.[1]</li>
  <li><strong>The same day:</strong> at Langa, near Cape Town, the student Philip Kgosana led a similar PAC march.[1]</li>
</ul>`,
  voices: [
    { q: "For them to gather means violence.", who: "Lieutenant Colonel Pienaar, police commander at Sharpeville, in his statement", when: "1960", src: ["Wikipedia, 'Sharpeville massacre'", "https://en.wikipedia.org/wiki/Sharpeville_massacre"] }
  ],
  gallery: ["spGraves"],
  sources: [
    ["Wikipedia, 'Sharpeville massacre', on the pass laws, the shooting, the response and the commemoration.", "https://en.wikipedia.org/wiki/Sharpeville_massacre"],
    ["Wikipedia, 'Robert Sobukwe', on the PAC leader and his imprisonment.", "https://en.wikipedia.org/wiki/Robert_Sobukwe"],
    ["Wikipedia, 'International Day for the Elimination of Racial Discrimination'.", "https://en.wikipedia.org/wiki/International_Day_for_the_Elimination_of_Racial_Discrimination"]
  ],
  next: `
<ul>
  <li><strong>Emergency:</strong> protests and strikes followed across the country. On 30 March the government declared a state of emergency and detained more than 18,000 people. The PAC and the African National Congress (ANC) were banned.[1][2]</li>
  <li><strong>The world:</strong> on 1 April the UN Security Council condemned the killings, and South Africa grew more isolated. It left the Commonwealth the next year.[1]</li>
  <li><strong>Armed struggle:</strong> the massacre helped turn both movements from non-violence to armed struggle. The ANC formed Umkhonto we Sizwe, and the PAC formed Poqo.[1]</li>
  <li><strong>Prison:</strong> Sobukwe was jailed, and a special law kept him on Robben Island after his sentence ended.[2]</li>
</ul>`,
  why: `
<p>Sharpeville was a turning point. It showed the world what apartheid meant, ended a decade of mainly non-violent resistance, and began thirty years of deeper repression and resistance.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Panic or decision?</strong> The police said nervous officers had fired without orders. In 1998 the Truth and Reconciliation Commission found a degree of deliberation in the decision to open fire.[1]</li>
  <li><strong>Was the crowd a threat?</strong> Some stones were thrown and some news reports called the mood "ugly". Witnesses, including the photographer Ian Berry, disputed that.[1]</li>
  <li><strong>Violence:</strong> was the turn to armed struggle a necessary response, or a step that cost many lives? South Africans still disagree.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Ian Berry's photographs, taken during the shooting, were published around the world and made it impossible to deny what had happened.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>Since 1994, 21 March has been Human Rights Day in South Africa. The UN marks it as the International Day for the Elimination of Racial Discrimination.[1][3]</li>
  <li>Nelson Mandela signed South Africa's new constitution into law at Sharpeville in 1996. In 2024 the site became part of a World Heritage Site.[1]</li>
</ul>`,
  questions: [
    "Why did the PAC ask people to hand themselves in to the police?",
    "Why were so many people shot in the back?",
    "Why did the massacre lead the ANC and PAC to take up arms?",
    "Why might Sharpeville have been chosen for signing the new constitution?"
  ],
  similar: [{ id: "pretoria1956" }, { id: "soweto" }, { id: "amritsar1919" }, { id: "durban1973" }],
  more: [["online", "Wikipedia: Sharpeville massacre", "https://en.wikipedia.org/wiki/Sharpeville_massacre"]]
},
/* ------------------------------------------------------------------ AMRITSAR */
{
  id: "amritsar1919",
  title: "The Amritsar Massacre at Jallianwala Bagh",
  place: "Jallianwala Bagh, Amritsar, Punjab, India",
  date: "13 April 1919",
  year: 1919, lat: 31.6207, lon: 74.8806, theme: "freedom",
  teaser: "A crowd gathered in a walled garden on a festival day. A British general blocked the exit and ordered his troops to fire until their ammunition ran low. Hundreds died — and millions of Indians lost faith in British rule.",
  hero: "amWall",
  background: `
<p>India had sent over a million soldiers and great wealth to help Britain win the First World War. Instead of the reforms many expected, in 1919 the government passed the Rowlatt Act, which allowed people to be jailed without trial.[1]</p>
<ul>
  <li><strong>Protest:</strong> Gandhi called for strikes against the act. In Amritsar two local leaders, Saifuddin Kitchlew and Satyapal, were arrested and sent away.[1]</li>
  <li><strong>Riots:</strong> on 10 April crowds protesting the arrests were fired on. Rioters then killed several Europeans and attacked a British missionary, Marcella Sherwood. The city was handed to the army under Brigadier-General Reginald Dyer.[1]</li>
</ul>`,
  people: [
    { n: "Reginald Dyer", r: "The British general who ordered the shooting." },
    { n: "Michael O'Dwyer", r: "Lieutenant Governor of the Punjab, who approved Dyer's actions." },
    { n: "Rabindranath Tagore", r: "The poet, who gave up his British knighthood in protest." },
    { n: "Udham Singh", r: "A survivor who shot O'Dwyer in London in 1940." }
  ],
  happened: `
<p>On 13 April 1919, the day of the Baisakhi festival, a large crowd gathered in the Jallianwala Bagh, a walled garden. Some had come to protest; many were visitors to the festival who may not have known that meetings had been banned.[1]</p>
<ul>
  <li><strong>The trap:</strong> the Bagh was enclosed by buildings on three sides, with narrow exits. Dyer arrived with soldiers of the British Indian Army and blocked the main exit.[1]</li>
  <li><strong>The firing:</strong> without warning, he ordered the troops to fire into the crowd. They kept firing as people tried to escape, until their ammunition was running low.[1]</li>
  <li><strong>The dead:</strong> the official figure was 379 killed. Other estimates go as high as 1,500 or more, with over 1,200 wounded. Some people jumped into a well to escape.[1]</li>
  <li><strong>After:</strong> under martial law, Indians were flogged in public, and Dyer forced Indians to crawl on their stomachs along the street where Sherwood had been attacked.[1]</li>
</ul>`,
  voices: [
    { q: "…unutterably monstrous…", who: "Winston Churchill, Secretary of State for War, in the House of Commons", when: "8 July 1920", src: ["Wikipedia, 'Jallianwala Bagh massacre'", "https://en.wikipedia.org/wiki/Jallianwala_Bagh_massacre"] }
  ],
  gallery: ["amWell"],
  sources: [
    ["Wikipedia, 'Jallianwala Bagh massacre', on the background, the shooting, the inquiry and the memory of the massacre.", "https://en.wikipedia.org/wiki/Jallianwala_Bagh_massacre"],
    ["Wikipedia, 'Udham Singh', on the survivor who killed Michael O'Dwyer.", "https://en.wikipedia.org/wiki/Udham_Singh"],
    ["Wikipedia, 'Non-cooperation movement'.", "https://en.wikipedia.org/wiki/Non-cooperation_movement"]
  ],
  next: `
<ul>
  <li><strong>Inquiry:</strong> the Hunter Commission criticised Dyer, and he was removed from his command. He was never prosecuted, and many in Britain treated him as a hero.[1]</li>
  <li><strong>Debate:</strong> in July 1920 the House of Commons voted 247 to 37 against Dyer.[1]</li>
  <li><strong>Non-cooperation:</strong> anger at the massacre fed Gandhi's non-cooperation movement of 1920–22, the first nationwide campaign against British rule.[1][3]</li>
  <li><strong>Revenge:</strong> in 1940 Udham Singh shot Michael O'Dwyer dead in London. He was hanged.[2]</li>
</ul>`,
  why: `
<p>Amritsar destroyed the belief of many Indians that British rule could be reformed from within. Moderates became nationalists, and the demand grew from reform to full independence.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>How many died?</strong> The British count of 379 has always been disputed. The true number may never be known.[1]</li>
  <li><strong>Apology:</strong> Britain has expressed "regret", most recently in 2019, but has never formally apologised.[1]</li>
  <li><strong>Who fired?</strong> The soldiers were Gurkha and Sikh troops of the British Indian Army, under British command. The order was Dyer's.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>The Hunter Commission's report, with Dyer's own evidence, was published in 1920.[1]</li>
  <li>Bullet marks can still be seen in the walls of the Bagh.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The Jallianwala Bagh is now a national memorial. The well into which people jumped is preserved.[1]</li>
  <li>In 2013 David Cameron became the first serving British prime minister to visit the site.[1]</li>
</ul>`,
  questions: [
    "Why did so many people come to the Bagh that day?",
    "Why did the layout of the garden make the shooting so deadly?",
    "Why did many British people treat Dyer as a hero?",
    "Does it matter whether Britain formally apologises?"
  ],
  similar: [{ id: "sharpeville1960" }, { id: "peterloo" }, { id: "saltmarch" }, { id: "quitindia1942" }],
  more: [["online", "Wikipedia: Jallianwala Bagh massacre", "https://en.wikipedia.org/wiki/Jallianwala_Bagh_massacre"]]
}
);
