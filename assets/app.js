(() => {
"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
/* ---------- language: Arabic is the base, English is opt-in ---------- */
const EN = document.documentElement.lang === "en";
const t = (ar, en) => EN ? en : ar;
const C = window.CONFIG;
// each project shows its English fields when EN is on; anything missing falls back to Arabic
const loc = p => {
  const e = EN && p.en ? p.en : {};
  const out = { ...p, ...e, title: EN ? p.name : p.ar, sub: EN ? p.ar : p.name };
  if (e.captions && p.images) out.images = p.images.map((im, i) => ({ ...im, caption: e.captions[i] || im.caption }));
  if (p.partner) out.partner = { ...p.partner, ...(EN && p.partner.en ? p.partner.en : {}) };
  return out;
};
const P = window.PROJECTS.map(loc);
if (EN) {
  $$("[data-en]").forEach(el => el.innerHTML = el.dataset.en);
  $$("[data-en-ph]").forEach(el => el.placeholder = el.dataset.enPh);
  $$("[data-en-aria]").forEach(el => el.setAttribute("aria-label", el.dataset.enAria));
}
const langBtn = $("#lang");
if (langBtn) {
  langBtn.textContent = EN ? "ع" : "EN";
  langBtn.setAttribute("lang", EN ? "ar" : "en");
  langBtn.setAttribute("aria-label", EN ? "العربية" : "English");
  langBtn.addEventListener("click", () => {
    const u = new URL(location.href);
    if (EN) u.searchParams.delete("lang"); else u.searchParams.set("lang", "en");
    try { localStorage.setItem("fexe-lang", EN ? "ar" : "en"); } catch (e) {}
    location.href = u.toString();
  });
}
const store = {
  get(k, s){ try { return (s ? sessionStorage : localStorage).getItem(k); } catch(e){ return null; } },
  set(k, v, s){ try { (s ? sessionStorage : localStorage).setItem(k, v); } catch(e){} }
};
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer: fine)").matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const toast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 1900); };
const STATUS = EN ? { missing: "Missing", building: "Building", built: "Built" } : { missing: "ناقص", building: "نبني", built: "انبنى" };
const TYPES = EN ? { all: "All", app: "Apps", game: "Games", electronics: "Electronics", print: "3D print", web: "Web" } : { all: "الكل", app: "تطبيقات", game: "ألعاب", electronics: "إلكترونيات", print: "طباعة 3D", web: "ويب" };

/* =================== BOOT: "executing F.exe" =================== */
function boot(done){
  const b = $("#boot");
  if (reduce || store.get("fexe-booted", true)) { b.remove(); done(); return; }
  store.set("fexe-booted", "1", true);
  const lines = [
    ["<span class='dim'>C:\\FexeLabs&gt;</span> F.exe --run", 0],
    ["loading modules ................ <span class='ok'>ok</span>", 260],
    ["  apps · games · electronics · 3d-print", 420],
    ["checking what's missing ........ <span class='ok'>found</span>", 640],
    ["<span class='ok'>■</span> executing F.exe", 900],
  ];
  const pre = $("#bootText"), bar = $("#bootBar");
  let finished = false;
  const finish = () => { if (finished) return; finished = true; b.classList.add("out"); setTimeout(() => { b.remove(); }, 700); done(); };
  lines.forEach(([t, d]) => setTimeout(() => { if (!finished) pre.innerHTML += t + "\n"; }, d));
  [10, 35, 60, 85, 100].forEach((w, i) => setTimeout(() => bar.style.width = w + "%", 150 + i * 220));
  setTimeout(finish, 1450);
  b.addEventListener("click", finish); addEventListener("keydown", finish, { once: true });
}

/* =================== HEADLINE =================== */
const h1 = $("#h1"), hsq = h1.querySelector(".sq");
const words = h1.firstChild.textContent.trim().split(/\s+/);
h1.firstChild.remove();
words.forEach((w, i) => {
  const s = document.createElement("span"); s.className = "w"; s.textContent = w;
  s.style.animationDelay = (1.35 + i * .12) + "s";
  h1.insertBefore(s, hsq); if (i < words.length - 1) h1.insertBefore(document.createTextNode(" "), hsq);
});

/* =================== MARQUEE =================== */
const mw = EN ? ["Apps", "Games", "Electronics", "3D printing", "Prototypes", "Robots", "Experiments", "Anything missing"] : ["تطبيقات", "ألعاب", "إلكترونيات", "طباعة ثلاثية الأبعاد", "نماذج أولية", "روبوتات", "تجارب", "أي شيء ناقص"];
const mhtml = mw.map((w, i) => `<span class="${i % 2 ? "o" : ""}">${w}</span>`).join("");
$("#marq").innerHTML = mhtml + mhtml;

/* =================== LINKS =================== */
C.links.filter(l => l.url).forEach((l, i) => {
  const a = document.createElement("a");
  a.className = "lk rv"; a.href = l.url; a.target = "_blank"; a.rel = "noopener";
  a.style.transitionDelay = (i * 60) + "ms";
  a.innerHTML = `<img src="assets/icons/${esc(l.icon)}.svg" alt="" loading="lazy"><div><div class="t">${esc(EN && l.en ? l.en : l.name)}</div><div class="h mono">${esc(l.handle)}</div></div><span class="go" aria-hidden="true">${EN ? "→" : "←"}</span>`;
  $("#linkList").appendChild(a);
});

/* =================== STATS =================== */
const real = P.filter(p => !p.code.includes("?"));
const stats = [
  [real.length, t("مشروع برقم تشغيل", "projects with a run code")],
  [real.filter(p => p.status === "building").length, t("نبنيها الحين", "being built now"), true],
  [real.filter(p => p.status === "built").length, t("انبنت", "built")],
  [C.links.filter(l => l.url).length, t("منصات بنفس الاسم", "platforms, one name")],
];
$("#stats").innerHTML = stats.map(([n, l, v]) => `<div class="stat rv ${v ? "v" : ""}"><b data-n="${n}">0</b><span>${l}</span></div>`).join("");

/* =================== PROJECT ART =================== */
function art(kind, code){
  const fg = "var(--fg)", ev = "var(--ev)", mut = "var(--mut)", line = "var(--line)";
  const grid = `<defs><pattern id="g${code}" width="16" height="16" patternUnits="userSpaceOnUse"><rect x="7.5" y="7.5" width="1.2" height="1.2" style="fill:${line}"/></pattern></defs><rect width="320" height="200" fill="url(#g${code})"/>`;
  const S = (a) => `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${grid}${a}</svg>`;
  if (kind === "spider") {
    const legs = [[-1,-1],[1,-1],[-1,1],[1,1]].map(([sx, sy], i) => {
      const hx = 160 + sx*34, hy = 100 + sy*26, kx = hx + sx*38, ky = hy + sy*6, fx = kx + sx*26, fy = ky + sy*34;
      return `<g class="leg l${i}" style="transform-origin:${hx}px ${hy}px"><polyline points="${hx},${hy} ${kx},${ky} ${fx},${fy}" fill="none" style="stroke:${fg}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><rect x="${fx-5}" y="${fy-5}" width="10" height="10" style="fill:${mut}"/></g>`;
    }).join("");
    return S(`${legs}<rect x="118" y="66" width="84" height="68" rx="10" style="fill:${fg}"/><rect x="130" y="78" width="60" height="44" rx="4" style="fill:var(--bg)"/>
      <rect x="138" y="86" width="22" height="14" style="fill:${mut}"/><rect x="164" y="86" width="18" height="28" style="fill:${line}"/>
      <circle cx="146" cy="58" r="8" style="fill:${fg}"/><circle cx="174" cy="58" r="8" style="fill:${fg}"/><circle cx="146" cy="58" r="3.5" style="fill:var(--bg)"/><circle cx="174" cy="58" r="3.5" style="fill:var(--bg)"/>
      <rect class="blinker" x="140" y="106" width="10" height="10" style="fill:${ev}"/>
      <path class="ping" d="M130 40 Q160 18 190 40" fill="none" style="stroke:${ev}" stroke-width="2.5"/><path class="ping p2" d="M120 30 Q160 0 200 30" fill="none" style="stroke:${ev}" stroke-width="2.5"/>`);
  }
  if (kind === "app") {
    const rows = [0,1,2,3,4].map(i => `<rect x="134" y="${58+i*22}" width="${i%2?40:52}" height="10" rx="3" style="fill:${i===1?ev:mut}"/><rect x="186" y="${58+i*22}" width="10" height="10" rx="2" style="fill:${line}"/>`).join("");
    return S(`<rect x="118" y="24" width="84" height="160" rx="14" style="fill:none;stroke:${fg}" stroke-width="4"/><rect x="146" y="32" width="28" height="5" rx="2.5" style="fill:${fg}"/>
      <g class="scrollui">${rows}</g><rect x="182" y="16" width="16" height="16" style="fill:${ev}"/>`);
  }
  if (kind === "game") {
    return S(`<rect x="0" y="160" width="320" height="40" style="fill:${line}"/><rect x="0" y="160" width="320" height="4" style="fill:${fg}"/>
      <rect x="196" y="120" width="56" height="10" style="fill:${fg}"/><rect x="66" y="100" width="46" height="10" style="fill:${fg}"/>
      <rect class="jumper" x="140" y="136" width="24" height="24" style="fill:${ev}"/>
      <g class="coin"><rect x="214" y="96" width="12" height="12" style="fill:${fg}"/></g>
      <rect x="250" y="134" width="22" height="26" style="fill:${mut}"/><text x="236" y="52" font-family="JB" font-size="15" style="fill:${mut}">+ MOD</text>`);
  }
  if (kind === "card") {
    let q = ""; let seed = 7;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) {
      const finder = (x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5);
      if (finder ? !(x % 3 === 1 && y % 3 === 1 && false) : rnd() > .5) q += `<rect x="${186 + x*7}" y="${68 + y*7}" width="7" height="7" style="fill:${fg}"/>`;
    }
    return S(`<g class="cardg"><rect x="74" y="46" width="186" height="112" rx="10" style="fill:var(--card2);stroke:${line}" stroke-width="2"/>
      <g transform="translate(92 66) scale(.42)"><rect x="0" y="0" width="20" height="70" style="fill:${fg}"/><rect x="0" y="0" width="60" height="20" style="fill:${fg}"/><rect x="28" y="30" width="20" height="20" style="fill:${ev}"/></g>
      <rect x="92" y="114" width="70" height="7" rx="3" style="fill:${fg}"/><rect x="92" y="128" width="50" height="5" rx="2.5" style="fill:${mut}"/>${q}</g>`);
  }
  if (kind === "web") {
    return S(`<rect x="50" y="30" width="220" height="140" rx="10" style="fill:none;stroke:${fg}" stroke-width="3"/><line x1="50" y1="56" x2="270" y2="56" style="stroke:${fg}" stroke-width="3"/>
      <rect x="64" y="40" width="8" height="8" style="fill:${ev}"/><rect x="78" y="40" width="8" height="8" style="fill:${mut}"/><rect x="92" y="40" width="8" height="8" style="fill:${mut}"/>
      <g transform="translate(206 74) scale(.62)"><rect x="0" y="0" width="20" height="70" style="fill:${fg}"/><rect x="0" y="0" width="60" height="20" style="fill:${fg}"/><rect class="blinker" x="28" y="30" width="20" height="20" style="fill:${ev}"/></g>
      <rect x="70" y="80" width="100" height="12" rx="3" style="fill:${fg}"/><rect x="70" y="100" width="76" height="8" rx="3" style="fill:${mut}"/><rect x="70" y="128" width="46" height="20" rx="5" style="fill:${fg}"/>`);
  }
  return S(`<rect x="124" y="64" width="72" height="72" style="fill:none;stroke:${mut}" stroke-width="3" stroke-dasharray="8 7" class="dash"/><text x="160" y="114" text-anchor="middle" font-family="JB" font-size="40" style="fill:${ev}">?</text>`);
}

