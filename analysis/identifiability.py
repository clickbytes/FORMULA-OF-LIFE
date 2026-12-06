"""Structural and practical identifiability of the balance equation's decisive parameters (I-0001).

Model (I-0001, Prediction): pool P, heritable organised units N, material copied with errors W.
    dP/dt = D*J - P/tauP - D*u*P
    dN/dt = D*u*P + I + r*q*N - N/tau
    dW/dt = r*(1-q)*N - W/tau
Designs: D1 stock N+W at t=30 under drive; D2 tau (clock or label); D3 N at ten times over 30 time units after
the drive is cut at t=30; D4 q from 100 descendants; D5 stock at t=30 with I = 0.
Fisher information on log-parameters from central finite differences; rank by Jacobi eigen-decomposition.
Synthetic, illustrative values; nothing here is an observation. Standard library only; no random numbers.

    python analysis/identifiability.py            writes analysis/results/identifiability.csv
"""
import csv
import itertools
import math
import pathlib

NAMES = ["J", "u", "tauP", "I", "r", "q", "tau"]
DECISIVE = ["r", "q", "tau"]
TRUE = {"J": 1.0, "u": 0.5, "tauP": 2.0, "I": 0.05, "tau": 10.0, "q": 0.9}
R_VALUES = [0.5, 0.9, 1.1, 2.0]
T_PRE, T_WIN, N_TIMES, DT = 30.0, 30.0, 10, 0.01
REL_NOISE, N_DESC = 0.10, 100
DESIGNS = {
    "D1": ("D1",), "D1+D2": ("D1", "D2"), "D1+D2+D3": ("D1", "D2", "D3"), "D1+D2+D3+D4": ("D1", "D2", "D3", "D4"),
    "all five": ("D1", "D2", "D3", "D4", "D5"), "D2+D3+D4": ("D2", "D3", "D4"), "D3 alone": ("D3",),
    "D2+D3": ("D2", "D3"), "D2+D3+D4+D5": ("D2", "D3", "D4", "D5"),
}
OUT = pathlib.Path(__file__).resolve().parent / "results" / "identifiability.csv"


def rhs(s, p, drive, influx):
    P, N, W = s
    return (drive * p["J"] - P / p["tauP"] - drive * p["u"] * P,
            drive * p["u"] * P + influx + p["r"] * p["q"] * N - N / p["tau"],
            p["r"] * (1 - p["q"]) * N - W / p["tau"])


def integrate(s, p, t, drive, influx, record=None):
    """RK4 from state s over time t; record maps step index -> callback(state)."""
    steps = int(round(t / DT))
    for k in range(steps):
        k1 = rhs(s, p, drive, influx)
        k2 = rhs([a + DT / 2 * b for a, b in zip(s, k1)], p, drive, influx)
        k3 = rhs([a + DT / 2 * b for a, b in zip(s, k2)], p, drive, influx)
        k4 = rhs([a + DT * b for a, b in zip(s, k3)], p, drive, influx)
        s = [a + DT / 6 * (b + 2 * c + 2 * d + e) for a, b, c, d, e in zip(s, k1, k2, k3, k4)]
        if record is not None and (k + 1) in record:
            record[k + 1](s)
    return s


def observables(p):
    """Dict design -> list of observed values."""
    pre = integrate([0.0, 0.0, 0.0], p, T_PRE, 1.0, p["I"])
    obs = {"D1": [pre[1] + pre[2]], "D2": [p["tau"]], "D4": [p["q"]]}
    closed = integrate([0.0, 0.0, 0.0], p, T_PRE, 1.0, 0.0)
    obs["D5"] = [closed[1] + closed[2]]
    every = int(round(T_WIN / N_TIMES / DT))
    series = []
    integrate(pre, p, T_WIN, 0.0, p["I"], record={every * (i + 1): (lambda s: series.append(s[1])) for i in range(N_TIMES)})
    obs["D3"] = series
    return obs


def sigma(design, value, p):
    if design == "D4":
        return math.sqrt(p["q"] * (1 - p["q"]) / N_DESC)
    return REL_NOISE * abs(value)


