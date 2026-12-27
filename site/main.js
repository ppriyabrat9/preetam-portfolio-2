/* =========================================================
   Page behaviour. Content: site/data.js and site/copy.js
   ========================================================= */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement; root.classList.add("js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const wide = matchMedia("(min-width: 821px)");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => t * t * (3 - 2 * t), span = (p, a, b) => ease(clamp((p - a) / (b - a)));

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  const TI = window.TIER || { i: 2, on: [], frame() {} };
  /* on the light version the browser scrolls by itself, which costs nothing, and the scenes move at 30 frames a second */
  if (TI.i === 0) gsap.ticker.fps(30); TI.on.push(t => { if (t.i === 0) gsap.ticker.fps(30); });
  if (!reduce && window.Lenis && TI.i > 0) { lenis = new Lenis({ lerp: .115 }); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  const go = t => { const el = typeof t === "string" ? $(t) : t; if (!el) return; if (lenis) lenis.scrollTo(el, { duration: 1.4 }); else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); };

  /* ---------- render ---------- */
  $("#numStage").innerHTML = NUMBERS.map((n, i) => `<div class="num${i ? "" : " on"}"><h2 class="num-n" aria-label="${esc(n.n)}">${[...n.n].map((c, k) => `<span aria-hidden="true" style="--i:${k}">${esc(c)}</span>`).join("")}</h2>${n.p.map((p, k) => `<div class="part" style="--i:${k};grid-row:${(k >> 1) + 1}"><span>${esc(p)}</span><b></b></div>`).join("")}<p class="num-t">${esc(n.t)}</p></div>`).join("");
  $("#numTabs").innerHTML = NUMBERS.map((n, i) => `<button type="button" class="${i ? "" : "on"}">${esc(n.tab)}</button>`).join("");


  $("#posts").innerHTML = WRITING.map(w => `<a href="${w.url}" target="_blank" rel="noopener"><h3>${esc(w.t)}</h3><p>${esc(w.d)}</p><span class="po-l">Read on LinkedIn<svg aria-hidden="true"><use href="#i-go"/></svg></span></a>`).join("");

  /* ---------- text splitting ---------- */
  const words = (el, inner) => { el.innerHTML = el.textContent.trim().split(/ +|\n+/).map((w, i) => `<span class="w" style="--i:${i}">${inner ? `<span>${esc(w)}</span>` : esc(w)}</span>`).join(" "); };
  $$("[data-lines]").forEach(e => words(e, true)); $$("[data-words]").forEach(e => words(e, false));
  const seen = (els, cb) => { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { cb(e.target); io.unobserve(e.target); } }), { threshold: .3 }); els.forEach(e => io.observe(e)); };
  seen($$("[data-lines],.front"), e => e.classList.add("in"));

  /* ---------- entrance ---------- */
  const heroImg = $(".desk img");
  Promise.race([Promise.all([document.fonts.ready, heroImg.decode ? heroImg.decode().catch(() => {}) : 0]), new Promise(r => setTimeout(r, 1600))]).then(() => requestAnimationFrame(() => root.classList.add("ready")));

  /* ---------- the hall, the globe ---------- */
  /* The 3D library is large, so it is fetched only after the page is on screen, and each scene is built just before it is needed.
     Until then, and wherever WebGL is missing, a still of the same view stands in its place. */
  const dayEl = $("#contact"), queue = [], painted = new Promise(r => { const f = () => requestAnimationFrame(() => setTimeout(r, 120)); if (document.readyState === "complete") f(); else addEventListener("load", f); }); let ready3 = 0;
  const load3 = () => {
    if (ready3 || TI.webgl === false) return; ready3 = 1;
    const list = (window.GL_FILES || ["vendor/three.min.js", "site/land.js", "site/gl.js", "site/scenes.js", "site/compactor.js"]).slice();
    list.forEach(f => { const l = document.createElement("link"); l.rel = "preload"; l.as = "script"; l.href = f; document.head.appendChild(l); });
    const next = () => { const f = list.shift(); if (!f) { ready3 = 2; queue.splice(0).forEach(q => q()); return; } const s = document.createElement("script"); s.src = f; s.onload = next; document.head.appendChild(s); }; next();
  };
  const scene = (canvas, make) => {
    const o = { live: false, set(v) { o.v = Object.assign(o.v || {}, v); if (o.x && o.x.set) o.x.set(v); } };
    const build = () => { if (o.live) return; o.x = make(); o.live = true; if (o.x && o.x.set && o.v) o.x.set(o.v); requestAnimationFrame(() => requestAnimationFrame(() => canvas.classList.add("up"))); };
    new IntersectionObserver((e, io) => {
      if (!e.some(q => q.isIntersecting)) return; io.disconnect();
      const idle = window.requestIdleCallback || (f => setTimeout(f, 60)), run = () => idle(build, { timeout: 700 });
      if (ready3 === 2) run(); else { queue.push(run); painted.then(load3); }
    }, { rootMargin: "180% 0px" }).observe(canvas);
    return o;
  };
  const hallA = scene($("#hallA"), () => GL.hall($("#hallA"))), hallB = scene($("#hallB"), () => GL.hall($("#hallB"), { end: 1 })); scene($("#globeGL"), () => GL.globe($("#globeGL"), $("#globe")));

  /* ---------- scroll-driven parts ---------- */
  const E = { nums: $(".nums"), copy: $(".hero-copy"), plant: $(".plant") };
  const hooks = [], zones = $$("[data-nav]");
  /* where every section sits, measured once and again only when the page changes size, so scrolling never has to ask */
  const spots = new Map(); let gen = 0, lastY = -1, sy = scrollY;
  const box = el => { let b = spots.get(el); if (!b || b.gen !== gen) { const r = el.getBoundingClientRect(); b = { gen, y: r.top + (sy = scrollY), height: r.height, top: 0, bottom: 0 }; spots.set(el, b); } b.top = b.y - sy; b.bottom = b.top + b.height; return b; };
  const stale = () => { gen++; lastY = -1; }; new ResizeObserver(stale).observe(document.body); addEventListener("load", stale); if (document.fonts && document.fonts.ready) document.fonts.ready.then(stale);
  const prog = el => { const r = box(el); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };
  const nums = $$(".num"), tabs = $$("#numTabs button"), wrd = $$("[data-words]").map(e => ({ e, w: $$(".w", e) }));
  let step = 0;
  const setStep = i => { if (i === step) return; step = i; nums.forEach((n, k) => { n.classList.toggle("on", k === i); n.classList.toggle("past", k < i); }); tabs.forEach((t, k) => t.classList.toggle("on", k === i)); };
  tabs.forEach((t, i) => t.addEventListener("click", () => { const r = E.nums.getBoundingClientRect(), y = scrollY + r.top + (r.height - innerHeight) * ((i + .5) / nums.length); if (lenis) lenis.scrollTo(y, { duration: 1.1 }); else scrollTo(0, y); }));

  function frame() {
    const y = sy = scrollY, vh = innerHeight; if (y === lastY) return; lastY = y;
    const H = y / vh;
    if (H < 7) {
      hallA.set({ p: clamp(y / Math.max(1, E.plant.offsetHeight - vh)) });
      if (H < 1.2 && !reduce) { E.copy.style.transform = `translateY(${y * .22}px)`; E.copy.style.opacity = 1 - span(H, .3, .75); }
      if (wide.matches) setStep(Math.min(nums.length - 1, Math.floor(prog(E.nums) * nums.length)));
    }
    wrd.forEach(({ e, w }) => { const r = box(e); if (r.top > vh * 1.1 || r.bottom < -50) return; const n = clamp((vh * .86 - r.top) / (r.height + vh * .3)) * w.length, q = Math.floor(n + .2); if (e._q === q) return; e._q = q; w.forEach((x, i) => x.classList.toggle("on", i < n + .2)); });
    { const r = box(dayEl); if (r.top < vh) hallB.set({ p: span((vh - r.top) / r.height, .35, 1) }); }
    hooks.forEach(h => h(y, vh));
  }
  gsap.ticker.add(frame);
  /* only frames drawn while the page is moving count towards stepping down */
  { let moved = false, t0 = 0; addEventListener("scroll", () => { moved = true; }, { passive: true }); const watch = t => { requestAnimationFrame(watch); if (moved && t0) TI.frame(t - t0); moved = false; t0 = t; }; addEventListener("load", () => setTimeout(() => requestAnimationFrame(watch), 2500)); }
  addEventListener("resize", () => { lastY = -1; });

  /* ---------- a project, picked up ---------- */
  const dlg = $("#case"), track = $("#caseTrack"), glow = $("#caseGlow"), N = WORK.length; let at = 0, pushed = false;
  const lum = h => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * 299 + (n >> 8 & 255) * 587 + (n & 255) * 114) / 1000; };
  const ic = n => `<i class="ic"><svg><use href="#i-${n}"/></svg><svg><use href="#i-${n}"/></svg></i>`;
  track.innerHTML = WORK.map((w, i) => {
    const t = lum(w.tone) > 150 ? w.tone : "#EAF3EC";
    const links = w.status === "live" ? `<a class="btn btn-t" href="${w.url}" target="_blank" rel="noopener"><span>Open the site</span>${ic("go")}</a>` : w.docs ? w.docs.map((d, k) => `<a class="btn ${k ? "btn-tl" : "btn-t"}" href="${d.file}" download><span>${k ? esc(d.label) : "Download the PDF"}</span>${k ? "" : ic("down")}</a>`).join("") : "";
    const second = w.shot ? `<a class="pk-shot" href="${w.url}" target="_blank" rel="noopener" tabindex="-1"><i></i><img data-src="${w.shot}" alt="First screen of the ${esc(w.brand)} site"></a>` : w.cover ? `<div class="pk-doc"><img data-src="${w.cover}" alt="First page of the ${esc(w.brand)} document"></div>` : "";
    return `<article class="pack" data-i="${i}" style="--a:${w.acc};--t:${t}"><div class="pk-top"><div class="pk-cover"><img data-src="${w.image}" alt="${esc(w.brand)} cover"></div>${second}</div>
      <div class="pk-body"><div class="pk-t"><h3>${esc(w.title)}</h3><p>${esc(SHORT[w.id])}</p></div><div class="pk-s">${w.stats ? `<dl>${w.stats.map(s => `<div><dt>${esc(s[1])}</dt><dd>${esc(s[0])}</dd></div>`).join("")}</dl>` : ""}<div class="pk-a">${links}</div></div></div></article>`;
  }).join("");
  const packs = $$(".pack", track);
  function place() {
    packs.forEach((p, i) => { let d = ((i - at) % N + N) % N; if (d > N / 2) d -= N; p.dataset.d = d; p.classList.toggle("l2", d < -1); p.classList.toggle("r2", d > 1); if (d === 0) p.scrollTop = 0; p.inert = d !== 0; p.style.zIndex = 10 - Math.abs(d); if (Math.abs(d) < 3) $$("img[data-src]", p).forEach(m => { m.src = m.dataset.src; m.removeAttribute("data-src"); }); });
    glow.style.setProperty("--g", WORK[at].acc); $("#casePrev span").textContent = WORK[(at + N - 1) % N].brand; $("#caseNext span").textContent = WORK[(at + 1) % N].brand;
  }
  const turn = d => { at = (at + d + N) % N; place(); history.replaceState(history.state, "", "#project/" + WORK[at].id); };
  function openCase(i, quiet) { at = i; place(); if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); } if (lenis) lenis.stop(); PAGE.held = true; if (!quiet) { history.pushState({ p: 1 }, "", "#project/" + WORK[i].id); pushed = true; } $("#caseClose").focus({ preventScroll: true, focusVisible: false }); }
  function hide() { if (dlg.open) { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); } if (lenis) lenis.start(); PAGE.held = false; }
  const putBack = () => { if (pushed) { pushed = false; history.back(); } else history.replaceState(null, "", location.pathname + location.search); hide(); };
  const fromHash = () => { const m = /^#project\/(\w+)/.exec(location.hash), i = m ? WORK.findIndex(w => w.id === m[1]) : -1; if (i >= 0) openCase(i, true); else hide(); };
  history.scrollRestoration = "auto";
  addEventListener("popstate", () => { pushed = false; fromHash(); });
  $("#casePrev").addEventListener("click", () => turn(-1)); $("#caseNext").addEventListener("click", () => turn(1)); $("#caseClose").addEventListener("click", putBack);
  dlg.addEventListener("cancel", e => { e.preventDefault(); putBack(); });
  dlg.addEventListener("keydown", e => { if (e.key === "ArrowRight") turn(1); if (e.key === "ArrowLeft") turn(-1); });
  track.addEventListener("click", e => { if (e.target.closest('.pack[data-d="0"]')) return; const b = $('.pack[data-d="0"]', track).getBoundingClientRect(); if (e.clientX < b.left && innerWidth > 820) turn(-1); else if (e.clientX > b.right && innerWidth > 820) turn(1); else putBack(); });
  { let tx = null, ty = 0; track.addEventListener("touchstart", e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true }); track.addEventListener("touchend", e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) turn(dx < 0 ? 1 : -1); tx = null; }); }

  window.PAGE = { tail: reduce ? 0 : .7, $, $$, esc, clamp, span, prog, lenis, go, reduce, fine, wide, zones, hooks, ic, seen, open: openCase, redraw() { lastY = -1; }, box, scene, tier: TI };
  if (/^#project\//.test(location.hash)) fromHash();


  /* ---------- contact ---------- */
  $("#mail").addEventListener("click", () => { const s = $("#mailS"), a = $("#mail span").textContent, ok = () => { s.textContent = "Copied"; setTimeout(() => { s.textContent = "Copy"; }, 2200); }, no = () => { getSelection().selectAllChildren($("#mail span")); }; if (navigator.clipboard) navigator.clipboard.writeText(a).then(ok, no); else no(); });
  { const fm = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" }), t = () => { $("#clock").textContent = fm.format(new Date()) + " in Gurugram"; }; t(); setInterval(t, 20000); }
})();
