# Draft for task T-0002: a proposal to recurrent-abiogenesis

Status: a draft, not sent. Written 2026-12-06 and **revised 2026-12-07**, after versions 0.10 to 0.13 of FORMULA-OF-LIFE changed what it can honestly say. On 2026-12-06 the author asked for it to be filed; opening an issue on another repository was refused by the session's permission rules, so the text is kept here for the author to file:

    gh issue create --repo clickbytes/recurrent-abiogenesis \
      --title "Proposal: an additive production term for the rate model of section 25 (the repair D-0020 deferred)" \
      --body-file docs/proposals/recurrent-abiogenesis-additive-term.md

Remove this heading block before filing. Identifiers written D-0020, D-0008, OC-0003 and section 25 or 27 belong to the sibling projects. Identifiers written C-, D-, I- and Q- followed by four digits, where marked "there", belong to FORMULA-OF-LIFE.

What changed in the revision, so that the author can see it: the term is now stated with its **scope** (first-order production, independent sites) and with what was tested and **not** extended (exchange and influx); the matrix form is stated as the spectral radius, which is what the record says; the "against" list is brought up to date, including a withdrawn claim and its restatement; and the references that pointed at branches and a pull request that no longer describe the state are replaced. Nothing in the proposal's three proposals changed.

---

A proposal from the sibling project [FORMULA-OF-LIFE](https://github.com/clickbytes/FORMULA-OF-LIFE). It changes no record here. Whether to adopt any of it is this project's decision.

## What decision D-0020 left open

Section 25 writes the assisted rate as p₀(1 + S)(1 − C). D-0020 records that this form gives zero whenever p₀ is zero, so it cannot express origins that need the remnants of a biosphere. It also says that a repair is an additive term, and that such a term needs three things:

- its own decision,
- its own falsifier,
- a statement of what the new parameter is measured against.

## The proposed term

FORMULA-OF-LIFE writes one balance for organised material: loss, fresh supply, influx of material that arrives already old, and production of new material by existing material. The threshold for a self-maintaining pattern is R = r·q·τ above one, where r is the production rate, q the fidelity and τ the lifetime.

With several kinds of unit, the threshold is the **spectral radius** of a matrix K (claim C-0027 there). Entry K[i][j] is the number of new units of kind i that one unit of kind j makes over its lifetime. Two kinds that only make each other, with entries 2.0 and 0.8, give 1.26 although neither copies itself; a cycle of four is held back by its weakest link (2, 2, 2 and 0.1 give 0.95).

Biological debris enters as added entries: K = K(abiotic) + K(assisted by debris). That sum can exceed one where K(abiotic) alone cannot. This is the additive form D-0020 describes, and it does not vanish with p₀.

In the terms of section 25:

- p is the supply of candidate compositions that fall above the threshold, times the probability that a founder establishes itself;
- S adds to supply and to the entries of K;
- C adds to loss, which shortens τ.

### Its scope, stated plainly

- **First-order production only.** Every entry of K is per unit, so K describes a linear system. Production that needs several units together, a cooperative network, is nonlinear and is outside it; for that, a single arrival can establish even where the radius is below one, and the probability of reaching the organised state replaces the survival of one founder (decision D-0012 there, after Martínez-Reyes and Turyshev 2026).
- **Independent sites.** The establishment form, a birth–death–immigration process with saturation, was tested on sites that do not exchange material, with no influx (claims C-0032 and C-0033 there). It was then tried with exchange and with influx, and **was not extended** (decision D-0013 there): the share of sites that keep a unit across an ensemble was predicted within 0.019 in all twenty cases, always on the high side (C-0036), but site by site the prediction failed the criterion fixed beforehand in every configuration, including influx with no exchange (C-0037).
- That second failure comes with a caveat that bears on how much weight it carries. The criterion, a bin of predicted probability off by more than 0.05, was met on independent sites by only 0.002, and a later scan on fresh seeds found the form fails it with nothing switched on. So the criterion does not discriminate between forms at this sample size, and D-0013's decision rests on a rule that was fixed before the run and honoured, not on a demonstration that the form is wrong. For this proposal the practical reading is narrow: **S as influx of founders is the part tested least reliably.**

## The three things D-0020 asks for, as proposals

**What the new parameter is measured against**

- Fresh supply is measured against the fresh-structure null of half-life-3 (its decision D-0008).
- Fidelity is measured against passive carry-over, with repeated readings of the same unit (Project LIFE card OC-0003).
- Influx is measured against closure of the vessel (section 27 here).

**A candidate for the same question, not an answer**

A cell assembled from purified non-living components, which feeds, replicates a seven-plasmid genome and divides through five generations (Gaut and others 2026, a preprint, not peer reviewed), is the first system where the supplied inventory of a fully assisted route is counted. It is recorded in FORMULA-OF-LIFE as S-0008 and in this repository as the question Q-053 on the branch `research/synthetic-cell`. It does **not** bound p₀, S or C: every part of it came from a biosphere and the mutation under selection was introduced, which the authors say. What it can supply is a referent for the third item above, the quantity of biosphere-derived organised material that has to be supplied per cycle for a self-maintaining cycle to run, in units a natural setting could also be measured in.

**A falsifier**

Take a graded series of settings, from sterile brine to biofilm. Close each to influx and subtract fresh supply. If the appearance of new units does not rise with the amount of existing organised material, the additive term is refuted.

**A decision**

This is yours to make. The formulation is recorded on the other side as decision D-0002 of FORMULA-OF-LIFE.

## What already counts against it

- **Fit under the wrong model.** A fit study in FORMULA-OF-LIFE simulated a system that saturates and fitted a model that does not. The fit put a system with a true R of 1.1 below the threshold in 99 of 100 replicates (claim C-0011 there). Two later claims on the same question were **withdrawn** there, C-0012 and C-0013, and what stands is C-0034 and C-0035: with a converged fit and independent random streams, five measurements separate R of 0.9 from 1.1 only at about 2 percent noise, and at 5 percent only about 77 to 79 percent of replicates fall on the correct side of one.
- **Closure.** Without closure, R near one is not identifiable (claim C-0009 there). Section 27 here already says the same about influx.
- **No natural measurement.** No entry of K has been measured for pre-life material in a natural setting (claim C-0005 there). A built cell does not change that line.
- **One computed R in the lab's table of materials, and it is one entry of a matrix.** Of 28 materials only the QT45 polymerase ribozyme has an R, 1.8 × 10⁻⁴ for its (+) strand. A strand-copying replicator makes only the other strand, so by the matrix form above its threshold is the geometric mean of the two steps, about 1.0 × 10⁻⁴ with the (−) step from the same claim (C-0027 and C-0028 there; `analysis/q0027/spectral.py`). The cross-replicating ligase pair is the one system in the table whose r is measured and whose q and τ are not, so measuring those two numbers on it would give a first spectral radius from data.

## Where to read more

In FORMULA-OF-LIFE, on `main` (D-0013, C-0036, C-0037 and I-0013 arrive with version 0.13, whose pull request is open; until it merges they are on `version/0.13`):

- The formulation: `HYPOTHESIS.md`, and as equations `docs/formula.md`.
- Its first test: `iterations/I-0001.md`.
- The matrix form and its worked examples: claim C-0027 and `analysis/spark/README.md`.
- What was tested and not extended: `decisions/D-0012.md`, `decisions/D-0013.md`, `iterations/I-0013.md`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