/* =================== PROJECTS =================== */
const order = [...P].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (a.code.includes("?") ? 1 : 0) - (b.code.includes("?") ? 1 : 0) || a.code.localeCompare(b.code));
const st = s => `<span class="st"><i class="sq ${s}"></i>${STATUS[s]}</span>`;
$("#pgrid").innerHTML = order.map((p, i) => `
  <button class="pc rv ${p.featured ? "feat" : ""}" data-i="${P.indexOf(p)}" data-type="${esc(p.type)}" style="transition-delay:${(i%3)*70}ms">
    <div class="art${p.cover ? " photo" : ""}">${p.cover ? `<img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy">` : art(p.art, p.code.replace(/\W/g, ""))}</div>
    <div class="body">
      <div class="top"><span class="mono">${esc(p.code)}</span>${st(p.status)}</div>
      <h3>${esc(p.title)}<small dir="auto">${esc(p.sub)}</small></h3>
      ${p.partner ? `<span class="pby"><img src="${esc(p.partner.logo)}" alt="" loading="lazy"><span><small>${t("بطلب من", "Requested by")}</small>${esc(p.partner.name)}</span></span>` : ""}
      ${p.images && p.images.length ? (p.featured ? `<div class="thumbs">${p.images.map(im => `<img src="${esc(im.src)}" alt="" loading="lazy">`).join("")}</div>` : `<span class="pics">${t(p.images.length + " صور داخل المشروع", p.images.length + " photos inside")}</span>`) : ""}
      <p>${esc(p.summary)}</p>
      ${p.status === "building" && p.progress ? `<div class="pbar"><i data-w="${+p.progress}"></i></div>` : ""}
      ${p.featured && p.specs.length ? `<div class="specs">${p.specs.slice(0, 6).map(([k, v]) => `<div><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join("")}</div>` : ""}
      <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
    </div>
  </button>`).join("");

