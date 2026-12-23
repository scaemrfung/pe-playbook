/* Which game cards have a teaching video (Dec 2026, Mr. Fung: weekly plans and month pages use games with videos).
 * Same rules the pages use to show a "Video." line:
 *   Big-Group card  -> youtube-data.js clips whose games[] names the card, then the PHYSEDGAMES "More details" video
 *   Dodgeball card  -> youtube-data.js clips by card name (Protect the king shows Protect the Castle's clip)
 *   Indigenous card -> youtube-data.js clips by card name
 *   New Games card  -> its videos[]
 *   Warm Up card    -> its youtube field
 * forHref("games.html#castleball") -> { url, title } or null. */
"use strict";
module.exports = function videoMap({ W, gslug, canon }) {
  const YT = /youtube\.com\/(watch|shorts)|youtu\.be\//;
  const clips = W.VIDEOS || [];
  const byName = new Map();
  clips.forEach((v) => (v.games || []).forEach((g) => { const k = String(g).toLowerCase(); if (!byName.has(k) && YT.test(v.url)) byName.set(k, { url: v.url, title: v.title }); }));
  const peg = new Map();
  ((W.PEG_HANDBOOK && W.PEG_HANDBOOK.games) || []).forEach((h) => { if (h.card && h.video && YT.test(h.video) && !peg.has(gslug(h.card))) peg.set(gslug(h.card), { url: h.video, title: h.name + " (PHYSEDGAMES)" }); });
  const map = { "games.html": new Map(), "dodgeball.html": new Map(), "indigenous.html": new Map(), "new-games.html": new Map(), "warmup-nogym.html": new Map() };
  const BG = [].concat(W.GAME_DETAILS || [], W.K2_DETAILS || [], W.G36_DETAILS || [], W.SKILL_DETAILS || [], W.BG30_DETAILS || [], W.PEG_DETAILS || []);
  BG.forEach((g) => { if (!g || !g.name) return; const s = gslug(g.name); if (map["games.html"].has(s)) return;
    const v = byName.get(g.name.toLowerCase()) || peg.get(s); if (!v) return; map["games.html"].set(s, v);
    [].concat(g.aka || [], ((W.GAME_EXTRAS || {})[g.name] || {}).aka || []).forEach((a) => { if (!map["games.html"].has(gslug(a))) map["games.html"].set(gslug(a), v); }); });
  const AS = { "Protect the king": "Protect the Castle" };
  (W.DODGE_GAMES || []).forEach((g) => { const v = byName.get(g.name.toLowerCase()) || (AS[g.name] && byName.get(AS[g.name].toLowerCase())); if (v) map["dodgeball.html"].set(g.slug, v); });
  (W.INDIGENOUS_GAMES || []).forEach((g) => { const v = byName.get(g.name.toLowerCase()); if (v) map["indigenous.html"].set(gslug(g.name), v); });
  ((W.NEW_GAMES && W.NEW_GAMES.games) || []).forEach((g) => { const v = (g.videos || []).find((x) => YT.test(x.url)); if (v) { map["new-games.html"].set(g.id, { url: v.url, title: v.title || g.name }); (g.aliases || []).forEach((a) => map["new-games.html"].set(a, { url: v.url, title: v.title || g.name })); } });
  (W.WARMUP_NOGYM_GAMES || []).forEach((g) => { if (g.youtube && YT.test(g.youtube)) { const v = { url: g.youtube, title: g.youtubeLabel || g.title }; map["warmup-nogym.html"].set(g.id, v); map["warmup-nogym.html"].set(gslug(g.title), v); } });
  function forHref(href) {
    const h = canon ? canon(href) : href;
    const [pg, a] = String(h).split("#");
    return (map[pg] && a && map[pg].get(a)) || null;
  }
  return { forHref, map, hasBg: (name) => map["games.html"].has(gslug(name)) };
};
