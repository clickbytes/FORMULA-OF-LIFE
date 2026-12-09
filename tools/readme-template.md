# FORMULA-OF-LIFE

![The balance, the threshold, the origin term and fidelity by copies, as equations](docs/figures/formula.svg)

This is a research compendium. What the project knows is held in records, one file each: claims with their evidence and status, open questions with what would close them, decisions, sources with how far each was read, and outstanding work. Evidence is append-only; a claim changes status and is never reworded to earn one; a wrong claim stays, marked as refuted. Every statement below the title is either a fixed description of this form or computed from those records.

## The formula in pictures

![How the balance works: supply feeds a pool, the pool assembles heritable units, units make new units with fidelity q or error copies, everything is lost after its lifetime, and the threshold is R = r q tau](docs/figures/balance.svg)

![The spark in time for one site of a drying pool: R rises and crosses one, founders keep arriving, each keeps itself only with probability pi, and the chance that a lasting lineage has been founded accumulates after the threshold](docs/figures/origin.svg)

The figures are drawn from the model and the saved results by `node analysis/figures/make_figures.js`; the step-by-step account of the formula, and what its tests found, follow below.

## What the project proposes

<!-- statement -->

The full formulation, with what is assumed and what would refute it, is in [`HYPOTHESIS.md`](HYPOTHESIS.md). The same formulation written as equations, symbol by symbol, is in [`docs/formula.md`](docs/formula.md).

## How the formula works

The formula has three parts, each following from the one before it, and a definition of fidelity for units that inherit a mixture.

- **The balance** keeps count of organised material by state and by age: what is there now is what was supplied fresh, what arrived already old, and what existing material made, less what was lost.
- **The threshold** comes from adding up the ages in a setting closed to influx, after the drive is cut. The stock then changes at the rate `(R − 1)/τ`, so `R = r·q·τ`, the number of heritable units one unit makes in its life, decides whether a pattern keeps itself or runs down.
- **The origin term** follows one founder at a time. Its line lasts with probability `π = 1 − 1/R`; founders arrive independently, so the chance that a setting holds at least one lasting line is `1 − e^(−Λ)`, with `Λ = ∫ F π dt`.
- **Fidelity by copies** says what `q` is for a unit that inherits a mixture rather than a sequence: `q = (1 − 2^(−m))^k` for `k` essential kinds with `m` copies of each.

![How the formula is derived, step by step: from the balance to the threshold, and from one founder to the probability of an origin](docs/figures/charts/derivation.svg)

The charts below show the formula at work. Lines are the formulas; dots are simulations with fixed seeds; the first chart is the project's own test model. Every value in them is synthetic and illustrative, not a measurement. They are computed by [`docs/figures/charts/simulate.py`](docs/figures/charts/simulate.py) and drawn by [`make_charts.py`](docs/figures/charts/make_charts.py); a test checks each simulated share against its formula.

### Below the threshold a pattern lasts only while it is supplied

The project's own saturating test model, closed to influx: the drive feeds the setting and is then cut. Above `R = 1` the stock settles where saturation balances the threshold; below, it runs down. Near one both are slow, which is why values of `R` just below and just above one are hard to tell apart.

![The stock of heritable units after the drive is cut, for values of R below and above one](docs/figures/charts/stock-after-cut.svg)

### One founder: the chance that its line lasts

A single unit makes heritable units and dies at random. Below `R = 1` every line dies out; above it the share of lines that last follows `1 − 1/R`.

![The share of founders whose line lasts, against R, with the formula](docs/figures/charts/founder-survival.svg)

### Many founders: the chance that a setting holds a lasting line

Founders arrive at random until the drive is cut, and the setting is read later. Above one the chance rises towards certainty as founders become frequent, following `1 − e^(−Λ)`; below one it stays small, because lines started before the cut die out.

![The share of settings that hold a lasting line, against the rate of founders, for values of R](docs/figures/charts/origin-probability.svg)

### Fidelity by copies

A unit that inherits a mixture keeps its state only if each daughter receives at least one copy of every essential kind. The more kinds, the more copies of each it needs.

![Fidelity against copies per kind, for numbers of essential kinds](docs/figures/charts/fidelity-copies.svg)

### The parameters

Every symbol of the formula: what it is, its unit, its role, and which of the five measurements fixes it.

![The parameters of the formula, with their units, roles and measurements](docs/figures/charts/parameters.svg)

## State

<!-- state -->

## What is happening now

<!-- now -->

## What has been overturned

<!-- overturned -->

## What stands

<!-- standing -->

## What is open, and who has to move it

<!-- open -->

## Recent versions

<!-- versions -->

## The formula, step by step

**First, the balance.** Organised material of each kind is counted by its state x and its age a. It changes by ageing, it is lost at a rate λ, and it arrives in three ways: fresh supply J at age zero, influx I of material that is already organised and old, and production β by material that is already there.

```math
\frac{\partial n}{\partial t} + \frac{\partial n}{\partial a} = -\lambda(x, a, E)\, n + I(x, a, E), \qquad
n(x, 0, t) = J(x, E) + \iint \beta(x \mid x', a', E)\, n(x', a', t)\, dx'\, da'
```

**Second, production by what exists.** A unit makes new units at a rate r. A share q of them inherit its pattern; the rest are copies with errors, which cannot copy themselves.

