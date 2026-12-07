"""The identifiability results of I-0001, quoted by C-0008, C-0009 and C-0010."""
import csv
import pathlib
import subprocess
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
RES = ROOT / "analysis" / "results"
sys.path.insert(0, str(ROOT / "analysis"))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import restore  # noqa: E402
import identifiability as M  # noqa: E402


def rows(name):
    with open(RES / name, encoding="utf-8") as fh:
        return list(csv.DictReader(fh))


def pick(table, R, design):
    return next(r for r in table if float(r["R"]) == R and r["design"] == design)


class Identifiability(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.saved = {f: (RES / f).read_text(encoding="utf-8") for f in ("identifiability.csv", "identifiability_null.csv")}
        restore.keep(cls, *(RES / f for f in cls.saved))
        subprocess.run([sys.executable, "-I", str(ROOT / "analysis" / "identifiability.py")], check=True, capture_output=True)
        cls.regenerated = {f: (RES / f).read_text(encoding="utf-8") for f in cls.saved}
        cls.best = rows("identifiability.csv")
        cls.free = rows("identifiability_null.csv")

    def test_saved_tables_are_what_the_script_produces(self):
        for f, text in self.saved.items():
            self.assertEqual(text, self.regenerated[f], f)

    def test_ranks_of_the_first_predictions(self):
        for R in M.R_VALUES:
            self.assertEqual(int(pick(self.best, R, "D1")["rank_of_7"]), 1)
            self.assertEqual(int(pick(self.best, R, "D1+D2")["rank_of_7"]), 2)

    def test_decision_rule_best_case(self):
        """C-0008: D2+D3+D4 fixes r, q and tau below 50 percent at every R, nuisance parameters known."""
        for R in M.R_VALUES:
            r = pick(self.best, R, "D2+D3+D4")
            for k in ("rel_se_r", "rel_se_q", "rel_se_tau"):
                self.assertLess(float(r[k]), 0.5, (R, k))
        delta = M.math.log(1.1 / 0.9)
        for R in (0.9, 1.1):
            self.assertLess(2 * float(pick(self.best, R, "D2+D3+D4")["se_log_R"]), delta)

    def test_without_stock_r_and_q_do_not_separate(self):
        """C-0010, the part of prediction 3 that held: D2+D3 leaves r and q apart unidentified."""
        for R in M.R_VALUES:
            r = pick(self.best, R, "D2+D3")
            self.assertEqual(r["rel_se_r"], "")
            self.assertNotEqual(r["se_log_R"], "")

    def test_stock_separates_r_and_q(self):
        """C-0010, the part of prediction 3 that failed: with the stock D1, r and q separate without D4."""
        for R in M.R_VALUES:
            r = pick(self.best, R, "D1+D2+D3")
            self.assertNotEqual(r["rel_se_r"], "")
            self.assertNotEqual(r["rel_se_q"], "")

    def test_closure_is_needed_near_threshold(self):
        """C-0009: with supply and influx unknown, log R near 1 is not pinned without closure and stock."""
        delta = M.math.log(1.1 / 0.9)
        for R in (0.9, 1.1):
            self.assertGreater(2 * float(pick(self.free, R, "D2+D3+D4")["free_JI_se_log_R"]), delta)
            self.assertLess(2 * float(pick(self.free, R, "all five")["free_JI_se_log_R"]), delta)

    def test_pool_parameters_stay_confounded(self):
        """With all five designs the unidentifiable part lies in the pool parameters J, u, tauP only."""
        for R in M.R_VALUES:
            row = pick(self.free, R, "all five")
            self.assertGreaterEqual(int(row["null_dimension"]), 1)
            names = [item.split()[0] for item in row["null_loadings"].split(", ")]
            self.assertTrue(set(names) <= {"J", "u", "tauP"}, names)

    def test_without_stock_the_unidentifiable_part_includes_r_and_q(self):
        for R in M.R_VALUES:
            names = [item.split()[0] for item in pick(self.free, R, "D2+D3")["null_loadings"].split(", ")]
            self.assertIn("r", names)
            self.assertIn("q", names)

    def test_no_influx_no_self_production_gives_stock_equal_flux_times_lifetime(self):
        """Without beta and influx, the heritable stock at long times is the inflow times the lifetime."""
        p = dict(M.TRUE, r=0.0, I=0.0)
        s = M.integrate([0.0, 0.0, 0.0], p, 200.0, 1.0, 0.0)
        pool = p["J"] / (1 / p["tauP"] + p["u"])
        self.assertAlmostEqual(s[0], pool, places=6)
        self.assertAlmostEqual(s[1], p["u"] * pool * p["tau"], places=4)


if __name__ == "__main__":
    unittest.main()
