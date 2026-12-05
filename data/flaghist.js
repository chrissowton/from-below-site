/* Flags through history, for the countries that have a national story (2026-12-05).
   Each flag: f = Wikimedia Commons file, y = when, n = name, k = "state" (flown by those in power) or "below" (flown by a movement),
   t = one line on what it was, by / lic / lu = credit. Licences checked on Commons. Facts from the flags' Wikipedia articles and Commons descriptions. */
window.FLAGHIST = (function () {
  const PD = { by: "Wikimedia Commons", lic: "Public domain" };
  const SA3 = (by) => ({ by, lic: "CC BY-SA 3.0", lu: "https://creativecommons.org/licenses/by-sa/3.0/" });
  const SA4 = (by) => ({ by, lic: "CC BY-SA 4.0", lu: "https://creativecommons.org/licenses/by-sa/4.0/" });
  const F = (f, y, n, k, t, c) => Object.assign({ f, y, n, k, t }, c || PD);
  return {
    india: [
      F("Flag of the United Kingdom.svg", "1858–1947", "Union Flag", "state", "The official flag of British rule in India."),
      F("Flag of India 1906 (Calcutta Flag).svg", "1906", "The Calcutta flag", "below", "Raised in Calcutta in 1906 during the protests against the partition of Bengal, and shown at that year's Congress meeting.", SA4("Sodacan")),
      F("1921 India flag.svg", "1921", "Gandhi's spinning-wheel flag", "below", "In 1921 Gandhi called for an Indian flag with the charkha, the spinning wheel, at its centre."),
      F("1931 Flag of India.svg", "1931–1947", "The Swaraj flag", "below", "Saffron, white and green with the spinning wheel: adopted by the Congress in 1931, by then already the symbol of the independence movement."),
      F("Flag of India.svg", "1947–", "Flag of India", "state", "Adopted in July 1947: the wheel of Ashoka took the place of the spinning wheel.")
    ],
    china: [
      F("Flag of China (1889–1912).svg", "1889–1912", "The Yellow Dragon Flag", "state", "The flag of the Qing empire, overthrown in the revolution of 1911."),
      F("Flag of China (1912–1928).svg", "1912–1928", "The five-coloured flag", "state", "The early Republic's flag: five stripes for its five main peoples."),
      F("Flag of the Republic of China.svg", "1928–1949", "Flag of the Republic of China", "state", "The Nationalist government's flag on the mainland until 1949; still used in Taiwan."),
      F("Flag of the People's Republic of China.svg", "1949–", "Five-star red flag", "state", "The flag of the People's Republic, designed by Zeng Liansong.")
    ],
    russia: [
      F("Flag of the Russian Empire (black-yellow-white).svg", "1858–1896", "Black, yellow and white", "state", "The imperial colours introduced under Alexander II."),
      F("Flag of Russia.svg", "1896–1917", "White, blue and red", "state", "The empire's national flag by 1896, kept by the Provisional Government in 1917."),
      F("Flag of the Russian Soviet Federative Socialist Republic (1918–1937).svg", "1918–1937", "Soviet Russia", "state", "The red flag of Soviet Russia, bearing the republic's initials."),
      F("Flag of the Soviet Union.svg", "1922–1991", "Flag of the Soviet Union", "state", "The hammer and sickle: workers and peasants together."),
      F("Flag of Russia.svg", "1991–", "White, blue and red, again", "state", "The tricolour returned when the Soviet Union broke up.")
    ],
    uk: [
      F("Flag of Great Britain (1707–1800).svg", "1707–1800", "Union Flag of Great Britain", "state", "The crosses of St George and St Andrew, for England and Scotland."),
      F("Flag of the United Kingdom.svg", "1801–", "Union Flag", "state", "The cross of St Patrick was added when Ireland was joined to the union in 1801."),
      F("Suffragette flag (United Kingdom).svg", "1908–", "The suffragettes' colours", "below", "Purple, white and green: the colours of the Women's Social and Political Union.")
    ],
    us: [
      F("Flag of the United States (1777–1795).svg", "1777–1795", "Thirteen stars", "state", "One star and one stripe for each of the thirteen states that broke from Britain."),
      F("Flag of the UNIA.svg", "1920–", "Red, black and green", "below", "The flag of Marcus Garvey's Universal Negro Improvement Association, adopted in 1920."),
      F("Gay flag 8.svg", "1978", "The rainbow flag", "below", "Gilbert Baker's original eight-stripe rainbow flag, made for the Gay Freedom Day Parade in San Francisco in 1978."),
      F("Flag of the United States.svg", "1960–", "Fifty stars", "state", "The current flag, with a star for each of the fifty states.")
    ],
    southafrica: [
      F("Flag of the African National Congress.svg", "", "The ANC's colours", "below", "Black for the people of South Africa, green for the land and gold for its wealth."),
      F("Flag of South Africa (1928–1994).svg", "1928–1994", "The 'Oranje-blanje-blou'", "state", "The flag of the Union and then of the apartheid republic, with the Union Jack and the flags of the two Boer republics at its centre."),
      F("Flag of South Africa.svg", "1994–", "Flag of South Africa", "state", "Adopted for the first democratic elections in 1994; designed by Frederick Brownell.")
    ],
    ireland: [
      F("Green harp flag of Ireland.svg", "1640s–1798", "The green harp flag", "below", "Flown by Irish rebels from the 1640s to the United Irishmen of 1798.", SA3("Raymond1922A")),
      F("Flag of the United Kingdom.svg", "1801–1922", "Union Flag", "state", "Ireland was ruled from London as part of the United Kingdom."),
      F("Starry Plough flag (1914).svg", "1914", "The Starry Plough", "below", "The banner of James Connolly's Irish Citizen Army, flown in the 1916 Rising."),
      F("Irish Republic Flag.svg", "1916", "'Irish Republic'", "below", "Flown over the General Post Office in Dublin during the Easter Rising.", SA3("ArnoldPlaton")),
      F("Flag of Ireland.svg", "1922–", "The tricolour", "state", "First flown by the Young Irelander Thomas Francis Meagher in 1848: green and orange, with white for peace between them.")
    ],
    france: [
      F("Flag of France (1790–1794).svg", "1790–1794", "The first tricolour", "state", "The Revolution's first tricolour, with the colours the other way round."),
      F("Flag of France (1814–1830).svg", "1814–1830", "The white flag", "state", "The restored Bourbon kings brought back the plain white flag."),
      F("Vlag van de Commune van Parijs.svg", "1871", "The red flag", "below", "The Paris Commune flew the red flag over the city."),
      F("Flag of France.svg", "1830–", "The tricolour", "state", "Restored in the revolution of 1830, and the flag of every French republic since.")
    ],
    germany: [
      F("Flag of Germany (3-2 aspect ratio).svg", "1832 · 1848 · 1919–1933", "Black, red and gold", "below", "The colours of the Hambach Festival of 1832 and the revolution of 1848 — and of the Weimar Republic."),
      F("Flag of the German Empire.svg", "1871–1918", "Black, white and red", "state", "The flag of the German Empire under the Kaisers."),
      { gap: true, y: "1933–1945", n: "The Nazi flag", t: "The flag of the Nazi dictatorship is not shown." },
      F("Flag of Germany.svg", "1949–", "Black, red and gold", "state", "The colours of 1848 again, for the Federal Republic — and for all Germany since 1990."),
      F("Flag of East Germany.svg", "1959–1990", "East Germany", "state", "In 1959 the German Democratic Republic added a hammer, a pair of compasses and a ring of rye to the black, red and gold.")
    ],
    australia: [
      F("Eureka Flag.svg", "1854", "The Eureka Flag", "below", "The Southern Cross flown by gold miners at the Eureka Stockade in 1854."),
      F("Flag of Australia.svg", "1901–", "Flag of Australia", "state", "Chosen in a competition after federation; first flown in September 1901."),
      F("Australian Aboriginal Flag.svg", "1971–", "The Aboriginal flag", "below", "Designed by the Aboriginal artist Harold Thomas and first flown at a land rights rally in Adelaide in July 1971.", { by: "Harold Thomas", lic: "Copyrighted free use" })
    ],
    italy: [
      F("Flag of the Roman Republic (19th century).svg", "1849", "The Roman Republic", "below", "The flag of the short-lived republic proclaimed in Rome in 1849."),
      F("Flag of Italy (1861–1946).svg", "1861–1946", "The Kingdom of Italy", "state", "The tricolour with the arms of the House of Savoy."),
      F("Flag of Italy.svg", "1946–", "Il Tricolore", "state", "The plain tricolour of the Republic, after Italians voted to end the monarchy in 1946.")
    ],
    brazil: [
      F("Flag of Brazil (1822–1853).svg", "1822–1853", "The Empire of Brazil", "state", "The flag of the independent empire, with a star for each province."),
      F("Flag of Brazil.svg", "1889–", "'Ordem e Progresso'", "state", "Adopted days after the monarchy fell in November 1889, with the sky over Rio de Janeiro.")
    ],
    mexico: [
      F("Estandarte de Hidalgo de la Virgen de Guadalupe.jpg", "1810", "Hidalgo's banner", "below", "A banner of the Virgin of Guadalupe, carried by Miguel Hidalgo's insurgents in the rising of 1810.", SA4("Mexboxeo-bandera")),
      F("Flag of Mexico (1821-1823).svg", "1821–1823", "The First Mexican Empire", "state", "The flag of independent Mexico's first, short-lived empire."),
      F("Flag of the Second Mexican Empire.svg", "1864–1867", "The Second Mexican Empire", "state", "The flag of Maximilian, the emperor installed by the French."),
      F("Flag of Mexico.svg", "1968–", "Flag of Mexico", "state", "The eagle on a cactus, in its current version since 1968."),
      F("Ejército Zapatista de Liberación Nacional, Flag.svg", "1994–", "The Zapatistas", "below", "The flag of the Zapatista Army of National Liberation, which rose in Chiapas on 1 January 1994.")
    ],
    egypt: [
      F("Revolution flag of Egypt 1919.svg", "1919", "Crescent and cross", "below", "The flag of the 1919 revolution, showing that Muslims and Christians stood together against British rule."),
      F("Flag of Egypt (1922-1958).svg", "1922–1953", "The Kingdom of Egypt", "state", "The green flag of the monarchy."),
      F("Flag of Egypt (1952–1958).svg", "1952", "The Liberation flag", "state", "The flag associated with the Free Officers' coup of 1952."),
      F("Flag of the United Arab Republic (1958–1971), Flag of Syria (1980–2024).svg", "1958–1972", "The United Arab Republic", "state", "Two stars, for Egypt and Syria, joined from 1958 to 1961; Egypt kept the flag for another decade."),
      F("Flag of Egypt (1972–1984).svg", "1972–1984", "The hawk", "state", "The flag of the short-lived Federation of Arab Republics."),
      F("Flag of Egypt.svg", "1984–", "Flag of Egypt", "state", "The eagle of Saladin.")
    ],
    iran: [
      F("State flag of Persia (1907–1933).svg", "1907–1933", "Lion and Sun", "state", "The flag of Persia after the Constitutional Revolution."),
      F("State flag of Iran (1964–1980).svg", "1964–1980", "Lion and Sun", "state", "The flag under Mohammad Reza Shah, the last Shah."),
      F("Flag of Iran.svg", "1980–", "The Islamic Republic", "state", "The flag adopted after the revolution of 1979.")
    ],
    spain: [
      F("Flag of Spain (1785–1873, 1875–1931).svg", "1785–1931", "The royal red and gold", "state", "The monarchy's flag, apart from the brief First Republic.", SA3("HansenBCN")),
      F("Bandera de la República Española (1931-1939).svg", "1931–1939", "The Second Republic", "state", "Red, yellow and purple."),
      F("Flag of the CNT-FAI.svg", "1936", "Red and black", "below", "The colours of the anarchist CNT and FAI, carried by the militias and collectives of 1936.", { by: "CNT / Martufellon", lic: "CC0", lu: "https://creativecommons.org/publicdomain/zero/1.0/" }),
      F("Flag of Spain (1945–1977).svg", "1945–1977", "Franco's flag", "state", "The flag of the dictatorship, with the eagle of St John.", SA4("SanchoPanzaXXI")),
      F("Flag of Spain.svg", "1981–", "Flag of Spain", "state", "The flag of the democratic constitution.")
    ],
    vietnam: [
      F("Flag of North Vietnam (1945–1955).svg", "1945–1955", "The Viet Minh flag", "below", "Adopted by the Viet Minh in 1941; the flag of the Democratic Republic proclaimed in 1945."),
      F("Flag of South Vietnam.svg", "1948–1975", "South Vietnam", "state", "Yellow with three red stripes."),
      F("Flag of the National Liberation Front of South Vietnam, Flag of South Vietnam (1975–1976).svg", "1960–1976", "The National Liberation Front", "below", "The flag of the NLF — the 'Viet Cong' — which fought the southern government."),
      F("Flag of Vietnam.svg", "1976–", "Flag of Vietnam", "state", "The northern flag became the flag of the reunited country.")
    ],
    argentina: [
      F("Flag of Argentina (1818).svg", "1818", "The Sun of May", "state", "Manuel Belgrano's blue and white, with the sun added in 1818."),
      F("Flag of the Mapuches (1992).svg", "1992–", "The Wenufoye", "below", "The Mapuche flag, created in 1992 by the Council of All Lands."),
      F("Flag of Argentina.svg", "today", "Flag of Argentina", "state", "Belgrano's colours and the Sun of May.")
    ],
    nigeria: [
      F("Flag of Nigeria (1914–1952).svg", "1914–1952", "The Colony and Protectorate of Nigeria", "state", "The British ensign with the badge of the colony created in 1914.", SA4("Benchill")),
      F("Flag of Nigeria.svg", "1960–", "Green, white, green", "state", "Designed by the student Taiwo Akinkunmi, chosen from more than 3,000 entries in an open contest, and raised at midnight on 1 October 1960."),
      F("Flag of Biafra.svg", "1967–1970", "Biafra", "state", "The flag of the breakaway Republic of Biafra during the civil war.", SA3("Mysid")),
      F("Flag of the Ogoni people.svg", "", "The Ogoni flag", "below", "The flag of the Ogoni people, whose campaign against oil pollution forced Shell out of their land in 1993.")
    ],
    chile: [
      F("Flag of Chile (1812-1814).svg", "1812–1814", "The flag of the Patria Vieja", "below", "The first flag of the independence movement, made by Javiera Carrera and first raised on 4 July 1812.", SA4("B1mbo")),
      F("Flag of Chile.svg", "1817–", "La Estrella Solitaria", "state", "The 'Lone Star', adopted on 18 October 1817, during the war of independence."),
      F("Flag of the Mapuches (1992).svg", "1992–", "The Wenufoye", "below", "The Mapuche flag, created in 1992 by the Council of All Lands.")
    ],
    philippines: [
      F("Flag of Spain (1785–1873, 1875–1931).svg", "to 1898", "Spain", "state", "The flag of the empire that ruled the Philippines for more than three centuries.", SA3("HansenBCN")),
      F("Philippine revolution flag pugadlawin.svg", "1896", "The Katipunan", "below", "A red flag with a white sun and the society's initials, KKK, flown at the start of the revolution."),
      F("Flag of the Philippines (1898–1901).svg", "1898", "The first Philippine flag", "below", "The flag of the revolution's republic; independence was proclaimed under it on 12 June 1898."),
      F("Flag of the United States (1912–1959).svg", "1912–1946", "The Stars and Stripes", "state", "The flag of American rule. From 1907 to 1919 the Philippine flag itself was banned."),
      F("Flag of the Philippines.svg", "1946–", "Flag of the Philippines", "state", "The flag of the independent republic.")
    ],
    indonesia: [
      F("Flag of the Dutch East India Company.svg", "1602–1799", "The Dutch East India Company", "state", "The Netherlands flag with the VOC monogram: the company that first built Dutch power in the archipelago."),
      F("Flag of the Netherlands.svg", "to 1949", "The Dutch tricolour", "state", "The flag of Dutch rule. In Surabaya in 1945, youths tore its blue stripe off to make Indonesia's red and white."),
      F("Flag of Indonesia.svg", "1945–", "Sang Saka Merah Putih", "below", "'The Heirloom Red-White', raised at the proclamation of independence on 17 August 1945 — four years before the Dutch handed over power.")
    ],
    kenya: [
      F("Flag of Kenya (1895–1921).svg", "1895–1921", "British East Africa", "state", "The flag of the British East Africa colony."),
      F("Flag of Kenya.svg", "1963–", "Flag of Kenya", "state", "Adopted at independence on 12 December 1963, and based on the flag of the nationalist party KANU.")
    ],
    pakistan: [
      F("Flag of Muslim League.svg", "1906–1947", "The Muslim League", "below", "The flag of the All-India Muslim League, the party of the Pakistan movement."),
      F("Flag of Pakistan.svg", "1947–", "Flag of Pakistan", "state", "Based on the Muslim League flag; adopted on 11 August 1947, three days before independence.")
    ],
    turkey: [
      F("Flag of the Ottoman Empire (1844–1922).svg", "1844–1922", "The Ottoman Empire", "state", "The star and crescent of the late Ottoman Empire."),
      F("Flag of Turkey.svg", "1923–", "Flag of Turkey", "state", "The republic kept the star and crescent.")
    ],
    canada: [
      F("Metis Blue.svg", "1816–", "The Métis flag", "below", "First used by Métis resistance fighters before the Battle of Seven Oaks in 1816 — the oldest patriotic flag indigenous to Canada."),
      F("Flag of the Patriote movement (Lower Canada).svg", "1832–1838", "The Patriotes", "below", "Green, white and red: the flag of the Patriote rebellion in Lower Canada, now Quebec."),
      F("Flag of Canada (1921–1957).svg", "1921–1957", "The Red Ensign", "state", "Canada's flag in practice before 1965, with the Union Jack in the corner."),
      F("Flag of Canada.svg", "1965–", "The Maple Leaf", "state", "First raised on 15 February 1965, now National Flag of Canada Day."),
      F("Flag of Mohawk Warrior Society.svg", "", "The Mohawk Warrior Society flag", "below", "Designed by the Kanien'kehá:ka artist and writer Karoniaktajeh Louis Hall."),
      F("Flag of Nunavut.svg", "1999–", "Nunavut", "state", "The flag of the Inuit-led territory created in 1999, designed by the Inuk artist Andrew Qappik.")
    ],
    southkorea: [
      F("Flag of Korea (1882–1910).svg", "1882–1910", "The first Taegukgi", "state", "Korea's flag before Japanese annexation in 1910."),
      F("Flag of the Provisional Government of the Republic of Korea.svg", "1919–1948", "The Provisional Government", "below", "The flag of the government-in-exile formed after the March First Movement of 1919."),
      F("Flag of South Korea (1949–1984).svg", "1949–1984", "Taegukgi", "state", "The flag under Syngman Rhee, Park Chung Hee and Chun Doo-hwan."),
      F("Flag of South Korea.svg", "today", "Taegukgi", "state", "The flag of the democratic republic.")
    ]
  };
})();
