// Q-0021 (I-0014): does the site chain with a growing capacity K(t) predict the scene's model with the same growth?
//
// A fed compartment grows: its capacity rises every cycle. The origin term saturates through g(n) = 1 - n / (q K) with
// K fixed, and every test so far held K fixed. Here K rises as K(t) = K0 (1 + (f - 1) smooth(t; 2 tau, 14 tau)), the
// schedule the scenarios use for their own conditions, in the chain (`capacityFactor` in maquette/spark-model.js, applied
// to cap) and in the event simulation (the same factor in g). f = 1 is the control and must reproduce the earlier code
// bit for bit; f = 4 takes K from 40 to 160.
//
// WHAT THIS CAN AND CANNOT TEST. In this model capacity only changes g. Nothing in it dilutes: a unit's rate of making a
// new unit does not depend on the volume it sits in. So the run tests whether K(t) can be substituted for K in the chain
// (the first branch of Q-0021, "a reparametrisation the term already covers"). It cannot test the second branch, that
// growth of the setting lowers the rate at which existing material makes new material by dilution, because the model has
// no such term. That branch stays open whatever happens here.
//
// CRITERION. D-0014 (the author's choice, 2026-12-07): a bin of predicted probability counts only if it holds at least
// 800 sites, not 200, because the spread of the bin error between seed sets (about 0.017) used up the whole margin of 0.05.
// The old floor of 200 is reported beside it, for the comparison only.
//
// PREDICTION, written before this ran. Independent sites (exchange 0, influx 0), K0 = 40, five scenarios, 200 seeds of
// 64 sites (12,800 sites per scenario), fresh seeds 9800 to 9999, h = 0.25 exact per site.
//   1. Control (f = 1), floor 800: the worst bin over the five scenarios is under 0.05. (If it is not, the criterion does
//      not discriminate even at the larger floor, and D-0014 was not enough.)
//   2. Growth (f = 4): the share of sites that keep a unit is within 0.02 of the chain's in every scenario.
//   3. Growth (f = 4), floor 800: the worst bin is under 0.05 and not more than 0.01 above the control's.
// OUTCOMES. 2 and 3 hold: K(t) may be substituted for K, the first branch of Q-0021 is answered, and the second is
// untested. 2 holds and 3 fails where the control passes: growth is a third effect for the site-by-site prediction. 2 fails:
// the chain with K(t) does not describe the model at all. 1 fails: the criterion cannot be used, whatever the form does.
//
//   node analysis/q0021/capacity_growth.js     -> analysis/q0021/capacity_growth.json
"use strict";
const { isMainThread } = require("worker_threads");
const fs = require("fs"), path = require("path");
const POOL = require("../lib/pool.js");
const ROOT = path.resolve(__dirname, "..", "..");
const M = require(path.join(ROOT, "maquette", "spark-model.js"));
const text = fs.readFileSync(path.join(ROOT, "maquette", "data.js"), "utf8");
const FOL = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));

const SEEDS = +process.env.SEEDS || 200, SEED0 = 9800;
const GROWTH = [1, 4];
const SCENARIOS = ["drying", "cycles", "mineral", "copies", "fixed"];
const BINS = [0, 0.2, 0.4, 0.6, 0.8, 1.0000001], FLOOR = 800, OLD_FLOOR = 200;
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const setup = (scenario, seed, Kgrow) => Object.assign(M.defaults(FOL), { scenario, seed, snap: 0, mig: 0, I: 0, Kgrow });

function task({ scenario, Kgrow, seed }) {
  const p = setup(scenario, seed, Kgrow);
  const pre = M.chainSteps(p, 0.25);
  const pred = M.siteBases(p).map(({ base }) => { const c = M.sparkSiteChain(p, base, 0.25, null, pre); return c.kept[c.n]; });
  const obs = M.simulate(p).sites.map((s) => (s.parts.some((u) => u.type === 1) ? 1 : 0));
  return { scenario, Kgrow, pred, obs };
}

function binsOf(sites) {
  const out = [];
  for (let k = 0; k < BINS.length - 1; k++) {
    const b = sites.filter((s) => s.P >= BINS[k] && s.P < BINS[k + 1]);
    if (!b.length) continue;
    const pr = b.reduce((a, s) => a + s.P, 0) / b.length, ob = b.reduce((a, s) => a + s.kept, 0) / b.length;
    out.push({ from: BINS[k], sites: b.length, predicted: r4(pr), observed: r4(ob), gap: r4(pr - ob) });
  }
  return out;
}
const worst = (bins) => (bins.length ? bins.reduce((a, b) => (Math.abs(b.gap) > Math.abs(a.gap) ? b : a)) : null);

async function main() {
  const jobs = [];
  for (const Kgrow of GROWTH) for (const scenario of SCENARIOS) for (let j = 0; j < SEEDS; j++) jobs.push({ scenario, Kgrow, seed: SEED0 + j });
  const t0 = Date.now();
  const rows = await POOL.run(__filename, jobs, { progress: (d, n) => { if (d % 400 === 0) console.error(d, "/", n); } });
  const out = {};
  for (const Kgrow of GROWTH) {
    const per = {}, big = [], old = [];
    for (const scenario of SCENARIOS) {
      const sites = [];
      for (const r of rows) if (r.Kgrow === Kgrow && r.scenario === scenario) r.pred.forEach((P, i) => sites.push({ P, kept: r.obs[i] }));
      const bins = binsOf(sites);
      for (const b of bins) { if (b.sites >= FLOOR) big.push(Object.assign({ scenario }, b)); if (b.sites >= OLD_FLOOR) old.push(Object.assign({ scenario }, b)); }
      per[scenario] = { sites: sites.length, share_predicted: r4(sites.reduce((a, s) => a + s.P, 0) / sites.length),
        share_observed: r4(sites.reduce((a, s) => a + s.kept, 0) / sites.length), bins };
      per[scenario].share_gap = r4(per[scenario].share_predicted - per[scenario].share_observed);
    }
    out["K" + Kgrow] = { Kgrow, per_scenario: per,
      floor: FLOOR, bins_counted: big.length, bins_over_005: big.filter((b) => Math.abs(b.gap) > 0.05).length, worst_bin: worst(big),
      old_floor: OLD_FLOOR, old_bins_counted: old.length, old_bins_over_005: old.filter((b) => Math.abs(b.gap) > 0.05).length, old_worst_bin: worst(old),
      worst_share_gap: SCENARIOS.map((s) => per[s].share_gap).reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a)) };
    console.error("K x" + Kgrow, JSON.stringify({ share: out["K" + Kgrow].worst_share_gap, bin: out["K" + Kgrow].worst_bin && out["K" + Kgrow].worst_bin.gap, over: out["K" + Kgrow].bins_over_005 }));
  }
  const meta = { seeds: SEEDS, seed0: SEED0, mig: 0, I: 0, h: 0.25, floor: FLOOR, seconds: Math.round((Date.now() - t0) / 1000) };
  fs.writeFileSync(path.join(process.env.OUT || __dirname, "capacity_growth.json"), JSON.stringify(Object.assign(meta, { results: out }), null, 1) + "\n");
  console.log("written capacity_growth.json", meta.seconds, "s");
}

if (!isMainThread) POOL.serve(task); else main().catch((e) => { console.error(e); process.exit(1); });
