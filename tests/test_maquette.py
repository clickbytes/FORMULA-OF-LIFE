"""The maquette reads every number from maquette/data.js, which must be what analysis/maquette_data.py produces."""
import pathlib
import subprocess
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "maquette" / "data.js"


class Maquette(unittest.TestCase):
    def test_data_is_what_the_script_produces(self):
        saved = DATA.read_text(encoding="utf-8")
        subprocess.run([sys.executable, "-I", str(ROOT / "analysis" / "maquette_data.py")], check=True, capture_output=True)
        self.assertEqual(saved, DATA.read_text(encoding="utf-8"), "run python analysis/maquette_data.py and commit maquette/data.js")

    def test_scene_loads_data_before_its_script(self):
        html = (ROOT / "maquette" / "scene.html").read_text(encoding="utf-8")
        self.assertLess(html.index('src="data.js"'), html.index('src="scene.js"'))

    def test_scene_defaults_come_from_data(self):
        data = DATA.read_text(encoding="utf-8")
        self.assertIn('"k_true": 40.0', data)
        js = (ROOT / "maquette" / "scene.js").read_text(encoding="utf-8")
        self.assertIn("F.model.k_true", js)
        self.assertIn("T0.tau", js)

    def test_page_loads_data_before_app(self):
        html = (ROOT / "maquette" / "index.html").read_text(encoding="utf-8")
        self.assertLess(html.index('src="data.js"'), html.index('src="app.js"'))


if __name__ == "__main__":
    unittest.main()
