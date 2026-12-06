"""The window study of I-0003 (analysis/q0006), as saved. Regenerate with the compiled fit study:
for W in 30 60 120 240: simulations/fitcore/build/fitcore --reps 1000 --sat 1 --window W --seed 3000 --out analysis/q0006/window_W.json"""
import json
import pathlib
import unittest

Q = pathlib.Path(__file__).resolve().parent.parent / "analysis" / "q0006"
WINDOWS = (30, 60, 120, 240)


def table():
    out = {}
    for w in WINDOWS:
        d = json.loads((Q / ("window_%d.json" % w)).read_text(encoding="utf-8"))
        assert d["reps"] == 1000 and d["fit_sat"] == 1 and d["t_win"] == w
        for c in d["conditions"]:
            out[(w, c["R"], c["designs"])] = c
    return out


class Windows(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.t = table()

    def test_longer_windows_help_up_to_twelve_lifetimes(self):
        for R in (0.9, 1.1):
            self.assertGreater(self.t[(120, R, "all five")]["correct_side"], self.t[(30, R, "all five")]["correct_side"] + 0.05)

    def test_no_window_reaches_eighty_percent_at_both_values(self):
        for w in WINDOWS:
            both = min(self.t[(w, 0.9, "all five")]["correct_side"], self.t[(w, 1.1, "all five")]["correct_side"])
            self.assertLess(both, 0.80, w)

    def test_plateau_from_twelve_to_twenty_four_lifetimes(self):
        for R in (0.9, 1.1):
            self.assertLess(abs(self.t[(240, R, "all five")]["correct_side"] - self.t[(120, R, "all five")]["correct_side"]), 0.02)

    def test_rate_spread_below_one_fifth_at_twelve_lifetimes(self):
        for R in (0.9, 1.1):
            self.assertLess(self.t[(120, R, "all five")]["rel_spread_r"], 0.2)


if __name__ == "__main__":
    unittest.main()
