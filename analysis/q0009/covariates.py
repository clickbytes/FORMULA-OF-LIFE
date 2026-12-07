"""I-0006: does a recorded covariate (pre-feed reading, plate edge, generation) explain the FR2 transfers that lose
donor dependence? Models and rule in iterations/I-0006.md.

    python analysis/q0009/covariates.py      writes analysis/q0009/results.json
"""
import csv
import json
import math
import pathlib
import random
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "q0008"))
import fr2_mixture as F  # noqa: E402

OUT = pathlib.Path(__file__).resolve().parent / "results.json"


def rows():
    data = list(csv.DictReader(open(F.ROOT / "data" / "fr2" / "fr2.csv", encoding="utf-8")))
    by = {(r["arm"], int(r["generation"]), r["well"]): r for r in data}
    out = {"D": [], "S": []}
    for r in data:
        g = int(r["generation"])
        if g == 0 or not r["pre_feed"]:
            continue
        p = by[(r["arm"], g - 1, r["parent"])]
        w = r["well"]
        edge = 1.0 if (w[0] in "AH" or int(w[1:]) in (1, 12)) else 0.0
        out[r["arm"]].append({"x": float(p["endpoint"]), "y": float(r["endpoint"]),
                              "pre_feed": float(r["pre_feed"]), "edge": edge, "generation": float(g)})
    return out


def standardise(v):
    m = sum(v) / len(v)
    s = math.sqrt(sum((a - m) ** 2 for a in v) / len(v)) or 1.0
    return [(a - m) / s for a in v]


def ll_Tz(th, d):
    a, b, c, s0, s1, lnu = th
    nu = math.exp(lnu)
    if nu > 1e4 or abs(s1) > 5:
        return -1e300
    return sum(F.t_lpdf(y - a - b * x - c * z, math.exp(s0 + s1 * z), nu) for x, y, z in d)


def ll_Mz(th, d):
    a, b, c, ls, q0, q1, dd, ls2 = th
    s, s2 = math.exp(ls), math.exp(ls2)
    tot = 0.0
    for x, y, z in d:
        eta = q0 + q1 * z
        lq = -math.log1p(math.exp(-eta)) if eta > -30 else eta
        l1q = -math.log1p(math.exp(eta)) if eta < 30 else -eta
        k = lq + F.norm_lpdf(y - a - b * x - c * z, s)
        l = l1q + F.norm_lpdf(y - dd, s2)
        m = max(k, l)
        tot += m + math.log(math.exp(k - m) + math.exp(l - m))
    return tot


def ll_T0(th, d):
    return F.ll_T(th, [(x, y) for x, y, _ in d])


def ll_M0(th, d):
    return F.ll_M(th, [(x, y) for x, y, _ in d])


def bic(k, ll, n):
    return k * math.log(n) - 2 * ll


def main():
    rng = random.Random(6000)
    out = {"rule": "a covariate explains the mixture if BIC(T_z) - BIC(M_z) <= 10", "arms": {}}
    for arm, rs in rows().items():
        n = len(rs)
        res = {"n": n, "covariates": {}}
        base = [(r["x"], r["y"]) for r in rs]
        a0, b0, s0, _ = F.ols(base)
        ys = sorted(r["y"] for r in rs)
        d0 = [(r["x"], r["y"], 0.0) for r in rs]
        _, llT0 = F.fit(ll_T0, [[a0, b0, math.log(s0), math.log(nu)] for nu in (2, 5, 30)], d0)
        startsM0 = [[a0, b0, math.log(s0), math.log(q / (1 - q)), c, math.log(s0 * f)]
                    for q in (0.9, 0.7) for c in (ys[len(ys) // 4], ys[len(ys) // 2]) for f in (1.5, 3.0)]
        _, llM0 = F.fit(ll_M0, startsM0, d0)
        res["no_covariate"] = {"BIC_T_minus_M": bic(4, llT0, n) - bic(6, llM0, n)}
        for cov in ("pre_feed", "edge", "generation"):
            z = standardise([r[cov] for r in rs])
            d = [(r["x"], r["y"], zz) for r, zz in zip(rs, z)]
            thT, llT = F.fit(ll_Tz, [[a0, b0, 0.0, math.log(s0), 0.0, math.log(nu)] for nu in (2, 5, 30)], d)
            startsM = [[a0, b0, 0.0, math.log(s0), math.log(q / (1 - q)), q1, c, math.log(s0 * f)]
                       for q in (0.9, 0.7) for q1 in (0.0, 1.0, -1.0) for c in (ys[len(ys) // 4], ys[len(ys) // 2]) for f in (1.5, 3.0)]
            rng.shuffle(startsM)
            thM, llM = F.fit(ll_Mz, startsM[:8], d)
            delta = bic(6, llT, n) - bic(8, llM, n)
            res["covariates"][cov] = {"BIC_T_minus_M": delta, "explains": delta <= 10,
                                      "T": {"c": thT[2], "scale_slope": thT[4], "nu": math.exp(thT[5])},
                                      "M": {"c": thM[2], "q_at_mean": 1 / (1 + math.exp(-thM[4])), "q_slope": thM[5], "lost_level": thM[6]}}
            print("arm %s n=%d | %-10s BIC T-M %6.1f explains %-5s | M: q(mean) %.3f slope %+.2f, mean coef %+.3f | T: scale slope %+.2f nu %.1f" % (
                arm, n, cov, delta, delta <= 10, res["covariates"][cov]["M"]["q_at_mean"], thM[5], thM[2], thT[4], math.exp(thT[5])), flush=True)
        print("arm %s no covariate: BIC T-M %.1f" % (arm, res["no_covariate"]["BIC_T_minus_M"]), flush=True)
        out["arms"][arm] = res
    OUT.write_text(json.dumps(out, indent=1, sort_keys=True), encoding="utf-8")


if __name__ == "__main__":
    main()
