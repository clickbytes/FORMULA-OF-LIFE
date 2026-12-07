# FORMULA-OF-LIFE: the hypothesis

**Version:** 0.14.0

**Status:** a research programme, not a confirmed theory. Unpublished and not peer reviewed.

This file holds the current formulation and nothing else: no number that a record holds, no history. A change to the statement below is a decision (`decisions/`) with `formulation: changed`; the version that introduced it shows it in [VERSIONS.md](VERSIONS.md). A new result that leaves the statement unchanged is recorded without that field.

## Statement

Organised material of every kind the lab's projects study, from one-carbon compounds to lineages, obeys one balance: what is present at each organisation rung and age is what was supplied fresh, what arrived already old, and what existing material made, less what was lost (C-0001). The origin of a self-maintaining organisation is the crossing, on some rung and in a setting closed to everything but a named raw material (D-0016), of the threshold R = r·q·τ above one, where r is the rate at which existing units make new ones, q the fidelity with which they keep their state, and τ their lifetime (C-0002, D-0002); for several kinds the threshold is the spectral radius of the next-generation matrix over the kinds made inside, and a kind that is needed and not made inside makes it zero (C-0027, D-0016). Below the threshold a pattern lasts only as long as it is supplied; above it, it keeps itself. How probably a setting holds self-maintaining material by a time T is P(n(T) > 0) for the birth–death–immigration process of its organised units: founders arriving at a rate F(t), each unit making a heritable unit at rate r q g(n) with saturation g(n), and units lost at 1/τ (D-0011, restated with its sources and scope by D-0012; C-0032). For rare founders far from saturation this is 1 − e^(−Λ), with Λ = ∫ F π dt and π the time-varying survival of one founder, 1 − 1/R when the rates are constant; this holds for first-order production, and for cooperative production the probability of reaching the organised state takes the place of π (D-0012). It was tested on independent sites and not extended to exchange between settings or to influx (D-0013), and under a growing capacity it holds for how many sites keep a unit and not for which ones (D-0015).

## What is assumed

- C-0001: the age-structured balance with loss, fresh supply, influx and production by existing material.
- C-0002: production factorises into a rate, a fidelity and a non-inherited part shaped like fresh supply.
- C-0003: the axes on which parameters are counted (organisation rungs, age bins, drives), copied from sibling projects.

## What would refute it

Written on 2026-12-06, before any measurement of a natural setting (D-0002):

- A setting closed to influx of everything but its named raw material (D-0016), with the stock, a lifetime clock, a series after the drive is cut and repeated readings of one unit's descendants measured on the same unit, in which a pattern persists after the drive is cut while the measured R is below one, or decays while R is above one. Since D-0003 (2026-12-07) this counts only where the measured R and its interval exclude one, and the fit behind it carries saturation: near one the five measurements cannot yet decide (C-0029, C-0030). Since D-0010 it applies at the threshold itself when the measurements have at most 2 percent relative noise, with at least 10 readings, a window of at least 12 lifetimes and a converged fit (C-0034).
- A demonstration that R near one cannot be identified even with closure and stock at realistic noise (Q-0002): the formulation would then have no falsifier and would be withdrawn.

## What is meant by the words

- **Rung**: a level of organisation of carbon, from the carbon road of fate-of-carbon (C-0003).
- **Supply** (J): material entering fresh, at age zero; **influx** (I): material that arrives already organised and old.
- **Production by existing material** (β): new material whose making depends on material already present; it includes copying, autocatalysis and rebuilding that keeps history.
- **Raw material** (D-0016): the kinds a claim names as allowed to keep arriving, fresh or old. Every other kind the units need must be made inside. Named by the kinds themselves, with a rung as shorthand for those on it, and named in the prediction before the result.
- **Closure**: a setting from which everything but the named raw material is excluded from a stated moment; it does not remove what was present before (recurrent-abiogenesis section 27).
- **Self-maintaining**: persisting when nothing arrives except the named raw material. A claim that names none is the strict reading, which no cell meets.
- **Fidelity for compositional inheritance** (D-0005): for a unit that inherits composition rather than sequence, q = (1 − 2^−m)^k, the share of daughters holding at least one copy of each of k essential kinds when m copies of each are split at random; measured by counting viable daughters.

## What remains

1. Q-0016: when the lasting lineage was founded, with competition between lineages. It keeps its own merits; the reason I-0013 gave for recommending it does not hold, and no mechanism for the bin failure is named here (see the changelog for 0.13.0).
2. Q-0015: establishment measured in the laboratory by limiting dilution against an independently measured R.
3. Q-0020: whether the generation limit of a fed cell follows from the compositional-fidelity law of C-0014 and C-0015.
4. Q-0010: single vesicles in a transfer, to read the FR2 split directly. It needs laboratory data.
5. Q-0003: which natural setting can carry the measurements on one unit, now at a stated precision (at most 2 percent at 10 readings; 5 percent may do with 20 or more, not yet adopted).
6. Q-0004: additive or multiplicative production, on a graded series.
7. Q-0021: whether growth of a setting lowers the rate at which existing material makes new material by dilution, which the model has no term for (the first branch is answered, D-0015).
