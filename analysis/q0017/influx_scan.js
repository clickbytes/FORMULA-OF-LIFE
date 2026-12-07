// Testing the diagnosis I wrote into I-0013, before trusting it.
//
// I-0013 said the bin failure of C-0037 is where "more than one lineage is likely to be present and
// where a form that treats lineages as independent should break first", and recommended Q-0016.
// That explanation cannot be right for configuration C. With mig = 0, `sparkGridChain` skips its
// iteration loop entirely (`for (... && p.mig > 0 ...)`) and is exactly `sparkSiteChain` per site:
// there is no mean field and no coupling in C at all. Yet C fails, with a worst bin of 0.068. So
// C's failure is the site chain itself under a larger founder rate F, not the coupling.
//
// PREDICTION, written before this ran. On independent sites with no influx the same measurement gave
// 0.048 (C-0032). If the site chain's bin error is driven by F, then with mig = 0 and influx rising
// through 0, 0.005, 0.01, 0.02, 0.04:
//   1. the worst bin error rises monotonically with influx, and at influx 0 it reproduces about 0.048;
//   2. the error stays an overprediction at every level;
//   3. at influx 0.02 it is near the 0.068 that configuration C gave.
// If instead the worst bin error is flat in influx, F is not the driver and the diagnosis of I-0013
// is wrong for a different reason than the one given here, which would have to be found.
//
//   node analysis/q0017/influx_scan.js        -> analysis/q0017/influx_scan.json
// Fresh seeds, 9700 and up, so nothing is reused from I-0013.
"use strict";
const { isMainThread } = require("worker_threads");
const fs = require("fs"), path = require("path");
const POOL = require("../lib/pool.js");
const ROOT = path.resolve(__dirname, "..", "..");
const M = require(path.join(ROOT, "maquette", "spark-model.js"));
const text = fs.readFileSync(path.join(ROOT, "maquette", "data.js"), "utf8");
const FOL = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));

const SEEDS = +process.env.SEEDS || 150, SEED0 = 9700;
const INFLUX = [0, 0.005, 0.01, 0.02, 0.04];
const SCENARIOS = ["drying", "cycles", "mineral", "copies", "fixed"];
const BINS = [0, 0.2, 0.4, 0.6, 0.8, 1.0000001];
const r4 = (x) => (x === null ? null : Math.round(x * 1e4) / 1e4);

function task({ scenario, I, seed }) {
  const p = Object.assign(M.defaults(FOL), { scenario, seed, snap: 0, mig: 0, I });
  const pre = M.chainSteps(p, 0.25);
  const pred = M.siteBases(p).map(({ base }) => {
    const c = M.sparkSiteChain(p, base, 0.25, null, pre);
    return c.kept[c.n];
  });
  const obs = M.simulate(p).sites.map((s) => (s.parts.some((u) => u.type === 1) ? 1 : 0));
  return { scenario, I, pred, obs };
}

async function main() {
  const jobs = [];
  for (const I of INFLUX) for (const scenario of SCENARIOS) for (let j = 0; j < SEEDS; j++)
    jobs.push({ scenario, I, seed: SEED0 + j });
  const t0 = Date.now();
  const rows = await POOL.run(__filename, jobs, { progress: (d, n) => { if (d % 500 === 0) console.error(d, "/", n); } });
  // Binned per scenario, as C-0037 bins them. Pooling the scenarios averages the structure away:
  // a first run of this scan pooled them and found no bin over 0.05, which was not comparable.
  const out = {};
  for (const I of INFLUX) {
    const per = {}, big = [];
    for (const scenario of SCENARIOS) {
      const sites = [];
      for (const r of rows) if (r.I === I && r.scenario === scenario) r.pred.forEach((P, i) => sites.push({ P, kept: r.obs[i] }));
      const bins = [];
      for (let k = 0; k < BINS.length - 1; k++) {
        const b = sites.filter((s) => s.P >= BINS[k] && s.P < BINS[k + 1]);
        if (!b.length) continue;
        const pr = b.reduce((a, s) => a + s.P, 0) / b.length, ob = b.reduce((a, s) => a + s.kept, 0) / b.length;
        const row = { scenario, from: BINS[k], sites: b.length, predicted: r4(pr), observed: r4(ob), gap: r4(pr - ob) };
        bins.push(row);
        if (b.length >= 200) big.push(row);
      }
      per[scenario] = {
        sites: sites.length,
        share_predicted: r4(sites.reduce((a, s) => a + s.P, 0) / sites.length),
        share_observed: r4(sites.reduce((a, s) => a + s.kept, 0) / sites.length),
        bins,
      };
    }
    const worst = big.reduce((a, b) => (Math.abs(b.gap) > Math.abs(a.gap) ? b : a), big[0]);
    out["I" + I] = {
      influx: I, per_scenario: per,
      bins_over_005: big.filter((b) => Math.abs(b.gap) > 0.05).length, bins_counted: big.length,
      worst_bin: worst, all_overpredictions: big.every((b) => b.gap >= 0),
    };
    console.error("influx", I, JSON.stringify({ worst: worst.gap, at: worst.scenario + "@" + worst.from, over: out["I" + I].bins_over_005 }));
  }
  const meta = { seeds: SEEDS, seed0: SEED0, mig: 0, influx: INFLUX, h: 0.25, seconds: Math.round((Date.now() - t0) / 1000) };
  fs.writeFileSync(path.join(process.env.OUT || __dirname, "influx_scan.json"),
    JSON.stringify(Object.assign(meta, { results: out }), null, 1) + "\n");
  console.log("written influx_scan.json", meta.seconds, "s");
}

if (!isMainThread) POOL.serve(task); else main().catch((e) => { console.error(e); process.exit(1); });
