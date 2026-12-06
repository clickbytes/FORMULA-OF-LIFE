"""The first CUDA run of simulations/fitcore (on the author's RTX 3070 Ti, 2026-12-07) against the CPU run with the
same window, seeds and replicate count (analysis/q0006/window_120.json)."""
import json
import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent


class CudaMatchesCpu(unittest.TestCase):
    def test_same_results_to_six_significant_digits(self):
        cpu = json.loads((ROOT / "analysis" / "q0006" / "window_120.json").read_text(encoding="utf-8"))
        gpu = json.loads((ROOT / "simulations" / "fitcore" / "tests" / "cuda_120.json").read_text(encoding="utf-8"))
        self.assertEqual(gpu["backend"], "cuda")
        for key in ("reps", "fit_sat", "t_win", "seed0"):
            self.assertEqual(cpu[key], gpu[key], key)
        for a, b in zip(cpu["conditions"], gpu["conditions"]):
            self.assertEqual((a["R"], a["designs"]), (b["R"], b["designs"]))
            self.assertEqual(a["correct_side"], b["correct_side"])
            for k in ("median_R_hat", "p16", "p84", "rel_spread_r"):
                self.assertAlmostEqual(a[k] / b[k], 1.0, places=5, msg=k)


if __name__ == "__main__":
    unittest.main()
