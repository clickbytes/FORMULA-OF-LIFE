"""Q-0002: fit simulated noisy data with a saturating truth and an unsaturated fitted model. Standard library only.
Prediction in PREDICTION.md. python analysis/q0002/fit_study.py [replicates]  -> analysis/q0002/results.json"""
import json, math, pathlib, random, sys
HERE = pathlib.Path(__file__).resolve().parent
NAMES = ["J", "u", "tauP", "I", "r", "q", "tau"]
TRUE = {"J": 1.0, "u": 0.5, "tauP": 2.0, "I": 0.05, "tau": 10.0, "q": 0.9}
K, DT, T_PRE, T_WIN, NT, NOISE, NDESC = 40.0, 0.05, 30.0, 30.0, 10, 0.10, 100
DESIGNS = {"all five": ("D1", "D2", "D3", "D4", "D5"), "D2+D3+D4": ("D2", "D3", "D4")}

def run(p, sat, influx, t, s, drive, rec=None):
    for k in range(int(round(t / DT))):
        def f(s):
            P, N, W = s
            g = max(0.0, 1 - (N + W) / p.get("K", K)) if sat else 1.0
            return (drive * p["J"] - P / p["tauP"] - drive * p["u"] * P,
                    drive * p["u"] * P + influx + g * p["r"] * p["q"] * N - N / p["tau"],
                    g * p["r"] * (1 - p["q"]) * N - W / p["tau"])
        k1 = f(s); k2 = f([a + DT / 2 * b for a, b in zip(s, k1)]); k3 = f([a + DT / 2 * b for a, b in zip(s, k2)])
        k4 = f([a + DT * b for a, b in zip(s, k3)])
        s = [a + DT / 6 * (b + 2 * c + 2 * d + e) for a, b, c, d, e in zip(s, k1, k2, k3, k4)]
        if rec is not None and (k + 1) % int(round(T_WIN / NT / DT)) == 0:
            rec.append(s[1])
    return s

def observe(p, sat):
    pre = run(p, sat, p["I"], T_PRE, [0, 0, 0], 1.0)
    closed = run(p, sat, 0.0, T_PRE, [0, 0, 0], 1.0)
    series = []
    run(p, sat, p["I"], T_WIN, pre, 0.0, series)
    return {"D1": [pre[1] + pre[2]], "D2": [p["tau"]], "D3": series, "D4": [p["q"]], "D5": [closed[1] + closed[2]]}

def truth(R):
    p = dict(TRUE); p["r"] = R / (p["q"] * p["tau"]); return p

def noisy(obs, rng):
    out = {}
    for d, v in obs.items():
        if d == "D4":
            out[d] = [min(max(sum(rng.random() < v[0] for _ in range(NDESC)) / NDESC, 0.005), 0.995)]
        else:
            out[d] = [x * math.exp(rng.gauss(0, NOISE)) for x in v]
    return out

FIT_SAT = False        # second run: the fitted model has the saturation factor, with K free
FIT_NAMES = NAMES


def cost(theta, data, designs):
    p = {n: math.exp(x) for n, x in zip(FIT_NAMES, theta)}
    if p["q"] >= 1.0 or p["r"] > 5 or p["tau"] > 500 or min(p.values()) < 1e-6 or p.get("K", 1) > 1e5:
        return 1e9
    m = observe(p, FIT_SAT)
    c = 0.0
    for d in designs:
        for a, b in zip(data[d], m[d]):
            c += ((a - b) ** 2) / (0.05 ** 2) if d == "D4" else (math.log(max(a, 1e-12)) - math.log(max(b, 1e-12))) ** 2 / NOISE ** 2
    return c

