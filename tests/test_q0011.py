"""The optimiser-budget check of I-0008 (analysis/q0011), as saved. Regenerate with simulations/fitcore (command in I-0008).

The data of every replicate are drawn before the optimiser's starts from the replicate's own seed, so the old budget
(analysis/q0007) and the new one see the same simulated measurements; only the fit differs."""
import json
import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
OLD, NEW = ROOT / "analysis" / "q0007", ROOT / "analysis" / "q0011"


def load(path):
    d = json.loads(path.read_text(encoding="utf-8"))
    assert d["reps"] == 1000 and abs(d["noise"] - 0.02) < 1e-12 and d["t_win"] == 120 and d["seed0"] == 7000
    return d


def share(d, R, designs="all five"):
    return next(c["correct_side"] for c in d["conditions"] if c["R"] == R and c["designs"] == designs)


def old(n):
    d = load(OLD / ("n%d_s0.02.json" % n))
    assert "iters" not in d and d["n_times"] == n   # written before the budget was an option: 220 iterations, 3 starts
    return d


def new(n):
    d = load(NEW / ("n%d.json" % n))
    assert d["iters"] == 1000 and d["starts"] == 5 and d["n_times"] == n
    return d


class Prediction(unittest.TestCase):
    """The three parts of the prediction fixed in I-0008 before any run."""

    def test_1_the_fall_with_more_readings_disappears(self):
        for R in (0.9, 1.1):
            self.assertGreaterEqual(share(new(64), R), share(new(10), R) - 0.03, R)

    def test_2_fails_the_small_problem_had_not_converged(self):
        # predicted: a change below 0.02 with 10 readings; observed: about 0.1 at both values
        for R in (0.9, 1.1):
            self.assertGreater(share(new(10), R) - share(old(10), R), 0.08, R)

    def test_3_no_share_falls_with_the_larger_budget(self):
        for n in (10, 20, 40, 64):
            for R in (0.9, 1.1):
                self.assertGreaterEqual(share(new(n), R), share(old(n), R) - 0.02, (n, R))


class PostHoc(unittest.TestCase):
    """Run after the result, not predicted: how the budget splits into iterations and starts."""

    def test_iterations_and_starts_each_raise_the_share(self):
        P = NEW / "posthoc"
        s5 = load(P / "n10_i220_s5.json")
        i1000 = load(P / "n10_i1000_s3.json")
        for R in (0.9, 1.1):
            self.assertGreater(share(s5, R), share(old(10), R) + 0.03, R)
            self.assertGreater(share(i1000, R), share(old(10), R) + 0.03, R)
            self.assertGreater(share(new(10), R), max(share(s5, R), share(i1000, R)) + 0.01, R)


class Result(unittest.TestCase):
    def test_converged_fits_place_both_values_on_the_correct_side_in_at_least_96_percent(self):
        for n in (10, 20, 40, 64):
            for R in (0.9, 1.1):
                self.assertGreaterEqual(share(new(n), R), 0.96, (n, R))


if __name__ == "__main__":
    unittest.main()
