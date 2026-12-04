/* From Below — print-shop touches: the fly-posted quote wall, ink stamps, placards,
   the poster maker and the protest passport. Plain JavaScript, no build step. */
(function () {
  "use strict";
  const FB = window.FB; if (!FB) return;
  const { EVENTS, byId, THEMES, MEDIA, esc, yr, go, fileUrl } = FB;
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem("fb-" + k)); } catch (_) { return null; } },
    set(k, v) { try { localStorage.setItem("fb-" + k, JSON.stringify(v)); } catch (_) { } }
  };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // a steady pseudo-random number from a string, so a stamp always sits at the same angle
  const seed = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return ((h >>> 0) % 1000) / 1000; };
  const shortDate = s => { const d = /^\d{4}-\d{2}-\d{2}/.test(String(s || "")) ? new Date(s) : NaN; return isNaN(d) ? String(s || "") : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }).toUpperCase(); };
  const ready = window.FB_FULL || Promise.resolve();

  /* ---------- regions, for the passport ---------- */
  const REGION_OF = {};
  const R = {
    "Africa": "Algeria Angola Benin Botswana Burkina_Faso Burundi Cameroon Central_African_Republic Chad Congo DR_Congo Côte_d'Ivoire Djibouti Egypt Equatorial_Guinea Eritrea Eswatini Ethiopia Gabon Gambia Ghana Guinea Guinea-Bissau Kenya Lesotho Liberia Libya Madagascar Malawi Mali Mauritania Mauritius Morocco Mozambique Namibia Niger Nigeria Rwanda Senegal Sierra_Leone Somalia Somaliland South_Africa South_Sudan Sudan Tanzania Togo Tunisia Uganda Western_Sahara Zambia Zimbabwe",
    "The Americas": "Argentina Bahamas Barbados Belize Bolivia Brazil Canada Chile Colombia Costa_Rica Cuba Curaçao Dominican_Republic Ecuador El_Salvador Greenland Guadeloupe Guatemala Guyana Haiti Honduras Jamaica Martinique Mexico Nicaragua Panama Paraguay Peru Puerto_Rico Suriname Trinidad_and_Tobago United_States Uruguay Venezuela",
    "Europe": "Albania Austria Belarus Belgium Bosnia_and_Herzegovina Bulgaria Croatia Cyprus Czechia Denmark Estonia Finland France Germany Greece Hungary Iceland Ireland Italy Kosovo Latvia Lithuania Luxembourg Malta Moldova Montenegro Netherlands North_Macedonia Norway Poland Portugal Romania Russia Serbia Slovakia Slovenia Spain Sweden Switzerland Ukraine United_Kingdom",
    "The Middle East": "Bahrain Iran Iraq Israel Jordan Kuwait Lebanon Oman Palestine Qatar Saudi_Arabia Syria Turkey United_Arab_Emirates Yemen",
    "Asia": "Afghanistan Armenia Azerbaijan Bangladesh Bhutan Brunei Cambodia China Georgia India Indonesia Japan Kazakhstan Kyrgyzstan Laos Malaysia Maldives Mongolia Myanmar Nepal North_Korea Pakistan Philippines Singapore South_Korea Sri_Lanka Taiwan Tajikistan Thailand Timor-Leste Turkmenistan Uzbekistan Vietnam",
    "Oceania": "Australia Fiji French_Polynesia Marshall_Islands New_Caledonia New_Zealand Papua_New_Guinea Samoa Solomon_Islands Tonga Vanuatu"
  };
  Object.entries(R).forEach(([r, list]) => list.split(" ").forEach(c => { REGION_OF[c.replace(/_/g, " ")] = r; }));
  const regionOf = e => REGION_OF[e.country] || (e.lon < -25 ? "The Americas" : e.lon > 110 && e.lat < 0 ? "Oceania" : "Europe");
  FB.regionOf = regionOf;

  /* ---------- 1. the fly-posted quote wall ---------- */
  const wall = document.getElementById("ex-wall");
  // the wall is for voices from below, so leave out rulers, officials and the forces sent against them
  const OFFICIAL = /\b(king|queen|emperor|empress|tsar|sultan|shah|president|prime minister|minister|governor|general|colonel|captain|officer|commander|magistrate|judge|police|army|official|government|ruling|objecting|party leader|secretary of state|viceroy|chancellor|tagline|regime|mayor|ambassador|senator|commissioner|owner|employer|company|chairman|television|ministry|spokesman|spokeswoman|spokesperson|representative|authorities|council|congressman|state media|newspaper editorial|editorial)\b/i;
  function buildWall() {
    if (!wall) return;
    const all = [];
    EVENTS.forEach(e => (e.voices || []).forEach(v => { const q = String(v.q || "").trim(); if (q.length >= 30 && q.length <= 170 && !OFFICIAL.test(v.who || "")) all.push({ e, v, q }); }));
    if (!all.length) { document.getElementById("exb-wall").hidden = true; return; }
    // no more than one quotation from any story, and a spread of themes
    const seen = new Set(), chosen = [];
    for (const x of shuffle(all)) { if (seen.has(x.e.id)) continue; seen.add(x.e.id); chosen.push(x); if (chosen.length === 9) break; }
    const STY = ["p-red", "p-ink", "p-paper", "p-paper", "p-red", "p-yel", "p-paper", "p-ink", "p-paper"];
    wall.innerHTML = chosen.map((x, i) => {
      const r = (seed(x.e.id) - 0.5) * 5;
      const big = x.q.length < 70 ? " p-big" : x.q.length > 130 ? " p-small" : "";
      return `<button type="button" class="poster ${STY[i % STY.length]}${big}" data-go="${x.e.id}" style="--r:${r.toFixed(2)}deg;--d:${i * 70}ms">
        <span class="p-tape" aria-hidden="true"></span>
        <q>${esc(x.q)}</q>
        <span class="p-who">${esc(x.v.who || "")}</span>
        <span class="p-st">${esc(x.e.title)} · ${yr(x.e.year)} →</span>
      </button>`;
    }).join("");
    wall.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));
    wall.classList.add("pasted");
  }
  if (wall) {
    const more = document.getElementById("wall-more");
    if (more) more.onclick = () => { wall.classList.remove("pasted"); setTimeout(buildWall, 180); };
    ready.then(buildWall);
  }

  /* ---------- 2. placards: "I'm feeling radical" holds one up on the way ---------- */
  const MOM = Object.fromEntries((window.MOMENTS || []).map(m => [m.id, m]));
  const THR = Object.fromEntries((window.THREADS || []).map(t => [t.id, t]));
  const TXT = Object.fromEntries((window.TEXTS || []).map(t => [t.id, t]));
  function destLabel(dest) {
    const [k, id] = dest.includes("/") ? dest.split("/") : ["story", dest];
    if (k === "story" && byId[id]) return ["A story", byId[id].title, `${byId[id].place} · ${yr(byId[id].year)}`];
    if (k === "moment" && MOM[id]) return ["A moment", MOM[id].title, MOM[id].years || ""];
    if (k === "thread" && THR[id]) return ["A thread", THR[id].title, ""];
    if (k === "text" && TXT[id]) return ["From the Library", TXT[id].title, TXT[id].author || ""];
    const D = (window.DEEP || {})[id]; if (k === "deep" && D) return ["A deep dive", D.title, D.years || ""];
    return ["Somewhere radical", "", ""];
  }
  FB.placardGo = dest => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const [k, t, s] = destLabel(dest);
    let o = document.getElementById("placard-go");
    if (!o) { o = document.createElement("div"); o.id = "placard-go"; o.setAttribute("role", "status"); document.body.appendChild(o); }
    o.innerHTML = `<div class="placard"><small>${esc(k)}</small><b>${esc(t)}</b>${s ? `<span>${esc(s)}</span>` : ""}</div><i class="placard-stick" aria-hidden="true"></i>`;
    o.className = "show";
    setTimeout(() => { go(dest); }, reduce ? 300 : 1050);
    setTimeout(() => { o.className = "out"; }, reduce ? 400 : 1250);
    setTimeout(() => { o.className = ""; }, reduce ? 500 : 1700);
  };

  /* ---------- 3. ink stamps on story pages, the passport and the poster ---------- */
  const prevAfter = FB.hooks.afterStory;
  FB.hooks.afterStory = (e, vc) => {
    if (prevAfter) prevAfter(e, vc);
    const hero = vc.querySelector(".s-hero .wrap");
    if (hero) {
      const host = hero.querySelector("figure .ph") || hero.firstElementChild;
      const stamps = [];
      if (e.ongoing) stamps.push(`<span class="ink-stamp st-live" aria-hidden="true" style="--r:${(-8 + seed(e.id) * 6).toFixed(1)}deg"><b>Still unfolding</b><small>Last reviewed ${esc(shortDate(e.ongoing.asOf || e.checked))}</small></span>`);
      else if (e.checked) stamps.push(`<span class="ink-stamp" aria-hidden="true" style="--r:${(-12 + seed(e.id) * 9).toFixed(1)}deg"><small>Facts</small><b>Checked</b><small>${esc(shortDate(e.checked))}</small></span>`);
      if (host && stamps.length) { host.classList.add("has-stamp"); host.insertAdjacentHTML("beforeend", stamps.join("")); }
    }
    // tools: make a poster; the passport
    const left = vc.querySelector(".s-tools .st-left");
    if (left && !left.querySelector(".st-poster")) {
      left.insertAdjacentHTML("beforeend", `<button type="button" class="st-btn st-poster">🪧 Make a poster</button><button type="button" class="st-btn st-zine">📄 Fold a zine</button>`);
      left.querySelector(".st-poster").onclick = () => posterDialog(e);
      const z = left.querySelector(".st-zine"); if (FB.zine) z.onclick = () => FB.zine(e); else z.remove();
    }
    stampPassport(e);
  };

  /* ---------- 4. the protest passport ---------- */
  function visited() { return store.get("passport") || {}; }
  function stampPassport(e) {
    const v = visited(); if (v[e.id]) return;
    const before = new Set(Object.keys(v).map(id => byId[id] && byId[id].country).filter(Boolean));
    v[e.id] = new Date().toISOString().slice(0, 10); store.set("passport", v);
    const n = Object.keys(v).length;
    if (!before.has(e.country)) setTimeout(() => { FB.toast(`<span class="toast-stamp">🛂</span> New passport stamp: <b>${esc(e.country)}</b> — ${n} ${n === 1 ? "story" : "stories"} visited. <a href="#passport">See your passport</a>`); clearTimeout(stampPassport.t); stampPassport.t = setTimeout(() => { const t = document.getElementById("toast"); if (t) t.classList.remove("show"); }, 6000); }, 900);
  }
  const ICON = t => `<svg class="ic" aria-hidden="true"><use href="#ic-${t}"/></svg>`;
  FB.routes.passport = () => {
    const v = visited(), ids = Object.keys(v).filter(id => byId[id]);
    const got = ids.map(id => byId[id]);
    const countries = new Set(got.map(e => e.country));
    const regions = Object.keys(R);
    const regionStories = r => EVENTS.filter(e => regionOf(e) === r);
    const stamp = e => { const r = (seed(e.id + "s") - 0.5) * 22, sh = ["round", "rect", "oval"][Math.floor(seed(e.id + "k") * 3)];
      return `<button type="button" class="pp-stamp sh-${sh} t-${e.theme}" data-go="${e.id}" style="--r:${r.toFixed(1)}deg" title="${esc(e.title)}"><small>${esc(e.country)}</small>${ICON(e.theme)}<b>${yr(e.year)}</b><span>${esc(v[e.id])}</span></button>`; };
    const themeRow = Object.keys(THEMES).map(t => { const all = EVENTS.filter(e => e.theme === t).length, n = got.filter(e => e.theme === t).length;
      return `<div class="pp-th t-${t}"><span class="pp-thi">${ICON(t)}</span><span class="pp-tht"><b>${esc(THEMES[t])}</b><i style="--p:${all ? n / all * 100 : 0}%"></i></span><small>${n}/${all}</small></div>`; }).join("");
    const pages = regions.map(r => {
      const all = regionStories(r), mine = got.filter(e => regionOf(e) === r).sort((a, b) => (a.year || 0) - (b.year || 0));
      const left = all.filter(e => !v[e.id]);
      return `<section class="pp-page"><header><h2>${esc(r)}</h2><span>${mine.length} of ${all.length} stories · ${new Set(mine.map(e => e.country)).size} of ${new Set(all.map(e => e.country)).size} countries</span></header>
        <div class="pp-stamps">${mine.map(stamp).join("") || `<p class="pp-blank">No stamps yet.</p>`}
        ${left.length ? `<button type="button" class="pp-next" data-region="${esc(r)}">＋ Visit somewhere new in ${esc(r)}</button>` : `<p class="pp-blank">Every story here visited!</p>`}</div></section>`;
    }).join("");
    FB.showPage(`<header class="pg-hero pp-hero"><div class="wrap">
        <div class="eyebrow">Your protest passport</div>
        <h1 id="s-title" class="placard-h">${ids.length ? `${ids.length} ${ids.length === 1 ? "story" : "stories"}, ${countries.size} ${countries.size === 1 ? "country" : "countries"}` : "An empty passport"}</h1>
        <p class="teaser">Every story you open earns a stamp. Fill the pages, region by region, and see which parts of the world's radical history you have still to visit. ${EVENTS.length} stories in ${new Set(EVENTS.map(e => e.country)).size} countries to collect.</p>
      </div></header>
      <div class="pg-body"><div class="wrap">
        <div class="pp-themes"><h2>By theme</h2><div class="pp-thgrid">${themeRow}</div></div>
        <div class="pp-pages">${pages}</div>
        <p class="pp-note">Your passport is kept only in this browser, on this device. Nothing is sent anywhere. ${ids.length ? `<button type="button" class="pp-clear">Start a new passport</button>` : ""}</p>
      </div></div>`, "Your protest passport");
    FB.vc.querySelectorAll(".pp-next").forEach(b => b.onclick = () => { const left = EVENTS.filter(e => regionOf(e) === b.dataset.region && !v[e.id]); if (left.length) (FB.placardGo || go)(pick(left).id); });
    const c = FB.vc.querySelector(".pp-clear"); if (c) c.onclick = () => { if (confirm("Clear every stamp and start a new passport?")) { store.set("passport", {}); FB.routes.passport(); } };
    return true;
  };

  /* ---------- 5. the poster maker ---------- */
  function loadImg(src) {
    return new Promise(res => { if (!src) return res(null); const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  }
  function wrapLines(ctx, text, maxW) {
    const words = String(text).split(/\s+/), lines = []; let line = "";
    words.forEach(w => { const t = line ? line + " " + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
    if (line) lines.push(line); return lines;
  }
  // a halftone of the picture: dots of ink whose size follows how dark each patch is
  function halftone(ctx, im, x, y, w, h, ink, step) {
    const c = document.createElement("canvas"), cols = Math.ceil(w / step), rows = Math.ceil(h / step);
    c.width = cols; c.height = rows; const g = c.getContext("2d");
    const s = Math.max(cols / im.width, rows / im.height), dw = im.width * s, dh = im.height * s;
    g.drawImage(im, (cols - dw) / 2, (rows - dh) / 2, dw, dh);
    let px; try { px = g.getImageData(0, 0, cols, rows).data; } catch (_) { return false; }
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = ink;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const k = (j * cols + i) * 4, lum = (0.299 * px[k] + 0.587 * px[k + 1] + 0.114 * px[k + 2]) / 255;
      const r = (1 - lum) ** 0.9 * step * 0.62; if (r < 0.4) continue;
      const ox = j % 2 ? step / 2 : 0;
      ctx.beginPath(); ctx.arc(x + i * step + step / 2 + ox, y + j * step + step / 2, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore(); return true;
  }
  const COL = { red: "#B5432F", deep: "#5E2117", paper: "#F4EDE2", ink: "#141110" };
  async function drawPoster(e, style) {
    const W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    try { await Promise.all([document.fonts.load("900 80px Archivo"), document.fonts.load("italic 40px Newsreader"), document.fonts.load("700 30px Inter")]); } catch (_) { }
    const dark = style === "red";
    const bgc = dark ? COL.red : COL.paper, fg = dark ? "#fff" : COL.ink, acc = dark ? "#FFD7C9" : COL.red, dotInk = dark ? COL.deep : COL.red;
    ctx.fillStyle = bgc; ctx.fillRect(0, 0, W, H);
    // paper grain
    for (let i = 0; i < 9000; i++) { ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.035})`; ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2); }
    const M = 70;
    // masthead
    ctx.fillStyle = fg; ctx.font = "900 34px Archivo, Arial, sans-serif"; ctx.textBaseline = "alphabetic";
    ctx.fillText("FROM BELOW", M, M + 30);
    ctx.font = "700 20px Inter, Arial, sans-serif"; ctx.fillStyle = acc; ctx.textAlign = "right";
    ctx.fillText(String(THEMES[e.theme] || "").toUpperCase(), W - M, M + 28); ctx.textAlign = "left";
    ctx.fillStyle = fg; ctx.fillRect(M, M + 50, W - 2 * M, 5);
    // the picture, as a halftone
    const hm = MEDIA[e.hero], im = hm ? await loadImg(fileUrl(hm.f, 900)) : null;
    const iy = M + 80, ih = 520;
    let drew = false;
    if (im) { ctx.fillStyle = dark ? "rgba(255,255,255,.1)" : "rgba(181,67,47,.08)"; ctx.fillRect(M, iy, W - 2 * M, ih); drew = halftone(ctx, im, M, iy, W - 2 * M, ih, dotInk, 9); }
    if (!drew) { ctx.fillStyle = dark ? "rgba(255,255,255,.12)" : "rgba(181,67,47,.12)"; ctx.fillRect(M, iy, W - 2 * M, ih);
      ctx.fillStyle = dotInk; for (let j = 0; j < ih; j += 18) for (let i = 0; i < W - 2 * M; i += 18) { ctx.beginPath(); ctx.arc(M + i + 9, iy + j + 9, 2 + 4 * (i / (W - 2 * M)), 0, 7); ctx.fill(); } }
    let y = iy + ih + 64;
    ctx.fillStyle = acc; ctx.font = "800 24px Inter, Arial, sans-serif";
    const meta = `${e.place} · ${e.date}`.toUpperCase();
    ctx.fillText(meta.length > 70 ? meta.slice(0, 68) + "…" : meta, M, y);
    // the title, as large as fits in four lines
    let fs = 96, lines;
    do { ctx.font = `900 ${fs}px Archivo, Arial, sans-serif`; lines = wrapLines(ctx, e.title, W - 2 * M); fs -= 4; } while ((lines.length > 3 || lines.length * fs > 300) && fs > 44);
    fs += 4; y += 18;
    ctx.fillStyle = fg; lines.forEach(l => { y += fs * 0.95; ctx.fillText(l, M, y); });
    // a voice from the time, or the teaser
    const voice = (e.voices || []).find(v => v.q && v.q.length <= 160);
    const q = voice ? `“${voice.q}”` : e.teaser;
    y += 50; let qs = q.length < 60 ? 46 : q.length < 110 ? 38 : 34;
    do { ctx.font = `italic ${qs}px Newsreader, Georgia, serif`; lines = wrapLines(ctx, q, W - 2 * M - 30); qs -= 2; } while (y + lines.length * qs * 1.25 > H - 150 && qs > 22);
    qs += 2;
    ctx.fillStyle = acc; ctx.fillRect(M, y - qs + 4, 6, lines.length * qs * 1.25);
    ctx.fillStyle = fg; lines.forEach((l, i) => ctx.fillText(l, M + 28, y + i * qs * 1.25));
    y += lines.length * qs * 1.25;
    if (voice) { ctx.font = "700 21px Inter, Arial, sans-serif"; ctx.fillStyle = acc; const w = wrapLines(ctx, "— " + (voice.who || ""), W - 2 * M - 30)[0]; ctx.fillText(w, M + 28, y + 8); y += 40;
      // room to spare: add the teaser underneath
      ctx.font = "500 25px Inter, Arial, sans-serif"; const tl = wrapLines(ctx, e.teaser, W - 2 * M);
      let ty = y + 34; const room = H - M - 80 - ty, n = Math.min(tl.length, Math.floor(room / 34));
      if (n >= 2) { ctx.fillStyle = fg; ctx.globalAlpha = .82; tl.slice(0, n).forEach((l, i) => ctx.fillText(i === n - 1 && n < tl.length ? l.replace(/\s+\S*$/, "") + "…" : l, M, ty + i * 34)); ctx.globalAlpha = 1; } }
    // foot
    ctx.fillStyle = fg; ctx.fillRect(M, H - M - 48, W - 2 * M, 3);
    ctx.font = "700 22px Inter, Arial, sans-serif"; ctx.fillText("frombelow.world", M, H - M);
    ctx.textAlign = "right"; ctx.fillStyle = acc; ctx.fillText("History, from below.", W - M, H - M); ctx.textAlign = "left";
    return { canvas: c, pictured: drew, credit: hm ? `${hm.by || ""}${hm.lic ? ", " + hm.lic : ""}` : "" };
  }
  function posterDialog(e) {
    let d = document.getElementById("poster-dlg");
    if (!d) { d = document.createElement("dialog"); d.id = "poster-dlg"; d.className = "poster-dlg"; document.body.appendChild(d); }
    d.innerHTML = `<div class="pd-in"><div class="pd-prev"><div class="pd-wait">Printing…</div></div>
      <div class="pd-side"><button type="button" class="ps-lb-x pd-x" aria-label="Close">✕</button>
        <h2>Make a poster</h2><p>A printable poster of this story, with its picture turned into a halftone print. Good for a classroom wall, or for sharing.</p>
        <div class="pd-styles" role="group" aria-label="Colours"><button type="button" data-s="paper" aria-pressed="true">Paper</button><button type="button" data-s="red" aria-pressed="false">Red</button></div>
        <a class="btn-play pd-dl" download="from-below-${e.id}.png" href="#" aria-disabled="true">⬇ Download the poster</a>
        <button type="button" class="st-btn pd-print">🖨 Print it</button>
        <p class="pd-credit"></p></div></div>`;
    const prev = d.querySelector(".pd-prev"), dl = d.querySelector(".pd-dl"), cr = d.querySelector(".pd-credit");
    let url = null;
    const render = async s => {
      prev.innerHTML = `<div class="pd-wait">Printing…</div>`;
      const { canvas, pictured, credit } = await drawPoster(e, s);
      canvas.className = "pd-canvas"; prev.innerHTML = ""; prev.appendChild(canvas);
      canvas.toBlob(b => { if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(b); dl.href = url; dl.removeAttribute("aria-disabled"); });
      cr.textContent = pictured && credit ? `Picture: ${credit}. Please keep this credit if you share the poster.` : (MEDIA[e.hero] ? "The picture could not be loaded here, so the poster uses a pattern instead." : "");
    };
    d.querySelectorAll(".pd-styles button").forEach(b => b.onclick = () => { d.querySelectorAll(".pd-styles button").forEach(x => x.setAttribute("aria-pressed", x === b)); render(b.dataset.s); });
    d.querySelector(".pd-x").onclick = () => d.close();
    d.querySelector(".pd-print").onclick = () => {
      const cv = prev.querySelector("canvas"); if (!cv) return;
      const w = window.open("", "_blank"); if (!w) return;
      w.document.write(`<title>${esc(e.title)} — poster</title><style>@page{size:A4 portrait;margin:0}body{margin:0;display:flex;align-items:center;justify-content:center;height:100vh}img{max-width:100%;max-height:100vh}</style><img src="${cv.toDataURL("image/png")}" onload="setTimeout(function(){print()},200)">`);
      w.document.close();
    };
    d.addEventListener("click", ev => { if (ev.target === d) d.close(); });
    d.showModal(); render("paper");
  }

  /* ---------- 6. fold-up zine: one A4 sheet, eight little pages ---------- */
  const plain = html => { const d = document.createElement("div"); d.innerHTML = String(html || "").replace(/\[(\d+)\]/g, ""); d.querySelectorAll("sup").forEach(x => x.remove()); return d.textContent.replace(/\s+/g, " ").trim(); };
  const cut = (t, n) => { if (t.length <= n) return t; const s = t.slice(0, n), i = Math.max(s.lastIndexOf(". "), s.lastIndexOf("? "), s.lastIndexOf("! ")); return (i > n * 0.5 ? s.slice(0, i + 1) : s.replace(/\s+\S*$/, "") + "…"); };
  const paras = (html, n) => { const d = document.createElement("div"); d.innerHTML = String(html || "").replace(/\[(\d+)\]/g, ""); const ps = [...d.querySelectorAll("p, li")].map(x => x.textContent.replace(/\s+/g, " ").trim()).filter(Boolean); const out = []; let used = 0;
    for (const p of (ps.length ? ps : [plain(html)])) { if (used >= n) break; const t = cut(p, n - used); out.push(t); used += t.length + 40; if (t.endsWith("…")) break; } return out.map(t => `<p>${esc(t)}</p>`).join(""); };
  FB.zine = e => {
    const hm = MEDIA[e.hero], img = hm ? fileUrl(hm.f, 800) : "";
    const url = `frombelow.world/#${e.id}`;
    const pg = (n, cls, inner) => `<section class="zp zp${n} ${cls || ""}"><div class="zp-in">${inner}</div><span class="zp-n">${n === 1 || n === 8 ? "" : n}</span></section>`;
    const P = {
      1: pg(1, "z-cover", `<div class="z-mast">FROM BELOW</div>${img ? `<div class="z-img" style="background-image:url('${img}')"></div>` : `<div class="z-img z-noimg"></div>`}<h1>${esc(e.title)}</h1><p class="z-meta">${esc(e.place)}<br>${esc(e.date)}</p>`),
      2: pg(2, "", `<h2>The background</h2>${paras(e.background, 760)}`),
      3: pg(3, "", `<h2>Who was there</h2><ul class="z-people">${(e.people || []).slice(0, 5).map(p => `<li><b>${esc(plain(p.n))}</b> ${esc(cut(plain(p.r), 150))}</li>`).join("")}</ul>${(e.voices || []).find(v => v.q.length < 170) ? (v => `<blockquote>“${esc(v.q)}”<cite>${esc(v.who)}</cite></blockquote>`)((e.voices || []).find(v => v.q.length < 170)) : ""}`),
      4: pg(4, "", `<h2>What happened</h2>${paras(e.happened, 820)}`),
      5: pg(5, "", `<h2>What happened next</h2>${paras(e.next, 760)}`),
      6: pg(6, "z-why", `<h2>Why it matters</h2>${paras(e.why, 700)}`),
      7: pg(7, "", `<h2>Questions to talk about</h2><ol class="z-q">${(e.questions || []).slice(0, 4).map(q => `<li>${esc(plain(q))}</li>`).join("")}</ol>`),
      8: pg(8, "z-back", `<div class="z-mast">FROM BELOW</div><p class="z-big">History,<br>from below.</p><p>This zine is a short version of the full story, with every source and footnote, at:</p><p class="z-url">${esc(url)}</p><p class="z-small">Text: From Below, CC BY-SA 4.0.${hm ? ` Picture: ${esc(hm.by || "")}${hm.lic ? ", " + esc(hm.lic) : ""}.` : ""} Copy it, fold it, pass it on.</p>`)
    };
    // the standard one-sheet zine: top row upside down (5 4 3 2), bottom row 6 7 8 1
    const sheet = `<div class="z-sheet"><div class="z-row z-top">${P[5]}${P[4]}${P[3]}${P[2]}</div><div class="z-row">${P[6]}${P[7]}${P[8]}${P[1]}</div></div>`;
    const css = `@page{size:A4 landscape;margin:0}*{box-sizing:border-box}html,body{margin:0;background:#ddd;font-family:Inter,"Helvetica Neue",Arial,sans-serif;color:#111}
      .how{max-width:900px;margin:18px auto;padding:14px 18px;background:#fff;border-radius:10px;font-size:14px;line-height:1.5}.how b{font-size:16px}.how ol{margin:6px 0 0;padding-left:20px}.how button{margin-top:8px;font:inherit;font-weight:700;border:0;background:#B5432F;color:#fff;border-radius:999px;padding:8px 18px;cursor:pointer}
      .z-sheet{width:297mm;height:210mm;margin:0 auto 30px;background:#fff;display:flex;flex-direction:column;box-shadow:0 4px 20px rgba(0,0,0,.25)}
      .z-row{flex:1;display:flex}.z-top .zp{transform:rotate(180deg)}
      .zp{flex:1;position:relative;border:0.2mm dashed #ccc;overflow:hidden}.zp-in{position:absolute;inset:6mm 6mm 8mm;overflow:hidden;font-size:7.6pt;line-height:1.38}
      .zp-n{position:absolute;bottom:3mm;left:0;right:0;text-align:center;font-size:7pt;font-weight:700;color:#B5432F}
      h1{font-family:Archivo,"Arial Black",sans-serif;font-weight:900;font-size:19pt;line-height:.95;letter-spacing:-.02em;margin:3mm 0 2mm}
      h2{font-family:Archivo,"Arial Black",sans-serif;font-weight:900;font-size:12pt;line-height:1;margin:0 0 2.5mm;color:#B5432F;text-transform:uppercase;letter-spacing:-.01em;border-bottom:.6mm solid #111;padding-bottom:1.5mm}
      p{margin:0 0 2mm}.z-mast{font-family:Archivo,"Arial Black",sans-serif;font-weight:900;font-size:9pt;letter-spacing:.06em;border-bottom:.8mm solid #111;padding-bottom:1mm}
      .z-cover .zp-in{display:flex;flex-direction:column}.z-img{height:46mm;margin-top:3mm;background:#B5432F center/cover;filter:grayscale(1) contrast(1.35);position:relative}
      .z-img::after{content:"";position:absolute;inset:0;background:radial-gradient(#B5432F 30%,transparent 34%) 0 0/1.4mm 1.4mm;mix-blend-mode:screen;opacity:.55}
      .z-noimg{filter:none;background:repeating-linear-gradient(45deg,#B5432F 0 2mm,#d9705c 2mm 4mm)}
      .z-meta{font-weight:700;color:#B5432F;font-size:8pt;margin-top:auto}
      .z-people{list-style:none;margin:0;padding:0}.z-people li{margin:0 0 1.8mm}.z-people b{display:block}
      blockquote{margin:2.5mm 0 0;padding:2mm 0 0 3mm;border-left:1mm solid #B5432F;font-family:Newsreader,Georgia,serif;font-style:italic;font-size:9pt;line-height:1.25}blockquote cite{display:block;font-style:normal;font-family:Inter,Arial,sans-serif;font-weight:700;font-size:6.8pt;margin-top:1mm;color:#B5432F}
      .z-why{background:#B5432F;color:#fff}.z-why h2{color:#fff;border-color:#fff}.z-why .zp-n{color:#fff}
      .z-q{padding-left:4mm;margin:0}.z-q li{margin:0 0 2.5mm;font-size:8.6pt;font-weight:600}
      .z-back{background:#111;color:#fff}.z-back .z-mast{border-color:#fff}.z-big{font-family:Archivo,"Arial Black",sans-serif;font-weight:900;font-size:20pt;line-height:.95;margin:8mm 0 5mm;color:#ff9b85}
      .z-url{font-weight:800;font-size:9pt;word-break:break-all}.z-small{font-size:6.4pt;opacity:.8;margin-top:6mm}
      @media print{html,body{background:#fff}.how{display:none}.z-sheet{margin:0;box-shadow:none}.zp{border-color:#eee}}`;
    const w = window.open("", "_blank"); if (!w) { FB.toast("Your browser blocked the zine window. Allow pop-ups for this site and try again."); return; }
    w.document.write(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(e.title)} — a From Below zine</title>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@900&family=Inter:wght@400;600;700;800&family=Newsreader:ital@1&display=swap"><style>${css}</style></head><body>
      <div class="how"><b>Fold a zine: ${esc(e.title)}</b><ol><li>Print this page on one sheet of A4, landscape, at 100% (no scaling).</li><li>Fold it in half lengthways, then in half and in half again, and open it out.</li><li>Fold it in half widthways and cut along the middle fold, from the folded edge to the centre only.</li><li>Fold lengthways again, push the ends together so the cut opens into a cross, and fold the pages round into a little book.</li></ol><button onclick="print()">🖨 Print the zine</button></div>
      ${sheet}</body></html>`);
    w.document.close();
  };

  /* ---------- 7. night mode ---------- */
  const nightBtns = document.querySelectorAll(".night-tog");
  const setNight = on => { document.documentElement.classList.toggle("night", on); store.set("night", on); nightBtns.forEach(b => { b.setAttribute("aria-pressed", on); b.firstElementChild.textContent = on ? "☀" : "☾"; b.title = b.ariaLabel = on ? "Day mode" : "Night mode"; }); };
  nightBtns.forEach(b => b.onclick = () => setNight(!document.documentElement.classList.contains("night")));
  setNight(!!store.get("night"));
  FB.posterDialog = posterDialog;
  addEventListener("hashchange", () => document.querySelectorAll("dialog[open]").forEach(d => d.close()));
})();
