"""The fit studies rerun with an independent random stream per replicate, I-0012 (analysis/q0018), as saved.
Regenerate with analysis/q0018/run.sh (A to D) and, for the corrected five-seed check, the D2 command in I-0012."""
import json
import pathlib
import statistics
import unittest

A = pathlib.Path(__file__).resolve().parent.parent / "analysis"
PAIRS = [("q0011/n10.json", "q0018/A_n10_s0.02.json"), ("q0011/n64.json", "q0018/A_n64_s0.02.json"),
         ("q0012/window_30.json", "q0018/B_window_30.json"), ("q0012/window_120.json", "q0018/B_window_120.json"),
         ("q0012/window_240.json", "q0018/B_window_240.json"), ("q0012/n10_s0.05.json", "q0018/C_n10_s0.05.json"),
         ("q0012/n20_s0.05.json", "q0018/C_n20_s0.05.json"), ("q0012/n10_s0.10.json", "q0018/C_n10_s0.10.json")]
D2_SEEDS = (1007000, 2007000, 3007000, 4007000)


def load(name):
    return json.loads((A / name).read_text(encoding="utf-8"))


def share(d, R):
    return next(c["correct_side"] for c in d["conditions"] if c["R"] == R and c["designs"] == "all five")


class Prediction(unittest.TestCase):
    def test_the_reruns_used_hashed_seeds_and_the_converged_budget(self):
        for _, new in PAIRS:
            d = load(new)
            self.assertEqual((d["seeding"], d["iters"], d["starts"], d["reps"]), ("hashed", 1000, 5, 1000), new)

    def test_1_fails_for_one_share_only(self):
        diffs = {new: max(abs(share(load(old), R) - share(load(new), R)) for R in (0.9, 1.1)) for old, new in PAIRS}
        over = [k for k, v in diffs.items() if v > 0.03]
        self.assertEqual(over, ["q0018/C_n10_s0.10.json"])
        self.assertLess(diffs["q0018/C_n10_s0.10.json"], 0.045)

    def test_3_holds_two_percent_noise_stays_above_ninety_five_percent(self):
        d = load("q0018/A_n10_s0.02.json")
        self.assertGreaterEqual(min(share(d, 0.9), share(d, 1.1)), 0.95)


class TheFiveSeeds(unittest.TestCase):
    def test_as_designed_the_seeds_7001_to_7004_were_not_independent(self):
        # replicate i of seed0 + 1 is replicate i + 1 of seed0, so these runs share 996 or more of 1,000 replicates
        runs = [load("q0018/C_n10_s0.05.json")] + [load("q0018/D_seed%d.json" % s) for s in (7001, 7002, 7003, 7004)]
        for R in (0.9, 1.1):
            self.assertLess(statistics.stdev(share(d, R) for d in runs), 0.002, R)

    def test_with_seeds_far_apart_the_five_runs_vary_as_independent_samples_should(self):
        runs = [load("q0018/C_n10_s0.05.json")] + [load("q0018/D2_seed%d.json" % s) for s in D2_SEEDS]
        for R in (0.9, 1.1):
            sd = statistics.stdev(share(d, R) for d in runs)
            self.assertGreater(sd, 0.002, R)
            self.assertLess(sd, 0.03, R)


if __name__ == "__main__":
    unittest.main()
