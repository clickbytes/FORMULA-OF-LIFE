"""The rerun of the earlier fit studies with a converged optimiser, I-0010 (analysis/q0012), as saved.
Regenerate with analysis/q0012/run.sh; compared with analysis/q0006 (old windows) and analysis/q0007 (old noise grid)."""
import json
import pathlib
import unittest

A = pathlib.Path(__file__).resolve().parent.parent / "analysis"


def load(*p, **expect):
    d = json.loads(A.joinpath(*p).read_text(encoding="utf-8"))
    for k, v in expect.items():
        assert d[k] == v, (p, k, d[k])
    return d


def share(d, R):
    return next(c["correct_side"] for c in d["conditions"] if c["R"] == R and c["designs"] == "all five")


def new(name):
    return load("q0012", name, reps=1000, iters=1000, starts=5)


class Prediction(unittest.TestCase):
    def test_1_fails_converged_shares_at_ten_percent_are_not_higher(self):
        for w in (60, 120, 240):
            old = load("q0006", "window_%d.json" % w)
            self.assertLess(share(new("window_%d.json" % w), 0.9), share(old, 0.9), w)
        self.assertLess(share(new("window_30.json"), 1.1), share(load("q0006", "window_30.json"), 1.1))

    def test_2_fails_the_plateau_stays(self):
        for R in (0.9, 1.1):
            self.assertLess(share(new("window_240.json"), R) - share(new("window_120.json"), R), 0.02, R)

    def test_3_fails_ten_readings_at_ten_percent_stay_below_eighty_percent(self):
        d = new("n10_s0.10.json")
        self.assertLess(max(share(d, 0.9), share(d, 1.1)), 0.70)

    def test_4_holds_more_readings_do_not_lower_the_share_at_ten_percent(self):
        for R in (0.9, 1.1):
            self.assertGreaterEqual(share(new("n64_s0.10.json"), R), share(new("n10_s0.10.json"), R) - 0.02, R)

    def test_5_holds_three_times_the_iterations_move_no_share_by_more_than_two_points(self):
        a = new("window_120.json")
        b = load("q0012", "window_120_i3000.json", reps=1000, iters=3000, starts=5)
        for R in (0.9, 1.1):
            self.assertLess(abs(share(a, R) - share(b, R)), 0.02, R)


class Rule(unittest.TestCase):
    """The rule of D-0008, applied to converged shares: the cheapest noise at which 10 readings reach 0.80 at both values."""

    def test_the_cheapest_qualifying_noise_is_two_percent(self):
        ok = lambda d: min(share(d, 0.9), share(d, 1.1)) >= 0.80
        self.assertFalse(ok(new("n10_s0.10.json")))
        self.assertFalse(ok(new("n10_s0.05.json")))
        self.assertTrue(ok(load("q0011", "n10.json", iters=1000, starts=5)))

    def test_at_five_percent_twenty_or_more_readings_reach_it(self):
        for n in (20, 40, 64):
            d = new("n%d_s0.05.json" % n)
            self.assertGreaterEqual(min(share(d, 0.9), share(d, 1.1)), 0.80, n)


if __name__ == "__main__":
    unittest.main()
