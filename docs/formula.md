# The formula in mathematical notation

<p align="center"><img src="figures/formula.svg" width="100%" alt="The balance, the threshold, the origin term and fidelity by copies, as equations"></p>

This page writes the formulation of [`HYPOTHESIS.md`](../HYPOTHESIS.md) as equations, one block per part, each with the record it comes from. It adds nothing to the records: where this page and a record differ, the record holds. The figure above is drawn by [`figures/make_formula_figure.py`](figures/make_formula_figure.py); its two small curves are computed from the formulas with illustrative values of R and display no data.

## 1. The balance (C-0001, assumed)

Organised material of organisation state $x$ and age $a$ at time $t$, $n(x,a,t)$, obeys

```math
\frac{\partial n}{\partial t} + \frac{\partial n}{\partial a} = -\lambda(x,a,E)\,n + I(x,a,E),
```

```math
n(x,0,t) = J(x,E) + \iint \beta(x \mid x',a',E)\; n(x',a',t)\; dx'\,da'.
```

| Symbol | Meaning |
| --- | --- |
| $x$ | organisation state: a rung of the carbon road (C-0003) |
| $a$ | age of the material |
| $E$ | external drives |
| $\lambda$ | loss |
| $I$ | influx: material that arrives already organised and old |
| $J$ | fresh supply, entering at age zero |
| $\beta$ | production of new material by material already present |

The first line moves material along in age and removes what is lost; the second says that new material (age zero) is either fresh supply or made by what is already there.

## 2. Production by existing material (C-0002, assumed)

```math
\beta(x \mid x',a',E) = r(x',E)\; s(a')\; \bigl[\, q(x')\,\delta(x-x') + \bigl(1-q(x')\bigr)\, m(x) \,\bigr]
```

Material of state $x'$ makes new material at rate $r$, weighted by its survival $s$ to age $a'$. A share $q$, the fidelity, keeps the parent's state ($\delta$); the rest is scattered with the shape $m$ of fresh, non-inherited production.

## 3. The threshold (D-0002)

```math
R = r\,q\,\tau, \qquad R > 1 \;\Longleftrightarrow\; \text{self-maintaining}
```

$r$ is the rate at which existing units make new ones, $q$ the fidelity, $\tau$ the lifetime. $R$ is the number of heritable units one unit makes in its lifetime. In a setting closed to influx, after the drive is cut, a pattern with $R < 1$ lasts only as long as it is supplied, and one with $R > 1$ keeps itself. The falsifier, and how far the five measurements can tell $R$ just below one from just above it, are in [`HYPOTHESIS.md`](../HYPOTHESIS.md#what-would-refute-it).

## 4. The origin term (D-0011, restated by D-0012; C-0032)

How probably a setting holds self-maintaining material by a time $T$ is

```math
P_T = P\bigl(n(T) > 0\bigr)
```

for the birth–death–immigration process of its organised units: founders arrive at a rate $F(t)$, each unit makes a heritable unit at rate $r\,q\,g(n)$ with saturation $g(n)$, and units are lost at rate $1/\tau$. For rare founders far from saturation this reduces to

```math
P_T \approx 1 - e^{-\Lambda}, \qquad \Lambda = \int_0^{T} F(t)\,\pi(t)\,dt,
```

where $\pi(t)$ is the time-varying survival of a single founder (Kendall 1948). With constant rates,

```math
\pi = 1 - \frac{1}{R} \quad (R > 1), \qquad \pi = 0 \quad (R \le 1).
```

Why: far from saturation one unit gives birth at rate $b = r q$ and dies at rate $d = 1/\tau$; in this linear birth–death process a single founder's line dies out with probability $d/b = 1/R$ when $b > d$, and surely otherwise. Each founder that arrives is an independent trial, so the number of lines that last is Poisson with mean $\Lambda$, and $1 - e^{-\Lambda}$ is the chance that at least one does.

Scope, as D-0012 states it: this holds for first-order production. For cooperative production a single arrival can establish even when $R$ is below one, and the probability of reaching the organised state takes the place of $\pi$. What is already published and cited, and what is possibly new, is listed in D-0012.

## 5. Fidelity for compositional inheritance (D-0005)

For a unit that inherits composition rather than sequence, with $k$ essential kinds and $m$ copies of each split at random at division,

```math
q = \bigl(1 - 2^{-m}\bigr)^{k},
```

the share of daughters holding at least one copy of each kind: one kind is lost by a daughter with probability $2^{-m}$, and the $k$ kinds are split independently. It is measured by counting viable daughters, not by sequencing; unregulated copy numbers need up to two more copies per kind.

## Records

[C-0001](../claims/C-0001.md) · [C-0002](../claims/C-0002.md) · [C-0003](../claims/C-0003.md) · [C-0032](../claims/C-0032.md) · [D-0002](../decisions/D-0002.md) · [D-0005](../decisions/D-0005.md) · [D-0011](../decisions/D-0011.md) · [D-0012](../decisions/D-0012.md)
