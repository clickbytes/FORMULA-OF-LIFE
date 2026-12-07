# The first review of the whole programme

Dated 2026-12-07, written on `research/independence` while version 0.13.0 was closed and its pull request open. AGENTS.md asks that "a review of the whole programme for errors, drift and overclaims comes before every change of the formulation", and says about every third iteration consolidates. **Neither had happened**: this directory held only its README, `proofs/` only its README, and no claim had a status above `computed`. This is therefore the first review, and it is late: the formulation has changed six times.

## What this review is, and is not

- **Not independent.** It was written in the same working session, by the same model, that did much of the work it reviews. It checks what can be checked from the files and the history; it does not replace a reader who has not seen the work. Its findings about the author's own errors are included because they are the most reliable kind of finding here: they were caught, and the evidence is in the commits.
- **What was read:** the 37 claims, 13 decisions, 13 iteration records, the changelog and the version table, and the checks and tests as they stand. **What was not:** whether each iteration's prediction really preceded its result. The iteration template makes the section mandatory and all 13 have it, but that does not show it was written first. Only I-0013 was checked against commit order (the prediction, `b97e010`, precedes the run). The rest is unaudited.
- Every figure below was counted from the files on 2026-12-07.

## The programme in numbers

| | |
| --- | --- |
| Span | 2026-12-03 to 2026-12-07. **Twelve of thirteen versions were released on 2026-12-07.** |
| Formulation changes | **six**: D-0002, D-0003, D-0005, D-0008, D-0010, D-0011. Two were superseded the same day: D-0008 by D-0010, D-0011 by D-0012. |
| Claims | 37: 33 computations, 1 observation, 3 assumptions |
| Status | 27 `computed`, 6 `withdrawn`, 3 `assumed`, 1 `reported`; **none `checked`, `reproduced` or `derived`** |
| Compared with a source | 35 of 37 are `not compared`; only C-0003 and C-0016 are `found` |
| Novelty | 29 of 37 are `unknown` (23 of the 31 not withdrawn) |
| Rests on the two unevidenced assumptions | 31 of 37 name C-0001 or C-0002 in `assumes`; both have empty `evidence` by design |
| Reviews, proofs, open tasks | none, none, none (all four tasks are done) |

## Findings

### 1. One question was answered four times (0.2, 0.8, 0.10, 0.12), and the answer moved each time

Can five designed measurements tell R = 0.9 from R = 1.1? Five of the six withdrawn claims are about this one question. The sequence:

| Version | Claims | Said | Why it was overturned |
| --- | --- | --- | --- |
| 0.2, 0.3 | C-0011, C-0012, C-0013 | against: 68 to 71 percent on the correct side, and a longer window does not help | the optimiser had not converged (found in 0.8) |
| 0.7 | C-0021, C-0022 | against: more readings do not help and at low noise lower the share | the same |
| 0.8 | C-0023, C-0024 | for, at 2 percent noise: 97 to 99 percent with 1,000 iterations and five starts | stands as to the budget; the replicates were then found to share a stream |
| 0.10 | C-0029, C-0030, C-0031 | against at 10 percent noise; at 10 readings only 2 percent reaches 80 percent | C-0031 withdrawn in 0.12: its replicates were drawn from shifted copies of one random stream |
| 0.12 | C-0034, C-0035 | restated with an independent stream per replicate | stands |

Each reversal was found by a **later iteration**, not by a check built in beforehand. The fitting instrument was validated against itself: `simulations/fitcore` agrees with the Python study to 1e-9, which shows the two implement the same algorithm, not that the algorithm is a sound estimator. Nothing compares it with an independent method.

What the current position stands on is narrower than the decision's wording suggests. D-0010 sets the limit at 2 percent noise. The shares there are 0.961 and 0.971 against a bar of 0.80, a wide margin. The exclusion of 5 percent is the fragile half: five independent seeds give 0.772 and 0.794, and C-0035 shows the run-to-run spread is 0.025, more than the binomial error. So **the 2 percent limit is secure and the 5 percent exclusion is a call within noise**.

### 2. Almost everything computed is a test of the model against itself

Of 33 computations, those that touch measured data are C-0018 to C-0020 (the FR2 wells) and the literature-read numbers C-0007, C-0016 and C-0028. All the others simulate the project's own model and then fit or predict it. That is legitimate for asking whether a design could work, and it is what an identifiability study is. It means the programme has shown how it *would* detect a threshold and has not yet detected one. C-0005 says the same about its inventory: no measured production by existing material for pre-life material in a natural setting. The synthetic cell recorded in S-0008 does not change that line, and the gap is wider after it, not narrower.

