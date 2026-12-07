// FORMULA-OF-LIFE: Enceladus, schematic. The vents run the model of the 3D scene (spark-model.js) with the Enceladus
// preset from data.js; the plume's export is counted by the model; the E ring and the moons are a bookkeeping of that
// export with the measured escape fraction and free parameters, each flagged. Plain WebGL2 through gl-util.js.
(function () {
  "use strict";
  const F = window.FOL, M = window.SPARK, U = window.GLU, $ = (id) => document.getElementById(id);
  const REC = M.REC, NS = M.NS;
  const pre = F.presets.find((x) => x.id === "enceladus");
  const p = M.defaults(F);
  // vents run without a drive cut or closure: hydrothermal supply is continuous over the run
  Object.assign(p, { scenario: "env", env: JSON.parse(JSON.stringify(pre)), mig: 0, I: 0, meanLogR: 0.2, cut: null, close: null });
  p.env.branch = "B"; p.env.pH = pre.branches.B.pH; p.env.export_per_day = 0.01;
  const state = { t: 0, playing: false, view: "moon", efficiency: 0.01, grainYears: 50 };
  const ESCAPE = 0.09;   // share of plume solids that reach the E ring (Ingersoll & Ewald 2011; measured plus model)
  let res = null, series = null;
  const RNA = new Set(["RNA ligase", "RNA polymerase", "RNA network", "nonenzymatic", "reference from life"]);
  let assumedTau = 10;

  /* ---------- controls ---------- */
  const opt = (v, t) => Object.assign(document.createElement("option"), { value: v, textContent: t });
  const msel = $("material");
  msel.appendChild(opt("", "abstract unit: R and the lifetime are assumptions"));
  for (const m of F.materials) if (/^exponential/.test(m.form)) msel.appendChild(opt(m.id, m.name));
  const material = () => F.materials.find((m) => m.id === msel.value) || null;
  function applyMaterial() {
    const mat = material();
    p.qOverride = null; p.tauLaw = "none"; p.ref = { T_C: 25, pH: 7, Mg10: false }; p.tauRefDays = assumedTau;
    if (mat) {
      if (mat.q.per_copy != null) p.qOverride = mat.q.per_copy;
      else if (mat.q.per_site != null && mat.length_nt) p.qOverride = Math.pow(mat.q.per_site, mat.length_nt);
      if (RNA.has(mat.group)) p.tauLaw = "rna";
      if (mat.tau.half_life_days) { p.tauRefDays = mat.tau.half_life_days / Math.LN2; p.ref = { T_C: mat.tau.T_C, pH: mat.tau.pH, Mg10: (mat.tau.Mg_mM || 0) >= 5 }; }
      if (mat.logR) setSlider("meanLogR", mat.logR.value);
    }
    const card = $("matcard");
    card.replaceChildren();
    if (!mat) { card.textContent = "An abstract unit: its R at the reference conditions and its lifetime are set by the sliders, as assumptions. No measured law moves its lifetime, so pH and time at hot vents do not change it: choose an RNA material for that."; return; }
    card.append(Object.assign(document.createElement("h4"), { textContent: mat.name }));
    for (const [k, v] of [["r", mat.r], ["q", mat.q], ["τ", mat.tau]])
      card.append(Object.assign(document.createElement("div"), { textContent: `${k}: ${v.text} [${v.flag === "-" ? "not measured" : v.flag}]` }));
    card.append(Object.assign(document.createElement("div"), { textContent: mat.logR ? `log10 R at its reference: ${mat.logR.value} (${mat.logR.flag})` : "R not measured: the slider is an assumption." }));
  }
  msel.addEventListener("change", () => { applyMaterial(); schedule(); });

  function branches() {
    const box = $("branchbox");
    box.replaceChildren(Object.assign(document.createElement("h4"), { textContent: "ocean pH (model-only, disputed)" }));
    const b = document.createElement("div"); b.className = "branches";
    for (const key in pre.branches) {
      const btn = Object.assign(document.createElement("button"), { type: "button", textContent: `${key}: ${pre.branches[key].label}` });
      btn.setAttribute("aria-pressed", String(p.env.branch === key));
      btn.addEventListener("click", () => { p.env.branch = key; p.env.pH = pre.branches[key].pH; branches(); schedule(); });
      b.append(btn);
    }
    box.append(b);
  }
  const SL = [
    ["meanLogR", "mean log10 R of the vents at the reference conditions", -1, 1, 0.01, () => p.meanLogR, (v) => { p.meanLogR = v; }],
    ["spread", "spread of log10 R between vents (dex)", 0, 1, 0.01, () => p.spread, (v) => { p.spread = v; }],
    ["fhot", "fraction of time a unit spends at hot vents (free)", 0, 0.1, 0.001, () => p.env.vent.f_hot, (v) => { p.env.vent.f_hot = v; }],
    ["export", "export by the plume, per unit and day (free)", 0, 0.05, 0.001, () => p.env.export_per_day, (v) => { p.env.export_per_day = v; }],
    ["tau", "assumed lifetime at 25 °C, pH 7, days (if not measured)", 1, 200, 1, () => assumedTau, (v) => { assumedTau = v; applyMaterial(); }],
    ["eff", "share of delivered units that survive impact on a moon (free)", 0, 0.1, 0.001, () => state.efficiency, (v) => { state.efficiency = v; }],
    ["grain", "E-ring grain lifetime, years (8 to 400: conflicting)", 8, 400, 1, () => state.grainYears, (v) => { state.grainYears = v; }],
  ];
  const sliders = {};
  for (const [key, label, min, max, step, get, set] of SL) {
    const row = document.createElement("label"); row.className = "ctl";
    const inp = Object.assign(document.createElement("input"), { type: "range", min, max, step, value: get() });
    const out = Object.assign(document.createElement("output"), { textContent: get() });
    inp.addEventListener("input", () => { set(+inp.value); out.textContent = inp.value; key === "eff" || key === "grain" ? showTime() : schedule(); });
    row.append(Object.assign(document.createElement("span"), { textContent: label }), inp, out);
    $("params").append(row);
    sliders[key] = [inp, out];
  }
  function setSlider(key, v) { if (sliders[key]) { sliders[key][0].value = v; sliders[key][1].textContent = v; } p[key] = v; }

  const facts = $("facts");
  facts.innerHTML = "";
  facts.append(Object.assign(document.createElement("h4"), { textContent: "what Cassini and JWST measured" }));
  const ul = document.createElement("ul");
  for (const line of [
    "water vapour in the plume about 200–300 kg/s; solids 51 ± 18 kg/s, about 9 % of them reach the E ring",
    "H2 0.4–1.4 % of plume gas (1–5 × 10⁹ mol/yr); HCN 0.11 %; NH3 0.4–1.8 %; phosphate 0.8–21 mM in the ocean",
    "vents above 90 °C (silica nanoparticles); the ocean near 0 °C is assumed",
    "no amino acid or nucleobase detected; chemical power for methanogenesis at most about 0.4–5 MW",
    "E-ring grains coat the leading sides of Tethys, Dione and Rhea and the trailing side of Mimas",
  ]) ul.append(Object.assign(document.createElement("li"), { textContent: line }));
  facts.append(ul);
  for (const u of pre.sources) facts.append(Object.assign(document.createElement("a"), { href: u, textContent: u.replace(/^https?:\/\/(www\.)?/, "") + " ", target: "_blank", rel: "noopener" }));

  /* ---------- run ---------- */
  const fmtDays = (d) => (d < 1 ? `${(d * 24).toPrecision(2)} h` : d < 365.25 ? `${d.toPrecision(3)} d` : `${(d / 365.25).toPrecision(3)} yr`);
  function rebuild() {
    res = M.simulate(p);
    series = res.snaps.map((s) => {
      const hold = new Uint8Array(NS); let units = 0;
      for (let i = 0; i < s.n; i++) if (s.a[i * REC + 1] === 1) { hold[s.a[i * REC]] = 1; units++; }
      let holds = 0; for (const h of hold) holds += h;
      return { t: s.t, holds, units, exported: s.exported };
    });
    $("t").max = p.tEnd;
    showTime();
  }
  let timer = null;
  function schedule() { clearTimeout(timer); timer = setTimeout(rebuild, 150); }

  /* ---------- geometry ---------- */
  const R_CORE = 7.4, R_OCEAN = 9.2, R_ICE = 10;
  const SAT = [-60, 0, 0], RS = 60 / 3.95;   // Saturn's centre; Enceladus's orbit (3.95 Saturn radii) drawn at 60
  const MOONS = [["Mimas", 3.08, 3.7, "trailing"], ["Tethys", 4.89, 2.2, "leading"], ["Dione", 6.26, 3.6, "leading"], ["Rhea", 8.74, 5.0, "leading"]];
  const vent = [];
  for (let si = 0; si < NS; si++) {
    const south = si < 48, h1 = U.hash(si * 31 + 7), h2 = U.hash(si * 17 + 3);
    const lat = (south ? -1 : 1) * (62 + 28 * h1) * Math.PI / 180, lon = 2 * Math.PI * h2;
    const n = [Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)];
    const a = U.norm(U.cross(Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], n)), b = U.cross(n, a);
    vent.push({ n, a, b });
  }
  const at = (v, r, ja, jb) => [v.n[0] * r + v.a[0] * ja + v.b[0] * jb, v.n[1] * r + v.a[1] * ja + v.b[1] * jb, v.n[2] * r + v.a[2] * ja + v.b[2] * jb];
  function sphere(lines, c, r, col, alpha, nLat = 9, nLon = 16) {
    for (let i = 1; i < nLat; i++) {
      const la = -Math.PI / 2 + Math.PI * i / nLat;
      for (let j = 0; j < 48; j++) {
        const l0 = 2 * Math.PI * j / 48, l1 = 2 * Math.PI * (j + 1) / 48;
        lines.push(c[0] + r * Math.cos(la) * Math.cos(l0), c[1] + r * Math.sin(la), c[2] + r * Math.cos(la) * Math.sin(l0), ...col, alpha,
          c[0] + r * Math.cos(la) * Math.cos(l1), c[1] + r * Math.sin(la), c[2] + r * Math.cos(la) * Math.sin(l1), ...col, alpha);
      }
    }
    for (let j = 0; j < nLon; j++) {
      const lo = 2 * Math.PI * j / nLon;
      for (let i = 0; i < 24; i++) {
        const a0 = -Math.PI / 2 + Math.PI * i / 24, a1 = -Math.PI / 2 + Math.PI * (i + 1) / 24;
        lines.push(c[0] + r * Math.cos(a0) * Math.cos(lo), c[1] + r * Math.sin(a0), c[2] + r * Math.cos(a0) * Math.sin(lo), ...col, alpha,
          c[0] + r * Math.cos(a1) * Math.cos(lo), c[1] + r * Math.sin(a1), c[2] + r * Math.cos(a1) * Math.sin(lo), ...col, alpha);
      }
    }
  }
  function circle(lines, c, r, col, alpha) {
    for (let j = 0; j < 96; j++) {
      const a0 = 2 * Math.PI * j / 96, a1 = 2 * Math.PI * (j + 1) / 96;
      lines.push(c[0] + r * Math.cos(a0), c[1], c[2] + r * Math.sin(a0), ...col, alpha, c[0] + r * Math.cos(a1), c[1], c[2] + r * Math.sin(a1), ...col, alpha);
    }
  }

  /* ---------- WebGL ---------- */
  const canvas = $("gl");
  const gl = canvas.getContext("webgl2", { antialias: true });
  let G = null, bPts, bGlow, bLines;
  if (!gl) $("nogl").hidden = false;
  else { G = U.setup(gl); bPts = G.buffer(G.progs.pts, true); bGlow = G.buffer(G.progs.glow, true); bLines = G.buffer(G.progs.flat, false); }
  const cam = { az: 0.6, el: -0.25, dist: 34, target: [0, 0, 0] };
  let lastMvp = null, tags = [];

  function snapAt(t) { return res.snaps[Math.max(0, Math.min(res.snaps.length - 1, Math.round(t / p.snap)))]; }
  function buildFrame() {
    const t = state.t, snap = snapAt(t), lines = [], pts = [], glow = [];
    tags = [];
    sphere(lines, [0, 0, 0], R_CORE, [0.62, 0.42, 0.25], 0.35);
    sphere(lines, [0, 0, 0], R_OCEAN, [0.3, 0.55, 0.95], 0.18);
    sphere(lines, [0, 0, 0], R_ICE, [0.9, 0.93, 1.0], 0.22, 7, 12);
    // vents: a ring coloured by R now; a glow if the vent holds units
    const holding = new Uint16Array(NS);
    for (let i = 0; i < snap.n; i++) if (snap.a[i * REC + 1] === 1) holding[snap.a[i * REC]]++;
    res.sites.forEach((s, si) => {
      const v = vent[si], logR = s.base + snap.shift, w = Math.max(-1, Math.min(1, logR / 0.6));
      const col = w < 0 ? [0.25, 0.45 + 0.2 * -w, 0.95] : [1.0, 0.65 + 0.2 * w, 0.2];
      for (let k = 0; k < 12; k++) {
        const a0 = 2 * Math.PI * k / 12, a1 = 2 * Math.PI * (k + 1) / 12;
        lines.push(...at(v, R_CORE + 0.02, 0.35 * Math.cos(a0), 0.35 * Math.sin(a0)), ...col, 0.9, ...at(v, R_CORE + 0.02, 0.35 * Math.cos(a1), 0.35 * Math.sin(a1)), ...col, 0.9);
      }
      if (holding[si]) glow.push(...at(v, R_CORE + 0.1, 0, 0), 0.5, 1.0, 0.7, Math.min(1, 0.3 + holding[si] / 20), 9);
    });
    for (let i = 0; i < snap.n; i++) {
      const o = i * REC, si = snap.a[o], ty = snap.a[o + 1], id = snap.a[o + 3], gen = snap.a[o + 6], v = vent[si];
      const r = ty === 1 ? R_CORE + 0.25 + 1.3 * Math.min(1, gen / p.gspark) : R_CORE + 1.75;
      const ja = (U.hash(id) - 0.5) * 0.55, jb = (U.hash(id * 13 + 5) - 0.5) * 0.55;
      const f = Math.min(1, gen / p.gspark), col = ty === 1 ? [0.3 + 0.7 * f, 0.45 + 0.45 * f, 0.9 - 0.5 * f] : [0.45, 0.45, 0.5];
      pts.push(...at(v, r, ja, jb), ...col, 1, ty === 1 ? 4 : 2.5);
    }
    // the plume at the south pole: particles out along -y, more when more is exported
    const k = Math.max(0, Math.round(t / p.snap)), prev = series[Math.max(0, k - 5)], now = series[k];
    const rate = (now.exported - prev.exported) / Math.max(1, (k - Math.max(0, k - 5)));
    const nJet = 60 + Math.min(240, Math.round(rate * 20));
    for (let j = 0; j < nJet; j++) {
      const h = U.hash(j * 7919 + 11), ph = ((h + t * 0.05) % 1), r = 0.15 + 2.2 * U.hash(j * 31 + 1) * ph;
      const ang = 2 * Math.PI * U.hash(j * 131 + 9);
      const organic = j < Math.min(240, Math.round(rate * 20));
      pts.push(r * Math.cos(ang), -R_ICE - 0.2 - 9 * ph, r * Math.sin(ang), organic ? 1.0 : 0.75, organic ? 0.8 : 0.85, organic ? 0.35 : 0.95, 1 - ph * 0.8, organic ? 2.6 : 1.6);
    }
    if (state.view === "moon") tags.push([[0, -R_ICE - 9.5, 0], "plume (export)"], [[R_CORE * 0.7, -R_CORE * 0.75, 0], "vents on the core"]);
    else tags.push([[0, R_ICE + 4, 0], "Enceladus"]);
    if (state.view === "system") {
      sphere(lines, SAT, RS, [0.95, 0.85, 0.6], 0.3, 9, 18);
      for (const rr of [1.24, 1.53, 1.95, 2.27]) circle(lines, SAT, rr * RS, [0.95, 0.88, 0.7], 0.35);
      circle(lines, SAT, 3.95 * RS, [0.7, 0.8, 1.0], 0.35);
      for (let j = 0; j < 1400; j++) {     // the E ring: a broad torus from about 3 to 8 Saturn radii, densest near Enceladus
        const rr = (3 + 5 * Math.pow(U.hash(j * 3 + 1), 1.6)) * RS, a = 2 * Math.PI * U.hash(j * 5 + 2), y = (U.hash(j * 7 + 3) - 0.5) * 6;
        pts.push(SAT[0] + rr * Math.cos(a), y, SAT[2] + rr * Math.sin(a), 0.75, 0.82, 0.95, 0.55, 1.3);
      }
      for (const [name, r, phase, side] of MOONS) {
        const c = [SAT[0] + r * RS * Math.cos(phase), 0, SAT[2] + r * RS * Math.sin(phase)];
        glow.push(...c, 0.95, 0.95, 1.0, 1, 14);
        const lead = [-Math.sin(phase), 0, Math.cos(phase)], sgn = side === "leading" ? 1 : -1;
        glow.push(c[0] + sgn * lead[0] * 1.2, 0, c[2] + sgn * lead[2] * 1.2, 1.0, 1.0, 1.0, 0.9, 9);
        circle(lines, SAT, r * RS, [0.8, 0.8, 0.85], 0.2);
        tags.push([c, `${name} (${side} side coated)`, "moon"]);
      }
      tags.push([SAT, "Saturn"]);
    }
    U.upload(gl, bLines, new Float32Array(lines));
    U.upload(gl, bPts, new Float32Array(pts));
    U.upload(gl, bGlow, new Float32Array(glow));
  }
  function draw() {
    if (!gl) return;
    const dpr = window.devicePixelRatio || 1, w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0.03, 0.04, 0.06, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    const eye = [cam.target[0] + cam.dist * Math.cos(cam.el) * Math.sin(cam.az), cam.target[1] + cam.dist * Math.sin(cam.el), cam.target[2] + cam.dist * Math.cos(cam.el) * Math.cos(cam.az)];
    const mvp = U.mul(U.persp(0.8, canvas.width / canvas.height, 0.1, 2000), U.lookAt(eye, cam.target, [0, 1, 0]));
    lastMvp = mvp;
    const m = new Float32Array(mvp), P = G.progs;
    gl.useProgram(P.flat); gl.uniformMatrix4fv(gl.getUniformLocation(P.flat, "mvp"), false, m);
    gl.bindVertexArray(bLines.vao); gl.drawArrays(gl.LINES, 0, bLines.count);
    gl.useProgram(P.pts); gl.uniformMatrix4fv(gl.getUniformLocation(P.pts, "mvp"), false, m); gl.uniform1f(gl.getUniformLocation(P.pts, "scale"), canvas.height / 32);
    gl.bindVertexArray(bPts.vao); gl.drawArrays(gl.POINTS, 0, bPts.count);
    gl.useProgram(P.glow); gl.uniformMatrix4fv(gl.getUniformLocation(P.glow, "mvp"), false, m); gl.uniform1f(gl.getUniformLocation(P.glow, "scale"), canvas.height / 32);
    gl.depthMask(false); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.bindVertexArray(bGlow.vao); gl.drawArrays(gl.POINTS, 0, bGlow.count);
    gl.depthMask(true); gl.bindVertexArray(null);
    const box = $("tags"); box.replaceChildren();
    for (const [pos, text, cls] of tags) {
      const s = U.project(mvp, pos, w, h);
      if (!s || s[0] < 0 || s[0] > w || s[1] < 0 || s[1] > h) continue;
      const d = Object.assign(document.createElement("div"), { className: "tag" + (cls ? " " + cls : ""), textContent: text });
      d.style.left = s[0] + "px"; d.style.top = s[1] + "px";
      box.append(d);
    }
  }
  let drag = null;
  canvas.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => {
    if (!drag) return;
    cam.az -= (e.clientX - drag[0]) * 0.008;
    cam.el = Math.max(-1.45, Math.min(1.45, cam.el + (e.clientY - drag[1]) * 0.006));
    drag = [e.clientX, e.clientY]; draw();
  });
  canvas.addEventListener("pointerup", () => { drag = null; });
  canvas.addEventListener("wheel", (e) => { e.preventDefault(); cam.dist = Math.max(14, Math.min(600, cam.dist * (1 + Math.sign(e.deltaY) * 0.08))); draw(); }, { passive: false });

  /* ---------- panel and timeline ---------- */
  function panel() {
    const t = state.t, snap = snapAt(t), k = Math.round(t / p.snap), s = series[Math.min(series.length - 1, k)];
    const dayPerUnit = p.tauRefDays / 10, prev = series[Math.max(0, k - 10)];
    const perDay = (s.exported - prev.exported) / Math.max(1e-9, (k - Math.max(0, k - 10)) * p.snap * dayPerUnit);
    const toRing = perDay * 365.25 * ESCAPE, toMoons = toRing * state.efficiency;
    const rows = [
      ["ocean pH (branch)", `${p.env.pH} (${p.env.branch})`],
      ["lifetime of a unit now", fmtDays(snap.tauDays)],
      ["log10 R now, mean over vents", (p.meanLogR + snap.shift).toFixed(2)],
      ["vents holding a unit", `${s.holds} of ${NS}`],
      ["heritable units in the vents", String(s.units)],
      ["units leaving by the plume, per day", perDay.toPrecision(3)],
      ["reaching the E ring, per year (× 0.09)", toRing.toPrecision(3)],
      ["standing in the E ring (× grain lifetime)", (toRing * state.grainYears).toPrecision(3)],
      ["surviving impact on the moons, per year", toMoons.toPrecision(3)],
    ];
    const dl = $("readout"); dl.replaceChildren();
    for (const [a, b] of rows) dl.append(Object.assign(document.createElement("dt"), { textContent: a }), Object.assign(document.createElement("dd"), { textContent: b }));
    const st = $("stage");
    st.replaceChildren(document.createTextNode(s.holds ? `${s.holds} vents hold organised units` : "No vent holds an organised unit"));
    st.append(Object.assign(document.createElement("small"), { textContent: s.holds
      ? "What leaves by the plume is counted here and followed to the E ring and the moons it coats. Whether anything organised survives the journey is a free parameter: nothing measured constrains it."
      : `With this material and branch, units die before they make more of themselves (lifetime ${fmtDays(snap.tauDays)}). The alkaline branch shortens RNA lifetimes about a hundredfold; time at hot vents shortens them most.` }));
  }
  function drawTimeline() {
    const tl = $("timeline"), dpr = window.devicePixelRatio || 1, W = tl.clientWidth || 900, H = 120;
    if (tl.width !== Math.round(W * dpr)) { tl.width = Math.round(W * dpr); tl.height = Math.round(H * dpr); }
    const c = tl.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    const X = (t) => 50 + t / p.tEnd * (W - 60), Y = (v, mx) => H - 18 - v / mx * (H - 30);
    const maxE = Math.max(1, series[series.length - 1].exported);
    c.strokeStyle = "rgba(160,220,255,0.95)"; c.lineWidth = 2; c.beginPath();
    series.forEach((s, i) => (i ? c.lineTo(X(s.t), Y(s.holds, NS)) : c.moveTo(X(s.t), Y(s.holds, NS)))); c.stroke();
    c.strokeStyle = "rgba(255,255,255,0.9)"; c.setLineDash([6, 4]); c.beginPath();
    series.forEach((s, i) => (i ? c.lineTo(X(s.t), Y(s.exported, maxE)) : c.moveTo(X(s.t), Y(s.exported, maxE)))); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#ffffff"; c.fillRect(X(state.t) - 1, 6, 2, H - 22);
    c.fillStyle = "#8a93a3"; c.font = "11px system-ui"; c.textAlign = "center";
    for (let t = 0; t <= p.tEnd; t += 50) c.fillText(fmtDays(t * p.tauRefDays / 10), X(t), H - 4);
  }
  function showTime() {
    $("t-out").textContent = `${fmtDays(state.t * p.tauRefDays / 10)} (${(state.t / p.tau).toFixed(1)} lifetimes)`;
    panel(); drawTimeline();
    if (gl) { buildFrame(); draw(); }
  }
  $("t").addEventListener("input", () => { state.t = +$("t").value; showTime(); });
  $("view").addEventListener("click", () => {
    state.view = state.view === "moon" ? "system" : "moon";
    $("view").textContent = state.view === "moon" ? "Show the Saturn system" : "Back to Enceladus";
    Object.assign(cam, state.view === "moon" ? { dist: 34, target: [0, 0, 0], el: -0.25 } : { dist: 330, target: [SAT[0], 0, 0], el: 0.55 });
    showTime();
  });
  $("play").addEventListener("click", () => {
    state.playing = !state.playing; $("play").textContent = state.playing ? "Pause" : "Play";
    const tick = () => { if (!state.playing) return; state.t = Math.min(p.tEnd, state.t + p.snap); $("t").value = state.t; showTime(); if (state.t >= p.tEnd) { state.playing = false; $("play").textContent = "Play"; return; } setTimeout(() => requestAnimationFrame(tick), 45); };
    if (state.playing) requestAnimationFrame(tick);
  });
  window.addEventListener("resize", () => { drawTimeline(); draw(); });
  for (const kv of location.hash.slice(1).split("&")) {
    const [k, v] = kv.split("=");
    if (k === "t") state.t = +v;
    if (k === "material") msel.value = v;
    if (k === "branch" && pre.branches[v]) { p.env.branch = v; p.env.pH = pre.branches[v].pH; }
    if (k === "view" && v === "system") { state.view = "system"; $("view").textContent = "Back to Enceladus"; Object.assign(cam, { dist: 330, target: [SAT[0], 0, 0], el: 0.55 }); }
    if (k === "logR") setSlider("meanLogR", +v);
  }
  $("t").value = state.t;
  branches(); applyMaterial(); rebuild();
  window.ENCELADUS = { params: p, result: () => res, series: () => series };
})();
