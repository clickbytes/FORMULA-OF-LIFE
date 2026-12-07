# FORMULA-OF-LIFE

![The balance, the threshold, the origin term and fidelity by copies, as equations](docs/figures/formula.svg)

This is a research compendium. What the project knows is held in records, one file each: claims with their evidence and status, open questions with what would close them, decisions, sources with how far each was read, and outstanding work. Evidence is append-only; a claim changes status and is never reworded to earn one; a wrong claim stays, marked as refuted. Every statement below the title is either a fixed description of this form or computed from those records.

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

## Citing and licence

[`CITATION.cff`](CITATION.cff). Cite the tag you read, not the branch. Text and code are under open licences; both texts are in [`LICENSES/`](LICENSES/).
