/* Renamed games (Sep 27 2026, approved by Mr. Fung): old names still find the
   game in search (window.oldNamesFor) and old #anchors jump to the new card. */
(function () {
  var NAMES = {
 "Chinese Wall": "Castle Wall",
 "Hula Hut Knock Down": "Hoop Hut Knock Down",
 "Hula Hut / Hula Stick": "Hoop Hut / Hoop Stick",
 "Hula-hoop ball collect": "Hoop ball collect",
 "Hula Hut": "Hoop Hut",
 "Hula Balance": "Hoop Balance",
 "Hula Stick": "Hoop Stick",
 "Hulahoop Madness": "Hoop Madness",
 "Hula Hoop Madness": "Hoop Madness",
 "Hula hoop madness": "Hoop madness",
 "Hula Hoop Twister": "Hoop Twister",
 "Hula Hoop Bowling": "Hoop Target Bowling",
 "Hula hoop twirl": "Hoop twirl",
 "Gauntlet run": "Dodge Lane",
 "Gauntlet Run": "Dodge Lane",
 "Rikki Tikki": "Mongoose Tag",
 "Ultimate Warriors": "Three-Court Dodgeball",
 "Crazy Ball Soccer": "Wild Ball Soccer",
 "Crazy Beans": "Jumping Beans",
 "Crazy beans": "Jumping beans",
 "Balloon Keep-Up": "Beach Ball or Scarf Keep-Up",
 "Balloon Keep-Ups": "Beach Ball or Scarf Keep-Up",
 "Balloon Keep-Up station": "Beach Ball or Scarf Keep-Up",
 "Balloon keep-up station": "Beach Ball or Scarf keep-up station",
 "Gymball Dodgeball Mayhem": "Beach Ball Dodgeball Mayhem",
 "Dice Dribblers": "Dice Wave Dribble"
};
  var IDS = {
 "hula-hut-knock-down": "hoop-hut-knock-down",
 "hula-hut": "hoop-hut",
 "hula-balance": "hoop-balance",
 "hula-stick": "hoop-stick",
 "hulahoop-madness": "hoop-madness",
 "hula-hoop-twister": "hoop-twister",
 "hula-hoop-bowling": "hoop-target-bowling",
 "hula-hoop-twirl": "hoop-twirl",
 "hula-hoop-ball-collect": "hoop-ball-collect",
 "ultimate-warriors": "three-court-dodgeball",
 "crazy-ball-soccer": "wild-ball-soccer",
 "crazy-beans": "jumping-beans",
 "rikki-tikki": "mongoose-tag",
 "chinese-wall": "castle-wall",
 "gauntlet-run": "dodge-lane",
 "gauntlet": "dodge-lane",
 "balloon-keep-up": "beach-ball-or-scarf-keep-up",
 "balloon-keep-ups": "beach-ball-or-scarf-keep-up",
 "balloon-keep-up-station": "beach-ball-or-scarf-keep-up-station",
 "gymball-dodgeball-mayhem": "beach-ball-dodgeball-mayhem",
 "dice-dribblers": "dice-wave-dribble"
};
  window.RENAMED_GAMES = NAMES;
  window.oldNamesFor = function (name) {
    return Object.keys(NAMES).filter(function (o) { return NAMES[o] === name; }).join(" ");
  };
  function fix(replace) {
    var h = decodeURIComponent((location.hash || "").slice(1));
    if (!IDS[h]) return;
    if (replace) location.replace("#" + IDS[h]);
    else history.replaceState(null, "", location.pathname + location.search + "#" + IDS[h]);
  }
  fix(false);
  window.addEventListener("hashchange", function () { fix(true); });
})();
(function () {
  if (!document.querySelector('link[href^="palette.css"]')) {
    const pal = document.createElement("link");
    pal.rel = "stylesheet";
    pal.href = "palette.css";
    document.head.appendChild(pal);
  }
  /* SITE:START — single source of truth for the nav and month list.
     tools/build.js reads this block to write the static <nav> in every HTML
     page, so the no-JS nav, the sidebar and the mobile nav always match.
     After editing, run: node tools/build.js */
  const MONTHS = [
    ["September", "Soccer and Football"],
    ["October", "Football"],
    ["November", "Hockey"],
    ["December", "Games"],
    ["January", "Basketball"],
    ["February", "Ropes"],
    ["March", "Volleyball"],
    ["April", "Gymnastics"],
    ["May", "Track"],
    ["June", "Baseball"],
  ];
  /* Top nav. Games, Plans, Outcomes and More each have a short
     section menu (SUBNAV) that shows under them. "Month" opens the current month. */
  const NAV = [
    ["index.html", "Home"],
    ["games-of-the-week.html", "Games of the Week"],
    ["games-hub.html", "Games"],
    ["weekly-plans.html", "Plans"],
    ["month.html", "Month"],
    ["kindergarten.html", "Kindergarten"],
    ["outcomes.html", "Outcomes"],
    ["more.html", "More"],
  ];
  const SUBNAV = {
    "games-hub.html": [
      ["games.html", "Big-Group Games"],
      ["new-games.html", "New Games"],
      ["warmup-nogym.html", "Warm Up Games"],
      ["dodgeball.html", "Dodgeball"],
    ],
    "weekly-plans.html": [
      ["weekly-plans.html", "Weekly plans"],
      ["downloads.html", "Downloads"],
    ],
    "outcomes.html": [
      ["outcomes.html", "Outcomes"],
      ["rubric.html", "Sample rubric"],
      ["assessment-builder.html", "Assessment builder"],
    ],
    "more.html": [
      ["gymnastics.html", "Gymnastics"],
      ["track-day.html", "Track Day"],
      ["fitness.html", "Fitness"],
      ["how.html", "How to teach"],
      ["indigenous.html", "Indigenous games"],
    ],
  };
  /* SITE:END */
  function monthFile(name) {
    return `month-${String(name).toLowerCase()}.html`;
  }
  function file() {
    return (location.pathname.split("/").pop() || "index.html") || "index.html";
  }
  function currentMonthName() {
    const sy = window.SCHOOL_YEAR;
    if (sy && sy.currentMonth) return sy.currentMonth().name;
    const n = new Date().getMonth(); // 0-11
    const order = [4, 5, 6, 7, 8, 9, null, null, 0, 1, 2, 3]; // Jan..Dec → index in MONTHS
    const i = order[n];
    return MONTHS[i == null ? 0 : i][0];
  }
  function pageMonth() {
    const f = file();
    const m = /^month-([a-z]+)\.html$/.exec(f);
    if (m) return m[1];
    return "";
  }
  /* Which top-nav item a page belongs to (month pages -> Month, section pages -> their menu). */
  function groupKey(f) {
    if (f === "" || f === "index.html" || f === "pe-playbook") return "index.html";
    if (/^month(-[a-z]+)?\.html$/.test(f)) return "month.html";
    if (f === "games-all.html" || f === "new-games-archive.html") return "games-hub.html";
    if (f === "search.html") return "games-hub.html";
    for (const k of Object.keys(SUBNAV)) if (k === f || SUBNAV[k].some(([h]) => h === f)) return k;
    return NAV.some(([h]) => h === f) ? f : "";
  }
  function navHref(h) {
    return h === "month.html" ? monthFile(currentMonthName()) : h;
  }
  function link(href, ico, label, active) {
    return `<a class="nav-link${active ? " active" : ""}" href="${href}"${active ? ' aria-current="page"' : ""}><span class="nav-ico">${ico}</span>${label}</a>`;
  }
  function sidebar() {
    const pm = pageMonth();
    const f = file();
    const g = groupKey(f);
    const main = NAV.map(([h, l], i) => {
      let html = link(navHref(h), String(i + 1).padStart(2, "0"), l, g === h);
      if (g === h && SUBNAV[h]) {
        html += `<div class="nav-sub">${SUBNAV[h].map(([sh, sl]) =>
          `<a class="nav-sublink${f === sh ? " active" : ""}" href="${sh}"${f === sh ? ' aria-current="page"' : ""}>${sl}</a>`).join("")}</div>`;
      }
      return html;
    }).join("");
    const year = MONTHS.map(([name, sport], i) => {
      const active = pm === name.toLowerCase();
      return link(monthFile(name), String(i + 1).padStart(2, "0"), `${name.slice(0, 3)} · ${sport}`, active);
    }).join("");
    return `<nav aria-label="Site"><div class="nav-label">Playbook</div>${main}</nav><nav aria-label="Year map"><div class="nav-label">Year map</div>${year}</nav>`;
  }

  /* SEARCH:START */
  /* ---- one search box: finds all game libraries, Kindergarten lessons and Games of the Week ----
     search-index.js (generated by tools/build.js) is a small [title, page, anchor, aliases]
     list. It loads the first time someone uses the box, not on every page. */
  const SEARCH_PAGES = { b: ["games.html", "Big-Group"], n: ["new-games.html", "New Games"], w: ["warmup-nogym.html", "Warm Up"], d: ["dodgeball.html", "Dodgeball"], k: ["kindergarten.html", "Kindergarten"], i: ["indigenous.html", "Indigenous"], g: ["games-of-the-week.html", "Games of the Week"] };
  const PESearch = (window.PESearch = {
    pages: SEARCH_PAGES,
    norm(s) { return String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim(); },
    load(cb) {
      if (window.GAME_INDEX) return cb();
      if (PESearch._cbs) return PESearch._cbs.push(cb);
      PESearch._cbs = [cb];
      const sc = document.createElement("script");
      sc.src = "search-index.js?v=" + String(SITE_UPDATED || "").replace(/\D/g, "");
      sc.onload = () => { const l = PESearch._cbs; PESearch._cbs = null; l.forEach((f) => f()); };
      sc.onerror = () => { const l = PESearch._cbs; PESearch._cbs = null; l.forEach((f) => f("error")); };
      document.head.appendChild(sc);
    },
    /** Results for q (all words must match). Best first. */
    query(q, limit) {
      const toks = PESearch.norm(q).split(" ").filter(Boolean);
      if (!toks.length || !window.GAME_INDEX) return [];
      const out = [];
      window.GAME_INDEX.forEach((e) => {
        const t = PESearch.norm(e[0]);
        const hay = t + " " + PESearch.norm(e[3] || "");
        if (!toks.every((w) => hay.includes(w))) return;
        let score = 3;
        const joined = toks.join(" ");
        if (t === joined) score = 0;
        else if (t.startsWith(joined)) score = 1;
        else if (toks.every((w) => (" " + t).includes(" " + w))) score = 2;
        out.push([score, e]);
      });
      out.sort((a, b) => a[0] - b[0] || a[1][0].localeCompare(b[1][0], "en"));
      const res = out.map((x) => x[1]);
      return limit ? res.slice(0, limit) : res;
    },
    esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); },
    href(e) { return SEARCH_PAGES[e[1]][0] + "#" + e[2]; },
    rowHtml(e) {
      // e[4] = 1: the game has a teaching video (▶)
      return `<a class="sr-row" href="${PESearch.href(e)}"><span class="sr-title">${e[4] ? '<span class="sr-vid" title="Has a video" aria-label="Has a video">▶</span> ' : ""}${PESearch.esc(e[0])}</span><span class="sr-badge sr-${e[1]}">${SEARCH_PAGES[e[1]][1]}</span></a>`;
    },
  });
  function wireSearch(form) {
    const input = form.querySelector("input");
    const box = document.createElement("div");
    box.className = "sr-pop";
    box.hidden = true;
    box.setAttribute("role", "listbox");
    form.appendChild(box);
    function show() {
      const q = input.value.trim();
      if (q.length < 2) { box.hidden = true; return; }
      PESearch.load((err) => {
        if (err) { box.hidden = true; return; }
        if (input.value.trim() !== q) return;
        const res = PESearch.query(q, 8);
        const all = PESearch.query(q).length;
        box.innerHTML = (res.length ? res.map(PESearch.rowHtml).join("") : `<p class="sr-none">No game matches “${PESearch.esc(q)}”.</p>`) +
          `<a class="sr-all" href="search.html?q=${encodeURIComponent(q)}">${all > res.length ? `See all ${all} results` : "Open search page"} →</a>`;
        box.hidden = false;
      });
    }
    input.addEventListener("input", show);
    input.addEventListener("focus", () => { PESearch.load(() => {}); if (input.value.trim().length >= 2) show(); });
    input.addEventListener("keydown", (e) => { if (e.key === "Escape") { box.hidden = true; input.blur(); } });
    document.addEventListener("click", (e) => { if (!form.contains(e.target)) box.hidden = true; });
    form.addEventListener("submit", (e) => {
      if (!input.value.trim()) e.preventDefault();
    });
  }
  const SEARCH_FORM = `<form class="top-search" action="search.html" method="get" role="search" autocomplete="off">
        <label class="sr-only" for="top-q">Search games</label>
        <input id="top-q" name="q" type="search" placeholder="Search all games…" enterkeyhint="search" />
        <button type="submit" aria-label="Search games"></button>
      </form>`;
  /* SEARCH:END */
  function topbar() {
    const f = file();
    const g = groupKey(f);
    const sub = SUBNAV[g];
    return `<header class="topbar">
      <a class="brand" href="index.html">
        <span class="logo" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.2" stroke="currentColor" stroke-width="1.8"/><path d="M12 4v16M4 12h16M6.6 7.2c3 2.2 7.8 2.2 10.8 0M6.6 16.8c3-2.2 7.8-2.2 10.8 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        </span>
        <span><span class="brand-title">SCA PE Playbook</span><span class="brand-sub">Alberta PEW · Grades 1–6 · 4 × 30 min</span></span>
      </a>
      ${SEARCH_FORM}
    </header>
    <details class="mobile-menu" id="mobile-menu"><summary>Menu <span class="meta">· ${(NAV.find(([h]) => h === g) || ["", "Playbook"])[1]}</span></summary>
    <nav class="mobile-nav" aria-label="Mobile">
      ${NAV.map(([h, l]) => `<a href="${navHref(h)}"${g === h ? ' class="active" aria-current="page"' : ""}>${l}</a>`).join("")}
    </nav>
    <nav class="mobile-nav mobile-months" aria-label="Months"><span class="mobile-months-label">Month</span>${MONTHS.map(([n]) => `<a href="${monthFile(n)}"${pageMonth() === n.toLowerCase() ? ' class="active" aria-current="page"' : ""}>${n.slice(0, 3)}</a>`).join("")}</nav>
    ${sub ? `<nav class="mobile-nav mobile-subnav" aria-label="${NAV.find(([h]) => h === g)[1]} menu">${sub.map(([h, l]) => `<a href="${h}"${f === h ? ' class="active" aria-current="page"' : ""}>${l}</a>`).join("")}</nav>` : ""}</details>`;
  }

  /* "Updated … MT" stamp: SITE_UPDATED is baked in at commit time (run tools/bake-updated.sh
     before committing), so pages make no GitHub API calls. Empty → page Last-Modified date. */
  const SITE_UPDATED = "2026-12-23T21:10:52Z";
  window.SITE_UPDATED = SITE_UPDATED;
  (function () {
    var ver = String(SITE_UPDATED || "").replace(/\D/g, "");
    var pal = document.querySelector('link[href^="palette.css"]');
    if (pal) {
      if ((pal.getAttribute("href") || "").indexOf("?v=") < 0) pal.setAttribute("href", "palette.css?v=" + ver);
    } else {
      pal = document.createElement("link");
      pal.rel = "stylesheet";
      pal.href = "palette.css?v=" + ver;
      document.head.appendChild(pal);
    }
  })();
  window.loadScriptOnce = function (src, done) {
    var base = String(src).split("?")[0];
    var bag = window.__peScripts || (window.__peScripts = {});
    if (bag[base] === true) { if (done) done(); return; }
    if (Array.isArray(bag[base])) { if (done) bag[base].push(done); return; }
    bag[base] = done ? [done] : [];
    var s = document.createElement("script");
    s.src = base + "?v=" + String(window.SITE_UPDATED || "").replace(/\D/g, "");
    s.onload = function () {
      var cbs = bag[base];
      bag[base] = true;
      if (Array.isArray(cbs)) cbs.forEach(function (cb) { if (cb) cb(); });
    };
    s.onerror = function () { bag[base] = []; };
    document.head.appendChild(s);
  };
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("button.print-card");
    if (!btn || window.PrintCard) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    var card = btn.closest("article.gcard");
    window.loadScriptOnce("print-card.js", function () {
      if (window.PrintCard) window.PrintCard.print(card);
    });
  }, true);
  function ensureUpdatedStamp() {
    if (document.querySelector(".site-updated-stamp")) return;
    const el = document.createElement("div");
    el.className = "site-updated-stamp no-print";
    el.setAttribute("aria-label", "Site last updated");
    const d = new Date(SITE_UPDATED || document.lastModified || Date.now());
    el.textContent = isNaN(d.getTime()) ? "Updated …" : "Updated " + new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Edmonton", year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
    }).format(d) + " MT";
    document.body.insertBefore(el, document.body.firstChild);
  }

  function mount() {
    if (document.body.dataset.chrome === "1") return;
    document.body.dataset.chrome = "1";
    const oldHeader = document.querySelector("header.site, header.topbar");
    const main = document.querySelector("main");
    if (!main) return;
    if (oldHeader) oldHeader.remove();
    const wrap = document.createElement("div");
    wrap.className = "shell";
    const aside = document.createElement("aside");
    aside.className = "sidebar";
    aside.innerHTML = sidebar();
    main.replaceWith(wrap);
    wrap.appendChild(aside);
    wrap.appendChild(main);
    main.classList.add("main");
    document.body.insertAdjacentHTML("afterbegin", topbar());
    /* SEARCHWIRE:START */
    const ts = document.querySelector(".top-search");
    if (ts) wireSearch(ts);
    /* SEARCHWIRE:END */
    const menu = document.getElementById("mobile-menu");
    if (menu) menu.addEventListener("keydown", e => { if (e.key === "Escape") { menu.open = false; menu.querySelector("summary").focus(); } });
    ensureUpdatedStamp();
    backToTop();
  }
  /* Floating "Back to top" button on long pages (shows after scrolling down about two screens). */
  function backToTop() {
    if (document.getElementById("back-top")) return;
    const b = document.createElement("button");
    b.type = "button";
    b.id = "back-top";
    b.className = "back-top no-print";
    b.hidden = true;
    b.setAttribute("aria-label", "Back to top");
    b.innerHTML = '<span aria-hidden="true">↑</span> Top';
    b.addEventListener("click", () => { window.scrollTo({ top: 0, behavior: "smooth" }); const t = document.querySelector(".topbar a, a"); if (t) t.focus({ preventScroll: true }); });
    document.body.appendChild(b);
    let ticking = false;
    const update = () => {
      ticking = false;
      const long = document.documentElement.scrollHeight > window.innerHeight * 3;
      b.hidden = !(long && window.pageYOffset > window.innerHeight * 1.5);
      const tf = document.querySelector(".to-filters:not([hidden])");
      b.classList.toggle("raised", !!tf);
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
