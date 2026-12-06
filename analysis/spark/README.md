# Three open points about the threshold, written into the formula

A research thread (branch `research/spark-threshold`), 2026-12-06, at the author's request. It has no records yet. The three points were listed as unknowns after the timeline of entities was read against R = r·q·τ: whether the threshold is crossed on one rung or by cooperation; what the function R(x, E) looks like; and that a distance from the threshold is not a chance. Numbers: `python analysis/spark/extensions.py` writes `results.json`.

## The formula with the three points in it

    rate of sparks  =  ∬ J(x, E) · w(E) · P_est( ρ(K(x, E)) ) dx dE

- **K(x, E)** is the next-generation matrix: K[i][j] is the number of new units of type i that one unit of type j makes over its lifetime, K[i][j] = r_ij · q_ij · τ_j. The threshold is **ρ(K) = 1**, the largest eigenvalue. A single replicator is the 1 × 1 case, where ρ = r·q·τ.
- **Inside each entry**, in logarithms: log r = log k + Σ m_l · log S_l (the stocks S_l of the rungs below, each to its reaction order m_l), log q = L · log p for a copied chain of length L, and τ = 1 / (sum of the loss rates under E).
- **w(E)** is how conditions are spread over microsites; **J** the supply of candidate compositions; **P_est** the probability that one founder leaves a lasting lineage.

## Point 1: one rung or cooperation

The diagonal of K is self-copying; the off-diagonal is one type making another.

| Case | K | ρ |
| --- | --- | --- |
| two self-copiers, each below threshold | diagonal 0.3, 0.3 | 0.30 |
| two types that only make each other | off-diagonal 2.0, 0.8 | 1.26 |
| weak self-copying with weak mutual help | diagonal 0.5, off-diagonal 0.6 | 1.10 |
| cycle of four with one weak link | 2, 2, 2, 0.1 | 0.95 |

So a set of types can be above threshold when none is alone, and a cycle is held back by its weakest link (ρ is the geometric mean around the cycle). The cross-catalytic RNA pair in fate-of-carbon is the off-diagonal case. The question "one rung or several" becomes a measurement: which entries of K are not zero.

**The compartment as the unit.** For inheritance of composition, a daughter keeps the state if it receives at least one copy of each of k essential types; with m copies of each, split at random, q = (1 − 2^−m)^k. With 10 types: 0.001 at one copy each, 0.73 at five, 0.99 at ten. This is a candidate answer to Q-0005: fidelity is set by copy number, and it is measurable by counting.

**Cooperative production.** If making a unit needs two partners, production goes as N² and the threshold is also one of density: below N_c = 1/(a·τ) the stock decays, above it grows. The spark is then a fluctuation: with a mean pool of 2 the chance of 10 at once is 5 × 10⁻⁵; with a mean of 5 it is 3 × 10⁻². Project LIFE's chamber model shows the same switch (feedback of order four: 12 of 12; linear: 0 of 24, all on assumed parameters).

## Point 2: the function R(x, E)

It cannot be written from first principles; in logarithms it is a sum, so a measured gap can be split. For the self-copying ribozyme (45 nucleotides, 94.1 percent per nucleotide, 0.2 percent yield in 72 days, RNA half-life 18.7 hours): log R = −5.7. Fidelity can give back at most 1.2 of that; 4.5 must come from rate and lifetime. The cross-catalytic pair gains 5.8 in rate by joining two ready-made halves, which moves the cost to the stock of the rung below. Each nucleotide of length costs 0.026; each decade of concentration gives one decade per reaction order, so the 3.3 to 3.9 decades between laboratory and environment come off R in the field.

## Point 3: from distance to chance

A distance is a deterministic statement about one system. A chance needs two more things.

- **Spread of conditions.** If log R varies over microsites with spread s around −5.7, the share above threshold is Φ(−5.7/s): 6 × 10⁻⁹ at one decade, 2 × 10⁻³ at two, 3 × 10⁻² at three. The spread is measurable (concentration across pores, gradients, wet–dry cycles) and matters more than the mean.
- **Establishment.** A founder above threshold still dies out by chance: it establishes with probability 1 − 1/R (9 percent at R = 1.1, half at R = 2).

This is the quantity p of recurrent-abiogenesis section 25, built from parts: its "suitable fraction" is the share of sites above threshold, and biological debris enters K as added entries, which is the additive form its decision D0020 asked for (K with debris can exceed one where K without it cannot).

## Limits

The matrices of point 1 are illustrations, not measurements; no entry of K has been measured for pre-life material in nature. The establishment rule and the name "next-generation matrix" are recalled from population theory, not read here. A normal law for log R over sites is an assumption. The compartment rule assumes random, independent partition and equal copy numbers.
