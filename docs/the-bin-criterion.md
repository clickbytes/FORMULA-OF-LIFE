# The bin criterion does not discriminate, and two diagnoses I could not support

A research note of 2026-12-07, written on `research/independence` while version 0.13.0 was closed and awaiting its merge, and kept in `docs/` because `research_notes/` is excluded from this repository by `.git/info/exclude`. **It records no claims**: records carry an `introduced` version, 0.13.0 is closed, and 0.14 cannot be opened until the merge. What is owed in 0.14 is at the end.

The note began as a finding about independence between units. Testing it refuted most of it within the hour. What survives is narrower and more useful than what I set out with, and the two retractions are kept here because the reasoning is the point.

## The result that holds

`node analysis/q0017/influx_scan.js` → `analysis/q0017/influx_scan.json`. Fresh seeds 9700 and up, 150 seeds, five scenarios, exchange off, influx stepped through 0, 0.005, 0.01, 0.02 and 0.04, binned **per scenario** as C-0037 bins them, counting bins of at least 200 sites.

| Influx | Bins over 0.05 | Worst bin | Gap | Range of gaps |
| --- | --- | --- | --- | --- |
| **0** | **2 of 25** | drying @ 0.6, 763 sites | **+0.065** | −0.010 to +0.065 |
| 0.005 | 1 of 25 | cycles @ 0.6, 258 sites | +0.056 | −0.006 to +0.056 |
| 0.01 | 1 of 25 | cycles @ 0.4, 288 sites | +0.058 | −0.028 to +0.058 |
| 0.02 | 1 of 25 | cycles @ 0.6, 279 sites | +0.059 | −0.010 to +0.059 |
| 0.04 | 0 of 25 | cycles @ 0.2, 550 sites | +0.042 | −0.032 to +0.042 |

**At influx zero — no exchange, no influx, nothing added — the site chain already fails the 0.05 criterion, at 0.065.** The error does not rise with influx; it falls. And it is not one-sided at the bin level: every influx level has underpredicting bins as well as overpredicting ones.

Influx zero with exchange off is the setting of C-0032, where the reported worst bin was 0.048, just inside the criterion. **The first version of this note concluded that 0.048 was a property of those seeds. That was wrong, and the error is instructive.** Three things differ between the two figures, not one: C-0032 computed the chain at **h = 0.05 on a grid of 161 bases with per-site interpolation** (`analysis/q0014/sat_test.js:28-33`), while this scan computes it at **h = 0.25 exactly per site**, and the seeds differ too. Seeds, step size and prediction method all moved, and nothing here separates them.

What the scan does establish, cleanly, is this: **at the step size and method the exchange study itself used — h = 0.25, exact per site — the chain fails the 0.05 bin criterion with nothing switched on.** That comparison is like-for-like against C-0037's 0.068 for influx with no exchange, which used the same step and method (`analysis/q0017/exchange_test.js:19`).

**That confound has now been tested and eliminated.** `node analysis/q0017/step_check.js`, its prediction fixed in the file before it ran, holds the seeds and the simulations fixed and computes the same sites both ways:

