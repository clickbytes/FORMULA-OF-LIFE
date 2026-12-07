"""Q-0020: does the compositional-fidelity law of C-0014 and C-0015 account for the share of
synthetic cells that keep a complete genome (S-0008)?

Run after the result was known, not as a prediction. The law: a daughter keeps every one of k
essential kinds with probability q = (1 - 2^-m)^k when m copies of each are split at random and
each copy goes to either daughter with probability 1/2 (C-0014). Over g generations the share
keeping all k is q^g, if replication restores m before each split.

Inputs, all from the text of S-0008 and not from its figures:
  k  = 7            the seven plasmids of the 90 kbp genome, every one needed
  C  = 10 nM        "DNA templates (typically 10nM each)" in the generation-0 cells (methods 11)
  V  = 1.77 fL      the volume Table S8 assumes per liposome, for 1.5 um liposomes
  g  = 5            generations, each a 12-hour incubation then division by extrusion
  observed = 0.30   "30% of all analyzed cells contained the complete genome - all seven plasmids"
Also computed at 3 nM, the one plasmid concentration the results section states (the alpha-HL
plasmid), and at the volume of a 2 um sphere, the pore the cells were extruded through.

    python analysis/q0020/dilution.py
"""
import math

NA = 6.02214076e23
K = 7
G = 5
OBSERVED = 0.30


def copies(conc_nM, volume_fL):
    """Copies of one plasmid per compartment."""
    return conc_nM * 1e-9 * volume_fL * 1e-15 * NA


def sphere_fL(diameter_um):
    r = diameter_um / 2 * 1e-6                      # metres
    return 4 / 3 * math.pi * r ** 3 * 1e18          # m^3 -> fL


def share(m, k=K, g=G):
    """Share of compartments holding all k kinds after g splits, independent copies."""
    if m <= 0:
        return 0.0
    q = (1 - 2.0 ** -m) ** k
    return q ** g, q


def main():
    cases = [
        ("10 nM, Table S8 volume (1.5 um)", 10.0, 1.77),
        ("3 nM, Table S8 volume (1.5 um)", 3.0, 1.77),
        ("10 nM, a 2 um sphere", 10.0, sphere_fL(2.0)),
        ("3 nM, a 2 um sphere", 3.0, sphere_fL(2.0)),
    ]
    print("k = %d essential kinds, g = %d generations, observed share with all k = %.2f\n" % (K, G, OBSERVED))
    print("%-34s %8s %8s %10s %10s" % ("case", "V (fL)", "copies", "q/gen", "after g"))
    for name, c, v in cases:
        m = copies(c, v)
        after, q = share(m)
        print("%-34s %8.2f %8.1f %10.4f %10.4f" % (name, v, m, q, after))

    m = copies(10.0, 1.77)
    after, _ = share(m)
    print("\nAt the stated 10 nM and the volume its own table assumes, the law gives %.3f and the"
          "\npaper reports %.2f: it overpredicts retention by %.0f times in the share lost"
          "\n(%.1f per cent lost predicted, %.0f per cent observed)."
          % (after, OBSERVED, (1 - OBSERVED) / (1 - after), 100 * (1 - after), 100 * (1 - OBSERVED)))

    # what copy number would reproduce the observation, if the law held
    lo, hi = 0.5, 40.0
    for _ in range(200):
        mid = (lo + hi) / 2
        if share(mid)[0] < OBSERVED:
            lo = mid
        else:
            hi = mid
    print("\nInverted: the observation would need m = %.1f copies of each plasmid, against the"
          "\n%.1f that 10 nM in 1.77 fL gives." % ((lo + hi) / 2, copies(10.0, 1.77)))


if __name__ == "__main__":
    main()
