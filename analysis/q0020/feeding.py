"""Q-0020, second pass: does feeding explain the loss that independent splitting does not?

`dilution.py` showed the law of C-0014 overpredicts retention badly (0.979 against the 0.30 that
S-0008 reports). This separates one of the three readings it named: that **feeding dilutes the
genome**, because the feeder vesicles carry the whole expression system and no DNA.

The cycle of S-0008, in the numbers its methods give:
  - a cell population of 30 uL at 1 mM total lipid;
  - each generation adds 30 uL of 2 mM feeder lipid, which fuses with the cells;
  - after 12 hours the sample is extruded through a 2 um membrane, which resets the size.

If all the feeder lipid fuses, membrane area triples, and extrusion back to the starting size
leaves about three vesicles where there was one. So a plasmid's copies are split not two ways but
`n` ways, while the Phi29 polymerase multiplies them by `f`:

    m(g+1) = f * m(g) / n

and a given daughter holds at least one copy of a kind with probability 1 - (1 - 1/n)^m, so it
holds all k with (1 - (1 - 1/n)^m)^k. Retention over g generations is the product over the
generations, because m changes as it goes.

Run after the result was known. It is an exploration, not a prediction: it asks which (f, n) are
consistent with the reported 0.30, so that the one measurement that would fix f -- the fold change
in new DNA per generation, which the paper measures by qPCR -- can be read next.

    python analysis/q0020/feeding.py
"""
import math

NA = 6.02214076e23
K = 7
G = 5
OBSERVED = 0.30
M0 = 10.0 * 1e-9 * 1.77e-15 * NA          # 10 nM in the 1.77 fL of Table S8


def retention(f, n, m0=M0, k=K, g=G):
    """Share of daughters holding all k kinds after g generations, and the copy number each time."""
    m, out, trail = m0, 1.0, []
    for _ in range(g):
        if m <= 0:
            return 0.0, trail
        p = 1 - (1 - 1.0 / n) ** m        # this daughter gets at least one of a given kind
        out *= p ** k
        trail.append(m)
        m = f * m / n
    return out, trail


def solve_f(n, lo=1.0, hi=12.0):
    """The replication factor that reproduces the observed share, at a given split."""
    for _ in range(200):
        mid = (lo + hi) / 2
        if retention(mid, n)[0] < OBSERVED:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def main():
    print("m at generation 0 = %.1f copies of each of k = %d plasmids; observed share = %.2f\n"
          % (M0, K, OBSERVED))

    print("Splitting %d ways (membrane triples, extrusion resets the size):" % 3)
    print("%-28s %10s   %s" % ("replication per generation", "share", "copies per generation"))
    for f in (1.0, 2.0, 3.0, 4.0, 6.0):
        s, trail = retention(f, 3)
        print("%-28s %10.4f   %s" % ("x%.0f" % f, s, " ".join("%.1f" % x for x in trail)))

    print("\nThe observation needs, at each split n, a replication factor f:")
    print("%-6s %-10s %-12s %s" % ("n", "f needed", "f/n", "reading"))
    for n in (2, 2.5, 3, 4, 5):
        f = solve_f(n)
        note = ("copies must outpace the split" if f > n else
                "copies may lag the split" if f < n else "copies exactly keep up")
        print("%-6.1f %-10.2f %-12.2f %s" % (n, f, f / n, note))

    s_keep, _ = retention(3.0, 3)
    s_double, _ = retention(2.0, 3)
    print("\nAt a three-way split the reported 0.30 lies between replication keeping up with growth"
          "\n(x3 gives %.3f) and replication merely doubling (x2 gives %.5f), a factor of %.0f apart."
          "\nSo the data pin the ratio of replication to growth tightly, and the fold change in new"
          "\nDNA per generation -- which the paper measures by qPCR -- would fix it."
          % (s_keep, s_double, s_keep / s_double))

    print("\nFor comparison, the binary split of C-0014 with no growth at all:")
    s, _ = retention(2.0, 2)
    print("  n = 2, f = 2 (copies restored before each split): %.4f" % s)


if __name__ == "__main__":
    main()
