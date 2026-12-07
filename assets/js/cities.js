/* From Below — Radical cities: a page for each city with its stories, a timeline, a walking route with a simple plan,
   places to visit and a note for teachers. Routes: #cities, #city/<id>. Data: data/cities.js (window.CITIES). */
(function () {
  "use strict";
  const FB = window.FB; if (!FB) return;
  const { EVENTS, byId, esc, yr, go, badge, MEDIA, fileUrl } = FB;
  const CITIES = window.CITIES || [];
  const R = 6371, rad = x => x * Math.PI / 180;
  const km = (a, b, c, d) => { const dl = rad(c - a), dn = rad(d - b); return 2 * R * Math.asin(Math.sqrt(Math.sin(dl / 2) ** 2 + Math.cos(rad(a)) * Math.cos(rad(c)) * Math.sin(dn / 2) ** 2)); };
  const storiesOf = c => {
    const ids = new Set(c.extra || []);
    return EVENTS.filter(e => ids.has(e.id) || km(e.lat, e.lon, c.lat, c.lon) <= c.r).sort((a, b) => (a.year || 0) - (b.year || 0));
  };
  const LIST = new Map(CITIES.map(c => [c.id, storiesOf(c)]));
  const cityOf = e => CITIES.find(c => LIST.get(c.id).some(x => x.id === e.id));
  const heroKey = c => { const e = byId[c.heroStory]; if (e && e.hero && MEDIA[e.hero]) return e.hero; const f = LIST.get(c.id).find(x => x.hero && MEDIA[x.hero]); return f ? f.hero : null; };
  const img = (k, w) => fileUrl(MEDIA[k].f, w).replace(/'/g, "%27");
  const chip = e => `<button type="button" class="st-link t-${e.theme}" data-go="${e.id}">${badge(e.theme)}<span><b>${esc(e.title)}</b><small>${yr(e.year)} · ${esc(e.place || e.country || "")}</small></span></button>`;
  const fn = (html, pre) => String(html || "").replace(/\[(\d+)\]/g, (_, n) => `<sup class="fn"><a href="#" data-src="${pre}-${n}">${n}</a></sup>`);
  const osm = (la, lo) => `https://www.openstreetmap.org/?mlat=${la}&mlon=${lo}#map=17/${la}/${lo}`;
  /* each city's own flag (Wikimedia Commons). Manchester has no city flag, so its coat of arms stands in. */
  const FLAGS = {
    london: ["Flag of the City of London.svg", "Flag of the City of London"], paris: ["Flag of Paris.svg", "Flag of Paris"],
    newyork: ["Flag of New York City.svg", "Flag of New York City"], glasgow: ["Flag of Glasgow.svg", "Flag of Glasgow"],
    manchester: ["Arms of the Manchester City Council.svg", "Coat of arms of Manchester (the city has no flag)"],
    santiago: ["Flag of Santiago, Chile.svg", "Flag of Santiago"], istanbul: ["İstanbul Büyükşehir Belediyesi.svg", "Flag of Istanbul"],
    seoul: ["Flag of Seoul.svg", "Flag of Seoul"], buenosaires: ["Bandera de la Ciudad de Buenos Aires.svg", "Flag of the City of Buenos Aires"],
    berlin: ["Flag of Berlin.svg", "Flag of Berlin"], barcelona: ["Flag of Barcelona.svg", "Flag of Barcelona"],
    johannesburg: ["Flag of Johannesburg.svg", "Flag of Johannesburg"], mexicocity: ["Flag of Mexico City.svg", "Flag of Mexico City"],
    chicago: ["Flag of Chicago, Illinois.svg", "Flag of Chicago"], dublin: ["Flag of Dublin.svg", "Flag of Dublin"],
    bayarea: ["Flag of San Francisco.svg", "Flag of San Francisco"]
  };
  const cityFlag = (c, cls) => { const f = FLAGS[c.id];
    return f ? `<img class="${cls} cy-flag${/^Arms/.test(f[0]) ? " cy-arms" : ""}" src="${fileUrl(f[0], 160)}" alt="" title="${esc(f[1])}" loading="lazy" decoding="async">` : (FB.flag ? FB.flag(c.country, cls) : ""); };

  /* ---------- a real street map of a walk (Leaflet + OpenStreetMap), loaded only when a city page opens ---------- */
  let leaf = null;
  const loadLeaflet = () => leaf || (leaf = new Promise((ok, no) => {
    if (window.L) return ok(window.L);
    const css = document.createElement("link"); css.rel = "stylesheet"; css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"; document.head.appendChild(css);
    const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
    s.onload = () => window.L ? ok(window.L) : no(); s.onerror = () => { leaf = null; no(); }; document.head.appendChild(s);
  }));
  function streetMaps(c, list, vc) {
    const boxes = [...vc.querySelectorAll(".cy-smap")]; if (!boxes.length) return;
    loadLeaflet().then(L => boxes.forEach(box => {
      if (!box.isConnected) return;
      const w = c.walks[+box.dataset.w]; const S = w.stops;
      box.classList.add("on"); const plan = box.parentElement.querySelector(".cy-plan"); if (plan) plan.classList.add("cy-plan-print");
      const m = L.map(box, { scrollWheelZoom: false, zoomControl: true, attributionControl: true });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors' }).addTo(m);
      const ll = S.map(s => [s.lat, s.lon]);
      L.polyline(ll, { color: "#b23a2a", weight: 4, opacity: .8, dashArray: "8 7" }).addTo(m);
      const inBox = L.latLngBounds(ll).pad(0.25);
      list.filter(e => !S.some(s => s.story === e.id) && inBox.contains([e.lat, e.lon])).forEach(e => {
        L.circleMarker([e.lat, e.lon], { radius: 6, color: "#fff", weight: 2, fillColor: "#555", fillOpacity: .85 }).addTo(m)
          .bindPopup(`<b>${esc(e.title)}</b><br>${yr(e.year)}<br><a href="#${e.id}">Read the story →</a>`); });
      S.forEach((s, i) => { const e = byId[s.story];
        L.marker([s.lat, s.lon], { title: s.name, icon: L.divIcon({ className: "cy-pin", html: `<span>${i + 1}</span>`, iconSize: [28, 28], iconAnchor: [14, 14], popupAnchor: [0, -12] }) }).addTo(m)
          .bindPopup(`<b>${i + 1}. ${esc(s.name)}</b><br>${esc(s.note)}${e ? `<br><a href="#${e.id}">${esc(e.title)} →</a>` : ""}`); });
      m.fitBounds(L.latLngBounds(ll).pad(0.15));
      box.addEventListener("click", () => m.scrollWheelZoom.enable(), { once: true });
    })).catch(() => { /* offline or blocked: the drawn plan stays */ });
  }
  const gdir = stops => { const p = s => `${s.lat},${s.lon}`; const a = stops[0], z = stops[stops.length - 1], mid = stops.slice(1, -1);
    return `https://www.google.com/maps/dir/?api=1&origin=${p(a)}&destination=${p(z)}${mid.length ? "&waypoints=" + mid.map(p).join("%7C") : ""}&travelmode=walking`; };

  /* ---------- a timeline strip of the city's stories ---------- */
  function timeline(list) {
    if (list.length < 2) return "";
    const y0 = list[0].year, y1 = list[list.length - 1].year, span = Math.max(1, y1 - y0);
    const X = y => 30 + (y - y0) / span * 940;
    const step = span > 300 ? 100 : span > 120 ? 50 : span > 40 ? 10 : 5;
    const ticks = []; for (let t = Math.ceil(y0 / step) * step; t <= y1; t += step) ticks.push(t);
    const rows = {}; const dots = list.map(e => { const x = X(e.year); const k = Math.round(x / 14); rows[k] = (rows[k] || 0) + 1; return { e, x, row: rows[k] - 1 }; });
    return `<div class="cy-tl"><svg viewBox="0 0 1000 ${70 + 14 * Math.max(0, ...dots.map(d => d.row))}" role="img" aria-label="Timeline of the city's stories, ${yr(y0)} to ${yr(y1)}">
      <line x1="20" x2="980" y1="40" y2="40" class="cy-axis"/>
      ${ticks.map(t => `<g><line x1="${X(t)}" x2="${X(t)}" y1="34" y2="46" class="cy-tick"/><text x="${X(t)}" y="24" text-anchor="middle" class="cy-tt">${t}</text></g>`).join("")}
      ${dots.map(d => `<a href="#${d.e.id}" class="cy-dot t-${d.e.theme}"><title>${esc(d.e.title)} (${yr(d.e.year)})</title><circle cx="${d.x}" cy="${40 + d.row * 14}" r="6.5"/></a>`).join("")}
    </svg></div>`;
  }

  /* ---------- a simple plan of a walk: numbered stops, the route, a scale bar ---------- */
  function plan(w, others) {
    const S = w.stops; if (!S.length) return "";
    const lat0 = S.reduce((a, s) => a + s.lat, 0) / S.length, kx = Math.cos(rad(lat0));
    const xs = S.map(s => s.lon * kx), ys = S.map(s => s.lat);
    let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const pad = Math.max(x1 - x0, y1 - y0) * 0.12 + 0.002; x0 -= pad; x1 += pad; y0 -= pad; y1 += pad;
    const W = 640, H = 340, sc = Math.min(W / (x1 - x0), H / (y1 - y0));
    const ox = (W - (x1 - x0) * sc) / 2, oy = (H - (y1 - y0) * sc) / 2;
    const P = (la, lo) => [ox + (lo * kx - x0) * sc, H - (oy + (la - y0) * sc)];
    const pts = S.map(s => P(s.lat, s.lon));
    const near = others.filter(e => { const [x, y] = P(e.lat, e.lon); return x > 8 && x < W - 8 && y > 8 && y < H - 8; });
    // scale bar: a round distance of about a fifth of the width
    const kmW = (W / sc) * 111.32; const nice = [0.1, 0.2, 0.25, 0.5, 1, 2, 5, 10].find(v => v >= kmW / 6) || 10; const bar = nice / kmW * W;
    return `<div class="cy-plan"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Plan of the walk: ${esc(w.title)}">
      <rect x="0" y="0" width="${W}" height="${H}" rx="10" class="cy-bg"/>
      ${near.map(e => { const [x, y] = P(e.lat, e.lon); return `<a href="#${e.id}"><title>${esc(e.title)}</title><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" class="cy-other"/></a>`; }).join("")}
      <polyline points="${pts.map(p => p.map(v => v.toFixed(1)).join(",")).join(" ")}" class="cy-route"/>
      ${pts.map((p, i) => `<g class="cy-stop"><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="13"/><text x="${p[0].toFixed(1)}" y="${(p[1] + 4.5).toFixed(1)}" text-anchor="middle">${i + 1}</text></g>`).join("")}
      <g class="cy-scale"><line x1="20" x2="${(20 + bar).toFixed(1)}" y1="${H - 18}" y2="${H - 18}"/><text x="20" y="${H - 26}">${nice < 1 ? nice * 1000 + " m" : nice + " km"}</text></g>
      <text x="${W - 16}" y="26" text-anchor="end" class="cy-n">N ↑</text>
    </svg><p class="cy-plnote">A simple plan: numbered circles are the stops, small dots are other stories nearby.</p></div>`;
  }

  /* ---------- the hub ---------- */
  FB.routes.cities = () => {
    const cards = CITIES.map(c => { const l = LIST.get(c.id), h = heroKey(c);
      return `<a class="ns-card cy-card" href="#city/${c.id}"><span class="ns-img" style="${h ? `background-image:url('${img(h, 700)}')` : ""}">${cityFlag(c, "ns-flag")}</span>
        <span class="ns-body"><small>${esc(c.country)} · ${l.length} stories · ${l.length ? `${yr(l[0].year)}–${yr(l[l.length - 1].year)}` : ""}</small><b>${esc(c.title)}</b><span>${esc(c.teaser)}</span></span></a>`; }).join("");
    FB.showPage(`<header class="pg-hero"><div class="wrap"><div class="eyebrow">Radical cities</div><h1 id="s-title">Radical cities</h1>
        <p class="teaser">Some cities have seen rebellion again and again. Each city page gathers its stories on a timeline, with a walking route past the places where they happened, things to visit today, and notes for teachers. Walking times and locations are only a guide.</p></div></header>
      <div class="pg-body"><div class="wrap"><section class="pg-sec"><div class="ns-cards">${cards}</div></section>
        <section class="pg-sec"><p class="cy-more">More cities will be added as the atlas grows. <a href="#contact">Suggest a city, or a walk</a>.</p></section></div></div>`, "Radical cities");
    return true;
  };

  /* ---------- one city ---------- */
  FB.routes.city = id => {
    const c = CITIES.find(x => x.id === id); if (!c) return FB.routes.cities();
    const list = LIST.get(c.id), h = heroKey(c), pre = "cy-" + c.id;
    const deep = Object.values(window.DEEP || {}).filter(D => D.id === c.id);
    const cslug = FB.countrySlug ? FB.countrySlug(c.country) : "";
    const walks = (c.walks || []).map((w, wi) => `<section class="pg-sec cy-walk" id="cy-walk-${wi}"><h2>Walk${c.walks.length > 1 ? " " + (wi + 1) : ""}: ${esc(w.title)}</h2>
        <p class="cy-meta">${esc(w.dist)} · ${esc(w.time)} · <a href="${gdir(w.stops)}" target="_blank" rel="noopener">Open the route in Google Maps ↗</a></p>
        <div class="cy-wgrid"><div class="cy-mapcol"><div class="cy-smap" data-w="${wi}" role="region" aria-label="Street map of the walk: ${esc(w.title)}"></div>${plan(w, list)}
          <p class="cy-plnote cy-smnote">Numbered pins are the stops; grey dots are other stories nearby. Tap a pin for details. Map data © OpenStreetMap contributors.</p></div>
          <ol class="cy-stops">${w.stops.map((s, i) => { const e = byId[s.story];
            return `<li><span class="cy-num">${i + 1}</span><div><b>${esc(s.name)}</b><p>${esc(s.note)}</p>
              <p class="cy-links">${e ? `<a href="#${e.id}">${esc(e.title)} →</a>` : ""}<a href="${osm(s.lat, s.lon)}" target="_blank" rel="noopener">Map ↗</a></p></div></li>`; }).join("")}</ol></div>
        <p class="cy-indic"><b>Please note:</b> walking times, distances and the locations of stops are only indicative. Check the route, opening times and access before you set out, and take care on busy roads.</p>
        <div class="pg-btns cy-print"><button type="button" class="btn-ghost" data-print>Print this walk</button></div></section>`).join("");
    const visit = (c.visit || []).length ? `<section class="pg-sec"><h2>Places to visit today</h2><div class="cy-visit">${c.visit.map(v => { const e = byId[v.story];
        return `<div class="cy-vcard"><b>${esc(v.name)}</b><p>${esc(v.note)}</p><p class="cy-links">${e ? `<a href="#${e.id}">${esc(e.title)} →</a>` : ""}${v.url ? `<a href="${v.url}" target="_blank" rel="noopener">Website ↗</a>` : ""}</p></div>`; }).join("")}</div>
        <p class="cy-small">Opening times and access change; check before you go.</p></section>` : "";
    FB.showPage(`<header class="pg-hero ns-hero" ${h ? `style="--hero:url('${img(h, 1400)}')"` : ""}><div class="wrap">
        <div class="eyebrow"><a href="#cities" class="bh-crumb">Radical cities</a> · ${esc(c.country)} · ${list.length} stories</div>
        <h1 id="s-title">${cityFlag(c, "hero-flag")}${esc(c.title)}</h1>
        <p class="teaser">${esc(c.teaser)}</p>
        <div class="pg-btns"><button type="button" class="btn-play" id="cy-map">Show on the map →</button>${(c.walks || []).length ? `<button type="button" class="btn-ghost" id="cy-gowalk">The walk ↓</button>` : ""}</div>
      </div></header>
      <div class="pg-body"><div class="wrap">
        <section class="pg-sec ns-intro"><div class="prose">${fn(c.intro, pre)}</div></section>
        <section class="pg-sec"><h2>${list.length} stories, ${yr(list[0].year)} to ${yr(list[list.length - 1].year)}</h2>${timeline(list)}
          <div class="ns-chips">${list.map(chip).join("")}</div></section>
        ${walks}
        ${visit}
        ${c.teach ? `<section class="pg-sec"><div class="tch-box cy-teach"><h2>For teachers</h2><p>${esc(c.teach)}</p><p><a href="#teach">Using From Below in the classroom →</a></p></div></section>` : ""}
        <section class="pg-sec"><h2>More on ${esc(c.name)}</h2><div class="ct-related">
          ${cslug ? `<button type="button" class="ex-link ct-rel" data-go="country/${cslug}"><small>Country</small><b>${esc(c.country)} from below</b></button>` : ""}
          ${deep.map(D => `<button type="button" class="ex-link ct-rel" data-go="deep/${D.id}"><small>Deep dive</small><b>${esc(D.title)}</b></button>`).join("")}
          <button type="button" class="ex-link ct-rel" data-go="cities"><small>Radical cities</small><b>All the cities</b></button></div></section>
        ${(c.sources || []).length ? `<section class="pg-sec"><div class="sources"><h3>Sources for this page</h3><ol>${c.sources.map(([t, u], i) => `<li id="${pre}-${i + 1}">${esc(t)}${u ? ` <a href="${u}" target="_blank" rel="noopener">Link ↗</a>` : ""}</li>`).join("")}</ol></div>
          <p class="ns-note">Written on 7 December 2026. Facts about the events come from the stories, each with its own sources; the places and walks from the sources above. <a href="#method">How we write and check</a>.</p></section>` : ""}
      </div></div>`, c.title);
    const vc = FB.vc;
    vc.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));
    vc.querySelector("#cy-map").onclick = () => FB.showOnMap({ kind: "City", title: c.title, seq: list.map(e => e.id) });
    const gw = vc.querySelector("#cy-gowalk"); if (gw) gw.onclick = () => FB.scrollToEl(vc.querySelector("#cy-walk-0"), 80);
    vc.querySelectorAll("[data-print]").forEach(b => b.onclick = () => window.print());
    streetMaps(c, list, vc);
    vc.querySelectorAll("a[data-src]").forEach(a => a.onclick = ev => { ev.preventDefault(); const li = document.getElementById(a.dataset.src); if (li) FB.scrollToEl(li, 160); });
    return true;
  };

  /* ---------- a band on each story page in a city ---------- */
  const prevAfter = FB.hooks.afterStory;
  FB.hooks.afterStory = (e, vc) => {
    if (prevAfter) prevAfter(e, vc);
    const c = cityOf(e); if (!c) return;
    const k = LIST.get(c.id).length;
    const html = `<a class="ct-band cy-band" href="#city/${c.id}"><small>Radical cities</small><b>Part of ${esc(c.title)}: ${k} stories and a walk →</b></a>`;
    const after = vc.querySelector(".ct-bandwrap") || vc.querySelector(".s-tools");
    if (after) after.insertAdjacentHTML("afterend", `<div class="ct-bandwrap cy-bandwrap"><div class="wrap">${html}</div></div>`);
  };
  FB.cityOf = cityOf;
  FB.cityFlag = cityFlag;
  FB.cityHero = c => heroKey(c);
  FB.cityStories = id => LIST.get(id) || [];
})();
