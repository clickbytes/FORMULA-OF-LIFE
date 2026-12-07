"""The README's figures (docs/figures/*.svg) are what analysis/figures/make_figures.js draws from the model and results."""
import pathlib
import shutil
import subprocess
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
NODE = shutil.which("node")
NAMES = ["balance.svg", "origin.svg", "tested.svg", "falsifier.svg"]


class Figures(unittest.TestCase):
    def test_the_readme_template_shows_every_figure(self):
        text = (ROOT / "tools" / "readme-template.md").read_text(encoding="utf-8")
        for name in NAMES:
            self.assertIn("docs/figures/%s" % name, text)

    @unittest.skipUnless(NODE, "node is not installed")
    def test_the_figures_are_what_the_script_draws(self):
        with tempfile.TemporaryDirectory() as tmp:
            subprocess.run([NODE, str(ROOT / "analysis" / "figures" / "make_figures.js"), tmp], check=True, capture_output=True)
            for name in NAMES:
                saved = (ROOT / "docs" / "figures" / name).read_text(encoding="utf-8")
                drawn = (pathlib.Path(tmp) / name).read_text(encoding="utf-8")
                self.assertEqual(saved, drawn, "run node analysis/figures/make_figures.js and commit docs/figures/%s" % name)


if __name__ == "__main__":
    unittest.main()
