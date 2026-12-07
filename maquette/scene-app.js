// FORMULA-OF-LIFE maquette: the 3D scene, built on the framework in fw/. Where is the spark? Sites run the model of
// spark-model.js; a scenario or an environment changes the conditions in time; Enceladus is one environment, and choosing
// it moves the sites onto the vents of its rocky core and adds the plume, the E ring and the moons it coats.
(function () {
  "use strict";
  const F = window.FOL, M = window.SPARK, $ = FW.$, el = FW.el, fmtT = FW.fmtT, fmtDays = FW.fmtDays;
  const NS = M.NS, REC = M.REC;
  const p = M.defaults(F);
  const DEF = Object.assign({}, p);
  const state = { t: 0, playing: false, colour: "gen", system: false, efficiency: 0.01, grainYears: 50 };
  let res = null, A = null, TH = null, selected = null;
  const FLASH = 8;
  const ESCAPE = 0.09;   // share of plume solids that reach the E ring (Ingersoll & Ewald 2011; measured plus model)
  const KIND = ["own", "caught", "seeded"];
  const KIND_RGB = { own: [1.0, 0.86, 0.42], caught: [1.0, 0.52, 0.2], seeded: [0.68, 0.7, 0.76], out: [1.0, 0.36, 0.36] };
  const VIRIDIS = [[0.993, 0.906, 0.144], [0.478, 0.821, 0.318], [0.135, 0.659, 0.518], [0.191, 0.408, 0.556], [0.557, 0.357, 0.839]];
  const GEN = [[0.24, 0.32, 0.62], [0.5, 0.34, 0.74], [0.86, 0.38, 0.44], [1.0, 0.62, 0.26], [1.0, 0.94, 0.62]];
  const LAYOUTS = { grid: FW.layouts.grid(M.G), sphere: FW.layouts.sphere() };
  let L = LAYOUTS.grid;
  const enceladus = () => p.scenario === "env" && p.envId === "enceladus";

  /* ---------------- scenario, environment, material ---------------- */
  const sel = $("scenario");
  FW.controls.selectGroups(sel, [
    { label: "abstract scenarios: one factor of R in time", items: Object.keys(M.SCENARIOS).filter((k) => k !== "env").map((k) => [k, M.SCENARIOS[k].title]) },
    { label: "environments: physical units, editable", items: (F.presets || []).map((x) => ["env:" + x.id, x.name]) },
  ], (v) => { chooseScenario(v); rebuild(); });
  function chooseScenario(v) {
    const was = enceladus();
    if (v.startsWith("env:")) {
      const pr = (F.presets || []).find((x) => x.id === v.slice(4));
      if (!pr) return;
      p.scenario = "env"; p.envId = pr.id; p.env = JSON.parse(JSON.stringify(pr));
      if (pr.branches) { p.env.branch = "B"; p.env.pH = pr.branches.B.pH; }
    } else if (M.SCENARIOS[v]) { p.scenario = v; p.env = null; p.envId = null; }
    if (enceladus() && !was) {          // vents: continuous hydrothermal drive, no exchange across the core, plume export on
      Object.assign(p, { cut: null, close: null, mig: 0 });
      p.env.export_per_day = 0.01;
      sliders.set("mig", 0);
    } else if (!enceladus() && was) {
      Object.assign(p, { cut: DEF.cut, close: DEF.close, mig: DEF.mig });
      sliders.set("mig", DEF.mig);
      state.system = false;
    }
    setLayout();
    envEditor();
  }
  function setLayout() {
    const want = enceladus() ? LAYOUTS.sphere : LAYOUTS.grid;
    if (want !== L || !view.camera.target) { L = want; view.setLayout(L); if (state.system && L.systemCamera) view.setCamera(L.systemCamera); }
    $("system").hidden = L.name !== "sphere";
    $("system").textContent = state.system ? "Back to Enceladus" : "Show the Saturn system";
    $("cut").disabled = $("close").disabled = enceladus();
  }

  const RNA_GROUPS = new Set(["RNA ligase", "RNA polymerase", "RNA network", "nonenzymatic", "reference from life"]);
  const msel = $("material");
  const groups = {};
  for (const m of F.materials || []) (groups[m.group] = groups[m.group] || []).push(m);
  FW.controls.selectGroups(msel, [{ label: null, items: [["", "abstract unit: every factor a slider"]] }]
    .concat(Object.keys(groups).map((g) => ({ label: g, items: groups[g].map((m) => [m.id, m.name]) }))), (v) => { chooseMaterial(v); rebuild(); });
  let assumedTauDays = 10;
  const material = () => (F.materials || []).find((m) => m.id === p.material) || null;
  function chooseMaterial(id) {
    const mat = (F.materials || []).find((m) => m.id === id) || null;
    p.material = mat ? mat.id : null;
    p.qOverride = null; p.tauLaw = "none"; p.ref = { T_C: 25, pH: 7, Mg10: false }; p.tauRefDays = assumedTauDays;
    if (mat) {
      if (mat.q.per_copy != null) p.qOverride = mat.q.per_copy;
      else if (mat.q.per_site != null && mat.length_nt) p.qOverride = Math.pow(mat.q.per_site, mat.length_nt);
      if (RNA_GROUPS.has(mat.group)) p.tauLaw = "rna";
      if (mat.tau.half_life_days) { p.tauRefDays = mat.tau.half_life_days / Math.LN2; p.ref = { T_C: mat.tau.T_C, pH: mat.tau.pH, Mg10: (mat.tau.Mg_mM || 0) >= 5 }; }
      if (mat.logR) sliders.set("meanLogR", mat.logR.value);
    }
    msel.value = p.material || "";
    $("matbox").open = Boolean(mat);
    matCard(); envEditor();
  }
  function matCard() {
    const box = $("matcard"), mat = material();
    box.replaceChildren();
    if (!mat) { box.textContent = "An abstract unit: R, its spread, q and the lifetime are all set by the sliders, as assumptions. No measured law moves its lifetime, so temperature and pH do not change it."; return; }
    box.append(el("h4", { textContent: mat.name }));
    if (!/^exponential/.test(mat.form)) box.append(el("div", { className: "warnform", textContent: `Kinetic form: ${mat.form}. R = r·q·τ is not the right form for this class; the scene runs it as if it were exponential.` }));
    const dl = el("dl");
    for (const [k, v] of [["r", mat.r], ["q", mat.q], ["τ", mat.tau]]) dl.append(el("dt", { textContent: k }), el("dd", null, v.text, FW.badge(v.flag)));
    box.append(dl);
    const lines = [
      mat.logR ? `log10 R at its reference conditions: ${mat.logR.value} (${mat.logR.flag}; ${mat.logR.text}).` : "R was not measured for this class: the slider 'mean log10 R' is an assumption.",
      p.qOverride != null ? `The scene uses q = ${p.qOverride.toPrecision(3)} for a whole copy${mat.q.per_copy != null ? "" : " (per-site fidelity to the power of the length: inferred)"}.` : (mat.q.per_site != null && !mat.length_nt ? `The fidelity per site is measured (${mat.q.per_site}), but the length of this entity is not in the table, so q of a whole copy cannot be formed from it: the scene uses the copy-number rule (sliders k and m).` : "q of a whole copy is not known: the scene uses the copy-number rule (sliders k and m)."),
      mat.tau.half_life_days ? `Reference lifetime ${fmtDays(p.tauRefDays)} (mean; half-life ${mat.tau.half_life_days} d).` : `Lifetime not measured: the scene assumes ${fmtDays(p.tauRefDays)} at the reference conditions.`,
      p.tauLaw === "rna" ? "In an environment, τ moves with the RNA cleavage law (Li & Breaker 1999): extrapolated outside 20–30 °C and pH 6–10." : "No measured law moves τ for this class: the environment leaves it unchanged.",
    ];
    if (mat.note) lines.push(mat.note + ".");
    for (const l of lines) box.append(el("div", { textContent: l }));
    FW.links(box, mat.sources);
  }
  function envEditor() {
    const box = $("envbox");
    if (p.scenario !== "env" || !p.env) { box.hidden = true; return; }
    const e = p.env;
    box.hidden = false;
    box.replaceChildren(el("h4", { textContent: e.name }));
    if (e.branches) FW.controls.branchButtons(box, e.branches, e.branch, (key) => { e.branch = key; e.pH = e.branches[key].pH; envEditor(); schedule(); });
    const f = FW.controls.fields(box, schedule);
    if (e.nonaqueous) f.note("Not aqueous: no production by water-based chemistry (R = 0).");
    else {
      f.number(e.cooling ? "temperature at the start, °C" : "temperature, °C", e.T_C, 1, (v) => { e.T_C = v; }, e.flags.T);
      if (e.cooling) f.number("temperature at the end, °C", e.cooling.T_end_C, 1, (v) => { e.cooling.T_end_C = v; }, null);
      if (e.pH !== null) f.number("pH", e.pH, 0.1, (v) => { e.pH = v; }, e.flags.pH);
      f.check("Mg2+ 10 mM (speeds RNA cleavage)", Boolean(e.Mg10), (v) => { e.Mg10 = v; });
      if (e.cycle) {
        f.number("cycle period, days", e.cycle.period_days, 1, (v) => { e.cycle.period_days = Math.max(1, v); }, e.flags.cycle);
        f.number("dry fraction of a cycle", e.cycle.dry_fraction, 0.05, (v) => { e.cycle.dry_fraction = Math.min(0.95, Math.max(0, v)); }, null);
        f.number("concentration factor when dry (× r)", e.cycle.concentration, 1, (v) => { e.cycle.concentration = Math.max(1, v); }, e.flags.concentration + " · r proportional to concentration is an assumption");
      }
      if (e.vent) {
        f.number("fraction of time at hot vents", e.vent.f_hot, 0.005, (v) => { e.vent.f_hot = Math.min(1, Math.max(0, v)); }, e.flags.f_hot);
        f.number("vent temperature, °C", e.vent.T_hot_C, 1, (v) => { e.vent.T_hot_C = v; }, null);
      }
      if (e.export_per_day !== undefined) f.number("export by the plume, per unit and day", e.export_per_day, 0.001, (v) => { e.export_per_day = Math.max(0, v); }, e.flags.export);
      if (enceladus()) {
        f.number("share of delivered units surviving impact on a moon", state.efficiency, 0.001, (v) => { state.efficiency = Math.max(0, Math.min(1, v)); }, "free: not measured");
        f.number("E-ring grain lifetime, years", state.grainYears, 1, (v) => { state.grainYears = Math.max(1, v); }, "8 to 400 years in the literature: conflicting");
      }
      const mat = material();
      if (!mat || !mat.tau.half_life_days) f.number("assumed lifetime at 25 °C, pH 7, days", +p.tauRefDays.toPrecision(3), 1, (v) => { assumedTauDays = Math.max(0.001, v); p.tauRefDays = assumedTauDays; }, "not measured for this material");
    }
    for (const [k, v] of [["supply", e.supply], ["what limits R", e.limits], ["window", e.window]]) box.append(el("div", { textContent: `${k}: ${v}` }));
    FW.links(box, e.sources);
  }

  const sliders = FW.controls.sliders($("params"), [
    ["meanLogR", "mean log10 R over sites, at the reference conditions", -1, 0.6, 0.01],
    ["spread", "spread of log10 R between sites (dex)", 0, 1.2, 0.01],
    ["k", "essential kinds k", 1, 30, 1],
    ["m", "copies of each kind m", 1, 12, 1],
    ["K", "capacity K per site", 10, 80, 1],
    ["J", "supply J to the pool", 0, 3, 0.05],
    ["u", `assembly u of a unit from the pool (test model: ${F.model.true.u}; rarer here, so that each founding is an event)`, 0, 0.5, 0.005],
    ["I", `influx I of old units from outside (test model: ${F.model.true.I}; none by default, so that every lineage starts on the grid)`, 0, 0.3, 0.01],
    ["mig", "exchange with neighbouring sites, per unit and time", 0, 0.1, 0.002],
    ["gspark", "generations made on the site that count as a spark", 3, 20, 1],
  ].map(([key, label, min, max, step]) => ({ key, label, min, max, step, get: () => p[key], set: (v) => { p[key] = v; } })), () => schedule());

  const COLOURS = [["gen", "generation"], ["age", "age"], ["origin", "origin"]];
  const pressColour = FW.controls.segmented($("colours"), "colour units by", COLOURS, state.colour, (k) => setColour(k));
  function setColour(key) { state.colour = key; pressColour(key); legend(); if (res) showTime(); }

  const lamps = FW.Lamps($("lamps"), [
    ["drive", "drive on", "#5fd38a"], ["open", "open to outside and neighbours", "#5aa9ff"], ["above", "R > 1 somewhere", "#e0a43a"],
    ["spark", "spark", "#ffe9a8"], ["caught", "caught from a neighbour", "#ff8a3c"], ["lit", "established lineages", "#59d98e"],
    ["chance", "ignited where R ≤ 1", "#ff5d5d"], ["kept", "keeps itself without drive", "#3dff8f"],
  ]);

  /* ---------------- analysis of one run ---------------- */
  function phi(x) {
    const s = x < 0 ? -1 : 1, z = Math.abs(x) / Math.SQRT2, tt = 1 / (1 + 0.3275911 * z);
    const y = 1 - (((((1.061405429 * tt - 1.453152027) * tt) + 1.421413741) * tt - 0.284496736) * tt + 0.254829592) * tt * Math.exp(-z * z);
    return 0.5 * (1 + s * y);
  }
  const share = (shift) => (p.spread > 0 ? phi((p.meanLogR + shift) / p.spread) : (p.meanLogR + shift > 0 ? 1 : 0));
  const periodic = () => { const sc = M.SCENARIOS[p.scenario]; return Boolean(sc.period && sc.period(p)); };
  const Rword = () => (periodic() ? "R̄" : "R");

  // the origin term for every site: the site as one chain, on a grid of the sites' log10 R, interpolated
  function siteTheory() {
    const h = 0.25, bases = res.sites.map((s) => s.base), lo = Math.min(...bases), hi = Math.max(...bases), GN = hi > lo ? 21 : 1;
    let fastest = 0;
    for (let t = 0; t <= p.tEnd; t += 5) { const c = M.conditions(p, t); fastest = Math.max(fastest, 1 / (p.tau * c.ftau), Math.pow(10, hi) / p.tau * c.fr * c.ftau); }
    if (!isFinite(fastest) || fastest * h * Math.floor(p.K) > 600) return null;
    const grid = [];
    for (let g = 0; g < GN; g++) grid.push(M.sparkSiteChain(p, GN === 1 ? lo : lo + (hi - lo) * g / (GN - 1), h).kept);
    const nsnap = res.snaps.length, at = (arr, t) => arr[Math.min(arr.length - 1, Math.round(t / h))];
    const sites = bases.map((b) => {
      const x = GN === 1 ? 0 : Math.min(GN - 1.000001, (b - lo) / (hi - lo) * (GN - 1)), i0 = Math.floor(x), w = x - i0, out = new Float32Array(nsnap);
      for (let k = 0; k < nsnap; k++) { const t = k * p.snap; out[k] = GN === 1 ? at(grid[0], t) : at(grid[i0], t) * (1 - w) + at(grid[i0 + 1], t) * w; }
      return out;
    });
    const expected = new Float32Array(nsnap);
    for (const s of sites) for (let k = 0; k < nsnap; k++) expected[k] += s[k];
    return { sites, expected };
  }

  function analyse() {
    const sites = res.sites;
    const series = res.snaps.map((s) => {
      let above = 0, aboveEff = 0, litN = 0, litBelow = 0, units = 0, copies = 0, pool = 0;
      const lit = [0, 0, 0], holding = new Uint8Array(NS);
      for (let si = 0; si < NS; si++) {
        if (sites[si].base + s.shift > 0) above++;
        if (sites[si].base + s.eff > 0) aboveEff++;
        if (s.lit[si] >= 0) { lit[s.lit[si]]++; litN++; if (sites[si].base + s.eff <= 0) litBelow++; }
        pool += s.pool[si];
      }
      for (let i = 0; i < s.n; i++) if (s.a[i * REC + 1] === 1) { units++; holding[s.a[i * REC]] = 1; } else copies++;
      let holds = 0; for (let si = 0; si < NS; si++) holds += holding[si];
      return { t: s.t, above, aboveEff, lit, litN, litBelow, units, copies, pool, holds, exported: s.exported || 0, pred: share(s.shift) * NS };
    });
    const effAt = periodic() ? M.effectiveShift(p, 0) : null;
    const ign = [], outs = [], bySite = Array.from({ length: NS }, () => []);
    for (const e of res.events) {
      const x = Object.assign({}, e);
      if (e.kind === "out") outs.push(x);
      else { x.chance = sites[e.site].base + (effAt === null ? M.conditions(p, e.t).shift : effAt) <= 0; ign.push(x); }
      bySite[e.site].push(x);
    }
    const first = (f) => ign.find(f) || null, cross = series.find((s) => s.above > 0);
    const lasting = sites.map((s) => { const u = s.parts.filter((x) => x.type === 1); return u.length ? Math.min(...u.map((x) => x.rootBirth)) : null; });
    const lastingFirst = lasting.reduce((b, v, si) => (v !== null && (b === null || v < b.t) ? { t: v, site: si } : b), null);
    return { series, ign, outs, bySite, lasting, lastingFirst, firstCross: cross ? cross.t : null,
      firstOwn: first((e) => e.kind === "own"), firstCaught: first((e) => e.kind === "caught"), firstSeeded: first((e) => e.kind === "seeded"), firstChance: first((e) => e.chance) };
  }
  const idx = (t) => Math.max(0, Math.min(res.snaps.length - 1, Math.round(t / p.snap)));
  const snapAt = (t) => res.snaps[idx(t)];
  const seriesAt = (t) => A.series[idx(t)];
  const after = (x) => x !== null && state.t >= x;
  function exportPerDay(t) {
    const k = idx(t), k0 = Math.max(0, k - 10), dtDays = (k - k0) * p.snap * p.tauRefDays / 10;
    return dtDays > 0 ? (A.series[k].exported - A.series[k0].exported) / dtDays : 0;
  }

  /* ---------------- lamps, stage, readout, moments, legend ---------------- */
  function panel() {
    const t = state.t, s = seriesAt(t), snap = snapAt(t), tau = p.tau, name = L.siteName, Rw = Rword();
    const lastOf = (kind) => { let best = null; for (const e of A.ign) if (e.kind === kind && e.t <= t) best = e; return best; };
    const lastOwn = lastOf("own"), lastCaught = lastOf("caught");
    const count = (f) => A.ign.filter((e) => f(e) && e.t <= t).length;
    const nOwn = count((e) => e.kind === "own"), nCaught = count((e) => e.kind === "caught"), nSeeded = count((e) => e.kind === "seeded"), nChance = count((e) => e.chance);
    const nOut = A.outs.filter((e) => e.t <= t).length;
    lamps.set("drive", after(p.cut) ? "" : "on", after(p.cut) ? `cut at t = ${fmtT(p.cut)}` : p.cut === null ? "never cut" : `cut planned at t = ${fmtT(p.cut)}`);
    lamps.set("open", after(p.close) ? "" : "on", after(p.close) ? `closed at t = ${fmtT(p.close)}` : p.close === null ? "never closed" : `closure planned at t = ${fmtT(p.close)}`);
    lamps.set("above", s.above ? "on" : "", `${s.above} of ${NS} sites now` + (periodic() ? ` · R̄ > 1: ${s.aboveEff}` : ""));
    lamps.set("spark", lastOwn && t - lastOwn.t < FLASH ? "flash" : nOwn ? "dim" : "", nOwn ? `${nOwn} so far, last at t = ${fmtT(lastOwn.t)}` : "none yet");
    lamps.set("caught", lastCaught && t - lastCaught.t < FLASH ? "flash" : nCaught ? "dim" : "", nCaught ? `${nCaught} so far` : "none yet");
    lamps.set("lit", s.litN ? "on" : nOut ? "dim" : "", `${s.litN} sites now · ${nOut} went out`);
    lamps.label("chance", `ignited where ${Rw} ≤ 1`);
    lamps.set("chance", s.litBelow ? "on" : nChance ? "dim" : "", `${nChance} so far · ${s.litBelow} such sites lit now`);
    const both = p.cut !== null && p.close !== null && after(p.cut) && after(p.close);
    lamps.set("kept", both && s.litN ? "on" : "", both ? (s.litN ? `${s.litN} sites, ${s.litN - s.litBelow} with ${Rw} > 1` : "nothing kept") : p.cut === null ? "no cut in this setting" : "after the cut and closure");

    let head, sub;
    const gens = `${p.gspark} generations`, dt = (e) => t - e.t;
    if (both) {
      if (t - Math.max(p.cut, p.close) < 2 * tau) { head = "Drive cut, sites closed"; sub = "No new pool, no units from outside or from neighbours. From here on only what makes more of itself can stay."; }
      else {
        head = s.litN ? `What remained: ${s.litN} site${s.litN === 1 ? "" : "s"} keep a lineage` : "What remained: nothing";
        sub = s.litN ? `${s.litN - s.litBelow} of them ${s.litN - s.litBelow === 1 ? "has" : "have"} ${Rw} > 1${s.litBelow ? `, ${s.litBelow} ${s.litBelow === 1 ? "has" : "have"} ${Rw} ≤ 1 and ${s.litBelow === 1 ? "is" : "are"} fading` : ""}. Lineages on sites just below one fade slowly; within a finite window they cannot be told from those just above (C-0029).`
          : `No lineage kept itself. ${s.aboveEff ? `${s.aboveEff} sites had ${Rw} > 1, but none of their founders established before the cut.` : `No site had ${Rw} > 1.`}`;
      }
    } else if (after(p.cut)) {
      head = "Drive cut, sites still open";
      sub = "No new pool and no new founders made on the sites. Units still arrive from neighbours and from outside, so a site can look alive because it is fed (C-0009). Close the sites to see what keeps itself.";
    } else if (A.lastingFirst && Math.abs(t - A.lastingFirst.t) < FLASH) {
      const lf = A.lastingFirst, Rnow = Math.pow(10, res.sites[lf.site].base + snapAt(lf.t).shift);
      head = `In hindsight: ${name(lf.site)}, t = ${fmtT(lf.t)}`;
      sub = `The founder that appears here starts the first lineage that lasts to the end. Nothing marks it now: R here is ${Rnow.toFixed(2)}` +
        (A.firstCross === null || lf.t < A.firstCross ? ", and no site has yet crossed one. It survives because conditions improve before it dies out: what decides is the whole future of R, not R now." : ".");
    } else if (lastOwn && dt(lastOwn) < FLASH * 1.5) {
      head = `Spark on ${name(lastOwn.site)}`;
      sub = `A lineage founded there reached ${gens} made on the site.` + (lastOwn.chance ? ` This site has ${Rw} ≤ 1: the lineage got deep by chance and will die out.` : A.firstCross !== null ? ` R first passed one at t = ${fmtT(A.firstCross)}; between the threshold and a spark lie chance (each founder dies out with probability 1/R) and ${gens}, about ${p.gspark} lifetimes.` : "");
    } else if (lastCaught && dt(lastCaught) < FLASH * 1.5) {
      head = `Caught from a neighbour: ${name(lastCaught.site)}`;
      sub = "A unit that moved in from a neighbouring site founded a lineage that reached the spark level here. The fire spreads to neighbours with R > 1 and dies on those below.";
    } else if (s.litN) {
      head = `${s.litN} site${s.litN === 1 ? "" : "s"} hold an established lineage`;
      sub = enceladus() ? "The vents' supply never stops here. What leaves by the plume is counted and followed to the E ring and the moons it coats; whether anything organised survives the journey is a free parameter." : "They are still fed by the drive. Whether they keep themselves shows only when the drive is cut and the sites are closed.";
    } else if (s.above) {
      head = "Threshold crossed, no spark yet";
      sub = `${s.above} site${s.above === 1 ? " has" : "s have"} R > 1. A lineage can now grow there, but each founder still dies out with probability 1/R, and ${gens} take about ${p.gspark} lifetimes.`;
    } else if (snap.shift > snapAt(Math.max(0, t - 5)).shift + 0.002) {
      head = "Conditions improving"; sub = "R rises on every site but is still below one everywhere. Units are assembled from the pool and die out within a few generations.";
    } else {
      head = "Only chemistry";
      sub = enceladus() ? `With this material and pH branch, units die before they make more of themselves (lifetime ${fmtDays(snap.tauDays)}). The alkaline branch shortens RNA lifetimes about a hundredfold; time at hot vents shortens them most.` : "The pool assembles a unit now and then; with R below one on every site each lineage dies out within a few generations.";
    }
    sparkTiles(s);
    const stage = $("stage");
    stage.replaceChildren(head);
    if (periodic()) { const dry = snap.shift > M.effectiveShift(p, 0); stage.append(el("span", { className: "phase " + (dry ? "dry" : "wet"), textContent: dry ? "dry phase" : "wet phase" })); }
    stage.append(el("small", { textContent: sub }));

    const sc = M.SCENARIOS[p.scenario];
    const cond = sc.factor === "env" ? (p.env.nonaqueous ? "not aqueous" : `${snap.T.toFixed(0)} °C · pH ${snap.pH}${p.env.cycle ? (snap.dry ? " · dry" : " · wet") : ""} · τ ${fmtDays(snap.tauDays)}`)
      : sc.factor === "r" ? `r × ${snap.fr.toFixed(2)}` : sc.factor === "τ" ? `τ × ${snap.ftau.toFixed(2)} (τ = ${(p.tau * snap.ftau).toFixed(1)})` : sc.factor === "q" ? `m = ${snap.m}` : "reference";
    const above = res.sites.filter((x) => x.base + snap.eff > 0);
    const estab = above.length ? above.reduce((a, x) => a + (1 - Math.pow(10, -(x.base + snap.eff))), 0) / above.length : 0;
    const rows = [
      ["conditions now", cond],
      [p.qOverride != null ? "fidelity q of a whole copy (material)" : "fidelity q now = (1 − 2⁻ᵐ)ᵏ", snap.q.toPrecision(3)],
      ["log10 R at the reference, mean over sites", `${p.meanLogR.toFixed(2)}${material() && material().logR ? " (" + material().logR.flag + ")" : " (assumed)"}`],
      ["sites with R > 1 now", `${s.above} of ${NS}`],
      ["the formula's share, Φ", `${(100 * s.pred / NS).toFixed(1)} %`],
    ];
    if (periodic()) rows.push(["sites with R̄ > 1 (cycle mean)", `${s.aboveEff} of ${NS}`]);
    rows.push([`establishment, mean 1 − 1/${Rw} above one`, `${(100 * estab).toFixed(1)} %`],
      ["sites holding an established lineage", `${s.litN} (own ${s.lit[0]} · caught ${s.lit[1]} · seeded ${s.lit[2]})`],
      ["ignitions so far", `own ${nOwn} · caught ${nCaught} · seeded ${nSeeded}`],
      [`of them where ${Rw} ≤ 1 · gone out`, `${nChance} · ${nOut}`],
      ["units · copies · pool now", `${s.units} · ${s.copies} · ${s.pool}`]);
    if (enceladus()) {
      const perDay = exportPerDay(t), toRing = perDay * 365.25 * ESCAPE;
      rows.push(["units leaving by the plume, per day", perDay.toPrecision(3)],
        ["reaching the E ring, per year (× 0.09)", toRing.toPrecision(3)],
        ["standing in the E ring (× grain lifetime)", (toRing * state.grainYears).toPrecision(3)],
        ["surviving impact on the moons, per year", (toRing * state.efficiency).toPrecision(3)]);
    }
    const dl = $("readout");
    dl.replaceChildren();
    for (const [k, v] of rows) dl.append(el("dt", { textContent: k }), el("dd", { textContent: v }));
    $("moments").querySelectorAll("button").forEach((b) => b.classList.toggle("past", +b.dataset.t <= t));
  }

  // the spark at a glance: the threshold, the first spark, the spark in hindsight, and the origin term against the run
  function sparkTiles(s) {
    const end = A.series[A.series.length - 1], k = idx(state.t), fx = (t) => (t === null ? "–" : `t ${fmtT(t)}`);
    const tile = (value, caption, colour, wide) => { const d = el("div", { className: "tile" + (wide ? " wide" : "") }, el("b", { textContent: value }), el("span", { textContent: caption })); d.style.setProperty("--tile", colour); return d; };
    const gap = A.firstCross !== null && A.firstOwn ? A.firstOwn.t - A.firstCross : null;
    const hind = A.lastingFirst;
    $("sparkstats").replaceChildren(
      tile(fx(A.firstCross), A.firstCross === null ? "R never passes one on any site" : "R first passes one on a site", "#e0a43a"),
      tile(A.firstOwn ? fx(A.firstOwn.t) : "none", gap !== null ? `first spark: ${fmtT(gap)} after the threshold` : "first spark: a lineage of " + p.gspark + " generations", "#ffe9a8"),
      tile(hind ? fx(hind.t) : "none", hind ? `spark in hindsight: the first lasting lineage is founded${A.firstCross === null || hind.t < A.firstCross ? ", before R = 1 anywhere" : ""}` : "no lineage lasts to the end", "#ffcc40"),
      tile(`${s.litN} / ${NS}`, `established lineages now (own ${s.lit[0]} · caught ${s.lit[1]} · seeded ${s.lit[2]})`, "#59d98e"),
      tile(TH ? `${s.holds} vs ${TH.expected[k].toFixed(1)}` : `${s.holds}`, TH ? "sites holding a unit now: observed vs the origin term (the site as one chain, D-0012): it predicts how many sites hold a unit, not which ones (D-0013)" : "sites holding a unit now (the origin term is not computed for these rates)", "#a0dcff", true),
      tile(TH ? `${end.holds} vs ${TH.expected[TH.expected.length - 1].toFixed(1)}` : `${end.holds}`, "at the end of the run: observed vs the origin term, which predicts how many sites hold a unit, not which ones (D-0013)" + (p.mig > 0 ? "; it also leaves out exchange between sites" : ""), "#ffffff", true),
    );
  }

  function moments() {
    const list = [], name = L.siteName, Rw = Rword();
    if (A.firstCross !== null) list.push([A.firstCross, "R = 1 first crossed on a site", null]);
    if (A.firstOwn) list.push([A.firstOwn.t, `first spark, ${name(A.firstOwn.site)}`, A.firstOwn.site]);
    if (A.firstCaught) list.push([A.firstCaught.t, `first caught from a neighbour, ${name(A.firstCaught.site)}`, A.firstCaught.site]);
    if (A.firstSeeded) list.push([A.firstSeeded.t, `first seeded by influx, ${name(A.firstSeeded.site)}`, A.firstSeeded.site]);
    if (A.lastingFirst) list.push([A.lastingFirst.t, `first founding of a lineage that lasts, ${name(A.lastingFirst.site)} (known only at the end)`, A.lastingFirst.site]);
    if (A.firstChance) list.push([A.firstChance.t, `first ignition where ${Rw} ≤ 1, ${name(A.firstChance.site)}`, A.firstChance.site]);
    if (p.cut !== null) list.push([p.cut, "drive cut", null]);
    if (p.close !== null) list.push([p.close, "sites closed", null]);
    const end = A.series[A.series.length - 1];
    list.push([p.tEnd, `end: ${end.litN} sites keep a lineage` + (end.litBelow ? ` (${end.litBelow} with ${Rw} ≤ 1)` : ""), null]);
    list.sort((a, b) => a[0] - b[0]);
    const box = $("moments");
    box.replaceChildren();
    for (const [t, text, site] of list) {
      const b = el("button", { type: "button" }, el("i", { textContent: `t ${fmtT(t)}` }), text);
      b.dataset.t = t;
      b.addEventListener("click", () => { if (site !== null) selected = site; setTime(t); });
      box.append(b);
    }
  }

  function legend() {
    const box = $("legend"), txt = (s) => document.createTextNode(s);
    const sw = (c) => { const s = el("span", { className: "sw" }); s.style.background = FW.css(c); return s; };
    const line = (...kids) => box.append(el("div", null, ...kids));
    box.replaceChildren();
    if (state.colour === "gen") line(txt("colour: generation made on the site"), sw(GEN[0]), txt("0"), sw(GEN[2]), txt(`${Math.round(p.gspark / 2)}`), sw(GEN[4]), txt(`${p.gspark}+ (spark)`));
    if (state.colour === "age") line(txt("colour: age"), sw(VIRIDIS[0]), txt("new"), sw(VIRIDIS[2]), txt("10"), sw(VIRIDIS[4]), txt("100+"));
    if (state.colour === "origin") line(txt("colour: founder of the lineage"), sw(KIND_RGB.own), txt("made on the site"), sw(KIND_RGB.caught), txt("from a neighbour"), sw(KIND_RGB.seeded), txt("from outside"));
    if (L.name === "sphere") line(txt("brown: the rocky core with 64 vents, most near the south pole · blue: the ocean · white: the ice shell · south: the plume, export from the vents"));
    line(txt(`floor: log R of the site now, blue below one, amber above · dim ring: ${Rword()} > 1 · lamp and bright ring: an established lineage · white beam: an ignition · gold: the founding of a lineage that lasts · red ring: went out`));
    box.append(el("div", { className: "hint", textContent: "drag to rotate · wheel to zoom · click a site for its history · keys: space play, C colours" }));
  }

  /* ---------------- the 3D frame ---------------- */
  const view = FW.Scene3D($("gl"), $("tags"), { onPick: (si) => { selected = si; showTime(); }, sites: NS });
  if (!view.ok) $("nogl").hidden = false;
  const ageColour = (age) => FW.ramp(VIRIDIS, Math.log10(age + 0.3) / 2);
  const genColour = (gen) => FW.ramp(GEN, gen / p.gspark);
  const floorColour = (logR) => { const w = Math.max(-1, Math.min(1, logR / 0.6)); return w < 0 ? [0.14, 0.2 + 0.2 * -w, 0.36 + 0.36 * -w] : [0.36 + 0.5 * w, 0.27 + 0.24 * w, 0.12]; };
  function lastIgnition(si, t) { let e = null; for (const x of A.bySite[si]) if (x.t <= t) e = x; return e; }
  function unitHeight(type, gen) {
    const lv = L.level;
    if (type === 2) return lv.copy;
    const f = gen / p.gspark;
    return f < 1 ? lv.u0 + (lv.spark - lv.u0) * f : lv.spark + 0.15 * (lv.spark - lv.u0) * (1 - Math.exp(-(gen - p.gspark) / 10));
  }
  const unitPos = (si, type, id, gen) => L.at(si, unitHeight(type, gen) + (FW.hash(id * 7 + 3) - 0.5) * L.vjit * (type === 2 ? 1.8 : 1), (FW.hash(id) - 0.5) * L.jitter, (FW.hash(id * 13 + 5) - 0.5) * L.jitter);

  function buildFrame() {
    const t = state.t, snap = snapAt(t), lv = L.level;
    const tris = [], lines = [], glow = [], pts = [];
    res.sites.forEach((s, si) => {
      let c = floorColour(s.base + snap.shift);
      const e = lastIgnition(si, t), age = e ? t - e.t : Infinity;
      const flash = e && e.kind !== "out" && age < FLASH ? 1 - age / FLASH : 0;
      if (flash) c = c.map((v) => v + (1 - v) * 0.75 * flash);
      L.tile(tris, si, c);
      if (s.base + snap.eff > 0) L.ring(lines, si, L.half + 0.05, 0.02, [0.85, 0.66, 0.25], 0.8);
      const lit = snap.lit[si], post = L.postBase(si), top = L.at(si, lv.lamp, L.name === "grid" ? L.half : 0, L.name === "grid" ? L.half : 0);
      if (lit >= 0) {
        const kc = KIND_RGB[KIND[lit]];
        L.ring(lines, si, L.half + 0.1, 0.03, kc, 1); L.ring(lines, si, L.half + 0.14, 0.03, kc, 0.6);
        lines.push(...post, ...kc, 0.45, ...top, ...kc, 0.45);
        glow.push(...top, ...kc, 1, (L.name === "grid" ? 15 : 8) + 14 * flash);
      } else if (TH) {
        const P = TH.sites[si][idx(t)];
        if (P > 0.02) glow.push(...top, 0.75, 0.85, 1.0, 0.75 * P, (L.name === "grid" ? 6 : 3) + 12 * P);
      }
      const lf = A.lasting[si];
      if (lf !== null && Math.abs(t - lf) < FLASH / 2) {
        const w = 1 - Math.abs(t - lf) / (FLASH / 2);
        glow.push(...L.at(si, lv.u0, 0, 0), 1.0, 0.8, 0.25, w, 22 * w + 6);
        L.ring(lines, si, L.half + 0.18, 0.03, [1.0, 0.8, 0.25], w);
      }
      if (flash) {
        lines.push(...L.at(si, 0.05, 0, 0), 1, 1, 1, flash, ...L.at(si, lv.beam, 0, 0), 1, 1, 1, 0.15 * flash);
        glow.push(...L.at(si, lv.spark, 0, 0), 1, 1, 1, flash, 40 * flash + 8);
      }
      if (e && e.kind === "out" && age < FLASH) L.ring(lines, si, L.half + 0.1, 0.03, KIND_RGB.out, 1 - age / FLASH);
      if (selected === si) L.ring(lines, si, L.half + 0.22, 0.04, [1, 1, 1], 1);
      for (let j = 0; j < snap.pool[si]; j++) {
        const h = si * 7919 + j * 104729;
        pts.push(...L.at(si, lv.pool + (FW.hash(h + 1) - 0.5) * 0.2 * L.vjit / 0.28, (FW.hash(h) - 0.5) * L.jitter, (FW.hash(h + 2) - 0.5) * L.jitter), 0.42, 0.6, 0.72, 1, L.name === "grid" ? 3.6 : 2);
      }
    });
    L.decor(lines, pts, glow, { t, gspark: p.gspark, exportRate: enceladus() ? exportPerDay(t) : 0, system: state.system });
    const where = new Map(), small = L.name === "grid" ? 1 : 0.55;
    for (let i = 0; i < snap.n; i++) {
      const o = i * REC, si = snap.a[o], ty = snap.a[o + 1], birth = snap.a[o + 2], id = snap.a[o + 3], origin = snap.a[o + 5], gen = snap.a[o + 6];
      const pos = unitPos(si, ty, id, gen);
      if (ty === 1) where.set(id, pos);
      let c = state.colour === "age" ? ageColour(Math.max(0, snap.t - birth)) : state.colour === "origin" ? KIND_RGB[KIND[origin]] : genColour(gen);
      if (ty === 2) c = c.map((v) => 0.45 * v + 0.12);
      pts.push(...pos, ...c, 1, (ty === 1 ? 7 : 4.2) * small);
    }
    for (let i = 0; i < snap.n; i++) {
      const o = i * REC, parent = snap.a[o + 4], age = snap.t - snap.a[o + 2], si = snap.a[o], ty = snap.a[o + 1], id = snap.a[o + 3], gen = snap.a[o + 6], moved = snap.a[o + 8];
      if (moved >= 0 && snap.t - moved < 4) {
        const b = unitPos(si, ty, id, gen), from = L.at(snap.a[o + 9], unitHeight(ty, gen), 0, 0), a = 1 - (snap.t - moved) / 4;
        lines.push(...from, 1, 0.55, 0.2, 0.9 * a, ...b, 1, 0.55, 0.2, 0.9 * a);
      }
      if (parent < 0 || age > 6) continue;
      const pa = where.get(parent);
      if (!pa) continue;
      const b = unitPos(si, ty, id, gen), c = genColour(gen), a = 0.8 * (1 - age / 6);
      lines.push(...pa, ...c, a, ...b, ...c, a);
    }
    view.frame({ tris, lines, pts, glow }, (mvp, w, h) => L.tags({ gspark: p.gspark, system: state.system }, mvp, w, h));
  }

  /* ---------------- site details ---------------- */
  function showSite() {
    const box = $("siteinfo");
    if (selected === null) { box.hidden = true; return; }
    const si = selected, s = res.sites[si], t = state.t, snap = snapAt(t);
    let units = 0, copies = 0, deepest = -1;
    for (let i = 0; i < snap.n; i++) { const o = i * REC; if (snap.a[o] !== si) continue; if (snap.a[o + 1] === 1) { units++; deepest = Math.max(deepest, snap.a[o + 6]); } else copies++; }
    const Rnow = Math.pow(10, s.base + snap.shift), Reff = Math.pow(10, s.base + snap.eff);
    const firstIgn = A.bySite[si].filter((e) => e.t <= t).find((e) => e.kind !== "out"), lit = snap.lit[si];
    const close = el("button", { className: "close", textContent: "×", type: "button", title: "close" });
    close.addEventListener("click", () => { selected = null; showTime(); });
    const lines = [
      `R now ${Rnow.toFixed(2)}` + (periodic() ? ` · R̄ ${Reff.toFixed(2)}` : "") + ` · at the reference ${Math.pow(10, s.base).toFixed(2)}`,
      lit >= 0 ? `holds an established lineage (${KIND[lit]})` : "no established lineage now",
      firstIgn ? `first ignition at t = ${fmtT(firstIgn.t)} (${firstIgn.kind}${firstIgn.chance ? ", by chance" : ""})` : "no ignition yet",
      A.lasting[si] !== null ? `the lineage that lasts to the end was founded at t = ${fmtT(A.lasting[si])} (known only at the end)` : "no lineage lasts to the end",
      `units ${units} (deepest generation ${deepest < 0 ? "–" : deepest}) · copies ${copies} · pool ${snap.pool[si]}`,
      Reff > 1 ? `a founder establishes with probability 1 − 1/R = ${(100 * (1 - 1 / Reff)).toFixed(0)} % (linear; less on a small site)` : "below one: every lineage dies out in the end",
      TH ? `the site as one chain (formula, no exchange): P(holds a unit now) = ${(100 * TH.sites[si][idx(t)]).toFixed(0)} %; observed: ${units ? "yes" : "no"}` : "formula not computed for these rates",
    ];
    const cv = el("canvas", { width: 492, height: 150 });
    const c = cv.getContext("2d"), W = cv.width, H = cv.height, X = (tt) => 6 + (tt / p.tEnd) * (W - 12);
    const counts = res.snaps.map((sn) => { let n = 0; for (let i = 0; i < sn.n; i++) if (sn.a[i * REC] === si && sn.a[i * REC + 1] === 1) n++; return n; });
    const max = Math.max(4, ...counts), Y = (v) => H - 22 - (v / max) * (H - 40);
    c.fillStyle = "rgba(224,164,58,0.18)";
    res.snaps.forEach((sn) => { if (s.base + sn.eff > 0) c.fillRect(X(sn.t), 8, X(p.snap) - X(0) + 0.5, H - 30); });
    c.strokeStyle = "#59d98e"; c.lineWidth = 2.5; c.beginPath();
    counts.forEach((n, i) => (i ? c.lineTo(X(res.snaps[i].t), Y(n)) : c.moveTo(X(0), Y(n)))); c.stroke();
    for (const e of A.bySite[si]) { c.fillStyle = FW.css(KIND_RGB[e.kind]); c.fillRect(X(e.t) - 1.5, 4, 3, e.kind === "out" ? 10 : 18); }
    c.setLineDash([5, 4]); c.strokeStyle = "#8a93a3"; c.lineWidth = 1.5;
    for (const v of [p.cut, p.close]) if (v !== null) { c.beginPath(); c.moveTo(X(v), 4); c.lineTo(X(v), H - 20); c.stroke(); }
    c.setLineDash([]);
    if (TH) { const P = TH.sites[si], YP = (v) => H - 22 - v * (H - 40); c.strokeStyle = "rgba(255,255,255,0.95)"; c.lineWidth = 2; c.setLineDash([7, 4]); c.beginPath(); P.forEach((v, i) => (i ? c.lineTo(X(i * p.snap), YP(v)) : c.moveTo(X(0), YP(v)))); c.stroke(); c.setLineDash([]); }
    c.fillStyle = "#ffffff"; c.fillRect(X(t) - 1.5, 4, 3, H - 24);
    c.fillStyle = "#a4abb8"; c.font = "19px system-ui";
    c.fillText(`units, max ${max}; amber: ${Rword()} > 1; dashed: P(holds a unit), 0–1`, 6, H - 3);
    box.replaceChildren(close, el("h3", { textContent: L.siteName(si) }), el("div", null, ...lines.map((l) => el("div", { textContent: l }))), cv);
    box.hidden = false;
  }

  /* ---------------- the timeline ---------------- */
  const timeline = FW.Timeline($("timeline"), { onSeek: (t) => setTime(Math.round(t / p.snap) * p.snap) });
  function drawTimeline() {
    const S = A.series, pairs = (key) => S.map((s) => [s.t, s[key]]);
    const ticks = [];
    for (let t = 0; t <= p.tEnd + 1e-9; t += 5 * p.tau) ticks.push({ t, label: t === 0 ? "0" : p.scenario === "env" || p.material ? fmtDays(t * p.tauRefDays / 10) : fmtT(t), sub: `${fmtT(t / p.tau)} τ` });
    const lines = [{ values: pairs("pred"), style: "rgba(232,224,200,0.85)", width: 1.5, dash: [2, 3] }];
    if (periodic()) lines.push({ values: pairs("aboveEff"), style: "rgba(217,164,65,0.95)", width: 1.5, dash: [6, 4] });
    lines.push({ values: pairs("litN"), style: "#59d98e", width: 2.5 }, { values: pairs("litBelow"), style: "rgba(255,93,93,0.9)", width: 1.5 }, { values: pairs("holds"), style: "rgba(160,220,255,0.9)", width: 1.2 });
    if (TH) lines.push({ values: Array.from(TH.expected, (v, i) => [i * p.snap, v]), style: "rgba(255,255,255,0.95)", width: 1.6, dash: [7, 4] });
    if (enceladus()) { const mx = Math.max(1, S[S.length - 1].exported); lines.push({ values: S.map((s) => [s.t, s.exported]), max: mx, style: "rgba(255,204,64,0.9)", width: 1.4, dash: [3, 3] }); }
    const events = [];
    for (const e of A.ign) { events.push({ t: e.t, colour: FW.css(KIND_RGB[e.kind]), shape: "bar" }); if (e.chance) events.push({ t: e.t, colour: "#ff5d5d", shape: "dot", row: 1 }); }
    A.lasting.forEach((v) => { if (v !== null) events.push({ t: v, colour: "#ffcc40", shape: "diamond", row: 2 }); });
    for (const e of A.outs) events.push({ t: e.t, colour: "#ff5d5d", shape: "cross", row: 3 });
    const marks = [];
    if (p.cut !== null && p.cut === p.close) marks.push({ t: p.cut, label: "drive cut, sites closed" });
    else { if (p.cut !== null) marks.push({ t: p.cut, label: "drive cut" }); if (p.close !== null) marks.push({ t: p.close, label: "closed" }); }
    timeline.draw({
      tEnd: p.tEnd, yMax: NS, laneLabel: "ignitions", yLabels: [[0, "0"], [NS / 2, ""], [NS, `${NS} sites`]], ticks,
      areas: [{ values: pairs("above"), fill: "rgba(217,164,65,0.30)" }], lines, events, marks, cursor: state.t,
      overlay: (c, X, Y, g, o) => {   // threshold crossed, first spark, and the gap between them
        c.textAlign = "left"; c.font = "11px system-ui";
        if (A.firstCross !== null) { const x = X(A.firstCross); c.fillStyle = "#e0a43a"; c.beginPath(); c.moveTo(x, g.P0 - 9); c.lineTo(x + 5, g.P0 - 4); c.lineTo(x, g.P0 + 1); c.lineTo(x - 5, g.P0 - 4); c.fill(); }
        if (!A.firstOwn) return;
        const x = X(A.firstOwn.t);
        c.fillStyle = "#ffffff"; c.beginPath(); c.arc(x, g.E0 - 2, 4, 0, 2 * Math.PI); c.fill();
        if (A.firstCross === null || A.firstOwn.t <= A.firstCross) return;
        const x0 = X(A.firstCross), y = g.P0 - 4;
        c.strokeStyle = "rgba(255,255,255,0.6)"; c.lineWidth = 1; c.beginPath(); c.moveTo(x0 + 6, y); c.lineTo(x - 2, y); c.moveTo(x - 2, y - 3); c.lineTo(x - 2, y + 3); c.stroke();
        const label = `${fmtT(A.firstOwn.t - A.firstCross)} from R = 1 to the first spark`;
        c.fillStyle = "#e8eaee";
        c.fillText(label, Math.max(o.left + 4, x0 + 8), y + 15);   // inside the plot's top, clear of the event rows
        c.textAlign = "left";
      },
    });
    $("k-export").hidden = !enceladus();
  }

  /* ---------------- wiring ---------------- */
  const slider = $("t");
  function setTime(t) { state.t = Math.max(0, Math.min(p.tEnd, t)); slider.value = state.t; showTime(); }
  function showTime() {
    $("t-out").textContent = `${fmtT(state.t)}  (${(state.t / p.tau).toFixed(1)} τ${p.scenario === "env" || p.material ? " ≈ " + fmtDays(state.t * p.tauRefDays / 10) : ""})`;
    panel(); drawTimeline(); showSite();
    if (view.ok) { buildFrame(); view.draw(); }
  }
  function rebuild() {
    sel.value = p.scenario === "env" ? "env:" + p.envId : p.scenario;
    $("scenario-note").textContent = M.SCENARIOS[p.scenario].note;
    slider.max = p.tEnd; slider.step = p.snap;
    res = M.simulate(p); A = analyse(); TH = siteTheory();
    moments(); legend(); showTime();
  }
  let timer = null;
  function schedule() { clearTimeout(timer); timer = setTimeout(rebuild, 150); }
  slider.addEventListener("input", () => setTime(+slider.value));
  $("cut").addEventListener("click", () => { p.cut = state.t; rebuild(); });
  $("close").addEventListener("click", () => { p.close = state.t; rebuild(); });
  $("reset").addEventListener("click", () => { if (!enceladus()) { p.cut = DEF.cut; p.close = DEF.close; } state.t = 0; slider.value = 0; rebuild(); });
  $("system").addEventListener("click", () => {
    state.system = !state.system;
    view.setCamera(state.system ? L.systemCamera : { dist: L.camera.dist, target: L.camera.target.slice(), el: L.camera.el });
    setLayout(); showTime();
  });
  function play(on) {
    state.playing = on; $("play").textContent = on ? "Pause" : "Play";
    if (on) { if (state.t >= p.tEnd) state.t = 0; requestAnimationFrame(tick); }
  }
  $("play").addEventListener("click", () => play(!state.playing));
  function tick() { if (!state.playing) return; setTime(state.t + p.snap); if (state.t >= p.tEnd) { play(false); return; } setTimeout(() => requestAnimationFrame(tick), 45); }
  document.addEventListener("keydown", (e) => {
    if ($("view-scene").hidden) return;
    if (e.target.closest && e.target.closest("input, select, textarea, button")) return;
    if (e.key === " ") { e.preventDefault(); play(!state.playing); }
    if (e.key === "c" || e.key === "C") { const i = COLOURS.findIndex((x) => x[0] === state.colour); setColour(COLOURS[(i + 1) % COLOURS.length][0]); }
  });
  window.addEventListener("resize", () => { if (res) { drawTimeline(); view.draw(); } });
  if (window.ResizeObserver) new ResizeObserver(() => { if (res && !$("view-scene").hidden) { drawTimeline(); view.draw(); } }).observe($("viewport"));
  $("legendbtn").addEventListener("click", () => { const box = $("legend"); box.hidden = !box.hidden; $("legendbtn").setAttribute("aria-expanded", String(!box.hidden)); });
  FW.on("tab", (id) => { if (id === "tab-scene" && res) { drawTimeline(); view.draw(); } });

  // a deep link such as index.html#view=scene&env=enceladus&branch=A&material=QT45-plus&t=120&site=19 opens a moment
  const h = FW.hashParams();
  if (h.scenario && M.SCENARIOS[h.scenario] && h.scenario !== "env") chooseScenario(h.scenario);
  if (h.env) chooseScenario("env:" + h.env);
  if (h.branch && p.env && p.env.branches && p.env.branches[h.branch]) { p.env.branch = h.branch; p.env.pH = p.env.branches[h.branch].pH; }
  if (h.material) chooseMaterial(h.material);
  if (h.t) state.t = +h.t;
  if (h.cut) p.cut = h.cut === "none" ? null : +h.cut;
  if (h.close) p.close = h.close === "none" ? null : +h.close;
  if (h.site) selected = Math.max(0, Math.min(NS - 1, +h.site));
  if (h.colour && COLOURS.some((c) => c[0] === h.colour)) state.colour = h.colour;
  if (h.system === "1" && enceladus()) state.system = true;
  for (const key of ["meanLogR", "spread", "k", "m", "K", "J", "u", "I", "mig", "gspark"]) if (h[key] !== undefined && h[key] !== "") sliders.set(key, +h[key]);
  setLayout();
  if (state.system) view.setCamera(L.systemCamera);
  setColour(state.colour); matCard(); envEditor();
  slider.value = state.t;
  rebuild();
  window.SCENE = { result: () => res, analysis: () => A, params: p, state, layout: () => L.name };
})();
