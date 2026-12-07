"""The reference values that pin sparkcore's chain to the JavaScript one are the JavaScript model's current output.

simulations/sparkcore/tests/test_model.cpp compares the C++ site chain with simulations/sparkcore/tests/reference_chain.inc.
That comparison is only as good as the file, so this regenerates it from maquette/spark-model.js and requires it to be
identical. If the JavaScript chain changes, this fails until the file is regenerated and the C++ test passes again.
"""
import pathlib
import shutil
import subprocess
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
SC = ROOT / "simulations" / "sparkcore" / "tests"
NODE = shutil.which("node")


@unittest.skipUnless(NODE, "node is not installed")
class Reference(unittest.TestCase):
    def test_the_saved_reference_is_what_the_javascript_chain_gives(self):
        done = subprocess.run([NODE, str(SC / "make_reference.js")], capture_output=True, text=True, encoding="utf-8", check=True)
        self.assertEqual(done.stdout.strip(), (SC / "reference_chain.inc").read_text(encoding="utf-8").strip(),
                         "regenerate: node simulations/sparkcore/tests/make_reference.js > simulations/sparkcore/tests/reference_chain.inc")

    def test_it_covers_the_javascript_default_for_exchange(self):
        text = (SC / "reference_chain.inc").read_text(encoding="utf-8")
        self.assertIn(", 0.01, ", text)       # mig = 0.01, the default of maquette/spark-model.js


if __name__ == "__main__":
    unittest.main()
