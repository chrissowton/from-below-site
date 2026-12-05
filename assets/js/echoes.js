/* From Below — Echoes: two stories, centuries apart, that rhyme.
   Routes: #echoes (all echoes + the guessing game), #echo/<id>. Adds an "echoes" band to story pages. */
(function () {
  "use strict";
  const FB = window.FB; if (!FB) return;
  const { byId, MEDIA, esc, yr, go, fileUrl, badge } = FB;
  const ECH = () => (window.ECHOES || []).filter(x => byId[x.a] && byId[x.b]);
  const img = (e, w) => e && e.hero && MEDIA[e.hero] ? fileUrl(MEDIA[e.hero].f, w).replace(/'/g, "%27") : "";
  const gap = x => { const p = byId[x.a].year || 0, q = byId[x.b].year || 0; return Math.abs(q - p) - (p < 0 && q > 0 ? 1 : 0); }; /* no year 0 */
  const gapTxt = x => { const g = gap(x); return g >= 1000 ? `${g.toLocaleString("en-GB")} years apart` : `${g} years apart`; };
  const half = (e, side) => `<a class="ec-half ec-${side} t-${e.theme}" href="#${e.id}" style="${img(e) ? `background-image:url('${img(e, 900)}')` : ""}">
      <span class="ec-shade"></span><span class="ec-lab"><small>${esc(yr(e.year))} · ${esc(e.place || e.country || "")}</small><b>${esc(e.title)}</b></span></a>`;

  const card = x => { const A = byId[x.a], B = byId[x.b]; return `<a class="ec-card" href="#echo/${x.id}">
      <span class="ec-pair"><span style="${img(A) ? `background-image:url('${img(A, 500)}')` : ""}"></span><span style="${img(B) ? `background-image:url('${img(B, 500)}')` : ""}"></span><i>${esc(String(gap(x)))}<small>years</small></i><b class="ec-mk">${FB.mark("echo", x.id)}</b></span>
      <span class="ec-cbody"><small>${esc(yr(A.year))} ↔ ${esc(yr(B.year))}</small><b>${esc(x.title)}</b><span>${esc(A.title)} · ${esc(B.title)}</span></span></a>`; };

  /* ---------- the guessing game ---------- */
  function game(box) {
    const all = ECH(); if (all.length < 4) { box.hidden = true; return; }
    let score = 0, played = 0, last = null;
    const round = () => {
      let x; do { x = all[Math.floor(Math.random() * all.length)]; } while (x === last && all.length > 1); last = x;
      const A = byId[x.a];
      const others = all.filter(o => o !== x).sort(() => Math.random() - 0.5).slice(0, 3).map(o => byId[o.b]);
      const opts = [byId[x.b], ...others].sort(() => Math.random() - 0.5);
      box.innerHTML = `<div class="eg-head"><small>Guess the echo</small><span class="eg-score">${played ? `${score} / ${played}` : ""}</span></div>
        <div class="eg-q"><span class="eg-img" style="${img(A) ? `background-image:url('${img(A, 500)}')` : ""}"></span>
          <div><small>${esc(yr(A.year))} · ${esc(A.place || "")}</small><b>${esc(A.title)}</b><p>${esc(A.teaser || "")}</p></div></div>
        <p class="eg-ask">Which of these, from much later, rhymes with it?</p>
        <div class="eg-opts">${opts.map(o => `<button type="button" data-id="${o.id}"><small>${esc(yr(o.year))} · ${esc(o.country || o.place || "")}</small><b>${esc(o.title)}</b></button>`).join("")}</div>
        <div class="eg-out" aria-live="polite"></div>`;
      box.querySelectorAll(".eg-opts button").forEach(b => b.onclick = () => {
        if (box.querySelector(".eg-opts.done")) return;
        const ok = b.dataset.id === x.b; played++; if (ok) score++;
        box.querySelector(".eg-opts").classList.add("done");
        box.querySelectorAll(".eg-opts button").forEach(o => { if (o.dataset.id === x.b) o.classList.add("ok"); else if (o === b) o.classList.add("no"); });
        box.querySelector(".eg-score").textContent = `${score} / ${played}`;
        box.querySelector(".eg-out").innerHTML = `<p><b>${ok ? "Yes —" : "Not quite —"} “${esc(x.title)}”.</b> ${esc(x.hook)}</p>
          <div class="eg-btns"><button type="button" class="btn" data-go="echo/${x.id}">See how they rhyme →</button><button type="button" class="btn-ghost eg-next">Another one</button></div>`;
        box.querySelector(".eg-next").onclick = round;
        box.querySelector("[data-go]").onclick = () => go("echo/" + x.id);
      });
    };
    round();
  }

  /* ---------- all echoes ---------- */
  FB.routes.echoes = () => {
    const list = ECH().slice().sort((p, q) => gap(q) - gap(p));
    FB.showPage(`<header class="pg-hero ec-hero-list"><div class="wrap"><div class="eyebrow">Echoes</div><h1 id="s-title">History doesn't repeat. It rhymes.</h1>
        <p class="teaser">Pairs of stories, far apart in time and place, that don't look alike at first — a Roman walk-out and a Swiss women's strike, a tax on fruit in Naples and a vendor's cart in Tunisia. Set side by side, the same patterns show through: what lit the fuse, how people organised, how power answered. And each echo has a point where it breaks.</p></div></header>
      <div class="pg-body"><div class="wrap">
        <section class="pg-sec"><div class="eg" id="eg"></div></section>
        <section class="pg-sec"><h2>${list.length} echoes</h2><div class="ec-cards">${list.map(card).join("")}</div></section>
        <section class="pg-sec"><p class="ec-note">Every line in an echo comes from the two stories' own texts and sources. The pairs are ours: they are a way of looking, not a claim that one event caused the other.</p></section>
      </div></div>`, "Echoes");
    game(FB.vc.querySelector("#eg"));
    return true;
  };

  /* ---------- one echo ---------- */
  FB.routes.echo = id => {
    const all = ECH(), x = all.find(o => o.id === id); if (!x) return FB.routes.echoes();
    const A = byId[x.a], B = byId[x.b], i = all.indexOf(x);
    const prev = all[(i - 1 + all.length) % all.length], next = all[(i + 1) % all.length];
    FB.showPage(`<header class="ec-split">${half(A, "a")}${half(B, "b")}
        <div class="ec-mid"><span class="ec-mkbig">${FB.mark("echo", x.id)}</span><div class="eyebrow"><a href="#echoes" class="bh-crumb">Echoes</a></div><h1 id="s-title">${esc(x.title)}</h1></div></header>
      <div class="ec-years" role="img" aria-label="${esc(gapTxt(x))}"><span class="ec-yA">${esc(yr(A.year))}</span><span class="ec-line"><i></i><b>${esc(gapTxt(x))}</b><i></i></span><span class="ec-yB">${esc(yr(B.year))}</span></div>
      <div class="pg-body"><div class="wrap">
        <section class="pg-sec"><p class="ec-hook">${esc(x.hook)}</p></section>
        <section class="pg-sec"><h2>How they rhyme</h2>
          <div class="ec-rows">
            <div class="ec-row ec-rhead"><span></span><b class="t-${A.theme}">${badge(A.theme)} ${esc(A.title)}</b><b class="t-${B.theme}">${badge(B.theme)} ${esc(B.title)}</b></div>
            ${x.rhymes.map(r => `<div class="ec-row"><span class="ec-k">${esc(r.k)}</span><p data-l="${esc(yr(A.year))}">${esc(r.a)}</p><p data-l="${esc(yr(B.year))}">${esc(r.b)}</p></div>`).join("")}
          </div></section>
        <section class="pg-sec"><aside class="ec-breaks"><b>Where the echo breaks</b><p>${esc(x.breaks)}</p></aside></section>
        <section class="pg-sec ec-acts">
          <button type="button" class="btn" id="ec-map">Show both on the map</button>
          <button type="button" class="btn-ghost" data-go="${A.id}">Read: ${esc(A.title)}</button>
          <button type="button" class="btn-ghost" data-go="${B.id}">Read: ${esc(B.title)}</button>
        </section>
        <nav class="ec-pn"><a href="#echo/${prev.id}"><small>← Previous echo</small><b>${esc(prev.title)}</b></a><a href="#echo/${next.id}"><small>Next echo →</small><b>${esc(next.title)}</b></a></nav>
      </div></div>`, x.title);
    const vc = FB.vc;
    vc.querySelector("#ec-map").onclick = () => FB.showOnMap({ kind: "Echo", title: x.title, seq: [A.id, B.id], arcs: true, link: "echo/" + x.id, dates: { [A.id]: yr(A.year), [B.id]: yr(B.year) } });
    vc.querySelectorAll(".ec-acts [data-go]").forEach(b => b.onclick = () => go(b.dataset.go));
    return true;
  };

  /* ---------- a band on each story that has an echo ---------- */
  const prevAfter = FB.hooks.afterStory;
  FB.hooks.afterStory = (e, vc) => {
    if (prevAfter) prevAfter(e, vc);
    const hits = ECH().filter(x => x.a === e.id || x.b === e.id); if (!hits.length) return;
    const html = hits.map(x => { const o = byId[x.a === e.id ? x.b : x.a]; return `<a class="ec-band" href="#echo/${x.id}"><span class="ec-bico" aria-hidden="true">${FB.mark("echo", x.id) || "≈"}</span><span><small>Echo · ${esc(gapTxt(x))}</small><b>This story rhymes with ${esc(o.title)} (${esc(yr(o.year))}) →</b></span></a>`; }).join("");
    const anchor = vc.querySelector(".ct-bandwrap") || vc.querySelector(".s-tools");
    if (anchor) anchor.insertAdjacentHTML("afterend", `<div class="ec-bandwrap"><div class="wrap">${html}</div></div>`);
  };

  /* ---------- a way in from Explore ---------- */
  const exMore = document.getElementById("ex-more");
  if (exMore && !exMore.querySelector('[data-go="echoes"]')) {
    exMore.insertAdjacentHTML("afterbegin", `<button type="button" class="ex-link" data-go="echoes"><b>≈ Echoes</b><span>Stories centuries apart that rhyme — and a game: guess the echo</span></button>`);
    const b = exMore.querySelector('[data-go="echoes"]'); b.onclick = () => go("echoes");
  }
})();
