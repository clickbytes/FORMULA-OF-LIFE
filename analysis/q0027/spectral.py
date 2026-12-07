"""The threshold for a replicator that makes a different kind than itself, as C-0027 defines it.

C-0027: with several kinds of unit the threshold R = 1 is the spectral radius of the next-generation
matrix K, where K[i][j] is the number of new units of kind i made by one unit of kind j over its
lifetime. C-0028 records R for the QT45 polymerase ribozyme as r q tau for the (+) strand step, and
notes in its own *Alternative explanation* that the two strand steps were run as separate reactions
and that "the (-) step alone gives about 6 x 10^-5".

A strand-copying replicator is a two-kind system that makes only the other kind:

    K = [[0, b],
         [a, 0]]          spectral radius sqrt(a b), the geometric mean of the two steps

So the figure C-0028 quotes is one entry of that matrix, not the threshold C-0027 defines. This
prints both, and the general case, so the size of the difference is on the record.

    python analysis/q0027/spectral.py
"""
import math

PLUS = 1.8e-4      # C-0028: R = r q tau for the (+) strand made by QT45
MINUS = 6.0e-5     # C-0028, Alternative explanation: the (-) step alone


def two_kind(a, b):
    """Spectral radius of [[0, b], [a, 0]]."""
    return math.sqrt(a * b)


def cycle(entries):
    """A closed cycle of n kinds, each making only the next: the geometric mean of the entries."""
    prod = 1.0
    for e in entries:
        prod *= e
    return prod ** (1.0 / len(entries))


def main():
    rho = two_kind(PLUS, MINUS)
    print("QT45, read as the two-kind system it is:")
    print("  (+) step, the figure C-0028 quotes   R = %.3g   (log10 %.3f)" % (PLUS, math.log10(PLUS)))
    print("  (-) step, from the same claim         R = %.3g   (log10 %.3f)" % (MINUS, math.log10(MINUS)))
    print("  spectral radius, the threshold        R = %.3g   (log10 %.3f)" % (rho, math.log10(rho)))
    print("\nThe quoted figure is %.2f times the threshold, which is %.3f in log10: the single step"
          "\noverstates how close the system is to one." % (PLUS / rho, math.log10(PLUS) - math.log10(rho)))

    print("\nWhy the geometric mean, and not the product or the better step: a cycle is held back by"
          "\nits weakest link, and the mean of the logs is what the radius takes. Worked cases:")
    print("  %-26s %10s %10s %10s" % ("entries", "product", "best step", "radius"))
    for e in ([2.0, 0.8], [1.0, 1.0], [10.0, 0.01], [2.0, 2.0, 2.0, 0.1]):
        print("  %-26s %10.4g %10.4g %10.4g"
              % (", ".join("%g" % x for x in e), math.prod(e), max(e), cycle(e)))
    print("\nThe third row is the warning: a product of 0.1 and a best step of 10 both say 'above"
          "\none', and the threshold is 0.32. The fourth is C-0027's own example, 0.95.")

    print("\nA kind that is never made at all puts a zero in the matrix, and then the radius is zero,"
          "\nnot merely below one: the system cannot persist on any timescale, and the number of"
          "\ngenerations it survives is set by dilution of that kind alone, about log2 of its copies.")
    for n in (32, 100, 320, 1000, 3200):
        print("  %5d copies of the kind that is never made -> about %4.1f generations" % (n, math.log2(n)))


if __name__ == "__main__":
    main()
