"""Checks added after the I-0005 result (not in the prediction): is the "lost" component of model M a background
level, and does it survive per-generation offsets (each generation was read on its own day)?

    python analysis/q0008/posthoc.py      writes analysis/q0008/posthoc.json
"""
import csv
import json
import math
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import fr2_mixture as F  # noqa: E402

OUT = pathlib.Path(__file__).resolve().parent / "posthoc.json"


def pairs_with_gen():
    rows = list(csv.DictReader(open(F.ROOT / "data" / "fr2" / "fr2.csv", encoding="utf-8")))
    by = {(r["arm"], int(r["generation"]), r["well"]): r for r in rows}
    out = {"D": [], "S": []}
    gen0 = {"D": [], "S": []}
    for r in rows:
        g = int(r["generation"])
        if g == 0:
            gen0[r["arm"]].append(float(r["endpoint"]))
            continue
        p = by[(r["arm"], g - 1, r["parent"])]
        out[r["arm"]].append((float(p["endpoint"]), float(r["endpoint"]), g))
    return out, gen0


def demean_by_generation(d):
    """Remove each generation's mean from y and x: offsets per generation, equivalent to generation intercepts."""
    gens = sorted({g for _, _, g in d})
    my = {g: sum(y for _, y, gg in d if gg == g) / sum(1 for *_, gg in d if gg == g) for g in gens}
    mx = {g: sum(x for x, _, gg in d if gg == g) / sum(1 for *_, gg in d if gg == g) for g in gens}
    return [(x - mx[g], y - my[g]) for x, y, g in d], len(gens)


def main():
    data, gen0 = pairs_with_gen()
    out = {}
    for arm, d in data.items():
        g0 = sorted(gen0[arm])
        yy = sorted(y for _, y, _ in d)
        dm, ng = demean_by_generation(d)
        n = len(dm)
        a0, b0, s0, _ = F.ols(dm)
        thT, llT = F.fit(F.ll_T, [[a0, b0, math.log(s0), math.log(nu)] for nu in (2, 5, 30)], dm)
        ys = sorted(y for _, y in dm)
        starts = [[a0, b0, math.log(s0), math.log(q / (1 - q)), c, math.log(s0 * f)]
                  for q in (0.95, 0.8, 0.6) for c in (ys[len(ys) // 20], 0.0, ys[-len(ys) // 20]) for f in (1.5, 3.0)]
        thM, llM = F.fit(F.ll_M, starts, dm)
        extra = 2 * (ng - 1)            # generation offsets of x and y, counted for both models
        bicT = (4 + extra) * math.log(n) - 2 * llT
        bicM = (6 + extra) * math.log(n) - 2 * llM
        q = 1 / (1 + math.exp(-thM[3]))
        out[arm] = {"gen0_median": g0[len(g0) // 2], "gen0_range": [g0[0], g0[-1]],
                    "recipient_p05": yy[len(yy) // 20], "recipient_median": yy[len(yy) // 2],
                    "demeaned": {"T_nu": math.exp(thT[3]), "M_q": q, "M_c": thM[4], "M_s_kept": math.exp(thM[2]),
                                 "M_s_lost": math.exp(thM[5]), "BIC_T_minus_M": bicT - bicM}}
        print("arm %s | gen-0 median %.3f [%.3f, %.3f] | recipients p05 %.3f median %.3f | per-generation offsets: T nu %.2f, M q %.3f c %+.3f s_kept %.3f s_lost %.3f, BIC T-M %.1f" % (
            arm, out[arm]["gen0_median"], g0[0], g0[-1], out[arm]["recipient_p05"], out[arm]["recipient_median"],
            math.exp(thT[3]), q, thM[4], math.exp(thM[2]), math.exp(thM[5]), bicT - bicM))
    OUT.write_text(json.dumps(out, indent=1, sort_keys=True), encoding="utf-8")


if __name__ == "__main__":
    main()
