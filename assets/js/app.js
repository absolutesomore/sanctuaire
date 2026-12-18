/* ═══════════════════════════════════════════════════════════════
   LE SANCTUAIRE · Absolute So More — moteur du site
   Routes (#…) : accueil · apps · les-13 · faq · communaute · bot-<entité> · apercu-<entité>
                 tarifs · creer · a-propos · statut · confidentialite · conditions · utilisation
                 mentions · cookies · sceau (cachée) · app / genuis / anubis / jesus (raccourcis)
   ═══════════════════════════════════════════════════════════════ */
(() => {
"use strict";
const C = window.ABS_CONFIG, BOTS = window.ABS_BOTS, PV = window.ABS_PREVIEWS;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = { get: (k, s) => { try { return (s ? sessionStorage : localStorage).getItem(k) } catch { return null } }, set: (k, v, s) => { try { (s ? sessionStorage : localStorage).setItem(k, v) } catch { } } };

/* ═════════ TRADUCTION ═════════ */
const LANGS = window.ABS_LANGS, LI = Object.fromEntries(LANGS.map(([c], i) => [c, i]));
const norm = s => String(s).trim().replace(/\s+/g, " ").toLowerCase();
const D = {};
[...(window.ABS_DICT_OLD || []), ...window.ABS_DICT].forEach(r => { const a = r.split("|"); D[norm(a[0])] = a });
let LANG = (() => {
  const q = new URLSearchParams(location.search).get("lang"); if (q && LI[q] !== undefined) return q;
  const s = store.get("abs-lang"); if (s && LI[s] !== undefined) return s;
  for (const l of navigator.languages || [navigator.language || "fr"]) { const c = String(l).slice(0, 2).toLowerCase(); if (LI[c] !== undefined) return c }
  return "fr";
})();
const pick = a => a[LI[LANG]] || a[1] || a[0];
function t(fr, en) { const a = D[norm(fr)]; if (a) return pick(a); return LANG === "fr" ? fr : (en || fr) }
const L = x => Array.isArray(x) ? t(x[0], x[1]) : String(x ?? "");

/* ═════════ ICÔNES & EMBLÈME ═════════ */
const P = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  globe: '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.8 3.9 6 3.9 9.5S14.6 18.7 12 21.5C9.4 18.7 8.1 15.5 8.1 12S9.4 5.3 12 2.5Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  home: '<path d="M3.5 10.5 12 4l8.5 6.5V20a1 1 0 0 1-1 1h-5v-6h-5v6h-5a1 1 0 0 1-1-1Z"/>',
  apps: '<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/>',
  orbit: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8.5" stroke-dasharray="2.5 3"/><circle cx="12" cy="3.5" r="1.6" fill="currentColor"/><circle cx="19.4" cy="16.2" r="1.6" fill="currentColor"/><circle cx="4.6" cy="16.2" r="1.6" fill="currentColor"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  doc: '<path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  pulse: '<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
  tag: '<path d="M3.5 12.5V4.5a1 1 0 0 1 1-1h8l8 8-9 9Z"/><circle cx="8" cy="8" r="1.5"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
  info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7.5v.5"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>',
  wa: '<path d="M4 20l1.3-4A8.5 8.5 0 1 1 8.2 19Z"/><path d="M9 8.8c.3 2.6 2.5 5 5.2 5.6l1.1-1.2 1.9.9-.4 1.6c-3.8.2-8-4-7.8-7.8l1.6-.4.9 1.9Z"/>',
  wach: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  tg: '<path d="M21 4 3 11l6 2 2 6 3-4 5 4Z"/><path d="m9 13 9-6"/>',
  dc: '<path d="M7 7c3-1.5 7-1.5 10 0l1.5 9c-1.5 1.5-3.5 2.5-5 2.5l-.8-1.5M7 7l-1.5 9c1.5 1.5 3.5 2.5 5 2.5l.8-1.5"/><circle cx="9.5" cy="12.5" r="1.2"/><circle cx="14.5" cy="12.5" r="1.2"/>',
  crown: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5Z"/>',
  dl: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'
};
const I = (n, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ""}</svg>`;
function emblem() {
  const p = d => `<path pathLength="1" d="${d}"/>`;
  const wing = `${p("M92 70C74 52 40 46 4 56")}${p("M90 74C70 62 40 58 8 66")}${p("M92 80C70 74 42 76 16 88")}${p("M96 86C76 86 54 92 34 104")}${p("M102 91C88 96 74 104 60 116")}${p("M108 95C98 102 90 110 82 122")}${p("M4 56C12 62 10 66 8 66")}${p("M8 66C14 72 12 80 16 88")}${p("M16 88C22 94 28 98 34 104")}`;
  return `<svg class="emb" viewBox="0 0 240 130" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p("M102 40L106 24L114 33L120 17L126 33L134 24L138 40Z")}${p("M104 45H136")}<g>${wing}</g><g transform="translate(240 0) scale(-1 1)">${wing}</g>${p("M86 78Q120 50 154 78Q120 106 86 78Z")}<circle pathLength="1" cx="120" cy="78" r="13"/><circle class="pupil" cx="120" cy="78" r="5" fill="currentColor" stroke="none"/>${p("M120 106V122")}<path d="M120 124l3 4-3 4-3-4z" fill="currentColor" stroke="none"/></svg>`;
}

/* ═════════ DONNÉES ═════════ */
const bot = k => BOTS.find(b => b.k === k);
const SHOWN = BOTS.filter(b => !b.veil);
const APPS = BOTS.filter(b => b.app);
const med = (b, s = 64, extra = "") => `<img src="assets/bots/${b.k}.webp" alt="" width="${s}" height="${s}" loading="lazy" decoding="async" ${extra}>`;
const PREFIX = [["FR", "33"], ["BE", "32"], ["CH", "41"], ["LU", "352"], ["CA/US", "1"], ["GB", "44"], ["ES", "34"], ["IT", "39"], ["DE", "49"], ["PT", "351"], ["NL", "31"], ["MA", "212"], ["DZ", "213"], ["TN", "216"], ["SN", "221"], ["CI", "225"], ["CM", "237"], ["CD", "243"], ["CG", "242"], ["GA", "241"], ["BJ", "229"], ["TG", "228"], ["ML", "223"], ["BF", "226"], ["NE", "227"], ["GN", "224"], ["MG", "261"], ["HT", "509"], ["RE", "262"], ["GP", "590"], ["MQ", "596"], ["GF", "594"], ["NG", "234"], ["GH", "233"], ["KE", "254"], ["ZA", "27"], ["BR", "55"], ["IN", "91"], ["TR", "90"]];
const money = n => { try { return new Intl.NumberFormat(LANG, { style: "currency", currency: C.currency, minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(n) } catch { return n + " €" } };
const usageP = k => k in C.price.usage ? C.price.usage[k] : C.price.defUsage;
const sourceP = k => k in C.price.source ? C.price.source[k] : C.price.defSource;
const split = (n, k) => Math.round(n / k * 100) / 100;
const ago = ts => { if (!ts) return "—"; const s = Math.max(0, Math.round((Date.now() - ts) / 1000)); return s < 60 ? t("il y a " + s + " s", s + " s ago") : t("il y a " + Math.round(s / 60) + " min", Math.round(s / 60) + " min ago") };

/* ═════════ RELAIS : links.json + ping ═════════
   links.json (écrit par le bot) : { status, clan, genuis, anubis, apps: { jesus: "…", … } } */
let LIVE = { init: false, base: "", ok: {}, href: {}, has: {}, ms: null, at: 0 };
/* apps déjà vues en ligne (pour afficher « Hors ligne » et non « Bientôt » pendant un redémarrage) */
let KNOWN = new Set(["lucifer", "genuis", "anubis", "jesus"]); try { JSON.parse(store.get("abs-known") || "[]").forEach(k => KNOWN.add(k)) } catch { }
let HIST = []; try { HIST = JSON.parse(store.get("abs-status", true) || "[]") } catch { }
async function ping(u) { const t0 = performance.now(); try { const r = await fetch(u + "/api/ping", { cache: "no-store", signal: AbortSignal.timeout(8000) }); return r.ok ? Math.max(1, Math.round(performance.now() - t0)) : null } catch { return null } }
async function tick() {
  let j = null; try { j = await (await fetch("links.json?t=" + Date.now(), { cache: "no-store" })).json() } catch { }
  const on = j && j.status !== "standby";
  const base = on && j.clan ? String(j.clan).replace(/\/+$/, "") : "";
  const gb = on && j.genuis ? String(j.genuis).replace(/\/+$/, "") : "";
  const gRoot = gb.replace(/\/genuis$/, "");
  const [ms, gms] = await Promise.all([base ? ping(base) : null, gb && gRoot !== base ? ping(gRoot) : null]);
  const okC = ms !== null, okG = gb ? (gRoot === base ? okC : gms !== null) : false;
  const A = (j && j.apps) || {}, ok = {}, href = {}, has = {};
  const put = (k, u, live) => { has[k] = !!u; if (u && live) { ok[k] = true; href[k] = u } };
  put("lucifer", base ? base + "/bienvenue" : "", okC);
  put("genuis", gb ? gb + "/bienvenue" : "", okG);
  put("anubis", (on && (j.anubis || A.anubis)) || (base ? base + "/anubis/" : ""), okC);
  for (const b of APPS) if (!(b.k in has)) put(b.k, A[b.k] || "", okC);
  LIVE = { init: true, base: okC ? base : "", ok, href, has, ms, at: Date.now(), gb: okG ? gb : "" };
  if (okC) { Object.keys(has).forEach(k => has[k] && KNOWN.add(k)); store.set("abs-known", JSON.stringify([...KNOWN])) }
  HIST.push({ at: LIVE.at, ok: okC, ms }); HIST = HIST.slice(-24); store.set("abs-status", JSON.stringify(HIST), true);
  paint();
  const h = curHash(), alias = { app: "lucifer", clan: "lucifer", genuis: "genuis", anubis: "anubis", jesus: "jesus" }, k = alias[h] || (APPS.some(b => b.k === h) ? h : null);
  if (k && ok[k]) location.replace(href[k]);
}
const stOf = k => !LIVE.init ? "wait" : LIVE.ok[k] ? "on" : (LIVE.base && !LIVE.has[k]) ? "soon" : KNOWN.has(k) ? "off" : "soon";
const stLabel = s => ({ on: t("En ligne"), off: t("Hors ligne"), soon: t("Bientôt"), wait: t("Connexion…") }[s]);
const stHTML = k => { const s = stOf(k); return `<span class="st ${s}"><i></i>${stLabel(s)}</span>` };
function paint() {
  $$("[data-st]").forEach(el => { el.outerHTML = `<span data-st="${el.dataset.st}">${stHTML(el.dataset.st)}</span>` });
  $$("[data-open]").forEach(a => {
    const k = a.dataset.open, ok = !!LIVE.ok[k];
    a.href = ok ? LIVE.href[k] : "#"; a.setAttribute("aria-disabled", ok ? "false" : "true"); a.tabIndex = ok ? 0 : -1;
    if (ok) { a.target = "_blank"; a.rel = "noopener" } else { a.removeAttribute("target") }
    const lb = a.querySelector("[data-lb]"); if (lb) lb.textContent = ok ? t("Ouvrir") : stLabel(stOf(k));
  });
  $$(".ec .tag[data-k]").forEach(el => { const s = stOf(el.dataset.k); el.className = "tag " + s });
  $$("[data-ftk]").forEach(a => a.classList.toggle("on", !!LIVE.ok[a.dataset.ftk]));
  const n = Object.values(LIVE.ok).filter(Boolean).length;
  $$(".hd .pill, [data-pill]").forEach(p => { p.className = "pill " + (!LIVE.init ? "wait" : n ? "on" : "wait"); p.innerHTML = `<i></i><span>${!LIVE.init ? t("Connexion…") : n ? t("En ligne") : t("Redémarrage…")}</span>` });
  const hl = $("#hlive"); if (hl) hl.innerHTML = liveLine();
  if (VIEW === "statut") renderStatusList();
  refreshPair();
  // apps : en ligne d'abord, puis hors ligne, puis à venir
  const grid = $("#appgrid");
  if (grid && LIVE.init) { const rank = { on: 0, off: 1, wait: 2, soon: 3 }; $$(".ac", grid).sort((a, b) => rank[stOf(a.dataset.k)] - rank[stOf(b.dataset.k)] || (+a.dataset.i) - (+b.dataset.i)).forEach(el => grid.append(el)) }
}
const liveLine = () => {
  const n = Object.values(LIVE.ok).filter(Boolean).length;
  if (!LIVE.init) return `<span class="pill wait"><i></i>${t("Connexion…")}</span>`;
  if (!n) return `<span class="pill wait"><i></i>${t("Redémarrage…")}</span><span>${t("Les apps redémarrent : nouvelle adresse dans un instant.", "The apps are restarting: new address in a moment.")}</span>`;
  return `<span class="pill on"><i></i>${t("En ligne")}</span><span><b>${n}</b> ${t(n > 1 ? "apps disponibles" : "app disponible", n > 1 ? "apps available" : "app available")}</span>${LIVE.ms ? `<span>${t("Latence")} <b>${LIVE.ms} ms</b></span>` : ""}`;
};

/* ═════════ EN-TÊTE / DOCK / PIED ═════════ */
function shell() {
  $("#hd").innerHTML = `<div class="wrap hd-in">
    <a class="logo" href="#accueil" aria-label="Le Sanctuaire — ${t("Accueil")}">${emblem()}<span><b>SANCTUAIRE</b><small>Absolute So More</small></span></a>
    <nav class="nav" aria-label="${t("Menu")}">
      <a href="#apps" data-nav="apps">${t("Apps")}</a><a href="#les-13" data-nav="les-13">${t("Entités")}</a><a href="#tarifs" data-nav="tarifs">${t("Tarifs")}</a><a href="#creer" data-nav="creer">${t("Créer")}</a><a href="#a-propos" data-nav="a-propos">${t("À propos")}</a>
    </nav>
    <div class="tools">
      <button class="srch" type="button" data-act="search">${I("search")}<span>${t("Rechercher")}…</span><kbd>${/Mac|iP/.test(navigator.platform) ? "⌘" : "Ctrl"} K</kbd></button>
      <button class="ib s-only" type="button" data-act="search" aria-label="${t("Rechercher")}">${I("search")}</button>
      <button class="lgb" type="button" data-act="lang" aria-label="${t("Langue")}">${I("globe")}<span>${LANG.toUpperCase()}</span></button>
      <span class="pill wait"><i></i><span>${t("Connexion…")}</span></span>
      <button class="ib menu-b" type="button" data-act="menu" aria-label="${t("Menu")}">${I("menu")}</button>
    </div></div>`;
  $("#dock").innerHTML = `<a href="#accueil" data-nav="accueil">${I("home")}<span>${t("Accueil")}</span></a>
    <a href="#apps" data-nav="apps">${I("apps")}<span>${t("Apps")}</span></a>
    <a href="#les-13" class="mid" data-nav="les-13"><i>${I("orbit")}</i><span>13</span></a>
    <button type="button" data-act="search">${I("search")}<span>${t("Rechercher")}</span></button>
    <button type="button" data-act="menu">${I("menu")}<span>${t("Menu")}</span></button>`;
  const soc = [["wa-channel", "wach", "Chaîne WhatsApp"], ["wa-group", "wa", "Groupe WhatsApp"], ["telegram", "tg", "Serveur Telegram"], ["discord", "dc", "Serveur Discord"]];
  $("#ft").innerHTML = `<div class="wrap"><div class="ft-g">
    <div class="brand">${emblem()}<h4>ABSOLUTE SO MORE</h4><p>${t("Le Sanctuaire est le site officiel d’Absolute So More : le relais vers les apps du réseau et la vitrine des 13 entités.", "The Sanctuary is the official site of Absolute So More: the relay to the network’s apps and the showcase of the 13 entities.")}</p>
      <div class="mini">${BOTS.map(b => `<a href="#bot-${b.k}" title="${b.n}" aria-label="${b.n}">${med(b, 30)}</a>`).join("")}</div></div>
    <div><h5>${t("Explorer")}</h5><ul><li><a href="#apps">${t("Toutes les apps")}</a></li><li><a href="#les-13">${t("Les 13 entités")}</a></li><li><a href="#tarifs">${t("Tarifs")}</a></li><li><a href="#creer">${t("Créer mon bot")}</a></li><li><a href="#statut">${t("Statut")}</a></li><li><a href="#faq">${t("FAQ")}</a></li><li><a href="#a-propos">${t("À propos")}</a></li></ul></div>
    <div><h5>${t("Apps")}</h5><ul>${APPS.map(b => `<li><a href="#bot-${b.k}" data-ftk="${b.k}"><i></i>${esc(b.app.name)}</a></li>`).join("")}</ul></div>
    <div><h5>${t("Légal")}</h5><ul><li><a href="#confidentialite">${t("Confidentialité")}</a></li><li><a href="#cookies">${t("Cookies")}</a></li><li><a href="#utilisation">${t("Conditions d’utilisation")}</a></li><li><a href="#conditions">${t("Conditions de vente")}</a></li><li><a href="#mentions">${t("Mentions légales")}</a></li></ul>
      <h5 style="margin-top:22px">${t("Rejoindre la communauté")}</h5><div class="row">${soc.map(([k, ic, n]) => `<button class="ib" type="button" data-soc="${k}" aria-label="${t(n)}" title="${t(n)}">${I(ic)}</button>`).join("")}</div></div>
  </div><div class="ft-b"><span>© ${new Date().getFullYear()} Absolute So More · ${t("Tous droits réservés.", "All rights reserved.")}</span><span class="sync13">ABS ◆ 13 ENTITIES ◆ SYNCHRONIZED</span></div></div>`;
  $("#skip").textContent = t("Passer au contenu");
  $("#up").setAttribute("aria-label", t("Haut de page"));
  document.documentElement.lang = LANG; document.documentElement.dir = window.ABS_RTL.includes(LANG) ? "rtl" : "ltr";
  document.documentElement.classList.toggle("nl", window.ABS_NL.includes(LANG));
}

/* ═════════ ACCUEIL ═════════ */
function ring13() {
  const n = 13, cx = 100, r = 92;
  let nodes = "";
  BOTS.forEach((b, i) => { const a = (i * 360 / n - 90) * Math.PI / 180; nodes += `<circle class="node" cx="${(cx + r * Math.cos(a)).toFixed(2)}" cy="${(cx + r * Math.sin(a)).toFixed(2)}" r="${b.veil ? 2.2 : 3}" fill="rgb(${b.c})" opacity="${b.veil ? .5 : .95}"><animate attributeName="opacity" values="${b.veil ? ".2;.6;.2" : ".5;1;.5"}" dur="${3 + i % 4}s" begin="${i * .3}s" repeatCount="indefinite"/></circle>` });
  let poly = ""; for (let i = 0; i < n; i++) { const a = (i * 360 / n * 5 - 90) * Math.PI / 180; poly += `${(cx + r * Math.cos(a)).toFixed(2)},${(cx + r * Math.sin(a)).toFixed(2)} ` }
  let ticks = ""; for (let i = 0; i < 52; i++) { const a = i * 360 / 52 * Math.PI / 180, r1 = 78, r2 = i % 4 ? 80.5 : 83; ticks += `<line x1="${(cx + r1 * Math.cos(a)).toFixed(2)}" y1="${(cx + r1 * Math.sin(a)).toFixed(2)}" x2="${(cx + r2 * Math.cos(a)).toFixed(2)}" y2="${(cx + r2 * Math.sin(a)).toFixed(2)}"/>` }
  return `<svg class="ring13" viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7dd9a"/><stop offset=".5" stop-color="#e8c468"/><stop offset="1" stop-color="#8f6a22"/></linearGradient></defs>
    <g class="r1"><circle cx="100" cy="100" r="92" fill="none" stroke="rgba(232,196,104,.22)" stroke-width=".5"/><polygon points="${poly}" fill="none" stroke="rgba(232,196,104,.14)" stroke-width=".4"/>${nodes}</g>
    <g class="r2" stroke="url(#gg)" stroke-width=".6" opacity=".7"><circle cx="100" cy="100" r="80" fill="none" stroke-dasharray="1 3"/>${ticks}</g>
    <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(232,196,104,.12)" stroke-width=".5"/></svg>`;
}
function homeHTML() {
  const cats = window.ABS_CATS;
  const faq = [
    ["Pourquoi l’adresse des apps change-t-elle ?", "Why does the apps’ address change?", "Les apps tournent sur les serveurs d’Absolute So More et leur adresse publique peut changer à chaque redémarrage. Le Sanctuaire, lui, ne change jamais : garde-le en favori, il te redirige toujours vers la bonne adresse.", "The apps run on Absolute So More’s servers and their public address may change at each restart. The Sanctuary never changes: bookmark it, it always sends you to the right address."],
    ["Faut-il installer quelque chose ?", "Do I need to install anything?", "Non. Les apps s’ouvrent dans ton navigateur, sur téléphone comme sur ordinateur. Tu peux les ajouter à ton écran d’accueil depuis le menu du navigateur.", "No. The apps open in your browser, on phone and computer. You can add them to your home screen from the browser menu."],
    ["Comment me connecter à une app ?", "How do I sign in to an app?", "Chaque app a sa propre connexion. La plupart t’envoient un lien de connexion personnel sur WhatsApp, depuis l’entité concernée : aucun mot de passe à retenir.", "Each app has its own sign-in. Most send you a personal sign-in link on WhatsApp, from the entity concerned: no password to remember."],
    ["Les pièces et la fortune ont-elles une valeur réelle ?", "Do coins and fortune have real value?", "Non. Toutes les monnaies du réseau (pièces, deniers, fortune, paris) sont virtuelles : elles ne s’achètent pas, ne se vendent pas et ne s’échangent jamais contre de l’argent réel.", "No. All network currencies (coins, pieces, fortune, bets) are virtual: they cannot be bought, sold or ever exchanged for real money."],
    ["Comment relier une entité à mon WhatsApp ?", "How do I link an entity to my WhatsApp?", "Ouvre la page de l’entité, choisis un serveur, entre ton numéro et génère ton code d’appairage. Dans WhatsApp : Appareils connectés → Connecter un appareil → Lier avec le numéro de téléphone.", "Open the entity’s page, pick a server, enter your number and generate your pairing code. In WhatsApp: Linked devices → Link a device → Link with phone number instead."],
    ["Une app est hors ligne, que faire ?", "An app is offline, what should I do?", "Elle redémarre sûrement. La page Statut montre l’état de chaque app en direct ; le Sanctuaire reprend la nouvelle adresse tout seul en général en moins d’une minute.", "It is probably restarting. The Status page shows each app live; the Sanctuary picks up the new address by itself, usually within a minute."],
    ["Que deviennent mes données ?", "What happens to my data?", "Le Sanctuaire n’utilise ni cookie, ni publicité, ni outil d’analyse. Tout est expliqué dans la politique de confidentialité.", "The Sanctuary uses no cookies, no ads and no analytics. Everything is explained in the privacy policy."]
  ];
  return `<section class="hero" id="accueil"><div class="wrap">
    <div class="sig rv">${ring13()}<div class="core">${emblem()}</div></div>
    <h1 class="rv" style="--dl:.1s">${t("LE SANCTUAIRE", "THE SANCTUARY")}</h1>
    <div class="by rv" style="--dl:.15s">Absolute So More</div>
    <p class="lead rv" style="--dl:.2s">${t("Douze entités, une treizième voilée, un seul réseau. Le Sanctuaire retrouve toujours la bonne adresse de chaque app pour toi.", "Twelve entities, a veiled thirteenth, one network. The Sanctuary always finds the right address of every app for you.")}</p>
    <div class="row rv" style="--dl:.25s"><a class="btn pri" href="#apps">${I("apps")}${t("Ouvrir une app", "Open an app")}</a><a class="btn gh" href="#les-13">${I("orbit")}${t("Découvrir les 13", "Discover the 13")}</a></div>
    <div class="live rv" id="hlive" style="--dl:.3s" aria-live="polite">${liveLine()}</div>
  </div><a class="scroll-cue" href="#apps" aria-label="${t("Découvrir")}"></a></section>
  <div class="ribbon" aria-hidden="true"><div>${(() => { const it = SHOWN.flatMap(b => b.w).concat(["Absolute So More", "Eternal Connection", "Always Online"]).map(x => `<span>${x.toUpperCase()}</span>`).join(""); return it + it })()}</div></div>

  <section class="sec" id="apps"><div class="wrap">
    <div class="sec-h rv"><div class="eb">${t("Apps")}</div><h2>${t("LES APPS DU RÉSEAU", "THE NETWORK’S APPS")}</h2><div class="orn">◆</div><p>${t("Touche « Aperçu » pour voir chaque app en mouvement avant d’y entrer.", "Tap “Preview” to see each app in motion before entering.")}</p></div>
    <div class="filters rv" role="tablist" aria-label="${t("Apps")}">${cats.map(([k, n], i) => `<button class="chip ${i ? "" : "on"}" type="button" role="tab" aria-selected="${i ? "false" : "true"}" data-cat="${k}">${L(n)}</button>`).join("")}</div>
    <div class="apps" id="appgrid">${APPS.map((b, i) => appCard(b, i)).join("")}</div>
  </div></section>

  <section class="sec" id="les-13" style="padding-top:0"><div class="wrap">
    <div class="sec-h rv"><div class="eb">Multibot of 13</div><h2>${t("LES TREIZE ENTITÉS", "THE THIRTEEN ENTITIES")}</h2><div class="orn">◆</div><p>${t("Douze entités visibles, une treizième voilée, une seule identité : Absolute So More. Survole une entité pour la découvrir, clique pour ouvrir sa page.")}</p></div>
    <div class="orbit rv" id="orbit"><div class="rg a"></div><div class="rg b"></div><div class="rg c"></div><div class="ring" id="oring"></div><div class="ocore" id="ocore" aria-live="polite"></div></div>
    <div class="sync rv">ABS<span>◆</span>13 ENTITIES<span>◆</span>SYNCHRONIZED</div>
    <div class="roster">${BOTS.map((b, i) => `<a class="ec rv${b.veil ? " veil" : ""}" href="#bot-${b.k}" style="--c:${b.c};--dl:${(i % 4) * .06}s">${b.app ? `<span class="tag" data-k="${b.k}"></span>` : `<span class="tag lock">${b.veil ? "◈" : "🔒"}</span>`}${med(b, 72)}<span class="v">So More · ${b.veil ? "XIII" : "V" + b.v}</span><h3>${b.n}</h3><p>${b.w.join(" · ")}</p></a>`).join("")}</div>
  </div></section>

  <section class="sec" style="padding-top:0"><div class="wrap">
    <div class="sec-h rv"><div class="eb">${t("Comment ça marche")}</div><h2>${t("TROIS GESTES", "THREE STEPS")}</h2><div class="orn">◆</div></div>
    <div class="steps">
      <div class="step rv">${I("apps", "ic")}<h3>${t("Choisis ton app", "Pick your app")}</h3><p>${t("Regarde l’aperçu, vérifie qu’elle est en ligne, ouvre-la : le Sanctuaire connaît toujours sa bonne adresse.", "Watch the preview, check it is online, open it: the Sanctuary always knows its right address.")}</p></div>
      <div class="step rv" style="--dl:.08s">${I("bolt", "ic")}<h3>${t("Connecte-toi", "Sign in")}</h3><p>${t("Connexion par lien personnel ou par code d’appairage WhatsApp : jamais de mot de passe à donner.", "Sign in with a personal link or a WhatsApp pairing code: never a password to give.")}</p></div>
      <div class="step rv" style="--dl:.16s">${I("crown", "ic")}<h3>${t("Joue, échange, règne", "Play, connect, rule")}</h3><p>${t("Ta progression, tes amis et ton clan te suivent d’une app à l’autre, sur tous tes appareils.", "Your progress, friends and clan follow you from app to app, on all your devices.")}</p></div>
    </div>
  </div></section>

  <section class="sec" style="padding-top:0"><div class="wrap duo">
    <div class="tz rv"><div class="eb">Premium</div><h3>${t("Nemesis est gratuit")}</h3><p>${t("Les autres entités s’utilisent par abonnement mensuel. Le code open source s’achète en une fois ou en 3 à 4 fois.", "The other entities are used by monthly subscription. The open-source code is bought once or in 3–4 installments.")}</p><a class="btn pri" href="#tarifs">${I("tag")}${t("Voir les tarifs")}</a></div>
    <div class="tz rv" style="--c:94,224,230;--dl:.08s"><div class="eb">${t("Sur-mesure")}</div><h3>${t("Crée ton propre bot")}</h3><p>${t("Explique ton idée : on conçoit, on crée et on lance ton bot.", "Explain your idea: we design, build and launch your bot.")}</p><a class="btn gh" href="#creer" style="--bc:94,224,230">${I("spark")}${t("Créer mon bot")}</a></div>
  </div></section>

  <section class="sec" id="faq" style="padding-top:0"><div class="wrap">
    <div class="sec-h rv"><div class="eb">${t("FAQ")}</div><h2>${t("QUESTIONS FRÉQUENTES", "FREQUENT QUESTIONS")}</h2><div class="orn">◆</div></div>
    <div class="faq">${faq.map((f, i) => `<details class="q rv" style="--dl:${i * .04}s"><summary>${t(f[0], f[1])}</summary><p>${t(f[2], f[3])}</p></details>`).join("")}</div>
  </div></section>

  <section class="sec" id="communaute" style="padding-top:0"><div class="wrap">
    <div class="sec-h rv"><div class="eb">${t("Communauté", "Community")}</div><h2>${t("REJOINS LE RÉSEAU", "JOIN THE NETWORK")}</h2><div class="orn">◆</div></div>
    <div class="comm">${[["wa-channel", "wach", "Chaîne WhatsApp", "78,227,136"], ["wa-group", "wa", "Groupe WhatsApp", "78,227,136"], ["telegram", "tg", "Serveur Telegram", "79,157,255"], ["discord", "dc", "Serveur Discord", "121,131,245"]].map(([k, ic, n, c], i) => `<button type="button" class="so rv${C.social[k] ? " live" : ""}" data-soc="${k}" style="--c:${c};--dl:${i * .06}s">${I(ic)}<b>${t(n)}</b><small>${C.social[k] ? t("Rejoindre", "Join") : t("Bientôt")}</small></button>`).join("")}</div>
  </div></section>`;
}
function appCard(b, i) {

  return `<article class="ac rv" data-k="${b.k}" data-i="${i}" data-cat="${b.app.cat}" style="--c:${b.c};--dl:${(i % 3) * .06}s">
    <div class="ac-t">${med(b, 58)}<div><h3>${esc(b.app.name)}</h3><small>${L(b.app.tag)}</small></div></div>
    <p>${L(b.d)}</p>
    <div><div class="meta"><span data-st="${b.k}">${stHTML(b.k)}</span><a class="st" href="#bot-${b.k}" style="color:var(--muted)">${b.n} ${I("arrow", "arr")}</a></div>
    <div class="row" style="margin-top:12px"><button class="btn gh sm" type="button" data-prev="${b.k}" style="--bc:${b.c}">${I("eye")}${t("Aperçu")}</button><a class="btn acc sm" data-open="${b.k}" href="#" aria-disabled="true" style="--bc:${b.c}">${I("ext")}<span data-lb>${stLabel(stOf(b.k))}</span></a></div></div>
  </article>`;
}
function wireHome() {
  // filtres
  $$("[data-cat]").forEach(ch => ch.onclick = () => {
    $$("[data-cat]").forEach(x => { x.classList.toggle("on", x === ch); x.setAttribute("aria-selected", x === ch ? "true" : "false") });
    const c = ch.dataset.cat;
    $$("#appgrid .ac").forEach(a => { const k = a.dataset.k, s = stOf(k); a.classList.toggle("hide", !(c === "all" || (c === "live" ? s === "on" : c === "soon" ? s === "soon" : a.dataset.cat === c))) });
  });
  // orbite
  const ring = $("#oring"), core = $("#ocore"), orbit = $("#orbit"); if (!ring) return;
  BOTS.forEach((b, i) => {
    const d = document.createElement("div"); d.className = "ob"; d.style.setProperty("--i", i); d.style.setProperty("--mc", b.c);
    d.innerHTML = `<a class="in" href="#bot-${b.k}" aria-label="${b.n}">${med(b, 96)}<span class="nm">${b.n}</span></a>`;
    d.querySelector("a").addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { pin = true; sel(i) } });
    d.querySelector("a").addEventListener("focus", () => { pin = true; sel(i) });
    ring.append(d); b._ob = d;
  });
  let cur = 0, pin = false;
  const sel = i => {
    cur = i; const b = BOTS[i]; BOTS.forEach((x, k) => x._ob && x._ob.classList.toggle("act", k === i));
    core.style.setProperty("--mc", b.c);
    core.innerHTML = `<div class="ci"><span class="v">So More · ${b.veil ? "XIII" : "V" + b.v}</span><h3>${b.n}</h3><p>${b.w.join(" · ")}</p><a class="btn gh" style="--bc:${b.c}" href="#bot-${b.k}">${b.veil ? "◈" : t("Découvrir")}</a></div>`;
  };
  sel(0);
  orbit.addEventListener("pointerenter", () => orbit.classList.add("pause"));
  orbit.addEventListener("pointerleave", () => { orbit.classList.remove("pause"); pin = false });
  if (!REDUCE) TIMERS.push(setInterval(() => { if (!pin && !document.hidden && VIEW === "home") sel((cur + 1) % BOTS.length) }, 3600));
}

