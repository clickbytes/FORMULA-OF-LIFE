// FORMULA-OF-LIFE 3D scene. Plain WebGL2, no dependencies, opens from file://.
// Model: every microsite runs the I-0001 test model with saturation (I-0002), as discrete units:
//   pool  --(supply J, drive on)-->  pool  --(assembly u, drive on)-->  heritable unit
//   unit  --(production r * g)-->  new unit with probability q (thread to its parent), else an error copy
//   all units and copies decay with lifetime tau; pool decays with tauP; influx I brings old units (until closure)
//   g = max(0, 1 - (units + copies) / K); q = (1 - 2^-m)^k (D-0005); R_site = r_site * q * tau.
// Model defaults come from window.FOL (data.js); slider ranges are display choices.
(function () {
  "use strict";
  const F = window.FOL, T0 = F.model.true, K0 = F.model.k_true;
  const $ = (id) => document.getElementById(id);
  const G = 8, NS = G * G, DT = 0.1, T_END = 120, SNAP = 0.5;

  /* ---------------- parameters ---------------- */
  const P = {
    meanLogR: { label: "mean log10 R over sites", min: -1, max: 0.6, step: 0.01, value: -0.1 },
    spread: { label: "spread of log10 R (dex)", min: 0, max: 1.2, step: 0.01, value: 0.3 },
    k: { label: "essential kinds k", min: 1, max: 30, step: 1, value: 5 },
    m: { label: "copies of each kind m", min: 1, max: 12, step: 1, value: 6 },
    K: { label: "capacity K per site", min: 10, max: 80, step: 1, value: K0 },
    I: { label: "influx of old units I", min: 0, max: 0.3, step: 0.01, value: T0.I },
    J: { label: "supply J", min: 0, max: 3, step: 0.05, value: T0.J },
  };
  const state = { t: 0, cut: null, close: null, playing: false, seed: 20261207 };
  const form = $("params");
  for (const key in P) {
    const p = P[key];
    const row = document.createElement("label");
    row.className = "ctl";
    const name = document.createElement("span");
    name.textContent = p.label;
    const input = Object.assign(document.createElement("input"), { type: "range", min: p.min, max: p.max, step: p.step, value: p.value });
    const out = document.createElement("output");
    out.textContent = p.value;
    input.addEventListener("input", () => { p.value = +input.value; out.textContent = p.value; schedule(); });
    row.append(name, input, out);
    form.appendChild(row);
  }

  /* ---------------- random numbers ---------------- */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function normal(rng) {
    const u = Math.max(rng(), 1e-12), v = rng();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  function poisson(rng, mean) {
    const L = Math.exp(-mean);
    let k = 0, p = 1;
    do { k++; p *= rng(); } while (p > L);
    return k - 1;
  }

  /* ---------------- simulation ---------------- */
  // Particle record in snapshots: site, type (0 pool, 1 unit, 2 copy), birth, id, parent id (-1 none), influx (0/1)
  const REC = 6;
  let sites = [], snaps = [];

  function simulate() {
    const rng = mulberry32(state.seed);
    const q = Math.pow(1 - Math.pow(2, -P.m.value), P.k.value);
    const tau = T0.tau;
    sites = [];
    for (let s = 0; s < NS; s++) {
      const z = normal(rng);
      const logR = P.meanLogR.value + P.spread.value * z;
      const R = Math.pow(10, logR);
      sites.push({ z, logR, R, r: R / (q * tau), parts: [] });
    }
    let nextId = 1;
    snaps = [];
    const steps = Math.round(T_END / DT), every = Math.round(SNAP / DT);
    const pk = (rate) => 1 - Math.exp(-rate * DT);
    for (let step = 0; step <= steps; step++) {
      const t = step * DT;
      if (step % every === 0) snaps.push(snapshot(t));
      const drive = state.cut === null || t < state.cut ? 1 : 0;
      const open = state.close === null || t < state.close ? 1 : 0;
      for (const site of sites) {
        const born = [];
        let units = 0, copies = 0;
        for (const p of site.parts) { if (p.type === 1) units++; else if (p.type === 2) copies++; }
        const g = Math.max(0, 1 - (units + copies) / P.K.value);
        const keep = [];
        for (const p of site.parts) {
          if (p.type === 0) {
            if (rng() < pk(1 / T0.tauP)) continue;                       // pool decays
            if (drive && rng() < pk(T0.u)) { p.type = 1; p.birth = t; } // assembles into a heritable unit
            keep.push(p);
          } else {
            if (rng() < pk(1 / tau)) continue;                           // unit or copy decays
            if (p.type === 1 && rng() < pk(site.r * g)) {
              const kept = rng() < q;
              born.push({ id: nextId++, type: kept ? 1 : 2, birth: t, parent: p.id, influx: 0 });
            }
            keep.push(p);
          }
        }
        if (drive) for (let n = poisson(rng, P.J.value * DT); n > 0; n--) keep.push({ id: nextId++, type: 0, birth: t, parent: -1, influx: 0 });
        if (open) for (let n = poisson(rng, P.I.value * DT); n > 0; n--)
          keep.push({ id: nextId++, type: 1, birth: t - 20 - 60 * rng(), parent: -1, influx: 1 });   // arrives already old
        site.parts = keep.concat(born);
      }
    }
  }

  function snapshot(t) {
    let n = 0;
    for (const s of sites) n += s.parts.length;
    const a = new Float32Array(n * REC);
    let i = 0;
    sites.forEach((s, si) => {
      for (const p of s.parts) {
        a[i++] = si; a[i++] = p.type; a[i++] = p.birth; a[i++] = p.id; a[i++] = p.parent; a[i++] = p.influx;
      }
    });
    return { t, a, n };
  }

  /* ---------------- readouts ---------------- */
  function phi(x) {   // standard normal CDF (Abramowitz-Stegun 7.1.26 via erf)
    const s = x < 0 ? -1 : 1, z = Math.abs(x) / Math.SQRT2, tt = 1 / (1 + 0.3275911 * z);
    const y = 1 - (((((1.061405429 * tt - 1.453152027) * tt) + 1.421413741) * tt - 0.284496736) * tt + 0.254829592) * tt * Math.exp(-z * z);
    return 0.5 * (1 + s * y);
  }
  function readout(snap) {
    const q = Math.pow(1 - Math.pow(2, -P.m.value), P.k.value);
    const above = sites.filter((s) => s.R > 1);
    const predicted = P.spread.value > 0 ? phi(P.meanLogR.value / P.spread.value) : (P.meanLogR.value > 0 ? 1 : 0);
    const estab = above.length ? above.reduce((a, s) => a + (1 - 1 / s.R), 0) / above.length : 0;
    const per = sites.map(() => ({ u: 0, c: 0, p: 0 }));
    for (let i = 0; i < snap.n; i++) {
      const s = snap.a[i * REC], ty = snap.a[i * REC + 1];
      if (ty === 0) per[s].p++; else if (ty === 1) per[s].u++; else per[s].c++;
    }
    const holding = per.filter((x) => x.u > 0).length;
    const holdAbove = sites.filter((s, i) => s.R > 1 && per[i].u > 0).length;
    const holdBelow = sites.filter((s, i) => s.R <= 1 && per[i].u > 0).length;
    const rows = [
      ["fidelity q = (1 − 2⁻ᵐ)ᵏ", q.toFixed(3)],
      ["sites with R > 1", `${above.length} of ${NS}`],
      ["share predicted, Φ(mean/spread)", (predicted * 100).toFixed(1) + " %"],
      ["establishment, mean 1 − 1/R above", (estab * 100).toFixed(1) + " %"],
      ["pool · units · copies now", `${per.reduce((a, x) => a + x.p, 0)} · ${per.reduce((a, x) => a + x.u, 0)} · ${per.reduce((a, x) => a + x.c, 0)}`],
      ["sites holding units now", `${holding} (R>1: ${holdAbove}, R≤1: ${holdBelow})`],
    ];
    const dl = $("readout");
    dl.replaceChildren();
    for (const [k, v] of rows) {
      const dt = document.createElement("dt"); dt.textContent = k;
      const dd = document.createElement("dd"); dd.textContent = v;
      dl.append(dt, dd);
    }
    const ev = [];
    if (state.cut !== null) ev.push(`drive cut at t = ${state.cut}`);
    if (state.close !== null) ev.push(`closed to influx at t = ${state.close}`);
    $("events").textContent = ev.length ? ev.join(" · ") : "drive on, open to influx";
  }

  /* ---------------- trace: units over time, above against below threshold ---------------- */
  let traceData = null;
  function buildTrace() {
    traceData = snaps.map((snap) => {
      let up = 0, down = 0;
      for (let i = 0; i < snap.n; i++) {
        if (snap.a[i * REC + 1] !== 1) continue;
        if (sites[snap.a[i * REC]].R > 1) up++; else down++;
      }
      return [snap.t, up, down];
    });
  }
  function drawTrace() {
    const cv = $("trace"), c = cv.getContext("2d"), W = cv.width, H = cv.height;
    c.clearRect(0, 0, W, H);
    const max = Math.max(1, ...traceData.map((d) => Math.max(d[1], d[2])));
    const x = (t) => 6 + (t / T_END) * (W - 12), y = (v) => H - 8 - (v / max) * (H - 18);
    const mark = (t, col) => { if (t === null) return; c.strokeStyle = col; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(x(t), 4); c.lineTo(x(t), H - 4); c.stroke(); c.setLineDash([]); };
    mark(state.cut, "#c8ccd4");
    mark(state.close, "#8a93a3");
    for (const [k, col] of [[1, "#e0a43a"], [2, "#4f8fd6"]]) {
      c.strokeStyle = col; c.lineWidth = 2; c.beginPath();
      traceData.forEach((d, i) => (i ? c.lineTo(x(d[0]), y(d[k])) : c.moveTo(x(d[0]), y(d[k]))));
      c.stroke();
    }
    c.fillStyle = "#ffffff"; c.fillRect(x(state.t) - 1, 4, 2, H - 8);
    c.fillStyle = "#8a93a3"; c.font = "10px system-ui"; c.fillText(String(max), 8, 12);
  }

  /* ---------------- WebGL ---------------- */
  const canvas = $("gl");
  const gl = canvas.getContext("webgl2", { antialias: true });
  if (!gl) { $("nogl").hidden = false; return; }

  function shader(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  function program(vs, fs) {
    const p = gl.createProgram();
    gl.attachShader(p, shader(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, shader(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    return p;
  }
  const progPts = program(`#version 300 es
    in vec3 pos; in vec4 col; in float size; uniform mat4 mvp; uniform float scale; out vec4 vcol;
    void main() { gl_Position = mvp * vec4(pos, 1.0); gl_PointSize = size * scale / gl_Position.w; vcol = col; }`,
  `#version 300 es
    precision mediump float; in vec4 vcol; out vec4 o;
    void main() { vec2 d = gl_PointCoord - 0.5; float r = dot(d, d); if (r > 0.25) discard;
      float shade = 0.55 + 0.45 * (1.0 - r * 4.0); o = vec4(vcol.rgb * shade, vcol.a); }`);
  const progFlat = program(`#version 300 es
    in vec3 pos; in vec4 col; uniform mat4 mvp; out vec4 vcol;
    void main() { gl_Position = mvp * vec4(pos, 1.0); vcol = col; }`,
  `#version 300 es
    precision mediump float; in vec4 vcol; out vec4 o; void main() { o = vcol; }`);

  function buffers(prog) {
    const vao = gl.createVertexArray(), b = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    const stride = prog === progPts ? 8 : 7;
    const attr = (name, n, off) => {
      const loc = gl.getAttribLocation(prog, name);
      if (loc < 0) return;
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, n, gl.FLOAT, false, stride * 4, off * 4);
    };
    attr("pos", 3, 0); attr("col", 4, 3);
    if (prog === progPts) attr("size", 1, 7);
    gl.bindVertexArray(null);
    return { vao, b, count: 0, stride };
  }
  const bPts = buffers(progPts), bTiles = buffers(progFlat), bLines = buffers(progFlat);
  function upload(buf, data) { gl.bindBuffer(gl.ARRAY_BUFFER, buf.b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); buf.count = data.length / buf.stride; }

  /* geometry helpers */
  const S = 1.6, HALF = 0.6, LAYER_Y = [0.3, 2.5, 5.0];
  const centre = (si) => [((si % G) - (G - 1) / 2) * S, (Math.floor(si / G) - (G - 1) / 2) * S];
  function hash(n) { let x = Math.imul(n | 0, 0x9E3779B1) ^ 0x85EBCA6B; x = Math.imul(x ^ (x >>> 13), 0xC2B2AE35); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; }
  function position(si, type, id) {
    const [cx, cz] = centre(si);
    return [cx + (hash(id) - 0.5) * 1.0, LAYER_Y[type] + (hash(id * 7 + 3) - 0.5) * (type === 0 ? 0.3 : type === 1 ? 1.6 : 0.8), cz + (hash(id * 13 + 5) - 0.5) * 1.0];
  }
  const VIRIDIS = [[0.993, 0.906, 0.144], [0.478, 0.821, 0.318], [0.135, 0.659, 0.518], [0.191, 0.408, 0.556], [0.557, 0.357, 0.839]];
  function ageColour(age) {
    const x = Math.min(1, Math.max(0, Math.log10(age + 0.3) / 2));   // 0.3 .. 100 time units
    const f = x * (VIRIDIS.length - 1), i = Math.min(VIRIDIS.length - 2, Math.floor(f)), w = f - i;
    return VIRIDIS[i].map((c, k) => c * (1 - w) + VIRIDIS[i + 1][k] * w);
  }

  function buildStatic() {
    const tiles = [], lines = [];
    sites.forEach((s, si) => {
      const [cx, cz] = centre(si);
      const w = Math.max(-1, Math.min(1, s.logR / 0.6));                 // below threshold blue, above amber
      const c = w < 0 ? [0.16, 0.24 + 0.2 * -w, 0.42 + 0.35 * -w] : [0.42 + 0.45 * w, 0.30 + 0.22 * w, 0.14];
      const quad = [[cx - HALF, 0, cz - HALF], [cx + HALF, 0, cz - HALF], [cx + HALF, 0, cz + HALF], [cx - HALF, 0, cz + HALF]];
      for (const k of [0, 1, 2, 0, 2, 3]) tiles.push(...quad[k], ...c, 1);
      if (s.R > 1) {
        const y = 0.02, h = HALF + 0.05;
        const ring = [[cx - h, y, cz - h], [cx + h, y, cz - h], [cx + h, y, cz + h], [cx - h, y, cz + h]];
        for (let k = 0; k < 4; k++) lines.push(...ring[k], 1, 0.82, 0.29, 1, ...ring[(k + 1) % 4], 1, 0.82, 0.29, 1);
      }
    });
    const ext = (G / 2) * S;
    for (const y of LAYER_Y) {
      const r = [[-ext, y, -ext], [ext, y, -ext], [ext, y, ext], [-ext, y, ext]];
      for (let k = 0; k < 4; k++) lines.push(...r[k], 0.4, 0.45, 0.55, 0.5, ...r[(k + 1) % 4], 0.4, 0.45, 0.55, 0.5);
    }
    upload(bTiles, new Float32Array(tiles));
    return lines;
  }
  let staticLines = [];

  function buildFrame(snap) {
    const pts = new Float32Array(snap.n * 8);
    const where = new Map();
    for (let i = 0; i < snap.n; i++) {
      const o = i * REC, si = snap.a[o], ty = snap.a[o + 1], birth = snap.a[o + 2], id = snap.a[o + 3], infl = snap.a[o + 5];
      const p = position(si, ty, id);
      if (ty === 1) where.set(id, p);
      let c = ageColour(Math.max(0, snap.t - birth));
      if (infl) c = c.map((v) => 0.35 * v + 0.65 * 0.62);
      if (ty === 2) c = c.map((v) => 0.55 * v);
      const size = ty === 0 ? 4 : ty === 1 ? 7.5 : 5;
      pts.set([p[0], p[1], p[2], c[0], c[1], c[2], 1, size], i * 8);
    }
    upload(bPts, pts);
    const lines = staticLines.slice();
    if (selected !== null) {
      const [cx, cz] = centre(selected), h = HALF + 0.12, y = 0.03;
      const r = [[cx - h, y, cz - h], [cx + h, y, cz - h], [cx + h, y, cz + h], [cx - h, y, cz + h]];
      for (let k = 0; k < 4; k++) lines.push(...r[k], 1, 1, 1, 1, ...r[(k + 1) % 4], 1, 1, 1, 1);
    }
    for (let i = 0; i < snap.n; i++) {
      const o = i * REC, parent = snap.a[o + 4], age = snap.t - snap.a[o + 2];
      if (parent < 0 || age > 6) continue;
      const a = where.get(parent);
      if (!a) continue;
      const b = position(snap.a[o], snap.a[o + 1], snap.a[o + 3]);
      const alpha = 0.7 * (1 - age / 6);
      lines.push(...a, 0.85, 0.92, 1, alpha, ...b, 0.85, 0.92, 1, alpha);
    }
    upload(bLines, new Float32Array(lines));
  }

  /* camera */
  const cam = { az: 0.75, el: 0.42, dist: 25, target: [0, 2.2, 0] };
  function mat4Persp(fovy, aspect, near, far) {
    const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    return [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0];
  }
  function mat4LookAt(eye, t, up) {
    const z = norm(sub(eye, t)), x = norm(cross(up, z)), y = cross(z, x);
    return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1];
  }
  function mul(a, b) {
    const o = new Array(16).fill(0);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
    return o;
  }
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

  let drag = null, moved = 0, lastMvp = null, selected = null;
  canvas.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; moved = 0; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => {
    if (!drag) return;
    moved += Math.abs(e.clientX - drag[0]) + Math.abs(e.clientY - drag[1]);
    cam.az -= (e.clientX - drag[0]) * 0.008;
    cam.el = Math.max(0.08, Math.min(1.45, cam.el + (e.clientY - drag[1]) * 0.006));
    drag = [e.clientX, e.clientY];
    draw();
  });
  canvas.addEventListener("pointerup", (e) => {
    drag = null;
    if (moved > 4 || !lastMvp) return;
    // pick the site whose floor centre projects nearest to the click
    const rect = canvas.getBoundingClientRect(), mx = e.clientX - rect.left, my = e.clientY - rect.top;
    let best = null, bestD = 40;
    sites.forEach((s, si) => {
      const [cx, cz] = centre(si), m = lastMvp;
      const X = m[0] * cx + m[8] * cz + m[12], Y = m[1] * cx + m[9] * cz + m[13], Wc = m[3] * cx + m[11] * cz + m[15];
      const sx = (X / Wc * 0.5 + 0.5) * rect.width, sy = (1 - (Y / Wc * 0.5 + 0.5)) * rect.height;
      const d = Math.hypot(sx - mx, sy - my);
      if (d < bestD) { bestD = d; best = si; }
    });
    selected = best;
    showTime();
  });
  function showSite() {
    const box = $("siteinfo");
    if (selected === null) { box.hidden = true; return; }
    const s = sites[selected], snap = snaps[Math.min(snaps.length - 1, Math.round(state.t / SNAP))];
    const ages = [];
    let units = 0, copies = 0, pool = 0, recent = 0, inf = 0;
    for (let i = 0; i < snap.n; i++) {
      const o = i * REC;
      if (snap.a[o] !== selected) continue;
      const ty = snap.a[o + 1];
      if (ty === 0) pool++; else if (ty === 2) copies++; else {
        units++; ages.push(snap.t - snap.a[o + 2]);
        if (snap.a[o + 4] >= 0 && snap.t - snap.a[o + 2] < 6) recent++;
        if (snap.a[o + 5]) inf++;
      }
    }
    box.replaceChildren();
    const x = Object.assign(document.createElement("button"), { className: "close", textContent: "×", type: "button" });
    x.addEventListener("click", () => { selected = null; showSite(); });
    const h = document.createElement("h3");
    h.textContent = `site ${selected % G + 1},${Math.floor(selected / G) + 1}: R = ${s.R.toFixed(2)}`;
    const p = document.createElement("div");
    p.textContent = `${s.R > 1 ? "above" : "below"} threshold · units ${units} (${inf} by influx) · copies ${copies} · pool ${pool} · births in the last 6: ${recent} · establishment ${s.R > 1 ? (100 * (1 - 1 / s.R)).toFixed(0) + " %" : "none"}`;
    const cv = Object.assign(document.createElement("canvas"), { width: 230, height: 70 });
    const c = cv.getContext("2d"), bins = new Array(12).fill(0);
    for (const a of ages) bins[Math.min(11, Math.floor(Math.log10(a + 1) / 2 * 12))]++;
    const mx = Math.max(1, ...bins);
    bins.forEach((b, i) => { c.fillStyle = "rgb(" + ageColour(Math.pow(10, (i + 0.5) / 6) - 1).map((v) => Math.round(v * 255)).join(",") + ")"; c.fillRect(i * 19 + 2, 60 - 52 * b / mx, 16, 52 * b / mx); });
    c.fillStyle = "#8a93a3"; c.font = "9px system-ui"; c.fillText("age of units: 0 → 100", 2, 69);
    box.append(x, h, p, cv);
    box.hidden = false;
  }
  canvas.addEventListener("wheel", (e) => { e.preventDefault(); cam.dist = Math.max(8, Math.min(45, cam.dist * (1 + Math.sign(e.deltaY) * 0.08))); draw(); }, { passive: false });

  function draw() {
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0.05, 0.063, 0.086, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    const eye = [cam.target[0] + cam.dist * Math.cos(cam.el) * Math.sin(cam.az), cam.target[1] + cam.dist * Math.sin(cam.el),
      cam.target[2] + cam.dist * Math.cos(cam.el) * Math.cos(cam.az)];
    const mvp = mul(mat4Persp(0.78, canvas.width / canvas.height, 0.1, 200), mat4LookAt(eye, cam.target, [0, 1, 0]));
    lastMvp = mvp;
    gl.useProgram(progFlat);
    gl.uniformMatrix4fv(gl.getUniformLocation(progFlat, "mvp"), false, new Float32Array(mvp));
    gl.bindVertexArray(bTiles.vao); gl.drawArrays(gl.TRIANGLES, 0, bTiles.count);
    gl.bindVertexArray(bLines.vao); gl.drawArrays(gl.LINES, 0, bLines.count);
    gl.useProgram(progPts);
    gl.uniformMatrix4fv(gl.getUniformLocation(progPts, "mvp"), false, new Float32Array(mvp));
    gl.uniform1f(gl.getUniformLocation(progPts, "scale"), canvas.height / 32);
    gl.bindVertexArray(bPts.vao); gl.drawArrays(gl.POINTS, 0, bPts.count);
    gl.bindVertexArray(null);
  }

  /* ---------------- wiring ---------------- */
  const slider = $("t");
  function showTime() {
    const snap = snaps[Math.min(snaps.length - 1, Math.round(state.t / SNAP))];
    $("t-out").textContent = state.t.toFixed(1);
    buildFrame(snap);
    readout(snap);
    drawTrace();
    if (selected !== null) showSite();
    draw();
  }
  function rebuild() { simulate(); buildTrace(); staticLines = buildStatic(); showTime(); }
  let timer = null;
  function schedule() { clearTimeout(timer); timer = setTimeout(rebuild, 120); }
  slider.addEventListener("input", () => { state.t = +slider.value; showTime(); });
  $("cut").addEventListener("click", () => { state.cut = state.t; rebuild(); });
  $("close").addEventListener("click", () => { state.close = state.t; rebuild(); });
  $("reset").addEventListener("click", () => { state.cut = null; state.close = null; state.t = 0; slider.value = 0; rebuild(); });
  $("play").addEventListener("click", () => {
    state.playing = !state.playing;
    $("play").textContent = state.playing ? "Pause" : "Play";
    if (state.playing) requestAnimationFrame(tick);
  });
  function tick() {
    if (!state.playing) return;
    state.t = Math.min(T_END, state.t + SNAP);
    slider.value = state.t;
    showTime();
    if (state.t >= T_END) { state.playing = false; $("play").textContent = "Play"; return; }
    setTimeout(() => requestAnimationFrame(tick), 60);
  }
  window.addEventListener("resize", draw);
  // a deep link such as scene.html#t=60&cut=30&close=30 opens a given moment
  for (const kv of location.hash.slice(1).split("&")) {
    const [k, v] = kv.split("=");
    if (k === "t") state.t = +v;
    if (k === "cut") state.cut = +v;
    if (k === "close") state.close = +v;
    if (k === "site") selected = Math.max(0, Math.min(NS - 1, +v));
  }
  slider.value = state.t;
  rebuild();
  window.SCENE = { sites: () => sites, snaps: () => snaps, state };
})();