def jacobi_eig(a, sweeps=100):
    """Eigenvalues and eigenvectors (columns) of a symmetric matrix."""
    n = len(a)
    a = [row[:] for row in a]
    v = [[1.0 if i == j else 0.0 for j in range(n)] for i in range(n)]
    for _ in range(sweeps):
        off = sum(a[i][j] ** 2 for i in range(n) for j in range(n) if i != j)
        if off < 1e-30:
            break
        for i, j in itertools.combinations(range(n), 2):
            if abs(a[i][j]) < 1e-300:
                continue
            th = 0.5 * math.atan2(2 * a[i][j], a[j][j] - a[i][i])
            c, s = math.cos(th), math.sin(th)
            for k in range(n):
                aki, akj = a[k][i], a[k][j]
                a[k][i], a[k][j] = c * aki - s * akj, s * aki + c * akj
            for k in range(n):
                aik, ajk = a[i][k], a[j][k]
                a[i][k], a[j][k] = c * aik - s * ajk, s * aik + c * ajk
            for k in range(n):
                vki, vkj = v[k][i], v[k][j]
                v[k][i], v[k][j] = c * vki - s * vkj, s * vki + c * vkj
    return [a[i][i] for i in range(n)], v


def pinv_quad(f, vec, rel_tol=1e-9):
    """vec^T F^+ vec, and whether vec lies in the range of F (identifiable combination)."""
    lam, v = jacobi_eig(f)
    top = max(abs(x) for x in lam) or 1.0
    q, proj = 0.0, [0.0] * len(vec)
    for k, l in enumerate(lam):
        if l > rel_tol * top:
            col = [v[i][k] for i in range(len(vec))]
            c = sum(a * b for a, b in zip(col, vec))
            q += c * c / l
            proj = [a + c * b for a, b in zip(proj, col)]
    resid = math.sqrt(sum((a - b) ** 2 for a, b in zip(vec, proj)))
    return q, resid < 1e-6 * (math.sqrt(sum(a * a for a in vec)) or 1.0)


def analyse(R):
    base = dict(TRUE, r=R / (TRUE["q"] * TRUE["tau"]))
    obs0 = observables(base)
    sens = {}
    h = 1e-5
    for name in NAMES:
        up, dn = dict(base), dict(base)
        up[name] = base[name] * math.exp(h)
        dn[name] = base[name] * math.exp(-h)
        ou, od = observables(up), observables(dn)
        sens[name] = {d: [(a - b) / (2 * h) for a, b in zip(ou[d], od[d])] for d in obs0}
    rows = []
    for label, parts in DESIGNS.items():
        n = len(NAMES)
        f = [[0.0] * n for _ in range(n)]
        for d in parts:
            for k, val in enumerate(obs0[d]):
                s2 = sigma(d, val, base) ** 2
                col = [sens[nm][d][k] for nm in NAMES]
                for i in range(n):
                    for j in range(n):
                        f[i][j] += col[i] * col[j] / s2
        lam, _ = jacobi_eig(f)
        top = max(lam) if max(lam) > 0 else 1.0
        rank = sum(1 for x in lam if x > 1e-9 * top)
        idx = [NAMES.index(x) for x in DECISIVE]
        sub = [[f[i][j] for j in idx] for i in idx]
        se = {}
        for name, pos in zip(DECISIVE, range(3)):
            e = [0.0, 0.0, 0.0]
            e[pos] = 1.0
            qd, ok = pinv_quad(sub, e)
            se[name] = math.sqrt(qd) if ok else None
        qR, okR = pinv_quad(sub, [1.0, 1.0, 1.0])
        rows.append({"R": R, "design": label, "rank_of_7": rank,
                     "rel_se_r": se["r"], "rel_se_q": se["q"], "rel_se_tau": se["tau"],
                     "se_log_R": math.sqrt(qR) if okR else None})
    return rows


def fmt(x):
    return "" if x is None else ("%.4g" % x if isinstance(x, float) else str(x))


