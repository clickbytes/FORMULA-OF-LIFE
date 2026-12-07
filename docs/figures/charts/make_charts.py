"""Draw the figures of docs/formula.md that explain the formula: its derivation, its parameters, and four
charts computed by simulate.py.

    python docs/figures/charts/simulate.py       # first: writes charts.json (standard library only)
    python docs/figures/charts/make_charts.py    # needs matplotlib; writes the SVG files beside this script

The equations are typeset with matplotlib's mathtext (Computer Modern), as in ../make_formula_figure.py.
The charts draw charts.json and nothing else; every value in it is synthetic and illustrative.
`--png DIR` also writes PNG previews to DIR.
"""
import json
import math
import sys
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402
from matplotlib.patches import FancyBboxPatch  # noqa: E402

HERE = Path(__file__).resolve().parent
DATA = json.loads((HERE / "charts.json").read_text(encoding="utf-8"))
PNG = Path(sys.argv[sys.argv.index("--png") + 1]) if "--png" in sys.argv else None

INK, MUTED, RULE, CARD, BLUE, ORANGE = "#1f2328", "#57606a", "#d0d7de", "#f6f8fa", "#2a6fdb", "#d4720b"
# R below one in blues, above one in oranges: darker is further from the threshold
R_COLOUR = {"0.5": "#1d4f9c", "0.9": "#5b9be6", "1.1": "#e8873a", "2": "#a84a00"}
K_COLOUR = {"1": "#7cc4b5", "10": "#2a9d8f", "100": "#13574f"}

plt.rcParams.update({"mathtext.fontset": "cm", "font.family": "DejaVu Sans", "svg.fonttype": "path",
                     "svg.hashsalt": "formula-of-life-charts", "axes.linewidth": 0.8,
                     "axes.edgecolor": MUTED, "xtick.color": MUTED, "ytick.color": MUTED,
                     "axes.labelcolor": INK, "figure.facecolor": "white"})


def save(fig, name):
    fig.savefig(HERE / (name + ".svg"), format="svg", metadata={"Date": None, "Creator": None})
    if PNG:
        fig.savefig(PNG / (name + ".png"), dpi=110)
    plt.close(fig)
    print("wrote", name + ".svg")


# Infographics ------------------------------------------------------------------------------------------

class Board:
    def __init__(self, w, h):
        self.w, self.h = w, h
        self.fig = plt.figure(figsize=(w, h))
        self.ax = self.fig.add_axes([0, 0, 1, 1])
        self.ax.set_xlim(0, w)
        self.ax.set_ylim(0, h)
        self.ax.axis("off")

    def card(self, x, y, w, h, title, ref="", fc=CARD):
        self.ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0,rounding_size=0.1", fc=fc, ec=RULE, lw=1))
        self.ax.text(x + 0.16, y + h - 0.27, title, fontsize=11.5, weight="bold", color=INK, va="center")
        if ref:
            self.ax.text(x + w - 0.16, y + h - 0.27, ref, fontsize=8.5, color=MUTED, va="center", ha="right")

    def text(self, x, y, s, size=9.5, color=INK, **kw):
        self.ax.text(x, y, s, fontsize=size, color=color, va="center", linespacing=1.45, **kw)

    def arrow(self, x0, y0, x1, y1):
        self.ax.annotate("", (x1, y1), (x0, y0), arrowprops=dict(arrowstyle="-|>", color=MUTED, lw=1.2))