/* ═════════ APERÇU D'APP (fenêtre) ═════════ */
function mock(block) {
  const [type, a, b, c] = block;
  switch (type) {
    case "top": return `<div class="mk-top"><span>${esc(L(a))}</span><i></i></div>`;
    case "hero": return `<div class="mk-hero"><b>${esc(L(a))}</b><small>${esc(L(b))}</small></div>`;
    case "stats": return `<div class="mk-stats">${a.map(([v, l]) => `<div><b>${esc(L(v))}</b><small>${esc(L(l))}</small></div>`).join("")}</div>`;
    case "bar": return `<div class="mk-bar"><small><span>${esc(L(a))}</span><span>${b} %</span></small><div><i style="--p:${b}%"></i></div></div>`;
    case "list": return `<div class="mk-list">${a.map(([ic, n, d, r], k) => `<div style="--k:${k}"><em>${esc(ic)}</em><span><b>${esc(L(n))}</b><small>${esc(L(d))}</small></span><u>${esc(L(r))}</u></div>`).join("")}</div>`;
    case "chips": return `<div class="mk-chips">${a.map(x => `<span>${esc(L(x))}</span>`).join("")}</div>`;
    case "quiz": return `<div class="mk-quiz"><q>${esc(L(a))}</q><div>${b.map((x, k) => `<span class="${k === c ? "good" : ""}">${esc(L(x))}</span>`).join("")}</div></div>`;
    case "podium": return `<div class="mk-pod">${[1, 0, 2].map(k => `<div><b>${esc(L(a[k]))}</b><i>${["I", "II", "III"][k]}</i></div>`).join("")}</div>`;
    case "feed": return `<div class="mk-feed">${a.map(([h, p]) => `<div><b>${esc(L(h))}</b><small>${esc(L(p))}</small></div>`).join("")}</div>`;
    case "btn": return `<div class="mk-btn">${esc(L(a))}</div>`;
    case "fx": return `<div class="mk-fx">${({
      map: '<div class="fx-map"><i></i><i></i><i></i><u></u></div>', vinyl: '<div class="fx-vinyl"></div>', orb: '<div class="fx-orb"></div>', globe: '<div class="fx-globe"></div>',
      hourglass: '<div class="fx-hour"></div>', chest: '<div class="fx-chest">🧰</div>', scales: '<div class="fx-scales">⚖️</div>',
      radar: '<div class="fx-radar"><i style="left:28%;top:32%"></i><i style="left:64%;top:58%;animation-delay:.8s"></i></div>',
      canvas: '<div class="fx-canvas"><i></i><i></i><i></i></div>',
      chart: '<div class="fx-chart"><svg viewBox="0 0 200 90" preserveAspectRatio="none"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgb(var(--c))" stop-opacity=".45"/><stop offset="1" stop-color="rgb(var(--c))" stop-opacity="0"/></linearGradient></defs><path d="M0 70 L20 62 L40 66 L60 50 L80 54 L100 38 L120 44 L140 28 L160 32 L180 16 L200 20 L200 90 L0 90Z" fill="url(#cg)"/><path class="l" d="M0 70 L20 62 L40 66 L60 50 L80 54 L100 38 L120 44 L140 28 L160 32 L180 16 L200 20" fill="none" stroke="rgb(var(--c))" stroke-width="2.5"/></svg></div>'
    })[a] || ""}</div>`;
  }
  return "";
}
let PVT = null;
function openPreview(k, { fromHash = false } = {}) {
  const b = bot(k); if (!b || !b.app) return;
  const screens = PV[k] || [], s = stOf(k), soon = s === "soon";
  const time = new Date().toLocaleTimeString(LANG, { hour: "2-digit", minute: "2-digit" });
  const html = `<div class="pv" style="--c:${b.c}">
    <div><div class="phone" role="img" aria-label="${t("Aperçu")} ${esc(b.app.name)}"><div class="scr"><div class="notch"></div><div class="sbar"><span>${time}</span><span>●●● ▮</span></div>
      <div class="track">${screens.map((sc, i) => `<div class="screen${i ? "" : " on"}" aria-hidden="${i ? "true" : "false"}">${sc.map(mock).join("")}<div class="mk-sp"></div><div class="mk-nav">${["home", "apps", "pulse", "spark"].map((ic, k) => `<i class="${k === i ? "on" : ""}">${I(ic)}</i>`).join("")}</div></div>`).join("")}</div><div class="home"></div></div></div>
      <div class="dots" role="tablist">${screens.map((_, i) => `<button type="button" role="tab" class="${i ? "" : "on"}" aria-label="${i + 1} / ${screens.length}" data-dot="${i}"></button>`).join("")}</div></div>
    <div class="pv-i">
      <div class="top">${med(b, 56)}<div><h2>${esc(b.app.name)}</h2><div class="tg">${L(b.app.tag)} · ${b.n}</div></div></div>
      <div style="margin-top:12px"><span data-st="${k}">${stHTML(k)}</span></div>
      <p class="d">${L(b.d)}</p>
      <ul class="feat">${b.f.map(x => `<li>${L(x)}</li>`).join("")}</ul>
      <div class="row"><a class="btn acc" data-open="${k}" href="#" aria-disabled="true" style="--bc:${b.c}">${I("ext")}<span data-lb>${stLabel(s)}</span></a><a class="btn gh" href="#bot-${k}" style="--bc:${b.c}" data-close>${t("Page de l’entité")}</a><button class="btn gh" type="button" data-share="${k}" style="--bc:${b.c}" aria-label="${t("Partager")}">${I("share")}</button></div>
      <p class="mock">${soon ? t("Aperçu de l’app à venir") + " · " : ""}${t("Maquette illustrative : l’app réelle peut différer.", "Illustrative mockup: the real app may differ.")}</p>
    </div></div>`;
  const dl = openDl(`${esc(b.app.name)} · ${t("Aperçu")}`, html, { wide: true, c: b.c, onClose: () => { clearInterval(PVT); PVT = null; if (curHash().startsWith("apercu-")) { if (fromHash) history.replaceState(null, "", VKEY === "home" ? "#apps" : "#" + (VKEY.startsWith("doc-") ? VKEY.slice(4) : VKEY)); else { RET = true; history.back() } } } });
  paint();
  // carrousel
  const track = $(".track", dl), scr = $$(".screen", dl), dots = $$("[data-dot]", dl); let i = 0, hold = false;
  const go = n => { i = (n + scr.length) % scr.length; track.style.transform = `translateX(${(document.documentElement.dir === "rtl" ? 1 : -1) * i * 100}%)`; scr.forEach((x, k) => { x.classList.toggle("on", k === i); x.setAttribute("aria-hidden", k === i ? "false" : "true") }); dots.forEach((d, k) => d.classList.toggle("on", k === i)) };
  dots.forEach(d => d.onclick = () => { go(+d.dataset.dot); hold = true });
  const ph = $(".scr", dl); let x0 = null;
  ph.addEventListener("pointerdown", e => { x0 = e.clientX; hold = true }, { passive: true });
  ph.addEventListener("pointerup", e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 35) go(i + (dx < 0 ? 1 : -1) * (document.documentElement.dir === "rtl" ? -1 : 1)) });
  ph.addEventListener("pointerleave", () => { x0 = null });
  dl.addEventListener("keydown", e => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1) });
  clearInterval(PVT); if (!REDUCE) PVT = setInterval(() => { if (!hold && !document.hidden) go(i + 1); hold = false }, 4200);
}

