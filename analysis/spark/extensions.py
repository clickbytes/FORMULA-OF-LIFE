"""Three open points about the threshold R = 1, each turned into a term of the formula and a number.

1. One rung or cooperation: the scalar R becomes the spectral radius of a next-generation matrix K,
   K[i][j] = new units of type i made by one unit of type j over its lifetime.
2. The unknown function R(x, E): a factorisation that is linear in logarithms, so that a measured point
   and a measured gap can be split into rate, fidelity and lifetime.
3. Distance is not chance: the chance of a spark is the share of sites above threshold times the
   probability that a lineage started there establishes itself.

    python analysis/spark/extensions.py      writes analysis/spark/results.json
Standard library only, no random numbers. Lab values are those of fate-of-carbon and recurrent-abiogenesis
as copied in data/inventories; see analysis/spark/README.md.
"""
import json
import math
import pathlib

OUT = pathlib.Path(__file__).resolve().parent / "results.json"


def rho2(a, b, c, d):
    """Spectral radius of [[a, b], [c, d]] with non-negative entries."""
    return (a + d) / 2 + math.sqrt(((a - d) / 2) ** 2 + b * c)


def phi(z):
    return 0.5 * math.erfc(-z / math.sqrt(2))


def poisson_tail(mean, n):
    """P(X >= n) for a Poisson variable."""
    term, cdf = math.exp(-mean), 0.0
    for k in range(n):
        cdf += term
        term *= mean / (k + 1)
    return max(0.0, 1 - cdf)



def _round(x, digits=10):
    """Round floats to `digits` significant digits, so that saved results do not depend on the platform's last bit."""
    if isinstance(x, float):
        return float("%.*g" % (digits, x))
    if isinstance(x, dict):
        return {k: _round(v, digits) for k, v in x.items()}
    if isinstance(x, list):
        return [_round(v, digits) for v in x]
    return x

def main():
    out = {}

    # ---- 1. cooperation --------------------------------------------------------------------------------
    out["cooperation"] = {
        "self_copiers_alone": {"K": [[0.3, 0], [0, 0.3]], "rho": rho2(0.3, 0, 0, 0.3)},
        "two_that_make_each_other": {"K": [[0, 2.0], [0.8, 0]], "rho": rho2(0, 2.0, 0.8, 0)},
        "weak_self_plus_weak_cross": {"K": [[0.5, 0.6], [0.6, 0.5]], "rho": rho2(0.5, 0.6, 0.6, 0.5)},
        "cycle_rule": "for a cycle of n types with no self-copying, rho = (k1 * k2 * ... * kn) ** (1/n)",
        "cycle_of_4_with_one_weak_link": (2.0 * 2.0 * 2.0 * 0.1) ** 0.25,
    }
    # compartment as the unit: a daughter keeps the state if it receives at least one copy of every essential type
    comp = {}
    for k in (2, 5, 10, 20):
        comp[str(k)] = {str(m): (1 - 0.5 ** m) ** k for m in (1, 2, 5, 10, 20)}
    out["compartment_fidelity_q"] = {"rows_essential_types_k_cols_copies_m": comp}
    # cooperative production (two partners needed): threshold in density, crossed by a fluctuation
    out["cooperative_nucleation"] = {
        "rule": "production a*N^2, loss N/tau: below N_c = 1/(a*tau) the stock decays, above it grows",
        "chance_pool_exceeds_Nc": {"mean %g, N_c %d" % (mu, nc): poisson_tail(mu, nc) for mu, nc in ((2, 5), (2, 10), (5, 10), (5, 20))},
    }

    # ---- 2. the function R(x, E), log-linear ----------------------------------------------------------
    L, p, yld, days = 45, 0.941, 0.002, 72          # ligase ribozyme self-copy (fate-of-carbon C-0034)
    tau_d = 18.71 / 24 / math.log(2)                # RNA half-life 18.71 h (recurrent-abiogenesis section 9)
    r = yld / days
    q = p ** L
    logR = math.log10(r * q * tau_d)
    r_cross = math.log(2) / (1 / 24)                # cross-catalytic RNA enzymes, doubling about 1 hour (C-0061)
    out["budget_self_copying_ribozyme"] = {
        "log10_R": logR,
        "gap_to_threshold_dex": -logR,
        "from_fidelity_at_most_dex": -math.log10(q),
        "left_for_rate_and_lifetime_dex": -logR + math.log10(q),
        "rate_gain_of_cross_catalytic_pair_dex": math.log10(r_cross / r),
        "environment_penalty_dex_if_rate_first_order_in_nucleotides": [3.3, 3.9],
        "sensitivities": {"d_log10R_per_nucleotide_of_length": math.log10(p),
                          "d_log10R_per_decade_of_concentration_per_reaction_order": 1.0,
                          "d_log10R_per_decade_of_lifetime": 1.0},
    }

    # ---- 3. from distance to chance -------------------------------------------------------------------
    out["share_of_sites_above_threshold"] = {
        "rule": "if log10 R varies across microsites as a normal law with mean m and spread s, the share above threshold is Phi(m/s)",
        "mean_log10_R": logR,
        "by_spread_dex": {str(s): phi(logR / s) for s in (0.5, 1, 2, 3, 4)},
    }
    out["establishment_probability"] = {
        "rule": "one founder in a linear birth-death process with R > 1 establishes with probability 1 - 1/R (recalled result)",
        "by_R": {str(R): max(0.0, 1 - 1 / R) for R in (0.9, 1.0, 1.1, 1.5, 2, 10)},
    }
    OUT.write_text(json.dumps(_round(out), indent=1, sort_keys=True), encoding="utf-8")
    c = out["cooperation"]
    print("cooperation: alone %.2f | cross only %.2f | weak self + weak cross %.2f | cycle of 4 with one weak link %.2f" % (
        c["self_copiers_alone"]["rho"], c["two_that_make_each_other"]["rho"], c["weak_self_plus_weak_cross"]["rho"], c["cycle_of_4_with_one_weak_link"]))
    print("compartment q (k types x m copies):", {k: {m: round(v, 3) for m, v in row.items()} for k, row in comp.items()})
    print("nucleation:", {k: "%.1e" % v for k, v in out["cooperative_nucleation"]["chance_pool_exceeds_Nc"].items()})
    b = out["budget_self_copying_ribozyme"]
    print("budget: gap %.1f dex = fidelity at most %.1f + rate and lifetime %.1f ; cross-catalytic rate gain %.1f dex ; per nucleotide %.3f dex" % (
        b["gap_to_threshold_dex"], b["from_fidelity_at_most_dex"], b["left_for_rate_and_lifetime_dex"], b["rate_gain_of_cross_catalytic_pair_dex"], b["sensitivities"]["d_log10R_per_nucleotide_of_length"]))
    print("share of sites above threshold by spread:", {k: "%.1e" % v for k, v in out["share_of_sites_above_threshold"]["by_spread_dex"].items()})
    print("establishment:", out["establishment_probability"]["by_R"])


if __name__ == "__main__":
    main()
