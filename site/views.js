/* =========================================================
   The projects, three ways: a carousel, a grid,
   and a curved wall you can slide along.
   ========================================================= */
(function () {
  "use strict";
  const { $, $$, esc, clamp, lenis, reduce, fine, seen, open, ic } = PAGE, N = WORK.length, sec = $("#work"), seg = $("#views"), V = { car: $("#vCar"), grid: $("#vGrid"), wall: $("#vWall") };
  const img = (w, lazy = 1) => `<img src="site/img/t/${w.id}.webp" alt="${esc(w.brand)} project cover" width="960" height="540" draggable="false" loading="lazy" decoding="async">`, name = w => w.brand.replace(" Coffee Roasters", "");
  let view = "car", near = false; new IntersectionObserver(e => { near = e[e.length - 1].isIntersecting; }, { rootMargin: "80px" }).observe(sec);
  new IntersectionObserver((e, o) => { if (!e.some(x => x.isIntersecting)) return; o.disconnect(); $$("img", sec).forEach(i => { i.loading = "eager"; }); }, { rootMargin: "120% 0px" }).observe(sec);
  const PI2 = Math.PI * 2;
  /* drag shared by the carousel and the wall */
  const drag = (el, unit, o) => { let d = null; el.addEventListener("pointerdown", e => { if (e.button) return; d = { x: e.clientX, y: e.clientY, l: e.clientX, t: performance.now(), v: 0, m: 0 }; o.start && o.start(); });
    addEventListener("pointermove", e => { if (!d) return; const dx = e.clientX - d.l, n = performance.now(); d.m = Math.max(d.m, Math.abs(e.clientX - d.x)); if (d.m > 6 && !el.classList.contains("drag")) el.classList.add("drag"); d.v = d.v * .7 + dx / Math.max(1, n - d.t) * .3; d.l = e.clientX; d.t = n; o.move(-dx / unit()); }, { passive: true });
    const end = () => { if (!d) return; const m = d.m, v = performance.now() - d.t > 90 ? 0 : d.v; d = null; el.classList.remove("drag"); o.end(m, -v / unit()); }; addEventListener("pointerup", end); addEventListener("pointercancel", end); el.addEventListener("dragstart", e => e.preventDefault()); return () => !!d; };

  /* ---------- carousel ---------- */
  const car = (() => {
    const v = V.car; v.innerHTML = `<div class="vc-glow" aria-hidden="true"></div><div class="vc-st" role="group" aria-roledescription="carousel" aria-label="Projects">${WORK.map((w, i) => `<button type="button" class="vc-c" data-i="${i}" tabindex="-1" aria-label="${esc(w.brand)}: ${esc(w.title)}">${img(w, i > 3 && i < N - 3)}<i></i></button>`).join("")}</div>
      <div class="vc-b"><button type="button" class="vc-a" data-d="-1" aria-label="Previous project"><svg><use href="#i-prev"/></svg></button><div class="vc-i" id="vcI" aria-live="polite"></div><button type="button" class="vc-a" data-d="1" aria-label="Next project"><svg><use href="#i-next"/></svg></button></div>
      <div class="vc-r" role="group" aria-label="Go to a project">${WORK.map((w, i) => `<button type="button" data-i="${i}" aria-label="${esc(w.brand)}"><i></i></button>`).join("")}</div>`;
    const st = $(".vc-st", v), C = $$(".vc-c", v), info = $("#vcI"), R = $$(".vc-r button", v), glow = $(".vc-glow", v); let to = 0, pos = 0, w = 600, cur = -1, held = false, sup = false;
    const wrap = d => ((d + N / 2) % N + N) % N - N / 2;
    const tell = i => { if (i === cur) return; const first = cur < 0; cur = i; const p = WORK[i]; const html = `<div class="vc-t"><p>${esc(name(p))}<span>${esc(p.type)}</span></p><h3>${esc(p.title)}</h3></div><button type="button" class="btn btn-w btn-s" data-i="${i}"><span>Open project</span>${ic("go")}</button>`; if (first || reduce) info.innerHTML = html; else { gsap.killTweensOf(info); gsap.to(info, { opacity: 0, y: -8, duration: .16, onComplete() { info.innerHTML = html; gsap.fromTo(info, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .5, ease: "power3.out" }); } }); }
      R.forEach((r, k) => { r.classList.toggle("on", k === i); if (k === i) r.setAttribute("aria-current", "true"); else r.removeAttribute("aria-current"); }); C.forEach((c, k) => { c.tabIndex = k === i ? 0 : -1; }); glow.style.setProperty("--g", p.acc); glow.style.setProperty("--g2", p.tone); };
    const lay = () => { const mob = innerWidth < 821; C.forEach((c, i) => { const d = wrap(i - pos), a = Math.abs(d), s = Math.sign(d), k = Math.min(1, a), vis = a < 3.4; c.style.visibility = vis ? "visible" : "hidden"; if (!vis) return; const x = s * (k * (mob ? .86 : .69) + Math.max(0, a - 1) * (mob ? .5 : .33)) * w, z = -k * w * .34 - Math.max(0, a - 1) * w * .2; c.style.transform = `translate3d(${x.toFixed(1)}px,0,${z.toFixed(1)}px) rotateY(${(-s * k * (mob ? 26 : 42)).toFixed(2)}deg)`; c.style.zIndex = 40 - Math.round(a * 8); c.style.setProperty("--sh", clamp(a * .46, 0, .8).toFixed(3)); c.style.opacity = clamp(3.3 - a).toFixed(3); c.classList.toggle("on", a < .5); const im = c.firstChild; if (a < 3 && im.loading === "lazy") im.loading = "eager"; }); };
    const goTo = i => { to += wrap(i - to); held = false; };
    const busy = drag(st, () => w * .7, { start() { sup = false; }, move(d) { to += d; pos += d; held = true; }, end(m, vel) { held = false; if (m > 6) { sup = true; setTimeout(() => { sup = false; }, 60); } to = Math.round(to + clamp(vel * 170, -1.4, 1.4)); } });
    v.addEventListener("click", e => { const a = e.target.closest(".vc-a"); if (a) { to = Math.round(to) + +a.dataset.d; return; } const b = e.target.closest("[data-i]"); if (!b || sup) return; const i = +b.dataset.i; if (b.closest(".vc-r")) goTo(i); else if (b.classList.contains("vc-c") && Math.abs(wrap(i - to)) > .5) goTo(i); else open(i); });
    v.addEventListener("keydown", e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); to = Math.round(to) + d; const k = ((to % N) + N) % N; if (e.target.classList.contains("vc-c")) { C[k].tabIndex = 0; C[k].style.visibility = "visible"; C[k].focus({ preventScroll: true }); } } });
    let wh = 0; st.addEventListener("wheel", e => { if (Math.abs(e.deltaX) < Math.abs(e.deltaY) * 1.2) return; e.preventDefault(); wh += e.deltaX; if (Math.abs(wh) > 60) { to = Math.round(to) + Math.sign(wh); wh = 0; } }, { passive: false });
    const size = () => { w = C[0].offsetWidth || w; lay(); }; tell(0); size(); addEventListener("resize", size); let lp = -9;
    return { size, tick(dt) { if (!busy()) pos += (to - pos) * (reduce ? 1 : 1 - Math.exp(-dt * 6.5)); if (Math.abs(pos - lp) > .0005) { lp = pos; lay(); tell(((Math.round(pos) % N) + N) % N); } } };
  })();

  /* ---------- grid ---------- */
  { const v = V.grid; v.innerHTML = WORK.map((w, i) => `<button type="button" class="vg" data-i="${i}" style="--k:${i % 3}"><span class="vg-i">${img(w)}<i></i></span><span class="vg-t"><b>${esc(name(w))}</b><span>${esc(w.title)}</span></span></button>`).join(""); v.addEventListener("click", e => { const b = e.target.closest(".vg"); if (b) open(+b.dataset.i); }); seen($$(".vg", v), e => e.classList.add("in"));
    if (fine && !reduce) v.addEventListener("pointermove", e => { const b = e.target.closest(".vg"); if (!b) return; const q = b.firstChild, r = q.getBoundingClientRect(), x = clamp((e.clientX - r.left) / r.width), y = clamp((e.clientY - r.top) / r.height); q.style.setProperty("--rx", ((.5 - y) * 9).toFixed(2) + "deg"); q.style.setProperty("--ry", ((x - .5) * 11).toFixed(2) + "deg"); q.style.setProperty("--gx", (x * 100).toFixed(1) + "%"); q.style.setProperty("--gy", (y * 100).toFixed(1) + "%"); }); }

  /* ---------- the curved wall ---------- */
  const wall = (() => {
    const v = V.wall, rows = [[], [], []]; WORK.forEach((w, i) => rows[i % 3].push(i));
    v.innerHTML = `<div class="vw-s"><div class="vw-c">${rows.map((r, k) => `<div class="vw-r" data-k="${k}">${r.map(i => `<button type="button" class="vw" data-i="${i}" aria-label="${esc(WORK[i].brand)}: ${esc(WORK[i].title)}">${img(WORK[i])}<i></i></button>`).join("")}</div>`).join("")}</div></div><p class="vw-cap" id="vwCap" aria-hidden="true"><b></b><span></span></p>`;
    const s = $(".vw-s", v), c = $(".vw-c", v), cap = $("#vwCap"), R = $$(".vw-r", v).map((e, k) => ({ e, b: $$(".vw", e).map(b => ({ b, l: 0 })), o: k * .37, d: k % 2 ? -1 : 1, v: 0 })); let RAD = 1400, w = 380, h = 214, st = 0, hov = -1, sup = false, py = scrollY, push = 0, vel = 0, mx = 0, my = 0, ux = 0, uy = 0, fo = false;
    const size = () => { const b = v.getBoundingClientRect(), mob = b.width < 821; if (!b.width) return; h = Math.min(b.height * (mob ? .27 : .272), b.width * .24 * (mob ? 2.4 : 1)); w = h * 16 / 9; RAD = Math.max(b.width * .92, w * 8 * 1.07 / 2.05); if (mob) RAD = w * 8 * 1.07 / 2.9; st = (w + h * .09) / RAD; v.style.setProperty("--w", w.toFixed(1) + "px"); v.style.setProperty("--h", h.toFixed(1) + "px"); v.style.setProperty("--p", (RAD * .8).toFixed(0) + "px"); };
    const busy = drag(s, () => RAD * .8, { move(d) { vel = 0; R.forEach(r => { r.o -= d; }); }, end(m, a) { if (m > 6) { sup = true; setTimeout(() => { sup = false; }, 60); } vel = clamp(a * 16, -.05, .05); } });
    v.addEventListener("click", e => { const b = e.target.closest(".vw"); if (b && !sup) open(+b.dataset.i); });
    const tell = i => { if (i === hov) return; hov = i; s.classList.toggle("has", i >= 0); cap.classList.toggle("on", i >= 0); if (i >= 0) { $("b", cap).textContent = name(WORK[i]); $("span", cap).textContent = WORK[i].title; } };
    if (fine) { s.addEventListener("pointerover", e => { const b = e.target.closest(".vw"); tell(b ? +b.dataset.i : -1); }); s.addEventListener("pointerleave", () => tell(-1)); v.addEventListener("pointermove", e => { const r = v.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; }); }
    s.addEventListener("focusin", e => { const b = e.target.closest(".vw"); if (b && b.matches(":focus-visible")) { fo = true; tell(+b.dataset.i); const r = R[+b.parentNode.dataset.k], k = r.b.findIndex(x => x.b === b); r.o = -k * st; } }); s.addEventListener("focusout", () => { fo = false; tell(-1); });
    s.addEventListener("wheel", e => { if (Math.abs(e.deltaX) < Math.abs(e.deltaY) * 1.2) return; e.preventDefault(); R.forEach(r => { r.o -= e.deltaX / RAD; }); }, { passive: false });
    addEventListener("resize", size); let t0 = 0;
    return { size() { size(); t0 = 0; }, tick(dt) { const dy = clamp(scrollY - py, -90, 90); py = scrollY; push += (Math.abs(dy) * .0011 - push) * .12; vel *= .94; t0 = Math.min(1, t0 + dt / 1.5); const run = reduce || fo || busy() ? 0 : hov >= 0 ? .004 : .034; ux += (mx - ux) * dt * 3; uy += (my - uy) * dt * 3;
      c.style.transform = `translateZ(${(RAD * .8).toFixed(1)}px) rotateX(${(-uy * 5).toFixed(2)}deg) rotateY(${(ux * 9).toFixed(2)}deg) rotateZ(-5deg)`; const e0 = 1 - (1 - t0) ** 3;
      R.forEach((r, k) => { r.v += (run - r.v) * .06; r.o += (r.v * dt + push * dt * 8) * r.d - vel; const n = r.b.length, L = n * st; r.b.forEach((x, i) => { const a = (((i * st + r.o + L / 2) % L) + L) % L - L / 2, vis = Math.abs(a) < 1.12; x.b.style.visibility = vis ? "visible" : "hidden"; if (!vis) return; const on = +x.b.dataset.i === hov; x.l += ((on ? 1 : 0) - x.l) * Math.min(1, dt * 9); const en = clamp(e0 * 1.9 - Math.abs(a) * .8 - k * .1), ee = 1 - (1 - en) ** 3; x.b.style.transform = `rotateY(${(a * 57.2958).toFixed(3)}deg) translate3d(0,${((k - 1) * h * 1.09).toFixed(1)}px,${(-RAD + x.l * RAD * .085 - (1 - ee) * RAD * .5).toFixed(1)}px)`; x.b.style.opacity = ee.toFixed(3); }); }); } };
  })();

  /* ---------- switch ---------- */
  const vb = $$("button", seg), set = v => { view = v; for (const k in V) V[k].hidden = k !== v; vb.forEach((b, i) => { const on = b.dataset.v === v; b.setAttribute("aria-pressed", on); if (on) seg.style.setProperty("--i", i); }); if (v === "car") car.size(); if (v === "wall") wall.size(); if (!reduce) gsap.fromTo(V[v], { opacity: 0 }, { opacity: 1, duration: .6 }); if (lenis) lenis.resize(); PAGE.redraw(); };
  vb.forEach(b => b.addEventListener("click", () => { if (b.dataset.v === view) return; set(b.dataset.v); const y = scrollY + seg.getBoundingClientRect().top - 104; if (lenis) lenis.scrollTo(y, { duration: .9 }); else scrollTo(0, y); }));
  gsap.ticker.add((t, d) => { if (!near || PAGE.held) return; const dt = Math.min(.05, d / 1000); if (view === "car") car.tick(dt); else if (view === "wall") wall.tick(dt); });
})();