/* ═════════ FENÊTRES (dialogues) ═════════ */
let DLG = null;
function openDl(title, html, { wide = false, c = "232,196,104", onClose = null } = {}) {
  closeDl(true);
  const d = document.createElement("dialog"); d.className = "dl" + (wide ? " wide" : ""); d.style.setProperty("--c", c);
  d.setAttribute("aria-label", title.replace(/<[^>]+>/g, ""));
  d.innerHTML = `<div class="dl-h"><h3>${title}</h3><button class="x" type="button" data-x aria-label="${t("Fermer")}">${I("x")}</button></div><div class="dl-b" tabindex="-1" autofocus>${html}</div>`;
  document.body.append(d); d._onClose = onClose; DLG = d;
  d.addEventListener("cancel", e => { e.preventDefault(); closeDl() });
  d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-x]")) closeDl(); else if (e.target.closest("[data-close]")) closeDl(true, true) });
  // glisser vers le bas pour fermer (mobile)
  const hd = $(".dl-h", d); let y0 = null;
  hd.addEventListener("touchstart", e => { y0 = e.touches[0].clientY }, { passive: true });
  hd.addEventListener("touchmove", e => { if (y0 === null) return; const dy = e.touches[0].clientY - y0; if (dy > 0) d.style.transform = `translateY(${dy}px)` }, { passive: true });
  hd.addEventListener("touchend", e => { if (y0 === null) return; const dy = e.changedTouches[0].clientY - y0; y0 = null; d.style.transform = ""; if (dy > 90) closeDl() });
  d.showModal(); document.body.classList.add("lock");
  return d;
}
function closeDl(now = false, keepHash = false) {
  const d = DLG; if (!d) return; DLG = null;
  const cb = d._onClose; d._onClose = null;
  const done = () => { try { d.close() } catch { } d.remove(); if (!DLG) document.body.classList.remove("lock") };
  if (now || REDUCE) done(); else { d.classList.add("closing"); setTimeout(done, 230) }
  if (cb && !keepHash) cb(); else if (keepHash) clearInterval(PVT);
}

