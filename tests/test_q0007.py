"""The readings-by-noise grid of I-0007 (analysis/q0007), as saved. Regenerate with simulations/fitcore (command in I-0007)."""
import json
import pathlib
import unittest

Q = pathlib.Path(__file__).resolve().parent.parent / "analysis" / "q0007"


def share(n, s, R, designs="all five"):
    d = json.loads((Q / ("n%d_s%s.json" % (n, s))).read_text(encoding="utf-8"))
    assert d["reps"] == 1000 and d["n_times"] == n and abs(d["noise"] - float(s)) < 1e-12 and d["t_win"] == 120
    return next(c["correct_side"] for c in d["conditions"] if c["R"] == R and c["designs"] == designs)


class Grid(unittest.TestCase):
    def test_five_percent_noise_reaches_eighty_percent_at_ten_readings(self):
        self.assertGreaterEqual(share(10, "0.05", 0.9), 0.80)
        self.assertGreaterEqual(share(10, "0.05", 1.1), 0.80)

    def test_two_percent_noise_clears_it(self):
        self.assertGreater(share(10, "0.02", 0.9), 0.85)
        self.assertGreater(share(10, "0.02", 1.1), 0.85)

    def test_ten_percent_noise_never_reaches_it(self):
        for n in (10, 20, 40, 64):
            self.assertLess(min(share(n, "0.10", 0.9), share(n, "0.10", 1.1)), 0.80, n)

    def test_more_readings_do_not_help_at_low_noise(self):
        self.assertLess(share(64, "0.02", 1.1), share(10, "0.02", 1.1) - 0.05)


if __name__ == "__main__":
    unittest.main()
