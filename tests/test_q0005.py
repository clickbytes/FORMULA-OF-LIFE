"""The compartment study of I-0004 (analysis/q0005), as saved; regenerate with python analysis/q0005/compartments.py (about 3 minutes)."""
import json
import math
import pathlib
import unittest

D = json.loads((pathlib.Path(__file__).resolve().parent.parent / "analysis" / "q0005" / "results.json").read_text(encoding="utf-8"))
ROWS = {r["k"]: r for r in D["rows"]}


class Compartments(unittest.TestCase):
    def test_simulation_matches_the_closed_form(self):
        for r in ROWS.values():
            self.assertLess(r["max_abs_dev_exact"], 0.005, r["k"])
            for m, c in enumerate(r["closed"], 1):
                self.assertAlmostEqual(c, (1 - 2.0 ** -m) ** r["k"], places=12)

    def test_threshold_follows_log_k(self):
        for k, r in ROWS.items():
            self.assertLessEqual(abs(r["m_star_closed"] - (math.log2(k / math.log(2)) + 1)), 1.0, k)

    def test_noise_raises_the_threshold_by_at_most_two(self):
        for r in ROWS.values():
            self.assertGreaterEqual(r["m_star_noisy"], r["m_star_closed"])
            self.assertLessEqual(r["m_star_noisy"] - r["m_star_closed"], 2)

    def test_counting_estimates_q(self):
        for r in ROWS.values():
            self.assertLess(r["max_se_at_1000_divisions"], 0.02)


if __name__ == "__main__":
    unittest.main()