def derivation():
    b = Board(12.0, 11.2)
    b.text(0.3, 10.85, "How the formula is derived", 19, weight="bold")
    b.text(0.3, 10.47, "Left: from the balance to the threshold. Right: from one founder to the probability of an origin. "
           "Each step uses only the one before it.", 10.5, MUTED)

    L, Rx, W = 0.3, 6.15, 5.55
    # Left column: the threshold
    b.card(L, 8.45, W, 1.75, "1  Count what is there", "C-0001")
    b.text(L + 0.2, 9.55, "Material of state x and age a: n(x, a, t). It ages one unit per unit of time,\n"
           "is lost at rate λ, and influx I adds material that is already old.", 9.2, MUTED)
    b.text(L + 0.2, 8.9, r"$\dfrac{\partial n}{\partial t}+\dfrac{\partial n}{\partial a}=-\lambda\,n+I$", 17)

    b.card(L, 6.35, W, 1.85, "2  What is new enters at age zero", "C-0001, C-0002")
    b.text(L + 0.2, 7.55, "Fresh supply J, plus what existing material makes: at rate r, keeping its state\n"
           "with fidelity q, the rest scattered with shape m.", 9.2, MUTED)
    b.text(L + 0.2, 7.0, r"$n(x,0,t)=J+\iint\beta\;n\;dx'\,da'$", 14)
    b.text(L + 0.2, 6.6, r"$\beta=r\,s(a')\,[\,q\,\delta(x-x')+(1-q)\,m(x)\,]$", 13)

    b.card(L, 3.85, W, 2.25, "3  Close the setting and add up the ages", "D-0002")
    b.text(L + 0.2, 5.3, "Set I = 0 and J = 0. Take loss constant, λ = 1/τ, and production that does not\n"
           "depend on age, s = 1 (the test model of I-0001). Sum n over age, N = ∫ n da:\n"
           "the age term leaves only what enters at age zero.", 9.2, MUTED)
    b.text(L + 0.2, 4.4, r"$\dfrac{dN}{dt}=r\,q\,N-\dfrac{N}{\tau}=\dfrac{R-1}{\tau}\,N,\qquad R=r\,q\,\tau$", 15)

    b.card(L, 1.5, W, 2.1, "4  The threshold", "D-0002")
    b.text(L + 0.2, 2.95, r"$N(t)=N(0)\;e^{(R-1)\,t/\tau}$", 16)
    b.text(L + 0.2, 2.35, "R > 1: the pattern keeps itself after the drive is cut.  R < 1: it lasts only while\n"
           "supplied. With saturation g = 1 − n/K the stock settles where g = 1/R,\n"
           "at n* = K (1 − 1/R).", 9.2, MUTED)
    b.text(L + 0.2, 1.72, r"Age-dependent production: $R=r\,q\int_0^\infty s(a)\,e^{-a/\tau}\,da$, which is $r\,q\,\tau$ when $s=1$", 9.6)

    for y0, y1 in ((8.45, 8.2), (6.35, 6.1), (3.85, 3.6)):
        b.arrow(L + W / 2, y0, L + W / 2, y1)

    # Right column: the origin
    b.card(Rx, 7.75, W, 2.45, "5  One founder is a game of chance", "D-0012")
    b.text(Rx + 0.2, 9.45, "Far from saturation a unit gives birth at b = r q and dies at d = 1/τ.\n"
           "The next event is a birth with probability b/(b + d) = R/(R + 1). The line dies\n"
           "out with probability e, which solves", 9.2, MUTED)
    b.text(Rx + 0.2, 8.62, r"$e=\dfrac{1}{R+1}+\dfrac{R}{R+1}\,e^{2}\quad\Rightarrow\quad e=\min\left(1,\dfrac{1}{R}\right)$", 13.5)
    b.text(Rx + 0.2, 8.05, r"$\pi=1-e=1-\dfrac{1}{R}$   for $R>1$,  and $0$ otherwise", 12.5)

    b.card(Rx, 5.6, W, 1.9, "6  The same line, seen at a finite time", "Kendall 1948")
    b.text(Rx + 0.2, 6.9, "A line started a time s ago is still present with probability", 9.2, MUTED)
    b.text(Rx + 0.2, 6.35, r"$p(s)=\dfrac{R-1}{R-e^{-(R-1)\,s/\tau}}\;\longrightarrow\;1-\dfrac{1}{R}$", 14)
    b.text(Rx + 0.2, 5.82, "as s grows; this is the time-varying survival π(t) of D-0012.", 9.2, MUTED)

    b.card(Rx, 3.25, W, 2.1, "7  Many founders", "D-0011, D-0012")
    b.text(Rx + 0.2, 4.6, "Founders arrive at rate F(t); each line lasts independently of the others,\n"
           "so the number that last is Poisson with mean Λ, and the chance of at least one is", 9.2, MUTED)
    b.text(Rx + 0.2, 3.7, r"$P_T\approx1-e^{-\Lambda},\qquad\Lambda=\int_0^{T}F(t)\,\pi(t)\,dt$", 15)

    b.card(Rx, 1.5, W, 1.5, "8  Fidelity by copies", "D-0005")
    b.text(Rx + 0.2, 2.42, "A daughter lacks a kind when all m copies go to the other daughter:\n"
           r"probability $2^{-m}$. The k kinds are split independently:", 9.2, MUTED)
    b.text(Rx + 0.2, 1.8, r"$q=(1-2^{-m})^{k}$", 15)

    for y0, y1 in ((7.75, 7.5), (5.6, 5.35)):
        b.arrow(Rx + W / 2, y0, Rx + W / 2, y1)

    # What it is for
    b.ax.add_patch(FancyBboxPatch((0.3, 0.25), 11.4, 1.0, boxstyle="round,pad=0,rounding_size=0.1", fc="white", ec=BLUE, lw=1.2))
    b.text(0.5, 0.98, "What it is for", 11, weight="bold", color=BLUE)
    b.text(0.5, 0.56, "It says which patterns keep themselves (R above one), how probably a setting gets one by a time T (P_T), and what must be\n"
           "measured on one unit to test it: stock, lifetime clock, series after the drive is cut, descendants, closure (D-0002, D-0003).", 9.2)
    save(b.fig, "derivation")


