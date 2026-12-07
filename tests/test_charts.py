"""The charts of docs/formula.md (docs/figures/charts): the saved numbers are what simulate.py produces, and every
simulated share agrees with the formula it illustrates."""
import json
import math
import pathlib
import subprocess
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import restore  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
RES = ROOT / "docs" / "figures" / "charts" / "charts.json"


def z(share, p, n):
    """Distance of a simulated share from the formula, in binomial standard errors (floored for p near 0 or 1)."""
    return abs(share - p) / math.sqrt(max(p * (1 - p), 2.0 / n) / n)


class Charts(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.saved = RES.read_text(encoding="utf-8")
        restore.keep(cls, RES)
        subprocess.run([sys.executable, "-I", str(ROOT / "docs" / "figures" / "charts" / "simulate.py")],
                       check=True, capture_output=True)
        cls.d = json.loads(RES.read_text(encoding="utf-8"))

    def test_saved_is_regenerated(self):
        self.assertEqual(self.saved, RES.read_text(encoding="utf-8"))

    def test_founder_survival_is_one_minus_one_over_R(self):
        for r in self.d["founder_survival"]["rows"]:
            self.assertLess(z(r["share"], r["reach_cap_exact"], r["lines"]), 4, r)
            if r["R"] < 1:
                self.assertEqual(r["share"], 0.0)

    def test_origin_probability_is_one_minus_exp_minus_lambda(self):
        d = self.d["origin_probability"]
        for rows in d["series"].values():
            for r in rows:
                self.assertLess(z(r["share"], r["P"], d["sites"]), 4, r)

    def test_fidelity_is_the_copy_formula(self):
        d = self.d["fidelity_copies"]
        for rows in d["series"].values():
            for r in rows:
                self.assertLess(z(r["share"], r["q"], d["daughters"]), 4, r)

    def test_stock_settles_above_one_and_runs_down_below(self):
        s = self.d["stock_after_cut"]["series"]
        cut = self.d["stock_after_cut"]["drive_cut_at"]
        at_cut = {R: [n for t, n in rows if t == cut][0] for R, rows in s.items()}
        end = {R: rows[-1][1] for R, rows in s.items()}
        self.assertLess(end["0.5"], 0.01 * at_cut["0.5"])
        self.assertLess(end["0.9"], 0.2 * at_cut["0.9"])
        # with saturation 1 - (N + W)/K and q = 0.9, R = 2 settles at N = q K (1 - 1/R) = 18
        self.assertAlmostEqual(end["2"], 18.0, places=2)


if __name__ == "__main__":
    unittest.main()