/* partners: whoever asked us to build something */
function partnerBox(pa){
  return `<div class="pbox">
    <img src="${esc(pa.logo)}" alt="${t("شعار ", "")}${esc(pa.name)}${t("", " logo")}">
    <div><small>${t("بطلب من", "Requested by")}</small><b>${esc(pa.name)}</b><p>${esc(pa.about || "")}</p>
      <div class="pl">${pa.url ? `<a href="${esc(pa.url)}" target="_blank" rel="noopener">${t("متجرهم", "Their store")} ↗</a>` : ""}${pa.instagram ? `<a href="${esc(pa.instagram)}" target="_blank" rel="noopener">${t("إنستقرام", "Instagram")} ↗</a>` : ""}</div></div>
  </div>`;
}
const partners = P.filter(p => p.partner);
if (partners.length && $("#partners")) {
  $("#partners").innerHTML = `<div class="lab rv" style="margin-top:80px">${t('طلبوا منا <span class="mono">BUILT FOR</span>', 'Built for')}</div>
    <div class="prow rv">${partners.map(p => `<a class="ptile" href="${esc(p.partner.url || "#" + p.code)}" target="_blank" rel="noopener">
      <img src="${esc(p.partner.logo)}" alt="${t("شعار ", "")}${esc(p.partner.name)}${t("", " logo")}" loading="lazy">
      <span><b>${esc(p.partner.name)}</b><small>${t("طلبوا مشروع", "Requested project")} <bdi class="mono">${esc(p.code)}</bdi></small></span></a>`).join("")}
      <a class="ptile next" href="#contact"><span class="plus">+</span><span><b>${t("مكانك هنا", "Your spot here")}</b><small>${t("عندك شيء ناقص؟ نبنيه لك", "Missing something? We'll build it")}</small></span></a></div>`;
}

