/* =========================================================
   The plant hall, the transformer, and the drawing kit they share with office.js.
   Every object is modelled here in code. Uses GL.stage from gl.js.
   ========================================================= */
(function () {
  "use strict";
  const T = window.THREE; if (!T || !window.GL) return;
  const { stage, reduce } = GL, mix = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ext = (s, d, b = 0) => new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelSegments: 4, curveSegments: 20 });

  /* ---------- hidden-line drawing kit, shared by the two exploded views ---------- */
  function kit(canvas, pal) {
    const s = stage(canvas, { antialias: true }); if (!s) return null;
    const R = s.r; R.autoClear = false; const sc = new T.Scene(), g = new T.Group(); sc.add(g); const cam = new T.PerspectiveCamera(22, 1, .1, 100);
    const U = { uY: { value: -3 }, uL: { value: new T.Color(pal.line) }, uE: { value: new T.Color(pal.hot) }, uB: { value: new T.Color(pal.fill) }, uW: { value: new T.Color(pal.wood) }, uA: { value: new T.Vector4(...pal.lit) }, uF: { value: 1 } };
    const fillM = new T.ShaderMaterial({ uniforms: U, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1.2, polygonOffsetUnits: 2,
      vertexShader: `attribute float c,q,w;varying vec3 n,v;varying float y,C,Q,W;void main(){W=w;vec4 o=modelMatrix*vec4(position,1.);y=o.y;C=c;Q=q;vec4 m=viewMatrix*o;n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}`,
      fragmentShader: `uniform float uY,uF;uniform vec3 uL,uE,uB,uW;uniform vec4 uA;varying vec3 n,v;varying float y,C,Q,W;void main(){if(y>uY)discard;vec3 N=normalize(n);float d=abs(dot(N,normalize(v)));vec3 l=mix(uL,uE,Q);float li=.5+.5*dot(N*sign(dot(N,v)),normalize(vec3(-.5,.8,.6)));vec3 b=mix(mix(uB,uW,W),uE,Q*uA.w);vec3 k=b*(uA.x+uA.y*li)+l*uA.z*li;k=mix(k,l*.85,C*smoothstep(.2*uF,.05*uF,d));k+=uE*smoothstep(.09,0.,uY-y)*.8;gl_FragColor=vec4(k,1.);}` });
    const lineM = new T.ShaderMaterial({ uniforms: U, transparent: true,
      vertexShader: `attribute float q;varying float y,Q;void main(){vec4 w=modelMatrix*vec4(position,1.);y=w.y;Q=q;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `uniform float uY;uniform vec3 uL,uE;varying float y,Q;void main(){if(y>uY)discard;float e=smoothstep(.3,0.,uY-y);gl_FragColor=vec4(mix(mix(uL,uE,Q),uE*1.3,e),mix(.86,.95,Q));}` });

    const parts = []; let P = null; const O = new T.Object3D(), v3 = new T.Vector3();
    const open = (ey, ex = 0, ez = 0) => { P = { pos: [], nor: [], c: [], q: [], w: [], lp: [], lq: [], ey, ex, ez }; parts.push(P); return P; };
    const add = (geo, x = 0, y = 0, z = 0, k = {}) => { O.position.set(x, y, z); O.rotation.set(k.rx || 0, k.ry || 0, k.rz || 0); O.updateMatrix(); const E = new T.EdgesGeometry(geo, k.th || 28), n = geo.index ? geo.toNonIndexed() : geo.clone(); n.applyMatrix4(O.matrix); E.applyMatrix4(O.matrix); const a = n.attributes.position.array, b = n.attributes.normal.array, e = E.attributes.position.array; for (let i = 0; i < a.length; i++) { P.pos.push(a[i]); P.nor.push(b[i]); } for (let i = 0; i < a.length / 3; i++) { P.c.push(k.curve ? 1 : 0); P.q.push(k.hot ? 1 : 0); P.w.push(k.wood || 0); } if (!k.noLine) for (let i = 0; i < e.length; i++) { P.lp.push(e[i]); if (i % 3 === 0) P.lq.push(k.hot ? 1 : 0); } };
    const circle = (r, x, y, z, hot, n = 56) => { for (let i = 0; i < n; i++) for (const j of [i, i + 1]) { const a = j / n * Math.PI * 2; P.lp.push(x + Math.cos(a) * r, y, z + Math.sin(a) * r); P.lq.push(hot ? 1 : 0); } };
    const box = (w, h, d) => new T.BoxGeometry(w, h, d), cyl = (r, h, n = 40, r2 = r) => new T.CylinderGeometry(r2, r, h, n);
    const build = () => parts.forEach(p => { const a = new T.BufferGeometry(), f = (n, d, k) => new T.Float32BufferAttribute(d, k); a.setAttribute("position", f(0, p.pos, 3)); a.setAttribute("normal", f(0, p.nor, 3)); a.setAttribute("c", f(0, p.c, 1)); a.setAttribute("q", f(0, p.q, 1)); a.setAttribute("w", f(0, p.w, 1)); const b = new T.BufferGeometry(); b.setAttribute("position", f(0, p.lp, 3)); b.setAttribute("q", f(0, p.lq, 1)); p.g = new T.Group(); const m = new T.Mesh(a, fillM), l = new T.LineSegments(b, lineM); m.frustumCulled = l.frustumCulled = false; p.g.add(m, l); g.add(p.g); });
    let u = 0, vy = 0, d = null; const spin = { get u() { return u; }, step() { if (d === null) { u += vy; vy *= .94; u *= .992; } } };
    canvas.addEventListener("pointerdown", e => { d = e.clientX; vy = 0; canvas.setPointerCapture(e.pointerId); }); canvas.addEventListener("pointermove", e => { if (d === null) return; vy = (e.clientX - d) * .006; d = e.clientX; u += vy; }); const end = () => { d = null; }; canvas.addEventListener("pointerup", end); canvas.addEventListener("pointercancel", end);
    const ratio = () => { const q = window.TIER ? TIER.i : 2; return q === 2 ? clamp((devicePixelRatio || 1) * 1.5, 1.5, 2.25) : q ? 1.5 : 1.1; }, fit = cb => { s.resize = () => { cam.aspect = s.W / s.H; cb(s.W < 821); }; s.fit(ratio); addEventListener("resize", () => { s.fit(ratio); s.kick(); }); };
    const at = (anch, x) => anch.map(a => { v3.set(a[1] + a[0].ex * x, a[2] + a[0].ey * x, a[3] + a[0].ez * x).applyMatrix4(g.matrixWorld).project(cam); return [(v3.x + 1) / 2 * s.W, (1 - v3.y) / 2 * s.H]; });
    return { s, R, sc, g, cam, U, parts, open, add, circle, box, cyl, build, spin, fit, at };
  }

  /* =======================================================
     THE HALL: a glazed office looking down a working plant.
     The same building opens the page and closes it.
     ======================================================= */
  GL.hall = function (canvas, o = {}) {
    const s = stage(canvas, { antialias: true, alpha: false }); if (!s) return { set() {} };
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(42, 1, .1, 260), end = !!o.end, col = h => new T.Color(h);
    const U = { uK: { value: end ? .011 : .03 }, uL: { value: col(0xF1F3F3) }, uH: { value: col(0xCBD3D7) }, uT: { value: 0 } };
    const FOG = `uniform float uK,uT;uniform vec3 uL,uH;vec3 haze(vec3 c,vec3 w,float d){float f=1.-exp(-pow(d*uK,1.15));return mix(c,mix(uL,uH,smoothstep(3.,19.,w.y)),f);}`;
    const mat = new T.ShaderMaterial({ uniforms: U,
      vertexShader: `varying vec3 n,w,k;varying float d;void main(){vec4 p=vec4(position,1.);vec3 m=normal;k=vec3(.4);
        #ifdef USE_INSTANCING
        p=instanceMatrix*p;m=mat3(instanceMatrix)*(normal/vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz)));
        #endif
        #ifdef USE_INSTANCING_COLOR
        k=instanceColor;
        #endif
        p=modelMatrix*p;w=p.xyz;n=normalize(mat3(modelMatrix)*m);vec4 v=viewMatrix*p;d=-v.z;gl_Position=projectionMatrix*v;}`,
      fragmentShader: `${FOG}varying vec3 n,w,k;varying float d;void main(){vec3 N=normalize(n);float l=.62+.34*N.y+.2*abs(N.x)-.14*N.z;float ao=mix(.72,1.,smoothstep(0.,2.2,w.y));vec3 c=k.r>2.?vec3(1.):k*l*ao;gl_FragColor=vec4(haze(c,w,d),1.);}` });
    const floorM = new T.ShaderMaterial({ uniforms: U,
      vertexShader: `varying vec3 w;varying float d;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;vec4 v=viewMatrix*p;d=-v.z;gl_Position=projectionMatrix*v;}`,
      fragmentShader: `${FOG}varying vec3 w;varying float d;float h(vec2 p){p=fract(p*vec2(123.3,456.2));p+=dot(p,p+45.3);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        float ln(float a,float b,float r){return smoothstep(r+fwidth(a),r,abs(a-b));}
        void main(){float g=n(w.xz*.5)*.6+n(w.xz*2.3)*.4;vec3 c=vec3(.60,.625,.635)*(.9+.16*g);
          float j=max(ln(mod(w.x+3.,6.),3.,.02),ln(mod(w.z,8.),4.,.02));c*=1.-.22*j;
          float sk=smoothstep(2.6,.6,abs(abs(w.x)-5.4))*smoothstep(3.4,1.6,abs(mod(w.z,8.)-4.));c+=sk*.17*(.7+.5*g);
          float lane=max(ln(w.x,-3.4,.075),ln(w.x,3.4,.075));c=mix(c,vec3(.13,.22,.5),lane*.8);
          gl_FragColor=vec4(haze(c,w,d*.92),1.);}` });
    /* every steel member is one instanced box */
    const M = [], C = [], O = new T.Object3D(); let rs = 7; const rnd = () => { rs = (rs * 16807) % 2147483647; return rs / 2147483647; };
    const put = (x, y, z, w, h, d, c, rz = 0) => { O.position.set(x, y, z); O.rotation.set(0, 0, rz); O.scale.set(w, h, d); O.updateMatrix(); M.push(O.matrix.clone()); C.push(col(c)); };
    const bar = (x1, y1, x2, y2, z, t, c) => { const dx = x2 - x1, dy = y2 - y1; put((x1 + x2) / 2, (y1 + y2) / 2, z, Math.hypot(dx, dy), t, t, c, Math.atan2(dy, dx)); };
    const ST = 0x5F6C75, DK = 0x49555D, W = 13, NB = 19, BAY = 8, EV = 13, RG = 16.4;
    for (let b = 0; b < NB; b++) { const z = -b * BAY - 5;
      for (const x of [-W, W]) { put(x, EV / 2, z - .2, .5, EV, .06, ST); put(x, EV / 2, z + .2, .5, EV, .06, ST); put(x, EV / 2, z, .07, EV, .36, DK); put(x - Math.sign(x) * .55, 9.4, z, 1, .5, .4, ST); put(x, .2, z, .9, .4, .8, DK); }
      bar(-W, EV, W, EV, z, .2, ST); bar(-W, EV + .5, 0, RG, z, .2, ST); bar(W, EV + .5, 0, RG, z, .2, ST);
      for (let i = 0; i < 6; i++) for (const m of [-1, 1]) { const x0 = m * W * (1 - i / 6), x1 = m * W * (1 - (i + 1) / 6), ty = x => EV + .5 + (RG - EV - .5) * (1 - Math.abs(x) / W); bar(x1, EV, x1, ty(x1), z, .09, DK); bar(x0, ty(x0), x1, EV, z, .09, DK); }
      for (let i = 0; i <= 5; i++) for (const m of [-1, 1]) { const x = m * W * i / 5; if (!i && m < 0) continue; put(x, EV + .72 + (RG - EV - .5) * (1 - i / 5), z - BAY / 2, .12, .16, BAY, DK); }
      const sl = Math.atan2(RG - EV - .5, W); for (const m of [-1, 1]) { put(m * W / 2, (EV + RG) / 2 + .62, z - BAY / 2, W * 1.04, .06, BAY, 0x98A3A9, -m * sl); put(m * 5.4, RG - (RG - EV - .5) * 5.4 / W + .26, z - BAY / 2, 3, .05, 5.2, 0xFFFFFF, -m * sl); C[C.length - 1].setRGB(3, 3, 3); }
      for (const x of [-W - .3, W + .3]) { put(x, 3.6, z - BAY / 2, .1, 7.2, BAY, 0x7F8B92); put(x, 10.2, z - BAY / 2, .06, 4.8, BAY, 0xFFFFFF); C[C.length - 1].setRGB(3, 3, 3); for (let i = 1; i < 4; i++) put(x - Math.sign(x) * .06, 10.2, z - i * 2, .08, 4.8, .1, DK); put(x - Math.sign(x) * .06, 10.2, z - BAY / 2, .08, .1, BAY, DK); }
      for (const x of [-7.6, 7.6]) put(x, EV - 1.1, z - 4, .7, .34, .7, 0x3C464D);
      /* what is on the floor: crates, plate stacks, machine beds */
      for (const m of [-1, 1]) { const r = rnd(), x = m * (7.2 + rnd() * 2); if (r < .34) { put(x, .75, z - 3, 2.6, 1.5, 3.4, 0x7C878D); put(x + .3, 1.9, z - 3.4, 1.3, .9, 1.7, 0x66727A); put(x - .7, 1.62, z - 2, .5, .25, .5, 0x1C3277); } else if (r < .68) for (let i = 0; i < 5; i++) put(x + (rnd() - .5) * .3, .16 + i * .24, z - 3, 2.5, .13, 4 + rnd(), i % 2 ? 0x8D979C : 0x6E7A81); else { for (let i = 0; i < 3; i++) for (let j = 0; j < 2 - (i === 2); j++) put(x - .9 + i * 1.15, .55 + j * 1.05, z - 3 + (rnd() - .5), 1, 1, 1.1, 0xA08C74); } } }
    for (const x of [-W + 1.1, W - 1.1]) { put(x, 9.95, -NB * BAY / 2, .3, .8, NB * BAY + 10, ST); put(x, 10.42, -NB * BAY / 2, .12, .12, NB * BAY + 10, DK); }
    const EZ = -NB * BAY - 3; for (const m of [-1, 1]) put(m * 10.6, 8, EZ, 6.4, 18, .4, 0x7F8B92); put(0, 14.6, EZ, 15, 6, .4, 0x7F8B92);
    if (!end) { for (const x of [-7, -2.42, 2.42, 7]) put(x, 7, 0, .11, 9, .16, 0x2A3137); put(0, 5.05, 0, 16, .12, .2, 0x2A3137); }
    const inst = (m, c, geo = new T.BoxGeometry(1, 1, 1)) => { const i = new T.InstancedMesh(geo, mat, m.length); m.forEach((x, k) => { i.setMatrixAt(k, x); i.setColorAt(k, c[k]); }); i.frustumCulled = false; return i; };
    sc.add(inst(M, C)); const fl = new T.Mesh(new T.PlaneGeometry(60, 340), floorM); fl.rotation.x = -Math.PI / 2; fl.position.z = -150; sc.add(fl);
    /* steel coils along the lanes */
    { const m = [], c = []; for (let i = 0; i < 16; i++) { O.position.set((i % 2 ? 1 : -1) * 4.9, .8, -14 - i * 8.6 - rnd() * 3); O.rotation.set(0, 0, Math.PI / 2); O.scale.set(.8, 1.3, .8); O.updateMatrix(); m.push(O.matrix.clone()); c.push(col(0x87939A)); O.scale.set(.32, 1.34, .32); O.updateMatrix(); m.push(O.matrix.clone()); c.push(col(0x2F383E)); } sc.add(inst(m, c, new T.CylinderGeometry(1, 1, 1, 36))); }
    /* bridge crane */
    const group = list => { const m0 = M.length; list(); const m = M.splice(m0), c = C.splice(m0), i = inst(m, c), g = new T.Group(); g.add(i); sc.add(g); return g; };
    const OR = 0x1C3277, crane = group(() => { put(0, 11.1, -.9, 24, 1, .5, OR); put(0, 11.1, .9, 24, 1, .5, OR); for (const x of [-11.9, 11.9]) put(x, 10.8, 0, .6, .6, 3.4, 0x3C464D); });
    const trolley = group(() => { put(0, 11.8, 0, 2, .7, 2.4, 0x3C464D); for (const x of [-.22, .22]) put(x, 9.4, 0, .05, 4.4, .05, 0x3C464D); put(0, 7.1, 0, .8, .7, .5, OR); put(0, 6.5, 0, .12, .7, .12, 0x2F383E); put(0, 5.9, 0, 3.2, .18, .3, 0x3C464D); });
    /* the far doors */
    const doors = end ? [-1, 1].map(m => { const g = group(() => { put(0, 5.8, 0, 7.5, 11.6, .24, 0x74818A); for (let i = 0; i < 6; i++) put(-3.1 + i * 1.24, 5.8, .16, .09, 11.6, .1, 0x5F6C75); for (const y of [1, 5.8, 10.6]) put(0, y, .2, 7.5, .22, .12, 0x5F6C75); }); g.position.z = EZ + .5; g.userData.m = m; return g; }) : [];
    if (end) { const sun = new T.Mesh(new T.PlaneGeometry(60, 40), new T.MeshBasicMaterial({ color: 0xffffff })); sun.position.set(0, 10, EZ - 6); sc.add(sun); }
    s.r.setClearColor(0xE9ECED, 1);
    const st = { p: 0, k: null }, cu = { p: 0 }, m = { x: 0, y: 0, a: 0, b: 0 }; addEventListener("pointermove", e => { m.x = e.clientX / innerWidth - .5; m.y = e.clientY / innerHeight - .5; }, { passive: true });
    s.resize = () => { cam.aspect = s.W / s.H; cam.updateProjectionMatrix(); }; const ratio = () => Math.min(1.5, window.TIER ? TIER.dpr : 1.5, devicePixelRatio || 1); s.fit(ratio); addEventListener("resize", () => { s.fit(ratio); s.kick(); });
    s.draw = (t, dt) => {
      cu.p += (st.p - cu.p) * (reduce ? 1 : Math.min(1, dt * 6)); m.a += (m.x - m.a) * .04; m.b += (m.y - m.b) * .04; const p = cu.p; U.uT.value = t;
      if (end) { cam.position.set(m.a * 1.6, 2.1 - m.b * .5, EZ + 46 - p * 9); cam.lookAt(m.a * .8, 6.4, EZ); doors.forEach(g => { g.position.x = g.userData.m * (3.7 + 6.6 * p); }); crane.position.z = EZ + 21 + Math.sin(t * .09) * 5; }
      else { const z = mix(5.4, -78, p * p * (3 - 2 * p)); cam.position.set(m.a * .7, 6.6 - m.b * .3 - p * 1.4, z); cam.lookAt(m.a * 2.4, 6.3 - p * .6, z - 20); crane.position.z = z - 40 + Math.sin(t * .1) * 9; }
      trolley.position.set(Math.sin(t * .13) * 6 + (end ? 5 : 0), 0, crane.position.z); s.r.render(sc, cam);
    };
    s.kick();
    return { set(v) { Object.assign(st, v); if (reduce) s.kick(); } };
  };

  GL.kit = kit;

  /* =======================================================
     TRANSFORMER: hidden-line drawing, live projections
     ======================================================= */
  GL.transformer = function (canvas, o) {
    const K = kit(canvas, { line: 0xCFE0FF, hot: 0x8EA4EC, fill: 0x0A1238, wood: 0x0A1238, lit: [.55, .95, .028, 0] }); if (!K) return null;
    const { s, R, sc, g, cam, U, parts, open, add, circle, box, cyl, build, spin, fit, at } = K;

    /* tank, fins, base */
    const tank = open(-2.25);
    { const sh = new T.Shape([[-1.7, -.8], [1.7, -.8], [1.7, .8], [-1.7, .8]].map(p => new T.Vector2(...p))); sh.holes.push(new T.Path([[-1.62, -.72], [1.62, -.72], [1.62, .72], [-1.62, .72]].map(p => new T.Vector2(...p)))); const w = ext(sh, 2.05); w.rotateX(-Math.PI / 2); add(w, 0, .25, 0); add(box(3.24, .06, 1.44), 0, .3, 0);
      const rim = new T.Shape([[-1.82, -.92], [1.82, -.92], [1.82, .92], [-1.82, .92]].map(p => new T.Vector2(...p))); rim.holes.push(new T.Path([[-1.62, -.72], [1.62, -.72], [1.62, .72], [-1.62, .72]].map(p => new T.Vector2(...p)))); const rg = ext(rim, .07); rg.rotateX(-Math.PI / 2); add(rg, 0, 2.3, 0);
      for (let i = 0; i < 16; i++) for (const z of [1, -1]) add(box(.045, 1.55, .34), -1.5 + i * .2, 1.3, z * .98); for (let i = 0; i < 7; i++) for (const x of [1, -1]) add(box(.34, 1.55, .045), x * 1.88, 1.3, -.6 + i * .2);
      for (const z of [.55, -.55]) { add(box(3.7, .16, .16), 0, .12, z); for (const x of [-1.45, 1.45]) add(cyl(.13, .1, 28), x, .0, z + Math.sign(z) * .14, { rx: Math.PI / 2, curve: 1 }); }
      add(cyl(.07, .22, 20), 1.35, .42, .92, { rx: Math.PI / 2, curve: 1 }); }
    /* core and windings */
    const core = open(0);
    { for (let k = 0; k < 6; k++) { const z = -.2 + k * .08, e = k === 0 || k === 5 ? .06 : 0; add(box(2.78 - e, .34 - e / 2, .078), 0, .62, z); add(box(2.78 - e, .34 - e / 2, .078), 0, 2.06, z); for (const x of [-1, 0, 1]) add(box(.36 - e, 1.12, .078), x * 1.02, 1.34, z); }
      for (const z of [.27, -.27]) { add(box(2.9, .1, .05), 0, .62, z); add(box(2.9, .1, .05), 0, 2.06, z); }
      for (const x of [-1.02, 0, 1.02]) { add(cyl(.34, 1.06, 48), x, 1.34, 0, { curve: 1, hot: 1 }); add(cyl(.46, .92, 56), x, 1.34, 0, { curve: 1, hot: 1 }); for (let i = 1; i < 14; i++) circle(.462, x, .88 + i * .0657, 0, 1); circle(.38, x, 1.802, 0, 1); circle(.42, x, 1.802, 0, 1); } }
    /* lid with bolts, lugs and leads */
    const lid = open(1.05);
    { add(box(3.66, .08, 1.86), 0, 2.42, 0); for (let i = 0; i < 12; i++) for (const z of [.85, -.85]) add(cyl(.035, .06, 6), -1.68 + i * .3055, 2.49, z); for (let i = 1; i < 6; i++) for (const x of [1.75, -1.75]) add(cyl(.035, .06, 6), x, 2.49, -.85 + i * .283);
      for (const x of [-1.5, 1.5]) add(new T.TorusGeometry(.1, .025, 8, 20, Math.PI), x, 2.46, -.55, { curve: 1, noLine: 1 }); add(cyl(.05, .3, 16), -1.45, 2.6, .5, { curve: 1 }); add(cyl(.09, .05, 20), -1.45, 2.77, .5, { curve: 1 }); }
    /* bushings */
    const bush = open(1.75), shed = (n, r, h) => { const p = [[0, 0], [r * .8, 0], [r * .8, .06]]; for (let i = 0; i < n; i++) { const y = .08 + i * h, k = 1 - i * .045; p.push([r * .42, y], [r * k, y + h * .42], [r * k, y + h * .52], [r * .42, y + h * .72]); } const t = .08 + n * h; p.push([r * .3, t], [r * .3, t + .05], [0, t + .05]); return new T.LatheGeometry(p.map(a => new T.Vector2(...a)), 40); };
    for (const x of [-1.05, -.25, .55]) { add(shed(7, .2, .125), x, 2.46, .38, { curve: 1, th: 24 }); add(cyl(.035, .26, 12), x, 3.55, .38, { curve: 1 }); add(cyl(.06, .03, 12), x, 3.6, .38); add(cyl(.025, .5, 10), x, 2.24, .38, { hot: 1, noLine: 1, curve: 1 }); }
    for (let i = 0; i < 4; i++) { const x = -1.15 + i * .55; add(shed(3, .13, .1), x, 2.46, -.42, { curve: 1, th: 24 }); add(box(.07, .2, .03), x, 2.97, -.42); }
    /* conservator */
    const cons = open(1.75);
    { add(cyl(.36, 1.7, 56), 1.42, 3.3, -.05, { rx: Math.PI / 2, curve: 1 }); for (const z of [.86, -.96]) add(cyl(.39, .05, 56), 1.42, 3.3, z, { rx: Math.PI / 2, curve: 1 }); add(cyl(.11, .06, 28), 1.42, 3.36, .92, { rx: Math.PI / 2, curve: 1 }); for (const z of [.5, -.6]) { add(box(.09, .55, .07), 1.2, 2.72, z); add(box(.09, .55, .07), 1.64, 2.72, z); }
      add(cyl(.05, .52, 16), 1.42, 2.72, -.05, { curve: 1 }); add(box(.2, .15, .15), 1.42, 2.72, -.05); add(cyl(.03, .7, 12), 1.86, 2.95, .7, { curve: 1 }); add(cyl(.09, .3, 24), 1.86, 2.5, .7, { curve: 1, hot: 1 }); }

    build();
    const ANCH = [[cons, 1.42, 3.42, .82], [bush, .55, 3.2, .52], [lid, 1.6, 2.42, .93], [core, 1.42, 1.4, .3], [core, 1.38, .62, .25], [tank, 1.7, 1.2, 1.12]];

    const st = { draw: 0, ex: 0 }, cu = { draw: 0, ex: 0 }; let mob = false; fit(m => { mob = m; });
    const orth = [0, 1, 2].map(() => new T.OrthographicCamera(-1, 1, 1, -1, .1, 60)), dirs = [[0, 1.5, 20], [20, 1.5, 0], [0, 20, .001]];
    s.draw = (t, dt) => {
      const e = reduce ? 1 : Math.min(1, dt * 7); cu.draw += (st.draw - cu.draw) * e; cu.ex += (st.ex - cu.ex) * e; spin.step();
      const x = cu.ex; parts.forEach(p => { p.g.position.y = p.ey * x; }); U.uY.value = cu.draw > .985 ? 99 : mix(-.4, 4.2, cu.draw);
      const vh = Math.max(mix(5.6, 9.6, x), (mob ? mix(5.2, 6.7, x) : 6.2) / cam.aspect), D = vh / (2 * Math.tan(11 * Math.PI / 180)), cy = mix(1.85, 1.62, x), el = mix(.3, .2, x);
      g.rotation.y = -.62 + (reduce ? 0 : Math.sin(t * .22) * .13) + spin.u + (1 - cu.draw) * -1.1; g.updateMatrixWorld(true);
      cam.position.set(0, cy + Math.sin(el) * D, Math.cos(el) * D); cam.lookAt(0, cy, 0); cam.setViewOffset(s.W, s.H, mob ? s.W * mix(.06, .13, x) : -s.W * mix(.085, .035, x), mob ? -s.H * mix(.07, .055, x) : 0, s.W, s.H); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
      R.setScissorTest(false); R.setViewport(0, 0, s.W, s.H); R.clear(); U.uF.value = 1; R.render(sc, cam);
      if (o.onFrame) o.onFrame(at(ANCH, x), s.W, s.H, x);
      if (!mob && o.views) { const cb = canvas.getBoundingClientRect(), ry = g.rotation.y; g.rotation.y = 0; g.updateMatrixWorld(true); R.setScissorTest(true); U.uF.value = 1.6;
        o.views.forEach((el2, i) => { const b = el2.getBoundingClientRect(); if (!b.width) return; const X = b.left - cb.left, Y = cb.bottom - b.bottom, c = orth[i], hh = i === 2 ? 3.3 : mix(2.9, 5, x), as = b.width / b.height, y0 = i === 2 ? 0 : cy; c.left = -hh * as; c.right = hh * as; c.top = hh * .84; c.bottom = -hh * 1.16; c.updateProjectionMatrix(); c.position.set(dirs[i][0], i === 2 ? 20 : y0, dirs[i][2]); c.lookAt(0, y0, 0); c.updateMatrixWorld(); R.setViewport(X, Y, b.width, b.height); R.setScissor(X, Y, b.width, b.height); R.clearDepth(); R.render(sc, c); });
        g.rotation.y = ry; R.setScissorTest(false); }
    };
    s.kick();
    return { set(v) { Object.assign(st, v); if (reduce) s.kick(); } };
  };
})();
