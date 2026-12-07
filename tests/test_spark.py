"""The spark-threshold extensions (analysis/spark): saved results are what the script produces, and the stated rules hold."""
import json
import pathlib
import subprocess
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import restore  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
RES = ROOT / "analysis" / "spark" / "results.json"


class Spark(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.saved = RES.read_text(encoding="utf-8")
        restore.keep(cls, RES)
        subprocess.run([sys.executable, "-I", str(ROOT / "analysis" / "spark" / "extensions.py")], check=True, capture_output=True)
        cls.r = json.loads(RES.read_text(encoding="utf-8"))

    def test_saved_is_regenerated(self):
        self.assertEqual(self.saved, RES.read_text(encoding="utf-8"))

    def test_cooperation_can_cross_where_no_type_does_alone(self):
        c = self.r["cooperation"]
        self.assertLess(c["self_copiers_alone"]["rho"], 1)
        self.assertGreater(c["two_that_make_each_other"]["rho"], 1)
        self.assertGreater(c["weak_self_plus_weak_cross"]["rho"], 1)
        self.assertLess(c["cycle_of_4_with_one_weak_link"], 1)

    def test_compartment_fidelity_rises_with_copy_number(self):
        row = self.r["compartment_fidelity_q"]["rows_essential_types_k_cols_copies_m"]["10"]
        self.assertLess(row["1"], 0.01)
        self.assertGreater(row["10"], 0.98)

    def test_budget_adds_up(self):
        b = self.r["budget_self_copying_ribozyme"]
        self.assertAlmostEqual(b["gap_to_threshold_dex"], b["from_fidelity_at_most_dex"] + b["left_for_rate_and_lifetime_dex"], places=9)
        self.assertGreater(b["gap_to_threshold_dex"], 5)

    def test_spread_matters_more_than_the_mean(self):
        s = self.r["share_of_sites_above_threshold"]["by_spread_dex"]
        self.assertLess(s["1"], 1e-6)
        self.assertGreater(s["3"], 1e-2)


if __name__ == "__main__":
    unittest.main()
