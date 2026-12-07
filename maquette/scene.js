// FORMULA-OF-LIFE 3D scene: where is the spark? Plain WebGL2, no dependencies, opens from file://.
// The model is in spark-model.js (window.SPARK); its defaults come from data.js (window.FOL). This file only draws.
(function () {
  "use strict";
  const F = window.FOL, M = window.SPARK, $ = (id) => document.getElementById(id);
  const G = M.G, NS = M.NS, REC = M.REC;
  const p = M.defaults(F);
  const DEF = Object.assign({}, p);
  const state = { t: 0, playing: false, colour: "gen" };
  let res = null, A = null, selected = null;
  const FLASH = 8;                      // how long an ignition flashes, in time units
  const KIND = ["own", "caught", "seeded"];
  const KIND_RGB = { own: [1.0, 0.86, 0.42], caught: [1.0, 0.52, 0.2], seeded: [0.68, 0.7, 0.76], out: [1.0, 0.36, 0.36] };
  const css = (c, a = 1) => `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${a})`;
  const siteName = (si) => `${si % G + 1},${Math.floor(si / G) + 1}`;
  const fmtT = (t) => (Math.round(t * 10) / 10).toString();

  /* ---------------- controls ---------------- */
  const opt = (value, text) => Object.assign(document.createElement("option"), { value, textContent: text });
  const sel = $("scenario");
  const og1 = Object.assign(document.createElement("optgroup"), { label: "abstract scenarios: one factor of R in time" });
  for (const key in M.SCENARIOS) if (key !== "env") og1.appendChild(opt(key, M.SCENARIOS[key].title));
  const og2 = Object.assign(document.createElement("optgroup"), { label: "environments: physical units, editable" });
  for (const pr of F.presets || []) og2.appendChild(opt("env:" + pr.id, pr.name));
  sel.append(og1, og2);
  sel.addEventListener("change", () => { chooseScenario(sel.value); rebuild(); });
  function chooseScenario(v) {
    if (v.startsWith("env:")) {
      const pr = (F.presets || []).find((x) => x.id === v.slice(4));
      if (!pr) return;
      p.scenario = "env"; p.envId = pr.id; p.env = JSON.parse(JSON.stringify(pr));
      if (pr.branches) { p.env.branch = "B"; p.env.pH = pr.branches.B.pH; }
    } else if (M.SCENARIOS[v]) { p.scenario = v; p.env = null; p.envId = null; }
    envEditor();
  }

  // materials: each sets what was measured, and leaves the rest to the sliders as assumptions
  const RNA_GROUPS = new Set(["RNA ligase", "RNA polymerase", "RNA network", "nonenzymatic", "reference from life"]);
  const msel = $("material");
  msel.appendChild(opt("", "abstract unit: every factor a slider"));
  const groups = {};
  for (const m of F.materials || []) (groups[m.group] = groups[m.group] || []).push(m);
  for (const g in groups) {
    const og = Object.assign(document.createElement("optgroup"), { label: g });
    for (const m of groups[g]) og.appendChild(opt(m.id, m.name));
    msel.appendChild(og);
  }
  msel.addEventListener("change", () => { chooseMaterial(msel.value); rebuild(); });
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
      if (mat.tau.half_life_days) {
        p.tauRefDays = mat.tau.half_life_days / Math.LN2;
        p.ref = { T_C: mat.tau.T_C, pH: mat.tau.pH, Mg10: (mat.tau.Mg_mM || 0) >= 5 };
      }
      if (mat.logR) setParam("meanLogR", mat.logR.value);
    }
    msel.value = p.material || "";
    matCard();
    envEditor();
  }
  const flagClass = (f) => { const x = String(f || "-").trim(); return x === "-" ? "none" : x[0] === "M" ? "m" : x[0] === "I" ? "i" : x[0] === "X" ? "x" : x[0] === "S" ? "s" : ""; };
  const badge = (f) => Object.assign(document.createElement("span"), { className: "flag " + flagClass(f), textContent: f === "-" ? "not measured" : f });
  function links(box, urls) {
    const d = document.createElement("div");
    d.className = "src";
    urls.forEach((u, i) => { if (i) d.append(" · "); d.append(Object.assign(document.createElement("a"), { href: u, textContent: u.replace(/^https?:\/\/(www\.)?/, ""), target: "_blank", rel: "noopener" })); });
    box.append(d);
  }
  function fmtDays(d) {
    if (!isFinite(d)) return "–";
    if (d < 1 / 24) return `${(d * 1440).toPrecision(2)} min`;
    if (d < 1) return `${(d * 24).toPrecision(2)} h`;
    if (d < 365.25) return `${d.toPrecision(3)} d`;
    const y = d / 365.25;
    return y < 1e4 ? `${y.toPrecision(3)} yr` : `${y.toExponential(1)} yr`;
  }
  function matCard() {
    const box = $("matcard"), mat = material();
    box.replaceChildren();
    if (!mat) { box.textContent = "An abstract unit: R, its spread, q and the lifetime are all set by the sliders, as assumptions."; return; }
    box.append(Object.assign(document.createElement("h4"), { textContent: mat.name }));
    if (!/^exponential/.test(mat.form)) box.append(Object.assign(document.createElement("div"), { className: "warnform",
      textContent: `Kinetic form: ${mat.form}. R = r·q·τ is not the right form for this class; the scene runs it as if it were exponential.` }));
    const dl = document.createElement("dl");
    for (const [k, v] of [["r", mat.r], ["q", mat.q], ["τ", mat.tau]]) {
      const dd = document.createElement("dd");
      dd.append(document.createTextNode(v.text), badge(v.flag));
      dl.append(Object.assign(document.createElement("dt"), { textContent: k }), dd);
    }
    box.append(dl);
    const lines = [];
    lines.push(mat.logR ? `log10 R at its reference conditions: ${mat.logR.value} (${mat.logR.flag}; ${mat.logR.text}).`
      : "R was not measured for this class: the slider 'mean log10 R' is an assumption.");
    lines.push(p.qOverride != null ? `The scene uses q = ${p.qOverride.toPrecision(3)} for a whole copy${mat.q.per_copy != null ? "" : " (per-site fidelity to the power of the length: inferred)"}.`
      : "q of a whole copy is not known: the scene uses the copy-number rule (sliders k and m).");
    lines.push(mat.tau.half_life_days ? `Reference lifetime ${fmtDays(p.tauRefDays)} (mean; half-life ${mat.tau.half_life_days} d).` : `Lifetime not measured: the scene assumes ${fmtDays(p.tauRefDays)} at the reference conditions.`);
    lines.push(p.tauLaw === "rna" ? "In an environment, τ moves with the RNA cleavage law (Li & Breaker 1999): extrapolated outside 20–30 °C and pH 6–10." : "No measured law moves τ for this class: the environment leaves it unchanged.");
    if (mat.note) lines.push(mat.note + ".");
    for (const l of lines) box.append(Object.assign(document.createElement("div"), { textContent: l }));
    links(box, mat.sources);
  }
  function envEditor() {
    const box = $("envbox");
    if (p.scenario !== "env" || !p.env) { box.hidden = true; return; }
    const e = p.env;
    box.hidden = false;
    box.replaceChildren(Object.assign(document.createElement("h4"), { textContent: e.name }));
    if (e.branches) {
      const b = document.createElement("div");
      b.className = "branches";
      for (const key in e.branches) {
        const btn = Object.assign(document.createElement("button"), { type: "button", textContent: `branch ${key}: ${e.branches[key].label}` });
        btn.setAttribute("aria-pressed", String(e.branch === key));
        btn.addEventListener("click", () => { e.branch = key; e.pH = e.branches[key].pH; envEditor(); schedule(); });
        b.append(btn);
      }
      box.append(b);
    }
    const f = document.createElement("div");
    f.className = "fields";
    const field = (label, value, step, set, flag) => {
      const inp = Object.assign(document.createElement("input"), { type: "number", value, step });
      inp.addEventListener("change", () => { set(+inp.value); schedule(); });
      f.append(Object.assign(document.createElement("label"), { textContent: label }), inp);
      if (flag) f.append(Object.assign(document.createElement("small"), { textContent: flag }));
    };
    if (e.nonaqueous) f.append(Object.assign(document.createElement("small"), { textContent: "Not aqueous: no production by water-based chemistry (R = 0)." }));
    else {
      field(e.cooling ? "temperature at the start, °C" : "temperature, °C", e.T_C, 1, (v) => { e.T_C = v; }, e.flags.T);
      if (e.cooling) field("temperature at the end, °C", e.cooling.T_end_C, 1, (v) => { e.cooling.T_end_C = v; }, null);
      if (e.pH !== null) field("pH", e.pH, 0.1, (v) => { e.pH = v; }, e.flags.pH);
      const mg = Object.assign(document.createElement("input"), { type: "checkbox", checked: Boolean(e.Mg10) });
      mg.addEventListener("change", () => { e.Mg10 = mg.checked; schedule(); });
      f.append(Object.assign(document.createElement("label"), { textContent: "Mg2+ 10 mM (speeds RNA cleavage)" }), mg);
      if (e.cycle) {
        field("cycle period, days", e.cycle.period_days, 1, (v) => { e.cycle.period_days = Math.max(1, v); }, e.flags.cycle);
        field("dry fraction of a cycle", e.cycle.dry_fraction, 0.05, (v) => { e.cycle.dry_fraction = Math.min(0.95, Math.max(0, v)); }, null);
        field("concentration factor when dry (× r)", e.cycle.concentration, 1, (v) => { e.cycle.concentration = Math.max(1, v); }, e.flags.concentration + " · r proportional to concentration is an assumption");
      }
      if (e.vent) {
        field("fraction of time at vents", e.vent.f_hot, 0.005, (v) => { e.vent.f_hot = Math.min(1, Math.max(0, v)); }, e.flags.f_hot);
        field("vent temperature, °C", e.vent.T_hot_C, 1, (v) => { e.vent.T_hot_C = v; }, null);
      }
      if (e.export_per_day !== undefined) field("export by the plume, per day", e.export_per_day, 0.001, (v) => { e.export_per_day = Math.max(0, v); }, e.flags.export);
      const mat = material();
      if (!mat || !mat.tau.half_life_days) field("assumed lifetime at 25 °C, pH 7, days", +p.tauRefDays.toPrecision(3), 1, (v) => { assumedTauDays = Math.max(0.001, v); p.tauRefDays = assumedTauDays; }, "not measured for this material");
    }
    box.append(f);
    for (const [k, v] of [["supply", e.supply], ["what limits R", e.limits], ["window", e.window]])
      box.append(Object.assign(document.createElement("div"), { textContent: `${k}: ${v}` }));
    links(box, e.sources);
  }
  function setParam(key, v) { p[key] = v; if (inputs[key]) { inputs[key][0].value = v; inputs[key][1].textContent = v; } }

  const PARAMS = [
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
  ];
  const inputs = {};
  for (const [key, label, min, max, step] of PARAMS) {
    const row = document.createElement("label");
    row.className = "ctl";
    const name = document.createElement("span");
    name.textContent = label;
    const input = Object.assign(document.createElement("input"), { type: "range", min, max, step, value: p[key] });
    const out = document.createElement("output");
    out.textContent = p[key];
    input.addEventListener("input", () => { p[key] = +input.value; out.textContent = p[key]; schedule(); });
    inputs[key] = [input, out];
    row.append(name, input, out);
    $("params").appendChild(row);
  }

  const COLOURS = [["gen", "generation"], ["age", "age"], ["origin", "origin"]];
  const cBox = $("colours");
  cBox.append(Object.assign(document.createElement("span"), { textContent: "colour units by" }));
  for (const [key, label] of COLOURS) {
    const b = Object.assign(document.createElement("button"), { type: "button", textContent: label });
    b.dataset.key = key;
    b.addEventListener("click", () => setColour(key));
    cBox.append(b);
  }
  function setColour(key) {
    state.colour = key;
    cBox.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.key === key)));
    legend();
    if (res) showTime();
  }

  const LAMPS = [
    ["drive", "drive on", "#5fd38a"],
    ["open", "open to outside and neighbours", "#5aa9ff"],
    ["above", "R > 1 somewhere", "#e0a43a"],
    ["spark", "spark", "#ffe9a8"],
    ["caught", "caught from a neighbour", "#ff8a3c"],
    ["lit", "established lineages", "#59d98e"],
    ["chance", "ignited where R ≤ 1", "#ff5d5d"],
    ["kept", "keeps itself without drive", "#3dff8f"],
  ];
  const lampEl = {};
  for (const [id, label, colour] of LAMPS) {
    const d = document.createElement("div");
    d.className = "lamp";
    d.style.setProperty("--lamp", colour);
    const b = Object.assign(document.createElement("b"), { textContent: label }), s = document.createElement("small");
    const span = document.createElement("span");
    span.append(b, s);
    d.append(document.createElement("i"), span);
    $("lamps").append(d);
    lampEl[id] = [d, s, b];
  }
  function lamp(id, mode, text) { const [d, s] = lampEl[id]; d.className = "lamp" + (mode ? " " + mode : ""); s.textContent = text; }

  /* ---------------- analysis of one run ---------------- */
  function phi(x) {
    const s = x < 0 ? -1 : 1, z = Math.abs(x) / Math.SQRT2, tt = 1 / (1 + 0.3275911 * z);
    const y = 1 - (((((1.061405429 * tt - 1.453152027) * tt) + 1.421413741) * tt - 0.284496736) * tt + 0.254829592) * tt * Math.exp(-z * z);
    return 0.5 * (1 + s * y);
  }
  const share = (shift) => (p.spread > 0 ? phi((p.meanLogR + shift) / p.spread) : (p.meanLogR + shift > 0 ? 1 : 0));
  const periodic = () => { const sc = M.SCENARIOS[p.scenario]; return Boolean(sc.period && sc.period(p)); };

  // The formula for every site: the site as one chain (founders, births with saturation, losses), on a grid of the
  // sites' log10 R and interpolated; skipped when the rates are too fast for the chain at this resolution.
  let TH = null;
  function siteTheory() {
    const h = 0.25, bases = res.sites.map((s) => s.base), lo = Math.min(...bases), hi = Math.max(...bases), GN = hi > lo ? 21 : 1;
    let fastest = 0;
    for (let t = 0; t <= p.tEnd; t += 5) { const c = M.conditions(p, t); fastest = Math.max(fastest, 1 / (p.tau * c.ftau), Math.pow(10, hi) / p.tau * c.fr * c.ftau); }
    if (!isFinite(fastest) || fastest * h * Math.floor(p.K) > 600) return null;
    const grid = [];
    for (let g = 0; g < GN; g++) grid.push(M.sparkSiteChain(p, GN === 1 ? lo : lo + (hi - lo) * g / (GN - 1), h).kept);
    const nsnap = res.snaps.length, at = (arr, t) => arr[Math.min(arr.length - 1, Math.round(t / h))];
    const sites = bases.map((b) => {
      const x = GN === 1 ? 0 : Math.min(GN - 1.000001, (b - lo) / (hi - lo) * (GN - 1)), i0 = Math.floor(x), w = x - i0;
      const out = new Float32Array(nsnap);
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
      const lit = [0, 0, 0];
      for (let si = 0; si < NS; si++) {
        if (sites[si].base + s.shift > 0) above++;
        if (sites[si].base + s.eff > 0) aboveEff++;
        if (s.lit[si] >= 0) { lit[s.lit[si]]++; litN++; if (sites[si].base + s.eff <= 0) litBelow++; }
        pool += s.pool[si];
      }
      const holding = new Uint8Array(NS);
      for (let i = 0; i < s.n; i++) if (s.a[i * REC + 1] === 1) { units++; holding[s.a[i * REC]] = 1; } else copies++;
      let holds = 0; for (let si = 0; si < NS; si++) holds += holding[si];
      return { t: s.t, above, aboveEff, lit, litN, litBelow, units, copies, pool, holds, pred: share(s.shift) * NS, predEff: share(s.eff) * NS };
    });
    const effAt = periodic() ? M.effectiveShift(p, 0) : null;
    const ign = [], outs = [], bySite = Array.from({ length: NS }, () => []);
    for (const e of res.events) {
      const x = Object.assign({}, e);
      if (e.kind === "out") outs.push(x);
      else { x.chance = sites[e.site].base + (effAt === null ? M.conditions(p, e.t).shift : effAt) <= 0; ign.push(x); }
      bySite[e.site].push(x);
    }
    const first = (f) => ign.find(f) || null;
    const cross = series.find((s) => s.above > 0);
    // known only at the end: when the earliest lineage still alive on each site was founded (the spark in hindsight)
    const lasting = sites.map((s) => { const u = s.parts.filter((x) => x.type === 1); return u.length ? Math.min(...u.map((x) => x.rootBirth)) : null; });
    const lastingFirst = lasting.reduce((b, v, si) => (v !== null && (b === null || v < b.t) ? { t: v, site: si } : b), null);
    return {
      series, ign, outs, bySite, lasting, lastingFirst, firstCross: cross ? cross.t : null,
      firstOwn: first((e) => e.kind === "own"), firstCaught: first((e) => e.kind === "caught"),
      firstSeeded: first((e) => e.kind === "seeded"), firstChance: first((e) => e.chance),
    };
  }
  const snapAt = (t) => res.snaps[Math.max(0, Math.min(res.snaps.length - 1, Math.round(t / p.snap)))];
  const seriesAt = (t) => A.series[Math.max(0, Math.min(A.series.length - 1, Math.round(t / p.snap)))];
  const after = (x) => x !== null && state.t >= x;

  /* ---------------- lamps, stage, readout, moments ---------------- */
  function panel() {
    const t = state.t, s = seriesAt(t), snap = snapAt(t), tau = p.tau;
    const sinceLast = (kind) => { let best = null; for (const e of A.ign) if (e.kind === kind && e.t <= t) best = e; return best; };
    const lastOwn = sinceLast("own"), lastCaught = sinceLast("caught");
    const nOwn = A.ign.filter((e) => e.kind === "own" && e.t <= t).length;
    const nCaught = A.ign.filter((e) => e.kind === "caught" && e.t <= t).length;
    const nSeeded = A.ign.filter((e) => e.kind === "seeded" && e.t <= t).length;
    const nChance = A.ign.filter((e) => e.chance && e.t <= t).length;
    const nOut = A.outs.filter((e) => e.t <= t).length;
    const Rword = periodic() ? "R̄" : "R";

    lamp("drive", after(p.cut) ? "" : "on", after(p.cut) ? `cut at t = ${fmtT(p.cut)}` : p.cut === null ? "never cut" : `cut planned at t = ${fmtT(p.cut)}`);
    lamp("open", after(p.close) ? "" : "on", after(p.close) ? `closed at t = ${fmtT(p.close)}` : p.close === null ? "never closed" : `closure planned at t = ${fmtT(p.close)}`);
    lamp("above", s.above ? "on" : "", `${s.above} of ${NS} sites now` + (periodic() ? ` · R̄ > 1: ${s.aboveEff}` : ""));
    lamp("spark", lastOwn && t - lastOwn.t < FLASH ? "flash" : nOwn ? "dim" : "", nOwn ? `${nOwn} so far, last at t = ${fmtT(lastOwn.t)}` : "none yet");
    lamp("caught", lastCaught && t - lastCaught.t < FLASH ? "flash" : nCaught ? "dim" : "", nCaught ? `${nCaught} so far` : "none yet");
    lamp("lit", s.litN ? "on" : nOut ? "dim" : "", `${s.litN} sites now · ${nOut} went out`);
    lampEl.chance[2].textContent = `ignited where ${Rword} ≤ 1`;
    lamp("chance", s.litBelow ? "on" : nChance ? "dim" : "", `${nChance} so far · ${s.litBelow} such sites lit now`);
    const both = p.cut !== null && p.close !== null && after(p.cut) && after(p.close);
    lamp("kept", both && s.litN ? "on" : "", both ? (s.litN ? `${s.litN} sites, ${s.litN - s.litBelow} with ${Rword} > 1` : "nothing kept") : "after the cut and closure");

    // stage: what to look at now
    let head, sub;
    const gens = `${p.gspark} generations`;
    const dt = (e) => t - e.t;
    if (both) {
      const since = t - Math.max(p.cut, p.close);
      if (since < 2 * tau) {
        head = "Drive cut, sites closed";
        sub = "No new pool, no units from outside or from neighbours. From here on only what makes more of itself can stay.";
      } else {
        head = s.litN ? `What remained: ${s.litN} site${s.litN === 1 ? "" : "s"} keep a lineage` : "What remained: nothing";
        sub = s.litN
          ? `${s.litN - s.litBelow} of them ${s.litN - s.litBelow === 1 ? "has" : "have"} ${Rword} > 1${s.litBelow ? `, ${s.litBelow} ${s.litBelow === 1 ? "has" : "have"} ${Rword} ≤ 1 and ${s.litBelow === 1 ? "is" : "are"} fading` : ""}. Lineages on sites just below one fade slowly; within a finite window they cannot be told from those just above (C-0012).`
          : `No lineage kept itself. ${s.aboveEff ? `${s.aboveEff} sites had ${Rword} > 1, but none of their founders established before the cut.` : `No site had ${Rword} > 1.`}`;
      }
    } else if (after(p.cut)) {
      head = "Drive cut, sites still open";
      sub = "No new pool and no new founders made on the sites. Units still arrive from neighbours and from outside, so a site can look alive because it is fed (C-0009). Close the sites to see what keeps itself.";
    } else if (A.lastingFirst && Math.abs(t - A.lastingFirst.t) < FLASH) {
      const lf = A.lastingFirst, Rnow = Math.pow(10, res.sites[lf.site].base + snapAt(lf.t).shift);
      head = `In hindsight: site ${siteName(lf.site)}, t = ${fmtT(lf.t)}`;
      sub = `The founder that appears here starts the first lineage that lasts to the end. Nothing marks it now: R on this site is ${Rnow.toFixed(2)}` +
        (A.firstCross === null || lf.t < A.firstCross ? ", and no site has yet crossed one. It survives because conditions improve before it dies out: what decides is the whole future of R, not R now." : ".");
} else if (lastOwn && dt(lastOwn) < FLASH * 1.5) {
      const crossed = A.firstCross;
      head = `Spark on site ${siteName(lastOwn.site)}`;
      sub = `A lineage founded there reached ${gens} made on the site.` + (lastOwn.chance ? ` This site has ${Rword} ≤ 1: the lineage got deep by chance and will die out.` : crossed !== null ? ` R first passed one at t = ${fmtT(crossed)}; between the threshold and a spark lie chance (each founder dies out with probability 1/R) and ${gens}, about ${p.gspark} lifetimes.` : "");
    } else if (lastCaught && dt(lastCaught) < FLASH * 1.5) {
      head = `Caught from a neighbour: site ${siteName(lastCaught.site)}`;
      sub = "A unit that moved in from a neighbouring site founded a lineage that reached the spark level here. The fire spreads to neighbours with R > 1 and dies on those below.";
    } else if (s.litN) {
      head = `${s.litN} site${s.litN === 1 ? "" : "s"} hold an established lineage`;
      sub = "They are still fed by the drive. Whether they keep themselves shows only when the drive is cut and the sites are closed.";
    } else if (s.above) {
      head = "Threshold crossed, no spark yet";
      sub = `${s.above} site${s.above === 1 ? " has" : "s have"} R > 1. A lineage can now grow there, but each founder still dies out with probability 1/R, and ${gens} take about ${p.gspark} lifetimes.`;
    } else if (snap.shift > snapAt(Math.max(0, t - 5)).shift + 0.002) {
      head = "Conditions improving";
      sub = "R rises on every site but is still below one everywhere. Units are assembled from the pool and die out within a few generations.";
    } else {
      head = "Only chemistry";
      sub = "The pool assembles a unit now and then; with R below one on every site each lineage dies out within a few generations.";
    }
    const stage = $("stage");
    stage.replaceChildren(document.createTextNode(head));
    if (periodic()) {
      const dry = snap.shift > M.effectiveShift(p, 0);
      stage.append(Object.assign(document.createElement("span"), { className: "phase " + (dry ? "dry" : "wet"), textContent: dry ? "dry phase" : "wet phase" }));
    }
    stage.append(Object.assign(document.createElement("small"), { textContent: sub }));

    // readout
    const sc = M.SCENARIOS[p.scenario];
    const cond = sc.factor === "env" ? (p.env.nonaqueous ? "not aqueous" : `${snap.T.toFixed(0)} °C · pH ${snap.pH}${p.env.cycle ? (snap.dry ? " · dry" : " · wet") : ""} · τ ${fmtDays(snap.tauDays)}`)
      : sc.factor === "r" ? `r × ${snap.fr.toFixed(2)}` : sc.factor === "τ" ? `τ × ${snap.ftau.toFixed(2)} (τ = ${(p.tau * snap.ftau).toFixed(1)})`
      : sc.factor === "q" ? `m = ${snap.m}` : "reference";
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
    rows.push(
      [`establishment, mean 1 − 1/${Rword} above one`, `${(100 * estab).toFixed(1)} %`],
      ["sites holding an established lineage", `${s.litN} (own ${s.lit[0]} · caught ${s.lit[1]} · seeded ${s.lit[2]})`],
      ["ignitions so far", `own ${nOwn} · caught ${nCaught} · seeded ${nSeeded}`],
      [`of them where ${Rword} ≤ 1 · gone out`, `${nChance} · ${nOut}`],
      ["units · copies · pool now", `${s.units} · ${s.copies} · ${s.pool}`],
    );
    const dl = $("readout");
    dl.replaceChildren();
    for (const [k, v] of rows) dl.append(Object.assign(document.createElement("dt"), { textContent: k }), Object.assign(document.createElement("dd"), { textContent: v }));
    $("moments").querySelectorAll("button").forEach((b) => b.classList.toggle("past", +b.dataset.t <= t));
  }

  function moments() {
    const list = [];
    if (A.firstCross !== null) list.push([A.firstCross, "R = 1 first crossed on a site", null]);
    if (A.firstOwn) list.push([A.firstOwn.t, `first spark, site ${siteName(A.firstOwn.site)}`, A.firstOwn.site]);
    if (A.firstCaught) list.push([A.firstCaught.t, `first caught from a neighbour, site ${siteName(A.firstCaught.site)}`, A.firstCaught.site]);
    if (A.firstSeeded) list.push([A.firstSeeded.t, `first seeded by influx, site ${siteName(A.firstSeeded.site)}`, A.firstSeeded.site]);
    if (A.lastingFirst) list.push([A.lastingFirst.t, `first founding of a lineage that lasts, site ${siteName(A.lastingFirst.site)} (known only at the end)`, A.lastingFirst.site]);
    if (A.firstChance) list.push([A.firstChance.t, `first ignition where ${periodic() ? "R̄" : "R"} ≤ 1, site ${siteName(A.firstChance.site)}`, A.firstChance.site]);
    if (p.cut !== null) list.push([p.cut, "drive cut", null]);
    if (p.close !== null) list.push([p.close, "sites closed", null]);
    const end = A.series[A.series.length - 1];
    list.push([p.tEnd, `end: ${end.litN} sites keep a lineage` + (end.litBelow ? ` (${end.litBelow} with ${periodic() ? "R̄" : "R"} ≤ 1)` : ""), null]);
    list.sort((a, b) => a[0] - b[0]);
    const box = $("moments");
    box.replaceChildren();
    for (const [t, text, site] of list) {
      const b = Object.assign(document.createElement("button"), { type: "button" });
      b.dataset.t = t;
      b.append(Object.assign(document.createElement("i"), { textContent: `t ${fmtT(t)}` }), document.createTextNode(text));
      b.addEventListener("click", () => { if (site !== null) selected = site; setTime(t); });
      box.append(b);
    }
  }

  function legend() {
    const box = $("legend");
    box.replaceChildren();
    const line = (html) => { const d = document.createElement("div"); d.append(...html); box.append(d); };
    const sw = (c) => { const s = document.createElement("span"); s.className = "sw"; s.style.background = css(c); return s; };
    const txt = (s) => document.createTextNode(s);
    if (state.colour === "gen") line([txt("colour: generation made on the site"), sw(GEN[0]), txt("0"), sw(GEN[2]), txt(`${Math.round(p.gspark / 2)}`), sw(GEN[4]), txt(`${p.gspark}+ (spark)`)]);
    if (state.colour === "age") line([txt("colour: age"), sw(VIRIDIS[0]), txt("new"), sw(VIRIDIS[2]), txt("10"), sw(VIRIDIS[4]), txt("100+")]);
    if (state.colour === "origin") line([txt("colour: founder of the lineage"), sw(KIND_RGB.own), txt("made on the site"), sw(KIND_RGB.caught), txt("from a neighbour"), sw(KIND_RGB.seeded), txt("from outside")]);
    line([txt("floor: log R of the site now, blue below one, amber above · dim ring: R"), txt(periodic() ? "̄" : ""), txt(" > 1 · lamp and bright ring: an established lineage · white beam: an ignition · red ring: went out")]);
    const h = document.createElement("div");
    h.className = "hint";
    h.textContent = "drag to rotate · wheel to zoom · click a site for its history · keys: space play, C colours";
    box.append(h);
  }

  /* ---------------- WebGL ---------------- */
  const canvas = $("gl");
  const gl = canvas.getContext("webgl2", { antialias: true });
  if (!gl) { $("nogl").hidden = false; }

  function shader(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  function program(vs, fs) {
    const q = gl.createProgram();
    gl.attachShader(q, shader(gl.VERTEX_SHADER, vs));
    gl.attachShader(q, shader(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(q);
    if (!gl.getProgramParameter(q, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(q));
    return q;
  }
  const VS_PTS = `#version 300 es
    in vec3 pos; in vec4 col; in float size; uniform mat4 mvp; uniform float scale; out vec4 vcol;
    void main() { gl_Position = mvp * vec4(pos, 1.0); gl_PointSize = size * scale / gl_Position.w; vcol = col; }`;
  let progPts, progGlow, progFlat, bPts, bGlow, bTiles, bLines;
  if (gl) {
    progPts = program(VS_PTS, `#version 300 es
      precision mediump float; in vec4 vcol; out vec4 o;
      void main() { vec2 d = gl_PointCoord - 0.5; float r = dot(d, d); if (r > 0.25) discard;
        float shade = 0.55 + 0.45 * (1.0 - r * 4.0); o = vec4(vcol.rgb * shade, vcol.a); }`);
    progGlow = program(VS_PTS, `#version 300 es
      precision mediump float; in vec4 vcol; out vec4 o;
      void main() { float r = length(gl_PointCoord - 0.5) * 2.0; if (r > 1.0) discard;
        float core = smoothstep(0.35, 0.0, r), halo = pow(1.0 - r, 2.0);
        o = vec4(mix(vcol.rgb, vec3(1.0), core * 0.6), vcol.a * (0.25 * halo + core)); }`);
    progFlat = program(`#version 300 es
      in vec3 pos; in vec4 col; uniform mat4 mvp; out vec4 vcol;
      void main() { gl_Position = mvp * vec4(pos, 1.0); vcol = col; }`,
    `#version 300 es
      precision mediump float; in vec4 vcol; out vec4 o; void main() { o = vcol; }`);
    const buffers = (prog, pts) => {
      const vao = gl.createVertexArray(), b = gl.createBuffer(), stride = pts ? 8 : 7;
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      const attr = (name, n, off) => {
        const loc = gl.getAttribLocation(prog, name);
        if (loc < 0) return;
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, n, gl.FLOAT, false, stride * 4, off * 4);
      };
      attr("pos", 3, 0); attr("col", 4, 3);
      if (pts) attr("size", 1, 7);
      gl.bindVertexArray(null);
      return { vao, b, count: 0, stride };
    };
    bPts = buffers(progPts, true); bGlow = buffers(progGlow, true); bTiles = buffers(progFlat, false); bLines = buffers(progFlat, false);
  }
  function upload(buf, data) { gl.bindBuffer(gl.ARRAY_BUFFER, buf.b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); buf.count = data.length / buf.stride; }

  /* geometry */
  const S = 1.6, HALF = 0.6, EXT = (G / 2) * S;
  const Y_POOL = 0.3, Y_U0 = 1.2, Y_SPARK = 4.2, Y_COPY = 5.4, Y_LAMP = 6.7;
  const centre = (si) => [((si % G) - (G - 1) / 2) * S, (Math.floor(si / G) - (G - 1) / 2) * S];
  function hash(n) { let x = Math.imul(n | 0, 0x9E3779B1) ^ 0x85EBCA6B; x = Math.imul(x ^ (x >>> 13), 0xC2B2AE35); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; }
  function unitPos(si, type, id, gen) {
    const [cx, cz] = centre(si), j = hash(id * 7 + 3) - 0.5;
    const x = cx + (hash(id) - 0.5) * 1.0, z = cz + (hash(id * 13 + 5) - 0.5) * 1.0;
    if (type === 2) return [x, Y_COPY + j * 0.5, z];
    const f = gen / p.gspark;
    const y = f < 1 ? Y_U0 + (Y_SPARK - Y_U0) * f : Y_SPARK + 0.6 * (1 - Math.exp(-(gen - p.gspark) / 10));
    return [x, y + j * 0.28, z];
  }
  const VIRIDIS = [[0.993, 0.906, 0.144], [0.478, 0.821, 0.318], [0.135, 0.659, 0.518], [0.191, 0.408, 0.556], [0.557, 0.357, 0.839]];
  const GEN = [[0.24, 0.32, 0.62], [0.5, 0.34, 0.74], [0.86, 0.38, 0.44], [1.0, 0.62, 0.26], [1.0, 0.94, 0.62]];
  function ramp(stops, x) {
    x = Math.min(1, Math.max(0, x));
    const f = x * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(f)), w = f - i;
    return stops[i].map((c, k) => c * (1 - w) + stops[i + 1][k] * w);
  }
  const ageColour = (age) => ramp(VIRIDIS, Math.log10(age + 0.3) / 2);
  const genColour = (gen) => ramp(GEN, gen / p.gspark);
  function floorColour(logR) {
    const w = Math.max(-1, Math.min(1, logR / 0.6));
    return w < 0 ? [0.14, 0.2 + 0.2 * -w, 0.36 + 0.36 * -w] : [0.36 + 0.5 * w, 0.27 + 0.24 * w, 0.12];
  }
  function lastIgnition(si, t) { let e = null; for (const x of A.bySite[si]) if (x.t <= t) e = x; return e; }

  function ring(lines, si, h, y, c, a) {
    const [cx, cz] = centre(si);
    const r = [[cx - h, y, cz - h], [cx + h, y, cz - h], [cx + h, y, cz + h], [cx - h, y, cz + h]];
    for (let k = 0; k < 4; k++) lines.push(...r[k], ...c, a, ...r[(k + 1) % 4], ...c, a);
  }

  function buildFrame() {
    const t = state.t, snap = snapAt(t);
    const tiles = [], lines = [], glow = [];
    // floor, rings, lamps, beams
    res.sites.forEach((s, si) => {
      const [cx, cz] = centre(si);
      let c = floorColour(s.base + snap.shift);
      const e = lastIgnition(si, t), age = e ? t - e.t : Infinity;
      const flash = e && e.kind !== "out" && age < FLASH ? 1 - age / FLASH : 0;
      if (flash) c = c.map((v) => v + (1 - v) * 0.75 * flash);
      const quad = [[cx - HALF, 0, cz - HALF], [cx + HALF, 0, cz - HALF], [cx + HALF, 0, cz + HALF], [cx - HALF, 0, cz + HALF]];
      for (const k of [0, 1, 2, 0, 2, 3]) tiles.push(...quad[k], ...c, 1);
      if (s.base + snap.eff > 0) ring(lines, si, HALF + 0.05, 0.02, [0.85, 0.66, 0.25], 0.8);
      const lit = snap.lit[si];
      if (lit >= 0) {
        const kc = KIND_RGB[KIND[lit]];
        ring(lines, si, HALF + 0.1, 0.03, kc, 1);
        ring(lines, si, HALF + 0.14, 0.03, kc, 0.6);
        lines.push(cx + HALF, 0.05, cz + HALF, ...kc, 0.45, cx + HALF, Y_LAMP, cz + HALF, ...kc, 0.45);
        glow.push(cx + HALF, Y_LAMP, cz + HALF, ...kc, 1, 15 + 14 * flash);
      }
      else if (TH) {
        const P = TH.sites[si][Math.min(TH.sites[si].length - 1, Math.round(t / p.snap))];
        if (P > 0.02) glow.push(cx + HALF, Y_LAMP, cz + HALF, 0.75, 0.85, 1.0, 0.75 * P, 6 + 12 * P);
      }
      const lf = A.lasting[si];
      if (lf !== null && Math.abs(t - lf) < FLASH / 2) {
        const w = 1 - Math.abs(t - lf) / (FLASH / 2);
        glow.push(cx, Y_U0, cz, 1.0, 0.8, 0.25, w, 22 * w + 6);
        ring(lines, si, HALF + 0.18, 0.03, [1.0, 0.8, 0.25], w);
      }
      if (flash) {
        lines.push(cx, 0.05, cz, 1, 1, 1, flash, cx, 9.5, cz, 1, 1, 1, 0.15 * flash);
        glow.push(cx, Y_SPARK, cz, 1, 1, 1, flash, 40 * flash + 8);
      }
      if (e && e.kind === "out" && age < FLASH) ring(lines, si, HALF + 0.1, 0.03, KIND_RGB.out, 1 - age / FLASH);
      if (selected === si) ring(lines, si, HALF + 0.22, 0.04, [1, 1, 1], 1);
    });
    // layer outlines: pool floor, the spark level, copies
    const plane = (y, c, a) => { const r = [[-EXT, y, -EXT], [EXT, y, -EXT], [EXT, y, EXT], [-EXT, y, EXT]]; for (let k = 0; k < 4; k++) lines.push(...r[k], ...c, a, ...r[(k + 1) % 4], ...c, a); };
    plane(Y_U0, [0.4, 0.45, 0.55], 0.35);
    plane(Y_SPARK, [1.0, 0.85, 0.5], 0.55);
    plane(Y_COPY, [0.4, 0.45, 0.55], 0.3);
    // units, copies, pool
    const pts = [], where = new Map();
    for (let i = 0; i < snap.n; i++) {
      const o = i * REC, si = snap.a[o], ty = snap.a[o + 1], birth = snap.a[o + 2], id = snap.a[o + 3];
      const origin = snap.a[o + 5], gen = snap.a[o + 6];
      const pos = unitPos(si, ty, id, gen);
      if (ty === 1) where.set(id, pos);
      let c = state.colour === "age" ? ageColour(Math.max(0, snap.t - birth)) : state.colour === "origin" ? KIND_RGB[KIND[origin]] : genColour(gen);
      if (ty === 2) c = c.map((v) => 0.45 * v + 0.12);
      pts.push(...pos, ...c, 1, ty === 1 ? 7 : 4.2);
    }
    res.sites.forEach((s, si) => {
      const [cx, cz] = centre(si);
      for (let j = 0; j < snap.pool[si]; j++) {
        const h = si * 7919 + j * 104729;
        pts.push(cx + (hash(h) - 0.5) * 1.0, Y_POOL + (hash(h + 1) - 0.5) * 0.2, cz + (hash(h + 2) - 0.5) * 1.0, 0.42, 0.6, 0.72, 1, 3.6);
      }
    });
    // threads: recent births, coloured by the generation of the child; moves between sites in orange
    for (let i = 0; i < snap.n; i++) {
      const o = i * REC, parent = snap.a[o + 4], age = snap.t - snap.a[o + 2], si = snap.a[o], ty = snap.a[o + 1], id = snap.a[o + 3], gen = snap.a[o + 6];
      const moved = snap.a[o + 8];
      if (moved >= 0 && snap.t - moved < 4) {
        const from = centre(snap.a[o + 9]), b = unitPos(si, ty, id, gen), a = 1 - (snap.t - moved) / 4;
        lines.push(from[0], b[1], from[1], 1, 0.55, 0.2, 0.9 * a, ...b, 1, 0.55, 0.2, 0.9 * a);
      }
      if (parent < 0 || age > 6) continue;
      const pa = where.get(parent);
      if (!pa) continue;
      const b = unitPos(si, ty, id, gen), c = genColour(gen), a = 0.8 * (1 - age / 6);
      lines.push(...pa, ...c, a, ...b, ...c, a);
    }
    upload(bTiles, new Float32Array(tiles));
    upload(bLines, new Float32Array(lines));
    upload(bPts, new Float32Array(pts));
    upload(bGlow, new Float32Array(glow));
  }

  /* camera */
  const cam = { az: 0.72, el: 0.4, dist: 25, target: [0, 2.6, 0] };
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
  let lastMvp = null;
  function project(m, v, w, h) {
    const X = m[0] * v[0] + m[4] * v[1] + m[8] * v[2] + m[12], Y = m[1] * v[0] + m[5] * v[1] + m[9] * v[2] + m[13], W = m[3] * v[0] + m[7] * v[1] + m[11] * v[2] + m[15];
    return W <= 0 ? null : [(X / W * 0.5 + 0.5) * w, (1 - (Y / W * 0.5 + 0.5)) * h];
  }

  function draw() {
    if (!gl) return;
    const dpr = window.devicePixelRatio || 1, w = canvas.clientWidth, h = canvas.clientHeight;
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
    const m = new Float32Array(mvp);
    gl.useProgram(progFlat);
    gl.uniformMatrix4fv(gl.getUniformLocation(progFlat, "mvp"), false, m);
    gl.bindVertexArray(bTiles.vao); gl.drawArrays(gl.TRIANGLES, 0, bTiles.count);
    gl.bindVertexArray(bLines.vao); gl.drawArrays(gl.LINES, 0, bLines.count);
    gl.useProgram(progPts);
    gl.uniformMatrix4fv(gl.getUniformLocation(progPts, "mvp"), false, m);
    gl.uniform1f(gl.getUniformLocation(progPts, "scale"), canvas.height / 32);
    gl.bindVertexArray(bPts.vao); gl.drawArrays(gl.POINTS, 0, bPts.count);
    gl.useProgram(progGlow);
    gl.uniformMatrix4fv(gl.getUniformLocation(progGlow, "mvp"), false, m);
    gl.uniform1f(gl.getUniformLocation(progGlow, "scale"), canvas.height / 32);
    gl.depthMask(false);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.bindVertexArray(bGlow.vao); gl.drawArrays(gl.POINTS, 0, bGlow.count);
    gl.depthMask(true);
    gl.bindVertexArray(null);
    // labels of the layers, at the near-left corner
    const corner = [[-EXT, Y_POOL, EXT], [-EXT, (Y_U0 + Y_SPARK) / 2, EXT], [-EXT, Y_SPARK, EXT], [-EXT, Y_COPY, EXT]];
    const near = project(mvp, [-EXT, 0, EXT], w, h), far = project(mvp, [EXT, 0, -EXT], w, h);
    const left = near && far ? (near[0] < far[0] ? [-EXT, EXT] : [EXT, -EXT]) : [-EXT, EXT];
    ["tag-pool", "tag-units", "tag-spark", "tag-copies"].forEach((id, k) => {
      const v = [left[0], corner[k][1], left[1]], s = project(mvp, v, w, h), el = $(id);
      if (!s) { el.hidden = true; return; }
      el.hidden = false;
      el.style.left = s[0] + "px"; el.style.top = s[1] + "px";
    });
    $("tag-spark").textContent = `spark level: generation ${p.gspark}`;
  }

  /* pointer: rotate, zoom, pick a site */
  let drag = null, moved = 0;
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
    const rect = canvas.getBoundingClientRect(), mx = e.clientX - rect.left, my = e.clientY - rect.top;
    let best = null, bestD = 40;
    res.sites.forEach((s, si) => {
      const c = centre(si), q = project(lastMvp, [c[0], 0, c[1]], rect.width, rect.height);
      if (!q) return;
      const d = Math.hypot(q[0] - mx, q[1] - my);
      if (d < bestD) { bestD = d; best = si; }
    });
    selected = best;
    showTime();
  });
  canvas.addEventListener("wheel", (e) => { e.preventDefault(); cam.dist = Math.max(8, Math.min(45, cam.dist * (1 + Math.sign(e.deltaY) * 0.08))); draw(); }, { passive: false });

  /* site details */
  function showSite() {
    const box = $("siteinfo");
    if (selected === null) { box.hidden = true; return; }
    const si = selected, s = res.sites[si], t = state.t, snap = snapAt(t);
    let units = 0, copies = 0, deepest = -1;
    for (let i = 0; i < snap.n; i++) {
      const o = i * REC;
      if (snap.a[o] !== si) continue;
      if (snap.a[o + 1] === 1) { units++; deepest = Math.max(deepest, snap.a[o + 6]); } else copies++;
    }
    const Rnow = Math.pow(10, s.base + snap.shift), Reff = Math.pow(10, s.base + snap.eff);
    const ign = A.bySite[si].filter((e) => e.t <= t);
    const firstIgn = ign.find((e) => e.kind !== "out");
    const lit = snap.lit[si];
    box.replaceChildren();
    const x = Object.assign(document.createElement("button"), { className: "close", textContent: "×", type: "button", title: "close" });
    x.addEventListener("click", () => { selected = null; showTime(); });
    const h = Object.assign(document.createElement("h3"), { textContent: `site ${siteName(si)}` });
    const lines = [
      `R now ${Rnow.toFixed(2)}` + (periodic() ? ` · R̄ ${Reff.toFixed(2)}` : "") + ` · at the reference ${Math.pow(10, s.base).toFixed(2)}`,
      lit >= 0 ? `holds an established lineage (${KIND[lit]})` : "no established lineage now",
      firstIgn ? `first ignition at t = ${fmtT(firstIgn.t)} (${firstIgn.kind}${firstIgn.chance ? ", by chance" : ""})` : "no ignition yet",
      A.lasting[si] !== null ? `the lineage that lasts to the end was founded at t = ${fmtT(A.lasting[si])} (known only at the end)` : "no lineage lasts to the end",
      `units ${units} (deepest generation ${deepest < 0 ? "–" : deepest}) · copies ${copies} · pool ${snap.pool[si]}`,
      Reff > 1 ? `a founder establishes with probability 1 − 1/R = ${(100 * (1 - 1 / Reff)).toFixed(0)} % (linear; less on a small site)` : "below one: every lineage dies out in the end",
      TH ? `the site as one chain (formula, no exchange): P(holds a unit now) = ${(100 * TH.sites[si][Math.min(TH.sites[si].length - 1, Math.round(t / p.snap))]).toFixed(0)} %; observed: ${units ? "yes" : "no"}` : "formula not computed for these rates",
    ];
    const body = document.createElement("div");
    for (const l of lines) body.append(Object.assign(document.createElement("div"), { textContent: l }));
    // history of this site: units over time, R > 1 shaded, ignitions marked
    const cv = Object.assign(document.createElement("canvas"), { width: 492, height: 150 });
    const c = cv.getContext("2d"), W = cv.width, H = cv.height, X = (tt) => 6 + (tt / p.tEnd) * (W - 12);
    const counts = res.snaps.map((sn) => { let n = 0; for (let i = 0; i < sn.n; i++) if (sn.a[i * REC] === si && sn.a[i * REC + 1] === 1) n++; return n; });
    const max = Math.max(4, ...counts), Y = (v) => H - 22 - (v / max) * (H - 40);
    c.fillStyle = "rgba(224,164,58,0.18)";
    res.snaps.forEach((sn, i) => { if (s.base + sn.eff > 0) c.fillRect(X(sn.t), 8, X(p.snap) - X(0) + 0.5, H - 30); });
    c.strokeStyle = "#59d98e"; c.lineWidth = 2.5; c.beginPath();
    counts.forEach((n, i) => (i ? c.lineTo(X(res.snaps[i].t), Y(n)) : c.moveTo(X(0), Y(n)))); c.stroke();
    for (const e of A.bySite[si]) {
      c.fillStyle = css(KIND_RGB[e.kind]);
      c.fillRect(X(e.t) - 1.5, 4, 3, e.kind === "out" ? 10 : 18);
    }
    c.setLineDash([5, 4]); c.strokeStyle = "#8a93a3"; c.lineWidth = 1.5;
    for (const v of [p.cut, p.close]) if (v !== null) { c.beginPath(); c.moveTo(X(v), 4); c.lineTo(X(v), H - 20); c.stroke(); }
    c.setLineDash([]);
    if (TH) {
      const P = TH.sites[si], YP = (v) => H - 22 - v * (H - 40);
      c.strokeStyle = "rgba(255,255,255,0.95)"; c.lineWidth = 2; c.setLineDash([7, 4]); c.beginPath();
      P.forEach((v, i) => (i ? c.lineTo(X(i * p.snap), YP(v)) : c.moveTo(X(0), YP(v)))); c.stroke(); c.setLineDash([]);
    }
    c.fillStyle = "#ffffff"; c.fillRect(X(t) - 1.5, 4, 3, H - 24);
    c.fillStyle = "#a4abb8"; c.font = "19px system-ui";
    c.fillText(`units, max ${max}; amber: ${periodic() ? "R̄" : "R"} > 1; dashed: P(holds a unit), 0–1`, 6, H - 3);
    box.append(x, h, body, cv);
    box.hidden = false;
  }

  /* timeline */
  const tl = $("timeline");
  const TL = { L: 70, R: 14 };
  function drawTimeline() {
    const dpr = window.devicePixelRatio || 1, W = tl.clientWidth || 1000, H = tl.clientHeight || 176;
    if (tl.width !== Math.round(W * dpr) || tl.height !== Math.round(H * dpr)) { tl.width = Math.round(W * dpr); tl.height = Math.round(H * dpr); }
    const c = tl.getContext("2d");
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, W, H);
    const X = (t) => TL.L + (t / p.tEnd) * (W - TL.L - TL.R);
    const E0 = 8, E1 = 32, P0 = 52, P1 = H - 30;
    const Y = (v) => P1 - (v / NS) * (P1 - P0);
    c.font = "11px system-ui"; c.textAlign = "right"; c.fillStyle = "#8a93a3";
    c.fillText("ignitions", TL.L - 8, 24);
    c.fillText(`${NS} sites`, TL.L - 8, P0 + 4);
    c.fillText("0", TL.L - 8, P1 + 4);
    c.strokeStyle = "#232a35"; c.lineWidth = 1;
    for (const v of [0, NS / 2, NS]) { c.beginPath(); c.moveTo(X(0), Y(v)); c.lineTo(X(p.tEnd), Y(v)); c.stroke(); }
    // axis
    c.textAlign = "center"; c.fillStyle = "#8a93a3";
    for (let t = 0; t <= p.tEnd + 1e-9; t += 5 * p.tau) {
      c.fillRect(X(t) - 0.5, P1, 1, 4);
      c.fillText(`${fmtT(t)}`, X(t), P1 + 15);
      c.fillStyle = "#5d6574"; c.fillText(`${fmtT(t / p.tau)} τ`, X(t), P1 + 27); c.fillStyle = "#8a93a3";
    }
    // sites above one: area; the formula's share: dotted line; cycle mean: dashed
    c.fillStyle = "rgba(217,164,65,0.30)"; c.beginPath(); c.moveTo(X(0), Y(0));
    for (const s of A.series) c.lineTo(X(s.t), Y(s.above));
    c.lineTo(X(p.tEnd), Y(0)); c.closePath(); c.fill();
    const path = (key, style, width, dash) => {
      c.strokeStyle = style; c.lineWidth = width; c.setLineDash(dash); c.beginPath();
      A.series.forEach((s, i) => (i ? c.lineTo(X(s.t), Y(s[key])) : c.moveTo(X(s.t), Y(s[key]))));
      c.stroke(); c.setLineDash([]);
    };
    path("pred", "rgba(232,224,200,0.85)", 1.5, [2, 3]);
    if (periodic()) path("aboveEff", "rgba(217,164,65,0.95)", 1.5, [6, 4]);
    path("litN", "#59d98e", 2.5, []);
    path("litBelow", "rgba(255,93,93,0.9)", 1.5, []);
    path("holds", "rgba(160,220,255,0.9)", 1.2, []);
    if (TH) {
      c.strokeStyle = "rgba(255,255,255,0.95)"; c.lineWidth = 1.6; c.setLineDash([7, 4]); c.beginPath();
      TH.expected.forEach((v, i) => (i ? c.lineTo(X(i * p.snap), Y(v)) : c.moveTo(X(0), Y(v))));
      c.stroke(); c.setLineDash([]);
    }
    // ignitions and outs
    for (const e of A.ign) {
      c.fillStyle = css(KIND_RGB[e.kind]);
      c.fillRect(X(e.t) - 0.75, E0, 1.5, E1 - E0);
      if (e.chance) { c.fillStyle = "#ff5d5d"; c.beginPath(); c.arc(X(e.t), E1 + 5, 2.5, 0, 2 * Math.PI); c.fill(); }
    }
    c.fillStyle = "#ffcc40";
    A.lasting.forEach((v) => { if (v === null) return; const x = X(v), y = E1 + 12; c.beginPath(); c.moveTo(x, y - 4); c.lineTo(x + 3, y); c.lineTo(x, y + 4); c.lineTo(x - 3, y); c.fill(); });
    c.strokeStyle = "#ff5d5d"; c.lineWidth = 1.2;
    for (const e of A.outs) { const x = X(e.t); c.beginPath(); c.moveTo(x - 3, E1 + 9); c.lineTo(x + 3, E1 + 15); c.moveTo(x + 3, E1 + 9); c.lineTo(x - 3, E1 + 15); c.stroke(); }
    // threshold crossed and first spark, with the gap between them
    c.textAlign = "left"; c.font = "11px system-ui";
    if (A.firstCross !== null) {
      const x = X(A.firstCross);
      c.fillStyle = "#e0a43a"; c.beginPath(); c.moveTo(x, P0 - 9); c.lineTo(x + 5, P0 - 4); c.lineTo(x, P0 + 1); c.lineTo(x - 5, P0 - 4); c.fill();
    }
    if (A.firstOwn) {
      const x = X(A.firstOwn.t);
      c.fillStyle = "#ffffff"; c.beginPath(); c.arc(x, E0 - 2, 4, 0, 2 * Math.PI); c.fill();
      if (A.firstCross !== null && A.firstOwn.t > A.firstCross) {
        const x0 = X(A.firstCross), y = P0 - 4;
        c.strokeStyle = "rgba(255,255,255,0.6)"; c.lineWidth = 1; c.beginPath(); c.moveTo(x0 + 6, y); c.lineTo(x - 2, y); c.moveTo(x - 2, y - 3); c.lineTo(x - 2, y + 3); c.stroke();
        const label = `${fmtT(A.firstOwn.t - A.firstCross)} from R = 1 to the first spark`;
        c.fillStyle = "#e8eaee";
        if (x0 - 10 - c.measureText(label).width > TL.L) { c.textAlign = "right"; c.fillText(label, x0 - 10, y + 4); }
        else c.fillText(label, x + 8, y + 4);
        c.textAlign = "left";
      }
    }
    // cut and closure
    c.setLineDash([4, 4]); c.strokeStyle = "#9aa3b2"; c.lineWidth = 1.2; c.fillStyle = "#c9ced8"; c.textAlign = "left";
    const marks = [];
    if (p.cut !== null) marks.push([p.cut, "drive cut"]);
    if (p.close !== null) marks.push([p.close, p.cut === p.close ? "" : "closed"]);
    if (p.cut !== null && p.cut === p.close) marks[0][1] = "drive cut, sites closed";
    for (const [v, label] of marks) { c.beginPath(); c.moveTo(X(v), E0); c.lineTo(X(v), P1); c.stroke(); if (label) c.fillText(label, X(v) + 4, P0 + 12); }
    c.setLineDash([]);
    // now
    const xn = X(state.t);
    c.fillStyle = "#ffffff"; c.fillRect(xn - 1, E0 - 4, 2, P1 - E0 + 4);
    c.beginPath(); c.moveTo(xn - 5, P1 + 1); c.lineTo(xn + 5, P1 + 1); c.lineTo(xn, P1 - 6); c.fill();
  }
  let tlDrag = false;
  const tlTime = (e) => { const r = tl.getBoundingClientRect(); return Math.max(0, Math.min(p.tEnd, ((e.clientX - r.left - TL.L) / (r.width - TL.L - TL.R)) * p.tEnd)); };
  tl.addEventListener("pointerdown", (e) => { tlDrag = true; tl.setPointerCapture(e.pointerId); setTime(Math.round(tlTime(e) / p.snap) * p.snap); });
  tl.addEventListener("pointermove", (e) => { if (tlDrag) setTime(Math.round(tlTime(e) / p.snap) * p.snap); });
  tl.addEventListener("pointerup", () => { tlDrag = false; });

  /* ---------------- wiring ---------------- */
  const slider = $("t");
  function setTime(t) { state.t = Math.max(0, Math.min(p.tEnd, t)); slider.value = state.t; showTime(); }
  function showTime() {
    $("t-out").textContent = `${fmtT(state.t)}  (${(state.t / p.tau).toFixed(1)} τ${p.scenario === "env" || p.material ? " ≈ " + fmtDays(state.t * p.tauRefDays / 10) : ""})`;
    panel();
    drawTimeline();
    showSite();
    if (gl) { buildFrame(); draw(); }
  }
  function rebuild() {
    sel.value = p.scenario === "env" ? "env:" + p.envId : p.scenario;
    $("scenario-note").textContent = M.SCENARIOS[p.scenario].note;
    slider.max = p.tEnd; slider.step = p.snap;
    res = M.simulate(p);
    A = analyse();
    TH = siteTheory();
    moments();
    legend();
    showTime();
  }
  let timer = null;
  function schedule() { clearTimeout(timer); timer = setTimeout(rebuild, 150); }
  slider.addEventListener("input", () => setTime(+slider.value));
  $("cut").addEventListener("click", () => { p.cut = state.t; rebuild(); });
  $("close").addEventListener("click", () => { p.close = state.t; rebuild(); });
  $("reset").addEventListener("click", () => { p.cut = DEF.cut; p.close = DEF.close; state.t = 0; slider.value = 0; rebuild(); });
  function play(on) {
    state.playing = on;
    $("play").textContent = on ? "Pause" : "Play";
    if (on) { if (state.t >= p.tEnd) state.t = 0; requestAnimationFrame(tick); }
  }
  $("play").addEventListener("click", () => play(!state.playing));
  function tick() {
    if (!state.playing) return;
    setTime(state.t + p.snap);
    if (state.t >= p.tEnd) { play(false); return; }
    setTimeout(() => requestAnimationFrame(tick), 45);
  }
  document.addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("input, select, textarea, button")) return;
    if (e.key === " ") { e.preventDefault(); play(!state.playing); }
    if (e.key === "c" || e.key === "C") { const i = COLOURS.findIndex((x) => x[0] === state.colour); setColour(COLOURS[(i + 1) % COLOURS.length][0]); }
  });
  window.addEventListener("resize", () => { drawTimeline(); draw(); });

  // a deep link such as scene.html#scenario=cycles&t=120&cut=200&close=none&site=19&colour=origin opens a given moment
  for (const kv of location.hash.slice(1).split("&")) {
    const [k, v] = kv.split("=");
    if (v === undefined) continue;
    if (k === "scenario" && M.SCENARIOS[v] && v !== "env") chooseScenario(v);
    if (k === "env") chooseScenario("env:" + v);
    if (k === "branch" && p.env && p.env.branches && p.env.branches[v]) { p.env.branch = v; p.env.pH = p.env.branches[v].pH; }
    if (k === "material") chooseMaterial(v);
    if (k === "t") state.t = +v;
    if (k === "cut") p.cut = v === "none" ? null : +v;
    if (k === "close") p.close = v === "none" ? null : +v;
    if (k === "site") selected = Math.max(0, Math.min(NS - 1, +v));
    if (k === "colour" && COLOURS.some((c) => c[0] === v)) state.colour = v;
    if (k in inputs && v !== "") { p[k] = +v; inputs[k][0].value = p[k]; inputs[k][1].textContent = p[k]; }
  }
  setColour(state.colour);
  matCard();
  envEditor();
  slider.value = state.t;
  rebuild();
  window.SCENE = { result: () => res, analysis: () => A, params: p, state };
})();