def main():
    rows = [r for R in R_VALUES for r in analyse(R)]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    with open(OUT, "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=list(rows[0]))
        w.writeheader()
        for r in rows:
            w.writerow({k: fmt(v) for k, v in r.items()})
    print(OUT)
    for r in rows:
        print("R=%-4s %-13s rank %d  r %-9s q %-9s tau %-9s logR %s" % (r["R"], r["design"], r["rank_of_7"], fmt(r["rel_se_r"]),
              fmt(r["rel_se_q"]), fmt(r["rel_se_tau"]), fmt(r["se_log_R"])))


if __name__ == "__main__":
    main()


# ---- Added after the first result (I-0001, Result): null directions and the full-matrix check. ----
NULL_OUT = OUT.parent / "identifiability_null.csv"


def null_and_full(R):
    """For each design: the unidentifiable directions of the full 7x7 information, and whether r, q, tau and
    log R are identifiable without fixing the nuisance parameters."""
    base = dict(TRUE, r=R / (TRUE["q"] * TRUE["tau"]))
    obs0 = observables(base)
    h = 1e-5
    sens = {}
    for name in NAMES:
        up, dn = dict(base), dict(base)
        up[name] = base[name] * math.exp(h)
        dn[name] = base[name] * math.exp(-h)
        ou, od = observables(up), observables(dn)
        sens[name] = {d: [(a - b) / (2 * h) for a, b in zip(ou[d], od[d])] for d in obs0}
    out = []
    for label, parts in DESIGNS.items():
        n = len(NAMES)
        f = [[0.0] * n for _ in range(n)]
        for d in parts:
            for k, val in enumerate(obs0[d]):
                s2 = sigma(d, val, base) ** 2
                col = [sens[nm][d][k] for nm in NAMES]
                for i in range(n):
                    for j in range(n):
                        f[i][j] += col[i] * col[j] / s2
        lam, v = jacobi_eig(f)
        top = max(lam) if max(lam) > 0 else 1.0
        # the unidentifiable subspace, described without choosing a basis: the diagonal of the projector onto
        # it says how much of each parameter lies in it (1 = entirely unidentifiable, 0 = not involved)
        null_cols = [[v[i][k] for i in range(n)] for k, l in enumerate(lam) if l <= 1e-9 * top]
        load = [sum(c[i] ** 2 for c in null_cols) for i in range(n)]
        nulls = ["%s %.1f" % (nm, x) for nm, x in zip(NAMES, load) if x > 0.05]
        # nuisance J and I left free; u and tauP fixed, since the null directions above lie in J, u, tauP only
        free = ["J", "I"] + DECISIVE
        idx = [NAMES.index(x) for x in free]
        sub = [[f[i][j] for j in idx] for i in idx]
        inv = invert(sub)
        full = {}
        if inv is None:
            full = {nm: None for nm in DECISIVE}
            se_logR = None
        else:
            for nm in DECISIVE:
                k = free.index(nm)
                full[nm] = math.sqrt(inv[k][k]) if inv[k][k] > 0 else None
            ks = [free.index(nm) for nm in DECISIVE]
            var = sum(inv[a][b] for a in ks for b in ks)
            se_logR = math.sqrt(var) if var > 0 else None
        out.append({"R": R, "design": label, "null_dimension": len(null_cols), "null_loadings": ", ".join(nulls),
                    "free_JI_se_r": full["r"], "free_JI_se_q": full["q"], "free_JI_se_tau": full["tau"],
                    "free_JI_se_log_R": se_logR})
    return out


def invert(m):
    """Gauss-Jordan inverse with partial pivoting; None if singular to working precision."""
    n = len(m)
    a = [row[:] + [1.0 if i == j else 0.0 for j in range(n)] for i, row in enumerate(m)]
    scale = max(abs(x) for row in m for x in row) or 1.0
    for c in range(n):
        piv = max(range(c, n), key=lambda r: abs(a[r][c]))
        if abs(a[piv][c]) < 1e-12 * scale:
            return None
        a[c], a[piv] = a[piv], a[c]
        pv = a[c][c]
        a[c] = [x / pv for x in a[c]]
        for r in range(n):
            if r != c and a[r][c] != 0.0:
                fct = a[r][c]
                a[r] = [x - fct * y for x, y in zip(a[r], a[c])]
    return [row[n:] for row in a]


def main_null():
    rows = [r for R in R_VALUES for r in null_and_full(R)]
    with open(NULL_OUT, "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=list(rows[0]))
        w.writeheader()
        for r in rows:
            w.writerow({k: fmt(v) for k, v in r.items()})
    print(NULL_OUT)
    for r in rows:
        print("R=%-4s %-13s J,I free: r %-9s q %-9s tau %-9s logR %-9s | null: %s" % (r["R"], r["design"], fmt(r["free_JI_se_r"]),
              fmt(r["free_JI_se_q"]), fmt(r["free_JI_se_tau"]), fmt(r["free_JI_se_log_R"]), r["null_loadings"]))


if __name__ == "__main__":
    main_null()
