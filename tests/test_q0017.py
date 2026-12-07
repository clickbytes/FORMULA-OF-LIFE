"""The test of the origin term under exchange and influx, I-0013 (analysis/q0017), as saved.

Regenerate with `node analysis/q0017/exchange_test.js theory` and then `run`; the prediction's
numbers are analysis/q0017/theory.json and were fixed before the run. The influx scan, whose own
prediction is in the header of analysis/q0017/influx_scan.js, is checked here too: it is the
evidence that the 0.05 bin criterion is not met with exchange off and influx zero.
"""
import json
import pathlib
import unittest

Q = pathlib.Path(__file__).resolve().parent.parent / "analysis" / "q0017"
CONFIGS = ("A", "B", "C", "D")
SCENARIOS = ("drying", "cycles", "mineral", "copies", "fixed")


def load(name):
    return json.loads((Q / name).read_text(encoding="utf-8"))


def counted_bins(value):
    return [b for b in value["bins"] if b["sites"] >= 200]


class Prediction(unittest.TestCase):
    """The run must have used the predictions fixed before it, on the settings they were fixed for."""

    def setUp(self):
        self.theory, self.res = load("theory.json"), load("results.json")

    def test_the_settings_are_the_ones_the_prediction_was_fixed_for(self):
        for d in (self.theory, self.res):
            self.assertEqual(d["seeds"], 200)
            self.assertEqual(d["seed0"], 9400)
            self.assertEqual(d["h"], 0.25)
            self.assertEqual(d["iterations"], 8)
            self.assertEqual(d["tol"], 0.002)
            self.assertEqual(set(d["configs"]), set(CONFIGS))

    def test_the_run_used_the_predictions_fixed_before_it(self):
        for c in CONFIGS:
            for s in SCENARIOS:
                self.assertAlmostEqual(self.res["results"][c][s]["predicted_keep"],
                                       self.theory["results"][c][s]["predicted_keep"],
                                       places=4, msg="%s/%s" % (c, s))

    def test_every_case_has_the_twelve_thousand_eight_hundred_sites_claimed(self):
        for c in CONFIGS:
            for s in SCENARIOS:
                self.assertEqual(self.res["results"][c][s]["sites"], 12800, "%s/%s" % (c, s))


class C0036(unittest.TestCase):
    """The share of sites that keep a unit is within 0.02 and one-sidedly high in all twenty cases."""

    def setUp(self):
        self.res = load("results.json")["results"]

    def test_every_share_is_within_the_criterion_and_the_worst_is_the_one_claimed(self):
        gaps = []
        for c in CONFIGS:
            for s in SCENARIOS:
                v = self.res[c][s]
                gap = v["predicted_keep"] - v["observed_keep"]
                self.assertGreater(gap, 0, "%s/%s is not an overprediction" % (c, s))
                self.assertLess(gap, 0.02, "%s/%s" % (c, s))
                gaps.append(gap)
        self.assertAlmostEqual(max(gaps), 0.0183, places=4)

    def test_the_largest_gap_is_at_the_strongest_exchange(self):
        def worst(c):
            return max(self.res[c][s]["predicted_keep"] - self.res[c][s]["observed_keep"] for s in SCENARIOS)
        self.assertGreater(worst("B"), worst("A"))     # exchange 0.03 against 0.01
        self.assertGreater(worst("A"), worst("C"))     # some exchange against none


class C0037(unittest.TestCase):
    """Site by site the same prediction fails: 12 of 100 counted bins are off by more than 0.05."""

    def setUp(self):
        self.res = load("results.json")["results"]

    def test_twelve_of_a_hundred_counted_bins_are_over_the_criterion(self):
        over, counted = 0, 0
        for c in CONFIGS:
            for s in SCENARIOS:
                for b in counted_bins(self.res[c][s]):
                    counted += 1
                    if abs(b["predicted"] - b["observed"]) > 0.05:
                        over += 1
        self.assertEqual(counted, 100)
        self.assertEqual(over, 12)

    def test_it_fails_in_every_configuration_including_influx_without_exchange(self):
        for c in CONFIGS:
            bad = [b for s in SCENARIOS for b in counted_bins(self.res[c][s])
                   if abs(b["predicted"] - b["observed"]) > 0.05]
            self.assertTrue(bad, "configuration %s has no bin over 0.05" % c)

    def test_the_worst_bin_is_the_one_claimed_and_every_failure_overpredicts(self):
        bad = [(abs(b["predicted"] - b["observed"]), b["predicted"] - b["observed"])
               for c in CONFIGS for s in SCENARIOS for b in counted_bins(self.res[c][s])
               if abs(b["predicted"] - b["observed"]) > 0.05]
        self.assertAlmostEqual(max(d for d, _ in bad), 0.0873, places=4)
        for _, signed in bad:
            self.assertGreater(signed, 0)


class InfluxScan(unittest.TestCase):
    """The scan that shows the bin criterion is not met with exchange off and influx zero."""

    def setUp(self):
        self.d = load("influx_scan.json")

    def test_the_scan_ran_on_fresh_seeds_with_exchange_off(self):
        self.assertEqual(self.d["mig"], 0)
        self.assertEqual(self.d["seed0"], 9700)
        self.assertEqual(self.d["influx"], [0, 0.005, 0.01, 0.02, 0.04])

    def test_the_criterion_already_fails_with_nothing_switched_on(self):
        zero = self.d["results"]["I0"]
        self.assertEqual(zero["influx"], 0)
        self.assertGreaterEqual(zero["bins_over_005"], 1)
        self.assertGreater(abs(zero["worst_bin"]["gap"]), 0.05)

    def test_the_error_does_not_rise_with_influx(self):
        worst = [abs(self.d["results"]["I" + str(i)]["worst_bin"]["gap"]) for i in self.d["influx"]]
        self.assertLess(worst[-1], worst[0], "the worst bin error rose with influx")


class StepCheck(unittest.TestCase):
    """Step size and prediction method account for none of the bin error; the seeds do."""

    def setUp(self):
        self.d = load("step_check.json")

    def test_both_methods_ran_on_the_same_seeds_with_nothing_switched_on(self):
        self.assertEqual(self.d["mig"], 0)
        self.assertEqual(self.d["I"], 0)
        self.assertEqual(self.d["seed0"], 9700)
        self.assertEqual(self.d["grid"], 161)

    def test_the_two_methods_agree_so_the_confound_is_nothing(self):
        a, b = self.d["results"]["A"], self.d["results"]["B"]
        self.assertAlmostEqual(abs(a["worst_bin"]["gap"]), abs(b["worst_bin"]["gap"]), places=3)
        self.assertEqual(a["bins_over_005"], b["bins_over_005"])

    def test_both_methods_fail_the_criterion(self):
        for key in ("A", "B"):
            v = self.d["results"][key]
            self.assertGreaterEqual(v["bins_over_005"], 1, key)
            self.assertGreater(abs(v["worst_bin"]["gap"]), 0.05, key)


if __name__ == "__main__":
    unittest.main()
