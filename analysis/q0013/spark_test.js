// I-0009: does the spark function predict where and when lineages that keep themselves are founded?
//   node analysis/q0013/spark_test.js theory   -> the prediction's numbers, from the formula alone (no simulation)
//   node analysis/q0013/spark_test.js run      -> analysis/q0013/results.json (simulation ensembles and the comparison)
//   node analysis/q0013/spark_test.js dt       -> analysis/q0013/dt_check.json (drying at dt 0.1 and 0.05)
// The model and the formula are both in maquette/spark-model.js; the model's values come from maquette/data.js.
// Each scenario is one job for a pool of worker threads (analysis/lib/pool.js). SEEDS=n in the environment runs fewer
// seeds, for checks. The founding-time density is summed as the sites are visited, in the same order as before, and the
// conditions, which do not depend on the site, are computed once per scenario.
"use strict";
const { isMainThread } = require("worker_threads");
const fs = require("fs"), path = require("path");
const POOL = require("../lib/pool.js");
const ROOT = path.resolve(__dirname, "..", "..");
const M = require(path.join(ROOT, "maquette", "spark-model.js"));
const text = fs.readFileSync(path.join(ROOT, "maquette", "data.js"), "utf8");
const FOL = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));

const SEEDS = +process.env.SEEDS || 200, SEED0 = 9000, BINS = [0, 0.2, 0.4, 0.6, 0.8, 1.0000001];
const SCENARIOS = ["drying", "cycles", "mineral", "copies", "fixed"];
// independent sites: no exchange between neighbours and no influx, so every lineage is founded by assembly on its site
const setup = (scenario, seed, extra) => Object.assign(M.defaults(FOL), { scenario, seed, mig: 0, I: 0, snap: 0 }, extra || {});

// per site: P (survival of the lineage form to the end) and, added to `tot`, the density of founding times
function theoryFor(p, pre, tot) {
  return M.siteBases(p).map(({ base }) => {
    const th = M.sparkTheory(p, base, 0.05, pre), n = th.n;
    for (let i = 0; i <= n; i++) tot[i] += th.F[i] * th.piT[i] * Math.exp(-th.LambdaT[i]);
    return 1 - Math.exp(-th.LambdaT[n]);
  });
}
function median(xs) { const s = xs.slice().sort((a, b) => a - b); return s.length ? (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : null; }
function pooledMedian(tot, h) {   // median of the pooled density of founding times among sites that keep a lineage
  let all = 0; for (let i = 0; i < tot.length; i++) all += tot[i] * h;
  let acc = 0; for (let i = 0; i < tot.length; i++) { acc += tot[i] * h; if (acc >= all / 2) return i * h; }
  return null;
}
const r4 = (x) => (x === null ? null : Math.round(x * 1e4) / 1e4);

function theoryJob({ sc }) {
  const p0 = setup(sc, SEED0), pre = M.nodeConds(p0, 0.05), tot = new Float64Array(pre.n + 1), Ps = [];
  for (let j = 0; j < SEEDS; j++) Ps.push(...theoryFor(setup(sc, SEED0 + j), pre, tot));
  let cross = null;
  for (let t = 0; t <= p0.tEnd && cross === null; t += 0.5) if (p0.meanLogR + M.conditions(p0, t).shift > 0) cross = t;
  return { sites: Ps.length, predicted_keep: r4(Ps.reduce((a, P) => a + P, 0) / Ps.length),
    predicted_median_founding: r4(pooledMedian(tot, pre.h)), median_site_crosses_one_at: cross };
}

function runJob({ sc, extra }) {
  const t0 = Date.now(), rows = [], p0 = setup(sc, SEED0, extra), pre = M.nodeConds(p0, 0.05), tot = new Float64Array(pre.n + 1);
  for (let j = 0; j < SEEDS; j++) {
    const p = setup(sc, SEED0 + j, extra);
    const th = theoryFor(p, pre, tot), res = M.simulate(p);
    res.sites.forEach((s, i) => {
      const units = s.parts.filter((u) => u.type === 1);
      rows.push({ P: th[i], kept: units.length > 0, founded: units.length ? Math.min(...units.map((u) => u.rootBirth)) : null });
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
  return { sites: rows.length, predicted_keep: r4(pred), observed_keep: r4(obs),
    predicted_median_founding: r4(pooledMedian(tot, pre.h)), observed_median_founding: r4(median(rows.filter((r) => r.kept).map((r) => r.founded))),
    bins, seconds: Math.round((Date.now() - t0) / 100) / 10 };
}

const task = (job) => (job.kind === "theory" ? theoryJob(job) : runJob(job));
// the scenarios as jobs of one kind, with `extra` settings, run together; results by scenario name
async function scenarios(kind, list, extra) {
  const vs = await POOL.run(__filename, list.map((sc) => ({ kind, sc, extra }))), out = {};
  list.forEach((sc, i) => {
    out[sc] = vs[i];
    if (kind === "run") console.error(sc, JSON.stringify({ pred: vs[i].predicted_keep, obs: vs[i].observed_keep, tp: vs[i].predicted_median_founding, to: vs[i].observed_median_founding }));
  });
  return out;
}

async function main() {
  const mode = process.argv[2] || "theory", OUT = process.env.OUT || __dirname;
  const meta = { seeds: SEEDS, seed0: SEED0, sites_per_seed: M.NS, mig: 0, I: 0, defaults: M.defaults(FOL) };
  if (mode === "theory") console.log(JSON.stringify(Object.assign({ mode }, meta, { scenarios: await scenarios("theory", SCENARIOS) }), null, 1));
  else if (mode === "run") fs.writeFileSync(path.join(OUT, "results.json"), JSON.stringify(Object.assign({ mode }, meta, { scenarios: await scenarios("run", SCENARIOS) }), null, 1) + "\n");
  else if (mode === "capacity") {
    // run after the result, not predicted: the same sites with a capacity ten times larger, to see whether saturation
    // (the small population K (1 - 1/R) of a site just above one) is what the formula leaves out
    const K = 10 * M.defaults(FOL).K, out = await scenarios("run", ["fixed", "drying"], { K });
    fs.writeFileSync(path.join(OUT, "posthoc_capacity.json"), JSON.stringify(Object.assign({ mode, K }, meta, { scenarios: out }), null, 1) + "\n");
  } else if (mode === "dt") {
    const vs = await POOL.run(__filename, [{ kind: "run", sc: "drying", extra: { dt: 0.1 } }, { kind: "run", sc: "drying", extra: { dt: 0.05 } }]);
    fs.writeFileSync(path.join(OUT, "dt_check.json"), JSON.stringify({ mode, dt_0_1: vs[0], dt_0_05: vs[1] }, null, 1) + "\n");
  }
}
if (!isMainThread) POOL.serve(task); else main().catch((e) => { console.error(e); process.exit(1); });
