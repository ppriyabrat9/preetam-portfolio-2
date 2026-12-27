/* =========================================================
   Priyabrat Industries: a mobile storage compactor, drawn in
   light on a dark sheet. It rolls out, then opens.
   Uses GL.stage and GL.kit.
   ========================================================= */
(function () {
  "use strict";
  const T = window.THREE; if (!T || !window.GL) return;
  const { stage, reduce } = GL, mix = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ez = t => t * t * (3 - 2 * t), span = (p, a, b) => ez(clamp((p - a) / (b - a)));

  GL.compactor = function (canvas, o) {
    const K = GL.kit(canvas, { line: 0xCFE0FF, hot: 0x9CB0F2, fill: 0x0A1238, wood: 0x15225A, lit: [.55, .95, .028, 0] }); if (!K) return null;
    const { s, R, sc, g, cam, U, parts, open, add, circle, box, cyl, build, spin, fit, at } = K, N = 12, BW = .46, BH = 2.15, BD = 1.9, X = i => (i - (N - 1) / 2) * BW, PI = Math.PI;
    const base = open(0); { add(box(N * BW + 1.1, .05, BD + .3), 0, -.025, 0); for (const z of [-.68, 0, .68]) { add(box(N * BW + 1.1, .035, .05), 0, .02, z); } for (const x of [-1, 1]) add(box(.07, .12, BD + .1), x * (N * BW / 2 + .5), .06, 0, { hot: 1 }); }
    const wheel = (x, y, z, hot) => { const t = new T.TorusGeometry(.125, .014, 10, 40); add(t, x, y, z + .07, { hot, curve: 1, th: 80 }); circleZ(.139, x, y, z + .07, hot); circleZ(.111, x, y, z + .07, hot); for (let k = 0; k < 3; k++) add(box(.24, .016, .012), x, y, z + .07, { rz: k * PI / 3 + .3, hot }); add(cyl(.026, .09, 18), x, y, z + .045, { rx: PI / 2, curve: 1, hot }); for (let k = 0; k < 3; k++) { const a = k * PI * 2 / 3 + .3; add(cyl(.013, .06, 10), x + Math.cos(a) * .125, y + Math.sin(a) * .125, z + .105, { rx: PI / 2, curve: 1, hot }); } };
    const circleZ = (r, x, y, z, hot, n = 40) => { const P = parts[parts.length - 1]; for (let i = 0; i < n; i++) for (const j of [i, i + 1]) { const a = j / n * PI * 2; P.lp.push(x + Math.cos(a) * r, y + Math.sin(a) * r, z); P.lq.push(hot ? 1 : 0); } };
    const files = (x, y, z0, z1, w, seed) => { let z = z0, i = seed; while (z < z1 - .1) { const d = .07 + ((i * 37) % 7) * .012, h = .2 + ((i * 53) % 5) * .022; if ((i * 29) % 9 > 1) add(box(w, h, d - .008), x, y + h / 2, z + d / 2, { wood: ((i * 17) % 4) * .3, hot: (i * 13) % 17 === 0 }); z += d; i++; } };
    const bays = []; const OPEN = 6;
    for (let i = 0; i < N; i++) { const hot = i >= 7, x = X(i), P = open(0); bays.push(P); const w = BW - .03; if (i === OPEN) continue;
      add(box(w, .1, BD), x, .12, 0); for (const z of [-.68, .68]) for (const q of [-.12, .12]) add(cyl(.05, .035, 20), x + q, .075, z, { rx: PI / 2, curve: 1 }); add(box(w, BH, .035), x, .17 + BH / 2, BD / 2, { hot }); add(box(w, BH, .035), x, .17 + BH / 2, -BD / 2, { hot }); add(box(w, .035, BD), x, .17 + BH, 0, { hot }); add(box(.02, BH, BD - .04), x, .17 + BH / 2, 0);
      add(box(w - .12, .3, .012), x, 1.86, BD / 2 + .022, { wood: .12 }); wheel(x, 1.18, BD / 2 + .018, 0); add(box(w - .16, .07, .01), x, .62, BD / 2 + .02); for (let k = 1; k < 6; k++) { add(box(w, .02, BD - .05), x, .17 + k * BH / 6, 0); }
      if (i === 0 || i === N - 1 || i === OPEN - 1 || i === OPEN + 1) for (let k = 0; k < 6; k++) { const side = i === 0 || i === OPEN + 1 ? -1 : 1; files(x + side * .12, .18 + k * BH / 6, -BD / 2 + .05, BD / 2 - .05, .18, i * 9 + k * 5 + 1); } }
    /* the bay that opens: carriage, frame, shelves and front panel come apart */
    const w = BW - .03, ox = X(OPEN), mk = (ey, ex, ez, f) => { const p = open(ey, ex, ez); f(); p.bay = 1; return p; };
    const carr = mk(-.1, 0, 2.2, () => { add(box(w, .1, BD), ox, .12, 0); for (const z of [-.68, .68]) for (const q of [-.12, .12]) add(cyl(.05, .035, 20), ox + q, .075, z, { rx: PI / 2, curve: 1 }); });
    const shelves = [0, 1, 2, 3, 4, 5].map(k => mk(k * .15 + .02, 0, 2.2, () => { add(box(w, .022, BD - .05), ox, .17 + k * BH / 6 + .01, 0, { wood: .9 }); files(ox - .1, .19 + k * BH / 6, -BD / 2 + .06, BD / 2 - .06, .17, k * 7 + 3); files(ox + .1, .19 + k * BH / 6, -BD / 2 + .06, BD / 2 - .06, .17, k * 5 + 12); }));
    const frame = mk(.02, 0, 2.2, () => { for (const z of [-BD / 2 + .03, BD / 2 - .03]) for (const q of [-w / 2 + .02, w / 2 - .02]) add(box(.03, BH, .03), ox + q, .17 + BH / 2, z); }), front = mk(.04, 0, 3.15, () => { add(box(w, BH, .035), ox, .17 + BH / 2, BD / 2); add(box(w - .12, .3, .012), ox, 1.86, BD / 2 + .022, { wood: .12 }); wheel(ox, 1.18, BD / 2 + .018, 1); }), topc = mk(1.12, 0, 2.2, () => { add(box(w, .035, BD), ox, .17 + BH, 0); });
    /* a steel cabinet with its doors open */
    const cab = open(-.02, -1.35, 2.55); { const x = -1.3, z = 0, W = .92, D = .46, H = 1.86; add(box(.025, H, D), x - W / 2, .1 + H / 2, z); add(box(.025, H, D), x + W / 2, .1 + H / 2, z); add(box(W, H, .02), x, .1 + H / 2, z - D / 2); add(box(W, .03, D), x, .1 + H, z); add(box(W, .05, D), x, .1, z); for (let k = 1; k < 5; k++) add(box(W - .03, .018, D - .03), x, .1 + k * H / 5, z, { wood: .7 }); for (let k = 0; k < 5; k++) { add(box(.2, .19, .26), x - .26, .21 + k * H / 5, z, { wood: .4 }); if (k !== 2) add(box(.24, .13, .28), x + .22, .18 + k * H / 5, z, { hot: k === 3 }); } for (const m of [-1, 1]) { const a = m * 1.95, hw = W / 2, cx = x + m * W / 2 - m * Math.cos(a) * hw / 2 * 1, cz = z + D / 2 + Math.sin(Math.abs(a)) * hw / 2; add(box(hw, H - .06, .022), cx, .1 + H / 2, cz, { ry: m * -(PI - Math.abs(a)) * -1 }); } for (const q of [-.38, .38]) add(box(.05, .08, .05), x + q, .04, z); }
    /* open steel shelving with cartons */
    const rack = open(-.02, .95, 2.5); { const x = 1.55, W = 1.15, D = .5, H = 1.9; for (const a of [-1, 1]) for (const b of [-1, 1]) { add(box(.035, H, .035), x + a * W / 2, .02 + H / 2, b * D / 2, { hot: 1 }); } for (let k = 0; k < 4; k++) { const y = .16 + k * .56; add(box(W, .04, D), x, y, 0); const n = [3, 2, 3, 2][k]; for (let i = 0; i < n; i++) add(box(W / n - .1, .24 + ((k + i) % 2) * .1, D - .14), x - W / 2 + (i + .5) * W / n, y + .02 + (.24 + ((k + i) % 2) * .1) / 2, 0, { wood: 1 }); } for (const z of [-D / 2]) { const L = Math.hypot(W, H * .8); for (const m of [-1, 1]) add(box(L, .014, .01), x, .95, z - .02, { rz: m * Math.atan2(H * .8, W) }); } }
    /* things we supplied under other brands: a display, a projector, a speaker */
    const oem = open(-.02, .35, 3.85); { const x = .55, z = 0; add(box(1, .6, .045), x, .56, z - .1); add(box(.93, .53, .02), x, .56, z - .07); add(box(.07, .2, .05), x, .2, z - .1); add(box(.4, .025, .24), x, .1, z - .08); add(box(.52, .17, .4), x + .95, .19, z); add(cyl(.075, .1, 30), x + 1.06, .2, z + .22, { rx: PI / 2, curve: 1 }); add(cyl(.05, .12, 30), x + 1.06, .2, z + .225, { rx: PI / 2, curve: 1 }); add(cyl(.14, .42, 40), x - .84, .31, z + .02, { curve: 1 }); for (let i = 1; i < 8; i++) circle(.142, x - .84, .13 + i * .045, z + .02); }
    const extra = [cab, rack, oem]; build();
    const ANCH = [[bays[10], X(10), 2.34, .2], [front, ox, 1.18, BD / 2 + .1], [shelves[4], ox + .2, .17 + 4 * BH / 6, .5], [rack, 1.55 + .57, 1.5, .25], [cab, -.86, 1.3, .3], [oem, 1.5, .2, .2]]; const st = { draw: 0, n: 0, ex: 0 }, cu = { draw: 0, n: 0, ex: 0 }; let mob = false; fit(m => { mob = m; });
    s.draw = (t, dt) => {
      const e = reduce ? 1 : Math.min(1, dt * 7); for (const k in cu) cu[k] += (st[k] - cu[k]) * e; spin.step(); const x = cu.ex, ais = span(x, 0, .3), out = span(x, .16, 1);
      parts.forEach(p => p.g.position.set(p.ex * out, p.ey * out, p.ez * out));
      const slide = i => { const a = clamp(cu.n - i), q = 1 - (1 - a) ** 3; return { a, d: (1 - q) * 2.6 }; };
      bays.forEach((p, i) => { const k = slide(i); p.g.visible = k.a > .001; p.g.position.x = k.d + (i < OPEN ? -.62 : i > OPEN ? .62 : 0) * ais; }); { const k = slide(OPEN); parts.forEach(p => { if (p.bay) { p.g.visible = k.a > .001; p.g.position.x += k.d; } }); } extra.forEach(p => { p.g.visible = x > .1; });
      U.uY.value = cu.draw > .985 ? 99 : mix(-.1, 2.6, cu.draw);
      const vh = Math.max(mix(4.9, 7.95, x), (mob ? mix(6.6, 10.4, x) : mix(9.4, 12.7, x)) / cam.aspect), D = vh / (2 * Math.tan(11 * PI / 180)), cy = mix(1.05, mob ? .7 : .55, x), el = mix(.3, .52, x), cz = mix(0, 1.6, x);
      g.rotation.y = mix(-.5, -.42, x) + (reduce ? 0 : Math.sin(t * .2) * .1) + spin.u + (1 - cu.draw) * -.7; g.position.set(0, 0, -cz * .8); g.updateMatrixWorld(true);
      cam.position.set(0, cy + Math.sin(el) * D, Math.cos(el) * D); cam.lookAt(0, cy, 0); cam.setViewOffset(s.W, s.H, mob ? s.W * mix(0, .13, x) : -s.W * mix(s.W < 1200 ? .185 : .15, s.W < 1200 ? -.055 : -.015, x), mob ? s.H * mix(-.1, .012, x) : -s.H * mix(.02, .0, x), s.W, s.H); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
      R.setViewport(0, 0, s.W, s.H); R.clear(); R.render(sc, cam); if (o.onFrame) { const A = ANCH.map(a => [{ ex: a[0].g.position.x, ey: a[0].g.position.y, ez: a[0].g.position.z }, a[1], a[2], a[3]]); o.onFrame(at(A, 1), s.W, s.H, x); }
    };
    s.kick();
    return { set(v) { Object.assign(st, v); if (reduce) s.kick(); } };
  };
})();
