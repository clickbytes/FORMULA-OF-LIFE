"""Q-0020 (analysis/q0020): the law of C-0014 against the cell of S-0008, and the feeding model. Computed after the result."""
import importlib.util
import pathlib
import unittest

D = pathlib.Path(__file__).resolve().parent.parent / "analysis" / "q0020"


def load(name):
    spec = importlib.util.spec_from_file_location(name, D / (name + ".py"))
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


dilution, feeding = load("dilution"), load("feeding")


class Dilution(unittest.TestCase):
    def test_ten_nanomolar_in_the_volume_of_table_s8_is_ten_point_seven_copies(self):
        self.assertAlmostEqual(dilution.copies(10.0, 1.77), 10.66, delta=0.02)

    def test_the_law_predicts_97_9_percent_of_cells_keep_all_seven_against_the_30_reported(self):
        after, q = dilution.share(dilution.copies(10.0, 1.77))
        self.assertAlmostEqual(after, 0.9786, places=3)
        self.assertGreater(after, 3 * dilution.OBSERVED)

    def test_the_observation_would_need_4_9_copies_not_10_7(self):
        lo, hi = 0.5, 40.0
        for _ in range(200):
            mid = (lo + hi) / 2
            lo, hi = (mid, hi) if dilution.share(mid)[0] < dilution.OBSERVED else (lo, mid)
        self.assertAlmostEqual((lo + hi) / 2, 4.9, delta=0.05)

    def test_three_nanomolar_in_the_same_volume_is_about_three_copies(self):
        self.assertAlmostEqual(dilution.copies(3.0, 1.77), 3.2, delta=0.05)


class Feeding(unittest.TestCase):
    def test_replication_that_keeps_up_with_a_three_way_split_holds_the_copy_number(self):
        _, trail = feeding.retention(3.0, 3)
        for m in trail:
            self.assertAlmostEqual(m, feeding.M0, places=9)

    def test_the_observation_pins_the_ratio_of_replication_to_split_below_unity_at_small_splits(self):
        for n, ratio in ((2, 0.75), (3, 0.90), (4, 1.05), (5, 1.29)):
            self.assertAlmostEqual(feeding.solve_f(n) / n, ratio, delta=0.01, msg=n)
            self.assertAlmostEqual(feeding.retention(feeding.solve_f(n), n)[0], feeding.OBSERVED, places=4)

    def test_replication_that_only_doubles_loses_nearly_everything_at_a_three_way_split(self):
        self.assertLess(feeding.retention(2.0, 3)[0], 0.001)
        self.assertGreater(feeding.retention(3.0, 3)[0] / feeding.retention(2.0, 3)[0], 1000)


if __name__ == "__main__":
    unittest.main()
