/* From Below — the five big sections: Map · Stories · Connections · Learn · About.
   Adds the Connections and Learn hub pages, a section bar at the top of every page inside a section,
   and the four "doors" on the home page that replace the long stack of Explore blocks.
   Loaded last, after every other script. */
(function () {
  "use strict";
  const FB = window.FB; if (!FB) return;
  const { EVENTS, esc, go } = FB;
  const n = x => (x || []).length;
  const ICO = k => FB.exIcon ? FB.exIcon(k) : "";

  /* ---------- the sections and their parts ---------- */
  const SEC = {
    connections: { label: "Connections", href: "#connections", parts: [["", "Overview", "#connections"], ["countries", "Countries", "#countries"], ["cities", "Cities", "#cities"], ["echoes", "Echoes", "#echoes"], ["big", "Big questions", "#big"], ["deep", "Deep dives", "#connections/deep"], ["moments", "Moments", "#connections/moments"], ["threads", "Threads", "#connections/threads"]] },
    learn: { label: "Learn", href: "#learn", parts: [["", "Overview", "#learn"], ["paths", "Pathways", "#learn/paths"], ["guides", "Issue guides", "#learn/guides"], ["library", "Library", "#library"], ["people", "People", "#people"], ["glossary", "Glossary", "#glossary"], ["sources", "Sources & voices", "#sources"]] },
    about: { label: "About", href: "#about", parts: [["about", "About the atlas", "#about"], ["behind", "Behind the history", "#behind"], ["method", "Our method", "#method"], ["making", "Making history", "#making"], ["official", "The official story", "#official"], ["coverage", "What's covered", "#coverage"]] }
  };
  // which section, and which part of it, each kind of page belongs to
  const WHERE = {
    connections: ["connections", a => a || ""], countries: ["connections", () => "countries"], country: ["connections", () => "countries"], cities: ["connections", () => "cities"], city: ["connections", () => "cities"],
    echoes: ["connections", () => "echoes"], echo: ["connections", () => "echoes"], big: ["connections", () => "big"], deep: ["connections", () => "deep"],
    moment: ["connections", () => "moments"], thread: ["connections", () => "threads"],
    learn: ["learn", a => a || ""], reference: ["learn", () => ""], path: ["learn", () => "paths"], teach: ["learn", () => "paths"], guide: ["learn", () => "guides"],
    library: ["learn", () => "library"], text: ["learn", () => "library"], people: ["learn", () => "people"], glossary: ["learn", () => "glossary"], sources: ["learn", () => "sources"],
    behind: ["about", () => "behind"], method: ["about", () => "method"], making: ["about", () => "making"], official: ["about", () => "official"], coverage: ["about", () => "coverage"]
  };
  function addBar(kind, arg) {
    const w = WHERE[kind]; if (!w) return;
    const s = SEC[w[0]], cur = w[1](arg);
    const old = FB.vc.querySelector(".sec-bar"); if (old) old.remove();
    FB.vc.insertAdjacentHTML("afterbegin", `<nav class="sec-bar" aria-label="${esc(s.label)}"><div class="wrap">
      <a class="sec-name" href="${s.href}">${esc(s.label)}</a>
      <div class="sec-parts">${s.parts.map(([id, l, h]) => `<a href="${h}"${id === cur ? ' aria-current="page" class="on"' : ""}>${esc(l)}</a>`).join("")}</div></div></nav>`);
    const on = FB.vc.querySelector(".sec-parts .on"); if (on) { const p = on.parentElement, pr = p.getBoundingClientRect(), r = on.getBoundingClientRect(); if (r.right > pr.right) p.scrollLeft += r.left - pr.left - 20; }
  }
  // the old People / Library / Glossary tabs are replaced by the section bar
  FB.addRefTabs = () => {};

  /* ---------- copy a row of cards from the home page into a hub ---------- */
  const rowOf = id => { const r = document.getElementById(id); if (!r || !r.innerHTML.trim()) return ""; return `<div class="ex-row hub-grid">${r.innerHTML}</div>`; };
  const hubSec = (id, ico, title, intro, body, more) => body ? `<section class="pg-sec hub-sec" id="hub-${id}">
      <div class="hub-head"><h2>${ICO(ico)}${esc(title)}</h2><p>${intro}${more ? ` <a href="${more[0]}">${esc(more[1])} →</a>` : ""}</p></div>${body}</section>` : "";
  const jump = sub => { if (!sub) return; const t = FB.vc.querySelector("#hub-" + sub); if (t) setTimeout(() => FB.scrollToEl ? FB.scrollToEl(t, 70) : t.scrollIntoView(), 30); };

  /* ---------- Connections ---------- */
  FB.routes.connections = sub => {
    const NAT = window.NATIONS || [], ECH = window.ECHOES || [];
    const countries = new Set(EVENTS.map(e => e.country).filter(Boolean)).size;
    const natCards = NAT.map(x => `<a class="hub-mini has-ico hm-map" href="#country/${FB.countrySlug ? FB.countrySlug(x.country) : ""}">${FB.mapCrop ? FB.mapCrop(x.country) : ""}${FB.flag ? FB.flag(x.country, "hm-flag") : ""}<span><small>${esc(x.country)}</small><b>${esc(x.title)}</b></span></a>`).join("");
    /* each echo card shows the more striking of its two pictures, washed out behind the text */
    const ECHBG = { fruit: "a", hungry: "a", standstill: "b", theday: "b", camp: "a", medium: "a", bread: "a", polltax: "a", mask: "a", land: "b", insult: "a", cloth: "a", assemblies: "a", debts: "b", emptyland: "b", freedomprice: "a", tobacco: "a", unbeaten: "b", maroonqueen: "a", shun: "a", unexpected: "a", atthedoor: "a", candles: "b", mothers: "a", freehills: "a", shotforpay: "a", schoollaw: "b", bannedmeeting: "a" };
    const echBg = x => { const e = FB.byId[x[ECHBG[x.id] || "a"]] || FB.byId[x.a]; return e && e.hero && FB.MEDIA[e.hero] ? `<span class="hm-photo" style="${FB.bg(e.hero, 500)}"></span>` : ""; };
    const echCards = ECH.map(x => `<a class="hub-mini has-ico hm-pic" href="#echo/${x.id}">${echBg(x)}${FB.mark ? `<span class="hm-ico">${FB.mark("echo", x.id)}</span>` : ""}<span><small>Echo</small><b>${esc(x.title)}</b></span></a>`).join("");
    FB.showPage(`<header class="pg-hero"><div class="wrap"><div class="eyebrow">Connections</div><h1 id="s-title">How the stories join up</h1>
        <p class="teaser">No struggle happens alone. Read the stories country by country or city by city, follow one struggle inspiring the next, watch a wave of change spread across a year, or set two stories centuries apart side by side.</p></div></header>
      <div class="pg-body"><div class="wrap">
        ${hubSec("countries", "countries", "Countries", `Every country's stories on one page — and for ${NAT.length} countries, a national story told from below, warts and all. ${countries} countries in all.`, `<div class="hub-minis">${natCards}</div>`, ["#countries", "All countries"])}
        ${hubSec("cities", "countries", "Radical cities", "Cities that have seen rebellion again and again — each with its stories on a timeline, a walking route, places to visit and notes for teachers.", `<div class="hub-minis">${(window.CITIES || []).map(c => { const hk = FB.cityHero ? FB.cityHero(c) : null; return `<a class="hub-mini has-ico hm-pic" href="#city/${c.id}">${hk ? `<span class="hm-photo" style="${FB.bg(hk, 500)}"></span>` : ""}${FB.cityFlag ? FB.cityFlag(c, "hm-flag") : ""}<span><small>${esc(c.country)} · ${(FB.cityStories ? FB.cityStories(c.id) : []).length} stories</small><b>${esc(c.title)}</b></span></a>`; }).join("")}</div>`, ["#cities", "All cities"])}
        ${hubSec("echoes", "echoes", "Echoes", "Stories centuries apart that rhyme — and where each echo breaks. There's a game too: guess the echo.", `<div class="hub-minis">${echCards}</div>`, ["#echoes", "All echoes and the game"])}
        ${(window.BIGQ || []).length ? hubSec("big", "echoes", "Big questions", "The case against colonialism, racism, capitalism, communism, imperialism, patriarchy, caste, settler colonialism and the state: six charges each, every one shown by a story — roll the die — then what defenders say and where historians disagree.", `<div class="hub-minis">${(FB.bigQs ? FB.bigQs() : []).map(q => `<a class="hub-mini has-ico hm-pic" href="#big/${q.id}"><span class="hm-photo" style="${FB.byId[q.charges[0].story] && FB.byId[q.charges[0].story].hero ? FB.bg(FB.byId[q.charges[0].story].hero, 500) : ""}"></span><span><small>Big question · six charges</small><b>${esc(q.title)}</b></span></a>`).join("")}</div>`, ["#big", "All big questions"]) : ""}
        ${hubSec("deep", "deep", "Deep dives", "Detailed maps of a single country or conflict, with many short, sourced incidents and a timeline.", rowOf("ex-deep"))}
        ${hubSec("moments", "moments", "Moments", "Years when change spread from place to place. Press play to watch each one unfold on the map.", rowOf("ex-moments"))}
        ${hubSec("threads", "threads", "Threads", "How one struggle inspired another — followed across the world.", rowOf("ex-threads"))}
      </div></div>`, "Connections");
    jump(sub);
    return true;
  };

  /* ---------- Learn: the old Reference page, plus pathways, guides and the Library ---------- */
  const refRoute = FB.routes.reference;
  FB.routes.learn = sub => {
    if (!refRoute) return false;
    refRoute();
    const vc = FB.vc;
    const hero = vc.querySelector(".pg-hero");
    if (hero) {
      const eb = hero.querySelector(".eyebrow"), h1 = hero.querySelector("h1"), tz = hero.querySelector(".teaser");
      if (eb) eb.textContent = "Learn";
      if (h1) h1.textContent = "Ways in, and things to look up";
      if (tz) tz.textContent = `Guided routes for when you don't know where to start, longer reads that follow one injustice across the centuries, the radical texts in their authors' own words — and everyone named, every key word and every picture, searchable.`;
    }
    document.title = "Learn — From Below";
    const cards = vc.querySelector("#ref-cards");
    if (cards) {
      cards.insertAdjacentHTML("beforeend", `<a class="ref-card" href="#sources"><span class="ref-n">${n(Object.keys(window.MEDIA || {}))}</span><b>Sources &amp; voices</b><span>Every picture, document and object in the atlas — what it is, who made it and where it is kept.</span><em>Browse the sources →</em></a>`);
      cards.insertAdjacentHTML("beforebegin", `<h2 class="hub-h2">Look something up</h2>`);
    }
    const w = vc.querySelector(".pg-body .wrap");
    if (w) {
      w.insertAdjacentHTML("afterbegin",
        hubSec("paths", "paths", "Pathways", "Guided routes through five to seven stories — a good way in if you don't know where to start. Classroom pathways come first, each with notes for teachers.", rowOf("ex-paths"), ["#teach", "For teachers"]) +
        hubSec("guides", "guides", "Issue guides", "Longer reads that follow one injustice across centuries and continents — what happened, how people resisted, and why it still matters.", rowOf("ex-guides")));
      w.insertAdjacentHTML("beforeend", hubSec("library", "library", "From the Library", "Radical texts in their authors' own words — declarations, pamphlets and poems, introduced and linked to the stories.", rowOf("ex-library"), ["#library", "The whole Library"]));
    }
    jump(sub);
    return true;
  };
  FB.routes.reference = () => FB.routes.learn("");

  /* ---------- wrap every route in a section with the section bar ---------- */
  Object.keys(WHERE).forEach(k => {
    const orig = FB.routes[k]; if (!orig) return;
    FB.routes[k] = arg => { const r = orig(arg); if (r) addBar(k, arg); return r; };
  });

  /* ---------- the home page: four doors instead of ten blocks ---------- */
  const doorsBox = document.getElementById("ex-doors");
  function doors() {
    if (!doorsBox) return;
    const D = [
      { k: "stories", t: "Stories", href: "#stories", line: `${EVENTS.length} stories of people who pushed back — every one sourced and fact-checked.`, links: [["#stories", "All stories"], ["#exb-og", "Still unfolding"], ["#exb-soon", "Coming up"]] },
      { k: "connections", t: "Connections", href: "#connections", line: "How the stories join up: by country, by wave, by thread — and across the centuries.", links: [["#countries", "Countries"], ["#cities", "Cities"], ["#echoes", "Echoes"], ["#big", "Big questions"], ["#connections/deep", "Deep dives"], ["#connections/moments", "Moments"], ["#connections/threads", "Threads"]] },
      { k: "learn", t: "Learn", href: "#learn", line: "Ways in for newcomers and classrooms, and everything to look up.", links: [["#learn/paths", "Pathways"], ["#teach", "For teachers"], ["#learn/guides", "Issue guides"], ["#library", "Library"], ["#people", "People"], ["#glossary", "Glossary"], ["#sources", "Sources"]] },
      { k: "about", t: "About", href: "#about", line: "Who makes this, how the facts are checked, and how history itself gets made.", links: [["#about", "About the atlas"], ["#behind", "Behind the history"], ["#method", "Our method"]] }
    ];
    doorsBox.innerHTML = D.map(d => `<div class="door door-${d.k}"><a class="door-main" href="${d.href}"><b>${esc(d.t)}</b><span>${esc(d.line)}</span></a>
      <div class="door-links">${d.links.map(([h, l]) => `<a href="${h}">${esc(l)}</a>`).join("")}</div></div>`).join("");
    // links to blocks on the home page scroll there rather than changing the page
    doorsBox.querySelectorAll('a[href^="#exb-"]').forEach(a => a.onclick = ev => { const t = document.querySelector(a.getAttribute("href")); if (!t || t.hidden) return; ev.preventDefault(); t.scrollIntoView({ behavior: "smooth", block: "start" }); });
  }
  (window.FB_FULL || Promise.resolve()).then(doors); doors();

  /* ---------- "Map" in the top menu: close any page and go to the map ---------- */
  document.querySelectorAll("[data-nav-map]").forEach(a => a.onclick = ev => {
    ev.preventDefault();
    if (location.hash && location.hash !== "#") location.hash = "";
    setTimeout(() => { const m = document.querySelector(".map-sec") || document.getElementById("mapbox"); if (m) m.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
  });
})();
