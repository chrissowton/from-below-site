/* New stories, 7 December 2026 (batch 24): three Berlin stories for the Radical Cities section — the Spartacist
   uprising (1919), the Rosenstrasse protest (1943) and the East Berlin uprising (1953). Written from the cited sources. */
window.EVENTS.push(
/* ------------------------------------------------------------------ SPARTACISTS */
{
  id: "spartacist1919",
  title: "The Spartacist Uprising",
  place: "The newspaper district, Berlin, Germany",
  date: "5 – 15 January 1919",
  year: 1919, lat: 52.5050, lon: 13.3960, theme: "freedom",
  teaser: "Two months after the Kaiser fell, Berlin's revolutionaries rose against the new Social Democratic government and seized the newspaper offices. The government sent in the Freikorps. The rising was crushed, and Rosa Luxemburg and Karl Liebknecht were murdered.",
  hero: "spWorkers",
  background: `
<p>In November 1918 the German Empire collapsed in revolution. A provisional government led by Friedrich Ebert of the Social Democrats (SPD) took power and called elections for a national assembly.[1]</p>
<ul>
  <li><strong>A divided left:</strong> the SPD wanted a parliamentary democracy. Radicals in the Independent Social Democrats, the Revolutionary Stewards of the factories and the new Communist Party (KPD), founded by Rosa Luxemburg and Karl Liebknecht on 1 January 1919, wanted power to stay with the workers' councils.[1]</li>
  <li><strong>A secret deal:</strong> in November Ebert had agreed with the army command that it would support the government, and he would act against left-wing risings.[1]</li>
  <li><strong>The spark:</strong> on 4 January the government sacked Berlin's left-wing police chief, Emil Eichhorn.[1]</li>
</ul>`,
  people: [
    { n: "Rosa Luxemburg", r: "Revolutionary socialist and co-founder of the KPD." },
    { n: "Karl Liebknecht", r: "Co-founder of the KPD, who had voted against war credits in 1914." },
    { n: "Friedrich Ebert", r: "Social Democrat leader of the provisional government." },
    { n: "Gustav Noske", r: "Social Democrat put in command of the troops in Berlin." }
  ],
  happened: `
<p>On 5 January 1919 a huge crowd demonstrated against Eichhorn's dismissal. Armed groups occupied the offices of the SPD newspaper <em>Vorwärts</em> and other publishers in the newspaper district.[1]</p>
<ul>
  <li><strong>A revolutionary committee:</strong> leaders of the Revolutionary Stewards, the Independents and the KPD declared the government deposed — though some, Luxemburg among them, thought the rising premature.[1]</li>
  <li><strong>The Freikorps:</strong> Ebert gave Noske command of the troops. Noske called in the Freikorps, volunteer units of former soldiers, many of them violently anti-socialist.[1]</li>
  <li><strong>Crushed:</strong> from 11 January troops stormed the occupied buildings with artillery and machine guns. Some of those who surrendered at the <em>Vorwärts</em> building were shot. A Prussian inquiry later counted 156 dead.[1]</li>
  <li><strong>Murder:</strong> on 15 January Luxemburg and Liebknecht were arrested, taken to the Eden Hotel and murdered by Freikorps officers. Luxemburg's body was thrown into the Landwehr Canal and found months later.[1]</li>
</ul>`,
  voices: [
    { q: "Order prevails in Berlin! You foolish lackeys!", who: "Rosa Luxemburg, in her last article", when: "14 January 1919", src: ["Wikipedia, 'Rosa Luxemburg'", "https://en.wikipedia.org/wiki/Rosa_Luxemburg"] }
  ],
  gallery: ["spGate"],
  sources: [
    ["Wikipedia, 'Spartacist uprising', on the causes, the fighting and the murders of Luxemburg and Liebknecht.", "https://en.wikipedia.org/wiki/Spartacist_uprising"],
    ["Wikipedia, 'Rosa Luxemburg'.", "https://en.wikipedia.org/wiki/Rosa_Luxemburg"],
    ["Wikipedia, 'German revolution of 1918–1919'.", "https://en.wikipedia.org/wiki/German_revolution_of_1918%E2%80%931919"]
  ],
  next: `
<ul>
  <li><strong>The election:</strong> the national assembly was elected on 19 January as planned, and wrote the Weimar constitution.[1]</li>
  <li><strong>Impunity:</strong> the officers who killed Luxemburg and Liebknecht were tried by a military court and got light sentences or none.[2]</li>
  <li><strong>A lasting split:</strong> the bloodshed left Social Democrats and Communists bitter enemies for the rest of the Weimar Republic, even as the Nazis rose.[1]</li>
</ul>`,
  why: `
<p>The Spartacist uprising decided that Germany's revolution would end in a parliamentary republic, not a council republic. The way it was crushed — by a Social Democratic government using right-wing paramilitaries — shaped German politics for decades.[1][3]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>A misleading name:</strong> some historians argue the Spartacists neither planned nor led the rising; it was driven by the Revolutionary Stewards and the crowds.[1]</li>
  <li><strong>Saving democracy?</strong> Defenders of Ebert and Noske say they protected the elections from a minority trying to seize power. Critics say they unleashed the Freikorps, who later fought for the far right. Noske himself wrote that someone had to be "the bloodhound".[1]</li>
  <li><strong>Who ordered the murders?</strong> The government almost certainly gave at least tacit approval; how far up the responsibility went is still argued over.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Photographs of armed workers and of soldiers in the occupied buildings survive, along with Luxemburg's last articles in the KPD paper <em>Die Rote Fahne</em>.[1][2]</li>
</ul>`,
  memory: `
<ul>
  <li>Every January thousands march in Berlin to the graves of Luxemburg and Liebknecht in Friedrichsfelde. Memorials mark the places on the Landwehr Canal where their bodies were thrown.[2]</li>
</ul>`,
  questions: [
    "Why did the left split after the Kaiser fell?",
    "Why did a Social Democratic government use right-wing troops against workers?",
    "Was the rising doomed from the start?",
    "Why does the name 'Spartacist uprising' mislead?"
  ],
  similar: [{ id: "kiel1918" }, { id: "commune" }, { id: "berlin1848" }, { id: "makhno" }],
  more: [["online", "Wikipedia: Spartacist uprising", "https://en.wikipedia.org/wiki/Spartacist_uprising"]]
},
/* ------------------------------------------------------------------ ROSENSTRASSE */
{
  id: "rosenstrasse1943",
  title: "The Women of Rosenstrasse",
  place: "Rosenstrasse, Berlin-Mitte, Germany",
  date: "27 February – March 1943",
  year: 1943, lat: 52.5222, lon: 13.4026, theme: "civil",
  teaser: "When the Gestapo rounded up Berlin's last Jews, about 1,800 Jewish men married to non-Jewish women were held in a building on Rosenstrasse. Their wives gathered outside, day after day, and would not go home. The men were released.",
  hero: "rsBlock",
  background: `
<p>By early 1943 most of Germany's Jews had been deported to their deaths. Those still in Berlin were mostly forced labourers in armaments factories, or Jews married to non-Jews, whom the regime had hesitated to deport for fear of upsetting their German relatives.[1]</p>
<ul>
  <li><strong>Mixed marriages:</strong> the Nuremberg Laws of 1935 banned new marriages between Jews and non-Jews, but did not dissolve existing ones. Non-Jewish spouses faced heavy pressure to divorce; many refused.[1]</li>
  <li><strong>The Factory Action:</strong> after the German defeat at Stalingrad, Goebbels wanted Berlin "free of Jews". On 27 February 1943 the Gestapo seized the remaining Jews at their workplaces and homes.[1]</li>
</ul>`,
  people: [
    { n: "The women of Rosenstrasse", r: "Non-Jewish wives and relatives of the men held there." },
    { n: "Joseph Goebbels", r: "Nazi propaganda minister and party leader in Berlin." }
  ],
  happened: `
<p>Around 1,800 of those arrested — almost all Jewish men married to non-Jewish women — were separated from the other 10,000 and held in a Jewish community building on Rosenstrasse.[1]</p>
<ul>
  <li><strong>The vigil:</strong> their wives and relatives came to the building to find them, and stayed. Over a week, hundreds of women stood in the street, in the cold, calling for their husbands.[1]</li>
  <li><strong>Defiance:</strong> armed guards threatened them, but the crowd kept coming back.[1]</li>
  <li><strong>Release:</strong> Goebbels decided that the risk of an open protest in the capital was too great. The men were released. Some who had already been sent to Auschwitz were brought back.[1]</li>
</ul>`,
  voices: [],
  gallery: ["rsStreet"],
  sources: [
    ["Wikipedia, 'Rosenstrasse protest', on the background, the protest, the release and the debate among historians.", "https://en.wikipedia.org/wiki/Rosenstrasse_protest"],
    ["Wikipedia, 'Fabrikaktion', on the round-up of Berlin's last Jews in February 1943.", "https://en.wikipedia.org/wiki/Fabrikaktion"],
    ["Wikipedia, 'Nuremberg Laws'.", "https://en.wikipedia.org/wiki/Nuremberg_Laws"]
  ],
  next: `
<ul>
  <li><strong>Survival:</strong> most of the men released survived the war in Berlin.[1]</li>
  <li><strong>The only one:</strong> it was the only mass public protest by Germans in the Third Reich against the deportation of Jews.[1]</li>
</ul>`,
  why: `
<p>Rosenstrasse shows that even in a dictatorship, ordinary people acting together and openly could make the regime back down — and raises the painful question of what more protest might have achieved.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Did the protest save them?</strong> The historian Nathan Stoltzfus argues that the women's protest forced the regime to release the men. Others, such as Wolf Gruner, argue that the Gestapo never meant to deport them at that point, and that they were being sorted, not sent east.[1]</li>
  <li><strong>What it tells us:</strong> if open protest worked here, why was there so little of it? The answer says much about fear, conformity and indifference in Nazi Germany.[1]</li>
</ul>`,
  evidence: `
<ul>
  <li>Much of what we know comes from the memories of survivors and the women, gathered decades later, and from Goebbels's diaries. The Gestapo's own records of the action were largely destroyed.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The sculpture "Block der Frauen" (Block of Women) by Ingeborg Hunzinger, put up in 1995 near the site, shows the protesting women. A pink advertising column on Rosenstrasse tells the story.[1]</li>
  <li>The film <em>Rosenstrasse</em> (2003) by Margarethe von Trotta dramatised the protest.[1]</li>
</ul>`,
  questions: [
    "Why had the regime hesitated to deport Jews married to non-Jews?",
    "Why might Goebbels have feared a protest in the middle of Berlin?",
    "Did the women's protest save their husbands? How could we find out?",
    "What does Rosenstrasse suggest about the power of ordinary people in a dictatorship?"
  ],
  similar: [{ id: "plazademayo" }, { id: "warsawghetto1943" }, { id: "whiterose1942" }, { id: "febstrike" }],
  more: [["online", "Wikipedia: Rosenstrasse protest", "https://en.wikipedia.org/wiki/Rosenstrasse_protest"]]
},
/* ------------------------------------------------------------------ 17 JUNE 1953 */
{
  id: "berlin1953",
  title: "The East Berlin Uprising of 17 June 1953",
  place: "Stalinallee and the House of Ministries, East Berlin, and across East Germany",
  date: "16 – 17 June 1953",
  year: 1953, lat: 52.5180, lon: 13.4290, theme: "labour",
  teaser: "Building workers on East Berlin's showpiece avenue downed tools against an order to work harder for the same pay. Within a day a million people across East Germany were on strike or in the streets, demanding free elections. Soviet tanks crushed them.",
  hero: "e53Stamp",
  background: `
<p>In 1952 East Germany's ruling party, the SED, led by Walter Ulbricht, announced the "accelerated construction of socialism": more heavy industry, forced collectivisation of farms, and pressure on churches and private business. Living standards fell, and hundreds of thousands fled to the West.[1]</p>
<ul>
  <li><strong>The norms:</strong> in May 1953 the government ordered workers to produce 10% more for the same pay, while prices for food, health care and transport rose.[1]</li>
  <li><strong>A half-retreat:</strong> after Stalin's death, the Soviet leadership told the SED to soften its course. On 9 June the party admitted mistakes — but did not withdraw the higher work norms.[1]</li>
</ul>`,
  people: [
    { n: "The building workers of Stalinallee", r: "Construction workers on East Berlin's flagship boulevard, who began the strike." },
    { n: "Walter Ulbricht", r: "Leader of the ruling SED." },
    { n: "Bertolt Brecht", r: "The playwright, who wrote a famous poem about the uprising, published years later." }
  ],
  happened: `
<p>On 16 June 1953 building workers on the Stalinallee laid down their tools and marched to the House of Ministries, the government headquarters. They called for a general strike for the next day.[1]</p>
<ul>
  <li><strong>Western radio:</strong> news spread across East Germany overnight by word of mouth and through RIAS, the American-run radio station in West Berlin.[1]</li>
  <li><strong>17 June:</strong> more than a million people in about 700 towns went on strike or demonstrated. Demands grew from lower norms to the government's resignation and free elections. In some towns crowds stormed prisons and party offices.[1]</li>
  <li><strong>Tanks:</strong> that afternoon the Soviet army declared martial law in East Berlin. Tanks and troops, joined by East German police, fired on crowds.[1]</li>
  <li><strong>The dead:</strong> at least 55 deaths have been confirmed; other estimates are higher. Up to 10,000 people were detained, and at least 32 were executed, including Soviet soldiers who refused to obey orders.[1]</li>
</ul>`,
  voices: [],
  gallery: ["e53Ministries"],
  sources: [
    ["Wikipedia, 'East German uprising of 1953', on the causes, the strikes, the repression and how it is remembered.", "https://en.wikipedia.org/wiki/East_German_uprising_of_1953"],
    ["Wikipedia, 'Die Lösung', Bertolt Brecht's poem about the uprising.", "https://en.wikipedia.org/wiki/Die_L%C3%B6sung"],
    ["Wikipedia, 'Detlev-Rohwedder-Haus', the former House of Ministries.", "https://en.wikipedia.org/wiki/Detlev-Rohwedder-Haus"]
  ],
  next: `
<ul>
  <li><strong>Blame:</strong> the SED blamed "fascist provocateurs" from the West. The higher norms were quietly withdrawn.[1]</li>
  <li><strong>The Stasi grows:</strong> the regime greatly expanded its secret police to make sure it never happened again.[1]</li>
  <li><strong>The West:</strong> West Germany made 17 June a national holiday, the Day of German Unity, until reunification in 1990.[1]</li>
</ul>`,
  why: `
<p>17 June 1953 was the first mass uprising against a Soviet-backed regime in Eastern Europe, three years before Hungary. It began as a workers' strike in a state that claimed to rule in workers' names.[1]</p>`,
  debates: `
<h3>Debates</h3>
<ul>
  <li><strong>Workers' revolt or popular uprising?</strong> It began with workers and economic demands; it quickly became a demand for democracy and German unity. Historians stress different sides.[1]</li>
  <li><strong>Western hand?</strong> The GDR called it a Western plot. RIAS did spread the news, but historians agree the uprising came from inside East Germany.[1]</li>
  <li><strong>Brecht:</strong> Brecht at first sent a letter of loyalty to Ulbricht, but privately wrote a poem mocking the government for losing faith in the people. It was published only after his death.[2]</li>
</ul>`,
  evidence: `
<ul>
  <li>Photographs and film of the strikes, Western press reports, and Stasi and Soviet files opened after 1990 record the uprising.[1]</li>
</ul>`,
  memory: `
<ul>
  <li>The road west of the Brandenburg Gate is named the Straße des 17. Juni. A memorial of 2000 outside the former House of Ministries sits opposite the regime's own mural of happy workers.[1][3]</li>
</ul>`,
  questions: [
    "Why did an order to work harder cause an uprising?",
    "Why was it especially awkward for a 'workers' state' to be challenged by workers?",
    "Why did the government blame the West?",
    "How did 17 June 1953 shape what East Germany became?"
  ],
  similar: [{ id: "hungary1956" }, { id: "poznan1956" }, { id: "novocherkassk" }, { id: "leipzig1989" }],
  more: [["online", "Wikipedia: East German uprising of 1953", "https://en.wikipedia.org/wiki/East_German_uprising_of_1953"]]
}
);
