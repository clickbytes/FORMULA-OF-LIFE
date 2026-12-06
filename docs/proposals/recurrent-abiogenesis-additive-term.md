# Draft for task T-0002: a proposal to recurrent-abiogenesis

Status: a draft, not sent. On 2026-12-06 the author asked for it to be filed; opening an issue on another repository was refused by the session's permission rules, so the text is kept here for the author to file:

    gh issue create --repo clickbytes/recurrent-abiogenesis \
      --title "Proposal: an additive production term for the rate model of section 25 (the repair D-0020 deferred)" \
      --body-file docs/proposals/recurrent-abiogenesis-additive-term.md

Remove this heading block before filing. The identifiers D-0020 and D-0008 below belong to the sibling projects, not to this one.

---

A proposal from the sibling project [FORMULA-OF-LIFE](https://github.com/clickbytes/FORMULA-OF-LIFE). It changes no record here. Whether to adopt any of it is this project's decision.

## What decision D-0020 left open

Section 25 writes the assisted rate as p₀(1 + S)(1 − C). D-0020 records that this form gives zero whenever p₀ is zero, so it cannot express origins that need the remnants of a biosphere. It also says that a repair is an additive term, and that such a term needs three things:

- its own decision,
- its own falsifier,
- a statement of what the new parameter is measured against.

## The proposed term

FORMULA-OF-LIFE writes one balance for organised material: loss, fresh supply, influx of material that arrives already old, and production of new material by existing material. The threshold for a self-maintaining pattern is R = r·q·τ above one, where r is the production rate, q the fidelity and τ the lifetime.

With several kinds of unit, R becomes the largest eigenvalue of a matrix K. Entry K[i][j] is the number of new units of kind i that one unit of kind j makes over its lifetime.

Biological debris enters as added entries: K = K(abiotic) + K(assisted by debris). That sum can exceed one where K(abiotic) alone cannot. This is the additive form D-0020 describes, and it does not vanish with p₀.

In the terms of section 25:

- p is the supply of candidate compositions that fall above the threshold, times the probability that a founder establishes itself;
- S adds to supply and to the entries of K;
- C adds to loss, which shortens τ.

## The three things D-0020 asks for, as proposals

**What the new parameter is measured against**

- Fresh supply is measured against the fresh-structure null of half-life-3 (its decision D-0008).
- Fidelity is measured against passive carry-over, with repeated readings of the same unit (Project LIFE card OC-0003).
- Influx is measured against closure of the vessel (section 27 here).

**A falsifier**

Take a graded series of settings, from sterile brine to biofilm. Close each to influx and subtract fresh supply. If the appearance of new units does not rise with the amount of existing organised material, the additive term is refuted.

**A decision**

This is yours to make. The formulation is recorded on the other side as decision D-0002 of FORMULA-OF-LIFE, in [pull request 1](https://github.com/clickbytes/FORMULA-OF-LIFE/pull/1).

## What already counts against it

- **Fit under the wrong model.** A fit study in FORMULA-OF-LIFE (branch `research/q-0002-fit`) simulated a system that saturates and fitted a model that does not. The fit put a system with a true R of 1.1 below the threshold in 99 of 100 replicates. A second run, with saturation in the fitted model, is recorded on the same branch.
- **Closure.** Without closure, R near one is not identifiable (claim C-0009 there). Section 27 here already says the same about influx.
- **No natural measurement.** No entry of K has been measured for pre-life material in a natural setting (claim C-0005 there).

## Where to read more

- Formulation and its first test: `HYPOTHESIS.md` and `iterations/I-0001.md` in FORMULA-OF-LIFE, branch `version/0.1`.
- The matrix form and the link to section 25: `analysis/spark/README.md`, branch `research/spark-threshold`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