const types = ["all", ...new Set(P.map(p => p.type).filter(t => TYPES[t]))];
$("#filters").innerHTML = types.map(t => `<button class="chip ${t === "all" ? "on" : ""}" data-f="${t}">${TYPES[t]}<span class="mono">${t === "all" ? P.length : P.filter(p => p.type === t).length}</span></button>`).join("");
$("#filters").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  $$(".chip").forEach(c => c.classList.toggle("on", c === b));
  const f = b.dataset.f;
  $$(".pc").forEach(c => c.classList.toggle("hide", f !== "all" && c.dataset.type !== f && c.dataset.type !== "next"));
});

$("#log").innerHTML = [...P].sort((a, b) => a.code.localeCompare(b.code)).map(p =>
  `<div class="lrow" data-i="${P.indexOf(p)}" role="button" tabindex="0"><span class="mono">${esc(p.code)}</span><b><bdi>${esc(p.title)}</bdi><small>${esc(TYPES[p.type] || "?")}</small></b>${st(p.status)}</div>`).join("");

/* =================== MODAL =================== */
const modal = $("#modal"), sheet = $("#mSheet");
let lastFocus = null;
function openP(i){
  const p = P[i]; lastFocus = document.activeElement;
  sheet.innerHTML = `
    <button class="x" data-close aria-label="${t("إغلاق", "Close")}">✕</button>
    <div class="art">${art(p.art, "m" + i)}</div>
    <div class="in">
      <div class="top" style="display:flex;justify-content:space-between;color:var(--mut)"><span class="mono">${esc(p.code)}</span>${st(p.status)}</div>
      <h3 id="mTitle">${esc(p.title)} <span class="${EN ? "" : "mono"}" dir="auto" style="font-size:.5em;color:var(--mut);unicode-bidi:isolate">${esc(p.sub)}</span></h3>
      ${p.tagline ? `<p class="tagl">${esc(p.tagline)}</p>` : ""}
      <p class="sub" style="max-width:none">${esc(p.summary)}</p>
      ${p.partner ? partnerBox(p.partner) : ""}
      ${p.images && p.images.length ? `<div class="gal">${p.images.map(im => `<figure><a href="${esc(im.src)}" target="_blank" rel="noopener"><img src="${esc(im.src)}" alt="${esc(im.caption || p.title)}" loading="lazy"></a>${im.caption ? `<figcaption>${esc(im.caption)}</figcaption>` : ""}</figure>`).join("")}</div>${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}` : ""}
      ${p.status === "building" && p.progress ? `<div class="pbar" style="height:6px;margin-top:14px"><i style="width:${+p.progress}%"></i></div><div class="mono" style="color:var(--mut);font-size:.8rem;margin-top:6px;text-align:end">${+p.progress}%</div>` : ""}
      ${p.details.length ? `<ul>${p.details.map(d => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
      ${p.specs.length ? `<div class="specs">${p.specs.map(([k, v]) => `<div><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join("")}</div>` : ""}
      <div style="display:flex;flex-wrap:wrap;gap:10px">${p.links.map(l => `<a class="btn" href="${esc(l.url)}" ${l.url.startsWith("#") ? "data-close" : 'target="_blank" rel="noopener"'}>${esc(l.label)}</a>`).join("")}${p.code.includes("?") ? "" : `<button class="btn ghost" data-share="${esc(p.code)}">${t("شارك المشروع", "Share project")}</button>`}</div>
    </div>`;
  modal.classList.add("on"); document.body.style.overflow = "hidden"; sheet.scrollTop = 0;
  sheet.querySelector(".x").focus();
  if (!p.code.includes("?")) history.replaceState(null, "", "#" + p.code);
}
function closeP(){
  if (!modal.classList.contains("on")) return;
  modal.classList.remove("on"); document.body.style.overflow = "";
  if (/^#F\./.test(location.hash)) history.replaceState(null, "", "#projects");
  if (lastFocus) lastFocus.focus();
}
function openFromHash(){
  const code = decodeURIComponent(location.hash.slice(1)).toUpperCase(), i = P.findIndex(p => p.code.toUpperCase() === code);
  if (i >= 0) { $("#projects").scrollIntoView(); openP(i); }
}
addEventListener("hashchange", openFromHash);
document.addEventListener("click", async e => {
  const s = e.target.closest("[data-share]"); if (!s) return;
  const p = P.find(x => x.code === s.dataset.share), url = location.origin + location.pathname + (EN ? "?lang=en" : "") + "#" + p.code;
  try {
    if (navigator.share) await navigator.share({ title: `${p.title} · F.exe Labs`, text: p.summary, url });
    else { await navigator.clipboard.writeText(url); toast(t("انتسخ رابط المشروع", "Project link copied")); }
  } catch (err) {}
});
document.addEventListener("click", e => {
  const c = e.target.closest(".pc, .lrow"); if (c) { openP(+c.dataset.i); return; }
  if (e.target.closest("[data-close]")) closeP();
});
$("#log").addEventListener("keydown", e => { if (e.key === "Enter") { const r = e.target.closest(".lrow"); if (r) openP(+r.dataset.i); } });
addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("on")) closeP(); });

