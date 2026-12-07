// Q-0017: does the origin term hold with exchange between sites and influx? The grid as coupled chains (mean field,
// sparkGridChain in maquette/spark-model.js) against the scene's model with exchange and influx switched on.
//   node analysis/q0017/exchange_test.js theory   -> analysis/q0017/theory.json (the prediction's numbers; no simulation)
//   node analysis/q0017/exchange_test.js run      -> analysis/q0017/results.json
// Fresh seeds 9400 to 9599; work spread over worker threads. The prediction of every job is kept in theory_cache.json
// (not tracked), keyed by the hash of the model file and of the settings below, so that `run` reads what `theory`
// computed and only simulates. SEEDS=n in the environment runs fewer seeds (for checks; the output then says so).
"use strict";
const { isMainThread } = require("worker_threads");
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const POOL = require("../lib/pool.js");
const ROOT = path.resolve(__dirname, "..", "..");
const MODEL = path.join(ROOT, "maquette", "spark-model.js");
const M = require(MODEL);
const text = fs.readFileSync(path.join(ROOT, "maquette", "data.js"), "utf8");
const FOL = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
const SEEDS = +process.env.SEEDS || 200, SEED0 = 9400, SCENARIOS = ["drying", "cycles", "mineral", "copies", "fixed"];
const CONFIGS = { A: { mig: 0.01, I: 0 }, B: { mig: 0.03, I: 0 }, C: { mig: 0, I: 0.02 }, D: { mig: 0.01, I: 0.02 } };
const H = 0.25, ITERATIONS = 8, TOL = 0.002;
const BINS = [0, 0.2, 0.4, 0.6, 0.8, 1.0000001];
const OUT = process.env.OUT || __dirname, CACHE = path.join(OUT, "theory_cache.json");   // OUT=dir redirects the files, for checks
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const jobKey = (j) => [j.config, j.scenario, j.seed].join("|");

function task({ scenario, config, seed, simulate, pred }) {
  const p = Object.assign(M.defaults(FOL), { scenario, seed, snap: 0 }, CONFIGS[config]);
  if (!pred) pred = M.sparkGridChain(p, H, ITERATIONS, TOL).chains.map((c) => c.kept[c.n]);
  const obs = simulate ? M.simulate(p).sites.map((s) => (s.parts.some((u) => u.type === 1) ? 1 : 0)) : null;
  return { scenario, config, seed, pred, obs };
}

async function main() {
  const mode = process.argv[2] || "theory", simulate = mode === "run";
  const key = crypto.createHash("sha256").update(fs.readFileSync(MODEL)).update(JSON.stringify([CONFIGS, SCENARIOS, SEEDS, SEED0, H, ITERATIONS, TOL])).digest("hex");
  let cached = {};
  if (simulate && fs.existsSync(CACHE)) { const c = JSON.parse(fs.readFileSync(CACHE, "utf8")); if (c.key === key) cached = c.preds; else console.error("theory_cache.json is stale: predictions are recomputed"); }
  // the grid with exchange costs most: those jobs first, the cheap ones fill the end
  const jobs = [];
  for (const config of Object.keys(CONFIGS).sort((a, b) => CONFIGS[b].mig - CONFIGS[a].mig))
    for (const scenario of SCENARIOS) for (let j = 0; j < SEEDS; j++) {
      const job = { scenario, config, seed: SEED0 + j, simulate };
      job.pred = cached[jobKey(job)] || null;
      jobs.push(job);
    }
  const t0 = Date.now();
  const rows = await POOL.run(__filename, jobs, { progress: (d, n) => { if (d % 400 === 0) console.error(d, "/", n); } });
  if (!Object.keys(cached).length) {
    const preds = {};
    for (const r of rows) preds[jobKey(r)] = r.pred;
    fs.writeFileSync(CACHE, JSON.stringify({ key, preds }) + "\n");
  }
  const out = {};
  for (const config of Object.keys(CONFIGS)) {
    out[config] = {};
    for (const scenario of SCENARIOS) {
      const sites = [];
      for (const r of rows) if (r.config === config && r.scenario === scenario) r.pred.forEach((P, i) => sites.push({ P, kept: r.obs ? r.obs[i] : null }));
      const v = { sites: sites.length, predicted_keep: r4(sites.reduce((a, s) => a + s.P, 0) / sites.length) };
      if (simulate) {
        v.observed_keep = r4(sites.reduce((a, s) => a + s.kept, 0) / sites.length);
        v.bins = [];
        for (let k = 0; k < BINS.length - 1; k++) {
          const b = sites.filter((s) => s.P >= BINS[k] && s.P < BINS[k + 1]);
          v.bins.push({ from: BINS[k], sites: b.length, predicted: b.length ? r4(b.reduce((a, s) => a + s.P, 0) / b.length) : null, observed: b.length ? r4(b.reduce((a, s) => a + s.kept, 0) / b.length) : null });
        }
      }
      out[config][scenario] = v;
    }
  }
  const meta = { mode, seeds: SEEDS, seed0: SEED0, configs: CONFIGS, h: H, iterations: ITERATIONS, tol: TOL, seconds: Math.round((Date.now() - t0) / 1000) };
  const file = path.join(OUT, simulate ? "results.json" : "theory.json");
  fs.writeFileSync(file, JSON.stringify(Object.assign(meta, { results: out }), null, 1) + "\n");
  console.log("written", path.basename(file), meta.seconds, "s");
}

if (!isMainThread) POOL.serve(task); else main().catch((e) => { console.error(e); process.exit(1); });
