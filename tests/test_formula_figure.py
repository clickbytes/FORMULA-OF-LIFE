"""docs/figures/formula.svg is what docs/figures/make_formula_figure.py draws.

Nothing pinned this figure to its generator: tests/test_figures.py covers four other figures and tests/test_charts.py
covers the six charts, and analysis/README.md had no row for it. The SVG matplotlib writes is not byte-stable between
versions, because its glyph paths change, so the bytes are not compared. Its text is: matplotlib records every string it
draws as an XML comment, and those do not depend on the version. So the generator is run on a copy in a temporary
directory (it writes beside itself, and must not touch the tracked file), and the comments of the result must equal the
comments of the committed figure, in order.
"""
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
FIG = ROOT / "docs" / "figures"
COMMENT = re.compile(r"<!--\s*(.*?)\s*-->", re.S)


def texts(svg):
    # the first comment lines of an SVG are boilerplate (<?xml ...?>, the creator), which this skips by pattern
    return [c for c in COMMENT.findall(svg) if not c.startswith(("Created with", "Generator"))]


class FormulaFigure(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        try:
            import matplotlib  # noqa: F401
        except ImportError:
            raise unittest.SkipTest("matplotlib is not installed")
        cls.tmp = tempfile.mkdtemp(prefix="formula-figure-")
        cls.addClassCleanup(shutil.rmtree, cls.tmp, ignore_errors=True)
        shutil.copy(FIG / "make_formula_figure.py", cls.tmp)
        subprocess.run([sys.executable, "-I", str(pathlib.Path(cls.tmp) / "make_formula_figure.py")],
                       check=True, capture_output=True)
        cls.fresh = (pathlib.Path(cls.tmp) / "formula.svg").read_text(encoding="utf-8")
        cls.saved = (FIG / "formula.svg").read_text(encoding="utf-8")

    def test_the_text_of_the_committed_figure_is_what_the_generator_draws(self):
        self.assertEqual(texts(self.saved), texts(self.fresh),
                         "regenerate: python docs/figures/make_formula_figure.py")

    def test_it_draws_the_four_parts_and_the_scope_of_the_origin_term(self):
        t = " ".join(texts(self.saved))
        for part in ("The balance", "The threshold", "The origin term", "Fidelity by copies"):
            self.assertIn(part, t)
        self.assertIn("first-order production, independent sites (D-0012, D-0013)", t)


if __name__ == "__main__":
    unittest.main()
