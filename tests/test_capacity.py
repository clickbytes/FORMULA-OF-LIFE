"""A capacity that grows (I-0014, Q-0021): the factor is exactly 1 by default, and 1 + (f - 1) smooth(t; 2 tau, 14 tau) otherwise."""
import json
import pathlib
import shutil
import subprocess
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
NODE = shutil.which("node")

SCRIPT = r"""
const M = require(process.argv[1]);
const F = JSON.parse(require("fs").readFileSync(0, "utf8"));
const base = M.defaults(F), tau = base.tau, out = {};
const at = (f, x) => M.capacityFactor(Object.assign({}, base, f == null ? {} : { Kgrow: f }), x * tau);
out.default = [0, 2, 8, 14, 30].map((x) => at(null, x));
out.one = [0, 2, 8, 14, 30].map((x) => at(1, x));
out.four = [0, 1.9, 2, 8, 14, 30].map((x) => at(4, x));
// the chain with Kgrow = 1 is the chain with no Kgrow, to the last bit
const p = Object.assign({}, base, { scenario: "drying", mig: 0.01, I: 0.02 });
const a = M.sparkSiteChain(p, 0.2, 0.25), b = M.sparkSiteChain(Object.assign({}, p, { Kgrow: 1 }), 0.2, 0.25);
out.same = Object.is(a.kept[a.n], b.kept[b.n]);
// growth raises the share kept, since a larger capacity only ever lets more units fit
const c = M.sparkSiteChain(Object.assign({}, p, { Kgrow: 4 }), 0.2, 0.25);
out.grown_ge = c.kept[c.n] >= a.kept[a.n];
console.log(JSON.stringify(out));
"""


@unittest.skipUnless(NODE, "node is not installed")
class CapacityGrowth(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        text = (ROOT / "maquette" / "data.js").read_text(encoding="utf-8")
        done = subprocess.run([NODE, "-e", SCRIPT, str(ROOT / "maquette" / "spark-model.js")], input=text[text.index("{"):text.rindex("}") + 1],
                              capture_output=True, text=True, encoding="utf-8", check=True)
        cls.r = json.loads(done.stdout)

    def test_the_default_factor_is_exactly_one(self):
        self.assertEqual(self.r["default"], [1, 1, 1, 1, 1])
        self.assertEqual(self.r["one"], [1, 1, 1, 1, 1])

    def test_the_factor_rises_from_one_at_two_lifetimes_to_f_at_fourteen(self):
        z, before, start, mid, end, late = self.r["four"]
        self.assertEqual((z, before, start), (1, 1, 1))
        self.assertGreater(mid, 1)
        self.assertLess(mid, 4)
        self.assertAlmostEqual(end, 4, places=12)
        self.assertAlmostEqual(late, 4, places=12)

    def test_the_chain_with_growth_one_is_the_chain_without_it_to_the_last_bit(self):
        self.assertTrue(self.r["same"])

    def test_growth_never_lowers_the_share_kept(self):
        self.assertTrue(self.r["grown_ge"])


if __name__ == "__main__":
    unittest.main()