| Method | Bins over 0.05 | Worst bin | Gap |
| --- | --- | --- | --- |
| h = 0.25, exact per site (I-0013's) | 2 of 25 | drying @ 0.6, 763 sites | **+0.0648** |
| h = 0.05, 161-base grid, interpolated (C-0032's) | 2 of 25 | cycles @ 0.4, 280 sites | **+0.0647** |

They agree to 0.0001. **Step size and prediction method explain nothing**, so with the two controlled only the seeds are left, and the conclusion this note first drew and then withdrew is restored — now with evidence rather than assertion. The bin error of the site chain moves by about 0.017 between seed sets, which is the whole margin the 0.05 criterion allows.

Part 3 of the step-check's prediction is the one that held, and it was written as the outcome that would restore the first reading. That is the sequence, in full: asserted without controlling the confound; withdrawn when an audit named it; restored when the confound was measured and found to be nothing. The middle step was right to take even though it ended where it began, because the first version had no evidence for the step it took.

The consequence is sharp. The 0.05 bin criterion cannot discriminate between forms at this sample size, because the form it was calibrated on fails it about as often as it passes it. I-0013 decided against the coupled-chain form partly on that criterion. The decision stands by the rule that was fixed before the run, and the rule was the right thing to honour; but **the reason recorded in I-0013 is wrong**, and the question it left open for the author — whether 0.05 is the right threshold — is not optional. It is the first thing to settle, because until it is settled no bin comparison decides anything.

One statement of C-0036 is untouched: the **shares** are within 0.019 and one-sidedly high in all twenty cases. That is a different measurement from the bins and the scan does not bear on it.

## Two diagnoses I could not support

### Retracted: that configuration C's failure was about several lineages on a site

I-0013's *What it opens* says the bin failure sits "where more than one lineage is likely to be present and where a form that treats lineages as independent should break first", and recommends Q-0016 on that basis. That cannot be right for configuration C. `sparkGridChain` iterates only while exchange is on — `for (let it = 0; it < iterations && p.mig > 0; it++)`, `maquette/spark-model.js:412` — so with `mig = 0` configuration C **is** the plain site chain, with no mean field and no coupling of any kind. Whatever fails there is not a coupling.

The scan then refuted my replacement explanation too. I predicted, in the script before running it, that the founder rate drives the error and that it would rise with influx and reach about 0.068 at influx 0.02. It falls with influx, and at influx 0.02 it is 0.059 against the 0.068 configuration C gave on other seeds — a difference inside the seed-to-seed variation above.

So neither explanation holds, and the plain reading is the one left: the site chain has a bin error of roughly 0.05 to 0.065 in its own right, and the seeds move it by about 0.02. Q-0016 may still be worth doing, but **not for the reason I-0013 gives**, and that recommendation should be re-stated in 0.14 rather than inherited.

A first version of the scan pooled all five scenarios into five bins and found no bin over 0.05 anywhere. That was not comparable with C-0037, which bins per scenario; pooling averages the structure away. The error is recorded because the pooled run looked like a clean refutation and was not one.

### Narrowed: the independence reading

The note set out to say that three results share one defect — that units were assumed independent, and each time the ensemble was predicted and the unit missed. Two of the three do not survive.

| Case | What I claimed | What it is |
| --- | --- | --- |
| lineages on one site, C-0033 | independence failure | **stands.** The lineage form treats lineages as independent and the founding time of the lasting lineage is off by 2 to 57 time units. |
| neighbours in a mean field, C-0037 | independence failure | **withdrawn.** The failure is present with no coupling at all; see above. |
| copies at division, Q-0020 | independence failure | **withdrawn.** `analysis/q0020/feeding.py` shows the gap is about the *number of daughters*, not independence between copies. |

What is left is one case, which is not a pattern. The habit it exposed is worth naming even so: each of the three times, the first explanation reached for was "the units are not independent", and twice a closer look found something more mundane. That is a statement about how this project reasons, not about its subject, and it belongs in a decision about method if anywhere.

## The two computations that do hold

### Feeding pins the ratio of replication to growth

`python analysis/q0020/feeding.py`. The law of C-0014 assumes each copy goes to one of **two** daughters with copies restored before the split. The cycle of S-0008 does neither: the feeder vesicles triple the membrane and carry no DNA, and extrusion resets the size, so one cell becomes about three while the genome is replicated only by the cell's own polymerase. With `m(g+1) = f·m(g)/n`:

| Split `n` | Replication `f` the reported 0.30 needs | `f / n` |
| --- | --- | --- |
| 2 | 1.50 | 0.75 |
| 3 | 2.69 | 0.90 |
| 4 | 4.22 | 1.05 |
| 5 | 6.44 | 1.29 |

At a three-way split the observation sits between replication keeping up with growth (×3 → 0.626) and replication merely doubling (×2 → 0.00042), a factor of 1,482 apart. **The data pin the ratio of replication to growth to within about a quarter of unity at every plausible split**: the genome is copied at very nearly, but not quite, the rate at which the compartment is divided, and that small shortfall compounded over five generations is the whole 70 percent loss. One unread number — the fold change in new DNA per generation, which the paper measures by quantitative PCR in its Figure 3a, e and i — would fix `f` and turn this into a prediction.

### The project quotes the wrong R for a two-strand replicator

`python analysis/q0027/spectral.py`. C-0027 says the threshold for several kinds is the spectral radius of the next-generation matrix, and gives two worked examples; the script reproduces both (1.26 and 0.95), so the method is the project's own. A strand-copying replicator makes only the other strand, so `K = [[0, b], [a, 0]]` and the threshold is `sqrt(a·b)`.

- (+) step, the figure C-0028 quotes: 1.8 × 10⁻⁴ (log₁₀ −3.75)
- (−) step, from C-0028's own *Alternative explanation*: 6 × 10⁻⁵ (log₁₀ −4.22)
- **spectral radius, the threshold: 1.04 × 10⁻⁴ (log₁₀ −3.98)**

The quoted figure is 1.73 times the threshold. C-0028's statement is not wrong about what it measured; a single entry of a matrix is standing where the radius belongs. Nothing should be reworded — a new claim carries the radius.

**The zero-row corollary.** A kind that is never made has a zero row, the radius is zero rather than below one, and the system's lifetime is set by dilution of that kind alone, about log₂ of its copies. The cell of S-0008 cannot make ribosomes, which its authors state; protein synthesis is reported to fail after five to ten generations; log₂ gives five generations at 32 copies and ten at 1,000. So a screen that costs nothing: **ask which rows of a candidate's matrix are zero before asking whether R exceeds one.**

### The zero-row screen, run, and it is very short

`data/materials/materials.json` holds 28 materials. **Exactly one carries a computed R**: `QT45-plus`, at log₁₀ −3.75. Every other entry is null, because q or τ was never measured. So there is no screen to run across the table — and the one number in it is the wrong kind, because the table itself carries `QT45-minus`, the (−) strand, as a separate material with no R of its own. The project's single computed threshold is one entry of a two-by-two matrix whose other entry it also lists, unmeasured.

Two things follow. The spectral-radius correction above is not a general sweep but a single arithmetic fix, which makes it cheap. And the system that could give a proper two-kind threshold is already in the table and already named by Q-0015: `ligase-EE`, the cross-replicating ligase pair, whose r is measured as a population doubling of about an hour and whose **q and τ were never measured**. Measuring those two numbers on that one pair would give the project its first spectral radius from data, and Q-0015 asks for a paired measurement on the same system. That raises Q-0015's priority above where I put it an hour ago.

## What is owed in 0.14

1. **A claim carrying both scans**: the site chain's per-scenario bin error with exchange off and influx zero on fresh seeds (0.065, `influx_scan.json`), that it does not rise with influx, and that step size and prediction method account for none of the difference from C-0032 (`step_check.json`, 0.0648 against 0.0647). It is the evidence for item 2.
2. **The author's decision on the 0.05 bin criterion**, raised by I-0013 and now urgent: the form it was calibrated on fails it on other seeds, so it does not discriminate. Either the threshold moves, or the sample per bin grows, or bin agreement stops being a criterion.
3. **A correction of I-0013's recommendation.** Its *What it opens* names several lineages on a site as the mechanism; that is unsupported. Q-0016 keeps its own merits. An iteration record is filled in order and not rewritten, so the correction is a new record that says so.
4. **A claim carrying the spectral radius of QT45** as a two-kind system, citing C-0027 and C-0028. C-0028 keeps its statement and its status.
5. **A task** to read the fold change in new DNA per generation from S-0008, which fixes `f` in the feeding model. It needs a person to open the saved figures.
6. Q-0021 (a capacity that grows) is already recorded and is the model change the feeding computation argues for.
7. A note on Q-0015 that `ligase-EE` is the one system in the materials table that could yield a two-kind threshold, and that it needs q and τ, which the same paired measurement would produce.

Nothing here was filled in the pass that found it.