/* ═════════ RECHERCHE ═════════ */
const PAGES_IDX = [["tarifs", "Tarifs", "Pricing", "tag"], ["creer", "Créer mon bot", "Create my bot", "spark"], ["a-propos", "À propos", "About", "info"], ["statut", "Statut", "Status", "pulse"], ["faq", "FAQ", "FAQ", "info"], ["confidentialite", "Confidentialité", "Privacy", "doc"], ["cookies", "Cookies", "Cookies", "doc"], ["utilisation", "Conditions d’utilisation", "Terms of use", "doc"], ["conditions", "Conditions de vente", "Terms of sale", "doc"], ["mentions", "Mentions légales", "Legal notice", "doc"]];
const fold = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function openSearch() {
  const d = openDl(t("Rechercher"), `<div class="sbox">${I("search")}<input id="sq" type="text" inputmode="search" enterkeyhint="search" autocomplete="off" spellcheck="false" placeholder="${t("Une entité, une app, une page…", "An entity, an app, a page…")}" aria-label="${t("Rechercher")}"></div><div class="sres" id="sres" role="listbox"></div><div class="shint"><span><kbd>↑</kbd> <kbd>↓</kbd></span><span><kbd>Entrée</kbd> ${t("Ouvrir")}</span><span><kbd>Échap</kbd> ${t("Fermer")}</span></div>`);
  const q = $("#sq", d), res = $("#sres", d); let sel = 0;
  const draw = () => {
    const v = fold(q.value.trim());
    const m = s => !v || fold(s).includes(v);
    const ents = BOTS.filter(b => m(b.n + " " + b.w.join(" ") + " " + L(b.d) + (b.app ? " " + b.app.name + " " + L(b.app.tag) : "")));
    const apps = APPS.filter(b => m(b.app.name + " " + L(b.app.tag) + " " + b.n + " app"));
    const pages = PAGES_IDX.filter(p => m(t(p[1], p[2]) + " " + p[1] + " " + p[2]));
    let h = "";
    if (apps.length) h += `<h6>${t("Apps")}</h6>` + apps.slice(0, v ? 13 : 4).map(b => `<a href="#apercu-${b.k}" role="option" style="--c:${b.c}">${med(b, 34)}<span><b>${esc(b.app.name)}</b><small>${t("Aperçu")} · ${stLabel(stOf(b.k))}</small></span></a>`).join("");
    if (ents.length) h += `<h6>${t("Entités")}</h6>` + ents.slice(0, v ? 13 : 5).map(b => `<a href="#bot-${b.k}" role="option">${med(b, 34)}<span><b>${b.n}</b><small>${b.w.join(" · ")}</small></span></a>`).join("");
    if (pages.length) h += `<h6>${t("Pages")}</h6>` + pages.slice(0, v ? 10 : 5).map(p => `<a href="#${p[0]}" role="option"><i class="ico">${I(p[3])}</i><span><b>${t(p[1], p[2])}</b><small>#${p[0]}</small></span></a>`).join("");
    res.innerHTML = h || `<div class="none">${t("Aucun résultat")}</div>`;
    sel = 0; mark();
  };
  const items = () => $$("a", res);
  const mark = () => items().forEach((a, k) => { a.classList.toggle("sel", k === sel); a.setAttribute("aria-selected", k === sel ? "true" : "false") });
  q.addEventListener("input", draw);
  q.addEventListener("keydown", e => {
    const it = items();
    if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(it.length - 1, sel + 1); mark(); it[sel]?.scrollIntoView({ block: "nearest" }) }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, sel - 1); mark(); it[sel]?.scrollIntoView({ block: "nearest" }) }
    else if (e.key === "Escape") { e.preventDefault(); closeDl() }
    else if (e.key === "Enter") { e.preventDefault(); const a = it[sel]; if (a) { closeDl(true); location.hash = a.getAttribute("href").slice(1) } }
  });
  res.addEventListener("click", e => { const a = e.target.closest("a"); if (a) { e.preventDefault(); closeDl(true); location.hash = a.getAttribute("href").slice(1) } });
  draw(); setTimeout(() => q.focus(), 60);
}

/* ═════════ LANGUE · MENU ═════════ */
function openLang() {
  const gt = "https://translate.google.com/translate?sl=auto&tl=" + ({ zh: "zh-CN" }[LANG] || LANG) + "&u=" + encodeURIComponent(location.href.split("#")[0]);
  const d = openDl(t("Langue"), `<div class="lgl">${LANGS.map(([c, n]) => `<button type="button" data-l="${c}" lang="${c}" class="${c === LANG ? "cur" : ""}"><b>${c.toUpperCase()}</b><span>${n}</span></button>`).join("")}</div>
    ${LANG === "fr" || LANG === "en" ? "" : `<div class="lgn">${t("Les textes longs (offres, pages légales) sont disponibles en français et en anglais. Pour les autres langues, utilise la traduction automatique :")}<br><a href="${gt}" target="_blank" rel="noopener">${t("Traduire toute la page (Google Traduction)")}</a></div>`}`);
  $$("[data-l]", d).forEach(b => b.onclick = () => { closeDl(true); setLang(b.dataset.l) });
}
function openMenu() {
  const links = [["#accueil", "home", "Accueil"], ["#apps", "apps", "Apps"], ["#les-13", "orbit", "Les 13 entités"], ["#tarifs", "tag", "Tarifs"], ["#creer", "spark", "Créer mon bot"], ["#statut", "pulse", "Statut"], ["#a-propos", "info", "À propos"]];
  const h = "#" + curHash();
  const d = openDl(t("Menu"), `<div class="mlinks">${links.map(([u, ic, n]) => `<a href="${u}" class="${h === u ? "on" : ""}">${I(ic)}${t(n)}</a>`).join("")}</div>
    <div class="mgrid"><a href="#faq">${t("FAQ")}</a><a href="#communaute">${t("Communauté", "Community")}</a><a href="#confidentialite">${t("Confidentialité")}</a><a href="#cookies">${t("Cookies")}</a><a href="#utilisation">${t("Conditions d’utilisation")}</a><a href="#conditions">${t("Conditions de vente")}</a><a href="#mentions">${t("Mentions légales")}</a></div>
    <div class="mfoot"><button class="lgb" type="button" data-act="lang">${I("globe")}<span>${LANGS[LI[LANG]][1]}</span></button><span data-pill class="pill wait"><i></i></span>${INSTALL ? `<button class="btn gh sm" type="button" data-act="install">${I("dl")}${t("Installer", "Install")}</button>` : ""}</div>`);
  $$("a", d).forEach(a => a.addEventListener("click", () => closeDl(true)));
  paint();
}
function setLang(c) {
  LANG = c; store.set("abs-lang", c);
  shell(); render(true); paint();
}

