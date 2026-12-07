/* From Below — Big questions: "The case against …".
   Routes: #big (all questions), #big/<id> (one question, with the dice). Six charges per question,
   each on one face of a die: roll it, and click the face that lands to go to its story. */
(function () {
  "use strict";
  const FB = window.FB; if (!FB) return;
  const { byId, MEDIA, esc, yr, go, fileUrl } = FB;
  const QS = () => (window.BIGQ || []).filter(q => q.charges.every(c => byId[c.story]));
  const pic = (id, w) => { const e = byId[id]; return e && e.hero && MEDIA[e.hero] ? fileUrl(MEDIA[e.hero].f, w).replace(/'/g, "%27") : ""; };
  const bgs = (id, w) => { const u = pic(id, w); return u ? `background-image:url('${u}')` : ""; };
  const still = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PIPS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  /* turn that brings face n to the front: 1 front, 2 right, 3 back, 4 left, 5 top, 6 bottom */
  const TURN = { 1: [0, 0], 2: [0, -90], 3: [0, -180], 4: [0, 90], 5: [-90, 0], 6: [90, 0] };

  const face = (q, c, n) => `<div class="bq-face bq-f${n}" style="${bgs(c.story, 500)}"><span class="bq-shade"></span>
      <span class="bq-pips" aria-hidden="true">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<i${PIPS[n].includes(i) ? ' class="on"' : ""}></i>`).join("")}</span>
      <b>${esc(c.t)}</b><small>${esc(byId[c.story].title)}</small></div>`;

  const chargeCard = (c, n, open) => { const e = byId[c.story];
    return `<li class="bq-charge${open ? " on" : ""}" id="bq-c${n}"><a class="bq-cimg" href="#${e.id}" style="${bgs(e.id, 400)}" aria-hidden="true" tabindex="-1"></a>
      <div><span class="bq-num">${n}</span><h3>${esc(c.t)}</h3><p>${esc(c.line)}</p>
        <p class="bq-story"><a href="#${e.id}">${esc(e.title)} <small>${esc(yr(e.year))}</small> →</a></p>
        ${c.more && c.more.filter(m => byId[m]).length ? `<p class="bq-more">More stories like this: ${c.more.filter(m => byId[m]).map(m => `<a href="#${m}">${esc(byId[m].title)}</a>`).join(" · ")}</p>` : ""}</div></li>`; };

  function dice(box, q) {
    const cube = box.querySelector(".bq-cube"), out = box.querySelector(".bq-out"), btn = box.querySelector(".bq-roll");
    let cur = 0, x = 0, y = 0, busy = false;
    const show = n => {
      const c = q.charges[n - 1], e = byId[c.story];
      out.innerHTML = `<small>You rolled a ${n}</small><b>${esc(c.t)}</b><p>${esc(c.line)}</p>
        <a class="btn-play" href="#${e.id}">Read the story: ${esc(e.title)} →</a>`;
      cube.setAttribute("aria-label", `Face ${n}: ${c.t}. Go to the story: ${e.title}`);
      document.querySelectorAll(".bq-charge").forEach((li, i) => li.classList.toggle("on", i === n - 1));
    };
    const roll = () => {
      if (busy) return;
      let n; do { n = 1 + Math.floor(Math.random() * 6); } while (n === cur);
      cur = n; const [tx, ty] = TURN[n];
      if (still()) { x = tx; y = ty; cube.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`; show(n); return; }
      /* spin forward two or three whole turns on each axis, then settle on the face */
      const sx = (2 + Math.floor(Math.random() * 2)) * 360, sy = (2 + Math.floor(Math.random() * 2)) * 360;
      x = Math.ceil(x / 360) * 360 + sx + tx; y = Math.ceil(y / 360) * 360 + sy + ty;
      busy = true; box.classList.add("rolling"); out.classList.add("wait");
      cube.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`;
      setTimeout(() => { busy = false; box.classList.remove("rolling"); out.classList.remove("wait"); show(n); }, 1300);
    };
    btn.onclick = roll;
    const open = () => { if (!busy && cur) go(q.charges[cur - 1].story); };
    box.querySelector(".bq-stage").onclick = open;
    cube.onkeydown = ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); open(); } };
    roll();
  }

  FB.routes.big = id => {
    const all = QS();
    if (id) {
      const q = all.find(x => x.id === id); if (!q) return false;
      const others = all.filter(x => x !== q);
      FB.showPage(`<header class="pg-hero bq-hero"><div class="wrap"><div class="eyebrow"><a href="#big">Big questions</a></div><h1 id="s-title">${esc(q.title)}</h1>
          <p class="teaser">${esc(q.teaser)}</p></div></header>
        <div class="pg-body"><div class="wrap">
          <section class="pg-sec bq-play">
            <div class="bq-stage"><div class="bq-cube" role="link" tabindex="0" aria-label="The die">${q.charges.map((c, i) => face(q, c, i + 1)).join("")}</div></div>
            <div class="bq-side"><button type="button" class="btn-play big bq-roll"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/></svg> Roll the die</button>
              <div class="bq-out" aria-live="polite"></div>
              <p class="bq-hint">Click the face that lands to read its story. Every roll gives a new number.</p></div>
          </section>
          <section class="pg-sec"><h2>The six charges</h2><ol class="bq-charges">${q.charges.map((c, i) => chargeCard(c, i + 1)).join("")}</ol></section>
          <section class="pg-sec bq-other"><div class="bq-panel"><h2>${esc(q.defendTitle || "What defenders say")}</h2><p>${esc(q.defend)}</p>
              ${q.defendLinks && q.defendLinks.length ? `<p class="bq-more">Stories to weigh against the charges: ${q.defendLinks.filter(m => byId[m]).map(m => `<a href="#${m}">${esc(byId[m].title)}</a>`).join(" · ")}</p>` : ""}</div>
            <div class="bq-panel"><h2>Where historians disagree</h2><p>${q.historians}</p></div></section>
          <section class="pg-sec bq-ask"><h2>Your turn</h2><p>${esc(q.ask)}</p></section>
          <section class="pg-sec"><p class="ec-note">These pages set out the case critics make, so that it can be tested against the evidence — not the atlas's verdict. Every charge links to a sourced story, and each story has its own debates section.</p>
            ${others.length ? `<p class="bq-next">More big questions: ${others.map(o => `<a href="#big/${o.id}">${esc(o.title)}</a>`).join(" · ")}</p>` : ""}</section>
        </div></div>`, q.title);
      dice(FB.vc.querySelector(".bq-play"), q);
      return true;
    }
    FB.showPage(`<header class="pg-hero bq-hero"><div class="wrap"><div class="eyebrow">Connections</div><h1 id="s-title">Big questions</h1>
        <p class="teaser">What exactly is wrong with colonialism, racism, capitalism, communism — or the state itself? Each page sets out six charges their critics make, each one shown by a real story — then what defenders say and where historians disagree. Roll the die to start anywhere.</p></div></header>
      <div class="pg-body"><div class="wrap"><section class="pg-sec"><div class="bq-cards">${all.map(q => `<a class="bq-card" href="#big/${q.id}">
          <span class="bq-mini">${q.charges.slice(0, 6).map(c => `<span style="${bgs(c.story, 300)}"></span>`).join("")}</span>
          <span class="bq-cbody"><small>Six charges · ${esc(q.short)}</small><b>${esc(q.title)}</b><span>${esc(q.teaser)}</span></span></a>`).join("")}</div></section>
        <section class="pg-sec"><p class="ec-note">These pages set out the case critics make, so that it can be tested against the evidence — not the atlas's verdict.</p></section>
      </div></div>`, "Big questions");
    return true;
  };
  FB.bigQs = QS;
})();