PARAMS = [
    (r"$n(x,a,t)$", "organised material", "units per age", "what the balance counts", "the stock (D1)"),
    (r"$x$", "organisation state", "a rung", "a rung of the carbon road (C-0003)", "assigned, not measured"),
    (r"$a,\ t$", "age, time", "time", "age since the material was made; clock time", "lifetime clock (D2)"),
    (r"$E$", "external drives", "", "what feeds the setting: energy, cycles, supply", "set by the setting; cut in D3"),
    (r"$\lambda$", "loss", "1 / time", "share lost per unit time; 1/τ when constant", "lifetime clock (D2)"),
    (r"$\tau$", "lifetime", "time", "mean life of a unit", "clock or label (D2)"),
    (r"$J$", "fresh supply", "units / time", "new material at age zero, from outside", "stops when the drive is cut (D3)"),
    (r"$I$", "influx", "units / time", "material that arrives already organised and old", "excluded by closure (D5)"),
    (r"$\beta$", "production kernel", "1 / time", "new material made by material present", "built from r, q, s, m"),
    (r"$r$", "rate of making", "1 / time", "new units one unit makes per unit time", "series after the cut (D3), with D2, D4"),
    (r"$q$", "fidelity", "0 to 1", "share of new units that keep the parent's state", "descendants of one unit (D4)"),
    (r"$s(a)$", "age weighting", "", "how making depends on the parent's age", "not in D1 to D5; one in the test model"),
    (r"$m(x)$", "scatter shape", "a distribution", "where products that do not keep the state land", "not needed for R"),
    (r"$R=r\,q\,\tau$", "the threshold number", "a count", "heritable units one unit makes in its life", "all five together"),
    (r"$g(n),\ K$", "saturation, capacity", "0 to 1; units", "making slows as the setting fills", "fitted with K free (C-0012)"),
    (r"$F(t)$", "founder supply", "1 / time", "rate at which single founders appear", "not yet measured"),
    (r"$\pi$", "founder survival", "0 to 1", "chance that one founder's line lasts", "limiting dilution (Q-0015)"),
    (r"$\Lambda$", "expected lasting lines", "a number", r"$\int F\,\pi\,dt$", "from F and π"),
    (r"$P_T$", "probability of an origin", "0 to 1", "P(n(T) > 0): the setting holds such material at T", "share of settings that keep units"),
    (r"$k,\ m$", "kinds, copies", "counts", "essential kinds of a unit; copies of each at division", "viable daughters (D-0005)"),
]


def parameters():
    rows = len(PARAMS)
    rh = 0.42
    h = 2.55 + rows * rh
    b = Board(12.0, h)
    b.text(0.3, h - 0.38, "The parameters", 19, weight="bold")
    b.text(0.3, h - 0.76, "Every symbol of the formula: what it is, its unit, its role, and which measurement fixes it. "
           "D1 to D5 are the five measurements of I-0001.", 10.5, MUTED)
    cols = [0.35, 1.95, 4.05, 5.6, 9.05]
    heads = ["symbol", "name", "unit", "role", "measured by"]
    top = h - 1.3
    for c, t in zip(cols, heads):
        b.text(c, top, t, 9.5, MUTED, weight="bold")
    b.ax.plot([0.3, 11.7], [top - 0.22, top - 0.22], color=RULE, lw=1)
    for i, (sym, name, unit, role, meas) in enumerate(PARAMS):
        y = top - 0.5 - i * rh
        if i % 2 == 0:
            b.ax.add_patch(FancyBboxPatch((0.3, y - rh / 2), 11.4, rh, boxstyle="square,pad=0", fc=CARD, ec="none"))
        b.text(cols[0], y, sym, 12.5)
        b.text(cols[1], y, name, 9.3)
        b.text(cols[2], y, unit, 9.0, MUTED)
        b.text(cols[3], y, role, 9.0)
        b.text(cols[4], y, meas, 9.0, MUTED)
    b.text(0.3, 0.72, "D1 the stock under the drive · D2 a lifetime clock or label · D3 the stock at ten times after the drive is cut ·\n"
           "D4 repeated readings of one unit's descendants · D5 the stock with influx excluded (closure).", 8.6, MUTED)
    b.text(0.3, 0.25, "The records use m twice: m(x) is the shape of scattered production (C-0002), m the number of copies of a kind "
           "(D-0005).", 8.6, MUTED)
    save(b.fig, "parameters")


