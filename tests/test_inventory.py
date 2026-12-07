"""The parameter inventory and the parameter counts quoted by C-0004, C-0005, C-0006 and C-0007."""
import json
import pathlib
import subprocess
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import restore  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
RES = ROOT / "analysis" / "results"


def run(script):
    subprocess.run([sys.executable, "-I", str(ROOT / "analysis" / script)], check=True, capture_output=True)


class Inventory(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        saved = {f: (RES / f).read_text(encoding="utf-8") for f in ("balance_params.json", "balance_model.json")}
        restore.keep(cls, *(RES / f for f in saved))
        run("balance_inventory.py")
        run("balance_model.py")
        cls.regenerated = {f: (RES / f).read_text(encoding="utf-8") for f in saved}
        cls.saved = saved
        cls.p = json.loads(cls.regenerated["balance_params.json"])
        cls.m = json.loads(cls.regenerated["balance_model.json"])

    def test_saved_files_are_what_the_scripts_produce(self):
        for f, text in self.saved.items():
            self.assertEqual(text, self.regenerated[f], f)

    def test_counts(self):
        p = self.p
        self.assertEqual(p["parameters_total"], 504)
        self.assertEqual(p["provenance_total"]["measured"], 48)
        self.assertEqual(p["provenance_total"]["assumed"], 347)
        self.assertEqual(p["provenance_total"]["literature"], 52)
        self.assertEqual(p["provenance_total"]["fitted"], 11)
        self.assertEqual(p["by_term"]["beta"], 46)
        self.assertEqual(p["by_term_provenance"]["beta"]["measured"], 6)
        self.assertEqual(p["by_repo_term"]["reasoning-trail"]["beta"], 0)

    def test_no_measured_beta_of_prelife_material_in_nature(self):
        items = json.loads((ROOT / "data" / "beta_classification.json").read_text(encoding="utf-8"))["items"]
        self.assertEqual(len(items), self.p["by_term_provenance"]["beta"]["measured"])
        natural = [i for i in items if "lab" not in i["where"] and "lineage" not in i["where"]]
        self.assertEqual(natural, [])

    def test_levels(self):
        m = self.m
        self.assertEqual((m["K"], m["A"], m["M"]), (9, 6, 5))
        self.assertEqual(m["level1"]["total"], 3636)
        self.assertEqual(m["level1"]["beta"], 2916)
        self.assertEqual(m["level2"]["total"], 243)
        self.assertEqual(m["level3"]["total"], 217)
        self.assertEqual(m["level3"]["decisive"], 6)

    def test_copy_gap(self):
        g = self.m["copy_gap_orders"]
        self.assertEqual(g["nucleotides 0.48 uM"], [3.3, 3.9])
        self.assertEqual(g["ATP 138 pM"], [6.9, 7.5])


if __name__ == "__main__":
    unittest.main()
