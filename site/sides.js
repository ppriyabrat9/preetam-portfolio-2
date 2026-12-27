/* =========================================================
   Marketing, then the numbers.
   1  app icons and dashboards float out from behind the headline
   2  the same icons line up and attribution shares out the credit
   3  eight brands slide past on a diagonal
   4  the lights go down: sheets, charts and a model that recalculates
   5  both halves, side by side
   ========================================================= */
(function () {
  "use strict";
  const { $, $$, esc, clamp, span, prog, reduce, hooks, open } = PAGE, sec = $("#sides"), run = $("#sdRun"), pin = $("#sdPin");
  const mix = (a, b, t) => a + (b - a) * t, inr = v => Math.round(v).toLocaleString("en-IN"), T = "assets/tools/";
  let W = 1, H = 1, mob = false;

  /* ---------- icons: [id, image, side colour, size, x, y, rx, ry, rz, blur, mobile x, mobile y] ---------- */
  const IC = [
    ["meta", T + "meta.svg", "#C9D6EE", 132, -.345, -.225, 16, 26, -10, 0, -.33, -.31],
    ["gads", T + "google-ads.svg", "#CDD9EC", 124, .385, .10, 12, -30, 10, 0, .33, .25],
    ["youtube", T + "youtube.svg", "#E7CFCF", 104, -.435, .235, -12, 30, 8, 0, -.36, .22],
    ["whatsapp", T + "whatsapp.svg", "#C7E2CF", 112, -.15, .39, -20, 14, -8, 0, -.12, .36],
    ["amazon", T + "amazon.svg", "#E5D8C2", 96, -.13, -.385, 24, 8, 7, 0, .02, -.37],
    ["appsflyer", T + "appsflyer.webp", "#C4DDBF", 128, .20, .355, -18, -18, -9, 0, .13, .39],
    ["instagram", T + "instagram.svg", "#8E2F8C", 126, .335, -.265, 18, -24, 11, 0, .33, -.29, 1],
    ["shopify", T + "shopify.svg", "#CFE0BE", 92, .135, -.40, 26, -8, -9, 1.2, .3, -.42],
    ["moengage", T + "moengage.webp", "#B9C6E4", 84, -.475, -.05, 6, 34, 6, 3.2, -.47, -.12],
    ["clevertap", T + "clevertap.webp", "#D9C1CB", 150, .485, .385, -14, -30, 14, 7, .5, .47],
    ["klaviyo", T + "klaviyo.webp", "#C9CED8", 78, .475, -.10, 8, -34, -8, 3.6, .48, -.08],
    ["ga", T + "google-analytics.svg", "#E9D6BB", 88, .335, .345, -26, 2, 6, 1.4, .42, .07],
    ["figma", T + "figma.svg", "#D5D5E2", 76, -.035, .47, -22, 24, 14, 2.6, -.42, .44],
    ["semrush", T + "semrush.svg", "#EBCFC2", 158, -.52, -.42, 22, 30, -16, 8, -.55, -.47]
  ];
  const box = $("#sdIcons"), TI = PAGE.tier, EDGE = TI.i === 2 ? [7, 5.5, 4, 2.6, 1.3] : TI.i ? [7, 4.6, 2.2] : [6, 3];
  box.innerHTML = IC.map(([id, src, edge, s, , , , , , , , , full]) => `<div class="ico${full ? " full" : ""}" style="--s:${s}px;--e:${edge}"><div class="ico-in">${EDGE.map(k => `<i style="--k:${k}"></i>`).join("")}<b><img src="${src}" alt=""></b></div></div>`).join("") +
    `<div class="mini m-ads"><header><b>Campaigns</b><em>Last 7 days</em></header>${[["New customers", "3.1x", 1], ["Back in stock", "5.4x", 1], ["Broad test", "0.9x", 0]].map(r => `<p><i class="${r[2] ? "on" : ""}"></i><span>${r[0]}</span><b>${r[1]}</b></p>`).join("")}</div>
     <div class="mini m-cac"><header><b>Cost per customer</b></header><p class="big">₹214 <small>down 31%</small></p><svg viewBox="0 0 220 78" preserveAspectRatio="none"><path class="area" d="M0 12C24 10 34 26 56 24S92 40 112 38s34 12 54 14 34 8 54 10V78H0z"/><path class="li" d="M0 12C24 10 34 26 56 24S92 40 112 38s34 12 54 14 34 8 54 10"/></svg></div>
     <div class="mini m-adv"><header><b>Ad preview</b><em>Sponsored</em></header><img src="site/img/ask-ad2.webp" alt=""><p><span>Sweetened with jaggery</span><u>Shop now</u></p></div>`;
  const el = $$(".ico", box).map((e, i) => { const d = IC[i]; return { e, n: $(".ico-in", e), id: d[0], s: d[3], ax: d[4], ay: d[5], r: [d[6], d[7], d[8]], bl: d[9], mx: d[10], my: d[11], k: i * 1.7, cb: -1 }; });
  /* small dashboards that pop up among the icons */
  const mini = [["m-ads", -.40, -.02, 0, 22, -6, 0, 0, 0, 0], ["m-cac", .375, -.075, 4, -24, 5, 0, 0, 0, 0], ["m-adv", .035, .02, 0, 0, 0, 0, 0, 0, 1]].map(([c, x, y, rx, ry, rz], i) => ({ e: $("." + c, box), x, y, r: [rx, ry, rz], k: i * 2.3 + 1 }));
  mini[2].x = -.285; mini[2].y = .285; mini[0].x = -.385; mini[0].y = -.005;

  /* ---------- attribution ---------- */
  const CH = [["meta", "Meta", 620, 350], ["gads", "Google", 540, 310], ["whatsapp", "WhatsApp", 190, 130], ["youtube", "YouTube", 160, 60]], SUM = 1510, REAL = 1000;
  $("#sdBoard").innerHTML = `<svg class="fl"></svg>${CH.map(c => `<p class="clm" data-c="${c[0]}"><span>${c[1]} says</span><b>${c[2]}</b></p>`).join("")}
    <p class="hubn">AppsFlyer</p><div class="att"><header><b>Sales this month</b><em>Attribution</em></header><p class="att-n"><b id="attN">1,510</b><span id="attT">claimed by the channels</span></p>
    <ul>${CH.map(c => `<li data-c="${c[0]}"><span>${c[1]}</span><i><u style="--v:${c[2] / 640}"></u><s></s></i><b>${c[2]}</b></li>`).join("")}<li class="own"><span>Would have bought anyway</span><i><s></s></i><b>150</b></li></ul></div>`;
  const hubn = $(".hubn", pin), fl = $(".fl", pin), clm = $$(".clm", pin), att = $(".att", pin), attN = $("#attN"), attT = $("#attT"), rows = $$(".att li", pin).map(e => ({ s: $("s", e), b: $("b", e) }));
  fl.innerHTML = CH.map(() => `<path class="base"/><path class="run"/>`).join("") + `<path class="base"/><path class="run"/>`; const fp = $$("path", fl);

  /* ---------- eight brands ---------- */
  const BR = [["phab", "Read and tagged 210 live Meta ads"], ["goat", "Walked the store from homepage to checkout"], ["nova", "Ran the same searches on every app, in two cities"], ["barosi", "Checked eight storefronts, product by product"], ["frnd", "Planned the first call, the habit and the win-back"], ["troovy", "Sized the road from ₹6.1 Cr to ₹100 Cr"], ["zepto", "Traced where ad money leaks before an order"], ["snuglet", "Wrote the positioning, the voice and three campaigns"]].map(([id, t]) => ({ i: WORK.findIndex(w => w.id === id), id, t }));
  $("#sdSlide").innerHTML = `<h3>What that looks like for eight different brands.</h3><div class="ss">${BR.map((b, k) => `<button type="button" data-k="${k}" aria-label="Open the ${esc(WORK[b.i].brand)} project"><img src="site/img/t/${b.id}.webp" alt="" loading="lazy" decoding="async" draggable="false"><span><b>${esc(WORK[b.i].brand)}</b>${esc(b.t)}</span></button>`).join("")}</div>`;
  const slide = $("#sdSlide"), sc = $$(".ss button", slide); slide.addEventListener("click", e => { const b = e.target.closest("button"); if (b) open(BR[+b.dataset.k].i); });

  /* ---------- the numbers ---------- */
  const COL = ["Today", "Month 3", "Month 6", "Month 9", "Month 12"], VIS = [40000, 46000, 54000, 63000, 74000];
  const model = q => VIS.map((v, i) => { const t = i / 4, cr = mix(2.0, mix(2.1, 3.2, q), t) / 100, aov = mix(620, mix(630, 780, q), t), o = v * cr, rev = o * aov, cogs = rev * .44, del = o * 68, ads = o * mix(230, mix(225, 165, q), t); return { v, cr, o, aov, rev, cogs, del, ads, left: rev - cogs - del - ads }; });
  const RW = [["Store visits", r => inr(r.v)], ["Visitors who buy", r => (r.cr * 100).toFixed(1) + "%", 1], ["Orders", r => inr(r.o)], ["Average order", r => "₹" + inr(r.aov), 1], ["Revenue", r => "₹" + (r.rev / 1e5).toFixed(1) + "L"], ["Product cost", r => "₹" + (r.cogs / 1e5).toFixed(1) + "L"], ["Delivery", r => "₹" + (r.del / 1e5).toFixed(1) + "L"], ["Ads", r => "₹" + (r.ads / 1e5).toFixed(1) + "L", 1], ["Left over", r => "₹" + (r.left / 1e5).toFixed(1) + "L", 2]];
  const bars = [[34, 22, 14, 8], [37, 24, 19, 9], [39, 27, 26, 10], [42, 28, 34, 12], [45, 31, 43, 13], [49, 33, 55, 15]], cohort = [[38, 29, 24, 21, 19], [41, 32, 27, 24], [45, 36, 31], [48, 40], [52]];
  const wf = [["Order", 100, 0, 1], ["Product", 44, 56], ["Delivery", 11, 45], ["Ads", 21, 24], ["Left", 24, 0, 1]];
  const P = (c, icon, name, body) => `<section class="pn ${c}"><header><img src="${T + icon}" alt=""><b>${name}</b></header>${body}</section>`;
  $("#sdWall").innerHTML = `<div class="plane">
    ${P("p-bi", "tableau.svg", "Revenue by channel", `<svg viewBox="0 0 400 210">${[0, 1, 2, 3].map(k => `<path class="gl" d="M0 ${30 + k * 50}H400"/>`).join("")}${bars.map((b, i) => { let y = 180; return b.map((v, k) => { const h = v * 1.02, r = `<rect class="b${k}" x="${14 + i * 65}" y="${(y - h).toFixed(1)}" width="42" height="${(h - 2).toFixed(1)}" rx="2" style="--i:${i}"/>`; y -= h; return r; }).join(""); }).join("")}${["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m, i) => `<text x="${35 + i * 65}" y="202">${m}</text>`).join("")}</svg><p class="lg"><i class="b0"></i>Own store<i class="b1"></i>Amazon<i class="b2"></i>Quick commerce<i class="b3"></i>Shops</p>`)}
    ${P("p-co", "powerbi.svg", "Who comes back", `<table>${cohort.map((r, y) => `<tr><th>${["Jan", "Feb", "Mar", "Apr", "May"][y]}</th>${[0, 1, 2, 3, 4].map(k => r[k] === undefined ? "<td></td>" : `<td style="--v:${((r[k] - 12) / 42).toFixed(2)}">${r[k]}%</td>`).join("")}</tr>`).join("")}</table>`)}
    ${P("p-xl", "excel.svg", "growth-model.xlsx", `<p class="fx"><em>F10</em><span>=F6-F7-F8-F9</span></p><table><thead><tr><th></th>${["A", "B", "C", "D", "E", "F"].map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody><tr class="hd"><th>1</th><td></td>${COL.map(c => `<td>${c}</td>`).join("")}</tr>${RW.map((r, i) => `<tr class="${r[2] === 2 ? "tot" : r[2] ? "inp" : ""}"><th>${i + 2}</th><td>${r[0]}</td>${COL.map(() => "<td></td>").join("")}</tr>`).join("")}</tbody></table><footer><span>Plan</span><i id="xlS"><u></u></i><span id="xlT">Do nothing</span></footer>`)}
    ${P("p-sq", "sql.svg", "Second orders", `<pre><b>select</b> channel,
  <b>count</b>(<b>distinct</b> customer_id) <b>as</b> buyers,
  <b>avg</b>(days_to_second_order) <b>as</b> days
<b>from</b> orders
<b>where</b> order_rank = 2
<b>group by</b> channel
<b>order by</b> buyers <b>desc</b>;</pre>`)}
    ${P("p-wf", "looker.svg", "Where ₹100 of an order goes", `<svg viewBox="0 0 400 200">${wf.map(([t, v, b, h], i) => `<rect class="${h ? "b0" : "b1"}" x="${8 + i * 79}" y="${(164 - (b + v) * 1.44).toFixed(1)}" width="62" height="${(v * 1.44).toFixed(1)}" rx="3"/><text class="n" x="${39 + i * 79}" y="${(156 - (b + v) * 1.44).toFixed(1)}">₹${v}</text><text x="${39 + i * 79}" y="190">${t}</text>`).join("")}</svg>`)}
    ${P("p-fc", "python.svg", "Forecast, 12 months", `<svg viewBox="0 0 400 200"><path class="gl" d="M0 50H400M0 100H400M0 150H400"/><path class="fan" d="M150 122C230 112 300 70 392 18V136C300 132 230 128 150 122z"/><path class="fan f2" d="M150 122C230 114 300 88 392 52V108C300 116 230 122 150 122z"/><path class="ln" d="M6 160C40 156 56 146 84 146S124 128 150 122"/><path class="ln d" d="M150 122C230 114 300 100 392 80"/><circle cx="150" cy="122" r="5"/><text x="352" y="14">Best</text><text x="352" y="72">Base</text><text x="350" y="156">Worst</text></svg>`)}
  </div>`;
  const plane = $(".plane", pin), pn = $$(".pn", plane), cells = $$(".p-xl tbody tr:not(.hd)", pin).map(r => $$("td", r).slice(1)), xlU = $("#xlS u"), xlT = $("#xlT"); let lq = -1;
  const sheet = q => { if (Math.abs(q - lq) < .004) return; lq = q; const m = model(q); RW.forEach((r, i) => m.forEach((c, k) => { cells[i][k].textContent = r[1](c); })); xlU.style.transform = `scaleX(${q.toFixed(3)})`; xlT.textContent = q > .6 ? "Fix the store, then spend" : "Do nothing"; }; sheet(0);
  const ORD = [2, 0, 1, 4, 3, 5].map(i => pn[i]);

  /* ---------- layout ---------- */
  const note = $("#sdNote"), A = $("#sdA"), B = $("#sdB"), C = $("#sdC"), L = $("#sdLine"), show = (e, o, y) => { e.style.opacity = o.toFixed(3); e.style.transform = `translateY(${y.toFixed(1)}px)`; e.style.visibility = o < .01 ? "hidden" : "visible"; };
  let G = null; const size = () => { W = pin.clientWidth; H = pin.clientHeight; mob = W < 821; const k = mob ? .56 : clamp(Math.min(W / 1440, H / 860), .62, 1.25); el.forEach(o => { o.e.style.setProperty("--s", (o.s * k).toFixed(1) + "px"); o.z = o.s * k; });
    const c = {}; if (mob) { CH.forEach((r, i) => { c[r[0]] = [(-.36 + i * .24) * W, -.2 * H]; }); c.hub = [0, .015 * H]; } else { CH.forEach((r, i) => { c[r[0]] = [-.385 * W, (-.175 + i * .165) * H]; }); c.hub = [-.055 * W, .072 * H]; }
    G = c; clm.forEach((e, i) => { const p = c[CH[i][0]]; e.style.transform = mob ? `translate(calc(${(W / 2 + p[0]).toFixed(0)}px - 50%),${(H / 2 + p[1] + 36).toFixed(0)}px)` : `translate(${(W / 2 + p[0] + 58 * k).toFixed(0)}px,calc(${(H / 2 + p[1]).toFixed(0)}px - 50%))`; });
    const hx = W / 2 + c.hub[0], hy = H / 2 + c.hub[1], hr = (mob ? 34 : 66) * k * (mob ? 1.7 : 1); CH.forEach((r, i) => { const p = c[r[0]], w = clm[i].offsetWidth, d = mob ? `M${W / 2 + p[0]} ${H / 2 + p[1] + 86}C${W / 2 + p[0]} ${hy - 30} ${hx} ${hy - 90} ${hx} ${hy - 30}` : `M${W / 2 + p[0] + 58 * k + w + 12} ${H / 2 + p[1]}C${hx - hr - 60} ${H / 2 + p[1]} ${hx - hr - 90} ${hy + (i - 1.5) * 10} ${hx - hr + 4} ${hy + (i - 1.5) * 10}`; fp[i * 2].setAttribute("d", d); fp[i * 2 + 1].setAttribute("d", d); fp[i * 2 + 1].style.strokeWidth = (2.5 + r[2] / 130).toFixed(1); });
    hubn.style.transform = `translate(calc(${hx.toFixed(0)}px - 50%),${(hy + hr + 14).toFixed(0)}px)`; const o = mob ? `M${hx} ${hy + 34}V${H * .595}` : `M${hx + hr} ${hy}H${att.offsetLeft - 4}`; fp[8].setAttribute("d", o); fp[9].setAttribute("d", o); fp[9].style.strokeWidth = 7; const pw = mob ? Math.min(1, W / 560) : clamp(Math.min(W * .6 / 1070, (H - 110) / 830), .5, 1.25); pin.style.setProperty("--pk", pw.toFixed(3)); };
  size(); addEventListener("resize", size); document.fonts.ready.then(size);

  /* ---------- the timeline ---------- */
  const S = { p: 0, inn: 0, on: false }; const mouse = { x: 0, y: 0, u: 0, v: 0 }; addEventListener("pointermove", e => { if (e.pointerType !== "touch") { mouse.x = e.clientX / innerWidth - .5; mouse.y = e.clientY / innerHeight - .5; } }, { passive: true });
  hooks.push((y, vh) => { const r = PAGE.box(run); S.on = r.top < vh && r.bottom > 0; if (!S.on) return; S.p = prog(run); S.inn = clamp((vh - r.top) / vh); { const m = S.p > .665 && S.p < .925 ? "dark" : "light"; if (sec.dataset.nav !== m) sec.dataset.nav = m; } if (reduce) draw(0); });
  let cu = 0, lc = ""; const darks = $$(".sd-dark,.sd-wall", pin);
  /* write only what changed: an unchanged number or colour costs nothing */
  const txt = (e, v) => { if (e._t !== v) { e._t = v; e.textContent = v; } }, va = (e, k, v) => { const c = e._p || (e._p = {}); if (c[k] !== v) { c[k] = v; e.style.setProperty(k, v); } };
  function draw(t, dt) {
    const p = cu, back = t => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2, oa = 1 - span(p, .115, .165);
    show(A, oa, (1 - oa) * -60);
    const ln = span(p, .19, .235) * (1 - span(p, .405, .44)); show(L, ln, p < .3 ? (1 - ln) * 40 : (1 - ln) * -40);
    const go = span(p, .13, .215), leave = span(p, .40, .455), again = span(p, .925, .985);
    /* icons */
    el.forEach((o, i) => {
      const pop = clamp((S.inn * 1.0 + p * 6 - .62 - i * .028) / .34), s0 = pop <= 0 ? 0 : back(pop), w = reduce ? 0 : 1, x0 = (mob ? o.mx : o.ax) * W, y0 = (mob ? o.my : o.ay) * H, fx = Math.sin(t * .55 + o.k) * 9 * w, fy = Math.cos(t * .7 + o.k * 1.3) * 12 * w, dep = 1 + o.bl * .12;
      let x = x0 * mix(.35, 1, clamp(s0)) + fx - mouse.u * 46 * dep, y = y0 * mix(.35, 1, clamp(s0)) + fy - mouse.v * 34 * dep - p * H * .5 * (o.bl > 3 ? .8 : .22) * (1 - go), sc = s0, rx = o.r[0] + Math.sin(t * .8 + o.k) * 7 * w - mouse.v * 16, ry = o.r[1] + Math.cos(t * .6 + o.k) * 9 * w + mouse.u * 22, rz = o.r[2] + Math.sin(t * .45 + o.k) * 3 * w, bl = o.bl, op = 1;
      const g = o.id === "appsflyer" ? G.hub : G[o.id];
      if (g) { const k = clamp(go * 1.25 - i * .03), e = k * k * (3 - 2 * k), base = o.id === "appsflyer" ? (mob ? 1.05 : 1.15) : (mob ? .84 : 70 / 112 * 112 / o.s); x = mix(x, g[0], e); y = mix(y, g[1], e) - Math.sin(e * Math.PI) * 60 * (i % 2 ? 1 : -1); sc = mix(sc, base, e); rx = mix(rx, 0, e); ry = mix(ry, o.id === "appsflyer" ? Math.sin(t * .8) * 14 : 0, e) + (1 - Math.abs(2 * e - 1)) * 40; rz = mix(rz, 0, e); if (leave > 0) { sc *= 1 - leave * .9; op = 1 - leave; y -= leave * H * .25; } }
      else { const d = Math.hypot(x0, y0) || 1; x += x0 / d * go * W * .75; y += y0 / d * go * H * .75; op = 1 - span(go, .55, 1); }
      if (again > 0) { /* the icons come home to the left half */ const n = [0, 1, 2, 3, 5, 6, 4, 7].indexOf(i); if (n >= 0) { const q = clamp(again * 1.5 - n * .06), hx = mob ? [-.36, -.13, -.38, -.14, -.36, -.12, -.36, -.13][n] : [-.38, -.13, -.44, -.20, -.40, -.09, -.27, -.27][n], hy = mob ? [-.36, -.28, -.2, .22, .32, .38, .18, -.4][n] : [-.30, -.33, -.02, .24, .33, .36, -.24, .40][n]; x = hx * W + fx - mouse.u * 30; y = hy * H + fy + (1 - q) * 90; sc = q > 0 ? back(q) * .8 : 0; op = q > 0 ? 1 : 0; rx = o.r[0] + Math.sin(t * .8 + o.k) * 7 * w; ry = o.r[1] + Math.cos(t * .6 + o.k) * 9 * w; rz = o.r[2]; bl = 0; } else op = 0; }
      const vis = op > .01 && sc > .01; o.e.style.visibility = vis ? "visible" : "hidden"; if (!vis) return;
      o.e.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${Math.max(.01, sc).toFixed(3)})`; o.e.style.opacity = op.toFixed(3); o.n.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`; const b = TI.i === 2 ? Math.round(bl * 5) / 5 : 0; if (b !== o.cb) { o.cb = b; o.e.style.filter = b ? `blur(${b}px)` : "none"; }
    });
    mini.forEach((m, i) => { const pop = clamp((S.inn + p * 6 - .98 - i * .1) / .3), s = pop <= 0 ? 0 : back(pop), o = 1 - span(p, .125 + i * .01, .17 + i * .01), v = o > .01 && s > .01 && !mob; m.e.style.visibility = v ? "visible" : "hidden"; if (!v) return; m.e.style.opacity = (o * clamp(pop * 2)).toFixed(3); m.e.style.transform = `translate(-50%,-50%) translate3d(${(m.x * W + Math.sin(t * .5 + m.k) * 6 - mouse.u * 30).toFixed(1)}px,${(m.y * H + Math.cos(t * .6 + m.k) * 8 - mouse.v * 22 - (1 - o) * 80).toFixed(1)}px,0) perspective(900px) rotateX(${(m.r[0] - mouse.v * 10).toFixed(2)}deg) rotateY(${(m.r[1] + mouse.u * 16 + Math.sin(t * .4 + m.k) * 3).toFixed(2)}deg) rotateZ(${m.r[2]}deg) scale(${clamp(W / 1440, .74, 1.1).toFixed(3)}) scale(${(.6 + s * .4).toFixed(3)})`; });
    /* attribution */
    { const o = span(p, .205, .25) * (1 - leave), q = span(p, .285, .36); pin.classList.toggle("flow", o > .5); fl.style.opacity = o.toFixed(3); hubn.style.opacity = mob ? 0 : (o * go).toFixed(3); fp.forEach((f, i) => { if (i % 2 === 0) f.style.strokeDashoffset = 0; });
      clm.forEach((e, i) => { const k = span(p, .2 + i * .008, .235 + i * .008) * (1 - leave); e.style.opacity = k.toFixed(3); });
      const a = span(p, .225, .275), d = back(clamp(a)); att.style.visibility = o > .01 ? "visible" : "hidden"; att.style.opacity = (a * (1 - leave)).toFixed(3); att.style.transform = mob ? `translateY(${((1 - a) * 80 - leave * 120).toFixed(1)}px)` : `perspective(1500px) translateY(${((1 - d) * 90 - leave * 160).toFixed(1)}px) rotateY(${(-16 + a * 8 + mouse.u * 8).toFixed(2)}deg) rotateX(${(5 - mouse.v * 6 + (1 - a) * 18).toFixed(2)}deg)`;
      txt(attN, inr(mix(SUM, REAL, q))); txt(attT, q > .5 ? "real sales, each counted once" : "claimed by the channels"); CH.forEach((c, i) => { const v = mix(c[2], c[3], q); rows[i].s.style.transform = `scaleX(${(v / 640).toFixed(4)})`; txt(rows[i].b, String(Math.round(v))); }); const ow = rows[4]; ow.s.style.transform = `scaleX(${(150 / 640 * span(q, .5, 1)).toFixed(4)})`; ow.b.style.opacity = span(q, .5, .9).toFixed(2); va(att, "--q", q.toFixed(3)); }
    /* the slider */
    { const o = span(p, .435, .475) * (p > .705 ? 0 : 1), u = clamp((p - .465) / .165) * (BR.length - 1); slide.style.visibility = o > .01 ? "visible" : "hidden"; slide.style.opacity = o.toFixed(3); slide.inert = o < .5 || p > .66; if (o > .01) { const w = sc[0].offsetWidth, s = (1 - span(p, .435, .5)) * 3;
      sc.forEach((e, i) => { const d = i - u + s, f = d < 0 ? -d : 0, vis = d > -1.3 && d < 6.5; e.style.visibility = vis ? "visible" : "hidden"; if (!vis) return; const x = d >= 0 ? d * w * (mob ? .3 : .47) : -f * w * 1.5, y = d >= 0 ? -d * w * (mob ? .2 : .115) : f * w * .32, z = d >= 0 ? -d * w * .52 : f * 180; e.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateY(${(mob ? -16 : -24).toFixed(1)}deg) rotateZ(${(d * .8).toFixed(2)}deg)`; e.style.opacity = (d >= 0 ? clamp(6 - d) : clamp(1 - f * 1.1)).toFixed(3); e.style.zIndex = 50 - Math.round(d * 4); va(e, "--d", clamp(d * .16, 0, .62).toFixed(2)); e.classList.toggle("f", Math.abs(d) < .5); }); } }
    { const n = p < .42 ? (mob ? span(p, .22, .25) : 1) * (1 - span(p, .40, .42)) : span(p, .72, .75) * (1 - span(p, .92, .94)); note.style.opacity = n.toFixed(2); note.style.color = p > .6 ? "rgba(222,232,255,.72)" : ""; note.classList.toggle("is-d", p > .6); }
    /* lights down, then half back up */
    { const dk = span(p, .645, .70), c = mix(100, 0, dk) + again * 50; const cc = c.toFixed(2) + "%"; if (cc !== lc) { lc = cc; const q = `inset(0 0 0 ${cc})`; darks.forEach(e => { e.style.clipPath = q; }); C.style.setProperty("--c", cc); }
      const on = p > .65; plane.style.visibility = on ? "visible" : "hidden"; const ob = span(p, .69, .735) * (1 - span(p, .915, .945)); show(B, ob, p < .8 ? (1 - ob) * 40 : (1 - ob) * -40); const oc = span(p, .95, .99); show(C, oc, (1 - oc) * 50);
      if (on) { const f = span(p, .70, .86), k = reduce ? 1 : f; plane.style.transform = `translate(-50%,-50%) translate(${mix(4, 0, k).toFixed(2)}%,${(mix(10, -2, k)).toFixed(2)}%) rotateX(${mix(50, 13, k).toFixed(2)}deg) rotateY(${(mix(-6, -15, k) + mouse.u * 7).toFixed(2)}deg) rotateZ(${mix(-26, 3, k).toFixed(2)}deg) scale(${mix(.86, 1, k).toFixed(3)})`;
        const aw = again * again * (3 - 2 * again); ORD.forEach((e, i) => { const q = clamp((p - .685 - i * .015) / .05), s = q <= 0 ? 0 : back(q); e.style.opacity = (clamp(q * 1.6) * (i === 4 ? 1 - aw : 1)).toFixed(3); e.style.transform = `translateY(${(aw * [290, mob ? -230 : -56, mob ? -230 : -56, -56, 0, 150][i]).toFixed(1)}px) translateZ(${(s * [92, 40, 58, 26, 70, 34][i] + (1 - s) * -240).toFixed(1)}px)`; e.classList.toggle("on", q > .5); });
        sheet(span(p, .79, .885)); } }
  }
  let was = false; gsap.ticker.add((t, dms) => { if (!S.on || reduce || PAGE.held) return; const dt = Math.min(.05, dms / 1000); cu += (S.p - cu) * Math.min(1, dt * 9); if (Math.abs(S.p - cu) > .3) cu = S.p; mouse.u += (mouse.x - mouse.u) * dt * 3; mouse.v += (mouse.y - mouse.v) * dt * 3; draw(t, dt); });
  if (reduce) { hooks.push(() => { if (S.on) { cu = S.p; draw(0, 0); } }); } draw(0, 0);
})();