/* =================== CONTACT =================== */
const cb = $("#contactBtns");
const mail = (subj, body) => `mailto:${C.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body || "")}`;
if (C.whatsapp) {
  const w = document.createElement("a"); w.className = "btn mag"; w.target = "_blank"; w.rel = "noopener";
  w.href = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t("السلام عليكم، عندي فكرة مشروع: ", "Hi, I have a project idea: "))}`; w.textContent = t("واتساب", "WhatsApp"); cb.appendChild(w);
}
const m = document.createElement("a"); m.className = (C.whatsapp ? "btn ghost" : "btn") + " mag";
m.href = mail(t("طلب مشروع", "Project request"), t("السلام عليكم،\nعندي فكرة مشروع:\n\n", "Hi,\nI have a project idea:\n\n")); m.textContent = t("راسلنا بالإيميل", "Email us"); cb.appendChild(m);
const em = document.createElement("span"); em.className = "mono"; em.style.cssText = "color:var(--mut);font-size:.85rem"; em.textContent = C.email; cb.appendChild(em);
$("#sendIdea").addEventListener("click", () => {
  const idea = $("#idea").value.trim();
  if (!idea) { toast(t("اكتب فكرتك أول", "Write your idea first")); $("#idea").focus(); return; }
  location.href = mail(t("فكرة ناقصة", "A missing idea"), idea);
});

/* =================== COUNTDOWN =================== */
const cEl = $("#count"), launch = new Date(C.launch).getTime();
const pad = n => String(n).padStart(2, "0");
const hintHTML = `<span class="scrollhint"><i></i>${t("انزل", "Scroll")}</span>`;
(function tick(){
  const d = launch - Date.now();
  if (d <= 0) { cEl.innerHTML = `${hintHTML}<span>${t("انطلقنا", "We're live")}<span style="color:var(--ev)">.</span></span>`; return; }
  const D = Math.floor(d/864e5), H = Math.floor(d/36e5) % 24, M = Math.floor(d/6e4) % 60, S = Math.floor(d/1e3) % 60;
  cEl.innerHTML = `<span>${t("الإطلاق", "Launch")}</span><div class="tick">${[[D,t("يوم","days")],[H,t("ساعة","hrs")],[M,t("دقيقة","min")],[S,t("ثانية","sec")]].map(([v,l]) => `<div><b class="mono">${pad(v)}</b><small>${l}</small></div>`).join("")}</div>`;
  setTimeout(tick, 1000);
})();

/* =================== SECTION NUMBERS =================== */
const secLabs = $$("main > section .wrap > .lab:first-child");
secLabs.forEach((l, i) => { if (!l.querySelector(".mono")) l.insertAdjacentHTML("beforeend", `<span class="mono">${pad(i + 1)} / ${pad(secLabs.length)}</span>`); });

/* =================== LINKS GRID: no lonely card on the last row =================== */
{ const n = $$("#linkList .lk").length; $("#linkList").style.setProperty("--cols", n <= 4 ? n : (n % 3 === 0 ? 3 : 4)); }

/* =================== MANIFESTO: words light up as you scroll =================== */
const mf = $("#mf");
if (mf) {
  const ws = mf.textContent.trim().split(/\s+/); let accent = false;
  mf.innerHTML = ws.map(w => { const c = accent ? "ev" : ""; if (/[.!]$/.test(w)) accent = true; return `<span class="${c}">${esc(w)}</span>`; }).join(" ");
  const spans = [...mf.children];
  const lite = () => {
    const r = mf.getBoundingClientRect();
    const k = reduce ? 1 : Math.min(1, Math.max(0, (innerHeight * .82 - r.top) / (r.height + innerHeight * .35)));
    const n = Math.round(k * spans.length);
    spans.forEach((s, i) => s.classList.toggle("lit", i < n));
  };
  addEventListener("scroll", lite, { passive: true }); addEventListener("resize", lite); lite();
}

/* =================== CARD SPOTLIGHT (follows the cursor) =================== */
if (fine && !reduce) document.addEventListener("pointermove", e => {
  const el = e.target.closest && e.target.closest(".spot"); if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", (e.clientX - r.left) + "px"); el.style.setProperty("--my", (e.clientY - r.top) + "px");
}, { passive: true });
$$(".pc,.lk,.stat,.ps,.mk,.cbox,.ptile").forEach(el => el.classList.add("spot"));

/* =================== REVEAL + COUNTERS + BARS =================== */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const t = e.target; t.classList.add("in"); io.unobserve(t);
  t.querySelectorAll("[data-n]").forEach(countUp);
  t.querySelectorAll("[data-w]").forEach(b => b.style.width = b.dataset.w + "%");
}), { threshold: .12 });
$$(".rv").forEach(el => io.observe(el));
function countUp(el){
  const n = +el.dataset.n, t0 = performance.now(), dur = 1100;
  (function f(t){ const k = Math.min(1, (t - t0) / dur); el.textContent = String(Math.round(n * (1 - Math.pow(1 - k, 3)))).padStart(2, "0"); if (k < 1) requestAnimationFrame(f); })(t0);
}

/* =================== TOP BAR + PROGRESS =================== */
const bar = $("#bar"), prog = $("#prog");
addEventListener("scroll", () => {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  bar.classList.toggle("solid", y > 40); prog.style.width = (h > 0 ? y / h * 100 : 0) + "%";
}, { passive: true });

/* =================== CURSOR + MAGNETIC + TILT =================== */
if (fine && !reduce) {
  const cur = $("#cur"); let cx = -50, cy = -50, tx = -50, ty = -50;
  addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; cur.classList.add("on"); });
  document.addEventListener("pointerover", e => cur.classList.toggle("big", !!e.target.closest("a,button,.pc,.lrow,.stage,textarea")));
  (function loop(){ cx += (tx - cx) * .22; cy += (ty - cy) * .22; cur.style.transform = `translate(${cx}px, ${cy}px)`; requestAnimationFrame(loop); })();
  $$(".mag").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width/2) * .18}px, ${(e.clientY - r.top - r.height/2) * .25}px)`; });
    b.addEventListener("pointerleave", () => b.style.transform = "");
  });
  const mark = $("#mark"), hero = $(".hero");
  hero.addEventListener("pointermove", e => {
    const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    mark.style.transform = `rotateY(${x * 34}deg) rotateX(${-y * 26}deg)`;
  });
  hero.addEventListener("pointerleave", () => mark.style.transform = "");
  $$(".pc").forEach(c => {
    c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`; });
    c.addEventListener("pointerleave", () => c.style.transform = "");
  });
}

/* =================== DOT GRID =================== */
const gc = $("#grid"), gx = gc.getContext("2d");
let gw, gh, px = -999, py = -999, needs = true;
function gsize(){ const d = Math.min(devicePixelRatio || 1, 2); gw = gc.clientWidth; gh = gc.clientHeight; gc.width = gw*d; gc.height = gh*d; gx.setTransform(d,0,0,d,0,0); needs = true; }
let heroVis = true;
new IntersectionObserver(es => heroVis = es[0].isIntersecting).observe(gc);
(function gdraw(){
  if (needs && heroVis) {
    needs = false;
    const cs = getComputedStyle(document.body), base = cs.getPropertyValue("--line").trim(), ev = cs.getPropertyValue("--ev").trim();
    gx.clearRect(0,0,gw,gh);
    const sp = gw < 640 ? 22 : 28;
    for (let y = sp/2; y < gh; y += sp) for (let x = sp/2; x < gw; x += sp) {
      const d = Math.hypot(x - px, y - py), k = Math.max(0, 1 - d/140);
      if (k > 0) { const s = 2 + k*7; gx.fillStyle = ev; gx.globalAlpha = .2 + k*.8; gx.fillRect(x - s/2, y - s/2, s, s); }
      else { gx.fillStyle = base; gx.globalAlpha = 1; gx.fillRect(x-1, y-1, 2, 2); }
    }
    gx.globalAlpha = 1;
  }
  requestAnimationFrame(gdraw);
})();
const hero = $(".hero");
const mv = e => { const r = gc.getBoundingClientRect(), p = e.touches ? e.touches[0] : e; px = p.clientX - r.left; py = p.clientY - r.top; needs = true; };
hero.addEventListener("pointermove", mv); hero.addEventListener("touchmove", mv, { passive: true });
hero.addEventListener("pointerleave", () => { px = py = -999; needs = true; });
addEventListener("resize", gsize); gsize();

/* =================== EASTER EGGS =================== */
let clicks = 0, ct;
$("#mark").addEventListener("click", e => {
  clicks++; clearTimeout(ct); ct = setTimeout(() => clicks = 0, 900);
  if (clicks >= 5) { clicks = 0; burst(e.clientX, e.clientY); toast(t("لقيت السر الأول", "You found the first secret")); }
});
function burst(x, y){
  if (reduce) return;
  for (let i = 0; i < 50; i++) {
    const c = document.createElement("i"); c.className = "cf";
    const a = Math.random()*Math.PI*2, v = 80 + Math.random()*260;
    c.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a)*v}px;--dy:${Math.sin(a)*v + 170}px;--r:${(Math.random()*720-360)|0}deg;${i%3 ? "" : "background:var(--fg)"}`;
    document.body.appendChild(c); setTimeout(() => c.remove(), 1700);
  }
}
let typed = "";
addEventListener("keydown", e => {
  if (e.target.tagName === "TEXTAREA") return;
  typed = (typed + (e.key || "").toLowerCase()).slice(-4);
  if (typed === "fexe") { document.body.classList.toggle("release"); needs = true; toast(document.body.classList.contains("release") ? t("وضع الإطلاق", "Release mode") : t("رجعنا للوضع العادي", "Back to normal")); }
});

