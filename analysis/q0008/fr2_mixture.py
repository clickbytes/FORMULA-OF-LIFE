"""I-0005: does the FR2 recipient reading, given its donor's, show all-or-none loss (copy-number fidelity)
or continuous dilution (passive carry-over)?

Models per arm, y = recipient final A400, x = donor (parent, previous generation) final A400:
  P  normal regression                      (a, b, log s)                       3 parameters
  T  Student-t regression                   (a, b, log s, log nu)               4 parameters
  M  mixture: kept with prob q, y = a + b x + e; lost, y = c + e', independent of x
                                            (a, b, log s, logit q, c, log s')   6 parameters
BIC = k ln n - 2 ln L. Standard library only; restarts use random.Random(5000).

    python analysis/q0008/fr2_mixture.py      writes analysis/q0008/results.json
"""
import csv
import json
import math
import pathlib
import random

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = pathlib.Path(__file__).resolve().parent / "results.json"


def pairs():
    rows = list(csv.DictReader(open(ROOT / "data" / "fr2" / "fr2.csv", encoding="utf-8")))
    by = {(r["arm"], int(r["generation"]), r["well"]): r for r in rows}
    out = {"D": [], "S": []}
    for r in rows:
        g = int(r["generation"])
        if g == 0 or not r["parent"]:
            continue
        p = by[(r["arm"], g - 1, r["parent"])]
        out[r["arm"]].append((float(p["endpoint"]), float(r["endpoint"])))
    return out


def norm_lpdf(e, s):
    return -0.5 * math.log(2 * math.pi) - math.log(s) - 0.5 * (e / s) ** 2


def t_lpdf(e, s, nu):
    z = e / s
    return (math.lgamma((nu + 1) / 2) - math.lgamma(nu / 2) - 0.5 * math.log(nu * math.pi) - math.log(s)
            - (nu + 1) / 2 * math.log1p(z * z / nu))


def ll_P(th, d):
    a, b, ls = th
    s = math.exp(ls)
    return sum(norm_lpdf(y - a - b * x, s) for x, y in d)


def ll_T(th, d):
    a, b, ls, lnu = th
    s, nu = math.exp(ls), math.exp(lnu)
    if nu > 1e4:
        return -1e300
    return sum(t_lpdf(y - a - b * x, s, nu) for x, y in d)


def ll_M(th, d):
    a, b, ls, lq, c, ls2 = th
    s, s2 = math.exp(ls), math.exp(ls2)
    q = 1 / (1 + math.exp(-lq))
    tot = 0.0
    for x, y in d:
        k = math.log(q) + norm_lpdf(y - a - b * x, s)
        l = math.log(1 - q) + norm_lpdf(y - c, s2)
        m = max(k, l)
        tot += m + math.log(math.exp(k - m) + math.exp(l - m))
    return tot


def nelder_mead(f, x0, step=0.3, iters=2000, tol=1e-10):
    n = len(x0)
    pts = [x0[:]] + [[x0[j] + (step if j == i else 0) for j in range(n)] for i in range(n)]
    vals = [f(p) for p in pts]
    for _ in range(iters):
        order = sorted(range(n + 1), key=lambda i: vals[i])
        pts = [pts[i] for i in order]
        vals = [vals[i] for i in order]
        if abs(vals[-1] - vals[0]) < tol:
            break
        cen = [sum(p[j] for p in pts[:-1]) / n for j in range(n)]
        xr = [cen[j] + (cen[j] - pts[-1][j]) for j in range(n)]
        fr = f(xr)
        if fr < vals[0]:
            xe = [cen[j] + 2 * (cen[j] - pts[-1][j]) for j in range(n)]
            fe = f(xe)
            pts[-1], vals[-1] = (xe, fe) if fe < fr else (xr, fr)
        elif fr < vals[-2]:
            pts[-1], vals[-1] = xr, fr
        else:
            xc = [cen[j] + 0.5 * (pts[-1][j] - cen[j]) for j in range(n)]
            fc = f(xc)
            if fc < vals[-1]:
                pts[-1], vals[-1] = xc, fc
            else:
                pts = [pts[0]] + [[pts[0][j] + 0.5 * (p[j] - pts[0][j]) for j in range(n)] for p in pts[1:]]
                vals = [vals[0]] + [f(p) for p in pts[1:]]
    i = min(range(n + 1), key=lambda i: vals[i])
    return pts[i], vals[i]


