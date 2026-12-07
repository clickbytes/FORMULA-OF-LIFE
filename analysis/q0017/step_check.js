// Which of the three moved things explains 0.048 (C-0032) against 0.065 (influx_scan)?
//
// C-0032 computed the site chain at h = 0.05 on a grid of 161 bases with per-site interpolation
// (analysis/q0014/sat_test.js:28-33). influx_scan computed it at h = 0.25 exactly per site. The
// seeds differ too. Three variables, so neither figure explains the other.
//
// This holds the seeds fixed and the simulations fixed, and computes the SAME sites both ways:
//   A  h = 0.25, exact per site            (the method of I-0013)
//   B  h = 0.05, 161-base grid, interpolated (the method of C-0032)
// Any difference between A and B is step size and method alone.
//
// PREDICTION, written before this ran:
//   1. B gives a smaller worst bin than A on the same sites, because a finer step is more accurate.
//   2. B's worst bin is near 0.048, the figure C-0032 reported, within about 0.01.
//   3. If instead A and B agree within 0.01, then step and method are not the explanation and the
//      seeds are, which would restore the reading this note first gave and then withdrew.
//
//   node analysis/q0017/step_check.js      -> analysis/q0017/step_check.json
"use strict";
const { isMainThread } = require("worker_threads");
const fs = require("fs"), path = require("path");
const POOL = require("../lib/pool.js");
const ROOT = path.resolve(__dirname, "..", "..");
const M = require(path.join(ROOT, "maquette", "spark-model.js"));
const text = fs.readFileSync(path.join(ROOT, "maquette", "data.js"), "utf8");
const FOL = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));

const SEEDS = +process.env.SEEDS || 150, SEED0 = 9700, GRID = 161;
const SCENARIOS = ["drying", "cycles", "mineral", "copies", "fixed"];
const BINS = [0, 0.2, 0.4, 0.6, 0.8, 1.0000001];
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const setup = (scenario, seed) => Object.assign(M.defaults(FOL), { scenario, seed, snap: 0, mig: 0, I: 0 });

// B: the chain on a grid of bases at h = 0.05, as C-0032 did it
function table(scenario) {
  const p0 = setup(scenario, SEED0);
  const lo = p0.meanLogR - 5 * p0.spread, hi = p0.meanLogR + 5 * p0.spread;
  const steps = M.chainSteps(p0, 0.05), kept = new Float64Array(GRID);
  for (let g = 0; g < GRID; g++) {
    const base = lo + (hi - lo) * g / (GRID - 1);
    const c = M.sparkSiteChain(p0, base, 0.05, null, steps);
    kept[g] = c.kept[c.n];
  }
  return { lo, hi, kept };
}
function interp(t, base) {
  const x = Math.max(0, Math.min(GRID - 1.000001, (base - t.lo) / (t.hi - t.lo) * (GRID - 1)));
  const i = Math.floor(x), w = x - i;
  return t.kept[i] * (1 - w) + t.kept[i + 1] * w;
}

function task({ scenario, seed, tableData }) {
  const p = setup(scenario, seed);
  const bases = M.siteBases(p).map((s) => s.base);
  const pre = M.chainSteps(p, 0.25);
  const A = bases.map((b) => { const c = M.sparkSiteChain(p, b, 0.25, null, pre); return c.kept[c.n]; });
  const t = { lo: tableData.lo, hi: tableData.hi, kept: Float64Array.from(tableData.kept) };
  const B = bases.map((b) => interp(t, b));
  const obs = M.simulate(p).sites.map((s) => (s.parts.some((u) => u.type === 1) ? 1 : 0));
  return { scenario, A, B, obs };
}

function bins(sites, key) {
  const out = [];
  for (let k = 0; k < BINS.length - 1; k++) {
    const b = sites.filter((s) => s[key] >= BINS[k] && s[key] < BINS[k + 1]);
    if (b.length < 200) continue;
    const pr = b.reduce((a, s) => a + s[key], 0) / b.length, ob = b.reduce((a, s) => a + s.kept, 0) / b.length;
    out.push({ from: BINS[k], sites: b.length, predicted: r4(pr), observed: r4(ob), gap: r4(pr - ob) });
  }
  return out;
}

async function main() {
  const tables = {};
  for (const s of SCENARIOS) { const t = table(s); tables[s] = { lo: t.lo, hi: t.hi, kept: Array.from(t.kept) }; }
  const jobs = [];
  for (const scenario of SCENARIOS) for (let j = 0; j < SEEDS; j++)
    jobs.push({ scenario, seed: SEED0 + j, tableData: tables[scenario] });
  const t0 = Date.now();
  const rows = await POOL.run(__filename, jobs, { progress: (d, n) => { if (d % 200 === 0) console.error(d, "/", n); } });
  const out = {};
  for (const key of ["A", "B"]) {
    const all = [];
    for (const scenario of SCENARIOS) {
      const sites = [];
      for (const r of rows) if (r.scenario === scenario) r[key].forEach((P, i) => sites.push({ [key]: P, kept: r.obs[i] }));
      for (const b of bins(sites, key)) all.push(Object.assign({ scenario }, b));
    }
    const worst = all.reduce((a, b) => (Math.abs(b.gap) > Math.abs(a.gap) ? b : a), all[0]);
    out[key] = { method: key === "A" ? "h = 0.25, exact per site" : "h = 0.05, 161-base grid, interpolated",
      bins_counted: all.length, bins_over_005: all.filter((b) => Math.abs(b.gap) > 0.05).length, worst_bin: worst };
    console.error(key, JSON.stringify({ worst: worst.gap, at: worst.scenario + "@" + worst.from, over: out[key].bins_over_005 }));
  }
  const meta = { seeds: SEEDS, seed0: SEED0, mig: 0, I: 0, grid: GRID, seconds: Math.round((Date.now() - t0) / 1000) };
  fs.writeFileSync(path.join(__dirname, "step_check.json"), JSON.stringify(Object.assign(meta, { results: out }), null, 1) + "\n");
  console.log("written step_check.json", meta.seconds, "s");
}

if (!isMainThread) POOL.serve(task); else main().catch((e) => { console.error(e); process.exit(1); });
