"""The FR2 analysis of I-0005 (analysis/q0008), as saved. Regenerate with python analysis/q0008/fr2_mixture.py and
python analysis/q0008/posthoc.py (under a minute each)."""
import json
import pathlib
import unittest

Q = pathlib.Path(__file__).resolve().parent.parent / "analysis" / "q0008"
MAIN = json.loads((Q / "results.json").read_text(encoding="utf-8"))["arms"]
POST = json.loads((Q / "posthoc.json").read_text(encoding="utf-8"))


class FR2(unittest.TestCase):
    def test_both_arms_have_960_pairs(self):
        for arm in ("D", "S"):
            self.assertEqual(MAIN[arm]["n"], 960)

    def test_mixture_beats_heavy_tails_by_the_preregistered_margin(self):
        for arm, r in MAIN.items():
            self.assertGreater(r["BIC_T_minus_M"], 10, arm)
            self.assertGreater(1 - r["M"]["q"], 0.05, arm)
            self.assertLess(r["M"]["c"], r["M"]["kept_at_mean_donor"], arm)
            self.assertTrue(r["signature"])

    def test_donor_tracking_share(self):
        for arm, lo, hi in (("D", 0.70, 0.75), ("S", 0.60, 0.65)):
            self.assertTrue(lo < MAIN[arm]["M"]["q"] < hi, MAIN[arm]["M"]["q"])

    def test_lost_readings_stay_far_above_background(self):
        for arm, p in POST.items():
            self.assertGreater(p["recipient_p05"], 2 * p["gen0_median"], arm)
            self.assertGreater(MAIN[arm]["M"]["c"], 4 * p["gen0_median"], arm)

    def test_lost_component_is_wide_and_survives_generation_offsets(self):
        for arm, p in POST.items():
            dm = p["demeaned"]
            self.assertGreater(dm["M_s_lost"], 1.8 * dm["M_s_kept"], arm)
            self.assertGreater(dm["BIC_T_minus_M"], 10, arm)
            self.assertLess(abs(dm["M_c"]), 0.1, arm)


if __name__ == "__main__":
    unittest.main()
