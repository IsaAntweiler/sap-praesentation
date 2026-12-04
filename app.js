/* SAP – Präsentations-Engine. Eine Inhaltsquelle (content.js), zwei Modi:
   Explore = scrollbare Website, Presentation = 1920×1080-Bühne, skaliert, Schritt-Aufbau, Tastatur, Übersicht. */
(function () {
  "use strict";
  const C = window.SAP_CONTENT;
  // Quellen nach APA 7 (TH Köln, Fakultät 04): Kurzbeleg „Autor (Jahr)“. Gleiches Autor-Jahr-Paar → a, b, c …
  // nach Titel, bei gleichem Titel nach Abrufdatum. Ohne Datum: „o.D.“ bzw. „o.D.-a“.
  const dkey = (d) => String(d || "").split(".").reverse().join("");
  const S = (() => {
    const out = {}, groups = {};
    C.sources.forEach((s) => (groups[s.author + "|" + s.year] ||= []).push(s));
    Object.values(groups).forEach((g) => {
      g.sort((a, b) => a.title.localeCompare(b.title, "de") || dkey(a.accessed).localeCompare(dkey(b.accessed)));
      g.forEach((s, i) => {
        const l = g.length > 1 ? String.fromCharCode(97 + i) : "";
        out[s.id] = { ...s, yr: s.year === "o.D." ? (l ? `o.D.-${l}` : "o.D.") : s.year + l };
      });
    });
    return out;
  })();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // Belege: „id“ oder „id@S. 5“ (Folienliste), im Text [@id] / [@id, S. 5] / [@a; @b] → (SAP, 2026a, S. 5), {@id} → SAP (2026a)
  const parseRef = (r) => { const [id, page] = String(r).trim().replace(/^@/, "").split(/@|,\s*(?=S\.)/); return { s: S[id.trim()], page: page && page.trim() }; };
  const ordY = (q) => (q.year === "o.D." ? "0000" : q.year);
  const byApa = (a, b) => a.author.localeCompare(b.author, "de") || ordY(a).localeCompare(ordY(b)) || a.yr.localeCompare(b.yr);
  const cite = (refs, narrative) => {
    const parts = [];
    [...refs].sort((x, y) => byApa(x.s, y.s)).forEach((r) => {
      const last = parts[parts.length - 1];
      if (last && last.author === (r.s.cite || r.s.author) && !last.page && !r.page) last.yrs.push(r.s.yr);
      else parts.push({ author: r.s.cite || r.s.author, yrs: [r.s.yr], page: r.page });
    });
    const one = (p, sep) => `${esc(p.author)}${sep}${p.yrs.join(", ")}${p.page ? ", " + esc(p.page) : ""}`;
    return narrative ? parts.map((p) => one(p, " (") + ")").join("; ") : "(" + parts.map((p) => one(p, ", ")).join("; ") + ")";
  };
  const refsOf = (x) => x.split(";").map(parseRef).filter((r) => r.s);
  // Textauszeichnung: **fett**, Belege wie oben
  const rich = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/\s?\[(@[^\]]+)\]/g, (m, x) => { const r = refsOf(x); return r.length ? ` <span class="cite">${cite(r)}</span>` : m; })
    .replace(/\s?\[=([^\]]+)\]/g, ' <span class="cite">($1)</span>')
    .replace(/\{(@[^}]+)\}/g, (m, x) => { const r = refsOf(x); return r.length ? cite(r, true) : m; });
  const de = (v, d = 0) => Number(v).toLocaleString("de-DE", { minimumFractionDigits: d, maximumFractionDigits: d });
  const step = (n) => (n ? ` data-step="${n}"` : "");
  const ICON = {
    cart: '<path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    factory: '<path d="M3 21V10l6 4V10l6 4V5h6v16Z"/><path d="M7 17h2M12 17h2M17 17h2"/>',
    truck: '<path d="M2 6h11v10H2zM13 10h5l3 3v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    receipt: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2Z"/><path d="M9 8h6M9 12h6"/>',
  };
  const icon = (k, s = 28) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k] || ""}</svg>`;
  const LOGO = (h = 44) => `<svg class="logo" height="${h}" width="${Math.round(h*92/45)}" viewBox="0 0 92 45" role="img" aria-label="SAP"><defs><linearGradient id="lg${h}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#00B8F1"/><stop offset=".22" stop-color="#06A5E5"/><stop offset=".8" stop-color="#1870C5"/><stop offset="1" stop-color="#1D61BC"/></linearGradient></defs><path d="M0 0h92L47 45H0Z" fill="url(#lg${h})"/><text x="7" y="32" font-family="Inter,Arial" font-weight="800" font-size="27" fill="#fff" letter-spacing="-.5">SAP</text></svg>`;
  // Kurzbelege unten auf der Folie, wie „Quelle: …“ unter Abbildungen im Merkblatt: „Quellen: SAP (2026a, S. 25); SAP (2026b).“
  // Eigene Grafiken (fig: true) nach Merkblatt: „Quelle: Eigene Darstellung in Anlehnung an SAP (2026i, S. 44–47).“
  const srcLine = (ids, fig) => {
    const r = (ids || []).map(parseRef).filter((x) => x.s);
    return r.length ? `<div class="src">${r.length > 1 ? "Quellen" : "Quelle"}: ${fig ? "Eigene Darstellung in Anlehnung an " : ""}${cite(r, true)}.</div>` : "";
  };
  const head = (s) => `<div class="sl-head">${s.eyebrow ? `<div class="eyebrow">${esc(s.eyebrow)}</div>` : ""}<h2 class="h-slide">${rich(s.title)}</h2>${s.lead ? `<p class="lead">${rich(s.lead)}</p>` : ""}</div>`;
  const foot = (s) => `<div class="sl-foot">${srcLine(s.src, s.fig)}</div>`;
  const deep = (s) => (s.deep ? `<details class="deep-dive"><summary>${esc(s.deep.title || "Vertiefung")}</summary><div>${s.deep.html || (s.deep.pts ? `<ul class="pts">${s.deep.pts.map((p) => `<li>${rich(p)}</li>`).join("")}</ul>` : "")}</div></details>` : "");

  // ---------- Renderer je Folientyp: liefern {html, steps, init(el, ctx)} ----------
  const R = {};

  R.hero = (s) => ({
    html: `<canvas class="backbone" data-backbone="hero"></canvas>
      <div class="hero-wrap">
        ${LOGO(54)}
        <div class="eyebrow">${esc(s.eyebrow)}</div>
        <h1 class="h-hero">${rich(s.title)}</h1>
        <p class="lead" style="color:#C9DDF2">${rich(s.lead)}</p>
        <p class="h-sub" style="max-width:30ch">${rich(s.question)}</p>
        <div class="hero-kpis">${s.kpis.map((k) => `<div class="kpi"><div class="v tab" data-count="${k.v}" data-dec="${k.dec || 0}">${esc(k.show)}<small>${esc(k.unit)}</small></div><div class="l">${rich(k.label)}</div></div>`).join("")}</div>
        <div class="explore-only" style="display:flex;gap:14px;flex-wrap:wrap;margin-top:8px"><button class="btn" data-act="start">Präsentation starten <kbd>P</kbd></button><a class="btn ghost" href="#k-gruendung">Lesen und entdecken</a></div>
      </div>${foot(s)}`, steps: 0,
  });

  R.chapter = (s) => ({
    html: `<canvas class="backbone faint" data-backbone="chap"></canvas><div style="position:relative;z-index:2;max-width:1300px;display:flex;flex-direction:column;gap:26px;margin-top:120px">
      <div class="eyebrow">Kapitel ${esc(s.num)} · ${esc(s.short)}</div><h2 class="h-chap">${rich(s.title)}</h2>
      ${s.lead ? `<p class="lead">${rich(s.lead)}</p>` : ""}${s.question ? `<p class="h-sub" style="max-width:36ch;opacity:.92">${rich(s.question)}</p>` : ""}</div>
      <div class="chap-num" aria-hidden="true">${esc(s.num)}</div>`, steps: 0,
  });

  R.text = (s) => {
    let st = 0;
    const cols = s.cols || [];
    const html = `${head(s)}<div class="grid ${s.grid || "g2"}" style="align-items:start">${cols.map((c) => {
      const n = c.step ? ++st : 0;
      return `<div class="${c.panel === false ? "" : "panel"}"${step(n)}>${c.h ? `<h3 class="h-sub" style="margin-bottom:18px">${rich(c.h)}</h3>` : ""}${c.p ? `<p class="body">${rich(c.p)}</p>` : ""}${c.pts ? `<ul class="pts">${c.pts.map((p) => `<li>${rich(p)}</li>`).join("")}</ul>` : ""}${c.quote ? `<p class="quote">${rich(c.quote)}</p>` : ""}${c.kpi ? `<div class="kpi"><div class="v tab">${esc(c.kpi.v)}<small>${esc(c.kpi.u || "")}</small></div><div class="l">${rich(c.kpi.l)}</div></div>` : ""}</div>`;
    }).join("")}</div>${s.note ? `<p class="small" style="margin-top:28px">${rich(s.note)}</p>` : ""}${deep(s)}${foot(s)}`;
    return { html, steps: st };
  };

  R.founders = (s) => ({
    html: `${head(s)}<div class="grid" style="grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:48px;align-items:start">
      <div><div class="founders">${s.people.map((p, i) => `<div class="founder"${step(1)} style="transition-delay:${i * 90}ms"><div class="mono">${esc(p.ini)}</div><h3>${esc(p.name)}</h3><div class="t">${rich(p.text)}</div></div>`).join("")}</div>
      ${s.why ? `<div class="why-box"${step(2)}><div class="eyebrow">${esc(s.why.h)}</div><p class="h-sub" style="margin:10px 0 14px">${rich(s.why.lead)}</p><ul class="why-list">${s.why.pts.map((p, i) => `<li style="transition-delay:${150 + i * 160}ms">${rich(p)}</li>`).join("")}</ul></div>` : `<div class="grid g3" style="margin-top:30px"${step(2)}>${(s.facts || []).map((f) => `<div><div class="eyebrow" style="font-size:15px">${esc(f.k)}</div><div class="body" style="margin-top:6px">${rich(f.v)}</div></div>`).join("")}</div>`}</div>
      <figure style="margin:0"${step(2)}><div class="plaque"><img src="${esc(s.img)}" alt="${esc(s.imgAlt)}" loading="lazy"></div><figcaption class="src" style="margin-top:10px">${rich(s.imgCap)}</figcaption></figure></div>${deep(s)}${foot(s)}`, steps: 2,
  });

  R.problem = (s) => ({
    html: `${head(s)}<div class="grid g2" style="gap:44px">
      <div class="panel"${step(1)}><div style="margin-bottom:14px"><span class="tag m">Vorher</span></div><h3 class="h-sub">${rich(s.before.h)}</h3>${islandsSVG(false)}<p class="body" style="color:var(--mute)">${rich(s.before.p)}</p></div>
      <div class="panel" style="box-shadow:inset 0 0 0 2px var(--digital)"${step(2)}><div style="margin-bottom:14px"><span class="tag u">Idee von 1972</span></div><h3 class="h-sub">${rich(s.after.h)}</h3>${islandsSVG(true)}<p class="body">${rich(s.after.p)}</p></div></div>${deep(s)}${foot(s)}`, steps: 2,
  });
  function islandsSVG(linked) {
    const n = [["Vertrieb", 70, 60], ["Lager", 250, 40], ["Einkauf", 420, 70], ["Buchhaltung", 120, 200], ["Personal", 380, 210]];
    const lines = linked ? n.map((a) => `<line x1="260" y1="135" x2="${a[1] + 50}" y2="${a[2] + 22}" stroke="#1B90FF" stroke-width="2.5" stroke-dasharray="6 6"><animate attributeName="stroke-dashoffset" from="24" to="0" dur="1.2s" repeatCount="indefinite"/></line>`).join("") +
      `<circle cx="260" cy="135" r="34" fill="#0070F2"/><text x="260" y="141" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">eine DB</text>` : "";
    return `<svg viewBox="0 0 540 270" class="chart-svg" style="margin:18px 0" role="img" aria-label="${linked ? "Abteilungen verbunden über eine gemeinsame Datenbasis" : "Abteilungen als Insellösungen ohne Verbindung"}">${lines}${n.map((a) =>
      `<g><rect x="${a[1]}" y="${a[2]}" width="104" height="44" rx="10" fill="${linked ? "rgba(27,144,255,.16)" : "rgba(143,166,191,.14)"}" stroke="${linked ? "#1B90FF" : "#8FA6BF"}" stroke-width="1.5"/><text x="${a[1] + 52}" y="${a[2] + 27}" text-anchor="middle" font-size="15" font-weight="650" fill="currentColor">${a[0]}</text></g>`).join("")}${linked ? "" : n.map((a) => `<text x="${a[1] + 96}" y="${a[2] - 4}" font-size="16" fill="#D9464B">✕</text>`).join("")}</svg>`;
  }

  R.timeline = (s) => {
    const ms = s.items, y0 = ms[0].year, y1 = ms[ms.length - 1].year;
    const pos = (y) => { const k = ms.findIndex((m) => m.year === y); return 3 + (k / (ms.length - 1)) * 94; };
    return {
      html: `${head(s)}<div class="tl"><div class="tl-track"><div class="tl-fill"></div>${ms.map((m, i) => `<button class="tl-dot ${m.major ? "major" : ""}" style="left:${pos(m.year)}%" data-i="${i}" aria-label="${m.year}: ${esc(m.title)}"><span>${m.year}</span></button>`).join("")}</div>
        <div class="tl-card" aria-live="polite"></div><div class="tl-nav explore-only"><button class="btn ghost" data-tl="-1">← Zurück</button><button class="btn" data-tl="1">Weiter →</button></div></div>${deep(s)}${foot(s)}`,
      steps: ms.length - 1,
      init(el, ctx) {
        const card = el.querySelector(".tl-card"), fill = el.querySelector(".tl-fill"), dots = [...el.querySelectorAll(".tl-dot")];
        const show = (i) => {
          const m = ms[i];
          dots.forEach((d, k) => d.classList.toggle("on", k === i)); fill.style.width = pos(m.year) + "%";
          card.innerHTML = `<div class="yr tab">${m.year}</div><div><h3>${rich(m.title)}</h3><dl><dt>Was geschah</dt><dd>${rich(m.what)}</dd></dl></div><div><dl><dt>Warum es zählt</dt><dd>${rich(m.why)}</dd>${m.today ? `<dt>Bis heute</dt><dd>${rich(m.today)}</dd>` : ""}</dl>${m.src ? `<div style="margin-top:14px">${srcLine(m.src)}</div>` : ""}</div>`;
          el.dataset.cur = i;
        };
        dots.forEach((d) => d.addEventListener("click", () => show(+d.dataset.i)));
        el.querySelectorAll("[data-tl]").forEach((b) => b.addEventListener("click", () => show(Math.max(0, Math.min(ms.length - 1, +(el.dataset.cur || 0) + +b.dataset.tl)))));
        show(0); ctx.onStep = (n) => show(n);
      },
    };
  };

  R.flow = (s) => ({
    html: `${head(s)}<div class="flow">${s.steps.map((n, i) => `<div class="node" data-n="${i}"><div class="ic">${icon(n.icon)}</div><div class="dep">${esc(n.dep)}</div><h4>${esc(n.h)}</h4><p>${rich(n.p)}</p></div>`).join("")}</div>
      <div class="core-bar"><b>Eine gemeinsame Datenbasis</b><div class="pulse"></div><span>${rich(s.core)}</span></div>
      <div class="explore-only" style="margin-top:18px"><button class="btn ghost" data-play>Prozess abspielen</button></div>
      <p class="small" style="margin-top:16px">${rich(s.note)}</p>${deep(s)}${foot(s)}`,
    steps: s.steps.length,
    init(el, ctx) {
      const nodes = [...el.querySelectorAll(".node")];
      const lit = (k) => nodes.forEach((n, i) => n.classList.toggle("lit", i < k));
      ctx.onStep = lit; if (ctx.mode === "explore") lit(nodes.length);
      const b = el.querySelector("[data-play]");
      if (b) b.addEventListener("click", () => { let k = 0; lit(0); const t = setInterval(() => { lit(++k); if (k >= nodes.length) clearInterval(t); }, reduce ? 10 : 650); });
    },
  });

  R.p4 = (s) => ({
    html: `${head(s)}<div class="p4">${s.ps.map((p, i) => `<button data-p="${i}" aria-pressed="false"><div class="pl">${esc(p.l)}</div><h4>${esc(p.name)}</h4><p>${rich(p.kern)}</p></button>`).join("")}</div><div class="p4-detail" aria-live="polite"></div>${deep(s)}${foot(s)}`,
    steps: s.ps.length,
    init(el, ctx) {
      const btns = [...el.querySelectorAll("[data-p]")], box = el.querySelector(".p4-detail");
      const show = (i) => {
        btns.forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-pressed", k === i); });
        if (i < 0) { box.innerHTML = `<div><h3 class="h-sub">${rich(s.intro.h)}</h3><p class="body" style="margin-top:14px">${rich(s.intro.p)}</p></div><div><p class="body" style="color:var(--mute)">${rich(s.intro.m)}</p></div>`; return; }
        const p = s.ps[i];
        box.innerHTML = p.explain ? `<div><div class="eyebrow">${esc(p.name)}</div><h3 class="h-sub" style="margin:10px 0 18px">${rich(p.claim)}</h3><ul class="pts">${p.pts.map((x) => `<li>${rich(x)}</li>`).join("")}</ul></div><div><p class="body" style="color:var(--mute)">${rich(p.explain)}</p>${p.src ? `<div style="margin-top:18px">${srcLine(p.src)}</div>` : ""}</div>`
          : `<div class="p4-full"><div class="eyebrow">${esc(p.l)} · ${esc(p.name)} · ${rich(p.kern)}</div><ul class="p4-pts">${p.pts.map((x) => `<li>${rich(x)}</li>`).join("")}</ul></div>`;
      };
      btns.forEach((b) => b.addEventListener("click", () => show(+b.dataset.p)));
      show(-1); ctx.onStep = (n) => show(n - 1);
    },
  });

  R.license = (s) => {
    // Illustration (fiktive Werte): Lizenzmodell = einmalige Spitze + Wartung; Abo = gleichmäßige wiederkehrende Erlöse
    const W = 1000, H = 380, yrs = 8, bw = 46;
    const lic = [100, 20, 20, 20, 20, 20, 20, 20], sub = [32, 32, 32, 32, 32, 32, 32, 32];
    const y = (v) => H - 40 - v * 2.9;
    const bars = (arr, off, col, cls) => arr.map((v, i) => `<rect class="${cls}" x="${90 + i * 112 + off}" y="${y(v)}" width="${bw}" height="${H - 40 - y(v)}" rx="6" fill="${col}"/>`).join("");
    const cum = (arr) => arr.reduce((a, v, i) => (a.push((a[i - 1] || 0) + v), a), []);
    const cl = cum(lic), cs = cum(sub);
    const line = (arr, col) => `<polyline fill="none" stroke="${col}" stroke-width="3.5" points="${arr.map((v, i) => `${113 + i * 112 + 23},${H - 40 - v * .9}`).join(" ")}"/>`;
    return {
      html: `${head(s)}<div class="grid" style="grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:48px;align-items:center">
        <div class="panel"><svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="Illustration: Lizenzmodell mit einmaliger Zahlung gegenüber Abo mit gleichmäßigen Zahlungen">
          <line x1="80" x2="${W}" y1="${H - 40}" y2="${H - 40}" stroke="currentColor" opacity=".25"/>
          ${bars(lic, 0, "#8FA6BF", "b1")}${bars(sub, bw + 6, "#1B90FF", "b2")}
          <g data-step="2">${line(cl, "#8FA6BF")}${line(cs, "#1B90FF")}</g>
          ${Array.from({ length: yrs }, (_, i) => `<text x="${113 + i * 112 + 23}" y="${H - 12}" text-anchor="middle" font-size="17" fill="currentColor" opacity=".7">Jahr ${i + 1}</text>`).join("")}
        </svg><div class="legend" style="margin-top:14px"><span><i style="background:#8FA6BF"></i>Lizenz + Wartung (früher)</span><span><i style="background:#1B90FF"></i>Cloud-Abo (heute)</span><span data-step="2">Linien = kumulierte Erlöse</span></div>
        <p class="src" style="margin-top:12px">Illustration mit fiktiven Werten (Index), keine SAP-Preise.</p></div>
        <div style="display:grid;gap:22px"><div${step(1)}><div class="eyebrow">Für SAP</div><p class="body" style="margin-top:8px">${rich(s.forSap)}</p></div><div${step(2)}><div class="eyebrow">Für Kunden</div><p class="body" style="margin-top:8px">${rich(s.forCust)}</p></div><div${step(3)}><div class="eyebrow">Der Preis der Wende</div><p class="body" style="margin-top:8px">${rich(s.cost)}</p></div></div></div>${deep(s)}${foot(s)}`, steps: 3,
    };
  };

  R.ecosystem = (s) => ({
    html: `${head(s)}<div class="grid" style="grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:44px;align-items:center"><div class="panel">${ecoSVG(s)}</div>
      <div style="display:grid;gap:20px">${s.channels.map((c, i) => `<div${step(i + 1)}><div class="eyebrow">${esc(c.k)}</div><p class="body" style="margin-top:6px">${rich(c.v)}</p></div>`).join("")}</div></div>${deep(s)}${foot(s)}`, steps: s.channels.length,
  });
  function ecoSVG(s) {
    return `<svg viewBox="0 0 760 520" class="chart-svg" role="img" aria-label="Vertriebsökosystem: SAP im Zentrum, Direktvertrieb an Großkonzerne, Partner an Mittelstand, Hyperscaler als Infrastruktur">
      <defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 10 5 0 10z" fill="#1B90FF"/></marker></defs>
      <rect x="40" y="430" width="680" height="64" rx="14" fill="rgba(27,144,255,.10)" stroke="#1B90FF" stroke-dasharray="6 6"/><text x="380" y="469" text-anchor="middle" font-size="19" font-weight="700" fill="currentColor">Hyperscaler (Azure · AWS · Google · Alibaba) + SAP-Rechenzentren</text>
      <circle cx="380" cy="220" r="78" fill="#0070F2"/><text x="380" y="214" text-anchor="middle" font-size="30" font-weight="800" fill="#fff">SAP</text><text x="380" y="242" text-anchor="middle" font-size="15" fill="#D1EFFF">Software + Cloud</text>
      <rect x="30" y="40" width="210" height="92" rx="14" fill="none" stroke="currentColor" opacity=".5"/><text x="135" y="80" text-anchor="middle" font-size="20" font-weight="750" fill="currentColor">Großkonzerne</text><text x="135" y="106" text-anchor="middle" font-size="15" fill="currentColor" opacity=".7">Key-Account-Teams</text>
      <rect x="520" y="40" width="210" height="92" rx="14" fill="none" stroke="currentColor" opacity=".5"/><text x="625" y="80" text-anchor="middle" font-size="20" font-weight="750" fill="currentColor">Mittelstand</text><text x="625" y="106" text-anchor="middle" font-size="15" fill="currentColor" opacity=".7">ca. 80 % der Kunden</text>
      <rect x="520" y="250" width="210" height="92" rx="14" fill="rgba(27,144,255,.12)" stroke="#1B90FF"/><text x="625" y="290" text-anchor="middle" font-size="20" font-weight="750" fill="currentColor">Partner</text><text x="625" y="316" text-anchor="middle" font-size="15" fill="currentColor" opacity=".7">Beratung · Implementierung</text>
      <path d="M318 175 C 260 140 240 125 240 110" fill="none" stroke="#1B90FF" stroke-width="3" marker-end="url(#ar)"/><text x="214" y="182" font-size="15" fill="currentColor" opacity=".8">direkt</text>
      <path d="M456 240 C 490 260 500 280 518 292" fill="none" stroke="#1B90FF" stroke-width="3" marker-end="url(#ar)"/>
      <path d="M625 248 L 625 140" fill="none" stroke="#1B90FF" stroke-width="3" marker-end="url(#ar)"/><text x="636" y="200" font-size="15" fill="currentColor" opacity=".8">indirekt</text>
      <path d="M380 300 L 380 426" fill="none" stroke="currentColor" opacity=".45" stroke-width="2" stroke-dasharray="4 6"/><text x="392" y="370" font-size="15" fill="currentColor" opacity=".8">betrieben auf</text></svg>`;
  }

  R.compareTable = (s) => ({
    html: `${head(s)}<div class="cmp-wrap"><table class="cmp"><thead><tr>${s.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${s.rows.map((r, i) => `<tr class="${r.sap ? "sap" : ""}"${step(s.stepRows ? i + 1 : 0)}>${r.c.map((c) => `<td>${rich(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${s.note ? `<p class="small" style="margin-top:20px">${rich(s.note)}</p>` : ""}${deep(s)}${foot(s)}`,
    steps: s.stepRows ? s.rows.length : 0,
  });

  R.pillars = (s) => ({
    html: `${head(s)}<div class="grid g3">${s.cols.map((c, i) => `<div class="panel" style="border-top:5px solid ${["#1B90FF", "#24B6C9", "#E8A33D"][i]};border-radius:6px 6px 18px 18px"${step(i + 1)}>
      <div class="eyebrow" style="color:${["#1B90FF", "#24B6C9", "#E8A33D"][i]}">0${i + 1}</div><h3 class="h-sub" style="margin:8px 0 20px">${esc(c.h)}</h3>
      ${c.items.map((it) => `<p class="body" style="font-size:21px;margin:0 0 14px"><b>${esc(it.k)}:</b> ${rich(it.v)}</p>`).join("")}${c.quote ? `<p class="small" style="font-style:italic;margin-top:18px">${rich(c.quote)}</p>` : ""}</div>`).join("")}</div>${s.note ? `<p class="small" style="margin-top:18px">${rich(s.note)}</p>` : ""}${deep(s)}${foot(s)}`, steps: 3,
  });

  R.arch = (s) => {
    const mods = s.modules, cx = 380, cy = 340, r = 210;
    return {
      html: `${head(s)}<div class="grid" style="grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:40px;align-items:center"><div class="arch"><svg viewBox="0 0 760 690" role="img" aria-label="Vereinfachte Architektur: ERP-Kern in der Mitte, Fachbereiche im Kreis, BTP und KI als Schichten">
        <circle cx="${cx}" cy="${cy}" r="${r + 62}" fill="none" stroke="#24B6C9" stroke-width="2" stroke-dasharray="3 8" class="hot" data-k="btp"/>
        <circle cx="${cx}" cy="${cy}" r="${r + 92}" fill="none" stroke="#E8A33D" stroke-width="2" stroke-dasharray="1 10" class="hot" data-k="ai"/>
        ${mods.map((m, i) => { const a = (i / mods.length) * Math.PI * 2 - Math.PI / 2, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
          return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#1B90FF" stroke-opacity=".45" stroke-width="2"/><g class="hot" data-k="m${i}" tabindex="0" role="button" aria-label="${esc(m.h)}"><circle cx="${x}" cy="${y}" r="54" fill="#0C2440" stroke="#1B90FF" stroke-width="2"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">${esc(m.h)}</text></g>`; }).join("")}
        <g class="hot" data-k="core" tabindex="0" role="button" aria-label="ERP-Kern"><circle cx="${cx}" cy="${cy}" r="92" fill="#0070F2"/><text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">S/4HANA</text><text x="${cx}" y="${cy + 22}" text-anchor="middle" font-size="16" fill="#D1EFFF">ERP-Kern · Clean Core</text></g>
        <text x="${cx}" y="${cy - r - 72}" text-anchor="middle" font-size="16" font-weight="700" fill="#24B6C9">BTP · Erweiterungen &amp; Integration</text>
        <text x="${cx}" y="${cy + r + 112}" text-anchor="middle" font-size="16" font-weight="700" fill="#E8A33D">Business AI · Joule · Business Data Cloud</text></svg></div>
        <div class="panel arch-info" aria-live="polite"></div></div><p class="small" style="margin-top:12px">Vereinfachte Darstellung zur Erklärung des Geschäftsmodells, kein technisches Architekturdiagramm.</p>${deep(s)}${foot(s)}`,
      steps: 3,
      init(el, ctx) {
        const info = el.querySelector(".arch-info"), D = s.info;
        const show = (k) => { const d = D[k] || D.core; info.innerHTML = `<div class="eyebrow">${esc(d.k)}</div><h3 class="h-sub" style="margin:8px 0 14px">${rich(d.h)}</h3><p class="body">${rich(d.p)}</p>`; };
        el.querySelectorAll(".hot").forEach((g) => { const f = () => show(g.dataset.k); g.addEventListener("click", f); g.addEventListener("keydown", (e) => { if (e.key === "Enter") f(); }); });
        show("core"); ctx.onStep = (n) => show(["core", "core", "btp", "ai"][n] || "core");
      },
    };
  };

  R.models = (s) => ({
    html: `${head(s)}<div class="grid g2" style="gap:36px">${s.blocks.map((b, i) => `<div class="panel"${step(i + 1)}><h3 class="h-sub" style="margin-bottom:16px">${esc(b.h)}</h3>${b.table ? `<table class="cmp" style="font-size:18px"><thead><tr>${b.table.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${b.table.rows.map((r) => `<tr>${r.map((c) => `<td>${rich(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>` : `<ul class="pts">${b.pts.map((p) => `<li>${rich(p)}</li>`).join("")}</ul>`}</div>`).join("")}</div>${s.note ? `<p class="small" style="margin-top:18px">${rich(s.note)}</p>` : ""}${deep(s)}${foot(s)}`,
    steps: s.blocks.length,
  });

  R.org = (s) => ({
    html: `${head(s)}<div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;align-items:center"><div class="org">
      ${s.levels.map((l, i) => `${i ? `<div class="arrow"${step(i)}>${esc(l.rel)}</div>` : ""}<div class="box ${l.core ? "core" : ""}"${step(i)}><b>${esc(l.h)}</b><span>${rich(l.sub)}</span>${l.desc ? `<em>${rich(l.desc)}</em>` : ""}</div>`).join("")}</div>
      <div style="display:grid;gap:22px">${s.side.map((x, i) => `<div${step(Math.min(i + 1, s.levels.length - 1))}><div class="eyebrow">${esc(x.k)}</div><p class="body" style="margin-top:6px">${rich(x.v)}</p></div>`).join("")}</div></div>${deep(s)}${foot(s)}`,
    steps: s.levels.length - 1,
  });

  R.barsH = (s) => {
    const max = Math.max(...s.bars.map((b) => b.v));
    return {
      html: `${head(s)}<div class="grid" style="grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:56px;align-items:center"><div style="display:grid;gap:26px">${s.bars.map((b, i) => `<div${step(s.stepBars ? i + 1 : 0)}><div style="display:flex;justify-content:space-between;font-size:22px;margin-bottom:10px"><b>${esc(b.k)}</b><span class="tab">${esc(b.show)}</span></div><div style="height:30px;border-radius:8px;background:rgba(143,166,191,.16);overflow:hidden"><div class="grow" style="height:100%;width:${(b.v / max) * 100}%;background:${b.col || "var(--digital)"};border-radius:8px"></div></div>${b.sub ? `<div class="small" style="margin-top:6px">${rich(b.sub)}</div>` : ""}</div>`).join("")}</div>
      <div style="display:grid;gap:26px">${(s.kpis || []).map((k) => `<div class="kpi"${step(s.stepBars ? s.bars.length : 0)}><div class="v tab">${esc(k.v)}<small>${esc(k.u || "")}</small></div><div class="l">${rich(k.l)}</div>${k.d ? `<div class="d">${esc(k.d)}</div>` : ""}</div>`).join("")}</div></div>${s.note ? `<p class="small" style="margin-top:24px">${rich(s.note)}</p>` : ""}${deep(s)}${foot(s)}`,
      steps: s.stepBars ? s.bars.length : 0,
    };
  };

  R.kpiGrid = (s) => ({
    html: `${head(s)}<div class="grid ${s.grid || "g4"}">${s.kpis.map((k, i) => `<div class="panel kpi"${step(s.stepKpis ? i + 1 : 0)}><div class="v tab" data-count="${k.n ?? ""}" data-dec="${k.dec || 0}">${esc(k.v)}<small>${esc(k.u || "")}</small></div><div class="l">${rich(k.l)}</div>${k.d ? `<div class="d">${esc(k.d)}</div>` : ""}</div>`).join("")}</div>${s.stack ? stackBar(s.stack, s.stepKpis ? s.kpis.length + 1 : 0) : ""}${s.note ? `<p class="small" style="margin-top:24px">${rich(s.note)}</p>` : ""}${deep(s)}${foot(s)}`,
    steps: s.stepKpis ? s.kpis.length + (s.stack ? 1 : 0) : 0,
  });

  function stackBar(st, n) {
    const tot = st.parts.reduce((a, p) => a + p.v, 0);
    return `<div style="margin-top:44px"${step(n)}><div class="eyebrow" style="margin-bottom:16px">${esc(st.h)}</div><div style="display:flex;height:74px;border-radius:12px;overflow:hidden;gap:4px">${st.parts.map((p) => `<div style="flex:${p.v};background:${p.col};display:flex;align-items:center;padding:0 22px;color:#fff;font-weight:750;font-size:24px;white-space:nowrap;min-width:0;overflow:hidden">${(p.v / tot) < .15 ? "" : esc(p.k) + " · "}${Math.round((p.v / tot) * 100)} %</div>`).join("")}</div><div class="legend" style="margin-top:14px">${st.parts.map((p) => `<span><i style="background:${p.col}"></i>${esc(p.k)}: ${de(p.v, 2)} Mrd. € ${p.sub ? "(" + esc(p.sub) + ")" : ""}</span>`).join("")}</div>${st.note ? `<p class="src" style="margin-top:10px">${rich(st.note)}</p>` : ""}</div>`;
  }

  R.columns = (s) => {
    // vertikales Säulendiagramm für echte Vergleichswerte (keine erfundenen Verläufe)
    const W = 900, H = 430, max = Math.max(...s.data.map((d) => d.v)) * 1.15, bw = Math.min(150, 600 / s.data.length);
    const gap = (W - 80 - bw * s.data.length) / (s.data.length + 1);
    return {
      html: `${head(s)}<div class="grid" style="grid-template-columns:${(s.side || []).length ? "minmax(0,1.35fr) minmax(0,1fr)" : "minmax(0,1fr)"};gap:56px;align-items:center"><div class="panel cols-panel"><svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="${esc(s.aria)}">
        <line x1="60" x2="${W}" y1="${H - 50}" y2="${H - 50}" stroke="currentColor" opacity=".25"/>
        ${s.data.map((d, i) => { const x = 60 + gap + i * (bw + gap), h = (d.v / max) * (H - 110), y = H - 50 - h;
          return `<g${step(s.stepCols ? i + 1 : 0)}><rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="8" fill="${d.col || (i === s.data.length - 1 ? "#1B90FF" : "#8FA6BF")}"/><text x="${x + bw / 2}" y="${y - 14}" text-anchor="middle" font-size="26" font-weight="800" fill="currentColor">${esc(d.show)}</text><text x="${x + bw / 2}" y="${H - 18}" text-anchor="middle" font-size="19" fill="currentColor" opacity=".75">${esc(d.k)}</text></g>`; }).join("")}</svg><p class="src" style="margin-top:10px">${rich(s.unit)}</p></div>
        <div style="display:grid;gap:24px">${(s.side || []).map((x, i) => `<div${step(s.stepCols ? s.data.length : 0)}>${x.kpi ? `<div class="kpi"><div class="v tab">${esc(x.kpi)}</div><div class="l">${rich(x.l)}</div></div>` : `<p class="body">${rich(x.p)}</p>`}</div>`).join("")}</div></div>${deep(s)}${foot(s)}`,
      steps: s.stepCols ? s.data.length : 0,
    };
  };

  R.donut = (s) => {
    const tot = s.parts.reduce((a, p) => a + p.v, 0); let acc = 0; const R0 = 150, cx = 200, cy = 200, sw = 54, Cc = 2 * Math.PI * R0;
    return {
      html: `${head(s)}<div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:56px;align-items:center"><div class="panel" style="display:grid;place-items:center"><svg viewBox="0 0 400 400" style="width:100%;max-width:470px" role="img" aria-label="${esc(s.aria)}">
        ${s.parts.map((p) => { const len = (p.v / tot) * Cc, off = -acc; acc += len; return `<circle cx="${cx}" cy="${cy}" r="${R0}" fill="none" stroke="${p.col}" stroke-width="${sw}" stroke-dasharray="${len - 3} ${Cc}" stroke-dashoffset="${off}" transform="rotate(-90 ${cx} ${cy})"/>`; }).join("")}
        <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="44" font-weight="800" fill="currentColor">${esc(s.center)}</text><text x="${cx}" y="${cy + 30}" text-anchor="middle" font-size="17" fill="currentColor" opacity=".7">${esc(s.centerSub)}</text></svg></div>
        <div style="display:grid;gap:22px">${s.parts.map((p, i) => `<div class="lrow" style="display:grid;grid-template-columns:22px minmax(0,1fr) auto;gap:16px;align-items:baseline"${step(i + 1)}><i style="width:18px;height:18px;border-radius:5px;background:${p.col};display:block"></i><div><b style="font-size:26px">${esc(p.k)}</b><div class="small">${rich(p.sub)}</div></div><div class="tab" style="font-size:40px;font-weight:800">${esc(p.show)}</div></div>`).join("")}
        ${s.note ? `<p class="small"${step(s.parts.length)}>${rich(s.note)}</p>` : ""}</div></div>${deep(s)}${foot(s)}`,
      steps: s.parts.length,
    };
  };

  R.customers = (s) => ({
    html: `${head(s)}<div class="grid ${s.items.length === 2 ? "g2 cust2" : "g3"}" style="gap:44px">${s.items.map((it, i) => `<div${step(i + 1)}><div class="dots" aria-hidden="true">${Array.from({ length: 100 }, (_, k) => `<i class="${k < it.n ? "on" : ""}"></i>`).join("")}</div><div class="kpi" style="margin-top:22px"><div class="v tab">${esc(it.show)}</div><div class="l">${rich(it.l)}</div></div></div>`).join("")}</div>${s.note ? `<p class="small" style="margin-top:24px">${rich(s.note)}</p>` : ""}${deep(s)}${foot(s)}`, steps: s.items.length,
  });

  R.verdict = (s) => ({
    html: `<canvas class="backbone" data-backbone="end"></canvas><div style="position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:72px;align-items:center;height:100%">
      <div><div class="eyebrow">${esc(s.eyebrow)}</div><h2 class="h-slide" style="font-size:64px;margin:18px 0 26px">${rich(s.title)}</h2><p class="quote"${step(s.points.length + 1)}>${rich(s.core)}</p></div>
      <div class="verdict-list">${s.points.map((p, i) => `<div${step(i + 1)}><div><b>${rich(p.h)}</b><span>${rich(p.p)}</span></div></div>`).join("")}</div></div>${foot(s)}`, steps: s.points.length + 1,
  });

  R.sources = (s) => {
    // Ein Verzeichnis, alphabetisch nach Autor; „o.D.“ vor datierten Quellen, dann Jahr und Buchstabe (APA 7).
    const list = Object.values(S).sort(byApa);
    return {
      html: `${head(s)}<div class="srcs">${list.map((q) => `<p class="s" id="src-${q.id}">${esc(q.author)} (${q.yr}). ${q.kind === "news" ? esc(q.title) : `<i>${esc(q.title)}</i>`}. ${q.kind === "book" ? `${esc(q.publisher)}.` : `Abgerufen am ${esc(q.accessed)} von <a class="u" href="${esc(q.url)}" target="_blank" rel="noopener">${esc(q.url)}</a>.`}</p>`).join("")}</div>${s.note ? `<p class="small srcs-note">${rich(s.note)}</p>` : ""}${foot(s)}`, steps: 0,
    };
  };

  // ================= Keynote-Stil (Referenzen der Gruppe, 26.11.2026) =================
  // Startseite als Keynote-Bühne: Scheinwerfer, leuchtende Leinwand, Kennzahlen auf dem Bühnenboden
  R.hero = (s) => ({
    html: `<div class="beams" aria-hidden="true">${[[-28, "b", 8], [-14, "b", 22], [-4, "w", 36], [6, "b", 62], [16, "b", 78], [30, "w", 92]].map(([r, c, x], i) => `<i class="beam ${c}" style="--r:${r}deg;left:${x}%;animation-delay:${-i * 1.7}s"></i>`).join("")}${[10, 24, 38, 50, 62, 76, 90].map((x) => `<b class="lamp" style="left:${x}%"></b>`).join("")}</div>
      <div class="keynote">
        <div class="screen"><canvas class="backbone" data-backbone="hero"></canvas>
          <div class="screen-txt">${LOGO(58)}<div class="eyebrow">${esc(s.eyebrow)}</div><h1 class="h-hero">${rich(s.title)}</h1><p class="lead">${rich(s.lead)}</p></div></div>
        <div class="floor"><p class="h-sub q">${rich(s.question)}</p><div class="hero-kpis">${s.kpis.map((k) => `<div class="kpi"><div class="v tab" data-count="${k.v}" data-dec="${k.dec || 0}">${esc(k.show)}<small>${esc(k.unit)}</small></div><div class="l">${rich(k.label)}</div></div>`).join("")}</div>${srcLine(s.src)}
          <div class="explore-only" style="display:flex;gap:14px;flex-wrap:wrap;margin-top:22px"><button class="btn" data-act="start">Präsentation starten <kbd>P</kbd></button><a class="btn ghost" href="#k-gruendung">Lesen und entdecken</a></div></div>
      </div>`, steps: 0,
  });

  // Zeitachse als Editorial-Karte: verblasste Jahreszahl, Text links, Bild rechts, Jahres-Skala unten
  R.timeline = (s) => {
    const ms = s.items;
    return {
      html: `${head(s)}<div class="tlx"><div class="tlx-card" aria-live="polite"></div>
        <div class="tlx-axis">${ms.map((m, i) => `<button class="tlx-tick ${m.major ? "major" : ""}" data-i="${i}" aria-label="${m.year}: ${esc(m.title)}"><span>${m.year}</span></button>`).join("")}</div>
        <div class="tl-nav explore-only"><button class="btn ghost" data-tl="-1">← Zurück</button><button class="btn" data-tl="1">Weiter →</button></div></div>${deep(s)}${foot(s)}`,
      steps: ms.length - 1,
      init(el, ctx) {
        const card = el.querySelector(".tlx-card"), ticks = [...el.querySelectorAll(".tlx-tick")];
        const show = (i) => {
          const m = ms[i]; ticks.forEach((t, k) => { t.classList.toggle("on", k === i); t.classList.toggle("past", k < i); });
          const vis = m.img ? `<figure class="tlx-vis img"><img src="${esc(m.img)}" alt="${esc(m.imgAlt || "")}"><figcaption>${rich(m.imgCap || "")}</figcaption></figure>`
            : `<div class="tlx-vis type"><div class="big">${esc(m.big || m.year)}</div><div class="sub">${rich(m.sub || "")}</div></div>`;
          card.innerHTML = `<div class="tlx-year" aria-hidden="true">${m.year}</div><div class="tlx-text"><div class="eyebrow">${m.year}</div><h3>${rich(m.title)}</h3>${m.pts ? `<ul class="pts tlx-pts">${m.pts.map((p) => `<li${/^→/.test(p) ? ' class="arr"' : ""}>${rich(p)}</li>`).join("")}</ul>` : `<p class="body">${rich(m.what)}</p><p class="body why"><b>Warum es zählt:</b> ${rich(m.why)}</p>`}${m.today ? `<p class="small"><b>Bis heute:</b> ${rich(m.today)}</p>` : ""}${m.src ? srcLine(m.src) : ""}</div>${vis}`;
          card.classList.remove("swap"); void card.offsetWidth; card.classList.add("swap"); el.dataset.cur = i;
        };
        ticks.forEach((t) => t.addEventListener("click", () => show(+t.dataset.i)));
        el.querySelectorAll("[data-tl]").forEach((b) => b.addEventListener("click", () => show(Math.max(0, Math.min(ms.length - 1, +(el.dataset.cur || 0) + +b.dataset.tl)))));
        show(0); ctx.onStep = (n) => show(n);
      },
    };
  };

  // Architektur nach SAP-Schema: BTP-Fundament, Cloud-ERP-Kern, Fachbereichs-Segmente, Ökosystem-Ring, KI-Bogen
  R.archSAP = (s) => {
    const cx = 490, cy = 440, pol = (r, a) => [cx + r * Math.cos(a), cy - r * Math.sin(a)];
    const ann = (r1, r2, a1, a2) => { const [x1, y1] = pol(r2, a1), [x2, y2] = pol(r2, a2), [x3, y3] = pol(r1, a2), [x4, y4] = pol(r1, a1);
      return `M${x1} ${y1} A${r2} ${r2} 0 0 0 ${x2} ${y2} L${x3} ${y3} A${r1} ${r1} 0 0 1 ${x4} ${y4}Z`; };
    const arcPath = (r, id) => { const [x1, y1] = pol(r, Math.PI), [x2, y2] = pol(r, 0); return `<path id="${id}" d="M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}" fill="none"/>`; };
    const seg = s.segments, n = seg.length;
    return {
      html: `${head(s)}<div class="grid" style="grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);gap:40px;align-items:center"><div class="archsap"><svg viewBox="0 0 980 540" role="img" aria-label="SAP-Architektur: Business Technology Platform als Fundament, Cloud ERP im Kern, Fachbereiche, Ökosystem und KI-gestützte Prozesse">
        <defs>${arcPath(404, "aiArc")}${arcPath(318, "ecoArc")}${arcPath(146, "indArc")}
          <linearGradient id="core" x1="0" x2="1"><stop offset="0" stop-color="#1B90FF"/><stop offset="1" stop-color="#0050C8"/></linearGradient>
          <marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#8FA6BF"/></marker></defs>
        <g data-step="4" class="hot" data-k="ai"><path d="${(() => { const [x1, y1] = pol(372, Math.PI * .985), [x2, y2] = pol(372, Math.PI * .015); return `M${x1} ${y1 + 30} L${x1} ${y1} A372 372 0 0 1 ${x2} ${y2} L${x2} ${y2 + 30}`; })()}" fill="none" stroke="#8FA6BF" stroke-width="2.5" marker-start="url(#ah)" marker-end="url(#ah)"/>
          <text font-size="22" font-weight="750" fill="currentColor"><textPath href="#aiArc" startOffset="50%" text-anchor="middle">KI-gestützte Geschäftsprozesse</textPath></text></g>
        <g data-step="3" class="hot" data-k="eco"><path d="${ann(300, 345, 0, Math.PI)}" fill="#EAF4FF" stroke="#1B90FF" stroke-width="2"/><text font-size="20" font-weight="750" fill="#0B2A4A"><textPath href="#ecoArc" startOffset="50%" text-anchor="middle">Ökosystem-Lösungen (Partner)</textPath></text></g>
        <g data-step="2">${seg.map((g, i) => { const a1 = Math.PI - (i * Math.PI) / n, a2 = Math.PI - ((i + 1) * Math.PI) / n, am = (a1 + a2) / 2, [tx, ty] = pol(225, am);
          return `<g class="hot" data-k="s${i}" tabindex="0" role="button" aria-label="${esc(g.h)}"><path d="${ann(160, 300, a2, a1)}" fill="${["#CFE7FF", "#BEDEFF", "#AED5FF", "#9ECCFF"][i % 4]}" stroke="#fff" stroke-width="4"/><text x="${tx}" y="${ty}" text-anchor="middle" font-size="${n > 4 ? 16 : 19}" font-weight="700" fill="#0B2A4A">${g.h.split("|").map((l, k, a) => `<tspan x="${tx}" dy="${k ? 23 : -(a.length - 1) * 11.5}">${esc(l)}</tspan>`).join("")}</text></g>`; }).join("")}</g>
        <g data-step="1" class="hot" data-k="core" tabindex="0" role="button" aria-label="Cloud ERP"><path d="${ann(122, 160, 0, Math.PI)}" fill="#5AAEFF"/><text font-size="17" font-weight="750" fill="#fff"><textPath href="#indArc" startOffset="50%" text-anchor="middle">branchenspezifisch &amp; nachhaltig</textPath></text>
          <path d="M${cx - 122} ${cy} A122 122 0 0 1 ${cx + 122} ${cy}Z" fill="url(#core)"/><text x="${cx}" y="${cy - 40}" text-anchor="middle" font-size="34" font-weight="800" fill="#fff">Cloud ERP</text><text x="${cx}" y="${cy - 14}" text-anchor="middle" font-size="16" fill="#D1EFFF">S/4HANA · Clean Core</text></g>
        <g data-step="3" class="hot" data-k="btp" tabindex="0" role="button" aria-label="Business Technology Platform"><rect x="30" y="${cy}" width="920" height="84" rx="16" fill="#0070F2"/><text x="${cx}" y="${cy + 53}" text-anchor="middle" font-size="30" font-weight="800" fill="#fff">Business Technology Platform</text></g>
      </svg></div><div class="panel arch-info" aria-live="polite"></div></div>${s.note ? `<p class="small" style="margin-top:14px">${rich(s.note)}</p>` : ""}${deep(s)}${foot(s)}`,
      steps: 4,
      init(el, ctx) {
        const info = el.querySelector(".arch-info"), D = s.info;
        const show = (k) => { const d = D[k] || D.core; info.innerHTML = `<div class="eyebrow">${esc(d.k)}</div><h3 class="h-sub" style="margin:8px 0 14px">${rich(d.h)}</h3><p class="body">${rich(d.p)}</p>`; };
        el.querySelectorAll(".hot").forEach((g) => { const f = () => show(g.dataset.k); g.addEventListener("click", f); g.addEventListener("keydown", (e) => { if (e.key === "Enter") f(); }); });
        show("core"); ctx.onStep = (n) => show(["core", "core", "s0", "btp", "ai"][n] || "core");
      },
    };
  };

  // Kennzahlen-Kacheln im Stil des SAP-Geschäftsberichts
  R.sapTiles = (s) => {
    const up = (t) => `<div class="delta">▲ ${esc(t)}</div>`;
    return {
      html: `${head(s)}<div class="tiles">
        <div class="trow">${s.top.map((t, i) => `<div class="tile grey"${step(s.steps ? 1 : 0)}><div class="tl">${esc(t.l)}</div><div class="tv tab">${esc(t.v)}</div>${up(t.d)}</div>`).join("")}</div>
        <div class="trow">${s.bottom.map((t) => `<div class="tile ${t.navy ? "navy" : "blue"}"${step(s.steps ? 2 : 0)}><div class="tl">${esc(t.l)}${t.sub ? `<small>${esc(t.sub)}</small>` : ""}</div>${t.rows.map((r) => `<div class="tr">${r.k ? `<span class="tk">${esc(r.k)}</span>` : ""}<div class="tv2 tab">${esc(r.v)}${r.m ? ` <em>(${esc(r.m)})</em>` : ""}</div>${r.d ? up(r.d) : ""}</div>`).join("")}</div>`).join("")}</div>
      </div><p class="small" style="margin-top:20px">${rich(s.note)}</p>${deep(s)}${foot(s)}`,
      steps: s.steps ? 2 : 0,
    };
  };

  // Global Reach: leuchtende Punkt-Weltkarte (Natural Earth) mit Regionen, Umsatz- und Personalanteilen
  R.worldmap = (s) => ({
    html: `<canvas class="worldmap" aria-hidden="true"></canvas><div class="wm-head">${head(s)}${s.cust ? `<div class="wm-cust"${step(s.regions.length + 1)}><div class="eyebrow">${esc(s.cust.h)}</div>${s.cust.items.map((c) => `<div class="wm-c"><div class="wm-ring" style="--p:${c.n}" aria-hidden="true"></div><div><div class="wm-cv tab">${esc(c.show)}</div><div class="small">${rich(c.l)}</div></div></div>`).join("")}</div>` : ""}</div>
      <div class="wm-regions">${s.regions.map((r, i) => `<div class="wm-r"${step(i + 1)}><div class="eyebrow" style="color:${r.col}">${esc(r.k)}</div><div class="wm-v tab">${esc(r.rev)}<small> des Umsatzes</small></div><div class="small">${rich(r.sub)}</div><div class="wm-fte tab">${esc(r.fte)} <span>der Beschäftigten</span></div></div>`).join("")}</div>
      <p class="small wm-note">${rich(s.note)}</p>${foot(s)}`,
    steps: s.regions.length + (s.cust ? 1 : 0),
    init(el, ctx) {
      const cv = el.querySelector("canvas.worldmap"); if (!cv || !window.SAP_WORLD) return;
      const P = window.SAP_WORLD, c = cv.getContext("2d"); let raf, t0 = performance.now(), lit = 3;
      const hubs = s.hubs; // [lon, lat, farbe, region-index]
      function draw(now) {
        const dpr = Math.min(2, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight; if (!w) { raf = requestAnimationFrame(draw); return; }
        if (cv.width !== Math.round(w * dpr)) { cv.width = w * dpr; cv.height = h * dpr; }
        c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
        const mw = Math.min(w * .98, h * 2.25), mh = mw / 2.25, ox = (w - mw) / 2, oy = h * .2;
        const X = (lon) => ox + ((lon + 170) / 350) * mw, Y = (lat) => oy + ((76 - lat) / 132) * mh;
        c.fillStyle = "rgba(130,185,245,.5)";
        for (let i = 0; i < P.length; i += 2) { c.beginPath(); c.arc(X(P[i] / 10), Y(P[i + 1] / 10), 1.8, 0, 7); c.fill(); }
        const t = (now - t0) / 1000, hq = s.hq;
        hubs.forEach((hb, i) => { if (hb[3] >= lit) return;
          const x1 = X(hq[0]), y1 = Y(hq[1]), x2 = X(hb[0]), y2 = Y(hb[1]), mx = (x1 + x2) / 2, my = Math.min(y1, y2) - Math.abs(x2 - x1) * .28;
          c.strokeStyle = hb[2] + "99"; c.lineWidth = 2; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(mx, my, x2, y2); c.stroke();
          if (!reduce) { const p = (t * .35 + i * .3) % 1, q = 1 - p, px = q * q * x1 + 2 * q * p * mx + p * p * x2, py = q * q * y1 + 2 * q * p * my + p * p * y2; c.fillStyle = "#fff"; c.beginPath(); c.arc(px, py, 3, 0, 7); c.fill(); }
          const g = c.createRadialGradient(x2, y2, 0, x2, y2, 46); g.addColorStop(0, hb[2]); g.addColorStop(1, hb[2] + "00"); c.fillStyle = g; c.beginPath(); c.arc(x2, y2, 46, 0, 7); c.fill(); });
        const x = X(hq[0]), y = Y(hq[1]), g = c.createRadialGradient(x, y, 0, x, y, 60); g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(.25, "rgba(27,144,255,.8)"); g.addColorStop(1, "rgba(27,144,255,0)");
        c.fillStyle = g; c.beginPath(); c.arc(x, y, 60, 0, 7); c.fill(); c.fillStyle = "#fff"; c.font = "700 15px Inter, sans-serif"; c.textAlign = "left"; c.fillText("Walldorf (Hauptsitz)", x + 14, y - 12);
        if (!reduce) raf = requestAnimationFrame(draw);
      }
      raf = requestAnimationFrame(draw); el._stop = () => cancelAnimationFrame(raf);
      ctx.onStep = (n) => { lit = ctx.mode === "explore" ? 3 : n; if (reduce) requestAnimationFrame(draw); };
      if (ctx.mode === "explore") lit = 3;
    },
  });

  // SWOT im Vorlagen-Stil: großer blauer Titel links, vier blaue Felder rechts
  R.swot = (s) => ({
    html: `<div class="swot"><div class="swot-l"><div class="eyebrow">${esc(s.eyebrow)}</div><h2 class="swot-t">SWOT-<br>Analyse</h2><p class="lead" style="margin-top:28px">${rich(s.lead)}</p></div>
      <div class="swot-g">${s.q.map((q, i) => `<div class="sq ${q.c || ""}"${step(i + 1)}><h3>${esc(q.h)}</h3><ul>${q.pts.map((p) => `<li>${rich(p)}</li>`).join("")}</ul></div>`).join("")}</div></div>${foot(s)}`,
    steps: 4,
  });


  // ================= Überarbeitung nach der verbesserten Fassung der Gruppe (30.11.2026) =================
  // Meilenstein-Linie: Linie wächst von Punkt zu Punkt, Karten tauchen nacheinander auf
  R.milestones = (s) => {
    const n = s.items.length;
    return {
      html: `${head(s)}<div class="ms" style="--n:${n}"><div class="ms-axis"><div class="ms-line"><i class="ms-fill"></i></div>${s.items.map((m, i) => `<div class="ms-node ${m.hl ? "hl" : ""}" data-i="${i}"${step(i + 1)}><span class="ms-dot"></span><div class="ms-label">${esc(m.label)}</div></div>`).join("")}</div>
        <div class="ms-cards">${s.items.map((m, i) => `<div class="ms-card ${m.hl ? "hl" : ""}"${step(i + 1)}><div class="ms-ic" aria-hidden="true">${m.icon || ""}</div><h3>${rich(m.h)}</h3><p class="body">${rich(m.p)}</p>${m.arrow ? `<p class="ms-arrow">${rich(m.arrow)}</p>` : ""}</div>`).join("")}</div></div>${s.note ? `<p class="small" style="margin-top:22px">${rich(s.note)}</p>` : ""}${foot(s)}`,
      steps: n,
      init(el, ctx) {
        const fill = el.querySelector(".ms-fill");
        const set = (k) => { fill.style.width = (k <= 0 ? 0 : k >= n ? 100 : ((k - 1) / (n - 1)) * 100) + "%"; };
        ctx.onStep = set; if (ctx.mode === "explore") set(n);
      },
    };
  };

  // Großer Zähler mit drei Kennzahlen (Personal)
  R.bigstat = (s) => ({
    html: `${head(s)}<div class="bigstat"><div class="bs-hero"><div class="bs-v tab" data-count="${s.big.n}" data-dec="0">${esc(s.big.v)}</div><div class="bs-l">${rich(s.big.l)}</div>${s.big.chip ? `<div class="bs-chip">${rich(s.big.chip)}</div>` : ""}</div>
      <div class="bs-kpis">${s.kpis.map((k, i) => `<div class="panel kpi"${step(i + 1)}><div class="v tab"${k.n != null ? ` data-count="${k.n}" data-dec="${k.dec || 0}"` : ""}>${esc(k.v)}<small>${esc(k.u || "")}</small></div><div class="l">${rich(k.l)}</div></div>`).join("")}</div></div>
      ${s.note ? `<p class="body bs-note"${step(s.kpis.length + 1)}>${rich(s.note)}</p>` : ""}${foot(s)}`,
    steps: s.kpis.length + (s.note ? 1 : 0),
  });

  // Innovation & Forschung: drei Kacheln (grauer Kopf mit Zahl, blauer Körper mit Wirkung)
  R.innovation = (s) => ({
    html: `${head(s)}<div class="inno">${s.tiles.map((t, i) => `<div class="inno-t"${step(i + 1)}><div class="inno-top"><div class="inno-v tab"${t.n != null ? ` data-count="${t.n}" data-dec="${t.dec || 0}"` : ""}>${esc(t.v)}<small>${esc(t.u || "")}</small></div><div class="inno-l">${rich(t.l)}</div></div><div class="inno-body"><div class="eyebrow">${esc(t.k)}</div><p>${rich(t.p)}</p>${t.arrow ? `<p class="inno-arrow">→ ${rich(t.arrow)}</p>` : ""}</div></div>`).join("")}</div>${s.note ? `<p class="small" style="margin-top:22px">${rich(s.note)}</p>` : ""}${foot(s)}`,
    steps: s.tiles.length,
  });

  // Unser Urteil als Nachhaltigkeitsdreieck: Kanten zeichnen sich, Ecken leuchten nacheinander auf
  R.triangle = (s) => {
    const P = [[300, 40], [40, 490], [560, 490]]; // oben, links unten, rechts unten
    const D = s.dims; // [oben, links, rechts]
    const edge = (a, b, k) => `<line class="tri-edge" x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}"${step(k)} style="--len:${Math.hypot(P[a][0] - P[b][0], P[a][1] - P[b][1])}"/>`;
    return {
      html: `<canvas class="backbone faint" data-backbone="end"></canvas><div class="tri-wrap">${head(s)}
        <div class="tri">
          ${D.map((d, i) => `<div class="tri-card c${i}" style="--c:${d.col}"${step(i + 1)}><div class="tri-k"><span class="tri-ic" aria-hidden="true">${d.icon}</span>${esc(d.k)}</div><ul>${d.pts.map((p) => `<li>${rich(p)}</li>`).join("")}</ul></div>`).join("")}
          <div class="tri-fig"><svg viewBox="0 0 600 540" role="img" aria-label="Nachhaltigkeitsdreieck mit den Dimensionen ${D.map((d) => esc(d.k)).join(", ")}">
            <polygon points="${P.map((p) => p.join(",")).join(" ")}" class="tri-fill"/>
            ${edge(1, 0, 1)}${edge(0, 2, 2)}${edge(2, 1, 3)}
            ${D.map((d, i) => `<g class="tri-node"${step(i + 1)}><circle cx="${P[i][0]}" cy="${P[i][1]}" r="34" fill="${d.col}"/><circle cx="${P[i][0]}" cy="${P[i][1]}" r="34" fill="none" stroke="${d.col}" stroke-width="3" class="tri-pulse"/><text x="${P[i][0]}" y="${P[i][1] + 9}" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">${esc(d.short)}</text></g>`).join("")}
            <g class="tri-center"${step(D.length)}><text x="300" y="330" text-anchor="middle" font-size="22" font-weight="700" fill="currentColor" opacity=".75">Nachhaltigkeits-</text><text x="300" y="358" text-anchor="middle" font-size="22" font-weight="700" fill="currentColor" opacity=".75">dreieck</text><text x="300" y="410" text-anchor="middle" font-size="40" font-weight="800" fill="#1B90FF">SAP</text></g>
          </svg></div>
        </div>${s.note ? `<p class="small" style="margin-top:14px">${rich(s.note)}</p>` : ""}</div>${foot(s)}`,
      steps: D.length,
    };
  };


  // Kennzahlen links, Säulen rechts (Zusammenlegung GJ 2025 + Cloud-Umsatz-Entwicklung)
  R.numbers = (s) => {
    const W = 860, H = 470, max = Math.max(...s.data.map((d) => d.v)) * 1.18, bw = 150, gap = (W - 60 - bw * s.data.length) / (s.data.length + 1);
    const k0 = 1, b0 = 2;
    return {
      html: `${head(s)}<div class="numbers"><div class="num-kpis">${s.kpis.map((k) => `<div class="panel kpi"${step(k0)}><div class="v tab" data-count="${k.n}" data-dec="${k.dec || 0}">${esc(k.v)}<small>${esc(k.u || "")}</small></div><div class="l">${rich(k.l)} <span class="d">${esc(k.d || "")}</span></div></div>`).join("")}<p class="small">${rich(s.note)}</p></div>
        <div class="panel num-chart"><div class="eyebrow">${esc(s.chartH)}</div><svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="${esc(s.aria)}"><line x1="30" x2="${W}" y1="${H - 50}" y2="${H - 50}" stroke="currentColor" opacity=".25"/>
          ${s.data.map((d, i) => { const x = 30 + gap + i * (bw + gap), h = (d.v / max) * (H - 110), y = H - 50 - h;
            return `<g class="grow-bar"${step(b0 + i)}><rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="10" fill="${i === s.data.length - 1 ? "#1B90FF" : "#8FA6BF"}"/><text x="${x + bw / 2}" y="${y - 16}" text-anchor="middle" font-size="28" font-weight="800" fill="currentColor">${esc(d.show)}</text><text x="${x + bw / 2}" y="${H - 16}" text-anchor="middle" font-size="20" fill="currentColor" opacity=".75">${esc(d.k)}</text></g>`; }).join("")}</svg><p class="src">${rich(s.unit)}</p></div></div>${foot(s)}`,
      steps: b0 + s.data.length - 1,
    };
  };

  // ---------- Backbone-Animation (Startseite und Schluss) ----------
  function backbone(cv) {
    const mode = cv.dataset.backbone;
    const ctx = cv.getContext("2d"); let w, h, dpr, nodes = [], edges = [], t0 = performance.now(), raf;
    const labels = ["Vertrieb", "Einkauf", "Produktion", "Logistik", "Finanzen", "Personal", "Service", "Analytik"];
    function layout() {
      dpr = Math.min(2, devicePixelRatio || 1); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cx = w * (mode === "end" ? .2 : mode === "chap" ? .78 : .76), cy = h * (mode === "chap" ? .42 : .48), R = Math.min(w, h) * (mode === "chap" ? .26 : .3); nodes = [{ x: cx, y: cy, core: 1 }];
      labels.forEach((l, i) => { const a = i / labels.length * Math.PI * 2 - Math.PI / 2; nodes.push({ x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R * .9, l }); });
      let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
      for (let i = 0; i < 46; i++) { const a = rnd() * Math.PI * 2, d = R * (1.25 + rnd() * 1.3); nodes.push({ x: cx + Math.cos(a) * d * 1.25, y: cy + Math.sin(a) * d * .85, f: 1 }); }
      edges = []; for (let i = 1; i <= labels.length; i++) { edges.push([0, i]); edges.push([i, i % labels.length + 1]); }
      for (let i = labels.length + 1; i < nodes.length; i++) { let best = 1, bd = 1e9; for (let j = 1; j < i; j++) { const d = (nodes[i].x - nodes[j].x) ** 2 + (nodes[i].y - nodes[j].y) ** 2; if (d < bd && j !== i) { bd = d; best = j; } } edges.push([i, best]); }
    }
    function draw(now) {
      const t = (now - t0) / 1000; ctx.clearRect(0, 0, w, h);
      edges.forEach(([a, b], k) => { const A = nodes[a], B = nodes[b], far = A.f || B.f; ctx.strokeStyle = far ? "rgba(27,144,255,.12)" : "rgba(27,144,255,.42)"; ctx.lineWidth = far ? 1 : 1.6; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
        if (!reduce && !far) { const p = ((t * .35 + k * .137) % 1); ctx.fillStyle = "rgba(209,239,255,.95)"; ctx.beginPath(); ctx.arc(A.x + (B.x - A.x) * p, A.y + (B.y - A.y) * p, 2.6, 0, 7); ctx.fill(); } });
      nodes.forEach((n) => { if (n.core) { const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, 90); g.addColorStop(0, "rgba(0,112,242,.55)"); g.addColorStop(1, "rgba(0,112,242,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(n.x, n.y, 90, 0, 7); ctx.fill(); ctx.fillStyle = "#0070F2"; ctx.beginPath(); ctx.arc(n.x, n.y, 16 + (reduce ? 0 : Math.sin(t * 2) * 1.5), 0, 7); ctx.fill(); return; }
        ctx.fillStyle = n.f ? "rgba(143,166,191,.35)" : "#1B90FF"; ctx.beginPath(); ctx.arc(n.x, n.y, n.f ? 2 : 6, 0, 7); ctx.fill();
        if (n.l && w > 1300 && mode === "hero") { ctx.fillStyle = "rgba(209,239,255,.78)"; ctx.font = "600 14px Inter, sans-serif"; ctx.textAlign = "center"; ctx.fillText(n.l, n.x, n.y - 14); } });
      if (!reduce) raf = requestAnimationFrame(draw);
    }
    layout(); draw(performance.now());
    const ro = new ResizeObserver(() => { layout(); if (reduce) draw(performance.now()); }); ro.observe(cv);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }

  function countUp(el) {
    if (reduce) return;
    el.querySelectorAll("[data-count]").forEach((n) => {
      const target = parseFloat(n.dataset.count); if (!isFinite(target)) return;
      const dec = +n.dataset.dec || 0, small = n.querySelector("small"), smallHTML = small ? small.outerHTML : "", t0 = performance.now(), D = 900;
      const tick = (now) => { const p = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - p, 3); n.innerHTML = de(target * e, dec) + smallHTML; if (p < 1) requestAnimationFrame(tick); else n.innerHTML = de(target, dec) + smallHTML; };
      requestAnimationFrame(tick);
    });
  }

  // ---------- Folie bauen ----------
  // KI-Kennzeichnung auf jeder Folie (Präsentation und Webseite)
  const KI_MARK = `<div class="ki-mark" role="note">✦ Folie mit KI erstellt · Claude (Anthropic)</div>`;
  function build(s, mode) {
    const r = (R[s.type] || R.text)(s);
    const el = document.createElement("article");
    el.className = `slide ${s.theme || "dark"}`; el.dataset.id = s.id; el.innerHTML = r.html + KI_MARK;
    const ctx = { mode, onStep: null, steps: r.steps };
    if (r.init) r.init(el, ctx);
    el.querySelectorAll("canvas.backbone").forEach((cv) => { const st = backbone(cv), prev = el._stop; el._stop = () => { st(); prev && prev(); }; });
    el.querySelectorAll('[data-act="start"]').forEach((b) => b.addEventListener("click", () => Pres.open(0)));
    return { el, ctx };
  }

  // ---------- Explore ----------
  function renderExplore() {
    const main = document.getElementById("explore"); main.innerHTML = "";
    const nav = document.querySelector(".topbar nav");
    nav.innerHTML = C.chapters.map((c) => `<a href="#k-${c.id}">${esc(c.num)} ${esc(c.short)}</a>`).join("");
    C.chapters.forEach((c) => {
      const sec = document.createElement("section"); sec.className = "chap"; sec.id = "k-" + c.id;
      C.slides.filter((s) => s.chap === c.id).forEach((s) => sec.appendChild(build(s, "explore").el));
      main.appendChild(sec);
    });
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !e.target._done) { e.target._done = 1; countUp(e.target); } }), { threshold: .3 });
    main.querySelectorAll(".slide").forEach((s) => io.observe(s));
    const links = [...nav.querySelectorAll("a")];
    const io2 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
    main.querySelectorAll("section.chap").forEach((s) => io2.observe(s));
    const go = () => { const id = location.hash.slice(1); if (id) { const t = document.getElementById(id); if (t) { if (t.tagName === "DIV") t.closest("details")?.setAttribute("open", ""); t.scrollIntoView(); } } };
    addEventListener("hashchange", go); setTimeout(go, 50);
  }

  // ---------- Präsentation ----------
  const Pres = (() => {
    const root = document.getElementById("pres"), stage = root.querySelector(".stage"), bar = root.querySelector(".hud i"), meta = root.querySelector(".meta");
    const ov = document.getElementById("overview"); const list = C.slides.filter((s) => !s.exploreOnly);
    let i = 0, st = 0, cur = null, lastFocus = null;
    // Intro-Video: läuft beim Start ab Folie 1, danach Überblendung in die Startfolie
    const intro = document.getElementById("intro"), iv = intro && intro.querySelector("video"); let introOn = false, introWait = false, introT = 0;
    // Vorladen: Das ganze Video wird im Hintergrund als Datei in den Speicher geholt und erst dann abgespielt.
    // So ruckelt nichts, auch wenn die Verbindung schwankt. Auflösung passend zum Gerät (720p Handy, 1080p Beamer/Laptop).
    const ld = { url: null, ready: false, direct: false, started: false };
    if (intro) intro.insertAdjacentHTML("beforeend", `<div class="ld" aria-live="polite"><i><b></b></i><span>Intro wird geladen …</span></div><button class="tap" type="button"><span>▶</span> Intro mit Ton starten</button><div class="ki-mark">✦ Video mit KI erstellt</div>`);
    const ldBar = intro && intro.querySelector(".ld b"), ldTxt = intro && intro.querySelector(".ld span");
    function pickSrc() {
      const big = Math.max(screen.width, screen.height) * (devicePixelRatio || 1) >= 1700, c = navigator.connection || {};
      const slow = c.saveData || /2g|3g/.test(c.effectiveType || "");
      return iv.canPlayType('video/mp4; codecs="avc1.640028"') ? `media/intro-${big && !slow ? 1080 : 720}.mp4` : "media/intro-720.webm";
    }
    function setPct(p) { if (ldBar) ldBar.style.width = Math.round(p * 100) + "%"; if (ldTxt) ldTxt.textContent = p < 1 ? `Intro wird geladen … ${Math.round(p * 100)} %` : "Intro bereit"; }
    function direct(src) { ld.direct = true; iv.preload = "auto"; iv.src = src; iv.load(); }
    function preload() {
      if (!iv || ld.started) return; ld.started = true; const src = pickSrc();
      if (location.protocol === "file:" || !window.fetch || !window.ReadableStream) return direct(src);
      fetch(src).then(async (r) => {
        if (!r.ok || !r.body) throw new Error("http " + r.status);
        const total = +r.headers.get("content-length") || 0, rd = r.body.getReader(), parts = []; let got = 0;
        for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; if (total) setPct(Math.min(.99, got / total)); }
        ld.url = URL.createObjectURL(new Blob(parts, { type: src.endsWith(".webm") ? "video/webm" : "video/mp4" }));
        iv.src = ld.url; iv.load(); ld.ready = true; setPct(1); if (introWait) startIntro();
      }).catch(() => { direct(src); if (introWait) iv.addEventListener("canplaythrough", () => introWait && startIntro(), { once: true }); });
    }
    const isReady = () => ld.ready || (ld.direct && iv.readyState >= 4);
    function startIntro() {
      introWait = false; clearTimeout(introT); intro.classList.remove("wait", "blocked");
      try { iv.currentTime = 0; } catch (e) { }
      const p = iv.play(); if (p && p.catch) p.catch(() => intro.classList.add("blocked")); // iOS: Ton nur nach Antippen
    }
    function playIntro() {
      if (!iv) return false; introOn = true; intro.classList.remove("out", "blocked"); intro.classList.add("on"); stage.innerHTML = "";
      preload();
      if (isReady()) startIntro();
      else {
        introWait = true; intro.classList.add("wait");
        if (ld.direct) iv.addEventListener("canplaythrough", () => introWait && startIntro(), { once: true });
        clearTimeout(introT); introT = setTimeout(() => introWait && endIntro(), 25000); // sehr langsames Netz: direkt zur Präsentation
      }
      return true;
    }
    function endIntro() {
      if (!introOn) return; introOn = false; introWait = false; clearTimeout(introT); show(0); iv.pause(); intro.classList.add("out");
      setTimeout(() => { if (!introOn) intro.classList.remove("on", "out", "wait", "blocked"); }, 700);
    }
    if (iv) {
      iv.removeAttribute("preload"); iv.querySelectorAll("source").forEach((s) => s.remove());
      iv.addEventListener("ended", endIntro); intro.querySelector(".skip").addEventListener("click", endIntro);
      intro.querySelector(".tap").addEventListener("click", startIntro);
      const go = () => (navigator.connection && navigator.connection.saveData ? null : preload());
      if (document.readyState === "complete") setTimeout(go, 300); else addEventListener("load", () => setTimeout(go, 300));
      document.querySelectorAll('[data-act="start"]').forEach((b) => b.addEventListener("pointerenter", preload, { once: true }));
    }
    // Bühne: 16:9 so groß wie möglich, ohne Notch/Home-Balken zu überdecken
    root.insertAdjacentHTML("beforeend", `<i class="safe" aria-hidden="true"></i>
      <div class="rot" role="note"><div class="rot-ph" aria-hidden="true"><i></i></div><p>Handy quer halten für die Präsentation</p><button type="button" class="btn ghost">Trotzdem hochkant</button></div>
      <div id="qr" role="dialog" aria-label="QR-Code zur Präsentation"><div class="qr-card"><img alt="QR-Code" width="300" height="300"><p class="qr-t">Präsentation aufs eigene Handy</p><p class="qr-u"></p><button type="button" class="btn">Schließen</button></div></div>`);
    const safe = root.querySelector(".safe"), rot = root.querySelector(".rot"), qr = root.querySelector("#qr");
    const canon = document.querySelector('link[rel="canonical"]'), siteUrl = canon ? canon.href : "";
    if (siteUrl) { qr.querySelector("img").src = "media/qr.svg"; qr.querySelector(".qr-u").textContent = siteUrl.replace(/^https:\/\//, "").replace(/\/$/, ""); }
    else root.querySelector('[data-c="qr"]')?.remove();
    let rotOk = false; rot.querySelector("button").addEventListener("click", () => { rotOk = true; fit(); });
    qr.querySelector("button").addEventListener("click", () => qr.classList.remove("on"));
    function fit() {
      const vv = window.visualViewport, W = vv ? vv.width : innerWidth, H = vv ? vv.height : innerHeight, cs = getComputedStyle(safe);
      const l = parseFloat(cs.paddingLeft) || 0, r = parseFloat(cs.paddingRight) || 0, t = parseFloat(cs.paddingTop) || 0, b = parseFloat(cs.paddingBottom) || 0;
      const w = W - l - r, h = H - t - b, k = Math.min(w / 1920, h / 1080);
      stage.style.transform = `translate(${l + (w - 1920 * k) / 2}px, ${t + (h - 1080 * k) / 2}px) scale(${k})`;
      root.style.setProperty("--k", k); root.classList.toggle("tall", H - 1080 * k > 140);
      rot.classList.toggle("on", !rotOk && H > W * 1.2 && W < 700);
    }
    // Steuerleiste blendet sich aus, solange niemand die Maus bewegt (Klicker und Tastatur stören so nicht)
    let idleT = 0; const wake = () => { root.classList.remove("idle"); clearTimeout(idleT); idleT = setTimeout(() => root.classList.add("idle"), 2800); };
    root.addEventListener("pointermove", (e) => e.pointerType === "mouse" && wake()); root.addEventListener("pointerdown", wake);
    function apply() { cur.el.querySelectorAll("[data-step]").forEach((n) => n.classList.toggle("pending", +n.dataset.step > st)); if (cur.ctx.onStep) cur.ctx.onStep(st); }
    function show(n, s0 = 0, dir = 1) {
      if (cur && cur.el._stop) cur.el._stop();
      i = Math.max(0, Math.min(list.length - 1, n)); cur = build(list[i], "pres"); st = s0 === "end" ? cur.ctx.steps : s0;
      stage.innerHTML = ""; cur.el.classList.add("enter"); if (dir < 0) cur.el.classList.add("back"); stage.appendChild(cur.el); apply(); countUp(cur.el);
      const ch = C.chapters.find((c) => c.id === list[i].chap);
      bar.style.width = ((i + 1) / list.length) * 100 + "%"; meta.textContent = `${ch ? ch.num + " · " + ch.short + "   " : ""}${i + 1} / ${list.length}`;
    }
    const next = () => { if (st < cur.ctx.steps) { st++; apply(); } else if (i < list.length - 1) show(i + 1, 0, 1); };
    const prev = () => { if (st > 0) { st--; apply(); } else if (i > 0) show(i - 1, "end", -1); };
    function open(n = 0) {
      lastFocus = document.activeElement; root.classList.add("on"); document.body.classList.add("pres"); document.body.style.overflow = "hidden"; fit(); wake();
      if (!(n === 0 && playIntro())) show(n);
      try {
        const p = document.documentElement.requestFullscreen && document.documentElement.requestFullscreen({ navigationUI: "hide" });
        if (p && p.then) p.then(() => { if (matchMedia("(pointer: coarse)").matches && screen.orientation && screen.orientation.lock) screen.orientation.lock("landscape").catch(() => {}); }).catch(() => {});
      } catch (e) { /* Fallback: Vollfenster-Bühne bleibt */ }
    }
    function close() { if (introOn) { introOn = false; introWait = false; iv.pause(); intro.classList.remove("on", "out", "wait", "blocked"); } qr.classList.remove("on"); root.classList.remove("on"); ov.classList.remove("on"); document.body.classList.remove("pres"); document.body.style.overflow = ""; if (cur && cur.el._stop) cur.el._stop(); stage.innerHTML = ""; try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) { } if (lastFocus) lastFocus.focus(); }
    function overview() {
      if (ov.classList.toggle("on")) {
        ov.innerHTML = `<h2>Übersicht · ${list.length} Ansichten</h2><div class="ov">${list.map((s, k) => { const ch = C.chapters.find((c) => c.id === s.chap); return `<button data-k="${k}" class="${k === i ? "cur" : ""}"><b>${esc(ch ? ch.num + " " + ch.short : "")} · ${k + 1}</b><span>${esc((s.title || "").replace(/\*\*/g, "").replace(/\[Q\d+\]/g, ""))}</span></button>`; }).join("")}</div><p class="keys">→ / Leertaste weiter · ← zurück · Pos1/Ende · O Übersicht · F Vollbild · Esc beenden</p>`;
        ov.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { ov.classList.remove("on"); show(+b.dataset.k); }));
        ov.querySelector("button.cur")?.focus();
      }
    }
    const refit = () => root.classList.contains("on") && fit();
    addEventListener("resize", refit); addEventListener("orientationchange", () => setTimeout(refit, 250)); if (window.visualViewport) visualViewport.addEventListener("resize", refit);
    const fs = () => { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch (x) { } };
    const qrToggle = () => siteUrl && qr.classList.toggle("on");
    root.querySelector('[data-c="prev"]').addEventListener("click", prev); root.querySelector('[data-c="next"]').addEventListener("click", next);
    root.querySelector('[data-c="ov"]').addEventListener("click", overview); root.querySelector('[data-c="x"]').addEventListener("click", close);
    root.querySelector('[data-c="fs"]')?.addEventListener("click", fs); root.querySelector('[data-c="qr"]')?.addEventListener("click", qrToggle);
    if (!document.fullscreenEnabled) root.querySelector('[data-c="fs"]')?.remove(); // iPhone kennt kein Vollbild für Seiten
    // Tippen/Klicken: rechts weiter, auf dem Touchscreen im linken Drittel zurück
    stage.addEventListener("click", (e) => { if (e.target.closest("button, a, [role=button], summary, input")) return; (touchTap && e.clientX < innerWidth / 3 ? prev : next)(); });
    let touchTap = false; root.addEventListener("pointerdown", (e) => (touchTap = e.pointerType !== "mouse"));
    let tx = null; root.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
    root.addEventListener("touchend", (e) => { if (tx === null) return; const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) (d < 0 ? next : prev)(); tx = null; });
    addEventListener("keydown", (e) => {
      if (e.target.closest && e.target.closest("input, textarea, select, [contenteditable]")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const on = root.classList.contains("on");
      if (!on) { if (e.key === "p" || e.key === "P") { e.preventDefault(); open(0); } return; }
      if (introOn) { if (["Escape", "ArrowRight", " ", "Enter", "PageDown"].includes(e.key)) { e.preventDefault(); endIntro(); } return; }
      if (qr.classList.contains("on")) { if (["Escape", "q", "Q"].includes(e.key)) { e.preventDefault(); qr.classList.remove("on"); } return; }
      if (ov.classList.contains("on") && !["o", "O", "Escape"].includes(e.key)) return;
      const k = e.key; root.classList.add("idle");
      if (k === "q" || k === "Q") { e.preventDefault(); qrToggle(); return; }
      if (["ArrowRight", " ", "PageDown", "Enter"].includes(k)) { if (k === "Enter" && e.target.closest("button,[role=button]")) return; e.preventDefault(); next(); }
      else if (["ArrowLeft", "PageUp", "Backspace"].includes(k)) { e.preventDefault(); prev(); }
      else if (k === "Home") { e.preventDefault(); show(0); } else if (k === "End") { e.preventDefault(); show(list.length - 1, "end"); }
      else if (k === "o" || k === "O") { e.preventDefault(); overview(); }
      else if (k === "f" || k === "F") fs();
      else if (k === "Escape") { if (ov.classList.contains("on")) ov.classList.remove("on"); else close(); }
    });
    return { open, close, show, endIntro, list: () => list, state: () => ({ i, st, steps: cur && cur.ctx.steps, intro: introOn }) };
  })();
  window.SAPPres = Pres;

  document.querySelectorAll('[data-act="start"]').forEach((b) => b.addEventListener("click", () => Pres.open(0)));
  renderExplore();
})();
