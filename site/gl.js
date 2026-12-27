/* =========================================================
   WebGL: the shared stage and the supply globe.
   Each one pauses off screen and fails quietly without WebGL.
   ========================================================= */
window.GL = (function () {
  "use strict";
  const T = window.THREE, TI = window.TIER || { dpr: 2, fps: 0, i: 2, detail: 1, on: [] }, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function stage(canvas, opts) {
    if (!T || !canvas) return null;
    let r; try { r = new T.WebGLRenderer(Object.assign({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" }, opts)); } catch (e) { return null; }
    const s = { r, on: false, W: 1, H: 1, draw: null, resize: null }; let raf = 0; const t0 = performance.now(); let last = t0;
    s.fit = ratio => { const b = canvas.getBoundingClientRect(); if (!b.width) return; s.W = b.width; s.H = b.height || 1; s.ratio = ratio; s.dpr = ratio(); r.setPixelRatio(s.dpr); r.setSize(s.W, s.H, false); if (s.resize) s.resize(); };
    const loop = now => { raf = 0; if (!s.draw) return; if (TI.fps && s.on && !reduce && now - last < 1000 / TI.fps - 4) { raf = requestAnimationFrame(loop); return; } const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now; s.draw(Math.max(0, now - t0) / 1000, dt); if (!reduce && s.on) raf = requestAnimationFrame(loop); };
    s.kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
    new IntersectionObserver(e => { s.on = e[e.length - 1].isIntersecting; if (s.on) s.kick(); }, { rootMargin: "120px" }).observe(canvas); TI.on.push(() => { if (s.ratio) { s.fit(s.ratio); s.kick(); } });
    return s;
  }
  /* ---------- globe ---------- */
  function globe(canvas, box) {
    const s = stage(canvas, { antialias: true }); if (!s || !window.LAND) return;
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 50); cam.position.z = 5; const g = new T.Group(); sc.add(g);
    const ll = (lo, la, r) => { const a = lo * Math.PI / 180, b = la * Math.PI / 180; return new T.Vector3(Math.cos(b) * Math.sin(a) * r, Math.sin(b) * r, Math.cos(b) * Math.cos(a) * r); };
    const VS = `varying vec3 n,v;void main(){n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}`;
    g.add(new T.Mesh(new T.SphereGeometry(.994, TI.i ? 72 : 40, TI.i ? 72 : 40), new T.ShaderMaterial({ vertexShader: VS,
      fragmentShader: `varying vec3 n,v;void main(){float f=pow(1.-max(dot(n,v),0.),3.2);float up=smoothstep(-.2,.9,n.y);vec3 b=mix(vec3(.105,.125,.14),vec3(.17,.2,.22),up);gl_FragColor=vec4(b+f*up*vec3(.8,.88,.92)*.6+f*vec3(.3,.36,.4)*.4,1.);}` })));
    const air = new T.Mesh(new T.SphereGeometry(1.09, TI.i ? 72 : 40, TI.i ? 72 : 40), new T.ShaderMaterial({ side: T.BackSide, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: VS,
      fragmentShader: `varying vec3 n,v;void main(){float d=-dot(n,v);float f=pow(smoothstep(0.,.42,d),2.4);float up=smoothstep(-.1,1.,n.y);gl_FragColor=vec4(mix(vec3(.4,.47,.52),vec3(.86,.93,.97),up),f*(.08+.34*up));}` })); sc.add(air);
    const L = LAND, n = L.length / 2, P = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const v = ll(L[i * 2], L[i * 2 + 1], 1); P.set([v.x, v.y, v.z], i * 3); }
    const dg = new T.BufferGeometry(); dg.setAttribute("position", new T.BufferAttribute(P, 3));
    const dm = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uS: { value: 1 } },
      vertexShader: `uniform float uS;varying float a;void main(){vec4 m=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*position);a=smoothstep(.02,.5,dot(n,normalize(-m.xyz)));gl_Position=projectionMatrix*m;gl_PointSize=uS;}`,
      fragmentShader: `varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(.86,.89,.96,a*.8*smoothstep(.5,.3,d));}` }); g.add(new T.Points(dg, dm));
    const HUB = ["Nigeria", 7.5, 9], SRC = [["India", 77, 28.5], ["China", 113.3, 23.1], ["Turkey", 29, 41], ["Germany", 8.7, 50.1], ["Dubai", 55.3, 25.2], ["Ghana", -.2, 5.6, 1], ["South Africa", 28, -26.2]], hub = ll(HUB[1], HUB[2], 1);
    const dot = (v, c, r) => { const m = new T.Mesh(new T.SphereGeometry(r, 16, 16), new T.MeshBasicMaterial({ color: c })); m.position.copy(v); g.add(m); return m; };
    const tag = (name, v, hubby, left) => { const e = document.createElement("span"); e.className = "gl" + (hubby ? " hub" : ""); e.textContent = name; box.appendChild(e); return { e, v: v.clone().multiplyScalar(1.01), y: hubby ? 8 : -11, x: hubby ? 16 : 12, left }; };
    dot(hub, 0x93A8EE, .014); const tags = [tag(HUB[0], hub, 1)];
    const halo = new T.Mesh(new T.RingGeometry(.03, .036, 48), new T.MeshBasicMaterial({ color: 0x93A8EE, transparent: true, side: T.DoubleSide })); halo.position.copy(hub).multiplyScalar(1.006); halo.lookAt(hub.clone().multiplyScalar(3)); g.add(halo);
    const arcs = SRC.map((o, k) => {
      const a = ll(o[1], o[2], 1); dot(a, 0xF3F1ED, .009); tags.push(tag(o[0], a, 0, o[3])); const an = a.angleTo(hub), S = TI.i ? 90 : 44, pts = [];
      for (let i = 0; i <= S; i++) { const t = i / S; pts.push(a.clone().multiplyScalar(Math.sin((1 - t) * an) / Math.sin(an)).add(hub.clone().multiplyScalar(Math.sin(t * an) / Math.sin(an))).multiplyScalar(1.004 + Math.sin(Math.PI * t) * (.05 + an * .17))); }
      const curve = new T.CatmullRomCurve3(pts), mk = (rad, op) => { const m = new T.Mesh(new T.TubeGeometry(curve, S, rad, 6), new T.MeshBasicMaterial({ color: 0x93A8EE, transparent: true, opacity: op })); g.add(m); return m; };
      mk(.0015, .35); return { m: mk(.0032, 1), pk: dot(a, 0xD6E3FF, .009), curve, S, off: k * .2 };
    });
    let u = 0, vy = 0, d = null; const RX = .06, BASE = -43 * Math.PI / 180;
    s.resize = () => {
      cam.aspect = s.W / s.H; cam.updateProjectionMatrix(); const mob = s.W < 760, vh = 2 * Math.tan(15 * Math.PI / 180) * 5, vw = vh * cam.aspect, R = mob ? vw * .47 : Math.min(vh * .485, vw * .34);
      g.scale.setScalar(R); air.scale.setScalar(R); g.position.y = air.position.y = vh * (mob ? .42 : .45) - R; dm.uniforms.uS.value = Math.max(1.5, R * 2.5) * s.dpr;
    };
    const ratio = () => Math.min(devicePixelRatio || 1, TI.dpr); s.fit(ratio); addEventListener("resize", () => { s.fit(ratio); s.kick(); });
    canvas.addEventListener("pointerdown", e => { d = e.clientX; vy = 0; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener("pointermove", e => { if (d === null) return; vy = (e.clientX - d) * .0045; d = e.clientX; u += vy; });
    const end = () => { d = null; }; canvas.addEventListener("pointerup", end); canvas.addEventListener("pointercancel", end);
    const v = new T.Vector3(), nn = new T.Vector3();
    s.draw = t => {
      if (d === null) { u += vy; vy *= .95; u *= .994; } g.rotation.set(RX, BASE + (reduce ? 0 : Math.sin(t * .16) * .09) + u, 0); g.updateMatrixWorld();
      arcs.forEach(a => { const c = reduce ? .99 : ((t * .26 + a.off) % 1.4), k = Math.min(1, c), i = Math.floor(k * a.S); a.m.geometry.setDrawRange(0, i * 36); a.pk.position.copy(a.curve.getPointAt(k)); a.pk.visible = c < 1; });
      const pu = (t * .6) % 1; halo.scale.setScalar(1 + pu * 1.3); halo.material.opacity = 1 - pu;
      tags.forEach(o => { v.copy(o.v); g.localToWorld(v); nn.copy(v).sub(g.position).normalize(); const vis = nn.dot(cam.position.clone().sub(v).normalize()); v.project(cam); o.e.style.transform = `translate(${(o.left ? Math.max(3, (v.x + 1) / 2 * s.W - o.x + 2 - o.e.offsetWidth) : Math.min((v.x + 1) / 2 * s.W + o.x, s.W - 52)).toFixed(1)}px,${((1 - v.y) / 2 * s.H + o.y).toFixed(1)}px)`; o.e.style.opacity = vis > .12 ? 1 : 0; });
      s.r.render(sc, cam);
    };
    s.kick();
  }
  return { globe, stage, reduce };
})();
