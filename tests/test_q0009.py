"""The covariate analysis of I-0006 (analysis/q0009), as saved; regenerate with python analysis/q0009/covariates.py (about 2 minutes)."""
import json
import pathlib
import unittest

D = json.loads((pathlib.Path(__file__).resolve().parent.parent / "analysis" / "q0009" / "results.json").read_text(encoding="utf-8"))["arms"]


class Covariates(unittest.TestCase):
    def test_no_covariate_explains_the_mixture(self):
        for arm, r in D.items():
            self.assertEqual(r["n"], 864)
            for cov, c in r["covariates"].items():
                self.assertGreater(c["BIC_T_minus_M"], 10, (arm, cov))
                self.assertFalse(c["explains"])

    def test_pre_feed_comes_closest_and_shrinks_the_lost_share(self):
        for arm, r in D.items():
            pf = r["covariates"]["pre_feed"]
            self.assertLess(pf["BIC_T_minus_M"], 13, arm)
            self.assertLess(pf["BIC_T_minus_M"], r["no_covariate"]["BIC_T_minus_M"], arm)
            self.assertGreater(pf["M"]["q_at_mean"], 0.84, arm)

    def test_without_covariate_the_margin_holds(self):
        for arm, r in D.items():
            self.assertGreater(r["no_covariate"]["BIC_T_minus_M"], 10, arm)


if __name__ == "__main__":
    unittest.main()
