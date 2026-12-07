"""I-0014 (analysis/q0021): the site chain with a growing capacity, as saved. Regenerate with
`node analysis/q0021/capacity_growth.js`; its prediction is in the file's header and in iterations/I-0014.md."""
import json
import pathlib
import unittest

Q = pathlib.Path(__file__).resolve().parent.parent / "analysis" / "q0021"
SCENARIOS = ("drying", "cycles", "mineral", "copies", "fixed")


class CapacityGrowth(unittest.TestCase):
    def setUp(self):
        self.d = json.loads((Q / "capacity_growth.json").read_text(encoding="utf-8"))
        self.ctl, self.grow = self.d["results"]["K1"], self.d["results"]["K4"]

    def test_the_run_is_the_one_the_prediction_was_fixed_for(self):
        self.assertEqual((self.d["seeds"], self.d["seed0"], self.d["mig"], self.d["I"], self.d["h"], self.d["floor"]),
                         (200, 9800, 0, 0, 0.25, 800))
        for v in (self.ctl, self.grow):
            for s in SCENARIOS:
                self.assertEqual(v["per_scenario"][s]["sites"], 12800)

    def test_prediction_1_holds_the_control_passes_at_the_larger_floor_and_narrowly(self):
        self.assertEqual(self.ctl["bins_over_005"], 0)
        self.assertLess(abs(self.ctl["worst_bin"]["gap"]), 0.05)
        self.assertAlmostEqual(abs(self.ctl["worst_bin"]["gap"]), 0.0467, places=4)

    def test_the_control_share_is_within_0_02_too(self):
        for sc in SCENARIOS:
            self.assertLess(abs(self.ctl["per_scenario"][sc]["share_gap"]), 0.02, sc)
        self.assertAlmostEqual(abs(self.ctl["worst_share_gap"]), 0.0119, places=4)

    def test_prediction_2_holds_the_share_is_within_0_02_with_growth(self):
        for s in SCENARIOS:
            self.assertLess(abs(self.grow["per_scenario"][s]["share_gap"]), 0.02, s)
        self.assertAlmostEqual(abs(self.grow["worst_share_gap"]), 0.0152, places=4)

    def test_prediction_3_fails_the_worst_bin_with_growth_is_over_0_05_and_over_the_control_by_more_than_0_01(self):
        w = self.grow["worst_bin"]
        self.assertGreater(abs(w["gap"]), 0.05)
        self.assertAlmostEqual(abs(w["gap"]), 0.0639, places=4)
        self.assertGreater(abs(w["gap"]) - abs(self.ctl["worst_bin"]["gap"]), 0.01)
        self.assertGreaterEqual(w["sites"], 800)
        self.assertEqual(self.grow["bins_over_005"], 1)

    def test_at_the_old_floor_growth_has_more_bins_over_the_criterion_than_the_control(self):
        self.assertEqual(self.ctl["old_bins_over_005"], 0)
        self.assertEqual(self.grow["old_bins_over_005"], 4)
        self.assertEqual((self.ctl["old_bins_counted"], self.grow["old_bins_counted"]), (25, 25))


if __name__ == "__main__":
    unittest.main()
