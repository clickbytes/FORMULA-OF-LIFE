// Q-0014: the spark function with the extinction of a saturated population (sparkTheorySat in maquette/spark-model.js).
//   node analysis/q0014/sat_test.js theory   -> the prediction's numbers, from the formula alone (no simulation)
//   node analysis/q0014/sat_test.js run      -> analysis/q0014/results.json (simulation ensembles and the comparison)
// Two forms are evaluated: lineages one by one with saturation (sparkTheorySat; also gives founding times) and the
// site as one chain with founders arriving (sparkSiteChain; gives the share of sites that keep a unit).
// Fresh seeds (9200 to 9399) and capacities K = 20, 40 and 80, none of which was simulated before; independent sites
// (no exchange, no influx) as in I-0009. The formula is evaluated on a grid of site values of log10 R and interpolated.
// Each (capacity, scenario) is one job for a pool of worker threads (analysis/lib/pool.js). SEEDS=n in the environment runs
// fewer seeds, for checks. The founding-time density is summed as the sites are visited, in the same order as before.
"use strict";
const { isMainThread } = require("worker_threads");
const fs = require("fs"), path = require("path");
const POOL = require("../lib/pool.js");
const ROOT = path.resolve(__dirname, "..", "..");
const M = require(path.join(ROOT, "maquette", "spark-model.js"));
const text = fs.readFileSync(path.join(ROOT, "maquette", "data.js"), "utf8");
const FOL = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));

const SEEDS = +process.env.SEEDS || 200, SEED0 = 9200, KS = [20, 40, 80], GRID = 161, BINS = [0, 0.2, 0.4, 0.6, 0.8, 1.0000001];
const SCENARIOS = ["drying", "cycles", "mineral", "copies", "fixed"];
const setup = (scenario, seed, K) => Object.assign(M.defaults(FOL), { scenario, seed, K, mig: 0, I: 0, snap: 0 });
const r4 = (x) => (x === null ? null : Math.round(x * 1e4) / 1e4);

// the formula on a grid of bases, then each site interpolated between its two neighbours
function theoryTable(scenario, K) {
  const p0 = setup(scenario, SEED0, K);
  const lo = p0.meanLogR - 5 * p0.spread, hi = p0.meanLogR + 5 * p0.spread, grid = [];
  const nodes = M.nodeConds(p0, 0.05), steps = M.chainSteps(p0, 0.05);   // the conditions are the same at every base
  for (let g = 0; g < GRID; g++) {
    const base = lo + (hi - lo) * g / (GRID - 1), th = M.sparkTheorySat(p0, base, 0.05, nodes);
    const f = new Float64Array(th.n + 1);
    for (let i = 0; i <= th.n; i++) f[i] = th.F[i] * th.piT[i] * Math.exp(-th.LambdaT[i]);
    const site = M.sparkSiteChain(p0, base, 0.05, null, steps);
    grid.push({ base, L: th.LambdaT[th.n], f, h: th.h, kept: site.kept[site.n] });
  }
  return { lo, hi, grid };
}
function siteTheory(table, base, f) {
  const x = Math.max(0, Math.min(GRID - 1.000001, (base - table.lo) / (table.hi - table.lo) * (GRID - 1)));
  const a = table.grid[Math.floor(x)], b = table.grid[Math.floor(x) + 1], w = x - Math.floor(x);
  const L = a.L * (1 - w) + b.L * w;
  for (let i = 0; i < f.length; i++) f[i] = a.f[i] * (1 - w) + b.f[i] * w;
  return { P: 1 - Math.exp(-L), Psite: a.kept * (1 - w) + b.kept * w, f, h: a.h };
}
function median(xs) { const s = xs.slice().sort((a, b) => a - b); return s.length ? (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : null; }
function pooledMedian(tot, h) {   // median of the pooled density of founding times (tot: its sum over the sites)
  let all = 0; for (let i = 0; i < tot.length; i++) all += tot[i] * h;
  let acc = 0; for (let i = 0; i < tot.length; i++) { acc += tot[i] * h; if (acc >= all / 2) return i * h; }
  return null;
}

function unit({ K, sc, simulate }) {
  const t0 = Date.now(), table = theoryTable(sc, K), rows = [];
  const f = new Float64Array(table.grid[0].f.length), tot = new Float64Array(f.length);
  let h = null;
  for (let j = 0; j < SEEDS; j++) {
    const p = setup(sc, SEED0 + j, K), bases = M.siteBases(p);
    const res = simulate ? M.simulate(p) : null;
    bases.forEach(({ base }, i) => {
      const th = siteTheory(table, base, f), row = { P: th.P, Psite: th.Psite };
      h = th.h;
      for (let x = 0; x < tot.length; x++) tot[x] += f[x];
      if (res) {
        const units = res.sites[i].parts.filter((u) => u.type === 1);
        row.kept = units.length > 0;
        row.founded = units.length ? Math.min(...units.map((u) => u.rootBirth)) : null;
      }
      rows.push(row);
    });
  }
  const v = { sites: rows.length, predicted_keep_lineages: r4(rows.reduce((a, r) => a + r.P, 0) / rows.length),
    predicted_keep: r4(rows.reduce((a, r) => a + r.Psite, 0) / rows.length), predicted_median_founding: r4(pooledMedian(tot, h)) };
  if (simulate) {
    v.observed_keep = r4(rows.filter((r) => r.kept).length / rows.length);
    v.observed_median_founding = r4(median(rows.filter((r) => r.kept).map((r) => r.founded)));
    v.bins = [];
    for (let k = 0; k < BINS.length - 1; k++) {
      const inBin = rows.filter((r) => r.Psite >= BINS[k] && r.Psite < BINS[k + 1]);
      v.bins.push({ from: BINS[k], to: Math.min(1, BINS[k + 1]), sites: inBin.length,
        predicted: inBin.length ? r4(inBin.reduce((a, r) => a + r.Psite, 0) / inBin.length) : null,
        observed: inBin.length ? r4(inBin.filter((r) => r.kept).length / inBin.length) : null });
    }
  }
  v.seconds = Math.round((Date.now() - t0) / 100) / 10;
  return v;
}

async function evaluate(simulate) {
  const jobs = [];
  for (const K of KS) for (const sc of SCENARIOS) jobs.push({ K, sc, simulate });
  const vs = await POOL.run(__filename, jobs), out = {};
  jobs.forEach((j, n) => {
    const v = vs[n];
    (out["K" + j.K] = out["K" + j.K] || {})[j.sc] = v;
    console.error("K", j.K, j.sc, JSON.stringify({ site: v.predicted_keep, lineages: v.predicted_keep_lineages, o: v.observed_keep, tp: v.predicted_median_founding, to: v.observed_median_founding }));
  });
  return out;
}

async function main() {
  const mode = process.argv[2] || "theory";
  const meta = { seeds: SEEDS, seed0: SEED0, capacities: KS, grid: GRID, mig: 0, I: 0 };
  if (mode === "theory") console.log(JSON.stringify(Object.assign({ mode }, meta, { results: await evaluate(false) }), null, 1));
  else if (mode === "run") fs.writeFileSync(path.join(process.env.OUT || __dirname, "results.json"), JSON.stringify(Object.assign({ mode }, meta, { results: await evaluate(true) }), null, 1) + "\n");
}
if (!isMainThread) POOL.serve(unit); else main().catch((e) => { console.error(e); process.exit(1); });
