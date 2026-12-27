/* =========================================================
   The bar, Gripply, the two exploded drawings,
   the role drum and badge, the tool rails, the brands and education.
   ========================================================= */
(function () {
  "use strict";
  const { $, $$, esc, clamp, span, prog, lenis, go, reduce, fine, wide, zones, hooks, ic, seen, open } = PAGE;
  const near = (el, cb) => { let on = false; new IntersectionObserver(e => { on = e[e.length - 1].isIntersecting; }, { rootMargin: "80px" }).observe(el); gsap.ticker.add((t, dt) => { if (on) cb(t, Math.min(.05, dt / 1000)); }); };
  const jump = y => { if (lenis) lenis.scrollTo(y, { duration: 1.1 }); else scrollTo(0, y); };
  const stepY = (el, k) => { const r = el.getBoundingClientRect(); return scrollY + r.top + (r.height - innerHeight) * k; };

  /* ---------- bar ---------- */
  document.addEventListener("click", e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute("href").length > 1) { e.preventDefault(); go(a.getAttribute("href")); } });
  { const nav = $("#nav"); let was = null; hooks.push(y => { const z = zones.find(z => { const r = PAGE.box(z); return r.top <= 44 && r.bottom > 44; }); const li = z ? z.dataset.nav === "light" && !(PAGE.tail && z.id === "growth" && PAGE.box(z).bottom < innerHeight * (1 + PAGE.tail * .66)) : was; if (li !== was) { was = li; nav.classList.toggle("is-light", li); document.documentElement.style.backgroundColor = li ? "#E6ECF5" : ""; } nav.classList.toggle("stuck", y > 24); if (z) nav.classList.toggle("grip", z.id === "gripply" || z.classList.contains("gp")); }); }

  /* ---------- Gripply: the words stand between me and the room ---------- */
  const cutout = (cv, src) => { const g = cv.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false }); if (!g) return null; const v = document.createElement("video"); v.muted = v.loop = v.playsInline = true; v.setAttribute("playsinline", ""); v.preload = "auto"; v.src = src;
    /* Safari only decodes a video that is in the page, and at the size it has there */
    if (/Apple/.test(navigator.vendor)) { v.className = "gs-src"; v.setAttribute("aria-hidden", "true"); v.tabIndex = -1; cv.parentNode.prepend(v); }
    const sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); return o; }, pr = g.createProgram();
    g.attachShader(pr, sh(g.VERTEX_SHADER, "attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}"));
    g.attachShader(pr, sh(g.FRAGMENT_SHADER, "precision mediump float;varying vec2 u;uniform sampler2D t;void main(){float x=clamp(u.x,.002,.998)*.5;float a=clamp((texture2D(t,vec2(x+.5,u.y)).r-.02)/.96,0.,1.);gl_FragColor=vec4(texture2D(t,vec2(x,u.y)).rgb*a,a);}"));
    g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) return null; g.useProgram(pr);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); const l = g.getAttribLocation(pr, "a"); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
    g.bindTexture(g.TEXTURE_2D, g.createTexture()); for (const [k, q] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, k, q);
    cv.width = 584; cv.height = 1112; let last = -1;
    const o = { v, ok: false, draw() { if (v.readyState < 2 || v.currentTime === last) return; last = v.currentTime; g.viewport(0, 0, 584, 1112); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, v); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); if (!o.ok) { const px = new Uint8Array(4); g.readPixels(292, 556, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); /* keep the photo until a frame is really there */ if (px[3] > 128) { o.ok = true; cv.parentNode.classList.add("live"); } } } }; return o; };
  { const sec = $("#gripply"), op = $("#grOpen"), slats = $$("#grFlood i"), side = $("#grSide"), bg = $("img", side), ch = $$("#grCh article"), n = ch.length, A = .34, Z = .985, nav = $("#grNav"), back = $(".gs-back"), fore = $(".gs-fore"), T = $$("#grTitle b"); let cur = -1, me = null, on = false;
    nav.innerHTML = ["Products", "Packaging", "Store", "Ads", "Pop-up"].map(t => `<button type="button">${t}</button>`).join(""); const bs = $$("button", nav); bs.forEach((b, i) => b.addEventListener("click", () => jump(stepY(sec, A + (Z - A) * (i + .5) / n))));
    if (!reduce) new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { me = cutout($("#grMe"), PAGE.tier.i === 2 && !PAGE.tier.small ? "site/vid/gripply-me-l.mp4" : "site/vid/gripply-me-m.mp4"); o.disconnect(); PAGE.redraw(); } }, { rootMargin: "130% 0px" }).observe(sec);
    const play = v => { if (!me || v === on) return; on = v; if (v) { const q = me.v.play(); if (q) q.catch(() => { on = false; }); } else me.v.pause(); };
    near(sec, () => { if (me && on) me.draw(); });
    hooks.push((y, vh) => { const r = PAGE.box(sec); if (r.top > vh || r.bottom < 0) { play(false); return; } const p = prog(sec), inn = clamp((vh - r.top) / vh), q = clamp((p - A) / (Z - A));
      play(p < .29); op.style.visibility = p > .285 ? "hidden" : "visible";
      const rise = reduce ? 1 : span(inn, .42, 1) * .55 + span(p, 0, .035) * .45, off = span(p, .125, .2), cam = reduce ? 0 : clamp(p / .25);
      back.style.setProperty("--z", (1.02 + cam * .05).toFixed(4)); fore.style.setProperty("--z", (1.02 + cam * .13).toFixed(4)); op.style.setProperty("--dim", span(rise, .1, .9).toFixed(3)); op.style.setProperty("--s", (span(p, .03, .06) * (1 - span(p, .14, .18))).toFixed(3));
      T.forEach((b, i) => { const k = span(rise, i * .12, .62 + i * .12), d = i % 2 ? 1 : -1; b.style.transform = `translate(${(off * d * 62).toFixed(2)}vw,${((1 - k) * 74).toFixed(2)}%)`; b.style.opacity = Math.min(k * 1.6, 1).toFixed(3); });
      slats.forEach((s, i) => { const a = span(p, .2 + i * .007, .245 + i * .007), b = span(p, .29 + i * .007, .335 + i * .007); s.style.transform = `translateY(${((1 - a) * 102 - b * 103).toFixed(2)}%)`; }); side.style.visibility = p > .27 ? "visible" : "hidden";
      if (!reduce) bg.style.transform = `scale(${(1.08 - .06 * span(p, .28, .46)).toFixed(4)})`;
      const i = p < .31 ? -1 : Math.min(n - 1, Math.floor(q * n)); if (i !== cur) { cur = i; ch.forEach((a, k) => { a.classList.toggle("on", k === i); a.classList.toggle("past", k < i); a.inert = k !== i; }); bs.forEach((b, k) => { b.classList.toggle("on", k === i); b.classList.toggle("done", k < i); }); } bs.forEach((b, k) => b.style.setProperty("--f", clamp(q * n - k).toFixed(3)));
    }); }

  /* ---------- Gripply photos on two belts ---------- */
  { const P = [["assets/img/g_booth.webp", "The full range on one table"], ["site/img/grip-case.webp", "The finished phone case box", 1], ["assets/img/g_table.webp", "The table, laid out by price"], ["site/img/grip-pads.webp", "Suction pads, packed", 1], ["assets/img/g_ad2.webp", "Playing the ads on the shop floor"], ["assets/img/g_poster.webp", "The launch poster", 1], ["assets/img/g_stand.webp", "The silicone foldable stand"], ["site/img/grip-wallets.webp", "MagSafe wallets, boxed", 1], ["assets/img/gripply.webp", "Packaging for cases, wallets and pads"], ["site/img/grip-dieline.webp", "Boxes before folding"], ["assets/img/g_try.webp", "Trying a MagSafe wallet"]], box = $("#gpRows");
    const rows = [P.filter((_, i) => i % 2 === 0 && i < 9 || i === 5), P.filter((_, i) => i % 2 === 1 && i !== 5 || i === 10)];
    box.innerHTML = rows.map(r => { const one = h => r.map(p => `<figure class="${p[2] ? "tall" : ""}"${h ? ' aria-hidden="true"' : ""}><img src="${p[0]}" alt="${h ? "" : esc(p[1])}" loading="lazy" decoding="async" draggable="false"></figure>`).join(""); return `<div class="gp-row"><div>${one(0)}</div><div>${one(1)}</div></div>`; }).join("");
    const R = $$(".gp-row", box).map((e, i) => ({ e, x: i ? .5 : 0, d: i ? -1 : 1 })); let py = scrollY; near(box, (t, dt) => { const dy = clamp(scrollY - py, -80, 80); py = scrollY; R.forEach(r => { const w = r.e.firstChild.offsetWidth || 1; r.x = ((r.x + r.d * ((reduce ? 0 : dt * 46) + Math.abs(dy) * .3) / w) % 1 + 1) % 1; r.e.style.transform = `translateX(${(-r.x * w).toFixed(1)}px)`; }); }); }

  /* ---------- labels and leader lines for an exploded drawing ---------- */
  const still = (sec, cv, src, w, h) => { const im = new Image(w, h); im.loading = "lazy"; im.decoding = "async"; im.src = src; im.alt = cv.getAttribute("aria-label") || ""; im.className = "still"; cv.replaceWith(im); sec.classList.add("flat"); };
  if (PAGE.tier.webgl === false) still($("#globe"), $("#globeGL"), "site/img/still-globe.webp", 1300, 1219);
  const callouts = (tags, lead, D, base) => { tags.innerHTML = D.map(d => `<p><b>${d[0]}</b><span>${d[1]}</span></p>`).join(""); lead.innerHTML = D.map(() => `<path/><circle r="3.2"/>`).join(""); const ps = $$("p", tags), pa = $$("path", lead), ci = $$("circle", lead), o = { on: 0 };
    o.frame = (a, W, H) => { const mob = W < 821; tags.style.opacity = lead.style.opacity = o.on; tags.style.visibility = o.on < .01 ? "hidden" : "visible"; if (o.on < .01) return; const x0 = mob ? W - 104 : W - Math.max(40, W * .044) - 236, top = H < 720 ? 84 : H * .14, gap = (H * (H < 720 ? .87 : base) - top) / (D.length - 1), Y = []; if (mob) { let last = -99; a.forEach((p, i) => { last = Y[i] = Math.max(p[1] - 11, last + 44); }); let max = H - (base > .7 ? 206 : 60); for (let i = a.length - 1; i >= 0; i--) { Y[i] = Math.min(Y[i], max); max = Y[i] - 44; } }
      a.forEach((p, i) => { const y = mob ? Y[i] : top + gap * i; ps[i].style.transform = `translate(${x0}px,${y}px)`; const ly = y + 11, e = x0 - 12; pa[i].setAttribute("d", `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${(e - (mob ? 8 : 46)).toFixed(1)} ${ly}H${e}`); ci[i].setAttribute("cx", p[0].toFixed(1)); ci[i].setAttribute("cy", p[1].toFixed(1)); }); }; return o; };

  /* ---------- Priyabrat Industries: the compactor rolls out, then opens ---------- */
  { const sec = $("#priyabrat"), num = $("#piNum"), C = callouts($("#piTags"), $("#piLead"), [["Revenue", "₹7 Cr to ₹12 Cr+ in a year. The five bright bays are the growth."], ["Mobile storage compactors", "Shelving that rolls on floor rails. One of 12+ categories I worked across."], ["Dispatch", "2,000+ orders and 50+ suppliers. New stock and dispatch plans cut delays by 40%."], ["Steel shelving", "A price model built from past bids. Bids tripled, and wins rose from 15% to 25%."], ["Cabinets", "Sold on terms I renegotiated. Money owed to us halved, from ₹2 Cr to ₹1 Cr."], ["Brands we supplied", "Samsung, Epson and Bose, sold on GeM and through tenders."]], .8);
    const X = PAGE.tier.webgl === false ? null : PAGE.scene($("#piGL"), () => GL.compactor($("#piGL"), { onFrame: C.frame })); if (!X) still(sec, $("#piGL"), "site/img/still-pi.webp", 1500, 1007); let last = 0, nt = -1; const note = $("#piNote"), ps = $$("#piTags p");
    hooks.push((y, vh) => { const r = PAGE.box(sec); if (r.top > vh || r.bottom < 0) return; const p = prog(sec), inn = clamp((vh - r.top) / vh), a = span(inn, .35, .8), b = clamp((inn - .7) / .3), c = clamp((p - .08) / .22), mob = innerWidth < 821, ex = mob ? span(p, .36, .54) : span(p, .42, .7), n = reduce || !X ? 12 : b * 7 + c * 5; if (X) X.set({ draw: reduce ? 1 : a, n: n + (n > 11.99 ? .01 : 0), ex }); C.on = X ? (mob ? span(p, .5, .56) : span(p, .62, .74)) : 1; sec.style.setProperty("--ex", ex.toFixed(3)); const k = X ? 7 + Math.round(c * 5) : 12; if (innerWidth < 821) { const t = p < .55 ? -1 : Math.min(5, Math.floor((p - .55) / .45 * 6)); if (t !== nt) { nt = t; note.classList.toggle("on", t >= 0); if (t >= 0) note.innerHTML = ps[t].innerHTML; ps.forEach((e, j) => e.classList.toggle("on", j === t)); } } if (k !== last) { last = k; num.textContent = `₹${k} Cr`; } }); }

  /* ---------- the transformer drawing ---------- */
  { const sec = $("#shakti"), state = $("#txState"), C = callouts($("#txTags"), $("#txLead"), [["Conservator", "Gives the oil room to expand as it heats."], ["High-voltage bushings", "Carry the line through the lid without touching it."], ["Lid and gasket", "Keeps moisture out of the oil."], ["Windings", "The ratio of turns sets the voltage."], ["Laminated core", "Thin steel sheets, stacked to cut losses."], ["Tank and cooling fins", "Shed the heat the losses leave behind."]], .67);
    const X = PAGE.tier.webgl === false ? null : PAGE.scene($("#txGL"), () => GL.transformer($("#txGL"), { views: $$(".tx-views span"), onFrame: C.frame }));
    if (!X) still(sec, $("#txGL"), "site/img/still-tx.webp", 789, 1531);
    hooks.push((y, vh) => { const r = PAGE.box(sec); if (r.top > vh || r.bottom < 0) return; const p = prog(sec), inn = clamp((vh - r.top) / vh), ex = span(p, .3, .62); sec.style.setProperty("--ex", ex.toFixed(3)); if (X) X.set({ draw: reduce ? 1 : clamp(span(inn, .5, 1) * .45 + span(p, 0, .2) * .56), ex }); C.on = span(p, .52, .66); state.textContent = ex > .5 ? "Opened, core and windings" : "Assembled"; }); }

  /* ---------- tools on three rails ---------- */
  { const wideMark = new Set(["HubSpot CRM", "Mixpanel", "Zoho CRM", "SAP", "GeM portal", "Unicommerce"]), box = $("#arcs"), rl = $$("#rails i"), rows = TOOL_SHELVES.map(x => x.items), short = { "Blinkit, Zepto, Instamart seller portals": "Blinkit, Zepto, Instamart" };
    box.innerHTML = rows.map((r, k) => `<ul aria-label="${esc(TOOL_SHELVES[k].t)}">${r.map(t => `<li><span>${TOOL_ICONS[t] ? `<img src="${TOOL_ICONS[t]}" alt=""${wideMark.has(t) ? ' class="wide"' : ""}>` : `<b>${esc(t.split(" ").map(w => w[0]).join("").slice(0, 2))}</b>`}${esc(short[t] || t)}</span></li>`).join("")}</ul>`).join("");
    const U = $$("ul", box).map((u, k) => ({ u, li: $$("li", u), o: k * 170, v: 1, h: 0, dir: k % 2 ? -1 : 1 })); let W = 0, R0 = 0, dR = 0;
    const size = () => { W = box.clientWidth; const mob = W < 821; R0 = mob ? W * 1.12 : Math.max(900, W * .74); dR = mob ? 58 : 84; box.style.height = (mob ? 46 : 96) + dR * 2 + 60 + "px"; rl.forEach((e, k) => { const R = R0 + (2 - k) * dR, c = (mob ? 46 : 96) + R0 + 2 * dR + box.offsetTop; e.style.cssText = `width:${2 * R}px;height:${2 * R}px;left:${W / 2 - R}px;top:${c - R}px`; }); U.forEach(r => { let x = 0; r.w = r.li.map(l => { const w = l.offsetWidth, c = x + w / 2; x += w + (mob ? 10 : 20); return c; }); r.L = x; }); lay(0); };
    const lay = dt => U.forEach((r, k) => { r.v += ((r.h ? 0 : 1) - r.v) * .08; if (!reduce) r.o += dt * 34 * r.dir * r.v; const R = R0 + (2 - k) * dR, cy = (W < 821 ? 46 : 96) + R0 + 2 * dR; r.li.forEach((l, i) => { const s = (((r.w[i] + r.o) % r.L) + r.L) % r.L - r.L / 2, a = s / R; if (Math.abs(a) > 1.2 || Math.abs(Math.sin(a) * R) > W / 2 + 190) { l.style.visibility = "hidden"; return; } l.style.visibility = "visible"; l.style.transform = `translate(${(W / 2 + Math.sin(a) * R - l.offsetWidth / 2).toFixed(1)}px,${(cy - Math.cos(a) * R - 28).toFixed(1)}px) rotate(${a.toFixed(4)}rad)`; }); });
    U.forEach(r => { r.u.addEventListener("pointerover", e => { if (e.pointerType === "mouse") r.h = 1; }); r.u.addEventListener("pointerout", () => { r.h = 0; }); }); size(); document.fonts.ready.then(size); addEventListener("resize", size); near(box, (t, dt) => lay(dt)); }

  /* ---------- brands ---------- */
  { const belt = $("#belt"), one = h => WORK.flatMap((w, i) => (w.logos || [w.logo]).map(k => { const L = LOGOS[k]; return L ? `<button type="button" data-i="${i}" ${h ? 'tabindex="-1" aria-hidden="true"' : `aria-label="Open the ${esc(w.brand)} project"`} class="${L.inv ? "inv" : ""} lg-${k}"><img src="${L.src}" alt=""></button>` : ""; })).join("");
    belt.innerHTML = `<div class="belt-in"><div>${one(0)}</div><div>${one(1)}</div></div>`; belt.addEventListener("click", e => { const b = e.target.closest("button"); if (b) open(+b.dataset.i); }); }

  PAGE.redraw();
})();