/* =================== GAMES =================== */
const cv = $("#game"), cx = cv.getContext("2d"), W = 560, H = 640;
cv.width = W*2; cv.height = H*2; cx.setTransform(2,0,0,2,0,0);
const scoreEl = $("#score"), bestEl = $("#best");
const col = n => getComputedStyle(document.body).getPropertyValue(n).trim();
function text(t, y, size, c, w){ cx.fillStyle = c; cx.font = `${w || 700} ${size}px ${EN ? "IS, " : ""}AR, system-ui`; cx.textAlign = "center"; cx.fillText(t, W/2, y); }
function setScore(s, key){ scoreEl.textContent = s; const b = Math.max(s, +(store.get(key) || 0)); store.set(key, b); bestEl.textContent = b; }

function dotGame(){
  const K = 2.2, U = 20*K, key = "fexe-best-dot";
  bestEl.textContent = store.get(key) || 0; scoreEl.textContent = 0;
  const st = { s:0, mode:"ready", t:0, speed:1.1, tol:20, ax:150, ay:H/2, dot:{ x:W-70, y:H/2, r:45, vx:0 }, msg:"", msgT:0, flash:0 };
  const slot = () => ({ x: st.ax + 28*K, y: st.ay - 5*K });
  function reset(full){ st.dot = { x:W-70, y:H/2, r:45, vx:0 }; st.mode = "ready"; if (full) { st.s = 0; st.speed = 1.1; st.tol = 20; setScore(0, key); } }
  function step(dt){
    st.t += dt * st.speed; st.ay = H/2 + Math.sin(st.t * 1.6) * (H/2 - 150);
    const sl = slot();
    if (st.mode === "fly") {
      st.dot.vx += 2600*dt; st.dot.x -= st.dot.vx*dt; st.dot.r = Math.max(0, st.dot.r - 260*dt);
      if (st.dot.x - U/2 <= sl.x + 2) {
        if (Math.abs(st.dot.y - U/2 - sl.y) <= st.tol) {
          st.mode = "won"; st.s++; setScore(st.s, key); st.speed = Math.min(3.2, st.speed + .14); st.tol = Math.max(6, st.tol - 1.4);
          st.msg = st.s % 5 === 0 ? t("مثالي!", "Perfect!") : t("انبنى!", "Built!"); st.msgT = .9; st.flash = 1; setTimeout(() => reset(false), 650);
        } else { st.mode = "lost"; st.msg = t("خرب!", "Broke!"); st.msgT = 99; st.vy = -200; }
      }
    }
    if (st.mode === "lost") { st.vy += 1600*dt; st.dot.y += st.vy*dt; st.dot.x += 160*dt; st.dot.r += 400*dt; }
    if (st.msgT > 0) st.msgT -= dt; if (st.flash > 0) st.flash -= dt*2;
  }
  function draw(){
    const fg = col("--fg"), ev = col("--ev"), mut = col("--mut"), line = col("--line");
    cx.clearRect(0,0,W,H);
    cx.strokeStyle = line; cx.setLineDash([4,6]); cx.beginPath(); cx.moveTo(0, H/2); cx.lineTo(W, H/2); cx.stroke(); cx.setLineDash([]);
    const y0 = st.ay - 35*K; cx.fillStyle = fg; cx.fillRect(st.ax, y0, 20*K, 70*K); cx.fillRect(st.ax, y0, 60*K, 20*K);
    const sl = slot();
    if (st.mode === "won") { cx.fillStyle = ev; cx.fillRect(sl.x, sl.y, U, U); }
    else {
      cx.strokeStyle = mut; cx.lineWidth = 1.5; cx.setLineDash([3,4]); cx.strokeRect(sl.x+.75, sl.y+.75, U-1.5, U-1.5); cx.setLineDash([]);
      cx.save(); cx.translate(st.dot.x, st.dot.y); cx.rotate(st.dot.r*Math.PI/180); cx.fillStyle = ev; cx.fillRect(-U/2, -U/2, U, U); cx.restore();
    }
    if (st.flash > 0) { cx.globalAlpha = st.flash*.25; cx.fillStyle = ev; cx.fillRect(0,0,W,H); cx.globalAlpha = 1; }
    if (st.mode === "ready" && st.s === 0) text(t("اضغط عشان تطلق النقطة", "Tap to launch the dot"), H - 40, 18, mut, 600);
    if (st.msgT > 0) text(st.msg, 110, st.mode === "lost" ? 52 : 40, st.mode === "lost" ? fg : ev);
    if (st.mode === "lost") text(t(`نتيجتك ${st.s}. اضغط وجرّب مرة ثانية`, `You scored ${st.s}. Tap to try again`), 150, 18, mut, 600);
  }
  return { step, draw, title: t("ركّب النقطة", "Fit the dot"), hint: t("الشعار ناقصه نقطة. اضغط لما يصير الفراغ قدامها بالضبط. كل ما تنجح تزيد السرعة ويضيق المجال.", "The logo is missing its dot. Tap when the gap lines up exactly. Every hit speeds things up and tightens the gap."),
    tap(){ if (st.mode === "ready") { st.mode = "fly"; st.dot.vx = 300; } else if (st.mode === "lost") reset(true); } };
}

