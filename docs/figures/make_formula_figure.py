"""Draw docs/figures/formula.svg: the formulation of HYPOTHESIS.md as one figure.

The equations are those of C-0001, C-0002, D-0002, D-0005 and D-0012, typeset with
matplotlib's mathtext (Computer Modern). The two small curves are computed from the
formulas themselves (a linear model with illustrative values of R); they are schematic
and display no data. The symbols are explained in docs/formula.md.

    python docs/figures/make_formula_figure.py      # needs matplotlib
"""
import math
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402
from matplotlib.patches import FancyBboxPatch  # noqa: E402

OUT = Path(__file__).with_name("formula.svg")

INK, MUTED, RULE, CARD = "#1f2328", "#57606a", "#d0d7de", "#f6f8fa"
BELOW, AT, ABOVE = "#2a6fdb", "#8c959f", "#d4720b"   # R < 1, R = 1, R > 1

plt.rcParams.update({"mathtext.fontset": "cm", "font.family": "DejaVu Sans", "svg.fonttype": "path",
                     "svg.hashsalt": "formula-of-life", "axes.linewidth": 0.8})

W, H = 12.0, 6.6
fig = plt.figure(figsize=(W, H))
bg = fig.add_axes([0, 0, 1, 1])
bg.set_xlim(0, W)
bg.set_ylim(0, H)
bg.axis("off")


def card(x, y, w, h, title, ref):
    bg.add_patch(FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0,rounding_size=0.12", fc=CARD, ec=RULE, lw=1))
    bg.text(x + 0.18, y + h - 0.3, title, fontsize=12.5, weight="bold", color=INK, va="center")
    bg.text(x + w - 0.18, y + h - 0.3, ref, fontsize=9, color=MUTED, va="center", ha="right")


def eq(x, y, s, size=15):
    bg.text(x, y, s, fontsize=size, color=INK, va="center")


def note(x, y, s, size=9.0):
    bg.text(x, y, s, fontsize=size, color=MUTED, va="center", linespacing=1.5)


def small_axes(x, y, w, h):
    ax = fig.add_axes([x / W, y / H, w / W, h / H])
    for side in ("top", "right"):
        ax.spines[side].set_visible(False)
    ax.patch.set_alpha(0)
    ax.set_yticks([])
    return ax


# Title
bg.text(0.3, H - 0.42, "FORMULA-OF-LIFE", fontsize=21, weight="bold", color=INK, va="center")
bg.text(0.3, H - 0.82, "One balance for organised material, a threshold for keeping itself, "
        "and the probability of getting there", fontsize=11.5, color=MUTED, va="center")

# 1. The balance (C-0001, C-0002)
x0, y0, w0, h0 = 0.3, 2.55, 6.1, 3.0
card(x0, y0, w0, h0, "1  The balance", "C-0001, C-0002 (assumed)")
eq(x0 + 0.25, y0 + 2.1, r"$\frac{\partial n}{\partial t}+\frac{\partial n}{\partial a}=-\lambda(x,a,E)\,n+I(x,a,E)$", 18)
eq(x0 + 0.25, y0 + 1.5, r"$n(x,0,t)=J(x,E)+\iint\beta(x\,|\,x',a',E)\;n(x',a',t)\;dx'\,da'$", 14)
eq(x0 + 0.25, y0 + 0.98, r"$\beta(x\,|\,x',a',E)=r(x',E)\;s(a')\;[\,q(x')\,\delta(x-x')+(1-q(x'))\,m(x)\,]$", 13)
note(x0 + 0.25, y0 + 0.4, "n  material of organisation state x and age a        J  fresh supply, at age zero\n"
     "I  influx, arriving already old        λ  loss        β  made by existing material", 8.6)

# 2. The threshold (D-0002)
x1, y1, w1, h1 = 6.6, 2.55, 5.1, 3.0
card(x1, y1, w1, h1, "2  The threshold", "D-0002")
eq(x1 + 0.25, y1 + 2.15, r"$R=r\,q\,\tau\;>\;1$", 20)
note(x1 + 0.25, y1 + 1.4, "r  rate of making new units\nq  fidelity: share keeping the state\nτ  lifetime of a unit", 9.5)
note(x1 + 0.25, y1 + 0.5, "below one: lasts only while supplied\nabove one: keeps itself", 9)
ax = small_axes(x1 + 2.85, y1 + 0.4, 1.95, 2.0)
ts = [i / 50 for i in range(151)]
for R, c in ((0.6, BELOW), (1.0, AT), (1.4, ABOVE)):
    ax.plot(ts, [math.exp((R - 1) * t) for t in ts], color=c, lw=2)
    ax.text(3.05, math.exp((R - 1) * 3), "R = 1" if R == 1 else "R = %.1f" % R, color=c, fontsize=8, va="center")
ax.set_xlim(0, 4.0)
ax.set_ylim(0, 3.6)
ax.set_xticks([])
ax.set_xlabel("lifetimes after the drive is cut", fontsize=7.5, color=MUTED, labelpad=2)
ax.set_ylabel("stock", fontsize=7.5, color=MUTED, labelpad=2)

# 3. The origin term (D-0011, D-0012, C-0032)
x2, y2, w2, h2 = 0.3, 0.55, 7.4, 1.8
card(x2, y2, w2, h2, "3  The origin term", "D-0011, D-0012, C-0032")
eq(x2 + 0.25, y2 + 1.0, r"$P(n(T)>0)\;\approx\;1-e^{-\Lambda},\qquad\Lambda=\int_0^{T}F(t)\,\pi(t)\,dt$", 15)
eq(x2 + 0.25, y2 + 0.38, r"$\pi=1-\frac{1}{R}$", 14)
note(x2 + 1.75, y2 + 0.38, "F  founders arriving     π  survival of one founder\n"
     "rare founders, far from saturation, constant rates;\n"
     "first-order production, independent sites (D-0012, D-0013)", 8.0)
ax2 = small_axes(x2 + w2 - 1.45, y2 + 0.32, 1.25, 0.95)
Rs = [0.5 + i / 100 for i in range(301)]
ax2.plot([R for R in Rs if R <= 1], [0.0 for R in Rs if R <= 1], color=BELOW, lw=2)
ax2.plot([R for R in Rs if R >= 1], [1 - 1 / R for R in Rs if R >= 1], color=ABOVE, lw=2)
ax2.axvline(1, color=AT, lw=0.8, ls=(0, (2, 2)))
ax2.set_xlim(0.5, 3.5)
ax2.set_ylim(-0.05, 0.75)
ax2.set_xticks([1])
ax2.set_xticklabels(["R = 1"], fontsize=7, color=MUTED)
ax2.set_ylabel("π", fontsize=8, color=MUTED, labelpad=2, rotation=0, va="center")

# 4. Compositional fidelity (D-0005)
x3, y3, w3, h3 = 7.9, 0.55, 3.8, 1.8
card(x3, y3, w3, h3, "4  Fidelity by copies", "D-0005")
eq(x3 + 0.25, y3 + 1.0, r"$q=(1-2^{-m})^{k}$", 17)
note(x3 + 0.25, y3 + 0.38, "k essential kinds, m copies of each,\nsplit at random at division", 8.6)

note(0.3, 0.22, "A research programme, not peer reviewed. The curves are computed from the formulas with illustrative "
     "values of R and display no data. Symbols and sources: docs/formula.md", 8.4)

fig.savefig(OUT, format="svg", metadata={"Date": None, "Creator": None})
print("wrote", OUT)
