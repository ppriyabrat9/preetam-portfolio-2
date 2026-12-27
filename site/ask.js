/* =========================================================
   Five questions: one stage, five scenes, and one customer who
   travels through all of them. Every object is a flat picture or a
   small drawing moved in 3D, so nothing here needs WebGL.
   ========================================================= */
(function () {
  "use strict";
  const { $, $$, esc, clamp, span, prog, lenis, reduce, hooks } = PAGE, TI = window.TIER || { i: 2 }, n = FUNNEL.length, sec = $("#growth"), pin = $("#askPin"), box = $("#askStage"), txt = $("#askText"), nav = $("#askNav"), head = $("#askHead"), glow = $("#askGlow");
  const mix = (a, b, t) => a + (b - a) * t, back = t => 1 + 2.1 * (t - 1) ** 3 + 1.1 * (t - 1) ** 2, S = t => t * t * (3 - 2 * t), inr = v => v.toLocaleString("en-IN");

  /* ---------- drawing solid boxes on a flat sheet ---------- */
  const iso = K => { const pt = (x, y, z) => `${((x - y) * .866 * K).toFixed(1)} ${((x + y) * .5 * K - z * K).toFixed(1)}`, face = (c, ...p) => `<path fill="${c}" d="M${p.map(q => pt(...q)).join("L")}z"/>`;
    return { pt, face, box: (x, y, z, w, d, h, c) => face(c[1], [x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]) + face(c[2], [x + w, y + d, z + h], [x + w, y, z + h], [x + w, y, z], [x + w, y + d, z]) + face(c[0], [x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]) }; };
  const T = "assets/tools/", ico = (src, edge, full) => `<div class="ico-in">${(TI.i > 1 ? [6, 5, 4, 3, 2, 1] : [4, 2]).map(k => `<i style="--k:${k}"></i>`).join("")}<b><img src="${src}" alt="" decoding="async"></b></div>`;

  /* ---------- what stands on the stage ---------- */
  const ad = (img, head, cost, tag) => `<header><img src="assets/logos/troovy.webp" alt=""><small>Sponsored</small></header><img class="im" src="${img}" alt="" loading="lazy" decoding="async"><p>${head}</p><div><b>₹${cost}</b><small>to win a customer</small></div><u>${tag}</u>`;
  /* repeat orders, as towers: rows are months, columns are the months after */
  const COH = [["Jan", 31, 24, 20, 18, 17], ["Feb", 33, 26, 22, 20], ["Mar", 42, 35, 31], ["Apr", 46, 39], ["May", 49]];
  const coh = (() => { const g = iso(1), W = 58, G = 14, st = W + G, L = []; for (let y = 0; y < 5; y++) for (let x = 0; x < COH[y].length - 1; x++) L.push([x, y, COH[y][x + 1]]); L.sort((a, b) => a[0] + a[1] - b[0] - b[1]);
    const base = g.box(-26, -26, -16, st * 5 + 38, st * 5 + 38, 14, ["#FFFFFF", "#CFD9EA", "#B9C6DE"]);
    const lab = COH.map((r, y) => { const [a, b] = g.pt(st * 5 + 26, y * st + W * .66, 0).split(" "); return `<text x="${a}" y="${b}">${r[0]}</text>`; }).join("");
    return `<svg viewBox="-395 -190 830 600">${base}${lab}${L.map(([x, y, v]) => { const hot = y > 1, h = v * 3.1, C = hot ? ["#FFC24B", "#E8940F", "#BF7204"] : ["#A9B9DD", "#7F93C4", "#62779F"], [a, b] = g.pt(x * st + W / 2, y * st + W / 2, h).split(" "); return `<g class="tw${hot ? " hot" : ""}" style="--i:${x + y}">${g.box(x * st, y * st, 0, W, W, h, C)}<text x="${a}" y="${+b + 6}">${v}%</text></g>`; }).join("")}</svg>`; })();
  /* cartons: bigger pack, lower price a glass */
  const PACK = [["1 sachet", 25, 25, 44], ["Pack of 4", 92, 23, 62], ["Pack of 10", 210, 21, 84], ["Pack of 20", 380, 19, 108], ["Pack of 30", 510, 17, 130]];
  const pk = (() => { const g = iso(1); let x = 0; return `<svg viewBox="-60 -200 860 352">${PACK.map(([t, p, e, s], i) => { const w = s * .86, X = x + w * .866; x += w * 1.732 + 26; const c = [["#B9F3E3", "#19B08E", "#0C7F66"], ["#A9EEDB", "#12A585", "#08735C"], ["#98E8D2", "#0C9878", "#066752"], ["#86E1C9", "#078B6D", "#045B48"], ["#74DABF", "#037D61", "#024F3F"]][i], [a, b] = g.pt(w / 2, w, s * .62).split(" "), [q, r] = g.pt(w, w, 0).split(" "), [, top] = g.pt(0, 0, s * 1.12).split(" ");
    return `<g class="ct" style="--i:${i}" transform="translate(${X.toFixed(0)} 0)"><g>${g.box(0, 0, 0, w, w, s * 1.12, c)}${g.face("rgba(255,255,255,.55)", [0, w * .42, s * 1.12], [w, w * .42, s * 1.12], [w, w * .58, s * 1.12], [0, w * .58, s * 1.12])}<text class="p" x="0" y="${+top - 16}">₹${p}</text><text x="0" y="${+r + 24}">${t}</text><text class="e" x="0" y="${+r + 44}">₹${e} a glass</text></g></g>`; }).join("")}</svg>`; })();
  const SPLIT = [["Product", 41, "#B8C5E3"], ["Delivery", 18, "#9FB0D8"], ["Ads", 20, "#8398CB"], ["Fees", 10, "#6A82BE"], ["Profit", 11, "#0E8F70"]];
  /* a housing society: the word goes from door to door */
  const soc = (() => { const g = iso(1), B = [[0, 0, 74, 150], [150, -30, 66, 190], [-20, 150, 66, 118], [150, 130, 78, 226], [300, 60, 66, 140], [120, 290, 64, 128], [300, 230, 70, 172]], ord = B.map((b, i) => [i, b[0] + b[1]]).sort((a, b) => a[1] - b[1]).map(o => o[0]);
    const roof = i => g.pt(B[i][0] + B[i][2] / 2, B[i][1] + B[i][2] / 2, B[i][3]).split(" ").map(Number), W = [[3, 1], [3, 4], [3, 6], [3, 5], [3, 2], [1, 0]];
    const tower = i => { const [x, y, w, h] = B[i], home = i === 3; let s = g.box(x - 8, y - 8, -6, w + 16, w + 16, 6, ["#D9E8D2", "#B9CFB0", "#9DB893"]) + g.box(x, y, 0, w, w, h, home ? ["#FFD7B8", "#F2915A", "#C9652C"] : ["#FFFFFF", "#DCE4F2", "#B9C6DE"]); const f = Math.floor(h / 26); for (let r = 0; r < f; r++) for (let c = 0; c < 3; c++) { const a = x + 8 + c * (w - 16) / 3 + 3, z = 9 + r * 25, q = (w - 16) / 3 - 6, lit = (i * 7 + r * 5 + c * 3) % 3 ? 1 : 0; s += `<g class="${lit ? "lt" : ""}">` + g.face(home ? "#FFE9A8" : "#8FA3CC", [a, y + w, z], [a + q, y + w, z], [a + q, y + w, z + 13], [a, y + w, z + 13]) + g.face(home ? "#FFDf8A" : "#7489B8", [x + w, a - x + y, z], [x + w, a - x + y + q, z], [x + w, a - x + y + q, z + 13], [x + w, a - x + y, z + 13]) + "</g>"; } return `<g class="hs" style="--i:${i}">${s}</g>`; };
    return `<svg viewBox="-300 -230 720 640">${g.box(-50, -70, -16, 460, 460, 10, ["#EFF4FB", "#CFD9EA", "#B9C6DE"])}${ord.map(tower).join("")}${W.map(([a, b], i) => { const p = roof(a), q = roof(b); return `<path class="wr" pathLength="1" style="--i:${i}" d="M${p}Q${(p[0] + q[0]) / 2} ${Math.min(p[1], q[1]) - 96} ${q}"/><circle class="wd" style="--i:${i}" cx="${q[0]}" cy="${q[1]}" r="9"/>`; }).join("")}</svg>`; })();

  /* [class, html, x, y, z, rx, ry, rz, scale, order of arrival, phone x, phone y, phone scale (0 = not on phones), what it does while you read] */
  const card = (...a) => a, SC = [
    { g: "#FFC7E6", o: [
      card("q-ad lose", ad("site/img/ask-ad1.webp", "25 vitamins and minerals in a glass.", 274, "Change the hook"), -282, -4, -60, 4, 24, -3, 1, 1, -214, 0, .74, t => [-t * 26, t * 8, -t * 60, 0, 0, -t * 3]),
      card("q-ad lose", ad("site/img/ask-ad3.webp", "Pasta night, made with millet.", 331, "Stop it"), 282, 14, -40, 2, -26, 4, 1, 2, 214, 10, .74, t => [t * 40, t * t * 430, -t * 80, t * 16, 0, t * 22, 1 - t * t]),
      card("q-ad win", ad("site/img/ask-ad2.webp", "Ketchup, sweetened with jaggery.", 186, "Scale it"), 0, 2, 90, 0, -7, 0, 1.08, 0, 0, 0, .84, t => [t * 14, -t * 8, t * 90, 0, 0, 0]),
      card("q-ico", ico(T + "meta.svg"), -404, -282, 60, 14, 26, -10, 1.12, 3, -270, -262, .8), card("q-ico", ico(T + "google-ads.svg"), 400, -262, 30, 12, -28, 10, 1.05, 4, 260, -250, .78),
      card("q-ico full", ico(T + "instagram.svg"), 168, -322, -10, 18, -20, 10, 1, 5, 90, -292, .7), card("q-ico", ico(T + "youtube.svg"), -176, 306, 150, -12, 24, 8, .92, 6, 0, 0, 0), card("q-ico", ico(T + "semrush.svg"), -152, -328, -80, 20, 20, -12, .72, 7, 0, 0, 0),
      card("q-chip", `<b>One rule, set before spending</b><span>Any ad above ₹250 a customer stops</span>`, 236, 296, 160, 6, -14, -2, 1, 5, 60, 262, .92)] },
    { g: "#FFDDBF", o: [
      card("q-ph", `<div class="ph2"><img src="assets/logos/goat-ink.webp" alt=""><img class="im" src="site/img/ask-pouch.webp" alt="" loading="lazy" decoding="async"><b>Overnight oats, Mocha Marvel</b><span>20g protein. One pack, one flavour, nothing to sign up for.</span><u>Try one pack</u></div>`, -238, 0, 70, 4, 25, -2, 1, 0, -176, 0, .78, t => [0, 0, t * 40, 0, -t * 10, 0]),
      ...[[1000, "visit the store", 1], [460, "reach the first pack", .8], [112, "add to cart", .62], [31, "buy", .5]].map(([v, t, w], i) => card("q-st" + (i === 3 ? " hot" : ""), `<b>${inr(v)}</b><span>${t}</span>`, 178 - i * 6, -222 + i * 142, 60 + i * 20, 10, -20, 0, 1, 1 + i, 112, -196 + i * 128, .78, t => [0, 0, i === 3 ? t * 50 : 0, 0, t * 5, 0])),
      card("q-ico", ico(T + "shopify.svg"), -428, -270, 20, 20, 24, -10, 1, 5, 0, 0, 0), card("q-ico", ico(T + "google-analytics.svg"), 430, -300, 10, 12, -30, 8, .9, 6, 262, -292, .62), card("q-ico", ico(T + "clarity.webp"), 420, 296, 110, -14, -22, -6, .88, 7, 0, 0, 0), card("q-ico", ico(T + "hotjar.svg"), -430, 250, 120, -16, 26, 8, .78, 8, 0, 0, 0)] },
    { g: "#FFE7A8", o: [
      card("q-coh", coh, 36, 62, 0, 0, 0, 0, 1, 0, 0, 62, .8), card("q-chip", `<b>Repeat orders, month by month</b><span>Gold is after the reorder message began</span>`, -262, 292, 110, 6, 12, -1, .96, 6, -50, 282, .84),
      card("q-pic", `<img src="site/img/ask-jar.webp" alt="" loading="lazy" decoding="async">`, -330, -214, 60, 6, 20, -8, 1, 3, -226, -236, .72, t => [0, -t * 10, t * 30, 0, 0, t * 3]),
      card("q-wa", `<b>Barosi</b><p>Your ghee should be nearly finished. Shall we send the same jar on Friday?</p><u>Yes, send it</u>`, 196, -250, 150, 4, -16, 2, 1, 2, 92, -238, .82, t => [0, 0, t * 60, 0, t * 6, 0]),
      card("q-ico", ico(T + "whatsapp.svg"), 418, -118, 90, -10, -24, 9, 1, 4, 262, -112, .62), card("q-ico", ico(T + "moengage.webp"), -424, 120, 80, 10, 28, -8, .84, 5, 0, 0, 0), card("q-ico", ico(T + "clevertap.webp"), 404, 270, 60, -14, -20, 8, .8, 6, 0, 0, 0), card("q-ico", ico(T + "klaviyo.webp"), -168, -318, -60, 18, 14, 10, .7, 7, 0, 0, 0)] },
    { g: "#BFF0E0", o: [
      card("q-pk", pk, 0, -92, 0, 0, 0, 0, 1, 0, 0, -84, .72),
      ...(() => { let x = -388; return SPLIT.map(([t, v, c], i) => { const w = 92 + v * 5.1 * .62, X = x + w / 2; x += w + 10; return card("q-sl" + (i === 4 ? " hot" : ""), `<div style="width:${w.toFixed(0)}px;--c:${c}"><b>₹${v}</b><span>${t}</span></div>`, X, 226, 60, 14, -8, 0, 1, 2 + i, X * .64, 236, .64, t => i === 4 ? [10, -t * 60, t * 120, 0, -t * 10, 0] : [0, 0, 0, 0, 0, 0]); }); })(),
      card("q-chip", `<b>Where ₹100 of an order goes</b><span>Quick commerce, one order</span>`, -262, 128, 90, 8, 10, -1, .94, 6, 0, 148, .84), card("q-ico", ico(T + "blinkit.webp"), -414, -276, 40, 14, 26, -9, 1, 5, -266, -270, .68), card("q-ico", ico(T + "excel.svg"), 60, -306, 10, 12, -14, 7, .86, 6, 40, -290, .62), card("q-ico", ico(T + "looker.svg"), 424, 92, 120, -8, -26, 9, .74, 7, 0, 0, 0)] },
    { g: "#FFD2B0", o: [
      card("q-soc", soc, 60, 30, 0, 0, 0, 0, 1, 0, 0, 40, .78),
      card("q-chat", `<b>Tower C parents</b><p>Anyone found a nanny you trust?</p><p class="me">Snuglet sent one last night. We finally went for dinner.</p><p>Send me the link?</p>`, -276, -160, 120, 5, 20, -3, 1, 2, -140, -190, .74, t => [0, 0, t * 20, 0, -t * 6, 0]),
      card("q-pic wide", `<img src="site/img/ask-care.webp" alt="" loading="lazy" decoding="async">`, 316, -236, 30, 6, -22, 6, 1, 3, 190, -240, .7), card("q-bk", `<b>New booking</b><p>Came from a neighbour</p><div><span>Spent on ads</span><i>₹0</i></div>`, 268, 236, 130, -4, -18, 2, 1, 5, 140, 236, .8, t => [0, 0, t * 40, 0, t * 6, 0]),
      card("q-ico", ico(T + "whatsapp.svg"), -414, 176, 90, -12, 26, -8, .92, 4, -250, 220, .6)] }];
  const FOLK = `<svg viewBox="0 0 48 48"><circle cx="24" cy="17" r="8"/><path d="M8 42c1-10 8-14 16-14s15 4 16 14z"/></svg>`;
  box.innerHTML = SC.map((s, i) => `<div class="sc" data-i="${i}">${s.o.map(o => `<div class="q ${o[0]}">${o[1]}</div>`).join("")}</div>`).join("") + [0, 1, 2].map(k => `<div class="q tok t${k}"><i></i><i></i><i></i><b>${FOLK}</b></div>`).join("");
  txt.innerHTML = FUNNEL.map(f => `<article><h3>${esc(f.q)}</h3><ul>${f.lv.map(l => `<li>${esc(l)}</li>`).join("")}</ul><p>${f.ev}</p></article>`).join(""); nav.innerHTML = FUNNEL.map(f => `<button type="button">${esc(f.t)}</button>`).join("");
  const scs = $$(".sc", box).map((e, i) => ({ e, o: $$(".q", e).map((q, k) => ({ q, d: SC[i].o[k], k: i * 3.1 + k * 1.7 })) })), tok = $$(".tok", box), arts = $$("article", txt), bs = $$("button", nav);

  /* ---------- the run: a title, then five equal stretches ---------- */
  const A = .085, LEN = (1 - A) / n, at = i => A + LEN * (i + .5);
  bs.forEach((b, i) => b.addEventListener("click", () => { const r = sec.getBoundingClientRect(), y = scrollY + r.top + (r.height - innerHeight * (1 + PAGE.tail)) * at(i); if (lenis) lenis.scrollTo(y, { duration: 1.4 }); else scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" }); }));
  let W = 1, H = 1, u = 1, cx = 0, cy = 0, mob = false; const size = () => { W = pin.clientWidth; H = pin.clientHeight; mob = W < 821; u = mob ? Math.min(W / 710, H * .5 / 750) : Math.min(W * .58 / 1060, (H - 150) / 820); cx = mob ? W / 2 : W * .692; cy = mob ? 74 + H * .245 : H * .5 + 4; box.style.perspective = Math.round((mob ? 1500 : 1700) * Math.max(.5, u)) + "px"; box.style.perspectiveOrigin = `${cx.toFixed(0)}px ${cy.toFixed(0)}px`; dirty = true; };
  let dirty = true, on = false, target = 0, p = 0, cur = -2; const m = { x: 0, y: 0, u: 0, v: 0 }; size(); addEventListener("resize", size);
  addEventListener("pointermove", e => { if (e.pointerType !== "touch") { m.x = e.clientX / innerWidth - .5; m.y = e.clientY / innerHeight - .5; } }, { passive: true });
  const set = i => { if (i === cur) return; cur = i; arts.forEach((a, k) => { a.classList.toggle("on", k === i); a.classList.toggle("past", k < i); }); bs.forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-current", k === i); }); glow.style.setProperty("--g", SC[Math.max(0, i)].g); nav.classList.toggle("on", i >= 0); };
  /* where the customer stands in each scene, in stage units */
  const PATH = [[0, 196, 40, 1.5], [6, 262, 190, 1], [330, 206, 190, 1], [-116, -126, 150, .9], [352, 96, 220, .95], [70, -196, 60, .9]], PM = [[0, 330, 40, 1.3], [0, 224, 120, .9], [236, 188, 120, .85], [-96, -128, 120, .8], [256, 118, 140, .8], [6, -170, 60, .8]];
  const show = (e, v) => { if (e._v !== v) { e._v = v; e.style.visibility = v ? "visible" : "hidden"; } return v; };
  function draw(t) {
    const w = reduce ? 0 : 1, hd = 1 - span(p, .05, .088); head.style.opacity = hd.toFixed(3); head.style.transform = `translate3d(0,${((1 - hd) * -70).toFixed(1)}px,0) scale(${(1 + (1 - hd) * .12).toFixed(3)})`; show(head, hd > .01);
    scs.forEach((s, i) => { const l = (p - A) / LEN - i; const live = l > -.3 && (l < 1.16 || i === n - 1); if (!live) { if (s.e._v !== false) { s.e._v = false; s.e.style.visibility = "hidden"; s.e.classList.remove("in"); s.o.forEach(o => show(o.q, false)); } return; } show(s.e, true); const last = i === n - 1; s.e.classList.toggle("in", l > .3);
      s.o.forEach(o => { const d = o.d, ms = d[12]; if (mob && !ms) { show(o.q, false); return; }
        const a = clamp((l + .26 - d[9] * .022) / .3), z = last ? 0 : clamp((l - .84 - (8 - d[9]) * .008) / .2), op = clamp(a * 2.6) * (1 - S(clamp(z * 1.25))); if (!show(o.q, op > .01)) return;
        const e = a <= 0 ? 0 : back(a), f = z * z, act = d[13] ? d[13](S(clamp((l - .34) / .34))) : null, X = mob ? d[10] : d[2], Y = mob ? d[11] : d[3], fl = w * (d[0].startsWith("q-ico") ? 1 : .5), dep = 1 + d[4] / 260;
        let x = X * mix(.45, 1, e) + Math.sin(t * .55 + o.k) * 7 * fl - m.u * 30 * dep, y = Y * mix(.45, 1, e) + (1 - e) * 150 + Math.cos(t * .7 + o.k) * 9 * fl - m.v * 22 * dep, zz = d[4] + (e - 1) * 900 + f * 620, rx = d[5] + (1 - e) * 40 - m.v * 9, ry = d[6] + (1 - e) * -50 + m.u * 12 + Math.sin(t * .4 + o.k) * 3 * fl, rz = d[7] + (1 - e) * 14, q = op;
        x += X * f * .9; y += Y * f * .7 - f * 60; if (act) { x += act[0]; y += act[1]; zz += act[2]; rx += act[3]; ry += act[4]; rz += act[5]; if (act[6] !== undefined) q *= act[6]; }
        const k = u * d[8] * (mob ? ms / d[8] : 1); o.q.style.opacity = q.toFixed(3); o.q.style.transform = `translate3d(${(cx + x * u).toFixed(1)}px,${(cy + y * u).toFixed(1)}px,${(zz * u).toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${k.toFixed(4)})`; }); });
    /* the customer */
    { const l = clamp((p - A) / LEN + .5, 0, n - .5 + .49), i = Math.min(n - 1, Math.floor(l)), f = S(clamp((l - i - .32) / .5)), Q = mob ? PM : PATH, a = Q[i], b = Q[Math.min(n, i + 1)], arc = Math.sin(Math.PI * f), split = span((p - A) / LEN, n - .72, n - .3);
      tok.forEach((e, k) => { if (!show(e, (k === 0 || split > .02))) return; const sx = k ? [0, -196, 214][k] * split * (mob ? .8 : 1) : 0, sy = k ? [0, 40, 66][k] * split - Math.sin(Math.PI * split) * 90 : 0, x = mix(a[0], b[0], f) + sx, y = mix(a[1], b[1], f) - arc * 150 + sy + Math.sin(t * 1.1 + k) * 5 * w, z = mix(a[2], b[2], f) + arc * 160, hx = i === 0 && !mob ? mix(W / 2, cx, f) : cx; e.style.opacity = (k ? split : 1).toFixed(3);
        e.style.transform = `translate3d(${(hx + x * u - m.u * 24).toFixed(1)}px,${(cy + y * u - m.v * 18).toFixed(1)}px,${(z * u).toFixed(1)}px) rotateX(${(-8 - m.v * 14).toFixed(1)}deg) rotateY(${(w * Math.sin(t * .9 + k) * 22 + f * 360).toFixed(1)}deg) scale(${(u * mix(a[3], b[3], f)).toFixed(3)})`; }); }
  }
  /* the last stretch: the words and objects go first, then the daylight turns to dusk, and dusk clears to the night map */
  const front = [box, txt, nav, $(".ask-n", sec), glow], dusk = $("#askDusk"); let out = 0; const leave = k => { if (k === out) return; out = k; const a = 1 - span(k, 0, .38), b = 1 - span(k, .46, .98); dusk.style.opacity = span(k, .1, .56).toFixed(3); front.forEach(e => { e.style.opacity = k ? (e === glow ? a * .95 : a).toFixed(3) : ""; }); box.style.transform = k ? `scale(${(1 + .1 * (1 - a)).toFixed(4)})` : ""; pin.style.opacity = k ? b.toFixed(3) : ""; pin.style.visibility = b < .004 ? "hidden" : ""; pin.inert = k > .4; };
  hooks.push((y, vh) => { const r = PAGE.box(sec); if (r.top > vh || r.bottom < 0) return; const tail = PAGE.tail * vh; target = tail ? clamp(-r.top / Math.max(1, r.height - vh - tail)) : prog(sec); if (tail) leave(clamp(1 - (r.bottom - vh) / tail)); const l = (target - A) / LEN; set(l < -.1 ? -1 : clamp(Math.floor(l + .08), 0, n - 1)); bs.forEach((b, k) => b.style.setProperty("--f", clamp(l - k).toFixed(3))); if (reduce) { p = target; draw(0); } });
  new IntersectionObserver(e => { on = e[e.length - 1].isIntersecting; sec.classList.toggle("near", on); }, { rootMargin: "60px" }).observe(sec);
  let skip = 0; gsap.ticker.add((t, dms) => { if (!on || reduce || PAGE.held || out > .97) return; if (TI.i === 0 && (skip ^= 1) && Math.abs(target - p) < .0005) return; const dt = Math.min(.05, dms / 1000); p += (target - p) * Math.min(1, dt * 9); if (Math.abs(target - p) > .25) p = target; m.u += (m.x - m.u) * dt * 3; m.v += (m.y - m.v) * dt * 3; draw(t); });
  set(-1); draw(0); PAGE.redraw();
})();