### 3. The formulation moved faster than its evidence

Six formulation changes in two days, two reversed on the day, with no review before any of them. The rule exists for exactly this. It is not an accusation of bad faith: every decision records its reason and several record what overturned them. It is a statement that the safeguard the project wrote for itself was not applied, and that D-0010's limit and D-0012's restated term both date from the last day.

### 4. Three diagnoses in one day were wrong, and were caught late

All three are in the commits and are recorded here because the pattern, not the instances, is the finding.

- I-0013 blamed the bin failure on several lineages sharing a site. Configuration C has exchange off, so `sparkGridChain` does not iterate there (`maquette/spark-model.js:412`) and there is no coupling to fail. The explanation was in `HYPOTHESIS.md` and the changelog of a closed version before it was found; both were corrected before release.
- The first account of why 0.048 became 0.065 put the difference on the random seeds. A review of the repository pointed out that step size and prediction method had also changed. Both were then controlled (`analysis/q0017/step_check.js`, 0.0648 against 0.0647), and the seeds were found to be the explanation after all. The first version asserted it without the control.
- The next diagnosis offered was that independence between units was the common defect in three failures. Two of the three did not survive: one had no coupling to fail and one was about the number of daughters.

In each case the first explanation reached for was the neat one. That is a habit of the reviewer, not of the subject, and the remedy is procedural: a diagnosis is not written into a record until a test that could have refuted it has been run.

### 5. The 0.05 bin criterion does not discriminate

C-0032 met it at 0.048. On fresh seeds the same form, with nothing switched on, fails it at 0.065, and the spread between seed sets is about 0.017. A criterion a form passes by 0.002 cannot decide between that form and the next. D-0013's decision stands, because the rule was fixed before the run and honoured. Its recorded reason does not. Whether the threshold moves, the sample per bin grows, or bin agreement stops being a criterion is a decision for the author and is the first thing to settle.

### 6. The public face drifted, and the validator could not see it

A withdrawn claim, C-0012, was rendered into two charts shown in the README and cited on the equations page. `tools/check.py` limited its "a cited identifier names a live record" rule to three prose files, so `docs/` and the figure generators were outside it. This branch adds a check, `face`, for exactly that; it fails on the pattern and passes on the repository as it stands. Two further source records are stale or imprecise: S-0006 says reasoning-trail has no remote and no commit, and it now has both; S-0002 pins half-life-3 at a commit that exists only on an unreleased branch, so the inventory behind C-0004 and C-0006 was taken from an iteration in progress. If half-life-3's class count differs between that commit and its release, 504 parameters moves.

### 7. Continuous integration did not run the JavaScript or the C++

Everything behind C-0025 to C-0037, and the whole materials layer, ran only where a developer had Node installed. This branch adds Node to the Linux legs and a job that builds and tests both C++ engines. Windows legs still skip, deliberately, because a byte-for-byte SVG comparison has not been checked against CRLF.

## What stands

- The threshold R = r·q·τ, as an arithmetic statement, and its multi-type form, which is proved on the arithmetic side in `proofs/C-0027.md`.
- The compositional-fidelity law as a one-line consequence of independent binomial splitting (`proofs/C-0014.md`), with the scope that its assumptions are model assumptions.
- The identifiability result that closure is needed (C-0009) and that a stock counting error copies separates r from q (C-0010): both are structural and were not among the reversals.
- The 2 percent limit of D-0010.
- That the saturating site chain predicts the **share** of sites that keep a unit across an ensemble, within 0.019 under exchange and influx (C-0036).

## Recommendations

In the order I would take them. Items 1 to 3 are records and wait for 0.14, which cannot be opened until the pull request for 0.13 is merged.

1. **Settle the bin criterion** (the author's decision), then claim the two scans that bear on it.
2. **Consolidate.** Search the literature for the 23 live claims whose novelty is `unknown`, recording the queries; compare the two sources read at full text or extract with the claims that cite them; move `computed` claims to `checked` where an independent implementation exists (`sparkcore` for the spark chain, now pinned to the JavaScript chain) and to `derived` where a proof exists (C-0014 and C-0027).
3. **Re-pin S-0002 and annotate S-0006.**
4. **Validate the fitter against an independent method** before the 5 percent exclusion is relied on. A profile-likelihood interval on one replicate would be enough to start.
5. **Run this review again** at the next consolidation, by a reader who has not done the work.
