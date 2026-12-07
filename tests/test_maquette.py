"""The maquette reads every number from maquette/data.js, which must be what analysis/maquette_data.py produces."""
import json
import pathlib
import shutil
import subprocess
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import restore  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "maquette" / "data.js"


class Maquette(unittest.TestCase):
    def test_data_is_what_the_script_produces(self):
        saved = DATA.read_text(encoding="utf-8")
        restore.keep(self, DATA)
        subprocess.run([sys.executable, "-I", str(ROOT / "analysis" / "maquette_data.py")], check=True, capture_output=True)
        self.assertEqual(saved, DATA.read_text(encoding="utf-8"), "run python analysis/maquette_data.py and commit maquette/data.js")

    def test_one_page_loads_data_model_framework_then_apps(self):
        html = (ROOT / "maquette" / "index.html").read_text(encoding="utf-8")
        names = ["data.js", "spark-model.js", "fw/core.js", "fw/gl.js", "fw/controls.js", "fw/lamps.js", "fw/timeline.js",
                 "fw/layouts.js", "fw/scene3d.js", "app.js", "scene-app.js"]
        order = [html.index('src="%s"' % n) for n in names]
        self.assertEqual(order, sorted(order))

    def test_the_old_pages_lead_into_the_one_page(self):
        for name, target in (("scene.html", "index.html#view=scene"), ("enceladus.html", "index.html#view=scene&env=enceladus")):
            html = (ROOT / "maquette" / name).read_text(encoding="utf-8")
            self.assertIn('location.replace("%s"' % target, html, name)

    def test_the_framework_uses_no_modules(self):
        # the page must open from file://, where ES modules do not load
        for path in (ROOT / "maquette").rglob("*.js"):
            text = path.read_text(encoding="utf-8")
            self.assertNotRegex(text, r"(?m)^\s*(import|export)\s", path.name)

    def test_the_origin_term_is_shown_with_what_it_does_not_predict(self):
        # D-0013: it predicts how many sites hold a unit, not which ones. The caveat must not depend on exchange being on,
        # because the per-site error was found with exchange off (analysis/q0017/influx_scan.json).
        js = (ROOT / "maquette" / "scene-app.js").read_text(encoding="utf-8")
        self.assertGreaterEqual(js.count("not which ones (D-0013)"), 2)             # the live tile and the end tile
        self.assertNotIn('(p.mig > 0 ? " (the term leaves out exchange between sites)" : "")', js)
        html = (ROOT / "maquette" / "index.html").read_text(encoding="utf-8")
        self.assertIn("the count, not which sites", html)                          # the legend of the dashed curve

    def test_a_measured_fidelity_without_a_length_is_not_called_unknown(self):
        js = (ROOT / "maquette" / "scene-app.js").read_text(encoding="utf-8")
        self.assertIn("the length of this entity is not in the table", js)

    def test_scene_defaults_come_from_data(self):
        data = DATA.read_text(encoding="utf-8")
        self.assertIn('"k_true": 40.0', data)
        js = (ROOT / "maquette" / "spark-model.js").read_text(encoding="utf-8")
        for name in ("F.model.k_true", "T0.tau", "T0.tauP", "T0.J"):
            self.assertIn(name, js)


NODE = shutil.which("node")
RUN = r"""
const M = require(process.argv[1]);
const F = JSON.parse(require("fs").readFileSync(0, "utf8"));
const out = {};
for (const scenario of Object.keys(M.SCENARIOS).filter((k) => k !== "env")) {   // the environment presets are tested in test_materials
  const p = Object.assign(M.defaults(F), { scenario });
  const r = M.simulate(p);
  const recs = (s) => Array.from({ length: s.n }, (_, i) => Array.from(s.a.slice(i * M.REC, (i + 1) * M.REC)));
  let ownFoundedAfterCut = 0, movedAfterClose = 0, seeded = 0;
  for (const s of r.snaps) for (const u of recs(s)) {
    if (u[1] === 1 && u[5] === 0 && u[6] === 0 && u[4] === -1 && u[2] > p.cut + 1e-6) ownFoundedAfterCut++;
    if (u[8] > p.close + 1e-6) movedAfterClose++;
    if (u[5] === 2) seeded++;
  }
  const last = r.snaps[r.snaps.length - 1];
  const eff = M.effectiveShift(p, p.tEnd);
  const litFarBelow = [...last.lit].filter((k, i) => k >= 0 && r.sites[i].base + eff < Math.log10(0.9)).length;
  const ign = r.events.filter((e) => e.kind !== "out");
  out[scenario] = {
    unitsAtStart: recs(r.snaps[0]).filter((u) => u[1] === 1).length, ownFoundedAfterCut, movedAfterClose, seeded,
    ignitions: ign.length, litAtEnd: [...last.lit].filter((k) => k >= 0).length, litFarBelow,
  };
}
console.log(JSON.stringify(out));
"""