/* ═════════ PAGE D'ENTITÉ ═════════ */
let CB = null;
function pairBase(b) { const v = C.pair[b.k]; if (!v) return { st: "soon" }; if (v === "@c") return LIVE.base ? { st: "on", url: LIVE.base } : { st: "off" }; if (v === "@g") return LIVE.gb ? { st: "on", url: LIVE.gb } : { st: "off" }; return { st: "on", url: v } }
function botHTML(b) {
  if (b.veil) return veilHTML(b);
  const i = SHOWN.indexOf(b), prev = SHOWN[(i - 1 + SHOWN.length) % SHOWN.length], next = SHOWN[(i + 1) % SHOWN.length];
  const up = usageP(b.k), free = up === 0;
  const appRow = b.app ? `<a class="btn acc" data-open="${b.k}" href="#" aria-disabled="true" style="--bc:${b.c}">${I("ext")}<span data-lb>${stLabel(stOf(b.k))}</span></a><button class="btn gh" type="button" data-prev="${b.k}" style="--bc:${b.c}">${I("eye")}${t("Aperçu")}</button>`
    : `<span class="badge">${I("lock")}${t("Sur invitation")}</span>`;
  return `<section class="page"><div class="wrap" style="--c:${b.c}">
    <a class="back" href="#les-13">${I("back")}${t("Les 13 entités")}</a>
    <div class="ep-hero rv" style="--c:${b.c}">
      <div class="ep-med">${med(b, 230, 'loading="eager"')}</div>
      <div class="ep-id"><div class="v">So More · V${b.v}${b.app ? ` · <span data-st="${b.k}">${stHTML(b.k)}</span>` : ""}</div><h1>${b.n}</h1><div class="tri">${b.w.map(esc).join("<span>◆</span>").toUpperCase()}</div><p class="d">${L(b.d)}</p>
      <div class="row">${appRow}<button class="btn gh" type="button" data-share="${b.k}" style="--bc:${b.c}" aria-label="${t("Partager")}">${I("share")}</button></div></div>
    </div>
    <div class="ep-g${b.invite ? " solo" : ""}">
      <div>
        <div class="box rv"><h3>${t("Fonctions")}</h3><ul class="feat">${b.f.map(x => `<li>${L(x)}</li>`).join("")}</ul></div>
        ${b.invite ? `<div class="box rv" style="margin-top:18px"><h3>${I("lock", "")} ${t("Sur invitation")}</h3><p>${t("Cette entité ne se vend pas et ne se rejoint pas librement : son accès est donné en privé.", "This entity is not for sale and cannot be joined freely: access is given privately.")}</p></div>` : `<div class="box rv" style="margin-top:18px"><h3>Premium</h3><div class="offer">
          <div class="ln"><span>${t("Usage du bot")}<small>${free ? t("Aucun abonnement", "No subscription") : t("Abonnement mensuel", "Monthly subscription")}</small></span><span class="r"><b>${free ? t("Gratuit") : money(up) + t("/mois")}</b>${free ? "" : `<button class="btn acc sm" type="button" data-order="${b.k}:usage" style="--bc:${b.c}">${t("Commander")}</button>`}</span></div>
          <div class="ln"><span>${t("Code open source")}<small>${t("ou en 3 à 4 fois")}</small></span><span class="r"><b>${money(sourceP(b.k))}</b><button class="btn acc sm" type="button" data-order="${b.k}:source" style="--bc:${b.c}">${t("Commander")}</button></span></div></div></div>`}
      </div>
      ${b.invite ? "" : `<div class="pc rv" style="--c:${b.c}">
        <div class="pc-top"><span class="badge">${I("bolt")}${t("Appairage", "Pairing")} · V${b.v}</span><span class="pill wait" id="bpill"><i></i><span>…</span></span></div>
        <h2>${t("Générer ton code")}</h2><p class="sub">${t("Connecte ton compte WhatsApp à", "Connect your WhatsApp account to")} <b style="color:rgb(${b.c})">${b.n}</b>.</p>
        <form id="pf" novalidate autocomplete="off">
          <span class="fl">1 · ${t("Serveur")}</span>
          <fieldset class="srv"><legend class="sr">${t("Serveur")}</legend>${C.servers.map(([v, l], k) => `<label><input type="radio" name="srv" value="${esc(v)}" ${k ? "" : "checked"}><span>${t(l, l.replace("Serveur", "Server"))}</span></label>`).join("")}</fieldset>
          <label class="fl" for="pn">2 · ${t("Numéro WhatsApp")}</label>
          <div class="phn"><select class="fi" id="pp" aria-label="${t("Indicatif", "Country code")}">${PREFIX.map(([c, p], k) => `<option value="${p}" ${k ? "" : "selected"}>${c} +${p}</option>`).join("")}</select><input class="fi" id="pn" type="tel" inputmode="tel" dir="ltr" autocomplete="tel-national" placeholder="6 12 34 56 78"></div>
          <p class="hint">${t("Numéro WhatsApp actif, sans « 0 » au début. Tu peux aussi le coller en entier avec le + (ex. +33 6 12 34 56 78).", "Active WhatsApp number, without a leading “0”. You can also paste it in full with the + (e.g. +33 6 12 34 56 78).")}</p>
          <button class="btn acc full" id="pg" type="submit" style="--bc:${b.c};margin-top:16px">${I("bolt")}<span id="pgl">${t("Générer mon code")}</span></button>
        </form>
        <div class="out" id="out" aria-live="polite">${t("Ton code d’appairage apparaîtra ici")}</div>
        <ol class="steps-m"><li><span><b>${t("Serveur")}</b>${t("Prends celui que tu veux, ils sont équivalents.", "Take any one, they are equivalent.")}</span></li><li><span><b>${t("Numéro WhatsApp")}</b>${t("Avec l’indicatif du pays, sans le zéro de tête.", "With the country code, without the leading zero.")}</span></li><li><span><b>WhatsApp</b>${t("Réglages → Appareils connectés → Connecter un appareil → « Lier avec le numéro de téléphone ».", "Settings → Linked devices → Link a device → “Link with phone number instead”.")}</span></li></ol>
      </div>`}
    </div>
    <nav class="pager" aria-label="${t("Entités")}"><a href="#bot-${prev.k}">${med(prev, 38)}<span><small>${t("Précédent")}</small><b>${prev.n}</b></span></a><a href="#bot-${next.k}"><span><small>${t("Suivant")}</small><b>${next.n}</b></span>${med(next, 38)}</a></nav>
  </div></section>`;
}
function refreshPair() {
  if (!CB || !$("#bpill")) return;
  const p = pairBase(CB), m = { on: ["on", "En ligne"], soon: ["wait", "Bientôt"], off: ["wait", "Hors ligne"] }[p.st];
  $("#bpill").className = "pill " + m[0]; $("#bpill").innerHTML = `<i></i><span>${t(m[1])}</span>`;
}
function fullNumber() { const raw = $("#pn").value.trim(), pre = $("#pp").value; let d = raw.replace(/\D/g, ""); if (/^\s*(\+|00)/.test(raw)) d = d.replace(/^00/, ""); else d = pre + d.replace(/^0+/, ""); return d }
async function getCode(b, server, num) {
  const p = pairBase(b); if (p.st !== "on") throw Object.assign(new Error("off"), { soon: p.st === "soon" });
  const r = await fetch(`${p.url.replace(/\/$/, "")}/code?server=${encodeURIComponent(server)}&number=${num}`, { cache: "no-store", signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw Object.assign(new Error("http " + r.status), { status: r.status });
  const j = await r.json(); const c = j.code || j.pairingCode || j.pair_code || (j.data && j.data.code);
  if (!c) throw new Error("no code"); return String(c);
}
function wireBot(b) {
  const f = $("#pf"); if (!f) return;
  const out = $("#out"), btn = $("#pg"), lab = $("#pgl");
  $("#pn").addEventListener("input", () => $("#pn").classList.remove("bad"));
  f.addEventListener("submit", async e => {
    e.preventDefault();
    const num = fullNumber();
    if (num.length < 8 || num.length > 15) { $("#pn").classList.add("bad"); out.innerHTML = `<span class="err">${t("Numéro invalide : vérifie l’indicatif et les chiffres.", "Invalid number: check the country code and digits.")}</span>`; $("#pn").focus(); return }
    btn.disabled = true; lab.innerHTML = '<i class="spin"></i>'; out.textContent = "…";
    try {
      const c = (await getCode(b, f.srv.value, num)).replace(/[^A-Za-z0-9]/g, "").toUpperCase(), h = Math.ceil(c.length / 2), code = c.slice(0, h) + "-" + c.slice(h);
      out.innerHTML = `<div><div class="code" dir="ltr">${esc(code)}</div><div class="row" style="justify-content:center;margin-top:12px"><button class="btn gh sm" type="button" id="cpc">${I("copy")}${t("Copier")}</button></div><p class="hint">${t("Saisis-le vite dans WhatsApp : il expire rapidement.", "Enter it quickly in WhatsApp: it expires fast.")}</p></div>`;
      $("#cpc").onclick = () => copy(code);
    } catch (err) {
      if (err.soon) out.innerHTML = `<span>${t("L’appairage de " + b.n + " arrive très bientôt.", "Pairing for " + b.n + " is coming very soon.")}</span>`;
      else if (err.status === 402 || err.status === 403) out.innerHTML = `<div><b>${t("Abonnement requis")}</b><div class="row" style="justify-content:center;margin-top:10px"><button class="btn acc sm" type="button" data-order="${b.k}:usage" style="--bc:${b.c}">${t("Commander")}</button></div></div>`;
      else if (err.message === "off") out.innerHTML = `<span class="err">${t("Le serveur redémarre : réessaie dans un instant.", "The server is restarting: try again in a moment.")}</span>`;
      else out.innerHTML = `<span class="err">${t("Le serveur n’a pas pu générer de code. Vérifie ton numéro puis réessaie.", "The server could not generate a code. Check your number and try again.")}</span>`;
    } finally { btn.disabled = false; lab.textContent = t("Générer mon code") }
  });
}
function veilHTML(b) {
  return `<section class="page"><div class="wrap"><a class="back" href="#les-13">${I("back")}${t("Les 13 entités")}</a>
    <div class="veil rv"><div class="ep-med" style="--c:${b.c}">${med(b, 230, 'loading="eager"')}</div><div class="v" style="font:700 10.5px/1 var(--sans);letter-spacing:.3em;color:var(--dim)">SO MORE · XIII</div><h1>XIII</h1>
    <div class="tri" style="--c:${b.c}">VEIL<span>◆</span>SILENCE<span>◆</span>UNSEEN</div>
    <p>${t("La treizième entité ne se montre pas. Elle n’a ni page, ni offre, ni nom ici.", "The thirteenth entity does not show itself. It has no page, no offer and no name here.")}</p>
    <p style="opacity:.6">${t("Si elle t’attend, tu le sais déjà.", "If it is waiting for you, you already know.")}</p>
    <a class="btn gh" href="#sceau" style="--bc:${b.c};margin-top:10px">${I("lock")}${t("Entrer", "Enter")}</a>
    <p style="opacity:.45;font-size:12px">${t("Un code personnel est demandé.", "A personal code is required.")}</p></div></div></section>`;
}

/* ═════════ LE SCEAU (page cachée : aucun lien n'y mène) ═════════ */
function sceauHTML() {
  return `<section class="page"><div class="wrap"><div class="sceau rv" id="scb">${emblem()}<h1>${t("Le Sceau", "The Seal")}</h1><p>${t("Entre le code qu’on t’a confié.", "Enter the code you were given.")}</p>
    <form id="scf" autocomplete="off" novalidate><input id="scc" maxlength="24" placeholder="XXXX-XXXX" autocapitalize="characters" spellcheck="false" aria-label="Code" enterkeyhint="go"><button class="btn acc full" type="submit">${I("lock")}${t("Ouvrir")}</button></form>
    <p class="msg" id="scm" aria-live="polite"></p></div></div></section>`;
}
function wireSceau() {
  const f = $("#scf"); if (!f) return;
  const box = $("#scb"), m = $("#scm"), inp = $("#scc");
  inp.addEventListener("input", () => { let v = inp.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8); if (v.length > 4) v = v.slice(0, 4) + "-" + v.slice(4); inp.value = v });
  const fail = msg => { m.textContent = msg; box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake") };
  f.onsubmit = async e => {
    e.preventDefault(); const code = inp.value.trim();
    if (code.replace(/-/g, "").length < 6) return fail(t("Code incomplet.", "Incomplete code."));
    if (!LIVE.base) return fail(t("Les apps redémarrent : réessaie dans un instant.", "The apps are restarting: try again in a moment."));
    m.textContent = "…";
    try {
      const r = await fetch(LIVE.base + "/sceau", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code }), cache: "no-store", signal: AbortSignal.timeout(15000) });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.to && /^\/[a-z0-9/_-]*$/i.test(d.to)) { m.textContent = t("Le sceau s’ouvre…", "The seal opens…"); location.href = LIVE.base + d.to; return }
      fail(d.error || t("Ce sceau ne s’ouvre pas.", "This seal does not open."));
    } catch { fail(t("Connexion impossible pour le moment.", "Cannot connect right now.")) }
  };
  setTimeout(() => inp.focus(), 200);
}


/* ═════════ LE SAINT DES SAINTS (page cachée : aucun lien n'y mène) ═════════
   Numéro → code privé WhatsApp → les adresses du moment, envoyées par le bot.
   Rien de privé n'est écrit ici : la liste vient du bot, après le code. */
