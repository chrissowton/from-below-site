/* From Below — countries: a page for every country with stories, and written national stories "from below" for some.
   Routes: #countries (all countries), #country/<slug>. Plain JavaScript, no build step. */
(function () {
  "use strict";
  const FB = window.FB; if (!FB) return;
  const { EVENTS, byId, THEMES, MEDIA, esc, yr, go, fileUrl, badge } = FB;
  const NAT = () => window.NATIONS || [];
  const img = (k, w) => fileUrl(MEDIA[k].f, w).replace(/'/g, "%27");
  const slug = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const byCountry = new Map();
  EVENTS.forEach(e => { if (!e.country) return; if (!byCountry.has(e.country)) byCountry.set(e.country, []); byCountry.get(e.country).push(e); });
  byCountry.forEach(v => v.sort((a, b) => (a.year || 0) - (b.year || 0)));
  const bySlug = new Map([...byCountry.keys()].map(c => [slug(c), c]));
  const nationOf = c => NAT().find(n => n.country === c);
  const fn = (html, pre) => String(html || "").replace(/\[(\d+)\]/g, (_, n) => `<sup class="fn"><button data-src="${pre}-${n}" aria-label="Source ${n}">${n}</button></sup>`);
  const chip = e => `<button type="button" class="st-link t-${e.theme}" data-go="${e.id}">${badge(e.theme)}<span><b>${esc(e.title)}</b><small>${yr(e.year)} · ${esc(e.place || e.country)}</small></span></button>`;
  const heroKey = (n, list) => { const h = n && byId[n.hero] ? byId[n.hero].hero : n && MEDIA[n.hero] ? n.hero : null; if (h && MEDIA[h]) return h; const e = list.find(x => x.hero && MEDIA[x.hero]); return e ? e.hero : null; };
  const ERAS = [[-99999, 999, "Before 1000"], [1000, 1499, "1000–1499"], [1500, 1799, "1500–1799"], [1800, 1899, "1800s"], [1900, 1945, "1900–1945"], [1946, 1989, "1946–1989"], [1990, 9999, "Since 1990"]];

  /* ---------- the list of all countries ---------- */
  FB.routes.countries = () => {
    const rows = [...byCountry.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
    const feat = NAT().filter(n => byCountry.has(n.country));
    FB.showPage(`<header class="pg-hero"><div class="wrap"><div class="eyebrow">Countries</div><h1 id="s-title">Every country, from below</h1>
        <p class="teaser">${rows.length} countries and territories have stories in the atlas. Each has its own page; some have a full national story — how the country came to be what it is, told through the people who pushed it, warts and all.</p></div></header>
      <div class="pg-body"><div class="wrap">
        ${feat.length ? `<section class="pg-sec"><h2>National stories</h2><div class="ns-cards">${feat.map(n => { const h = heroKey(n, byCountry.get(n.country)); return `<a class="ns-card" href="#country/${slug(n.country)}"><span class="ns-img" style="${h ? `background-image:url('${img(h, 700)}')` : ""}">${FB.flag(n.country, "ns-flag")}</span><span class="ns-body"><small>${esc(n.country)} · ${n.chapters.length} chapters · ${byCountry.get(n.country).length} stories</small><b>${esc(n.title)}</b><span>${esc(n.teaser)}</span></span></a>`; }).join("")}</div></section>` : ""}
        <section class="pg-sec"><h2>All countries</h2>
          <div class="ref-search"><input type="search" id="ct-q" placeholder="Find a country…" aria-label="Find a country" autocomplete="off"></div>
          <ul class="ct-list" id="ct-list">${rows.map(([c, l]) => `<li data-c="${esc(c.toLowerCase())}"><a href="#country/${slug(c)}">${FB.flag(c, "ct-flag") || `<i class="ct-flag ct-noflag"></i>`}<b>${esc(c)}</b>${nationOf(c) ? `<em>National story</em>` : ""}<span>${l.length}</span></a></li>`).join("")}</ul>
        </section>
      </div></div>`, "Countries");
    const q = FB.vc.querySelector("#ct-q");
    q.oninput = () => { const t = q.value.trim().toLowerCase(); FB.vc.querySelectorAll("#ct-list li").forEach(li => li.hidden = !!t && !li.dataset.c.includes(t)); };
    return true;
  };

  /* ---------- one country ---------- */
  FB.routes.country = s => {
    const c = bySlug.get(s); if (!c) return FB.routes.countries();
    const list = byCountry.get(c), n = nationOf(c), h = heroKey(n, list);
    const used = new Set(n ? n.chapters.flatMap(ch => ch.stories) : []);
    const themeCounts = Object.keys(THEMES).map(t => [t, list.filter(e => e.theme === t).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
    const maxT = Math.max(1, ...themeCounts.map(x => x[1]));
    const eraRows = ERAS.map(([a, z, l]) => [l, list.filter(e => e.year >= a && e.year <= z)]);
    const gapsEra = eraRows.filter(([, l]) => !l.length).map(([l]) => l);
    const gapsTheme = Object.keys(THEMES).filter(t => !list.some(e => e.theme === t)).map(t => THEMES[t]);
    const ids = new Set(list.map(e => e.id));
    const deeps = Object.values(window.DEEP || {}).filter(D => ids.has(D.story) || (D.incidents || []).some(i => i.country === c));
    const texts = (window.TEXTS || []).filter(t => (t.stories || []).some(id => ids.has(id)));
    const moments = (window.MOMENTS || []).filter(m => (m.stories || []).some(x => ids.has(x.id || x)));
    const threads = (window.THREADS || []).filter(t => (t.steps || []).some(x => ids.has(x.id || x)));
    const related = [
      ...deeps.map(D => `<button type="button" class="ex-link ct-rel" data-go="deep/${D.id}"><small>Deep dive</small><b>${esc(D.title)}</b></button>`),
      ...texts.map(t => `<button type="button" class="ex-link ct-rel" data-go="text/${t.id}"><small>Library</small><b>${esc(t.title)}</b></button>`),
      ...moments.map(m => `<button type="button" class="ex-link ct-rel" data-go="moment/${m.id}"><small>Moment</small><b>${esc(m.title)}</b></button>`),
      ...threads.map(t => `<button type="button" class="ex-link ct-rel" data-go="thread/${t.id}"><small>Thread</small><b>${esc(t.title)}</b></button>`)
    ];
    const pre = "ns-" + slug(c);
    const FH = FB.flagHist(c);
    const fcred = f => f.lic === "Public domain" ? "" : `<small class="fh-cred">${esc(f.by)} · ${f.lu ? `<a href="${f.lu}" target="_blank" rel="noopener">${esc(f.lic)}</a>` : esc(f.lic)}</small>`;
    /* flags through history: a carousel to flick through, placed with "How it is remembered" rather than at the top */
    const flagsSec = FH ? `<section class="pg-sec fh-sec"><div class="fh-head"><h2>Flags through history</h2>
          <div class="fh-nav"><button type="button" class="fh-prev" aria-label="Previous flag" disabled>‹</button><span class="fh-count" aria-live="polite">1 / ${FH.length}</span><button type="button" class="fh-next" aria-label="Next flag">›</button></div></div>
        <p class="fh-intro">The flags flown over ${esc(c)} by those in power — and the flags raised by people pushing from below.</p>
        <div class="fh-car"><ol class="fh-track">${FH.map((f, i) => f.gap ? `<li class="fh-slide fh-gap" aria-label="${i + 1} of ${FH.length}"><span class="fh-img fh-none" aria-hidden="true">—</span><div class="fh-txt"><small>${esc(f.y)}</small><b>${esc(f.n)}</b><p>${esc(f.t)}</p></div></li>`
          : `<li class="fh-slide fh-${f.k}" aria-label="${i + 1} of ${FH.length}"><a class="fh-img" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.f.replace(/ /g, "_"))}" target="_blank" rel="noopener" title="${esc(f.n)} — on Wikimedia Commons"><img src="${fileUrl(f.f, 480)}" alt="${esc(f.n)}" loading="lazy" decoding="async"></a>
            <div class="fh-txt"><small>${esc(f.y)}${f.y ? " · " : ""}<em>${f.k === "below" ? "From below" : "State"}</em></small><b>${esc(f.n)}</b><p>${esc(f.t)}</p>${fcred(f)}</div></li>`).join("")}</ol></div>
        <div class="fh-thumbs">${FH.map((f, i) => `<button type="button" class="fh-thumb fh-${f.gap ? "gap" : f.k}${i ? "" : " on"}" data-i="${i}" aria-label="${esc(f.n)}${f.y ? ", " + esc(f.y) : ""}">${f.gap ? `<span class="fh-tnone">—</span>` : `<img src="${fileUrl(f.f, 120)}" alt="" loading="lazy" decoding="async">`}<small>${esc(String(f.y).split(/[–·]/)[0].trim() || "")}</small></button>`).join("")}</div>
        <p class="fh-note">Flag images from Wikimedia Commons; public domain unless marked.</p></section>` : "";
    const story = n ? `
      <section class="pg-sec ns-intro"><div class="prose">${n.intro}</div></section>
      <section class="pg-sec"><h2>The story it tells — and the record</h2>
        <div class="ns-told">${n.told.map(([claim, rec]) => `<div class="ns-tcard"><div class="ns-claim"><small>The story</small><b>“${esc(claim.replace(/\.$/, ""))}”</b></div><div class="ns-rec"><small>The record</small><p>${fn(rec, pre)}</p></div></div>`).join("")}</div>
      </section>
      <nav class="ns-toc" aria-label="Chapters">${n.chapters.map((ch, i) => `<a href="#" data-ch="${ch.id}"><span>${i + 1}</span>${esc(ch.title)}<small>${esc(ch.years)}</small></a>`).join("")}</nav>
      ${n.chapters.map((ch, i) => `<section class="pg-sec ns-ch" id="nsch-${ch.id}">
        <div class="ns-chhead"><span class="ns-num">${String(i + 1).padStart(2, "0")}</span><div><small>${esc(ch.years)}</small><h2>${esc(ch.title)}</h2></div></div>
        <p class="ns-lede">${esc(ch.lede)}</p>
        <div class="prose">${fn(ch.body, pre)}</div>
        ${ch.paid ? `<aside class="ns-paid"><b>Who paid, and who was left out</b><p>${fn(ch.paid, pre)}</p></aside>` : ""}
        ${ch.stories.filter(id => byId[id]).length ? `<div class="ns-stories"><small>Read the stories</small><div class="ns-chips">${ch.stories.filter(id => byId[id]).map(id => chip(byId[id])).join("")}</div></div>` : ""}
      </section>`).join("")}
      <section class="pg-sec"><h2>How it is remembered</h2><div class="prose">${fn(n.memory, pre)}</div></section>
      ${flagsSec}
      <section class="pg-sec"><h2>Where people disagree</h2><div class="debate-note">These are arguments, not settled facts. Each is set out as fairly as we can.</div><div class="prose">${fn(n.debates, pre)}</div></section>
      <section class="pg-sec"><div class="sources"><h3>Sources</h3><ol>${n.sources.map(([t, u], i) => `<li id="${pre}-${i + 1}">${t}${u ? ` <a href="${u}" target="_blank" rel="noopener">Link ↗</a>` : ""}</li>`).join("")}</ol></div>
        <p class="ns-note">This national story was written on 4 December 2026 from the sources listed and the stories on this site. Figures are given as ranges where historians disagree. <a href="#method">How we write and check</a>.</p></section>` : "";
    FB.showPage(`<header class="pg-hero ns-hero" ${h ? `style="--hero:url('${img(h, 1400)}')"` : ""}><div class="wrap">
        <div class="eyebrow"><a href="#countries" class="bh-crumb">Countries</a> · ${esc(c)} · ${list.length} ${list.length === 1 ? "story" : "stories"}</div>
        <h1 id="s-title">${FB.flag(c, "hero-flag")}${esc(n ? n.title : c + " from below")}</h1>
        <p class="teaser">${esc(n ? n.teaser : `Every story in the atlas from ${c}, from ${yr(list[0].year)} to ${yr(list[list.length - 1].year)}.`)}</p>
        <div class="pg-btns"><button type="button" class="btn-play" id="ct-map">Show on the map →</button>${n ? `<button type="button" class="btn-ghost" id="ct-all">Every story from ${esc(c)} ↓</button>` : ""}</div>
      </div></header>
      <div class="pg-body"><div class="wrap">
        ${story || flagsSec}
        <section class="pg-sec" id="ct-every"><h2>${n ? `Every story from ${esc(c)}` : "The stories"}</h2>
          <div class="ct-themes" aria-label="Stories by theme">${themeCounts.map(([t, k]) => `<div class="ct-trow t-${t}">${badge(t)}<span class="ct-tl">${esc(THEMES[t])}</span><i style="--w:${(k / maxT * 100).toFixed(0)}%"></i><b>${k}</b></div>`).join("")}</div>
          ${eraRows.filter(([, l]) => l.length).map(([l, es]) => `<div class="ct-era"><h3>${esc(l)}</h3><div class="ns-chips">${es.map(chip).join("")}</div></div>`).join("")}
          ${gapsEra.length || gapsTheme.length ? `<p class="ct-gaps"><b>Gaps in the atlas:</b> ${gapsEra.length ? `no stories yet from ${esc(gapsEra.join(", "))}` : ""}${gapsEra.length && gapsTheme.length ? "; " : ""}${gapsTheme.length ? `nothing yet on ${esc(gapsTheme.map(t => t.toLowerCase()).join(", "))}` : ""}. <a href="#about">Suggest a story</a>.</p>` : ""}
        </section>
        ${related.length ? `<section class="pg-sec"><h2>More on ${esc(c)}</h2><div class="ct-related">${related.join("")}</div></section>` : ""}
      </div></div>`, n ? n.title : c);
    const vc = FB.vc;
    vc.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));
    vc.querySelectorAll("button[data-src]").forEach(b => b.onclick = () => { const li = document.getElementById(b.dataset.src); if (!li) return; FB.scrollToEl(li, 160); li.classList.add("flash"); setTimeout(() => li.classList.remove("flash"), 1600); });
    vc.querySelectorAll(".ns-toc a").forEach(a => a.onclick = ev => { ev.preventDefault(); FB.scrollToEl(document.getElementById("nsch-" + a.dataset.ch), 80); });
    const all = vc.querySelector("#ct-all"); if (all) all.onclick = () => FB.scrollToEl(vc.querySelector("#ct-every"), 80);
    vc.querySelector("#ct-map").onclick = () => FB.showOnMap({ kind: "Country", title: c, seq: list.map(e => e.id) });
    return true;
  };

  /* ---------- links in: the country picker and story pages ---------- */
  const cpLink = document.getElementById("cp-story");
  document.addEventListener("fb:country", ev => {
    if (!cpLink) return;
    const c = ev.detail; if (!c || !byCountry.has(c)) { cpLink.hidden = true; return; }
    const n = nationOf(c);
    cpLink.href = "#country/" + slug(c);
    cpLink.innerHTML = n ? `📖 Read ${esc(c)}'s story from below` : `${esc(c)}: all ${byCountry.get(c).length} ${byCountry.get(c).length === 1 ? "story" : "stories"} →`;
    cpLink.hidden = false;
  });
  const prevAfter = FB.hooks.afterStory;
  FB.hooks.afterStory = (e, vc) => {
    if (prevAfter) prevAfter(e, vc);
    if (!e.country || !byCountry.has(e.country)) return;
    const n = nationOf(e.country), ch = n && n.chapters.find(x => x.stories.includes(e.id));
    const k = byCountry.get(e.country).length;
    const html = n
      ? `<a class="ct-band" href="#country/${slug(e.country)}">${FB.flag(e.country, "cb-flag")}<small>${esc(e.country)} from below</small><b>${ch ? `Part of chapter ${n.chapters.indexOf(ch) + 1}: ${esc(ch.title)}` : `Read ${esc(e.country)}'s national story`} →</b></a>`
      : k > 1 ? `<a class="ct-band" href="#country/${slug(e.country)}">${FB.flag(e.country, "cb-flag")}<small>${esc(e.country)}</small><b>All ${k} stories from ${esc(e.country)} →</b></a>` : "";
    const tools = vc.querySelector(".s-tools");
    if (html && tools) tools.insertAdjacentHTML("afterend", `<div class="ct-bandwrap"><div class="wrap">${html}</div></div>`);
  };
  FB.countrySlug = slug;
})();