def fit(ll, starts, d):
    best = None
    for x0 in starts:
        x, v = nelder_mead(lambda th: -ll(th, d) if math.isfinite(ll(th, d)) else 1e300, x0)
        x, v = nelder_mead(lambda th: -ll(th, d) if math.isfinite(ll(th, d)) else 1e300, x)   # restart from the best
        if best is None or v < best[1]:
            best = (x, v)
    return best[0], -best[1]


def ols(d):
    n = len(d)
    mx = sum(x for x, _ in d) / n
    my = sum(y for _, y in d) / n
    sxx = sum((x - mx) ** 2 for x, _ in d)
    b = sum((x - mx) * (y - my) for x, y in d) / sxx
    a = my - b * mx
    s = math.sqrt(sum((y - a - b * x) ** 2 for x, y in d) / n)
    return a, b, s, mx


def main():
    rng = random.Random(5000)
    out = {"arms": {}}
    for arm, d in pairs().items():
        n = len(d)
        a0, b0, s0, mx = ols(d)
        thP, llP = fit(ll_P, [[a0, b0, math.log(s0)]], d)
        thT, llT = fit(ll_T, [[a0, b0, math.log(s0), math.log(nu)] for nu in (2, 5, 30)], d)
        ys = sorted(y for _, y in d)
        startsM = []
        for q in (0.95, 0.8, 0.6):
            for c in (ys[len(ys) // 20], ys[len(ys) // 2], ys[-len(ys) // 20]):
                startsM.append([a0, b0, math.log(s0), math.log(q / (1 - q)), c, math.log(s0 * (1 + rng.random()))])
        thM, llM = fit(ll_M, startsM, d)
        q = 1 / (1 + math.exp(-thM[3]))
        kept_at_mean = thM[0] + thM[1] * mx
        res = {"n": n, "mean_donor": mx,
               "P": {"a": thP[0], "b": thP[1], "s": math.exp(thP[2]), "lnL": llP, "BIC": 3 * math.log(n) - 2 * llP},
               "T": {"a": thT[0], "b": thT[1], "s": math.exp(thT[2]), "nu": math.exp(thT[3]), "lnL": llT, "BIC": 4 * math.log(n) - 2 * llT},
               "M": {"a": thM[0], "b": thM[1], "s": math.exp(thM[2]), "q": q, "c": thM[4], "s_lost": math.exp(thM[5]),
                     "lnL": llM, "BIC": 6 * math.log(n) - 2 * llM, "kept_at_mean_donor": kept_at_mean}}
        res["BIC_T_minus_M"] = res["T"]["BIC"] - res["M"]["BIC"]
        res["signature"] = bool(res["BIC_T_minus_M"] > 10 and (1 - q) > 0.05 and thM[4] < kept_at_mean)
        out["arms"][arm] = res
        print("arm %s n=%d | P b %.3f BIC %.1f | T nu %.2f BIC %.1f | M q %.3f c %.3f (kept at mean %.3f) s_lost %.3f BIC %.1f | BIC T-M %.1f | signature %s" % (
            arm, n, thP[1], res["P"]["BIC"], res["T"]["nu"], res["T"]["BIC"], q, thM[4], kept_at_mean, res["M"]["s_lost"], res["M"]["BIC"],
            res["BIC_T_minus_M"], res["signature"]))
    OUT.write_text(json.dumps(out, indent=1, sort_keys=True), encoding="utf-8")


if __name__ == "__main__":
    main()