THEORY = r"""
const M = require(process.argv[1]);
const F = JSON.parse(require("fs").readFileSync(0, "utf8"));
const out = [];
for (const R of [0.8, 1.0, 1.25, 2, 4]) {
  const p = Object.assign(M.defaults(F), { scenario: "fixed", mig: 0, I: 0, cut: null, close: null });
  const th = M.sparkTheory(p, Math.log10(R), 0.01), b = R / p.tau, d = 1 / p.tau, T = p.tEnd;
  out.push({ R, pi: th.pi[0], piT: th.piT[0], exactT: R === 1 ? 1 / (1 + b * T) : (b - d) / (b - d * Math.exp(-(b - d) * T)) });
}
console.log(JSON.stringify(out));
"""


LIMITS = r"""
const M = require(process.argv[1]);
const F = JSON.parse(require("fs").readFileSync(0, "utf8"));
const out = [];
for (const R of [1.2, 2]) {
  const p = Object.assign(M.defaults(F), { scenario: "fixed", mig: 0, I: 0, cut: 200, close: 200, K: 2000, u: 0.002 });
  const lin = M.sparkTheory(p, Math.log10(R)), site = M.sparkSiteChain(p, Math.log10(R));
  const big = M.sparkTheorySat(Object.assign({}, p, { K: 2000 }), Math.log10(R));
  out.push({ R, linear: 1 - Math.exp(-lin.LambdaT[lin.n]), site: site.kept[site.n], piLinear: lin.piT[0], piSat: big.piT[0] });
}
console.log(JSON.stringify(out));
"""


@unittest.skipUnless(NODE, "node is not installed")
class SaturatedForms(unittest.TestCase):
    """With rare founders and a large capacity both saturated forms reduce to the linear spark function."""

    def test_large_capacity_and_rare_founders_give_the_linear_form(self):
        text = DATA.read_text(encoding="utf-8")
        done = subprocess.run([NODE, "-e", LIMITS, str(ROOT / "maquette" / "spark-model.js")], input=text[text.index("{"):text.rindex("}") + 1],
                              capture_output=True, text=True, encoding="utf-8", check=True)
        for row in json.loads(done.stdout):
            self.assertAlmostEqual(row["site"], row["linear"], delta=0.002, msg=row["R"])
            self.assertAlmostEqual(row["piSat"] / row["piLinear"], 1, delta=0.03, msg=row["R"])


@unittest.skipUnless(NODE, "node is not installed")
class SparkFunction(unittest.TestCase):
    """The spark function's survival term reduces to the known results when the rates are constant."""

    def test_constant_rates_give_one_minus_one_over_R_and_the_finite_horizon_formula(self):
        text = DATA.read_text(encoding="utf-8")
        done = subprocess.run([NODE, "-e", THEORY, str(ROOT / "maquette" / "spark-model.js")], input=text[text.index("{"):text.rindex("}") + 1],
                              capture_output=True, text=True, encoding="utf-8", check=True)
        for row in json.loads(done.stdout):
            self.assertAlmostEqual(row["pi"], max(0.0, 1 - 1 / row["R"]), places=5, msg=row["R"])
            self.assertAlmostEqual(row["piT"], row["exactT"], places=5, msg=row["R"])


@unittest.skipUnless(NODE, "node is not installed")
class SparkModel(unittest.TestCase):
    """What the 3D scene's model must do in every scenario, with its defaults and fixed seed."""

    @classmethod
    def setUpClass(cls):
        text = DATA.read_text(encoding="utf-8")
        fol = text[text.index("{"):text.rindex("}") + 1]
        done = subprocess.run([NODE, "-e", RUN, str(ROOT / "maquette" / "spark-model.js")], input=fol, capture_output=True,
                              text=True, encoding="utf-8", check=True)
        cls.runs = json.loads(done.stdout)

    def test_every_scenario_ran(self):
        self.assertEqual(set(self.runs), {"drying", "cycles", "mineral", "copies", "fixed"})

    def test_starts_without_heritable_units(self):
        for name, r in self.runs.items():
            self.assertEqual(r["unitsAtStart"], 0, name)

    def test_no_unit_from_outside_without_influx(self):
        for name, r in self.runs.items():
            self.assertEqual(r["seeded"], 0, name)

    def test_the_cut_stops_founding_and_the_closure_stops_exchange(self):
        for name, r in self.runs.items():
            self.assertEqual(r["ownFoundedAfterCut"], 0, name)
            self.assertEqual(r["movedAfterClose"], 0, name)

    def test_something_ignites_and_what_remains_is_not_far_below_one(self):
        for name, r in self.runs.items():
            self.assertGreater(r["ignitions"], 0, name)
            self.assertGreater(r["litAtEnd"], 0, name)
            self.assertEqual(r["litFarBelow"], 0, name)



if __name__ == "__main__":
    unittest.main()