# Charts ------------------------------------------------------------------------------------------------

def frame(ax, title, sub):
    for side in ("top", "right"):
        ax.spines[side].set_visible(False)
    ax.grid(True, color="#eaeef2", lw=0.8)
    ax.set_axisbelow(True)
    ax.tick_params(labelsize=9)
    ax.figure.text(0.02, 0.955, title, fontsize=13, weight="bold", color=INK, va="top")
    ax.figure.text(0.02, 0.885, sub, fontsize=9.2, color=MUTED, va="top", linespacing=1.4)


def foot(fig, s):
    fig.text(0.02, 0.025, s, fontsize=8, color=MUTED, va="bottom", linespacing=1.4)


def chart_stock():
    d = DATA["stock_after_cut"]
    tau, cut = d["lifetime"], d["drive_cut_at"]
    fig = plt.figure(figsize=(8.0, 4.8))
    ax = fig.add_axes([0.09, 0.2, 0.76, 0.58])
    frame(ax, "Below the threshold a pattern lasts only while it is supplied",
          "Heritable units in a setting closed to influx. The drive feeds it for three lifetimes and is then cut.\n"
          "Above R = 1 the stock settles where saturation balances the threshold; below, it runs down.")
    ax.axvspan(0, cut / tau, color="#eef4fc", lw=0)
    ax.text(cut / tau / 2, 21.6, "drive on", ha="center", fontsize=8.5, color=MUTED)
    ax.text(cut / tau + 0.15, 21.6, "drive cut", fontsize=8.5, color=MUTED)
    for R, rows in d["series"].items():
        xs = [t / tau for t, _ in rows]
        ys = [n for _, n in rows]
        ax.plot(xs, ys, color=R_COLOUR[R], lw=2)
        ax.text(xs[-1] + 0.15, ys[-1], "R = %s" % R, color=INK, fontsize=9, va="center")
    ax.set_xlim(0, 13)
    ax.set_ylim(0, 23)
    ax.set_xlabel("time, in lifetimes τ")
    ax.set_ylabel("heritable units N")
    foot(fig, "Computed, not measured: the saturating test model of Q-0002 (analysis/q0002/fit_study.py, capacity K = 40, "
         "q = 0.9),\nwith influx set to zero. Near one the run-down and the settling are slow: this is why R = 0.9 and 1.1 "
         "are hard to tell apart (C-0012).")
    save(fig, "stock-after-cut")


def chart_survival():
    d = DATA["founder_survival"]
    fig = plt.figure(figsize=(8.0, 4.8))
    ax = fig.add_axes([0.09, 0.2, 0.86, 0.58])
    frame(ax, "One founder: the chance that its line lasts is 1 − 1/R",
          "Line: the formula. Dots: %d simulated founders at each R, births at R and deaths at 1 per lifetime,\n"
          "far from saturation. Below R = 1 every line dies out." % d["rows"][0]["lines"])
    xs = [1 + i / 100 for i in range(301)]
    ax.plot([0.4, 1.0], [0, 0], color=INK, lw=2)
    ax.plot(xs, [1 - 1 / x for x in xs], color=INK, lw=2, label=r"formula  $\pi=1-1/R$")
    ax.scatter([r["R"] for r in d["rows"]], [r["share"] for r in d["rows"]], s=46, color=ORANGE, zorder=3,
               edgecolor="white", linewidth=1.5, label="simulation")
    ax.axvline(1, color=MUTED, lw=0.8, ls=(0, (2, 2)))
    ax.text(1.03, 0.72, "threshold R = 1", fontsize=8.5, color=MUTED)
    ax.set_xlim(0.4, 4.1)
    ax.set_ylim(-0.03, 0.8)
    ax.set_xlabel("R = r q τ, heritable units one unit makes in its life")
    ax.set_ylabel("share of lines that last")
    ax.legend(frameon=False, fontsize=9, loc="lower right")
    foot(fig, "Synthetic. A line is counted as lasting once it reaches %d units (from there it dies out with probability "
         "$(1/R)^{%d}$);\nat R = 1 a few lines reach that size although every line dies out in the end. Script: "
         "docs/figures/charts/simulate.py, seed %d." % (d["cap"], d["cap"], d["seed"]))
    save(fig, "founder-survival")


