"""fitcore on CPU threads reproduces the second I-0002 run within sampling error.

analysis/README.md says so for `fitcore --reps 100 --sat 1`, and until this test existed nothing read
simulations/fitcore/tests/cpu_sat_100.json: it was a committed output with no reader. The Python study's
printed summary, analysis/q0002/results_sat_log.txt, is the other side (the file with the full results was lost).

Both are 100 replicates, so a share near 0.7 has a standard error of about 0.046 in each and about 0.065 in
their difference. The tolerances are twice that for the share and a tenth of unity for the median.
"""
import json
import math
import pathlib
import re
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
CPU = ROOT / "simulations" / "fitcore" / "tests" / "cpu_sat_100.json"
LOG = ROOT / "analysis" / "q0002" / "results_sat_log.txt"


def python_side():
    out = {}
    for line in LOG.read_text(encoding="utf-8").splitlines():
        m = re.match(r"R=([\d.]+) (all five|D2\+D3\+D4)\s+median R_hat ([\d.]+)\s+correct side ([\d.]+)", line)
        if m:
            out[(float(m[1]), m[2])] = (float(m[3]), float(m[4]))
    return out


class CpuAgreesWithThePythonStudy(unittest.TestCase):
    def setUp(self):
        self.cpu = json.loads(CPU.read_text(encoding="utf-8"))
        self.py = python_side()

    def test_the_run_is_the_one_the_guide_describes(self):
        self.assertEqual(self.cpu["reps"], 100)
        self.assertEqual(self.cpu["fit_sat"], 1)
        self.assertEqual(len(self.cpu["conditions"]), 4)
        self.assertEqual(len(self.py), 4)

    def test_every_condition_agrees_within_sampling_error(self):
        n = self.cpu["reps"]
        for c in self.cpu["conditions"]:
            key = (c["R"], c["designs"])
            median_py, share_py = self.py[key]
            se = math.sqrt(2 * 0.7 * 0.3 / n)          # of a difference of two shares near 0.7
            self.assertLess(abs(c["correct_side"] - share_py), 2 * se, "share %s" % (key,))
            self.assertLess(abs(c["median_R_hat"] - median_py), 0.1, "median %s" % (key,))


if __name__ == "__main__":
    unittest.main()
