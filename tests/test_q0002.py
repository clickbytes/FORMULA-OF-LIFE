"""The two fit studies of I-0002, as saved. Regenerating them takes about 20 minutes each and is not part of the suite:
python analysis/q0002/fit_study.py 100 (and ... 100 sat)."""
import json
import pathlib
import re
import unittest

Q = pathlib.Path(__file__).resolve().parent.parent / "analysis" / "q0002"


def first_run():
    return {(c["R"], c["designs"]): c for c in json.loads((Q / "results.json").read_text(encoding="utf-8"))["conditions"]}


def second_run():
    out = {}
    for line in (Q / "results_sat_log.txt").read_text(encoding="utf-8").splitlines():
        m = re.match(r"R=([\d.]+) (.+?)\s+median R_hat ([\d.]+)\s+correct side ([\d.]+)\s+spread r ([\d.]+) q ([\d.]+) tau ([\d.]+)", line)
        if m:
            out[(float(m.group(1)), m.group(2).strip())] = {"median": float(m.group(3)), "correct": float(m.group(4)),
                                                           "r": float(m.group(5)), "q": float(m.group(6)), "tau": float(m.group(7))}
    return out


class FitStudies(unittest.TestCase):
    def test_first_run_has_all_replicates(self):
        self.assertEqual(json.loads((Q / "results.json").read_text(encoding="utf-8"))["reps"], 100)

    def test_misspecified_fit_puts_supercritical_below_one(self):
        r = first_run()
        for d in ("all five", "D2+D3+D4"):
            self.assertLessEqual(r[(1.1, d)]["correct_side"], 0.05)
            self.assertLess(r[(1.1, d)]["median_R_hat"], 1.0)
            self.assertLess(r[(0.9, d)]["median_R_hat"], 0.9)

    def test_saturating_fit_removes_bias_but_not_the_blur(self):
        s = second_run()
        self.assertEqual(len(s), 4)
        for (R, _), v in s.items():
            self.assertLess(abs(v["median"] / R - 1), 0.05)
            self.assertLess(v["correct"], 0.8)
            self.assertGreater(v["correct"], 0.6)

    def test_rate_is_the_weak_parameter(self):
        for v in second_run().values():
            self.assertGreater(v["r"], 0.2)
            self.assertLess(v["q"], 0.05)
            self.assertLess(v["tau"], 0.15)


if __name__ == "__main__":
    unittest.main()
