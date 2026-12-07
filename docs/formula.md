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

The boundary, as D-0013 tested it: the term is **not** extended to exchange between sites or to influx. With exchange and influx switched on, the grid of coupled chains predicts the share of sites that keep a unit within 0.019 in all twenty cases and always on the high side (C-0036), but site by site it fails the 0.05 criterion in every configuration (C-0037). So what the term may be said to predict is how many sites hold a unit across an ensemble, not which sites do, and the criterion itself was later found not to discriminate between forms at this sample size: see [`the-bin-criterion.md`](the-bin-criterion.md).

## 5. Fidelity for compositional inheritance (D-0005)

For a unit that inherits composition rather than sequence, with $k$ essential kinds and $m$ copies of each split at random at division,

```math
q = \bigl(1 - 2^{-m}\bigr)^{k},
```

the share of daughters holding at least one copy of each kind: one kind is lost by a daughter with probability $2^{-m}$, and the $k$ kinds are split independently. It is measured by counting viable daughters, not by sequencing; unregulated copy numbers need up to two more copies per kind.

## 6. The derivation, the parameters and the formula at work

The figures in this section are drawn by [`figures/charts/make_charts.py`](figures/charts/make_charts.py) from the numbers that [`figures/charts/simulate.py`](figures/charts/simulate.py) computes with fixed seeds; [`tests/test_charts.py`](../tests/test_charts.py) regenerates the numbers and checks every simulated share against its formula, within four binomial standard errors. Every value is synthetic and illustrative: nothing in these figures is a measurement.

### The derivation, step by step

<p align="center"><img src="figures/charts/derivation.svg" width="100%" alt="How the formula is derived, step by step"></p>

Steps 1 and 2 are the assumptions C-0001 and C-0002. Step 3 closes the setting ($I = 0$), cuts the drive ($J = 0$), takes loss constant ($\lambda = 1/\tau$) and production independent of age ($s = 1$, as in the test model of I-0001), and integrates over age: the age term contributes only what enters at age zero, so

```math
\frac{dN}{dt} = n(x,0,t) - \frac{N}{\tau} = r\,q\,N - \frac{N}{\tau} = \frac{R-1}{\tau}\,N, \qquad R = r\,q\,\tau .
```

When production depends on age, the same count gives the net reproductive number of demography, $R = r\,q\int_0^\infty s(a)\,e^{-a/\tau}\,da$, which is $r q \tau$ when $s = 1$. With saturation $g = 1 - n/K$ the stock settles where $g = 1/R$, at $n^* = K(1 - 1/R)$; in the test model of Q-0002 the saturation counts the copies with errors too, so the heritable part settles at $q K (1 - 1/R)$, which is 18 units at $R = 2$, $q = 0.9$, $K = 40$ (first chart below).

Steps 5 to 7 are the origin term of D-0012. In step 5 the extinction probability $e$ of one founder's line satisfies $R e^2 - (R+1) e + 1 = 0$, whose roots are $1/R$ and $1$; the line dies out with the smaller one. Step 6 is the same line at a finite time (Kendall 1948), in units where births run at $R/\tau$ and deaths at $1/\tau$:

```math
p(s) = \frac{R-1}{R - e^{-(R-1)\,s/\tau}} \;\xrightarrow{\;s\to\infty\;}\; 1 - \frac{1}{R}.
```

### The parameters

<p align="center"><img src="figures/charts/parameters.svg" width="100%" alt="The parameters of the formula, with their units, roles and measurements"></p>

D1 to D5 are the five measurements of I-0001. Which of them identify $r$, $q$ and $\tau$, and how well near $R = 1$, is in C-0008, C-0009, C-0010, C-0011, C-0034 and C-0035; the earlier C-0012 and C-0013 on the same question are withdrawn.

### Below the threshold a pattern lasts only while it is supplied

<p align="center"><img src="figures/charts/stock-after-cut.svg" width="90%" alt="The stock of heritable units after the drive is cut"></p>

The saturating test model of Q-0002 ([`analysis/q0002/fit_study.py`](../analysis/q0002/fit_study.py), $K = 40$, $q = 0.9$, $\tau = 10$), closed to influx, with the drive on for three lifetimes and then cut, at the four values of $R$ used in I-0001. At $R = 0.5$ the stock runs down to almost nothing within ten lifetimes; at $R = 2$ it settles at 18 units. At $R = 0.9$ and $1.1$ both curves still fall ten lifetimes after the cut, one towards zero and the other towards a small plateau: near one the two are slow to tell apart, which is what C-0034 measures for the fits, restating the withdrawn C-0012 on independent random streams.

### One founder: the chance that its line lasts

<p align="center"><img src="figures/charts/founder-survival.svg" width="90%" alt="The share of founders whose line lasts, against R"></p>

4,000 founders at each of eleven values of $R$, each line run as a walk of births and deaths until it dies out or reaches 200 units. No line lasts below $R = 1$; above it the shares follow $1 - 1/R$. At $R = 1$ a few lines reach 200 units (one in 200 is expected), although every line dies out in the end.

### Many founders: the chance that a setting holds a lasting line

<p align="center"><img src="figures/charts/origin-probability.svg" width="90%" alt="The share of settings that hold a lasting line, against the rate of founders"></p>

1,000 settings at each rate of founders $F$, with the timing of C-0032: founders arrive at random until the drive is cut at 20 lifetimes, and the setting is read at 30. For this linear process $1 - e^{-\Lambda}$, with $\Lambda$ built from $p(s)$ of step 6, is exact, and the dots follow it. Above one the chance rises to one as founders become frequent; at $R = 0.5$ it stays near zero, because lines started before the cut have died by the reading. At $R = 0.9$ it is not zero: within a finite window, lines that are dying out are still present. With saturation the formula is an approximation, tested in C-0032.

### Fidelity by copies

<p align="center"><img src="figures/charts/fidelity-copies.svg" width="90%" alt="Fidelity against copies per kind"></p>

2,000 daughters at each number of copies $m$, every copy sent to one daughter or the other with probability one half. The more essential kinds a unit has, the more copies of each it needs: about 4 for $k = 10$ and 7 for $k = 100$ to keep half its daughters viable. The dashed line is an example of how fidelity enters the threshold: if $r\tau = 2$, then $R = r q \tau > 1$ needs $q > 0.5$.

## Records

[C-0001](../claims/C-0001.md) · [C-0002](../claims/C-0002.md) · [C-0003](../claims/C-0003.md) · [C-0032](../claims/C-0032.md) · [C-0036](../claims/C-0036.md) · [C-0037](../claims/C-0037.md) · [D-0002](../decisions/D-0002.md) · [D-0005](../decisions/D-0005.md) · [D-0011](../decisions/D-0011.md) · [D-0012](../decisions/D-0012.md) · [D-0013](../decisions/D-0013.md)
