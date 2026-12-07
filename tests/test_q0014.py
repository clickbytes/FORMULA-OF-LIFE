"""The test of the saturated spark function, I-0011 (analysis/q0014), as saved. Regenerate with
`node analysis/q0014/sat_test.js run`; the prediction's numbers are analysis/q0014/theory.json (`... theory`)."""
import json
import pathlib
import unittest

Q = pathlib.Path(__file__).resolve().parent.parent / "analysis" / "q0014"


def load(name):
    d = json.loads((Q / name).read_text(encoding="utf-8"))
    assert d["seeds"] == 200 and d["seed0"] == 9200 and d["capacities"] == [20, 40, 80] and d["mig"] == 0 and d["I"] == 0
    return d["results"]


class Prediction(unittest.TestCase):
    def setUp(self):
        self.res, self.theory = load("results.json"), load("theory.json")

    def test_the_run_used_the_predictions_fixed_before_it(self):
        for K, v in self.theory.items():
            for s, r in v.items():
                self.assertEqual(self.res[K][s]["predicted_keep"], r["predicted_keep"], (K, s))
                self.assertEqual(self.res[K][s]["predicted_median_founding"], r["predicted_median_founding"], (K, s))

    def test_1_holds_the_site_chain_gives_the_share_within_two_points(self):
        for K, v in self.res.items():
            for s, r in v.items():
                self.assertLess(abs(r["observed_keep"] - r["predicted_keep"]), 0.02, (K, s))

    def test_2_holds_every_bin_within_five_points(self):
        for K, v in self.res.items():
            for s, r in v.items():
                for b in r["bins"]:
                    if b["sites"] >= 200:
                        self.assertLess(abs(b["observed"] - b["predicted"]), 0.05, (K, s, b["from"]))

    def test_3_fails_lasting_lineages_were_founded_later_than_the_lineage_form_says(self):
        late = [r["observed_median_founding"] - r["predicted_median_founding"] for v in self.res.values() for r in v.values()]
        self.assertTrue(all(x > 0 for x in late))
        self.assertGreater(sum(x > 5 for x in late), 10)


if __name__ == "__main__":
    unittest.main()