const SAINT_K = "abs-saint";
const SAINT_I = { grid: "apps", mirror: "eye", throne: "crown", eye: "pulse", mask: "lock", pc: "home", app: "orbit" };
function saintHTML() {
  return `<section class="page"><div class="wrap"><div class="sceau saint rv" id="stb">${emblem()}<h1>${t("Le Saint des Saints", "The Holy of Holies")}</h1>
    <p id="stp">${t("Ton numéro WhatsApp : un code t’y sera envoyé en privé.", "Your WhatsApp number: a code will be sent to you privately.")}</p>
    <form id="stf1" autocomplete="off" novalidate><input id="stn" type="tel" inputmode="tel" placeholder="33612345678" aria-label="${t("Numéro WhatsApp", "WhatsApp number")}" enterkeyhint="go"><button class="btn acc full" type="submit">${I("wa")}${t("Recevoir le code", "Get the code")}</button></form>
    <form id="stf2" autocomplete="off" novalidate hidden><input id="stc" inputmode="numeric" maxlength="6" placeholder="••••••" aria-label="Code" autocomplete="one-time-code" enterkeyhint="go"><button class="btn acc full" type="submit">${I("lock")}${t("Entrer", "Enter")}</button><button class="btn gh full" type="button" id="stb2">${I("back")}${t("Changer de numéro", "Change number")}</button></form>
    <p class="msg" id="stm" aria-live="polite"></p></div><div id="stl" class="saint-list" hidden></div></div></section>`;
}
async function saintBase() { for (let i = 0; i < 30 && !LIVE.base; i++) await new Promise(r => setTimeout(r, 200)); return LIVE.base }
async function saintPost(p, b) {
  const base = await saintBase(); if (!base) throw new Error(t("Les apps redémarrent : réessaie dans un instant.", "The apps are restarting: try again in a moment."));
  const r = await fetch(base + "/sanctum/" + p, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b), cache: "no-store", signal: AbortSignal.timeout(20000) });
  const d = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(d.error || t("Connexion impossible pour le moment.", "Cannot connect right now.")), { status: r.status }); return d;
}
function saintList(d) {
  const L = $("#stl"), box = $("#stb"); if (!L) return;
  box.hidden = true; L.hidden = false; scrollTo({ top: 0, behavior: "smooth" });
  const groups = []; for (const x of d.links || []) { let g = groups.find(y => y[0] === x.group); if (!g) groups.push(g = [x.group, []]); g[1].push(x) }
  const url = x => x.url || (LIVE.base ? LIVE.base + x.path : "");
  const h = Math.max(0, Math.round((d.exp - Date.now()) / 3600000));
  L.innerHTML = `<div class="saint-head">${emblem()}<div><h1>${t("Bienvenue", "Welcome")}, ${esc(d.title || "")}</h1><p>${t("Toutes les adresses du moment. Elles suivent le tunnel : reviens ici quand elles changent.", "Every current address. They follow the tunnel: come back here when they change.")}</p></div>
      <div class="saint-act"><button class="btn gh" type="button" id="strf">${I("pulse")}${t("Actualiser", "Refresh")}</button><button class="btn gh" type="button" id="stout">${I("lock")}${t("Fermer", "Close")}</button></div><small>${t("Session", "Session")} · ${h} h</small></div>` +
    groups.map(([g, items]) => `<h2 class="saint-g">${esc(g)}</h2><div class="saint-grid">${items.map((x, i) => { const u = url(x); return `<div class="saint-card" style="--d:${i * 50}ms">
      <span class="saint-ic">${x.medal ? `<img src="assets/bots/${esc(x.medal)}.webp" alt="" width="44" height="44" loading="lazy">` : I(SAINT_I[x.icon] || "orbit")}</span>
      <div class="saint-tx"><b>${esc(x.name)}</b>${x.sub ? `<span>${esc(x.sub)}</span>` : ""}<code>${esc(u || t("bot en redémarrage", "bot restarting"))}</code></div>
      <div class="saint-bt">${u ? `<a class="btn acc" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${I("ext")}${t("Ouvrir", "Open")}</a><button class="btn gh" type="button" data-cp="${esc(u)}" aria-label="${t("Copier l’adresse", "Copy the address")}">${I("copy")}</button>` : ""}</div></div>` }).join("")}</div>`).join("");
  reveal();
  $("#strf").onclick = () => saintRefresh(true);
  $("#stout").onclick = async () => { const tk = sessionStorage.getItem(SAINT_K); sessionStorage.removeItem(SAINT_K); try { await saintPost("logout", { token: tk }) } catch { } render(true) };
  L.onclick = async e => { const b = e.target.closest("[data-cp]"); if (!b) return; try { await navigator.clipboard.writeText(b.dataset.cp); b.innerHTML = I("check"); setTimeout(() => { b.innerHTML = I("copy") }, 1400) } catch { } };
}
async function saintRefresh(manual) {
  const tk = sessionStorage.getItem(SAINT_K); if (!tk) return false;
  try { const d = await saintPost("links", { token: tk }); saintList(d); return true }
  catch (e) { if (e.status === 401) { sessionStorage.removeItem(SAINT_K); if (manual) render(true) } else if (manual) alert(e.message); return false }
}
function wireSaint() {
  const f1 = $("#stf1"); if (!f1) return;
  const f2 = $("#stf2"), m = $("#stm"), box = $("#stb"); let phone = "";
  const fail = msg => { m.textContent = msg; box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake") };
  saintRefresh(false);
  f1.onsubmit = async e => { e.preventDefault(); phone = $("#stn").value.replace(/\D/g, "").replace(/^00/, ""); if (phone.length < 8) return fail(t("Numéro avec l’indicatif, ex. 33612345678.", "Number with country code, e.g. 33612345678.")); m.textContent = "…";
    try { await saintPost("login", { phone }); m.textContent = t("Si ce numéro est autorisé, le code arrive sur WhatsApp.", "If this number is allowed, the code arrives on WhatsApp."); f1.hidden = true; f2.hidden = false; $("#stp").textContent = t("Le code reçu sur WhatsApp :", "The code received on WhatsApp:"); $("#stc").focus() } catch (er) { fail(er.message) } };
  $("#stc").addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 6); if (e.target.value.length === 6) f2.requestSubmit() });
  $("#stb2").onclick = () => { f2.hidden = true; f1.hidden = false; m.textContent = "" };
  f2.onsubmit = async e => { e.preventDefault(); m.textContent = "…"; try { const d = await saintPost("verify", { phone, code: $("#stc").value }); sessionStorage.setItem(SAINT_K, d.token); saintList(d) } catch (er) { fail(er.message); $("#stc").select() } };
  setTimeout(() => $("#stn")?.focus(), 200);
}

/* ═════════ TARIFS · CRÉER · À PROPOS · STATUT ═════════ */
const hd = (eb, h1, p) => `<div class="ph rv"><div class="eb">${eb}</div><h1>${h1}</h1><div class="orn">◆</div>${p ? `<p>${p}</p>` : ""}</div>`;
const backHome = () => `<a class="back" href="#accueil">${I("back")}${t("Le Sanctuaire")}</a>`;
let PTAB = "usage";
function prCards() {
  return SHOWN.filter(b => !b.invite).map((b, i) => {
    const src = PTAB === "source", p = src ? sourceP(b.k) : usageP(b.k), free = !src && p === 0;
    return `<article class="pr" style="--c:${b.c}">${free ? `<span class="free">${t("Gratuit")}</span>` : ""}${med(b, 64)}<h3>${b.n}</h3><div class="amt">${free ? t("Gratuit") : money(p)}${!src && !free ? `<small>${t("/mois")}</small>` : ""}</div><div class="nt">${src ? t("Code open source") : t("Usage du bot")}</div>
      <div class="ins">${src ? `3 × ${money(split(p, 3))} · 4 × ${money(split(p, 4))}` : free ? t("Aucun abonnement", "No subscription") : t("Sans engagement", "No commitment")}</div>
      ${free ? `<a class="btn gh sm" href="#bot-${b.k}" style="--bc:${b.c}">${t("Utiliser gratuitement")}</a>` : `<button class="btn acc sm" type="button" data-order="${b.k}:${PTAB}" style="--bc:${b.c}">${t("Commander")}</button>`}</article>`;
  }).join("");
}
function pricingHTML() {
  const li = a => `<ul class="ul">${a.map(x => `<li>${t(x[0], x[1])}</li>`).join("")}</ul>`;
  const faq = [["Pourquoi Nemesis est-il gratuit ?", "Why is Nemesis free?", "Son usage est offert à tous. Seul son code open source est payant, comme pour les autres entités.", "Its use is free for everyone. Only its open-source code is paid, like the other entities."],
    ["Comment payer en plusieurs fois ?", "How do I pay in installments?", "Pour le code open source, choisis 3 ou 4 échéances égales au moment de la commande.", "For the open-source code, choose 3 or 4 equal installments when ordering."],
    ["Comment se passe le paiement ?", "How does payment work?", "Choisis ton moyen de paiement dans la commande. Le règlement est finalisé avec toi après réception de ta demande. Ne saisis jamais ta carte sur ce site.", "Pick your payment method in the order form. Payment is finalized with you after your request is received. Never enter card details on this site."],
    ["Puis-je arrêter mon abonnement ?", "Can I stop my subscription?", "Oui, à tout moment ; l’arrêt prend effet à la fin de la période déjà payée. Voir les conditions de vente.", "Yes, at any time; it takes effect at the end of the period already paid. See the terms of sale."],
    ["Judas et la treizième entité ?", "Judas and the thirteenth entity?", "Leurs accès se font uniquement sur invitation : ils ne sont pas proposés à la vente.", "Their access is by invitation only: they are not offered for sale."]];
  return `<section class="page"><div class="wrap">${backHome()}
    ${hd("Premium", t("Tarifs"), t("Nemesis est gratuit. Les autres entités s’utilisent par abonnement mensuel. Le code open source s’achète en une fois, ou en 3 à 4 fois.", "Nemesis is free. The other entities are used by monthly subscription. The open-source code is bought once, or in 3–4 installments."))}
    <div class="tc rv"><div class="tabs" role="tablist"><button type="button" role="tab" data-ptab="usage" class="${PTAB === "usage" ? "on" : ""}" aria-selected="${PTAB === "usage"}">${t("Usage du bot")}</button><button type="button" role="tab" data-ptab="source" class="${PTAB === "source" ? "on" : ""}" aria-selected="${PTAB === "source"}">${t("Code open source")}</button></div></div>
    <div class="pgrid rv" id="pgrid">${prCards()}</div>
    <div class="two"><div class="box rv"><h3>${t("Usage du bot")}</h3>${li([["Accès à l’entité sur ton numéro WhatsApp", "Access to the entity on your WhatsApp number"], ["Mises à jour incluses", "Updates included"], ["Sans engagement : tu arrêtes quand tu veux", "No commitment: stop whenever you want"]])}</div>
    <div class="box rv"><h3>${t("Code open source")}</h3>${li([["Le code source complet de l’entité", "The entity’s full source code"], ["Licence open source fournie avec le code", "Open-source license provided with the code"], ["Paiement unique, ou en 3 à 4 fois", "One payment, or in 3–4 installments"]])}</div></div>
    <div class="sec-t">${t("FAQ")}</div><div class="faq">${faq.map(f => `<details class="q"><summary>${t(f[0], f[1])}</summary><p>${t(f[2], f[3])}</p></details>`).join("")}</div>
    <p class="note">${t("Montants provisoires affichés à titre indicatif, modifiables par l’éditeur.", "Amounts shown are provisional and may be changed by the publisher.")}</p>
  </div></section>`;
}
function createHTML() {
  const steps = [["Idée", "Tu décris ce que ton bot doit faire, sur quelle plateforme et pour qui.", "You describe what your bot must do, on which platform and for whom."], ["Conception", "On valide les commandes, la personnalité et le visuel, puis on te propose un devis.", "We validate the commands, personality and visuals, then send you a quote."], ["Création", "On développe et on teste le bot ; tu suis l’avancement et tu demandes des ajustements.", "We build and test the bot; you follow progress and request tweaks."], ["Lancement", "Mise en ligne, appairage ou déploiement, prise en main. Ensuite : usage mensuel ou code source.", "Go-live, pairing or deployment, hand-over. Then: monthly usage or source code."]];
  const feats = [["Gestion de groupe", "Group management"], ["IA & discussion", "AI & chat"], ["Jeux & RPG", "Games & RPG"], ["Téléchargements", "Downloads"], ["Modération & sécurité", "Moderation & security"], ["App web", "Web app"], ["Commandes personnalisées", "Custom commands"], ["Autre", "Other"]];
  return `<section class="page"><div class="wrap">${backHome()}
    ${hd(t("Sur-mesure"), t("Crée ton propre bot"), t("Une idée de bot ? Explique-la, on s’occupe du reste : conception, création et lancement.", "Got a bot idea? Explain it and we handle the rest: design, build and launch."))}
    <div class="tl">${steps.map((s, i) => `<div class="box rv" style="--dl:${i * .06}s"><h3>${t(s[0])}</h3><p>${t(s[1], s[2])}</p></div>`).join("")}</div>
    <div class="sec-t">${t("Ce que ton bot peut faire", "What your bot can do")}</div><div class="chips2">${feats.map(f => `<span>${t(f[0], f[1])}</span>`).join("")}</div>
    <form class="fm box rv" id="cf" novalidate autocomplete="off"><h3>${t("Décris ton idée")}</h3>
      <div class="r2"><div><label class="fl" for="cn">${t("Nom du bot")}</label><input class="fi" id="cn" maxlength="40"></div><div><label class="fl" for="cpl">${t("Plateforme")}</label><select class="fi" id="cpl"><option>WhatsApp</option><option>Telegram</option><option>Discord</option><option>${t("Multi-plateforme", "Multi-platform")}</option></select></div></div>
      <span class="fl">${t("Fonctionnalités voulues")}</span><div class="cks">${feats.map(f => `<label><input type="checkbox" name="ft" value="${esc(f[1])}"><span>${t(f[0], f[1])}</span></label>`).join("")}</div>
      <label class="fl" for="cd">${t("Décris ton idée")}</label><textarea class="fi" id="cd" maxlength="1500"></textarea>
      <div class="r2"><div><label class="fl" for="cb">${t("Budget approximatif")}</label><input class="fi" id="cb" maxlength="30" placeholder="ex. 100 €"></div><div><label class="fl" for="cc">${t("WhatsApp ou e-mail")}</label><input class="fi" id="cc" maxlength="80" autocomplete="email"></div></div>
      <label class="fl" for="cu">${t("Ton nom")}</label><input class="fi" id="cu" maxlength="60" autocomplete="name">
      <label class="agree"><input type="checkbox" id="ca"><span>${t("J’ai lu la", "I have read the")} <a href="#confidentialite">${t("Confidentialité")}</a>.</span></label>
      <button class="btn pri full" id="cs" type="submit" style="margin-top:20px">${I("spark")}${t("Envoyer ma demande")}</button><div id="cr"></div></form>
  </div></section>`;
}
function wireCreate() {
  const f = $("#cf"); if (!f) return;
  f.addEventListener("submit", async e => {
    e.preventDefault();
    const nm = $("#cu"), ct = $("#cc"), ds = $("#cd");[nm, ct, ds].forEach(i => i.classList.remove("bad"));
    if (ds.value.trim().length < 10) { ds.classList.add("bad"); ds.focus(); return toast(t("Décris ton idée en quelques phrases.", "Describe your idea in a few sentences.")) }
    if (ct.value.trim().length < 5) { ct.classList.add("bad"); ct.focus(); return toast(t("Indique un WhatsApp ou un e-mail.", "Enter a WhatsApp number or an e-mail.")) }
    if (nm.value.trim().length < 2) { nm.classList.add("bad"); nm.focus(); return }
    if (!$("#ca").checked) { $("#ca").focus(); return toast(t("Accepte les conditions pour continuer", "Accept the terms to continue")) }
    const o = { ref: ref(), type: "custom", name: nm.value.trim(), contact: ct.value.trim(), botName: $("#cn").value.trim(), platform: $("#cpl").value, features: $$("[name=ft]:checked", f).map(x => x.value), description: ds.value.trim(), budget: $("#cb").value.trim(), lang: LANG };
    $("#cs").disabled = true; await sendOrder(o, $("#cr"), "232,196,104"); $("#cs").disabled = false;
  });
}
function aboutHTML() {
  const cards = [["Le Sanctuaire", "Le site officiel : il retrouve toujours la bonne adresse des apps, qui changent régulièrement, et sert de vitrine aux 13 entités.", "The official site: it always finds the right address of the apps, which change regularly, and showcases the 13 entities."],
    ["Les 13 entités", "Douze entités synchronisées, chacune avec sa mission et sa couleur, et une treizième voilée, réunies sous une seule identité : Absolute So More.", "Twelve synchronized entities, each with its own mission and color, and a veiled thirteenth, united under one identity: Absolute So More."],
    ["Premium & sur-mesure", "Nemesis est gratuit, les autres s’utilisent par abonnement, le code open source s’achète, et tu peux faire créer ton propre bot.", "Nemesis is free, the others are used by subscription, the open-source code can be purchased, and you can have your own bot built."]];
  const vals = [["Respect de la vie privée", "Privacy first", "Ni cookie, ni publicité, ni pistage sur le Sanctuaire.", "No cookies, no ads, no tracking on the Sanctuary."], ["Monnaie virtuelle", "Virtual money", "Les jeux du réseau ne font jamais intervenir d’argent réel.", "The network’s games never involve real money."], ["Toujours en ligne", "Always online", "Le Sanctuaire suit chaque nouvelle adresse en direct.", "The Sanctuary follows every new address live."]];
  return `<section class="page"><div class="wrap">${backHome()}
    ${hd("Absolute So More", t("À propos"), t("Absolute So More est le créateur de So More : un multibot de 13 entités synchronisées, unies sous une seule identité.", "Absolute So More is the creator of So More: a multibot of 13 synchronized entities united under a single identity."))}
    <div class="abt">${cards.map((c, i) => `<div class="box rv" style="--dl:${i * .06}s"><h3>${t(c[0])}</h3><p>${t(c[1], c[2])}</p></div>`).join("")}</div>
    <div class="sec-t">${t("Les 13 entités")}</div><div class="ab13">${BOTS.map(b => `<a href="#bot-${b.k}" title="${b.n}" aria-label="${b.n}">${med(b, 56)}</a>`).join("")}</div>
    <div class="sec-t">${t("Nos principes", "Our principles")}</div><div class="abt">${vals.map(v => `<div class="box rv"><h3>${t(v[0], v[1])}</h3><p>${t(v[2], v[3])}</p></div>`).join("")}</div>
    <div class="two"><div class="box rv"><h3>${t("Tarifs")}</h3><p style="margin-bottom:14px">${t("Nemesis est gratuit ; les autres entités par abonnement mensuel.", "Nemesis is free; the other entities by monthly subscription.")}</p><a class="btn pri sm" href="#tarifs">${t("Voir les tarifs")}</a></div>
    <div class="box rv"><h3>${t("Créer mon bot")}</h3><p style="margin-bottom:14px">${t("Une idée de bot ? On le conçoit, on le crée, on le lance.", "Got a bot idea? We design it, build it, launch it.")}</p><a class="btn gh sm" href="#creer">${t("Créer mon bot")}</a></div></div>
  </div></section>`;
}
function statusHTML() {
  return `<section class="page"><div class="wrap">${backHome()}
    ${hd(t("Statut"), t("ÉTAT DES APPS", "APPS STATUS"), t("Vérifié en direct depuis ton navigateur, toutes les 30 secondes.", "Checked live from your browser, every 30 seconds."))}
    <div id="stbody"></div>
    <div class="row" style="justify-content:center;margin-top:22px"><button class="btn gh" type="button" data-act="recheck">${I("pulse")}${t("Vérifier maintenant", "Check now")}</button></div>
    <p class="note">${t("La latence mesure l’aller-retour entre ton appareil et le serveur des apps.", "Latency measures the round trip between your device and the apps’ server.")}</p>
  </div></section>`;
}
function renderStatusList() {
  const el = $("#stbody"); if (!el) return;
  const n = APPS.filter(b => LIVE.ok[b.k]).length, up = HIST.length ? Math.round(HIST.filter(h => h.ok).length / HIST.length * 100) : 0;
  const bars = HIST.slice(-16).map(h => `<i class="${h.ok ? "" : "ko"}" style="height:${h.ok ? Math.max(30, 100 - Math.min(70, (h.ms || 0) / 12)) : 40}%"></i>`).join("") || '<i class="na" style="height:40%"></i>';
  el.innerHTML = `<div class="sum"><div><b>${n}/${APPS.length}</b><small>${t("Apps en ligne", "Apps online")}</small></div><div><b>${LIVE.ms ? LIVE.ms + " ms" : "—"}</b><small>${t("Latence")}</small></div><div><b>${HIST.length ? up + " %" : "—"}</b><small>${t("Disponibilité (session)", "Uptime (session)")}</small></div></div>
    <p class="note" style="margin:0 0 12px">${t("Mis à jour")} ${ago(LIVE.at)}</p>
    <div class="stl">${[...APPS].sort((x, y) => ({ on: 0, off: 1, wait: 2, soon: 3 })[stOf(x.k)] - ({ on: 0, off: 1, wait: 2, soon: 3 })[stOf(y.k)]).map(b => `<div class="sr2" style="--c:${b.c}">${med(b, 42)}<span><b>${esc(b.app.name)}</b><small>${L(b.app.tag)}${b.app.name !== b.n ? " · " + b.n : ""}</small></span><span class="bars" aria-hidden="true">${stOf(b.k) === "soon" ? '<i class="na" style="height:40%"></i>' : bars}</span><span data-st="${b.k}">${stHTML(b.k)}</span></div>`).join("")}</div>`;
}