def chart_origin():
    d = DATA["origin_probability"]
    fig = plt.figure(figsize=(8.0, 4.8))
    ax = fig.add_axes([0.09, 0.2, 0.76, 0.58])
    frame(ax, "Many founders: the chance that a setting holds a lasting line",
          "Founders arrive at rate F until the drive is cut at %g lifetimes; the setting is read at %g. Lines: $1-e^{-\\Lambda}$.\n"
          "Dots: %d simulated settings each. Above one the chance rises with F; below one it stays small." % (d["t_cut"], d["t_end"], d["sites"]))
    for R, rows in d["series"].items():
        fs = [r["F"] for r in rows]
        lo, hi = fs[0], fs[-1]
        grid = [lo * (hi / lo) ** (i / 200) for i in range(201)]
        lam_per_F = rows[-1]["lambda"] / rows[-1]["F"]
        ax.plot(grid, [1 - math.exp(-lam_per_F * f) for f in grid], color=R_COLOUR[R], lw=2)
        ax.scatter(fs, [r["share"] for r in rows], s=34, color=R_COLOUR[R], edgecolor="white", linewidth=1.3, zorder=3)
        if R in ("2", "1.1"):
            half = math.log(2) / lam_per_F          # F at which the formula gives one half
            left = R == "2"
            ax.text(half * (0.8 if left else 1.25), 0.5 if left else 0.45, "R = %s" % R, fontsize=9, color=INK,
                    va="center", ha="right" if left else "left")
        else:
            ax.text(hi * 1.15, 1 - math.exp(-lam_per_F * hi), "R = %s" % R, fontsize=9, color=INK, va="center")
    ax.set_xscale("log")
    ax.set_xlim(0.002, 7)
    ax.set_ylim(-0.03, 1.05)
    ax.set_xlabel("founders arriving per lifetime, F (log scale)")
    ax.set_ylabel("share of settings with a line at the end")
    foot(fig, "Synthetic: the linear birth–death process with founders arriving at random, where $1-e^{-\\Lambda}$ is exact. "
         "With saturation it is an approximation,\ntested in C-0032. Λ uses the time-varying survival of step 6 of the "
         "derivation. Script: docs/figures/charts/simulate.py, seed %d." % d["seed"])
    save(fig, "origin-probability")


def chart_fidelity():
    d = DATA["fidelity_copies"]
    fig = plt.figure(figsize=(8.0, 4.8))
    ax = fig.add_axes([0.09, 0.2, 0.76, 0.58])
    frame(ax, r"Fidelity by copies:  $q=(1-2^{-m})^{k}$",
          "A unit with k essential kinds and m copies of each splits them at random between two daughters.\n"
          "Lines: the formula. Dots: %d simulated daughters each." % d["daughters"])
    for k, rows in d["series"].items():
        ms = [r["m"] for r in rows]
        grid = [1 + i / 20 for i in range(261)]
        ax.plot(grid, [(1 - 2.0 ** -m) ** int(k) for m in grid], color=K_COLOUR[k], lw=2)
        ax.scatter(ms, [r["share"] for r in rows], s=30, color=K_COLOUR[k], edgecolor="white", linewidth=1.2, zorder=3)
        m75 = -math.log2(1 - 0.75 ** (1 / int(k)))         # where the formula gives q = 0.75
        ax.text(max(m75, 2.0) + 0.3, 0.68, "k = %s" % k, fontsize=9, color=INK, va="center")
    ax.axhline(0.5, color=MUTED, lw=0.8, ls=(0, (2, 2)))
    ax.text(8.6, 0.45, "example: if r τ = 2, R > 1 needs q > 0.5", fontsize=8.5, color=MUTED)
    ax.set_xlim(0.8, 15.5)
    ax.set_ylim(-0.03, 1.05)
    ax.set_xlabel("copies of each kind at division, m")
    ax.set_ylabel("fidelity q, share of viable daughters")
    foot(fig, "Synthetic. Each copy goes to either daughter with probability one half; a daughter is viable if it holds "
         "at least one copy of every kind\n(D-0005). Unregulated copy numbers need up to two more copies per kind. "
         "Script: docs/figures/charts/simulate.py, seed %d." % d["seed"])
    save(fig, "fidelity-copies")


if __name__ == "__main__":
    derivation()
    parameters()
    chart_stock()
    chart_survival()
    chart_origin()
    chart_fidelity()
