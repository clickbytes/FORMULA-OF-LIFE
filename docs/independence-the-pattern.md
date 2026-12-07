# Where this programme keeps failing: independence between units

A research note of 2026-12-07, written on `research/independence` while version 0.13.0 was closed, and kept in `docs/` because `research_notes/` is excluded from this repository by `.git/info/exclude` and awaiting its merge. **It records no claims**: records carry an `introduced` version, 0.13.0 is closed, and 0.14 cannot be opened until the merge. What is owed in 0.14 is listed at the end. The two computations below are reproducible now.

## The finding

Three times this project has assumed that units act independently of one another. Each time the assumption predicted an **ensemble average** well and the **individual unit** badly, and each failure was in the same direction.

| What was assumed independent | Ensemble | Individual | Where |
| --- | --- | --- | --- |
| lineages on one site | — | founding time of the lasting lineage off by 2 to 57 time units | C-0033, I-0011 |
| neighbours' states, in a mean field | share of sites within **0.019**, all twenty one-sidedly high | 12 of 100 bins over 0.05, worst **0.087**, in every configuration | C-0036, C-0037, I-0013 |
| copies of a kind at division | — | retention predicted **0.979** against **0.30** reported | Q-0020, `analysis/q0020/dilution.py` |

This is one defect with three faces, not three defects. And it lands where it hurts most: **the falsifier of D-0002 is measured on one setting, on one unit.** The formulation's weakest assumption is the one its own test depends on. The three results say the project can predict what a population of settings does and cannot yet predict what one setting does, which is the opposite of what the falsifier needs.

A second thing I-0013 showed, and which belongs with this: the 0.05 bin criterion was met on independent sites at 0.048 (C-0032). A criterion a form passes by 0.002 is not a test of the next form. So the independence failures may have been visible earlier and were not, because the threshold was set where the first form happened to land.

## Two computations that sharpen it

### 1. Feeding explains the retention gap, and pins a ratio

`python analysis/q0020/feeding.py`. The law of C-0014 assumes each copy goes to one of **two** daughters with copies restored before the split. The cycle of S-0008 does neither: the feeder vesicles triple the membrane and carry no DNA, and extrusion resets the size, so one cell becomes about three and the genome is replicated only by the cell's own polymerase. Writing `m(g+1) = f·m(g)/n` for replication `f` and split `n`:

| Split `n` | Replication `f` the observed 0.30 needs | `f / n` |
| --- | --- | --- |
| 2 | 1.50 | 0.75 |
| 3 | 2.69 | 0.90 |
| 4 | 4.22 | 1.05 |
| 5 | 6.44 | 1.29 |

At a three-way split the reported 0.30 sits between replication keeping up with growth (×3 gives 0.626) and replication merely doubling (×2 gives 0.00042) — a factor of 1,482 apart. So **the data pin the ratio of replication to growth to within about a quarter of unity, across every plausible split.** The genome is copied at very nearly, but not quite, the rate at which the compartment is divided, and the small shortfall compounded over five generations is the whole of the 70 percent loss.

That is a prediction waiting for one number: the fold change in new DNA per generation, which the paper measures by quantitative PCR (its Figure 3a, e and i). Reading it fixes `f`, and then the model either holds or does not.

So the reading of Q-0020 that survives is **not** that the law of C-0014 is wrong. It is that the law describes binary fission with copies restored, and neither holds here. The law's assumption of independence between copies is not what failed; its assumption about the *number of daughters* is.

### 2. The project quotes the wrong R for a two-strand replicator

`python analysis/q0027/spectral.py`. C-0027 says that with several kinds the threshold is the spectral radius of the next-generation matrix, and gives two worked examples; the script reproduces both (1.26 and 0.95), so the method here is the project's own.

A strand-copying replicator makes only the other strand, so `K = [[0, b], [a, 0]]` and the threshold is `sqrt(a·b)`, the geometric mean. C-0028 quotes **R = 1.8 × 10⁻⁴** for QT45, which is the (+) step alone, and its own *Alternative explanation* records that the (−) step gives about 6 × 10⁻⁵ and that the two were run as separate reactions. The threshold is therefore:

- (+) step, as quoted: 1.8 × 10⁻⁴ (log₁₀ −3.75)
- (−) step: 6 × 10⁻⁵ (log₁₀ −4.22)
- **spectral radius: 1.04 × 10⁻⁴ (log₁₀ −3.98)**

The quoted figure is **1.73 times the threshold**, 0.24 in log₁₀. C-0028's statement is not wrong about what it measured; it is a single entry of a matrix presented where the radius belongs, and C-0027 is the claim that says so. Nothing in the statement needs rewording, and nothing should be: a new claim carries the radius.

The general warning the script prints is worth keeping: for entries 10 and 0.01, the product is 0.1 and the best step is 10, and both would be read as "above one" by someone looking at either; the threshold is 0.32.

### A corollary: the zero-row screen

If a kind is never made at all, its row is zero, the radius is **zero** rather than merely below one, and the system's lifetime is set by dilution of that kind alone, about log₂ of its copies. The synthetic cell of S-0008 cannot make ribosomes, which its authors state; protein synthesis is reported to fail after five to ten generations; and log₂ gives five generations at 32 copies and ten at 1,000. Consistent, and it suggests a screen that costs nothing: **for any candidate, ask which rows of its matrix are zero before asking whether R exceeds one.** A zero row is fatal and is answered on paper.

## What is owed in 0.14

1. A claim carrying the spectral radius of QT45 as a two-kind system, citing C-0027 and C-0028, with `novelty` honest; C-0028 keeps its statement and its status.
2. A claim, or a decision, on the independence pattern above, resting on C-0033, C-0036, C-0037 and the Q-0020 computation. If a decision: that a form which assumes independence between units must be tested at the unit and not only at the ensemble, and that a criterion met by less than a tenth of its own tolerance is not a test.
3. The author's decision on whether the 0.05 bin criterion stands, raised by I-0013 and not taken.
4. A task to read the fold change in new DNA per generation from S-0008, which fixes `f` and turns the feeding model into a prediction. It needs a person to open the saved figures.
5. Q-0021 (a capacity that grows) is already recorded and is the model change this note's first computation argues for.

Nothing here was filled in the pass that found it.
