"""The committed inputs under data/ are the ones their checksums say (tools/datasums.py)."""
import os
import pathlib
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
import datasums  # noqa: E402


class Inputs(unittest.TestCase):
    def test_every_committed_input_matches_its_recorded_checksum(self):
        self.assertEqual(datasums.problems(), [], "if deliberate: python tools/datasums.py --write")

    def test_no_input_is_missing_from_the_manifest(self):
        self.assertEqual(sorted(datasums.files()), sorted(datasums.recorded()))

    def test_the_checksum_quoted_in_the_analysis_guide_for_fr2_is_the_recorded_one(self):
        guide = (ROOT / "analysis" / "README.md").read_text(encoding="utf-8")
        sha = datasums.recorded()["fr2/fr2.csv"]
        self.assertIn(sha[:8], guide)

    def test_a_changed_byte_is_noticed_and_line_endings_are_not(self):
        with tempfile.TemporaryDirectory() as d:
            a, b, c = (os.path.join(d, n) for n in "abc")
            open(a, "wb").write(b"x,y\n1,2\n")
            open(b, "wb").write(b"x,y\r\n1,2\r\n")     # same content, Windows line endings
            open(c, "wb").write(b"x,y\n1,3\n")         # one byte different
            self.assertEqual(datasums.digest(a), datasums.digest(b))
            self.assertNotEqual(datasums.digest(a), datasums.digest(c))


if __name__ == "__main__":
    unittest.main()