```math
\beta(x \mid x', a', E) = r(x', E)\, s(a') \left[\, q\, \delta(x - x') + (1 - q)\, m(x) \,\right]
```

**Third, the threshold.** Over its lifetime τ a unit leaves R heritable units. Below one, a pattern lasts only while it is supplied; above one, it keeps itself when the supply is cut and the setting is closed to influx. With several kinds of unit that make each other, R is the largest eigenvalue of the matrix K of offspring per lifetime. For compartments that inherit their composition, q is the chance that a daughter gets at least one copy of each of k essential kinds when each is present m times.

```math
R = r\, q\, \tau, \qquad R = \rho(K) \;\text{for several kinds}, \qquad q = \left(1 - 2^{-m}\right)^{k}
```

**Fourth, the origin term.** The threshold says whether a pattern can keep itself, not how probably one arises. That is the probability that a setting holds self-maintaining units at a time T: its units form a birth–death–immigration process, with founders arriving at a rate F(t), each unit making a heritable unit at rate r q g(n), where g(n) shrinks as the setting fills, and each unit lost after its lifetime.

```math
P_{\text{origin}}(T) = \Pr\left[\, n(T) > 0 \,\right], \qquad
n \to n + 1 \;\text{at}\; F(t) + n\, r\, q\, g(n), \qquad
n \to n - 1 \;\text{at}\; n / \tau, \qquad
g(n) = 1 - \frac{n}{qK}
```

**Fifth, the spark.** When founders are rare and the setting far from full, the origin term becomes a sum of chances. A founder born at time s keeps itself with probability π(s), which depends on the whole future of the rates (Kendall); the expected number of founders that do so is Λ, and the origin has happened by T unless none of them did. With constant rates π is one minus the inverse of R, so the spark lags the threshold: founders must add up before one succeeds.

```math
\pi(s) = \left[\, e^{-\rho(s, T)} + \int_s^T b(u)\, e^{-\rho(s, u)}\, du \,\right]^{-1},\quad
\rho(s, u) = \int_s^u \left(b - d\right) dv,\quad b = r q,\; d = \frac{1}{\tau}
```

```math
\Lambda(T) = \int_0^T F(t)\, \pi(t)\, dt, \qquad
P_{\text{origin}}(T) \approx 1 - e^{-\Lambda(T)}, \qquad
\pi = 1 - \frac{1}{R} \;\text{when the rates are constant}
```

**What its tests found.** The linear form, founders times survival, overpredicted which sites keep a lineage; the missing piece was saturation, and the site as one chain, with saturation, predicted the share on fresh seeds and on capacities never simulated before. Both tests are inside the model that made the data.

![Calibration of the origin term: the linear form failed, the site chain with saturation passed](docs/figures/tested.svg)

**What would refute it.** Close a setting to influx, cut its supply, and measure R on the same units. A pattern that persists while R is below one, or decays while R is above one, refutes the formulation. Telling a value just below one from one just above takes precise readings:

![Share of simulated experiments that place R on the correct side of one, against the number of readings, at three levels of noise](docs/figures/falsifier.svg)

The mathematics of the spark is that of evolutionary rescue and seasonal disease emergence, and supply times establishment has been written for an organised chemical state before; the records say what the project may claim as its own and what it cites. The current state of every statement is in the sections above, computed from the records.

## What to read

| File | What it is |
| --- | --- |
| [`HYPOTHESIS.md`](HYPOTHESIS.md) | the current formulation |
| [`docs/formula.md`](docs/formula.md) | the formulation as equations, with the record behind each |
| [`build/BRIEF.md`](build/BRIEF.md) | the whole state on one page, leading with what was overturned. Start here to review or to resume |
| [`build/paper.md`](build/paper.md) | the paper, assembled from `manuscript/` and the records |
| [`claims/`](claims/README.md) | every claim with its type, status and evidence |
| [`OPEN_QUESTIONS.md`](OPEN_QUESTIONS.md) | where the thinking forks, and what would close each fork |
| [`TODO.md`](TODO.md) | outstanding work |
| [`VERSIONS.md`](VERSIONS.md) | every released version, with its iteration and decision |
| [`CHANGELOG.md`](CHANGELOG.md) | what changed by version, and which way each change cut |

## Reproducing the numbers

Each number is produced by a command listed in the [analysis guide](analysis/README.md). `python research.py context ID` prints one record and what it rests on; `python research.py check ID` runs the tests a claim names as its evidence.

```sh
python init.py              # once per clone: installs the commit gate and validates
python build.py --check     # before a commit
python build.py --test      # before a version
```

Nothing needs installing: the framework runs on the Python standard library. Anyone, human or agent, who changes anything here reads [`AGENTS.md`](AGENTS.md) first. The reasons for the rules are in [`docs/FRAMEWORK.md`](docs/FRAMEWORK.md).

## Citing

[`CITATION.cff`](CITATION.cff). Cite the tag you read, not the branch.

## Licence

Public domain. Everything written for this project (text, data and code) is dedicated to the public domain under [CC0 1.0](LICENSE): no rights are claimed, and anyone may copy, change and use it for any purpose without asking. Third-party material keeps its own licence; it is listed in [`CREDITS.md`](CREDITS.md) and marked file by file in [`REUSE.toml`](REUSE.toml).

If you think I deserve a contribution, please put my name somewhere in credits list. That should warm my heart <3
