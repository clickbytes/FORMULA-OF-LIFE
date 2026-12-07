"""The numbers behind the charts of docs/formula.md, computed and checked against the formulas.

Standard library only; one fixed seed per computation; only rng.random() and rng.getrandbits() are used,
so the output is the same on every Python version. Every value is synthetic and illustrative: nothing
here is an observation.

1. stock_after_cut      the saturating test model of Q-0002 (analysis/q0002/fit_study.py, K = 40), in a
                        setting closed to influx: the drive is on for three lifetimes, then cut.
2. founder_survival     one founder, births at R per lifetime and deaths at one per lifetime (the linear
                        birth-death process far from saturation): the share of lines that last, against
                        pi = 1 - 1/R.
3. origin_probability   sites that receive founders at a constant rate F until the drive is cut at 20
                        lifetimes, read at 30 (the timing of C-0032), against P = 1 - exp(-Lambda),
                        Lambda = integral of F * p(T - t) dt, p the time-varying survival of one line.
4. fidelity_copies      daughters of a unit with k essential kinds and m copies of each, every copy sent
                        to one daughter or the other at random, against q = (1 - 2^-m)^k (D-0005).

    python docs/figures/charts/simulate.py      writes docs/figures/charts/charts.json (about a minute)
"""
import json
import math
import pathlib
import random
import sys

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent.parent.parent
OUT = HERE / "charts.json"
R_VALUES = [0.5, 0.9, 1.1, 2.0]          # the values of R used by I-0001 and Q-0002
CAP = 200                                 # a line this large is taken as lasting; see cap_note below


def rounded(x):
    return round(x, 6)


# 1. The stock after the drive is cut, from the project's own test model -------------------------------

def stock_after_cut():
    sys.path.insert(0, str(ROOT / "analysis" / "q0002"))
    import fit_study as fs  # the saturating truth of Q-0002: production times 1 - (N + W) / K
    step, on, off = 0.5, 30.0, 100.0
    out = {"model": "analysis/q0002/fit_study.py, saturating truth, K = %g, influx 0" % fs.K,
           "lifetime": fs.TRUE["tau"], "drive_cut_at": on, "series": {}}
    for R in R_VALUES:
        p = fs.truth(R)
        s, t, rows = [0.0, 0.0, 0.0], 0.0, [[0.0, 0.0]]
        while t < on + off - 1e-9:
            drive = 1.0 if t < on - 1e-9 else 0.0
            s = fs.run(p, True, 0.0, step, s, drive)
            t += step
            rows.append([rounded(t), rounded(s[1])])
        out["series"]["%g" % R] = rows
    return out


# 2. Survival of one founder's line ---------------------------------------------------------------------

def reaches_cap(rng, p_birth):
    """Embedded walk of the linear birth-death process from one unit: True if it reaches CAP before zero."""
    n = 1
    while 0 < n < CAP:
        n += 1 if rng.random() < p_birth else -1
    return n >= CAP


def founder_survival():
    rng = random.Random(20261207)
    grid = [0.5, 0.75, 0.9, 1.0, 1.1, 1.25, 1.5, 2.0, 2.5, 3.0, 4.0]
    lines = 4000
    rows = []
    for R in grid:
        p_birth = R / (R + 1.0)        # births at R, deaths at 1, per lifetime
        hits = sum(reaches_cap(rng, p_birth) for _ in range(lines))
        exact = (1 - 1 / R) / (1 - R ** -CAP) if R != 1 else 1.0 / CAP
        rows.append({"R": R, "lines": lines, "share": rounded(hits / lines), "pi": rounded(max(0.0, 1 - 1 / R)),
                     "reach_cap_exact": rounded(max(0.0, exact))})
    return {"rows": rows, "cap": CAP, "seed": 20261207,
            "cap_note": "a line is counted as lasting once it reaches %d units; from there it dies out with "
                        "probability (1/R)^%d, and at R = 1 one line in %d reaches the cap although every line "
                        "dies out in the end" % (CAP, CAP, CAP)}


# 3. The probability that a site holds a lasting line --------------------------------------------------

def line_alive_at(rng, R, t0, t_end):
    """One line from one founder at time t0 (lifetimes), births R n, deaths n: is it present at t_end?"""
    n, t = 1, t0
    while True:
        if n >= CAP:
            return rng.random() >= R ** -CAP if R > 1 else True
        t += -math.log(1.0 - rng.random()) / ((R + 1.0) * n)
        if t >= t_end:
            return True
        n += 1 if rng.random() < R / (R + 1.0) else -1
        if n == 0:
            return False


def p_line(R, s):
    """Kendall's survival to elapsed time s of a linear birth-death line, births R, deaths 1."""
    if R == 1:
        return 1.0 / (1.0 + s)
    return (R - 1.0) / (R - math.exp(-(R - 1.0) * s))


def lam(R, F, t_cut, t_end, steps=2000):
    """Lambda = integral over arrival times 0..t_cut of F * p(t_end - t), Simpson's rule."""
    h = t_cut / steps
    tot = p_line(R, t_end) + p_line(R, t_end - t_cut)
    for i in range(1, steps):
        tot += (4 if i % 2 else 2) * p_line(R, t_end - i * h)
    return F * tot * h / 3


def origin_probability():
    rng = random.Random(20261208)
    t_cut, t_end, sites = 20.0, 30.0, 1000
    founders = [0.003, 0.01, 0.03, 0.1, 0.3, 1.0, 3.0]
    out = {"t_cut": t_cut, "t_end": t_end, "sites": sites, "seed": 20261208, "series": {}}
    for R in R_VALUES:
        rows = []
        for F in founders:
            held = 0
            for _ in range(sites):
                t = 0.0
                while True:
                    t += -math.log(1.0 - rng.random()) / F
                    if t >= t_cut:
                        break
                    if line_alive_at(rng, R, t, t_end):
                        held += 1
                        break
            L = lam(R, F, t_cut, t_end)
            rows.append({"F": F, "share": rounded(held / sites), "lambda": rounded(L), "P": rounded(1 - math.exp(-L))})
        out["series"]["%g" % R] = rows
    return out


# 4. Fidelity by copies ---------------------------------------------------------------------------------

def fidelity_copies():
    rng = random.Random(20261209)
    daughters = 2000
    out = {"daughters": daughters, "seed": 20261209, "series": {}}
    for k in (1, 10, 100):
        rows = []
        for m in range(1, 15):
            viable = 0
            for _ in range(daughters):
                # getrandbits(m) == 0: every one of the m copies of this kind went to the other daughter
                if all(rng.getrandbits(m) != 0 for _ in range(k)):
                    viable += 1
            rows.append({"m": m, "share": rounded(viable / daughters), "q": rounded((1 - 2.0 ** -m) ** k)})
        out["series"][str(k)] = rows
    return out


def main():
    data = {"note": "synthetic and illustrative values; nothing here is an observation",
            "stock_after_cut": stock_after_cut(), "founder_survival": founder_survival(),
            "origin_probability": origin_probability(), "fidelity_copies": fidelity_copies()}
    OUT.write_text(json.dumps(data, indent=1, sort_keys=True) + "\n", encoding="utf-8", newline="\n")
    print("wrote", OUT.relative_to(ROOT).as_posix())


if __name__ == "__main__":
    main()
