"""I-0004: is copy number the counterpart of fidelity for compositional inheritance?

A compartment holds copies of k essential kinds. Before division each kind is made up to m copies (exact)
or drawn as Poisson with mean m (noisy). At division every copy goes to either daughter with probability
1/2; a daughter is viable if it holds at least one copy of every kind. q is the share of viable daughters;
R = 2q for a lineage in which each viable compartment divides into two.

    python analysis/q0005/compartments.py        writes analysis/q0005/results.json (seed 4000)
"""
import json
import math
import pathlib
import random

KS = (1, 2, 5, 10, 20, 50, 100)
MS = tuple(range(1, 13))
N_DIV = 200_000
SEED = 4000
OUT = pathlib.Path(__file__).resolve().parent / "results.json"


def poisson(rng, mean):
    l, k, p = math.exp(-mean), 0, 1.0
    while True:
        p *= rng.random()
        if p <= l:
            return k
        k += 1


def p_daughter_gets_one(copies):
    """Probability that a given daughter gets at least one of `copies` independent copies split at 1/2."""
    return 1.0 - 0.5 ** copies if copies > 0 else 0.0


def simulate(k, m, noisy, rng, n):
    """Share of viable daughters over n divisions. Per kind, the daughter's count is Binomial(copies, 1/2);
    it is non-zero with probability 1 - 2^-copies, drawn as one Bernoulli per kind."""
    viable = 0
    for _ in range(n):
        ok = True
        for _kind in range(k):
            c = poisson(rng, m) if noisy else m
            if rng.random() >= p_daughter_gets_one(c):
                ok = False
                break
        viable += ok
    return viable / n


def threshold(qs):
    for m, q in zip(MS, qs):
        if q > 0.5:
            return m
    return None


def main():
    rng = random.Random(SEED)
    out = {"seed": SEED, "n_div": N_DIV, "rows": []}
    for k in KS:
        exact, noisy, closed = [], [], []
        for m in MS:
            closed.append((1 - 2.0 ** -m) ** k)
            exact.append(simulate(k, m, False, rng, N_DIV))
            noisy.append(simulate(k, m, True, rng, N_DIV))
        se_1000 = max(math.sqrt(q * (1 - q) / 1000) for q in exact)
        row = {"k": k, "closed": closed, "exact": exact, "noisy": noisy,
               "max_abs_dev_exact": max(abs(a - b) for a, b in zip(exact, closed)),
               "m_star_closed": threshold(closed), "m_star_exact": threshold(exact), "m_star_noisy": threshold(noisy),
               "max_se_at_1000_divisions": se_1000}
        out["rows"].append(row)
        print("k=%3d  m* closed %s exact %s noisy %s  max|exact-closed| %.4f  max SE(1000) %.3f" % (
            k, row["m_star_closed"], row["m_star_exact"], row["m_star_noisy"], row["max_abs_dev_exact"], se_1000), flush=True)
    OUT.write_text(json.dumps(out, indent=1, sort_keys=True), encoding="utf-8")


if __name__ == "__main__":
    main()
