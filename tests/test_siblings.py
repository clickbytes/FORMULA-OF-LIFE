"""The distant-siblings calibration (analysis/siblings): the saved results are what the script produces."""
import json
import pathlib
import subprocess
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import restore  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
RES = ROOT / "analysis" / "siblings" / "results.json"


class Siblings(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.saved = RES.read_text(encoding="utf-8")
        restore.keep(cls, RES)
        subprocess.run([sys.executable, "-I", str(ROOT / "analysis" / "siblings" / "calibration.py")], check=True, capture_output=True)
        cls.r = json.loads(RES.read_text(encoding="utf-8"))

    def test_saved_is_regenerated(self):
        self.assertEqual(self.saved, RES.read_text(encoding="utf-8"))

    def test_published_variable_age_is_reproduced(self):
        self.assertAlmostEqual(self.r["age_variable_recomputed_yr"] / 3.1e6, 1.0, delta=0.01)

    def test_core_and_variable_regions_disagree_by_three_orders(self):
        self.assertGreater(self.r["density_ratio_variable_to_core"], 900)

    def test_closure_for_the_water_age_predicts_far_more_core_changes_than_seen(self):
        lo, hi = self.r["core_deficit_factor"]
        self.assertGreater(lo, 100)
        self.assertGreater(hi, lo)

    def test_steady_state_identity_is_not_excluded_at_depth(self):
        lo, hi = self.r["r_times_tau"]["3 km, 54 C"]
        self.assertLess(lo, 1.0)
        self.assertGreater(hi, 1.0)


if __name__ == "__main__":
    unittest.main()
