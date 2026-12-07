// I-0009: does the spark function predict where and when lineages that keep themselves are founded?
//   node analysis/q0013/spark_test.js theory   -> the prediction's numbers, from the formula alone (no simulation)
//   node analysis/q0013/spark_test.js run      -> analysis/q0013/results.json (simulation ensembles and the comparison)
//   node analysis/q0013/spark_test.js dt       -> analysis/q0013/dt_check.json (drying at dt 0.1 and 0.05)
// The model and the formula are both in maquette/spark-model.js; the model's values come from maquette/data.js.
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..", "..");
const M = require(path.join(ROOT, "maquette", "spark-model.js"));
const text = fs.readFileSync(path.join(ROOT, "maquette", "data.js"), "utf8");
const FOL = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));

const SEEDS = 200, SEED0 = 9000, BINS = [0, 0.2, 0.4, 0.6, 0.8, 1.0000001];
const SCENARIOS = ["drying", "cycles", "mineral", "copies", "fixed"];
// independent sites: no exchange between neighbours and no influx, so every lineage is founded by assembly on its site
const setup = (scenario, seed, extra) => Object.assign(M.defaults(FOL), { scenario, seed, mig: 0, I: 0, snap: 0 }, extra || {});

function theoryFor(p) {
  return M.siteBases(p).map(({ base }) => {
    const th = M.sparkTheory(p, base, 0.05), n = th.n;
    const P = 1 - Math.exp(-th.LambdaT[n]);
    const f = new Float64Array(n + 1);
    for (let i = 0; i <= n; i++) f[i] = th.F[i] * th.piT[i] * Math.exp(-th.LambdaT[i]);
    return { base, P, f, h: th.h };
  });
}
function median(xs) { const s = xs.slice().sort((a, b) => a - b); return s.length ? (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : null; }
function pooledMedian(rows) {   // median of the pooled density of founding times among sites that keep a lineage
  const n = rows[0].f.length, h = rows[0].h, tot = new Float64Array(n);
  for (const r of rows) for (let i = 0; i < n; i++) tot[i] += r.f[i];
  let all = 0; for (let i = 0; i < n; i++) all += tot[i] * h;
  let acc = 0; for (let i = 0; i < n; i++) { acc += tot[i] * h; if (acc >= all / 2) return i * h; }
  return null;
}
const r4 = (x) => (x === null ? null : Math.round(x * 1e4) / 1e4);

function theory() {
  const out = {};
  for (const sc of SCENARIOS) {
    const rows = [];
    for (let j = 0; j < SEEDS; j++) rows.push(...theoryFor(setup(sc, SEED0 + j)));
    const p = setup(sc, SEED0);
    let cross = null;
    for (let t = 0; t <= p.tEnd && cross === null; t += 0.5) if (p.meanLogR + M.conditions(p, t).shift > 0) cross = t;
    out[sc] = { sites: rows.length, predicted_keep: r4(rows.reduce((a, r) => a + r.P, 0) / rows.length),
      predicted_median_founding: r4(pooledMedian(rows)), median_site_crosses_one_at: cross };
  }
  return out;
}

function run(extra) {
  const out = {};
  for (const sc of SCENARIOS) {
    const t0 = Date.now(), rows = [];
    for (let j = 0; j < SEEDS; j++) {
      const p = setup(sc, SEED0 + j, extra);
      const th = theoryFor(p), res = M.simulate(p);
      res.sites.forEach((s, i) => {
        const units = s.parts.filter((u) => u.type === 1);
        rows.push({ P: th[i].P, f: th[i].f, h: th[i].h, kept: units.length > 0, founded: units.length ? Math.min(...units.map((u) => u.rootBirth)) : null });
      });
    }
    const obs = rows.filter((r) => r.kept).length / rows.length, pred = rows.reduce((a, r) => a + r.P, 0) / rows.length;
    const bins = [];
    for (let k = 0; k < BINS.length - 1; k++) {
      const inBin = rows.filter((r) => r.P >= BINS[k] && r.P < BINS[k + 1]);
      bins.push({ from: BINS[k], to: Math.min(1, BINS[k + 1]), sites: inBin.length,
        predicted: inBin.length ? r4(inBin.reduce((a, r) => a + r.P, 0) / inBin.length) : null,
        observed: inBin.length ? r4(inBin.filter((r) => r.kept).length / inBin.length) : null });
    }
    out[sc] = { sites: rows.length, predicted_keep: r4(pred), observed_keep: r4(obs),
      predicted_median_founding: r4(pooledMedian(rows)), observed_median_founding: r4(median(rows.filter((r) => r.kept).map((r) => r.founded))),
      bins, seconds: Math.round((Date.now() - t0) / 100) / 10 };
    console.error(sc, JSON.stringify({ pred: out[sc].predicted_keep, obs: out[sc].observed_keep, tp: out[sc].predicted_median_founding, to: out[sc].observed_median_founding }));
  }
  return out;
}

const mode = process.argv[2] || "theory";
const meta = { seeds: SEEDS, seed0: SEED0, sites_per_seed: M.NS, mig: 0, I: 0, defaults: M.defaults(FOL) };
if (mode === "theory") console.log(JSON.stringify(Object.assign({ mode }, meta, { scenarios: theory() }), null, 1));
else if (mode === "run") fs.writeFileSync(path.join(__dirname, "results.json"), JSON.stringify(Object.assign({ mode }, meta, { scenarios: run() }), null, 1) + "\n");
else if (mode === "capacity") {
  // run after the result, not predicted: the same sites with a capacity ten times larger, to see whether saturation
  // (the small population K (1 - 1/R) of a site just above one) is what the formula leaves out
  const save = SCENARIOS.splice(0, SCENARIOS.length, "fixed", "drying");
  const out = run({ K: 10 * M.defaults(FOL).K });
  SCENARIOS.splice(0, SCENARIOS.length, ...save);
  fs.writeFileSync(path.join(__dirname, "posthoc_capacity.json"), JSON.stringify(Object.assign({ mode, K: 10 * M.defaults(FOL).K }, meta, { scenarios: out }), null, 1) + "\n");
}
else if (mode === "dt") {
  const save = SCENARIOS.splice(0, SCENARIOS.length, "drying");
  const a = run({ dt: 0.1 }).drying, b = run({ dt: 0.05 }).drying;
  SCENARIOS.splice(0, 1, ...save);
  fs.writeFileSync(path.join(__dirname, "dt_check.json"), JSON.stringify({ mode, dt_0_1: a, dt_0_05: b }, null, 1) + "\n");
}