function stackGame(){
  const key = "fexe-best-stack", LH = 22, BASEW = 260; let st;
  bestEl.textContent = store.get(key) || 0;
  function reset(){ st = { layers:[{ x:(W-BASEW)/2, w:BASEW }], cur:null, dir:1, speed:220, cam:0, camT:0, falls:[], mode:"play", s:0, msg:"", msgT:0 }; next(); setScore(0, key); }
  function next(){ const top = st.layers[st.layers.length-1]; st.dir = st.layers.length % 2 ? 1 : -1; st.cur = { x: st.dir > 0 ? 0 : W - top.w, w: top.w }; st.speed = Math.min(560, 220 + st.layers.length*14); }
  function drop(){
    if (st.mode === "over") { reset(); return; }
    const top = st.layers[st.layers.length-1], c = st.cur;
    let l = Math.max(c.x, top.x), r = Math.min(c.x + c.w, top.x + top.w);
    if (r - l <= 0) { st.mode = "over"; st.falls.push({ x:c.x, w:c.w, y:st.layers.length, vy:0 }); st.msg = t("خرب!", "Broke!"); st.msgT = 99; return; }
    if (Math.abs(c.x - top.x) < 5) { l = top.x; r = top.x + top.w; st.msg = t("مثالي!", "Perfect!"); st.msgT = .8; }
    else { if (c.x < l) st.falls.push({ x:c.x, w:l - c.x, y:st.layers.length, vy:0 }); if (c.x + c.w > r) st.falls.push({ x:r, w:c.x + c.w - r, y:st.layers.length, vy:0 }); }
    st.layers.push({ x:l, w:r - l }); st.s++; setScore(st.s, key); st.camT = Math.max(0, (st.layers.length - 12) * LH); next();
  }
  function step(dt){
    if (st.mode === "play") { st.cur.x += st.dir * st.speed * dt; if (st.cur.x > W - st.cur.w) { st.cur.x = W - st.cur.w; st.dir = -1; } if (st.cur.x < 0) { st.cur.x = 0; st.dir = 1; } }
    st.cam += (st.camT - st.cam) * Math.min(1, dt*6);
    st.falls.forEach(f => { f.vy += 1400*dt; f.dy = (f.dy || 0) + f.vy*dt; }); st.falls = st.falls.filter(f => f.dy < H);
    if (st.msgT > 0) st.msgT -= dt;
  }
  const yOf = i => H - 40 - (i+1)*LH + st.cam;
  function layer(x, y, w, c, top){ cx.fillStyle = c; cx.fillRect(x, y, w, LH - 2); cx.fillStyle = "rgba(0,0,0,.18)"; for (let k = 4; k < LH - 2; k += 5) cx.fillRect(x, y + k, w, 1); if (top) { cx.fillStyle = "rgba(255,255,255,.15)"; cx.fillRect(x, y, w, 2); } }
  function draw(){
    const fg = col("--fg"), ev = col("--ev"), mut = col("--mut"), line = col("--line");
    cx.clearRect(0,0,W,H);
    cx.fillStyle = line; cx.fillRect(0, H - 40 + st.cam, W, 2);
    st.layers.forEach((L, i) => layer(L.x, yOf(i), L.w, i === 0 ? mut : fg, i === st.layers.length-1));
    st.falls.forEach(f => { cx.globalAlpha = .7; layer(f.x, yOf(f.y) + f.dy, f.w, mut); cx.globalAlpha = 1; });
    if (st.mode === "play") {
      const y = yOf(st.layers.length); layer(st.cur.x, y, st.cur.w, ev, true);
      const nx = st.cur.x + st.cur.w/2; cx.fillStyle = line; cx.fillRect(0, y - 40, W, 3);
      cx.fillStyle = fg; cx.fillRect(nx - 16, y - 46, 32, 22); cx.beginPath(); cx.moveTo(nx-8, y-24); cx.lineTo(nx+8, y-24); cx.lineTo(nx, y-8); cx.fill();
    }
    if (st.layers.length === 1 && st.mode === "play") text(t("اضغط عشان تثبّت الطبقة", "Tap to lock the layer"), H - 10, 16, mut, 600);
    if (st.msgT > 0) text(st.msg, 110, st.mode === "over" ? 52 : 36, st.mode === "over" ? fg : ev);
    if (st.mode === "over") text(t(`طبعت ${st.s} طبقة. اضغط وجرّب مرة ثانية`, `You printed ${st.s} layers. Tap to try again`), 150, 18, mut, 600);
  }
  reset();
  return { step, draw, tap: drop, title: t("اطبعها", "Print it"), hint: t("أنت الطابعة. ثبّت كل طبقة فوق اللي قبلها. اللي يطلع برا ينقص، وإذا جبتها بالضبط تطلع لك «مثالي!».", "You're the printer. Lock each layer on top of the last one. Whatever hangs over gets cut off. Nail it exactly for a “Perfect!”.") };
}

let game, last = 0, gvis = false;
function start(kind){
  game = kind === "stack" ? stackGame() : dotGame();
  $("#hint").textContent = game.hint; $("#gtitle").textContent = game.title;
  $$(".tab").forEach(b => b.classList.toggle("on", b.dataset.g === kind));
}
new IntersectionObserver(es => gvis = es[0].isIntersecting, { threshold: .1 }).observe(cv);
(function loop(t){ const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; if (gvis) { game.step(dt); game.draw(); } requestAnimationFrame(loop); })(0);
$("#stage").addEventListener("pointerdown", e => { e.preventDefault(); game.tap(); });
addEventListener("keydown", e => { if ((e.code === "Space" || e.key === "Enter") && gvis && !/TEXTAREA|BUTTON|A/.test(e.target.tagName)) { e.preventDefault(); game.tap(); } });
$$(".tab").forEach(b => b.addEventListener("click", () => start(b.dataset.g)));
start("dot");

/* =================== GO =================== */
boot(() => { document.body.classList.remove("booting"); document.body.classList.add("ready"); openFromHash(); });
})();
