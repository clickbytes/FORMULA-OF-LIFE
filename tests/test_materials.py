"""The material classes, environment presets and RNA cleavage law in data/ (research of 2026-12-07), and the model's use of them."""
import json
import math
import pathlib
import shutil
import subprocess
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
load = lambda *p: json.loads(ROOT.joinpath(*p).read_text(encoding="utf-8"))
FLAG_HEADS = ("M", "I", "X", "S", "-")


class Materials(unittest.TestCase):
    def setUp(self):
        self.rows = load("data", "materials", "materials.json")["materials"]

    def test_twenty_eight_classes_each_with_a_source_and_flags(self):
        self.assertEqual(len(self.rows), 28)
        self.assertEqual(len({m["id"] for m in self.rows}), 28)
        for m in self.rows:
            self.assertTrue(m["sources"], m["id"])
            for k in ("r", "q", "tau"):
                self.assertTrue(m[k]["flag"].startswith(FLAG_HEADS), (m["id"], k, m[k]["flag"]))

    def test_R_is_given_only_where_r_q_and_tau_all_exist(self):
        for m in self.rows:
            if m["logR"] is not None:
                self.assertIn("per_day", m["r"], m["id"])
                self.assertIn("per_copy", m["q"], m["id"])
                self.assertIn("half_life_days", m["tau"], m["id"])

    def test_qt45_R_follows_from_its_r_q_and_mean_lifetime(self):
        m = next(x for x in self.rows if x["id"] == "QT45-plus")
        R = m["r"]["per_day"] * m["q"]["per_copy"] * m["tau"]["half_life_days"] / math.log(2)
        self.assertAlmostEqual(math.log10(R), m["logR"]["value"], places=2)
        self.assertAlmostEqual(m["q"]["per_copy"], 0.434)

    def test_the_complementary_strand_fidelity_is_not_the_self_copying_one(self):
        plus = next(x for x in self.rows if x["id"] == "QT45-plus")
        minus = next(x for x in self.rows if x["id"] == "QT45-minus")
        self.assertAlmostEqual(minus["q"]["per_site"], 0.941)
        self.assertNotIn("per_site", plus["q"])


class Lifetimes(unittest.TestCase):
    def test_the_rna_law_reproduces_the_report_grid(self):
        law = load("data", "lifetimes", "rna_cleavage.json")
        def years(pH, T, K=0.14):
            k = law["k0_per_min"] * 10 ** (law["pH_slope"] * (pH - 6)) * 10 ** (law["K_slope"] * (law["K_ref"] - K)) * 10 ** (law["T_slope"] * (T - law["T_ref_C"]))
            return math.log(2) / k / 60 / 24 / 365.25
        for pH, T, expected in ((7, 25, 410), (9, 25, 4.4), (9, 0, 250)):
            self.assertAlmostEqual(years(pH, T) / expected, 1, delta=0.03, msg=(pH, T))


class Presets(unittest.TestCase):
    def test_every_preset_has_sources_flags_and_enceladus_two_branches(self):
        rows = load("data", "presets", "presets.json")["presets"]
        for r in rows:
            self.assertTrue(r["sources"], r["id"])
            self.assertIn("T", r["flags"], r["id"])
        enc = next(r for r in rows if r["id"] == "enceladus")
        self.assertEqual({k: v["pH"] for k, v in enc["branches"].items()}, {"A": 8.5, "B": 10.6})


NODE = shutil.which("node")
RUN = r"""
const M = require(process.argv[1]);
const F = JSON.parse(require("fs").readFileSync(0, "utf8"));
const mat = F.materials.find((m) => m.id === "QT45-plus"), pre = F.presets.find((x) => x.id === "enceladus");
const out = {};
for (const [br, fhot] of [["A", 0], ["B", 0], ["A", 0.01]]) {
  const p = Object.assign(M.defaults(F), { scenario: "env", env: Object.assign(JSON.parse(JSON.stringify(pre)), { pH: pre.branches[br].pH }),
    tauLaw: "rna", ref: { T_C: mat.tau.T_C, pH: mat.tau.pH, Mg10: true }, tauRefDays: mat.tau.half_life_days / Math.LN2, qOverride: mat.q.per_copy });
  p.env.vent.f_hot = fhot;
  out[br + fhot] = M.conditions(p, 0).shift;
}
const ex = JSON.parse(JSON.stringify(pre)); ex.vent.f_hot = 0;
for (const e of [0, 0.02]) {
  ex.export_per_day = e;
  const r = M.simulate(Object.assign(M.defaults(F), { scenario: "env", env: ex, tauRefDays: 10, meanLogR: 0.3, snap: 0 }));
  out["exported" + e] = r.exported;
}
const sea = Object.assign(M.defaults(F), { scenario: "env", env: F.presets.find((x) => x.id === "titan-sea"), snap: 0 });
out.seaUnits = M.simulate(sea).sites.reduce((a, s) => a + s.parts.filter((u) => u.type === 1).length, 0);
out.seaBirths = M.conditions(sea, 10).fr;
console.log(JSON.stringify(out));
"""


@unittest.skipUnless(NODE, "node is not installed")
class ModelUsesThem(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        text = (ROOT / "maquette" / "data.js").read_text(encoding="utf-8")
        done = subprocess.run([NODE, "-e", RUN, str(ROOT / "maquette" / "spark-model.js")], input=text[text.index("{"):text.rindex("}") + 1],
                              capture_output=True, text=True, encoding="utf-8", check=True)
        cls.out = json.loads(done.stdout)

    def test_the_alkaline_branch_shortens_rna_lifetime_about_a_hundredfold(self):
        self.assertAlmostEqual(self.out["A0"] - self.out["B0"], 0.983 * (10.6 - 8.5), places=3)

    def test_time_at_hot_vents_dominates_the_lifetime(self):
        self.assertLess(self.out["A0.01"], self.out["A0"] - 3)

    def test_the_plume_exports_only_when_export_is_on(self):
        self.assertEqual(self.out["exported0"], 0)
        self.assertGreater(self.out["exported0.02"], 0)

    def test_a_non_aqueous_sea_makes_nothing(self):
        self.assertEqual(self.out["seaBirths"], 0)


if __name__ == "__main__":
    unittest.main()
