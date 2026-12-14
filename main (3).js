// Renders every page from data.js and builds the shared header and footer. You normally don't need to edit this file.
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const set = (id, html) => { const e = $(id); if (e) e.innerHTML = html; return e; };
  const inNet = location.pathname.includes("/network/");
  const B = inNet ? "" : "network/"; // prefix for transit pages
  const R = "";                      // shared files are copied into each folder
  const address = SITE.server.address || "";
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  // ---- Shared header and footer ----
  const NAV = [
    { href: "plan.html", label: "Plan a trip" }, { href: "map.html", label: "Map" }, { href: "services.html", label: "Services" },
    { href: "alerts.html", label: "Alerts", badge: true }, { href: "regional.html", label: "Regional Rail" }, { href: "ride.html", label: "How to ride" }
  ];
  const MORE = [{ href: "news.html", label: "News" }, { href: "gallery.html", label: "Gallery" }, { href: "about.html", label: "About" }, { href: "jobs.html", label: "Jobs" }];
  const cur = (h) => (h === page ? ' aria-current="page"' : "");
  const live = (SITE.alerts || []).filter((a) => a.level === "delay" || a.level === "closure").length;
  const top = $("site-top");
  if (top) top.innerHTML = `
    ${SITE.notice && SITE.notice.show ? `<div class="notice"><p><strong>${esc(SITE.notice.text)}</strong></p></div>` : ""}
    <div class="util"><div class="wrap util-in">
      <a class="brand" href="index.html" aria-label="Transport for Pacificana, home"><img class="logo" src="${R}logo.png" alt="Transport for Pacificana" width="275" height="54"></a>
      <nav class="util-nav" aria-label="More">${MORE.map((n) => `<a href="${B}${n.href}"${cur(n.href)}>${n.label}</a>`).join("")}</nav>
      <button type="button" class="theme" id="theme-toggle" aria-pressed="false" aria-label="Night mode" title="Night mode">
        <svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="currentColor"/></svg>
        <svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </div></div>
    <nav class="primary" aria-label="Main"><div class="wrap primary-in">
      <button type="button" class="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="primary-links"><span class="mb-bars" aria-hidden="true"></span>Menu</button>
      <div class="primary-links" id="primary-links">
        ${NAV.map((n) => `<a href="${B}${n.href}"${cur(n.href)}>${n.label}${n.badge && live ? `<span class="badge" aria-label="${live} active alerts">${live}</span>` : ""}</a>`).join("")}
        <span class="m-only">${MORE.map((n) => `<a href="${B}${n.href}"${cur(n.href)}>${n.label}</a>`).join("")}</span>
      </div>
    </div></nav>`;
  const foot = $("site-foot");
  if (foot) foot.innerHTML = `
    <footer class="foot"><div class="wrap foot-grid">
      <div class="foot-brand"><img class="logo" src="${R}logo.png" alt="Transport for Pacificana" width="275" height="54">
        <p>Transport for Pacificana is a fictional organization in Minecraft. It is not affiliated with Mojang, Microsoft, or any real transit agency.</p></div>
      <nav aria-label="Travel"><p class="foot-h">Travel</p><a href="${B}plan.html">Plan a trip</a><a href="${B}map.html">Network map</a><a href="${B}services.html">Services</a><a href="${B}alerts.html">Service alerts</a></nav>
      <nav aria-label="Riding"><p class="foot-h">Riding</p><a href="${B}regional.html">Regional Rail</a><a href="${B}ride.html">How to ride</a><a href="${B}ride.html#rules">Rules</a></nav>
      <nav aria-label="Transport for Pacificana"><p class="foot-h">Transport for Pacificana</p><a href="${inNet ? "../" : ""}index.html">Home</a><a href="${B}about.html">About</a><a href="${B}news.html">News</a><a href="${B}gallery.html">Gallery</a><a href="${B}jobs.html">Jobs</a></nav>
      <div class="foot-join"><p class="foot-h">Join the server</p><p class="foot-addr">Join with the Pacificana modpack</p><p class="foot-ver">Minecraft ${esc(SITE.server.version)}</p><a class="more" href="${esc(SITE.discord.invite)}" target="_blank" rel="noopener">Join the Discord</a></div>
    </div></footer>`;
  const mb = $("menu-btn");
  if (mb) mb.addEventListener("click", () => { const o = mb.getAttribute("aria-expanded") !== "true"; mb.setAttribute("aria-expanded", String(o)); $("primary-links").classList.toggle("open", o); });

  // ---- Night mode ----
  const root = document.documentElement, tbtn = $("theme-toggle");
  let stored = null;
  try { stored = localStorage.getItem("pta-theme"); } catch (e) { /* ignore */ }
  const applyTheme = (t) => { root.dataset.theme = t; if (tbtn) tbtn.setAttribute("aria-pressed", String(t === "dark")); };
  applyTheme(stored || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  if (tbtn) tbtn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("pta-theme", next); } catch (e) { /* ignore */ }
  });

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    const label = btn.textContent;
    const done = () => { btn.textContent = "Copied"; setTimeout(() => { btn.textContent = label; }, 1600); };
    btn.addEventListener("click", () => {
      const fallback = () => {
        const t = document.createElement("textarea");
        t.value = address; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(t); t.select();
        try { document.execCommand("copy"); done(); } catch (e) { /* ignore */ }
        document.body.removeChild(t);
      };
      try { navigator.clipboard.writeText(address).then(done, fallback); } catch (e) { fallback(); }
    });
  });

  // ---- Home page text ----
  if ($("hero-title")) { $("hero-title").textContent = SITE.hero.headline; $("hero-sub").textContent = SITE.hero.sub; }
  if ($("server-address")) { $("server-address").textContent = address; $("server-version").textContent = "Minecraft " + SITE.server.version; }
  if ($("discord-join")) $("discord-join").href = SITE.discord.invite;

  // ---- Modes, status board, alerts ----
  const modeById = {};
  SITE.modes.forEach((m) => { modeById[m.id] = m; });
  const bullet = (m, cls) => `<span class="bullet ${cls || ""}" style="--c:${esc(m.color)};--t:${esc(m.textColor || "#fff")}" aria-hidden="true">${esc(m.letter)}</span>`;
  function statusOf(id) {
    let s = "good";
    (SITE.alerts || []).forEach((a) => {
      if (a.mode !== id && a.mode !== "all") return;
      if (a.level === "closure") s = "closure"; else if (a.level === "delay" && s !== "closure") s = "delay";
    });
    return s;
  }
  const stText = { good: "Good service", delay: "Delays", closure: "Suspended" };
  set("board-rows", SITE.modes.map((m) => {
    const s = statusOf(m.id);
    return `<li>${bullet(m)}<span class="b-name">${esc(m.name)}</span><span class="b-st st-${s}"><i></i>${stText[s]}</span></li>`;
  }).join(""));

  const modeLink = (m) => m.link || (m.id === "regional" ? B + "regional.html" : B + "services.html#mode-" + m.id);
  set("modes-list", SITE.modes.map((m) => `
    <li id="mode-${esc(m.id)}" class="${m.photo ? "has-photo" : ""}">${bullet(m, "big")}
      <div><h3>${esc(m.name)}</h3><p>${esc(m.text)}</p>${m.link ? `<a class="more" href="${esc(m.link)}">${esc(m.linkLabel || "Learn more")}</a>` : ""}</div>
      ${m.photo ? `<img class="mode-photo" src="${esc(m.photo)}" alt="${esc(m.photoAlt || m.name)}" loading="lazy">` : ""}
    </li>`).join(""));
  set("home-modes", SITE.modes.map((m) => `
    <li style="--c:${esc(m.color)}"><a class="tile" href="${esc(modeLink(m))}">${bullet(m, "big")}<span class="t-name">${esc(m.name)}</span><span class="t-text">${esc(m.text)}</span><span class="t-more">View service</span></a></li>`).join(""));

  const rank = { closure: 0, delay: 1, info: 2 };
  const alerts = (SITE.alerts || []).slice().sort((a, b) => (rank[a.level] ?? 3) - (rank[b.level] ?? 3));
  const tag = { info: "Notice", delay: "Delay", closure: "Suspended" };
  const alertHTML = (a) => {
    const m = modeById[a.mode];
    return `
    <article class="alert" data-level="${esc(a.level || "info")}">
      <span class="al-tag">${esc(tag[a.level] || tag.info)}</span>
      <div class="al-body"><p class="al-mode">${m ? bullet(m, "small") + esc(m.name) : "All services"}</p><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p>${a.date ? `<p class="al-date">${esc(a.date)}</p>` : ""}</div>
    </article>`;
  };
  if ($("svc-ok")) $("svc-ok").hidden = alerts.length > 0;
  set("alerts-list", alerts.map(alertHTML).join(""));
  if ($("home-alerts")) $("home-alerts").innerHTML = alerts.length ? alerts.slice(0, 2).map(alertHTML).join("") : `<p class="svc-ok"><i></i><span>Good service. Everything is running normally.</span></p>`;

  // ---- Network map viewer ----
  const mapCfg = SITE.map || {};
  if ($("mapv")) {
    if (!mapCfg.image) { $("map-empty").hidden = false; } else {
    $("map-empty").hidden = true; $("mapv").hidden = false;
    const img = $("mapv-img"), view = $("mapv-view");
    img.src = mapCfg.image; img.alt = mapCfg.alt || "Network map";
    $("mz-open").href = mapCfg.image;
    let z = 1;
    const setZoom = (nz) => {
      nz = Math.max(1, Math.min(4, nz));
      const cx = (view.scrollLeft + view.clientWidth / 2) / (view.scrollWidth || 1);
      const cy = (view.scrollTop + view.clientHeight / 2) / (view.scrollHeight || 1);
      z = nz; img.style.width = (z * 100) + "%";
      view.scrollLeft = cx * view.scrollWidth - view.clientWidth / 2;
      view.scrollTop = cy * view.scrollHeight - view.clientHeight / 2;
      view.classList.toggle("zoomed", z > 1);
    };
    $("mz-in").addEventListener("click", () => setZoom(z * 1.5));
    $("mz-out").addEventListener("click", () => setZoom(z / 1.5));
    $("mz-fit").addEventListener("click", () => setZoom(1));
    let drag = null;
    view.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.button !== 0) return; drag = { x: e.clientX, y: e.clientY, l: view.scrollLeft, t: view.scrollTop }; view.setPointerCapture(e.pointerId); view.classList.add("grab"); });
    view.addEventListener("pointermove", (e) => { if (!drag) return; view.scrollLeft = drag.l - (e.clientX - drag.x); view.scrollTop = drag.t - (e.clientY - drag.y); });
    const endDrag = () => { drag = null; view.classList.remove("grab"); };
    view.addEventListener("pointerup", endDrag); view.addEventListener("pointercancel", endDrag);
  }
  }

  // ---- Trip planner and routes ----
  const NET = SITE.network || { lines: [] };
  const lineById = {};
  NET.lines.forEach((l) => { lineById[l.id] = l; });
  const lum = (hex) => { const n = parseInt(hex.replace("#", ""), 16); const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(n >> 16) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255); };
  const lineBullet = (l, size) => {
    const m = modeById[l.mode] || { letter: "?", color: "#555" };
    const c = l.color || m.color;
    return `<span class="bullet ${size || ""}${String(l.letter || m.letter).length > 2 ? " wide" : ""}" style="--c:${esc(c)};--t:${lum(c) > 0.35 ? "#0f1e44" : "#ffffff"}" aria-hidden="true">${esc(l.letter || m.letter)}</span>`;
  };
  const stationSet = new Set();
  const atStation = {};
  NET.lines.forEach((l) => l.stops.forEach((s, i) => { stationSet.add(s); (atStation[s] = atStation[s] || []).push({ line: l.id, idx: i }); }));
  const stationList = Array.from(stationSet).sort();
  if ($("plan-sample")) $("plan-sample").hidden = !NET.sample;

  function findStation(text) {
    const t = text.trim().toLowerCase();
    if (!t) return null;
    const exact = stationList.find((s) => s.toLowerCase() === t);
    if (exact) return exact;
    const part = stationList.filter((s) => s.toLowerCase().includes(t));
    return part.length === 1 ? part[0] : null;
  }
  // ---- Stop picker (custom dropdown) ----
  function makeCombo(input, next) {
    const box = input.parentNode, list = box.querySelector(".combo-list"), btn = box.querySelector(".combo-btn");
    let shown = [], active = -1;
    const chips = (s) => {
      const seen = new Set(), out = [];
      (atStation[s] || []).forEach((a) => { const l = lineById[a.line], k = (l.letter || "") + l.color; if (!seen.has(k)) { seen.add(k); out.push(lineBullet(l, "small")); } });
      return out.join("");
    };
    const isOpen = () => !list.hidden;
    const setActive = (i) => {
      active = i;
      Array.from(list.children).forEach((li, n) => li.setAttribute("aria-selected", String(n === i)));
      if (i >= 0 && list.children[i]) { input.setAttribute("aria-activedescendant", list.children[i].id); list.children[i].scrollIntoView({ block: "nearest" }); }
      else input.removeAttribute("aria-activedescendant");
    };
    const close = () => { list.hidden = true; input.setAttribute("aria-expanded", "false"); setActive(-1); };
    const open = (filter) => {
      const q = (filter || "").trim().toLowerCase();
      shown = stationList.filter((s) => !q || s.toLowerCase().includes(q))
        .sort((a, b) => (b.toLowerCase().startsWith(q) - a.toLowerCase().startsWith(q)) || a.localeCompare(b));
      list.innerHTML = shown.length
        ? shown.map((s, n) => `<li role="option" id="${list.id}-${n}" data-i="${n}" aria-selected="false"><span class="co-name">${esc(s)}</span><span class="co-lines">${chips(s)}</span></li>`).join("")
        : `<li class="co-empty" role="presentation">No stops match what you typed.</li>`;
      list.hidden = false; input.setAttribute("aria-expanded", "true"); setActive(q && shown.length ? 0 : -1);
    };
    const choose = (s) => { input.value = s; close(); if (next && !next.value) next.focus(); else input.focus(); };
    input.addEventListener("input", () => open(input.value));
    input.addEventListener("focus", () => open(stationList.includes(input.value) ? "" : input.value));
    input.addEventListener("click", () => { if (!isOpen()) open(stationList.includes(input.value) ? "" : input.value); });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); if (!isOpen()) open(""); else setActive(Math.min(active + 1, shown.length - 1)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (isOpen()) setActive(Math.max(active - 1, 0)); }
      else if (e.key === "Enter" && isOpen() && active >= 0) { e.preventDefault(); choose(shown[active]); }
      else if (e.key === "Escape" && isOpen()) { e.preventDefault(); close(); }
      else if (e.key === "Tab") close();
    });
    list.addEventListener("mousedown", (e) => { e.preventDefault(); const li = e.target.closest("li[data-i]"); if (li) choose(shown[+li.dataset.i]); });
    btn.addEventListener("mousedown", (e) => { e.preventDefault(); if (isOpen()) close(); else { input.focus(); open(""); } });
    input.addEventListener("blur", close);
  }

  const CHANGE_COST = 4;
  function route(from, to) {
    const key = (s, l) => s + "|" + l;
    const dist = {}, prev = {}, open = [];
    (atStation[from] || []).forEach((a) => { dist[key(from, a.line)] = 0; open.push({ s: from, l: a.line, d: 0 }); });
    const done = {};
    let end = null;
    while (open.length) {
      open.sort((a, b) => a.d - b.d);
      const cur = open.shift(), k = key(cur.s, cur.l);
      if (done[k]) continue; done[k] = true;
      if (cur.s === to) { end = cur; break; }
      const line = lineById[cur.l], i = line.stops.indexOf(cur.s);
      const relax = (s, l, cost) => { const nk = key(s, l); if (done[nk]) return; const nd = cur.d + cost; if (dist[nk] === undefined || nd < dist[nk]) { dist[nk] = nd; prev[nk] = k; open.push({ s, l, d: nd }); } };
      if (i > 0) relax(line.stops[i - 1], cur.l, 1);
      if (i < line.stops.length - 1) relax(line.stops[i + 1], cur.l, 1);
      (atStation[cur.s] || []).forEach((a) => { if (a.line !== cur.l) relax(cur.s, a.line, CHANGE_COST); });
    }
    if (!end) return null;
    const path = []; let k = key(end.s, end.l);
    while (k) { const p = k.split("|"); path.unshift({ s: p[0], l: p[1] }); k = prev[k]; }
    const legs = [];
    path.forEach((p) => {
      const last = legs[legs.length - 1];
      if (last && last.line === p.l) { last.to = p.s; last.stops += 1; }
      else legs.push({ line: p.l, from: p.s, to: p.s, stops: 0 });
    });
    return legs.filter((l) => l.stops > 0);
  }
  function showTrip(from, to) {
    const out = $("trip");
    if (from === to) { out.innerHTML = `<p class="trip-msg">You're already there. Pick two different stops.</p>`; return; }
    const legs = route(from, to);
    if (!legs) { out.innerHTML = `<p class="trip-msg">We couldn't find a route between those stops. They may not be connected yet.</p>`; return; }
    const total = legs.reduce((n, l) => n + l.stops, 0);
    const changes = legs.length - 1;
    const items = legs.map((leg, i) => {
      const line = lineById[leg.line];
      const a = line.stops.indexOf(leg.from), b = line.stops.indexOf(leg.to);
      const toward = b > a ? line.stops[line.stops.length - 1] : line.stops[0];
      const change = i > 0 ? `<li class="chg"><span>Change at <strong>${esc(leg.from)}</strong></span></li>` : "";
      return `${change}<li class="leg">${lineBullet(line)}<div><h3>${esc(line.name)} <span class="toward">toward ${esc(toward)}</span></h3><p>${esc(leg.from)} to ${esc(leg.to)}, ${leg.stops} ${leg.stops === 1 ? "stop" : "stops"}</p></div></li>`;
    }).join("");
    out.innerHTML = `<p class="trip-sum"><strong>${esc(from)}</strong> to <strong>${esc(to)}</strong>: ${total} ${total === 1 ? "stop" : "stops"}, ${changes === 0 ? "no changes" : changes === 1 ? "1 change" : changes + " changes"}</p><ol class="legs">${items}</ol>`;
  }

  const say = (html) => { const o = $("trip") || $("quick-msg"); if (o) o.innerHTML = html; };
  document.querySelectorAll("form[data-planner]").forEach((form) => {
    const p = form.dataset.planner, quick = p === "quick";
    if (!NET.lines.length) { form.hidden = true; say(`<p class="empty">The trip planner is coming soon.</p>`); return; }
    const chev = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const mk = (k, label) => `<div class="field"><label class="flabel" for="${p}-${k}">${label}</label><div class="combo"><input id="${p}-${k}" name="${k}" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${p}-list-${k}" placeholder="Choose a stop" required><button type="button" class="combo-btn" tabindex="-1" aria-label="Show all stops">${chev}</button><ul class="combo-list" id="${p}-list-${k}" role="listbox" aria-label="${label} stops" hidden></ul></div></div>`;
    form.innerHTML = mk("from", "From") + `<button type="button" class="swap" aria-label="Swap From and To" title="Swap">&#8645;</button>` + mk("to", "To") + `<button type="submit" class="btn">Find route</button>`;
    const from = form.elements.from, to = form.elements.to;
    makeCombo(from, to); makeCombo(to, null);
    form.querySelector(".swap").addEventListener("click", () => { const a = from.value; from.value = to.value; to.value = a; });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = findStation(from.value), t = findStation(to.value);
      if (!f || !t) { say(`<p class="trip-msg">We couldn't find ${!f && !t ? "either stop" : !f ? "the starting stop" : "the destination"}. Pick a stop from the list.</p>`); return; }
      from.value = f; to.value = t;
      const q = "?from=" + encodeURIComponent(f) + "&to=" + encodeURIComponent(t);
      if (quick) { location.href = B + "plan.html" + q; return; }
      showTrip(f, t);
      try { history.replaceState(null, "", q); } catch (x) { /* ignore */ }
    });
    if (!quick) {
      const sp = new URLSearchParams(location.search), f = findStation(sp.get("from") || ""), t = findStation(sp.get("to") || "");
      if (f) from.value = f; if (t) to.value = t;
      if (f && t) showTrip(f, t);
    }
  });

  // Routes list on the Services page
  set("routes-list", SITE.modes.filter((m) => NET.lines.some((l) => l.mode === m.id)).map((m) => `
    <h3 class="routes-h">${bullet(m, "small")}${esc(m.name)} routes</h3>
    <ul class="routes">${NET.lines.filter((l) => l.mode === m.id).map((l) => `
      <li>${lineBullet(l)}<div class="r-main"><strong>${esc(l.name)}</strong><span>${esc(l.stops[0])} to ${esc(l.stops[l.stops.length - 1])}, ${l.stops.length} stops</span>
        <details><summary>Show all stops</summary><ol>${l.stops.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></details></div></li>`).join("")}</ul>`).join(""));

  // ---- Regional rail ----
  if ($("regional-name")) {
    $("regional-name").textContent = SITE.regional.name;
    $("regional-text").innerHTML = SITE.regional.text.map((p) => `<p>${esc(p)}</p>`).join("");
    $("fleet-list").innerHTML = SITE.regional.fleet.map((f) => `
      <article><div><h3>${esc(f.name)}</h3><p class="role">${esc(f.role)}</p></div><p>${esc(f.description)}</p></article>`).join("");
  }

  // ---- Ride, news, gallery, rules, about, team, jobs ----
  set("ride-steps", SITE.ride.map((s) => `<li>${s}</li>`).join(""));
  set("home-ride", SITE.ride.slice(0, 3).map((s) => `<li>${s}</li>`).join(""));
  const newsHTML = (n) => `
    <li class="${n.highlight ? "hl" : ""}"><span class="when">${esc(n.date)}</span>
    <div><h3>${esc(n.title)}${n.highlight ? '<span class="pill">New</span>' : ""}</h3><p>${esc(n.text)}</p></div></li>`;
  set("news-list", SITE.news.map(newsHTML).join(""));
  set("home-news", SITE.news.slice(0, 3).map(newsHTML).join(""));
  set("gallery-list", SITE.gallery.length
    ? SITE.gallery.map((g) => `<figure class="shot"><a href="${esc(g.src)}" target="_blank" rel="noopener"><img src="${esc(g.src)}" alt="${esc(g.caption || "Pacificana screenshot")}" loading="lazy"></a>${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ""}</figure>`).join("")
    : `<p class="empty">Screenshots are coming soon.</p>`);
  set("rules-list", SITE.rules.map((r) => `<li>${esc(r)}</li>`).join(""));
  set("about-text", SITE.about.map((p) => `<p>${esc(p)}</p>`).join(""));
  set("facts", Object.entries(SITE.facts).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join(""));
  if ($("team") && SITE.team.length) {
    $("team").hidden = false;
    $("team-list").innerHTML = SITE.team.map((m) => `<li><strong>${esc(m.name)}</strong><span>${esc(m.role)}</span></li>`).join("");
  }
  if ($("jobs-intro")) {
    $("jobs-intro").textContent = SITE.jobs.intro;
    $("jobs-apply").href = SITE.jobs.applyUrl;
    $("jobs-list").innerHTML = SITE.jobs.positions.map((j) => `<li><h3>${esc(j.title)}</h3><p>${esc(j.description)}</p></li>`).join("");
  }

  // ---- Live status ----
  if ($("status")) {
    const setStatus = (kind, text) => { $("status").className = "status " + kind; $("status-text").textContent = text; };
    try {
      fetch("https://api.mcsrvstat.us/3/" + encodeURIComponent(address)).then((r) => r.json()).then((d) => {
        if (d && d.online) setStatus("online", "Online" + (d.players && typeof d.players.online === "number" ? ", " + d.players.online + " playing" : ""));
        else if (d && d.online === false) setStatus("offline", "Offline");
        else setStatus("unknown", "Status unavailable");
      }).catch(() => setStatus("unknown", "Status unavailable"));
    } catch (e) { setStatus("unknown", "Status unavailable"); }
  }
  if ($("discord-counts")) {
    try {
      fetch("https://discord.com/api/v10/invites/" + encodeURIComponent(SITE.discord.code) + "?with_counts=true").then((r) => r.json()).then((d) => {
        if (d && d.approximate_member_count) $("discord-counts").textContent = `${d.approximate_presence_count || 0} online, ${d.approximate_member_count} members in the Discord`;
      }).catch(() => {});
    } catch (e) { /* ignore */ }
  }

  // ---- Train rolls in when the regional rail banner scrolls into view ----
  const shore = document.querySelector(".shore");
  if (shore && !reduce && "IntersectionObserver" in window) {
    shore.classList.add("wait");
    new IntersectionObserver((es, io) => es.forEach((e) => { if (e.isIntersecting) { shore.classList.add("go"); io.disconnect(); } }), { threshold: 0.35 }).observe(shore);
  }
})();
