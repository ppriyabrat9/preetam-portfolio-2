/* =========================================================
   Where I studied: one flight over a real map of India.
   Every layer of the map was rendered once, ahead of time, from
   satellite, terrain and city-light data. Here they are ordinary
   pictures laid on one tilted sheet, so the graphics chip only has
   to move them. No WebGL, so it runs in every browser.
   ========================================================= */
(function () {
  "use strict";
  const { $, $$, clamp, span, prog, lenis, reduce } = PAGE, TI = window.TIER || { sfx: "", i: 2, on: [] }, sec = $("#education"); if (!sec) return;
  if (reduce) { sec.classList.add("flat"); $$("[data-at]", sec).forEach(i => { i.src = `site/jr/at-${i.dataset.at}-s.webp`; }); return; }
  const pin = $("#jrPin"), map = $("#jrMap"), sky = $("#jrSky"), cards = $$("#jrCards article"), open = $("#jrOpen"), leg = $("#jrLeg"), nav = $("#jrNav"), end = $("#jrEnd"), tagBox = $("#jrTags"), svg = $("#jrWay"), jet = $("#jrJet"), mob = () => innerWidth < 821;

  /* where things are, on a map 100 units wide (one unit is about 44 km) */
  const P = { home: [-4, 1.6], mhow: [-18.303, 1.9], aic: [-17.989, 1.326], mit: [-20.76, 26.506], hive: [-14.981, -14.749] };
  /* the layers: name, centre, width, and the widths of view they fade in and out at */
  const L = [["india", 0, 0, 100, 0, 0, 9], ["indore-m", -18.2, 1.6, 25, 46, 24, 2.6], ["manipal-m", -20.76, 26.5, 25, 46, 24, 2.6], ["gurugram-m", -14.98, -14.75, 25, 46, 24, 2.6], ["indore-r", -17.857, 1.786, 7.143, 12, 5.5, 0], ["manipal-r", -20.536, 26.786, 7.143, 12, 5.5, 0], ["gurugram-r", -15.179, -15.179, 7.143, 12, 5.5, 0]];
  /* p, over, width of view, turn, tilt, how far to climb on the way here */
  const KEY = [[0, "home", 76, 0, 28, 0], [.06, "home", 71, 1, 32, 0], [.215, "mhow", 1.15, -14, 47, 0], [.325, "mhow", 1.05, -9, 47, 0], [.375, "aic", 1.05, 9, 46, .35], [.47, "aic", 1, 13, 46, 0], [.605, "mit", 1.15, 20, 47, 3.62], [.735, "mit", 1.05, 24, 47, 0], [.855, "hive", 1.05, -16, 47, 3.9], [.945, "hive", 1, -12, 47, 0], [1, "home", 77, 0, 27, 0]];
  const HOLD = [[.155, .335], [.352, .478], [.556, .745], [.808, .955]], MID = [.265, .42, .67, .9], AT = ["mhow", "aic", "mit", "hive"];
  const LEG = [["aic", "mit", .475, .597, .1], ["mit", "hive", .742, .846, -.19]];

  /* ---------- pictures ---------- */
  map.innerHTML = L.map(l => `<img alt="" draggable="false" data-src="site/jr/${l[0]}${TI.sfx}.webp">`).join(""); const im = $$("img", map), CL = TI.i ? [[34, 1, .1], [13, -1, -.16], [4.6, 1, .06]] : [[13, 1, 0]];
  const cl = CL.map(c => { const e = document.createElement("img"); e.alt = ""; e.className = "jr-cl"; e.dataset.src = "site/jr/cloud.webp"; map.appendChild(e); return { e, s: c[0], f: c[1], x: c[2] }; });
  const get = e => { if (!e.dataset.src) return Promise.resolve(); e.src = e.dataset.src; delete e.dataset.src; return e.decode ? e.decode().catch(() => {}) : Promise.resolve(); };
  $$("[data-at]", sec).forEach(i => { i.dataset.src = `site/jr/at-${i.dataset.at}${innerWidth < 821 ? "-p" : TI.sfx}.webp`; });
  let booted = false; const boot = async () => { if (booted) return; booted = true; await get(im[0]); pin.classList.add("live"); last = -1; for (const e of [im[1], im[4], $("#ed-school img"), ...cl.map(c => c.e), $("#ed-aic img"), im[2], im[5], $("#ed-manipal img"), im[3], im[6], $("#ed-hive img")]) { await get(e); last = -1; } };
  new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); boot(); } }, { rootMargin: "160% 0px" }).observe(sec);

  /* ---------- words ---------- */
  const TG = [["Mhow", P.mhow, .16], ["Indore", P.aic, .34], ["Manipal", P.mit, .585], ["Gurugram", P.hive, .83]].map(([n, p, on], i) => { const e = document.createElement("span"); e.innerHTML = `<i></i><b>${n}</b>`; tagBox.appendChild(e); return { e, p, on, i }; });
  const jumpTo = p => { const r = sec.getBoundingClientRect(), T = PAGE.tail * innerHeight, y = scrollY + r.top + T + (r.height - innerHeight - T) * p; if (lenis) lenis.scrollTo(y, { duration: 2.4 }); else scrollTo({ top: y, behavior: "smooth" }); };
  nav.innerHTML = ["Mhow", "Indore", "Manipal", "Gurugram"].map(n => `<button type="button"><span>${n}</span></button>`).join(""); const nb = $$("button", nav); nb.forEach((b, i) => b.addEventListener("click", () => jumpTo(MID[i])));
  const LG = [[.505, .578, "Indore to Manipal", "About 1,050 km south, to the coast at Udupi"], [.77, .828, "Manipal to Gurugram", "About 1,700 km north"]]; let lg = -1, cur = -2;
  const ui = p => { const i = HOLD.findIndex(h => p >= h[0] + .026 && p <= h[1] - .012); if (i !== cur) { cur = i; cards.forEach((c, k) => { c.classList.toggle("on", k === i); c.inert = k !== i; }); }
    nb.forEach((b, k) => { b.classList.toggle("on", k === i); const a = k ? HOLD[k - 1][1] : .07; b.style.setProperty("--f", clamp((p - a) / (HOLD[k][0] + .02 - a)).toFixed(3)); }); nav.classList.toggle("on", p > .06 && p < .99);
    const o = 1 - span(p, .045, .095); open.style.opacity = o.toFixed(3); open.style.transform = `translateY(${((1 - o) * -40).toFixed(1)}px)`; open.style.visibility = o < .01 ? "hidden" : "visible"; const e = span(p, .97, .995); end.style.opacity = e.toFixed(3); end.style.transform = `translateY(${((1 - e) * 26).toFixed(1)}px)`;
    const l = LG.findIndex(q => p > q[0] && p < q[1]); if (l !== lg) { lg = l; leg.classList.toggle("on", l >= 0); if (l >= 0) leg.innerHTML = `<b>${LG[l][2]}</b><span>${LG[l][3]}</span>`; } };

  /* ---------- the camera ---------- */
  const S5 = t => t * t * t * (t * (t * 6 - 15) + 10), mix = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, RAD = Math.PI / 180, op = (e, o) => { if (o < .004) { if (e._v !== 0) { e._v = 0; e.style.visibility = "hidden"; } return false; } if (e._v !== 1) { e._v = 1; e.style.visibility = "visible"; } const q = o.toFixed(3); if (e._o !== q) { e._o = q; e.style.opacity = q; } return true; };
  /* the two routes, raised off the map in the middle */
  const way = LEG.map(([a, b, p0, p1, side]) => { const A = P[a], B = P[b], N = 44, pt = [], d = Math.hypot(B[0] - A[0], B[1] - A[1]); for (let i = 0; i <= N; i++) { const t = i / N, s = Math.sin(Math.PI * t); pt.push([mix(A[0], B[0], t) + (B[1] - A[1]) * s * side, mix(A[1], B[1], t) - (B[0] - A[0]) * s * side, s * d * .15]); } return { pt, N, p0, p1, g: $$("path", svg)[side > 0 ? 0 : 2], l: $$("path", svg)[side > 0 ? 1 : 3] }; });
  const ph = cards.map(c => $("img", c)), OUT = Math.log(30), IN = Math.log(2.4);
  let W = 1, H = 1, cx = 0, cy = 0, B = 1, D = 1, last = -1, pp = -1;
  const V = { x: 0, z: 0, k: 1, ca: 1, sa: 0, cb: 1, sb: 0 }, pt = (x, z, h) => { const a = (x - V.x) * V.k, b = (z - V.z) * V.k, X = a * V.ca - b * V.sa, Y = a * V.sa + b * V.ca, c = (h || 0) * V.k, y = Y * V.cb - c * V.sb, q = Y * V.sb + c * V.cb, f = D / Math.max(D * .06, D - q); return [cx + X * f, cy + y * f, q < D * .94, f]; };
  const fit = () => { W = pin.clientWidth || 1; H = pin.clientHeight || 1; const m = mob(); B = m ? Math.min(W * 1.02, H * .62) : Math.min(H, W * .66); D = B * 1.5; map.style.perspective = "none"; svg.setAttribute("viewBox", `0 0 ${W} ${H}`); last = -1; }; addEventListener("resize", fit); fit();
  function frame(p) {
    let i = 0; while (i < KEY.length - 2 && p > KEY[i + 1][0]) i++; const a = KEY[i], b = KEY[i + 1], u = clamp((p - a[0]) / (b[0] - a[0])), same = a[1] === b[1], e = same ? u : S5(u), A = P[a[1]], C = P[b[1]], dive = a[2] > 20, rise = b[2] > 20 && !same;
    const s = Math.exp(mix(Math.log(a[2]), Math.log(b[2]), e) + b[5] * Math.sin(Math.PI * e)), mv = dive ? 1 - Math.pow(1 - e, 3.6) : rise ? Math.pow(e, 3.6) : b[5] > 1 ? S5(clamp((u - .12) / .76)) : e, ls = Math.log(s), w = ss(1, 3.6, ls);
    V.x = mix(A[0], C[0], mv); V.z = mix(A[1], C[1], mv); V.k = B / s; const turn = mix(a[3], b[3], e), tilt = mix(a[4], b[4], e) - (b[5] > 1 ? Math.sin(Math.PI * e) * 14 : 0), m = mob(); V.ca = Math.cos(turn * RAD); V.sa = Math.sin(turn * RAD); V.cb = Math.cos(tilt * RAD); V.sb = Math.sin(tilt * RAD);
    cx = m ? W * .5 : W * mix(.6, .66, w); cy = H * (m ? mix(.4, .36, w) : mix(.56, .5, w));
    const head = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0) perspective(${D.toFixed(0)}px) rotateX(${tilt.toFixed(3)}deg) rotateZ(${turn.toFixed(3)}deg) `;
    L.forEach((l, k) => { const n = im[k]; if (n.dataset.src) return; const far = Math.hypot(l[1] - V.x, l[2] - V.z) > l[3] * .5 + s * 2.2; let o = far ? 0 : l[4] ? 1 - ss(l[5], l[4], s) : 1; if (l[6]) o *= ss(l[6] * .7, l[6], s); if (!op(n, o)) return; n.style.transform = head + `translate3d(${((l[1] - V.x) * V.k).toFixed(1)}px,${((l[2] - V.z) * V.k).toFixed(1)}px,0) scale(${(l[3] * V.k / 1000).toFixed(5)})`; });
    /* cloud, thrown past the window as we climb and dive */
    cl.forEach(c => { if (c.e.dataset.src) return; const q = Math.log(c.s / s), o = ss(-1.1, -.1, q) * (1 - ss(.35, 1.25, q)) * .85; if (!op(c.e, o)) return; c.e.style.transform = `translate3d(${(cx + c.x * W * Math.exp(q)).toFixed(1)}px,${(cy + c.f * H * .06 * Math.exp(q)).toFixed(1)}px,0) scale(${(c.f * Math.exp(q * 1.35) * W / 640).toFixed(3)},${(Math.exp(q * 1.35) * W / 640).toFixed(3)})`; });
    sky.style.opacity = (.62 * ss(24, 52, tilt) * (1 - w * .5)).toFixed(3);
    /* the routes and the plane */
    let fly = 0; way.forEach(r => { const k = clamp((p - r.p0) / (r.p1 - r.p0)), kk = S5(clamp((k - .06) / .88)), on = kk > .002 && s > 2.2; if (!on) { if (r.on) { r.on = false; r.l.setAttribute("d", ""); r.g.setAttribute("d", ""); } return; } r.on = true; const f = kk * r.N, n = Math.floor(f); let d = "", g = ""; let q = null, q0 = null; for (let j = 0; j <= n + 1 && j <= r.N; j++) { let x = r.pt[j]; if (j > n) { const y = r.pt[n], t = f - n; if (t < .001) break; x = [mix(y[0], x[0], t), mix(y[1], x[1], t), mix(y[2], x[2], t)]; } const v = pt(x[0], x[1], x[2]), h = pt(x[0], x[1], 0); d += (j ? "L" : "M") + v[0].toFixed(1) + " " + v[1].toFixed(1); g += (j ? "L" : "M") + h[0].toFixed(1) + " " + h[1].toFixed(1); q0 = q || v; if (j <= n || f - n > .25 || !q) { q0 = q || v; } q = v; r.tip = v; r.pre = q0; } r.l.setAttribute("d", d); r.g.setAttribute("d", g); if (k > .02 && k < .985) { const x = r.pt[Math.min(r.N, n)], y = r.pt[Math.min(r.N, n + 1)], v = pt(x[0], x[1], x[2]), h = pt(y[0], y[1], y[2]); fly = 1; jet.style.transform = `translate(${r.tip[0].toFixed(1)}px,${r.tip[1].toFixed(1)}px) rotate(${(Math.atan2(h[1] - v[1], h[0] - v[0]) / RAD + 90).toFixed(1)}deg) scale(${(m ? .8 : 1.1).toFixed(2)})`; } }); op(jet, fly);
    /* on the way down the map gives way to the photograph, and both keep moving in the same direction */
    const cover = 1 - ss(IN, OUT, ls), push = clamp((OUT - ls) / OUT), now = p < .54 ? 0 : p < .79 ? 2 : 3, x = S5(clamp((p - .33) / .05));
    cards.forEach((c, k) => { const o = now ? (k === now ? cover : 0) : k === 0 ? cover * (1 - ss(0, .52, x)) : k === 1 ? cover * ss(.46, 1, x) : 0; if (!op(c, o)) return; ph[k].style.transform = `scale(${(1 + .09 * push + (now ? 0 : k ? .08 * (x - 1) * (x - 1) : .08 * x)).toFixed(4)})`; });
    const hid = cover > .9995; if (map._h !== hid) { map._h = hid; map.style.visibility = hid ? "hidden" : "visible"; map.classList.toggle("off", hid); }
    TG.forEach(o => { const q = pt(o.p[0], o.p[1]), here = Math.hypot(o.p[0] - V.x, o.p[1] - V.z) < .12, vis = clamp(1 - cover * 3) * (q[2] ? 1 : 0) * (o.i === 0 ? (s < 14 ? 1 : 0) : o.i === 1 ? (s < 1.4 && p < .3 ? 0 : 1) : 1) * (s < 2.4 ? (here ? 1 : 0) : 1); if (!op(o.e, vis)) return; o.e.style.transform = `translate3d(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px,0)`; const been = p >= o.on; if (o.b !== been) { o.b = been; o.e.classList.toggle("been", been); } });
  }
  let on = false, came = -1; new IntersectionObserver(e => { on = e[e.length - 1].isIntersecting; sec.classList.toggle("near", on); }, { rootMargin: "60px" }).observe(sec);
  cards.forEach(c => { c.inert = true; }); ui(0);
  gsap.ticker.add((t, dt) => { if (!on || PAGE.held) return; const T = PAGE.tail * innerHeight, r = PAGE.box(sec), p = clamp((-r.top - T) / Math.max(1, r.height - innerHeight - T)), inn = clamp((-r.top / T - .5) / .5); if (inn !== came) { came = inn; open.style.setProperty("--in", inn.toFixed(3)); } if (pp < 0 || Math.abs(p - pp) > .2) pp = p; else pp += (p - pp) * (1 - Math.exp(-Math.min(.05, dt / 1000) * 8)); if (Math.abs(pp - p) < .00002) pp = p; if (pp === last) return; last = pp; ui(p); frame(pp); });
  PAGE.journey = { frame(p) { pp = p; last = p; ui(p); frame(p); }, KEY };
})();
