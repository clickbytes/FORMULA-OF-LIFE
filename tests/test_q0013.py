"""The spark-function test of I-0009 (analysis/q0013), as saved. Regenerate with `node analysis/q0013/spark_test.js run`
(and `dt`, `capacity`); the prediction's numbers come from `node analysis/q0013/spark_test.js theory`."""
import json
import pathlib
import unittest

Q = pathlib.Path(__file__).resolve().parent.parent / "analysis" / "q0013"
SCENARIOS = {"drying", "cycles", "mineral", "copies", "fixed"}
PREDICTED = {"drying": (0.540, 124.1), "cycles": (0.211, 47.6), "mineral": (0.550, 117.0), "copies": (0.578, 90.9), "fixed": (0.616, 32.6)}


def load(name):
    d = json.loads((Q / name).read_text(encoding="utf-8"))
    assert d["seeds"] == 200 and d["seed0"] == 9000 and d["mig"] == 0 and d["I"] == 0
    return d


class Prediction(unittest.TestCase):
    def test_the_saved_predictions_are_the_ones_fixed_in_I_0009(self):
        d = load("results.json")["scenarios"]
        self.assertEqual(set(d), SCENARIOS)
        for s, (share, median) in PREDICTED.items():
            self.assertAlmostEqual(d[s]["predicted_keep"], share, delta=0.0006, msg=s)
            self.assertAlmostEqual(d[s]["predicted_median_founding"], median, delta=0.06, msg=s)

    def test_the_prediction_fails_the_formula_overpredicts(self):
        for s, v in load("results.json")["scenarios"].items():
            self.assertLess(v["observed_keep"], v["predicted_keep"] - 0.08, s)                       # part 1 fails
            self.assertGreater(v["observed_median_founding"], v["predicted_median_founding"] + 5, s)  # part 3 fails
            middle = [b for b in v["bins"] if b["sites"] >= 200 and 0.2 <= b["from"] < 0.8]
            self.assertTrue(all(b["observed"] < b["predicted"] - 0.05 for b in middle), s)           # part 2 fails

    def test_the_time_step_is_not_the_cause(self):
        d = json.loads((Q / "dt_check.json").read_text(encoding="utf-8"))
        self.assertLess(abs(d["dt_0_05"]["observed_keep"] - d["dt_0_1"]["observed_keep"]), 0.01)
        self.assertLess(abs(d["dt_0_05"]["observed_median_founding"] - d["dt_0_1"]["observed_median_founding"]), 2)


class PostHoc(unittest.TestCase):
    """Run after the result, not predicted."""

    def test_with_ten_times_the_capacity_the_shortfall_nearly_vanishes(self):
        d = load("posthoc_capacity.json")
        self.assertEqual(d["K"], 400)
        base = load("results.json")["scenarios"]
        for s, v in d["scenarios"].items():
            self.assertLess(abs(v["observed_keep"] - v["predicted_keep"]), 0.025, s)
            self.assertLess(abs(v["observed_median_founding"] - v["predicted_median_founding"]), 2, s)
            self.assertGreater(v["observed_keep"] - base[s]["observed_keep"], 0.08, s)


if __name__ == "__main__":
    unittest.main()