/* ═════════ DOCUMENTS LÉGAUX ═════════ */
const DOCS = window.ABS_DOCS;
function docHTML(key) {
  const d = DOCS[key], c = [C.contact.email && `E-mail : <a href="mailto:${esc(C.contact.email)}">${esc(C.contact.email)}</a>`, C.contact.whatsapp && `WhatsApp : ${esc(C.contact.whatsapp)}`].filter(Boolean);
  const secs = d.secs.map((s, i) => ({ id: key + "-" + (i + 1), h: L(s[0]), body: s[1] }));
  const para = p => p[0] === "ul" ? `<ul>${p[1].map(x => `<li>${L(x)}</li>`).join("")}</ul>` : p[0] === "table" ? `<table><thead><tr>${p[1].map(x => `<th>${L(x)}</th>`).join("")}</tr></thead><tbody>${p[2].map(r => `<tr>${r.map(x => `<td>${L(x)}</td>`).join("")}</tr>`).join("")}</tbody></table>` : `<p>${L(p)}</p>`;
  const others = [["confidentialite", "Confidentialité"], ["cookies", "Cookies"], ["utilisation", "Conditions d’utilisation"], ["conditions", "Conditions de vente"], ["mentions", "Mentions légales"]].filter(x => x[0] !== key);
  return `<section class="page"><div class="wrap">${backHome()}
    ${hd(t("Légal"), L(d.h))}
    <div class="doc-w"><aside class="toc"><h4>${t("Sommaire", "Contents")}</h4>${secs.map(s => `<a href="#${key}" data-toc="${s.id}">${esc(s.h)}</a>`).join("")}</aside>
    <article class="doc"><span class="upd">${t("Mis à jour")} · ${L(C.legalUpdated)}</span><p class="lead">${L(d.lead)}</p>
      ${secs.map(s => `<h2 id="${s.id}">${esc(s.h)}</h2>${s.body.map(para).join("")}`).join("")}
      <h2 id="${key}-contact">Contact</h2><p>${c.length ? c.join(" · ") : t("Les coordonnées de contact seront publiées à l’ouverture des canaux de la communauté. En attendant, passe par l’entité Nemesis sur WhatsApp.", "Contact details will be published when the community channels open. Meanwhile, reach out through the Nemesis entity on WhatsApp.")}</p>
      <div class="cta-box box"><h3>${t("Autres documents", "Other documents")}</h3><div class="row">${others.map(o => `<a class="btn gh sm" href="#${o[0]}">${t(o[1])}</a>`).join("")}</div></div>
    </article></div></div></section>`;
}

/* ═════════ COMMANDES ═════════ */
function ref() { return "ABS-" + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).toUpperCase().slice(2, 5) }
function openCheckout(k, kind) {
  const b = bot(k), src = kind === "source", p = src ? sourceP(k) : usageP(k);
  const opts = src ? [["source1", t("Paiement unique"), money(p)], ["source3", "3 ×", money(split(p, 3))], ["source4", "4 ×", money(split(p, 4))]] : [["usage", t("Usage du bot"), money(p) + t("/mois")]];
  const d = openDl(`${b.n} · ${src ? t("Code open source") : t("Usage du bot")}`, `<form id="of" novalidate autocomplete="off">
    <span class="fl">${t("Choisis ton offre")}</span><div class="srv" style="grid-template-columns:repeat(${opts.length},minmax(0,1fr))">${opts.map((o, i) => `<label><input type="radio" name="pl" value="${o[0]}" ${i ? "" : "checked"}><span>${o[1]}<br>${o[2]}</span></label>`).join("")}</div>
    <label class="fl" for="on">${t("Ton nom")}</label><input class="fi" id="on" maxlength="60" autocomplete="name">
    <label class="fl" for="oc">${t("WhatsApp ou e-mail")}</label><input class="fi" id="oc" maxlength="80">
    <label class="fl" for="om">${t("Moyen de paiement")}</label><select class="fi" id="om">${C.payMethods.map(m => `<option>${esc(t(m))}</option>`).join("")}</select>
    <label class="agree"><input type="checkbox" id="oa"><span>${t("J’accepte les", "I accept the")} <a href="#conditions" data-close>${t("Conditions de vente")}</a> ${t("et la", "and the")} <a href="#confidentialite" data-close>${t("Confidentialité")}</a>.</span></label>
    <button class="btn acc full" type="submit" style="--bc:${b.c};margin-top:18px">${I("check")}${t("Confirmer la commande")}</button></form><div id="or"></div>`, { c: b.c });
  $("#of", d).addEventListener("submit", async e => {
    e.preventDefault();
    const f = e.target, n = $("#on", d), c = $("#oc", d);[n, c].forEach(i => i.classList.remove("bad"));
    if (n.value.trim().length < 2) { n.classList.add("bad"); n.focus(); return }
    if (c.value.trim().length < 5) { c.classList.add("bad"); c.focus(); return }
    if (!$("#oa", d).checked) { $("#oa", d).focus(); return toast(t("Accepte les conditions pour continuer", "Accept the terms to continue")) }
    const plan = f.pl.value, n3 = plan === "source3" ? 3 : plan === "source4" ? 4 : 1;
    const o = { ref: ref(), type: "order", bot: k, plan, amount: p, installments: n3, installmentAmount: split(p, n3), currency: C.currency, name: n.value.trim(), contact: c.value.trim(), method: $("#om", d).value, lang: LANG };
    await sendOrder(o, $("#or", d), b.c, () => { f.hidden = true });
  });
}
async function sendOrder(o, box, col, after) {
  const isO = o.type === "order", lab = { usage: t("Usage du bot"), source1: t("Paiement unique"), source3: "3 ×", source4: "4 ×" };
  const rows = isO ? [[t("Référence"), o.ref], ["Bot", bot(o.bot).n], [t("Choisis ton offre"), lab[o.plan] + (o.installments > 1 ? " " + money(o.installmentAmount) : "")], [t("Total"), money(o.amount)], [t("Moyen de paiement"), o.method], [t("WhatsApp ou e-mail"), o.contact]]
    : [[t("Référence"), o.ref], [t("Nom du bot"), o.botName || "—"], [t("Plateforme"), o.platform], [t("WhatsApp ou e-mail"), o.contact]];
  const text = rows.map(r => r.join(" : ")).join("\n");
  let msg = "", ok = false; const link = isO && C.payLinks[o.bot + ":" + o.plan];
  if (C.orderApi) { try { const r = await fetch(C.orderApi, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(o), signal: AbortSignal.timeout(20000) }); if (!r.ok) throw 0; msg = t("Demande transmise. Garde ta référence.", "Request sent. Keep your reference."); ok = true } catch { msg = t("Envoi impossible pour le moment : copie le récapitulatif et garde-le.", "Could not send right now: copy the summary and keep it.") } }
  else msg = t("Récapitulatif prêt : copie-le et envoie-le pour finaliser ta demande.", "Summary ready: copy it and send it to finalize your request.");
  box.innerHTML = `<div class="rc" style="--c:${col}"><span class="ref">${esc(o.ref)}</span><dl>${rows.slice(1).map(r => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join("")}</dl><div class="row"><button class="btn gh sm" type="button" data-cp>${I("copy")}${t("Copier")}</button>${link ? `<a class="btn acc sm" href="${esc(link)}" target="_blank" rel="noopener" style="--bc:${col}">${t("Payer maintenant", "Pay now")}</a>` : ""}</div><p class="msg${ok ? " ok" : ""}">${msg}</p></div>`;
  $("[data-cp]", box).onclick = () => copy(text);
  if (after) after(); box.scrollIntoView({ block: "nearest", behavior: REDUCE ? "auto" : "smooth" });
}

