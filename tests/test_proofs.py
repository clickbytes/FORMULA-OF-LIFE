"""The arithmetic behind the written proofs of proofs/: exact where it can be, and never by simulation.

proofs/C-0014.md: the share of daughters holding every one of k kinds is (1 - 2^-m)^k.
proofs/C-0027.md: the spectral radius of a cycle of kinds is the geometric mean of its entries.
"""
import itertools
import math
import unittest
from fractions import Fraction


def q(m, k):
    return (1 - Fraction(1, 2 ** m)) ** k


class C0014(unittest.TestCase):
    def test_the_factorisation_by_exhaustive_enumeration(self):
        # k kinds of m copies each: every copy goes to daughter 0 or 1, 2^(k m) outcomes, all equally likely
        for k, m in [(1, 1), (1, 3), (2, 2), (2, 3), (3, 2), (3, 3), (4, 2)]:
            good = 0
            for outcome in itertools.product((0, 1), repeat=k * m):
                kinds = [outcome[i * m:(i + 1) * m] for i in range(k)]
                good += all(0 in copies for copies in kinds)         # daughter 0 holds a copy of every kind
            self.assertEqual(Fraction(good, 2 ** (k * m)), q(m, k), (k, m))

    def test_the_smallest_copy_number_with_q_above_a_half_is_what_c0015_lists(self):
        listed = {1: 2, 2: 2, 5: 3, 10: 4, 20: 5, 50: 7, 100: 8}
        for k, want in listed.items():
            m = next(m for m in range(1, 64) if q(m, k) > Fraction(1, 2))
            self.assertEqual(m, want, k)
            self.assertLessEqual(q(want - 1, k), Fraction(1, 2), k)     # and nothing smaller does

    def test_the_closed_form_bound_on_m(self):
        for k in (1, 2, 5, 10, 20, 50, 100):
            bound = -math.log2(1 - 2 ** (-1 / k))
            m = next(m for m in range(1, 64) if q(m, k) > Fraction(1, 2))
            self.assertGreater(m, bound)
            self.assertLessEqual(m - 1, bound + 1e-12)                  # m is the smallest integer above the bound


def matmul(a, b):
    n = len(a)
    return [[sum(a[i][t] * b[t][j] for t in range(n)) for j in range(n)] for i in range(n)]


def cycle(entries):
    """K[i+1][i] = entries[i], indices mod n, every other entry zero."""
    n = len(entries)
    return [[entries[j] if i == (j + 1) % n else Fraction(0) for j in range(n)] for i in range(n)]


def radius(K, steps=4000):
    """Spectral radius by power iteration on K + I, which is primitive even where K is periodic; then minus 1."""
    n = len(K)
    A = [[float(K[i][j]) + (1.0 if i == j else 0.0) for j in range(n)] for i in range(n)]
    v = [1.0] * n
    lam = 1.0
    for _ in range(steps):
        w = [sum(A[i][j] * v[j] for j in range(n)) for i in range(n)]
        lam = max(w)
        v = [x / lam for x in w]
    return lam - 1.0


class C0027(unittest.TestCase):
    def test_k_to_the_n_is_the_product_times_the_identity(self):
        for entries in ([Fraction(2), Fraction(4, 5)], [Fraction(2)] * 3 + [Fraction(1, 10)],
                        [Fraction(3), Fraction(1, 2), Fraction(5, 7)], [Fraction(1, 3)] * 5, [Fraction(7, 2)] * 6):
            n = len(entries)
            K = [[Fraction(x) for x in row] for row in cycle(entries)]
            P = K
            for _ in range(n - 1):
                P = matmul(P, K)
            prod = math.prod(entries)
            self.assertEqual(P, [[prod if i == j else Fraction(0) for j in range(n)] for i in range(n)], entries)

    def test_the_radius_is_the_geometric_mean(self):
        for entries in ([2.0, 0.8], [2.0, 2.0, 2.0, 0.1], [10.0, 0.01], [1.0, 1.0], [3.0, 0.5, 5 / 7]):
            K = cycle([Fraction(x).limit_denominator(10 ** 6) for x in entries])
            self.assertAlmostEqual(radius(K), math.prod(entries) ** (1 / len(entries)), places=6, msg=entries)

    def test_the_two_worked_examples(self):
        self.assertAlmostEqual(math.sqrt(2.0 * 0.8), 1.2649110640673518, places=12)
        self.assertGreater(math.sqrt(2.0 * 0.8), 1)                      # above one, with a zero diagonal
        self.assertAlmostEqual((2 * 2 * 2 * 0.1) ** 0.25, 0.9457416090031758, places=12)
        self.assertLess((2 * 2 * 2 * 0.1) ** 0.25, 1)                    # below one with three entries above one

    def test_neither_the_product_nor_the_best_step_is_the_threshold(self):
        entries = [10.0, 0.01]
        self.assertAlmostEqual(math.prod(entries), 0.1)
        self.assertEqual(max(entries), 10.0)
        self.assertAlmostEqual(math.prod(entries) ** 0.5, 0.31622776601683794, places=12)
        self.assertNotAlmostEqual(math.prod(entries), math.prod(entries) ** 0.5, places=3)

    def test_the_figures_of_the_script_that_prints_them(self):
        # analysis/q0027/spectral.py prints the radius of QT45 as a two-kind system
        plus, minus = 1.8e-4, 6e-5
        rho = math.sqrt(plus * minus)
        self.assertAlmostEqual(rho, 1.0392304845413265e-4, places=18)
        self.assertAlmostEqual(plus / rho, 1.7320508075688772, places=12)        # the quoted figure is sqrt(3) times it


if __name__ == "__main__":
    unittest.main()
