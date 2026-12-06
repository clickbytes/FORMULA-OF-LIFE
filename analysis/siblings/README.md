# The equation read from the other side: distant siblings

A research thread (branch `research/siblings-calibration`), opened on 2026-12-06 at the author's suggestion: instead of deriving parameters from the equation, take systems in which self-maintenance already holds and ask what their recorded numbers say about r, q, τ, influx and closure. It has no records yet; identifiers are reserved when it enters a version branch.

**Why distant siblings.** A pair of near-identical organisms in sites isolated for a long time puts three quantities of the equation into one observation: the production rate (doubling time), the fidelity (mutations per generation) and closure (the isolation age). The link is one line: substitutions per site per year = mutations per site per generation ÷ doubling time.

**Case: *Candidatus* Desulforudis audaxviator** (Siberia against South Africa), numbers from the lab's literature note, in `data/siblings_inputs.json` with their reading marks.

| Step | Result |
| --- | --- |
| Published counts with the borrowed rate | reproduces 3.1 million years for the variable regions; 3,200 years for the core as quoted (2 Mbp), against the published 2,800 |
| Core against variable regions | SNP densities differ 966-fold, so no single rate and age fits both |
| Closed for the 20 million years of the water age, at the measured doubling time of 1 to 10 years | 2 to 20 million generations, 6,000 to 60,000 core changes expected, 30 observed: a deficit of 200 to 2,000 |
| Way out 1: influx | the lineages last shared an ancestor 10,000 generations ago, 10 to 100 thousand years at that doubling time |
| Way out 2: slow growth | a doubling time near 2,000 years, against the measured bound of 10 |
| Way out 3: fidelity | copying 200 to 2,000 times more exact than the typical value |
| Steady state in closure (production × lifetime = 1) | 0.07 to 1.4 at 3 km with the protein turnover of 1 to 2 years: not excluded, not tested |

**What this says for the formulation.** The dispute in the literature (dispersal against slow evolution) is the equation's influx term against its fidelity and rate terms, and the measured doubling time already removes the slow-growth way out. It is the same lesson as C-0009, reached from data instead of from the model: without an independent handle on closure, the rest is not identifiable.

**Limits.** The typical mutation rate (0.003 per genome per generation) is recalled, not read. Core sites are under selection, which removes changes: that lowers the deficit by the neutral fraction, a factor of a few, not hundreds. The protein turnover is of planktonic cells in those mines, not shown to be this organism. The inputs are abstract-level or keyword-located passages from the note and were not re-read here.
