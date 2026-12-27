/* =========================================================
   Which version of the site should this device get?
   Runs first, before anything is drawn. It reads the graphics chip,
   memory, processor cores, screen and connection, and picks one of:
     full      everything, at the screen's own sharpness
     balanced  the same page, softer pixels and lighter effects
     light     the same page, 30 frames a second, small pictures
   Then it keeps watching: if scrolling is not smooth, it steps down.
   Force one by adding ?v=full, ?v=balanced or ?v=light to the address.
   (Plain, older JavaScript on purpose, so every browser can read it.)
   ========================================================= */
(function () {
  "use strict";
  var d = document.documentElement, n = navigator, names = ["light", "balanced", "full"], store = null, forced = null, saved = null;
  try { store = window.sessionStorage; } catch (e) {}
  var m = /[?&]v=(full|balanced|light|auto)\b/.exec(location.search);
  if (m) { if (store) { if (m[1] === "auto") { store.removeItem("pp-force"); store.removeItem("pp-tier"); } else store.setItem("pp-force", m[1]); } }
  if (store) { forced = store.getItem("pp-force"); saved = store.getItem("pp-tier"); }
  if (m && m[1] !== "auto") forced = m[1];

  /* Two shapes get a set page width, and the browser scales it to fit:
     a phone on its side sees the desktop page, an upright tablet sees the phone page made larger. */
  var meta = document.querySelector('meta[name="viewport"]'), mq = function (q) { return window.matchMedia && matchMedia(q).matches; }, shape = "";
  function fitPage() {
    if (!meta || !(n.maxTouchPoints > 0 || "ontouchstart" in window) || !mq("(pointer: coarse)")) return;
    var side = mq("(orientation: landscape)"), a = Math.max(screen.width, screen.height), b = Math.min(screen.width, screen.height), want = side && b < 500 ? "1280" : !side && b > 820 && b <= 1100 ? "820" : "device-width";
    if (want === shape) return; shape = want; meta.setAttribute("content", want === "device-width" ? "width=device-width, initial-scale=1, viewport-fit=cover" : "width=" + want + ", viewport-fit=cover");
  }
  fitPage(); addEventListener("orientationchange", function () { setTimeout(fitPage, 60); }); addEventListener("resize", fitPage);

  var gpu = "", gl = null, max = 0;
  try { var c = document.createElement("canvas"); gl = c.getContext("webgl2") || c.getContext("webgl") || c.getContext("experimental-webgl"); if (gl) { var x = gl.getExtension("WEBGL_debug_renderer_info"); gpu = String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || ""); max = gl.getParameter(gl.MAX_TEXTURE_SIZE) || 0; var l = gl.getExtension("WEBGL_lose_context"); if (l) l.loseContext(); } } catch (e) { gl = null; }

  var mem = n.deviceMemory || 0, cores = n.hardwareConcurrency || 0, con = n.connection || {}, w = Math.min(screen.width, window.innerWidth || screen.width), dpr = window.devicePixelRatio || 1;
  var phone = (window.innerWidth || screen.width) < 821, px = screen.width * screen.height * dpr * dpr;
  var slow = !!con.saveData || /(^|-)(2g|3g)$/.test(con.effectiveType || "");
  var t = 2;
  if (!gl || /swiftshader|llvmpipe|software|basic render|softpipe/i.test(gpu)) t = 0;
  else if (/mali-(4|t[678]|g3[17]|g5[127])|adreno.{0,6}\b([1-5]\d\d|60\d|61[0-5])\b|powervr|videocore|tegra|gma |hd graphics( [2-5]\d00)?\b(?! 6)/i.test(gpu)) t = 0;
  else if (/uhd graphics|hd graphics|iris(?!.*xe)|mali-g[67]\d|adreno.{0,6}\b(6[1-9]\d)\b|vega (3|6|8)|radeon(\(tm\))? r[2-7]\b/i.test(gpu)) t = 1;
  if (/uhd graphics/i.test(gpu) && (cores && cores <= 4)) t = 0;
  if (mem && mem <= 2 || cores && cores <= 2) t = 0;
  else if (mem && mem <= 4 || cores && cores <= 4 && !/apple/i.test(gpu)) t = Math.min(t, 1);
  if (max && max < 4096) t = 0;
  /* a very sharp or very large screen on a built-in chip has too many pixels to fill */
  if (t === 2 && px > 7.5e6 && !/nvidia|geforce|rtx|radeon rx|radeon pro|arc|apple/i.test(gpu)) t = 1;
  if (con.saveData) t = Math.min(t, 1);
  if (saved && names.indexOf(saved) >= 0) t = Math.min(t, names.indexOf(saved));
  if (forced) t = names.indexOf(forced);

  var SET = [{ dpr: 1, fps: 30, detail: .5 }, { dpr: 1.25, fps: 60, detail: .75 }, { dpr: 2, fps: 0, detail: 1 }];
  var T = window.TIER = { gpu: gpu, webgl: !!gl, phone: phone, forced: !!forced, slow: slow, on: [] };
  function put(i) { T.i = i; T.name = names[i]; for (var k in SET[i]) T[k] = SET[i][k]; if (phone && i === 2) T.dpr = 1.75; for (var j = 0; j < 3; j++) d.classList[j === i ? "add" : "remove"]("t-" + names[j]); }
  put(t);
  /* pictures: small files for phones, slow connections and the light version. Chosen once. */
  T.small = phone || slow || t === 0; T.sfx = T.small ? "-s" : "";

  /* the governor: called with the length of every frame while the page is moving */
  var buf = [], bad = 0, last = 0;
  T.frame = function (ms) {
    if (T.forced || T.i === 0 || document.hidden || ms > 400) return; buf.push(ms); if (buf.length < 70) return;
    var s = buf.slice().sort(function (a, b) { return a - b; }), mid = s[35], p80 = s[56]; buf = [];
    if (mid > 25 || p80 > 40) bad++; else bad = Math.max(0, bad - .5);
    if (bad >= 2) { bad = 0; T.down(); }
  };
  T.down = function () { if (T.i === 0) return; put(T.i - 1); if (store) store.setItem("pp-tier", T.name); T.on.forEach(function (f) { f(T); }); };
})();