def nelder_mead(f, x0, iters=220, step=0.4):
    n = len(x0); pts = [x0[:]] + [[x0[j] + (step if j == i else 0) for j in range(n)] for i in range(n)]
    vals = [f(p) for p in pts]
    for _ in range(iters):
        order = sorted(range(n + 1), key=lambda i: vals[i]); pts = [pts[i] for i in order]; vals = [vals[i] for i in order]
        c = [sum(p[j] for p in pts[:-1]) / n for j in range(n)]
        xr = [c[j] + (c[j] - pts[-1][j]) for j in range(n)]; fr = f(xr)
        if fr < vals[0]:
            xe = [c[j] + 2 * (c[j] - pts[-1][j]) for j in range(n)]; fe = f(xe)
            pts[-1], vals[-1] = (xe, fe) if fe < fr else (xr, fr)
        elif fr < vals[-2]:
            pts[-1], vals[-1] = xr, fr
        else:
            xc = [c[j] + 0.5 * (pts[-1][j] - c[j]) for j in range(n)]; fc = f(xc)
            if fc < vals[-1]:
                pts[-1], vals[-1] = xc, fc
            else:
                pts = [pts[0]] + [[pts[0][j] + 0.5 * (p[j] - pts[0][j]) for j in range(n)] for p in pts[1:]]
                vals = [vals[0]] + [f(p) for p in pts[1:]]
    i = min(range(n + 1), key=lambda i: vals[i]); return pts[i], vals[i]

def fit(data, designs, rng):
    best = None
    for s in range(3):
        x0 = [math.log(K if n == "K" else TRUE[n] if n != "r" else 0.1) + rng.gauss(0, 0.5) for n in FIT_NAMES]
        x, v = nelder_mead(lambda th: cost(th, data, designs), x0)
        if best is None or v < best[1]:
            best = (x, v)
    p = {n: math.exp(x) for n, x in zip(FIT_NAMES, best[0])}
    return p, p["r"] * p["q"] * p["tau"]

def main():
    global FIT_SAT, FIT_NAMES
    reps = int(sys.argv[1]) if len(sys.argv) > 1 else 100
    FIT_SAT = len(sys.argv) > 2 and sys.argv[2] == "sat"
    FIT_NAMES = NAMES + ["K"] if FIT_SAT else NAMES
    out = {"reps": reps, "K": K, "fitted_model": "saturating, K free" if FIT_SAT else "no saturation", "conditions": []}
    for R in (0.9, 1.1):
        p0 = truth(R); obs = observe(p0, True)
        for label, designs in DESIGNS.items():
            ests, rec = [], {n: [] for n in FIT_NAMES}
            for seed in range(reps):
                rng = random.Random(seed * 1000 + int(R * 10))
                p, Rh = fit(noisy(obs, rng), designs, rng)
                ests.append(Rh)
                for n in FIT_NAMES: rec[n].append(p[n])
            ests.sort(); med = ests[len(ests) // 2]
            ok = sum(1 for e in ests if (e > 1) == (R > 1)) / reps
            spread = {n: (sorted(rec[n])[int(0.84 * reps)] - sorted(rec[n])[int(0.16 * reps)]) / (2 * (sorted(rec[n])[reps // 2] or 1e-9)) for n in FIT_NAMES}
            out["conditions"].append({"R": R, "designs": label, "median_R_hat": med, "p16": ests[int(0.16 * reps)], "p84": ests[int(0.84 * reps)],
                                      "correct_side": ok, "rel_spread": spread})
            print("R=%.1f %-9s median R_hat %.3f  correct side %.2f  spread r %.2f q %.2f tau %.2f J %.2f u %.2f tauP %.2f%s" % (
                R, label, med, ok, spread["r"], spread["q"], spread["tau"], spread["J"], spread["u"], spread["tauP"],
                "  K median %.1f spread %.2f" % (sorted(rec["K"])[reps // 2], spread["K"]) if FIT_SAT else ""), flush=True)
    (HERE / ("results_sat.json" if FIT_SAT else "results.json")).write_text(json.dumps(out, indent=1, sort_keys=True), encoding="utf-8")

if __name__ == "__main__":
    main()