/* ═════════ OUTILS ═════════ */
let TT; function toast(html) { const x = $("#toast"); x.innerHTML = html; x.classList.add("show"); clearTimeout(TT); TT = setTimeout(() => x.classList.remove("show"), 2800) }
async function copy(txt) { try { await navigator.clipboard.writeText(txt) } catch { const a = document.createElement("textarea"); a.value = txt; a.setAttribute("readonly", ""); a.style.cssText = "position:fixed;opacity:0"; document.body.append(a); a.select(); try { document.execCommand("copy") } catch { } a.remove() } toast(t("Copié", "Copied")) }
async function share(k) {
  const b = bot(k), url = location.href.split("#")[0] + "#bot-" + k, title = `${b.app ? b.app.name : b.n} · Le Sanctuaire`;
  if (navigator.share) { try { await navigator.share({ title, url }); return } catch (e) { if (e && e.name === "AbortError") return } }
  await copy(url); toast(t("Lien copié"));
}
let INSTALL = null; addEventListener("beforeinstallprompt", e => { e.preventDefault(); INSTALL = e });

/* ═════════ ROUTEUR ═════════ */
let VIEW = "", VKEY = "", RET = false, TIMERS = [];
const curHash = () => decodeURIComponent(location.hash.slice(1)).replace(/^\/+/, "");
const HOME_ANCHORS = { "": 1, accueil: 1, top: 1, acces: 1, apps: 1, "les-13": 1, "les-8": 1, faq: 1, communaute: 1 };
const PAGES = { tarifs: [pricingHTML, "Tarifs", "Pricing"], creer: [createHTML, "Créer mon bot", "Create my bot"], "a-propos": [aboutHTML, "À propos", "About"], statut: [statusHTML, "Statut", "Status"] };
const TITLE = "Le Sanctuaire — Absolute So More";
function render(keepScroll = false) {
  const h = curHash(), y = scrollY;
  TIMERS.forEach(clearInterval); TIMERS = [];
  const view = $("#view"), body = document.body; let key, html, title = TITLE, c = "232, 196, 104";
  const m = h.match(/^(bot|apercu)-([a-z0-9]+)$/), b = m && bot(m[2]);
  if (m && m[1] === "apercu" && b && b.app) { key = VKEY || "home"; if (VKEY) html = null }
  else if (m && m[1] === "bot" && b) { key = "bot-" + b.k; html = botHTML(b); title = (b.veil ? "XIII" : b.n) + " · " + TITLE; c = b.c }
  else if (h === "sceau") { key = "sceau"; html = sceauHTML(); c = "196, 168, 214" }
  else if (h === "saint") { key = "saint"; html = saintHTML() }
  else if (PAGES[h]) { key = h; html = PAGES[h][0](); title = t(PAGES[h][1], PAGES[h][2]) + " · " + TITLE }
  else if (window.ABS_DOCS[h]) { key = "doc-" + h; html = docHTML(h); title = L(window.ABS_DOCS[h].h) + " · " + TITLE }
  else if (HOME_ANCHORS[h] || ["app", "clan", "genuis", "anubis", "jesus"].includes(h) || APPS.some(x => x.k === h)) key = "home";
  else { key = "404"; html = `<section class="page"><div class="wrap nf"><b>404</b><p style="color:var(--muted);margin-top:10px">${t("Cette page n’existe pas (ou plus).", "This page does not exist (anymore).")}</p><div class="row" style="justify-content:center;margin-top:20px"><a class="btn pri" href="#accueil">${I("home")}${t("Retour à l’accueil", "Back home")}</a></div></div></section>` }
  if (key === "home" && html === undefined) html = homeHTML();
  const same = key === VKEY && !keepScroll;
  if (!same || keepScroll) {
    if (html == null) html = key === "home" ? homeHTML() : view.innerHTML;
    view.innerHTML = html; VKEY = key; VIEW = key === "home" ? "home" : key.startsWith("bot-") ? "bot" : key.startsWith("doc-") ? "doc" : key;
    CB = m && m[1] === "bot" && b && !b.veil ? b : null;
    body.classList.toggle("sub", VIEW !== "home");
    document.documentElement.style.setProperty("--c", c);
    if (VIEW === "home") wireHome();
    if (CB) wireBot(CB);
    if (key === "sceau") wireSceau();
    if (key === "saint") wireSaint();
    if (h === "creer") wireCreate();
    if (h === "statut") renderStatusList();
    reveal(); paint();
  }
  document.title = title;
  // navigation active
  const navKey = VIEW === "home" ? (["apps", "les-13", "les-8"].includes(h) ? (h === "les-8" ? "les-13" : h) : "accueil") : h;
  $$("[data-nav]").forEach(a => a.classList.toggle("on", a.dataset.nav === navKey));
  // défilement
  const ret = RET; RET = false;
  if (keepScroll || (ret && same)) { if (keepScroll) scrollTo(0, y) }
  else if (m && m[1] === "apercu") { if (!DLG) openPreview(b.k, { fromHash: !same }) }
  else if (VIEW === "home") { const id = h === "les-8" ? "les-13" : h === "acces" || h === "top" ? "accueil" : h; const el = id && document.getElementById(id); if (el && id !== "accueil") requestAnimationFrame(() => el.scrollIntoView({ behavior: same && !REDUCE ? "smooth" : "auto" })); else if (!same || id === "accueil") scrollTo({ top: 0, behavior: same && !REDUCE ? "smooth" : "auto" }) }
  else scrollTo(0, 0);
  if (DLG && !(m && m[1] === "apercu")) closeDl(true, true);
}
addEventListener("hashchange", () => render());

/* ═════════ APPARITIONS / EN-TÊTE / CURSEUR ═════════ */
const IO = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); IO.unobserve(e.target) } }), { threshold: .12, rootMargin: "0px 0px -5% 0px" }) : null;
function reveal() { $$(".rv:not(.in)").forEach(el => IO ? IO.observe(el) : el.classList.add("in")) }
addEventListener("scroll", () => { $("#hd").classList.toggle("solid", scrollY > 20); $("#up").classList.toggle("show", scrollY > 800) }, { passive: true });
if (FINE) document.addEventListener("pointermove", e => { const a = e.target.closest && e.target.closest(".ac"); if (!a) return; const r = a.getBoundingClientRect(); a.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%"); a.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%") }, { passive: true });

/* ═════════ CLICS GLOBAUX & CLAVIER ═════════ */
document.addEventListener("click", e => {
  const t0 = e.target;
  const off = t0.closest("[data-open][aria-disabled='true']"); if (off) { e.preventDefault(); const s = stOf(off.dataset.open); toast(s === "soon" ? t("Cette app arrive bientôt.", "This app is coming soon.") : t("Cette app redémarre : réessaie dans un instant.", "This app is restarting: try again in a moment.")); return }
  const pv = t0.closest("[data-prev]"); if (pv) { e.preventDefault(); location.hash = "apercu-" + pv.dataset.prev; return }
  const sh = t0.closest("[data-share]"); if (sh) { e.preventDefault(); share(sh.dataset.share); return }
  const od = t0.closest("[data-order]"); if (od) { e.preventDefault(); const [k, kind] = od.dataset.order.split(":"); openCheckout(k, kind); return }
  const pt = t0.closest("[data-ptab]"); if (pt) { PTAB = pt.dataset.ptab; $$("[data-ptab]").forEach(x => { x.classList.toggle("on", x === pt); x.setAttribute("aria-selected", x === pt) }); $("#pgrid").innerHTML = prCards(); return }
  const toc = t0.closest("[data-toc]"); if (toc) { e.preventDefault(); document.getElementById(toc.dataset.toc)?.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth" }); return }
  const so = t0.closest("[data-soc]"); if (so) { const u = C.social[so.dataset.soc]; if (u) window.open(u, "_blank", "noopener"); else toast(`<b>${t("Bientôt")}</b> · ${t({ "wa-channel": "Chaîne WhatsApp", "wa-group": "Groupe WhatsApp", telegram: "Serveur Telegram", discord: "Serveur Discord" }[so.dataset.soc])} ${t("arrive bientôt")}`); return }
  const act = t0.closest("[data-act]"); if (act) {
    const a = act.dataset.act;
    if (a === "search") openSearch(); else if (a === "lang") openLang(); else if (a === "menu") openMenu();
    else if (a === "recheck") { toast(t("Vérification…", "Checking…")); tick() }
    else if (a === "install" && INSTALL) { INSTALL.prompt(); INSTALL = null; closeDl(true) }
    return;
  }
  // même lien que la page actuelle : remonter en douceur
  const ln = t0.closest('a[href^="#"]'); if (ln && ln.getAttribute("href") === location.hash && !DLG) { e.preventDefault(); render() }
});
addEventListener("keydown", e => {
  if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); openSearch() }
  else if (e.key === "/" && !DLG && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) { e.preventDefault(); openSearch() }
});
$("#up").onclick = () => scrollTo({ top: 0, behavior: REDUCE ? "auto" : "smooth" });

/* ═════════ POUSSIÈRE D'OR ═════════ */
function dust() {
  if (REDUCE) return;
  const cv = $("#dust"), g = cv.getContext("2d"); let W, H, Pp = [], px = 0, py = 0, run = true; const dpr = Math.min(devicePixelRatio || 1, 2);
  const mk = init => ({ x: Math.random() * W, y: init ? Math.random() * H : H + 10, r: (Math.random() * 1.5 + .4) * dpr, v: (Math.random() * .22 + .05) * dpr, dx: (Math.random() - .5) * .1 * dpr, ph: Math.random() * 6.28, z: Math.random() * .9 + .1, red: Math.random() < .14 });
  const size = () => { W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; const n = Math.min(innerWidth < 700 ? 40 : 90, Math.round(innerWidth * innerHeight / 15000)); Pp = Array.from({ length: n }, () => mk(true)) };
  size(); addEventListener("resize", size);
  if (FINE) addEventListener("pointermove", e => { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5 }, { passive: true });
  document.addEventListener("visibilitychange", () => { run = !document.hidden; if (run) loop() });
  function loop() {
    if (!run) return; g.clearRect(0, 0, W, H); g.globalCompositeOperation = "lighter";
    for (const p of Pp) {
      p.y -= p.v; p.x += p.dx; p.ph += .02; if (p.y < -10 || p.x < -10 || p.x > W + 10) Object.assign(p, mk(false));
      const a = (.25 + .55 * Math.abs(Math.sin(p.ph))) * p.z, x = p.x + px * 40 * p.z * dpr, y = p.y + py * 30 * p.z * dpr, c = p.red ? "255,74,74" : "232,196,104";
      g.fillStyle = `rgba(${c},${a * .16})`; g.beginPath(); g.arc(x, y, p.r * 4, 0, 6.283); g.fill();
      g.fillStyle = `rgba(${c},${a})`; g.beginPath(); g.arc(x, y, p.r, 0, 6.283); g.fill();
    }
    requestAnimationFrame(loop);
  }
  loop();
}

/* ═════════ INTRO ═════════ */
function intro() {
  const root = document.documentElement; if (!root.classList.contains("intro")) return;
  const el = $("#intro"); el.innerHTML = `<div><div class="in-sig">${emblem()}</div><div class="in-t">ABSOLUTE SO MORE</div><div class="in-s">THE MULTIBOT OF 13</div></div>`;
  let done = false; const end = () => { if (done) return; done = true; store.set("abs-intro", "1", true); root.classList.remove("intro") };
  el.addEventListener("click", end); addEventListener("keydown", end, { once: true }); setTimeout(end, 3300);
}

/* ═════════ DÉMARRAGE ═════════ */
shell(); intro(); render(); dust();
tick(); setInterval(() => { if (!document.hidden) tick() }, 30000);
document.addEventListener("visibilitychange", () => { if (!document.hidden && Date.now() - LIVE.at > 25000) tick() });
setInterval(() => { if (VIEW === "statut") renderStatusList() }, 5000);
})();
