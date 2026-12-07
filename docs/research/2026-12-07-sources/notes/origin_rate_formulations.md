# Existing quantitative formulations of the rate / probability of the origin of life, how they relate to FORMULA-OF-LIFE (R = r·q·τ; σ(t) = F(t)·π(t), Λ = ∫σ dt, P = 1 − e^{−Λ}), and experimental designs for measuring their terms

Scope note. The proposal has two parts.
(1) A balance equation for organised matter: fresh supply, loss, influx of already-organised material, and production by existing material. Its threshold is R = r·q·τ, or the spectral radius of a next-generation matrix when there are several kinds.
(2) A "spark function" σ(t) = F(t)·π(t), where F is the rate at which founders appear and π(t) is the probability that a founder's lineage establishes (Kendall 1948 birth–death with time-varying rates; with constant rates π = 1 − 1/R). Then Λ = ∫σ dt and P(origin by T) = 1 − e^{−Λ}.

The notes are grouped by question. The comparison table and the novelty verdict are in the last section.

Notation clash to watch: Jeancolas et al. 2020 and King 1977 use "R" for *reactant concentration*. Spiegel & Turner and Kipping use "λ" for the planetary abiogenesis rate. Jain & Krishna use "λ1" for a Perron–Frobenius eigenvalue.

---

## 1. Planetary-scale / astrobiological rate formulations (Scharf & Cronin 2016; Spiegel & Turner 2012; Lineweaver & Davis 2002; Chen & Kipping 2018; Kipping 2020, 2025; related)

### Takeaway
The structure "P(origin by t) = 1 − e^{−λ(t − t_min)}" is long established (Spiegel & Turner 2012, used by Scharf & Cronin, Chen & Kipping and Kipping). Scharf & Cronin also factor λ into supply × per-unit probability: λ = N_b·(1/⟨n_o⟩)·f_c·P_a. None of these papers splits P_a or λ into "founder appearance × establishment probability". Scharf & Cronin explicitly *mention* that the count of origins "could also depend on a survival or failure rate", but they do not formalise it. That gap is exactly where the proposal's π(t) sits.

### Cited Findings
- **Scharf & Cronin 2016, PNAS 113(29):8127–8132, Eq. 1** (verbatim structure): "⟨N_abiogenesis(t)⟩ = N_b · (1/⟨n_o⟩) · f_c · P_a · t". This is "the mean expected number of a planet's abiogenesis (or origin) events, in time t". The authors add that "This treatment also assumes for simplicity that abiogenesis behaves as a Poisson process" — [Scharf & Cronin PDF](https://www.chem.gla.ac.uk/cronin/images/pubs/ScharfPNAS.pdf)
- Term definitions (Scharf & Cronin), with Table 1 values for Earth — [Scharf & Cronin PDF](https://www.chem.gla.ac.uk/cronin/images/pubs/ScharfPNAS.pdf):
  - N_b = "Number of Potential Building Blocks": ~10^49, the atoms in Earth's crust + ocean + atmosphere.
  - ⟨n_o⟩ = "Mean Number of Building Blocks per 'Organism,' or Biochemically Significant System": ~10^11, the atoms in a bacterium (dry weight).
  - f_c = "Fractional Availability of Building Blocks During Time t": ~10^−14, the ratio of biomass to the mass of crust + ocean + atmosphere.
  - P_a = "Probability of Assembly per Unit Time … per set of suitable building blocks": ~10^−36 if λ = 10^−3 per Gyr, ~10^−30 if λ = 10^3 per Gyr, and "P_a < 10^−33 being broadly compatible with the specific case of the Earth".
- Scharf & Cronin call P_a a deliberate catch-all: "We purposefully treat Pa as a catchall that circumvents the need to go into the (unknown) mechanical details." An event may be localised (in a vesicle) or "a nonlocalized, sequential series of assembly steps … that lead directly and irreversibly to an evolvable system" — [Scharf & Cronin PDF](https://www.chem.gla.ac.uk/cronin/images/pubs/ScharfPNAS.pdf)
- **Eq. 2**: "λ = N_b · (1/⟨n_o⟩) · f_c · P_a". **Eq. 3**: P(N_abiogenesis, λ) = e^{−λ(t − t_min)} {λ(t − t_min)}^{N}/N!, with t_min ≈ 0.5 Gyr after Spiegel & Turner. They cite a Bayesian range of "10^−3 ≤ λ ≤ 10^3 Gyr^−1 … with a 12% chance that λ < 1 Gyr^−1, assuming an uninformative logarithmic prior" — [Scharf & Cronin PDF](https://www.chem.gla.ac.uk/cronin/images/pubs/ScharfPNAS.pdf)
- **Eq. 4–5 (supply depletion by existing life)**: f_c = f_p·f_a·f_e·(1 − f_l), with f_l = N_l⟨n_o⟩/N_b. Here N_l is "the number of existing 'organisms' at time t that are sequestering building blocks away from abiogenesis events" — [Scharf & Cronin PDF](https://www.chem.gla.ac.uk/cronin/images/pubs/ScharfPNAS.pdf)
- **Eq. 6 (influx/exchange between planets)**: P_a′ = P_a·E^n, where E is the amplification per impact-ejecta exchange and n the number of exchanges. Even with E ∼ 2 and n ∼ 100, "Pa′ ∼ 10^30 Pa" — [Scharf & Cronin PDF](https://www.chem.gla.ac.uk/cronin/images/pubs/ScharfPNAS.pdf)
- **Survival is flagged but not formalised (key for novelty)**: "The final Nabiogenesis after time t could also depend on a survival or failure rate. Similar to our above evaluation of Eq. 1, Pa could be larger but balanced by a probability of extinction attributable to molecular fragility, system fragility, competition, or just a steady rate of random failure." Elsewhere: "there could be many independent abiogenesis events that undergo rapid selection competition, or simple chemical failure, thereby winnowing the population to a single progenitor" — [Scharf & Cronin PDF](https://www.chem.gla.ac.uk/cronin/images/pubs/ScharfPNAS.pdf)
- **Measurability (Scharf & Cronin)**: "Critically, Pa could, in principle, be determined 'in vitro (or conceivably 'in silico'), whereas λ is unlikely to be determined ab initio". Also: "if experiments investigating potential prebiotic chemical networks succeed in enabling the emergence of just one functioning, evolvable chemical system, empirical constraints could be made on both Pa and ⟨no⟩" — [Scharf & Cronin PDF](https://www.chem.gla.ac.uk/cronin/images/pubs/ScharfPNAS.pdf)
- They also call Eq. 1 "not meant to be genuinely predictive, nor complete", and note "Pa is unlikely to be a single, time-independent variable" — [Scharf & Cronin PDF](https://www.chem.gla.ac.uk/cronin/images/pubs/ScharfPNAS.pdf)
- **Spiegel & Turner 2012, PNAS 109:395** ("Bayesian analysis of the astrobiological implications of life's early emergence on Earth"). They model abiogenesis as a Poisson process, with P = 1 − e^{−λ(t − t_min)} as reproduced in Scharf & Cronin Eq. 3. They find that "the choice of Bayesian prior … for the abiogenesis probability parameter has a dominant influence on the computed posterior probability", and that the evidence is "consistent with an arbitrarily low intrinsic probability … of abiogenesis for plausible uninformative priors". A second independent origin would be much stronger evidence — [arXiv 1107.3835 abstract](https://arxiv.org/abs/1107.3835)
- **Lineweaver & Davis 2002, Astrobiology 2:293–304**: from the rapidity of life's appearance, "the probability of biogenesis (q)" is > 13% at 95% confidence for Earth-like planets older than ~1 Gyr. The v1 preprint said > 33%; the published version says 13%. The argument requires that rapid biogenesis is not a selection-effect prerequisite for our existence — [arXiv astro-ph/0205014](https://arxiv.org/abs/astro-ph/0205014); [ANU portal](https://researchportalplus.anu.edu.au/en/publications/does-the-rapid-appearance-of-life-on-earth-suggest-that-life-is-c/)
- **Chen & Kipping 2018, Astrobiology 18(12)** ("On the Rate of Abiogenesis from a Bayesian Informatics Perspective"):
  - Model: a uniform-rate Poisson process with rate λ. The likelihood of the earliest-evidence time is (1 − e^{−λ t_obs})/(1 − e^{−λτ}), where τ is the time needed to evolve observers (uniform prior 1.5–4.5 Gyr).
  - Three "experiments" are compared by KL-divergence information gain: an earlier start date, a laboratory search for spontaneous abiogenesis, and an exoplanet survey.
  - The laboratory experiment is a thought experiment: many containers of Earth-like environment are monitored; null results give an upper limit on λ. Container volume, number and duration are not modelled.
  - The exoplanet survey is "the most direct way" to measure λ.
  - Multiple origins are counted, but inference uses only "≥1 event". Survival and extinction of early life are not modelled — [ar5iv 1806.08033](https://ar5iv.labs.arxiv.org/html/1806.08033)
- **Kipping 2020, PNAS 117:11995** ("An objective Bayesian analysis of life's early start and our late arrival"): "the rate of abiogenesis is at least 2.8 times more likely to be a typically rapid process, rather than a slow one", rising to 8.7 with the disputed 4.1-Ga C13-depleted zircon. Rare intelligence is "slightly favored at 3:2 betting odds" — [arXiv 2005.09008](https://arxiv.org/abs/2005.09008)
- **Kipping 2025** (arXiv 2504.05993; accepted in Astrobiology per arXiv comments), "Strong Evidence That Abiogenesis Is a Rapid Process on Earth Analogs":
  - Microfossils (~3.7 Ga) give "3:1 odds in favor of rapid abiogenesis"; carbon isotopes (~4.1 Ga) give ~9:1.
  - A LUCA at ~4.2 Ga "pushes the odds over the threshold for the first time (nominally 13:1)", and "the odds ratio is >10:1 for all possible values of the biosphere's ultimate lifespan".
  - Caveat: Earth-like conditions may themselves be rare — [arXiv 2504.05993](https://arxiv.org/abs/2504.05993)
- **Maher & Stevenson 1988, Nature 331:612** ("Impact frustration of the origin of life"): the origin can be dated to when "the time between devastating impact-caused environmental insults exceeded the time needed to establish self-replicating proto-organisms". They estimated 4.1–4.3 Ga; Oberbeck & Fogleman (1989) corrected this to 3.7–4.0 Ga — [Nature 331612a0](https://www.nature.com/articles/331612a0); [search summary incl. 1989 correction](https://www.nature.com/articles/339434b0.pdf)

### Inferences
- In the proposal's language, Spiegel & Turner and Kipping estimate the *integrated* hazard Λ for Earth, with a constant hazard λ switched on at t_min. The proposal's Λ = ∫F(t)π(t)dt reduces exactly to their λ(t − t_min) when F·π is constant after t_min and zero before. So the 1 − e^{−Λ} part is **not new**.
- Scharf & Cronin's λ = N_b f_c P_a/⟨n_o⟩ is a "number of trials × per-trial success rate" decomposition. Their N_b f_c/⟨n_o⟩ is the number of organism-sized sets of available building blocks. P_a silently lumps together (i) the appearance of a candidate self-producing unit and (ii) its persistence/establishment. The proposal's σ = F·π splits P_a into F/(N_b f_c/⟨n_o⟩) × π. This is the *specific step* that Scharf & Cronin gesture at ("Pa could be larger but balanced by a probability of extinction") but do not take.
- Scharf & Cronin's f_l (sequestration of building blocks by existing organisms) and E^n (exchange amplification) are prior art for the proposal's "loss of supply to existing organised matter" and "influx of already-organised material" terms in the balance equation.
- Maher & Stevenson's impact-frustration window is a qualitative prior form of a *time-varying* π(t). A founder whose lineage would be wiped by the next sterilising impact has effectively π ≈ 0. The proposal's Kendall π(t) with time-varying loss rates generalises this.

### Gaps
- I could not fetch the full Spiegel & Turner (PNAS blocked), Kipping 2020 or Lineweaver & Davis texts. The formulas above are from abstracts and from Scharf & Cronin's reproduction. Spiegel & Turner's exact priors (uniform in λ, log-uniform, uniform in 1/λ) and their parameter t_emerge were not re-verified.
- I did not verify whether Kipping 2025 reports explicit λ bounds; the abstract gives only odds ratios.

---

## 2. Threshold / persistence formulations (Eigen error threshold and quasispecies; hypercycle; King's decay threshold; Kauffman autocatalytic sets and RAF probability; Jain–Krishna; Dyson; stochastic corrector; GARD; chemoton; Nowak–Ohtsuki; next-generation matrix)

### Takeaway
The threshold R = r·q·τ > 1 is, up to notation, Eigen's 1971 selection condition for a master sequence: replication rate × copying fidelity exceeds the decay rate, i.e. A·Q > D. The error threshold (ν < ln σ/(1 − q)) and King's "decay threshold" (∏ step-success ≥ 1/2, i.e. mean offspring ≥ 1) are close relatives. The multi-kind version via a dominant eigenvalue is prior art too: Jain & Krishna's Perron–Frobenius eigenvalue for autocatalytic sets (1998), Blokhuis et al.'s stoichiometric cores (2020), and, very recently, the next-generation-matrix ρ(FV⁻¹) applied to autocatalysis in chemical reaction networks (Johnston & Jarne Cupons, arXiv Oct 2026). The RAF literature (Kauffman; Mossel & Steel; Hordijk, Kauffman & Steel) gives *probabilities that an autocatalytic set exists* in random chemistries. These are probabilities of existence, not rates of appearance or establishment.

### Cited Findings
- **Eigen 1971** (Naturwissenschaften 58:465–523):
  - Error threshold in the form quoted by Jeancolas et al. 2020: "l ≲ ln(s)/e (Equation 1) where e is the replicase copying error rate and s the selective advantage". Hence e_max = ln(s)/l, and the equation "is valid for s>1, otherwise this model forbids any reference sequence … to be sustainable" — [Jeancolas et al. 2020 PDF](https://rcastoragev2.blob.core.windows.net/d5384ef66ddf0a642f3185c25b39223f/PMC7674518.pdf)
  - Equivalent form: Q = (1−μ)^L, with a phase transition at "a critical value of Q", Q_c = 1/a, where a is the master's relative replication rate — [Wikipedia: Error threshold](https://en.wikipedia.org/wiki/Error_threshold_(evolution))
- **King 1977/1982 decay threshold**, as summarised in two later papers:
  - Blokhuis et al. 2020: "if every reaction step k among n steps of the cycle has a success probability Π+_k (1 − Π+_k being the degradation probability), fixation is possible for a doubling probability p2 = ∏_{k=1}^{n} Π+_k ≥ 1/2. This minimum value of p2 above which fixation is possible is called the decay threshold" — [Blokhuis, Lacoste & Nghe 2020 PDF](https://bioinf.boku.ac.at/pub/793.301/2020w/Flamm/blokhuis-PNAS-2020.pdf)
  - Jeancolas et al.: for an autocatalytic set with specificities s_i, disappearance is avoided if ∏ s_i > 1/2. Also, "for a single autocatalytic reaction, this condition is fulfilled if R > a/k, with R being the concentration of reactants, a the degradation kinetic coefficient of the autocatalyst and [k] the kinetic rate of autocatalyst production (King, 1977)" — [Jeancolas et al. 2020 PDF](https://rcastoragev2.blob.core.windows.net/d5384ef66ddf0a642f3185c25b39223f/PMC7674518.pdf)
- **Kauffman 1986 / Cohen 1988 catalytic closure**: Jeancolas et al. report that in Kauffman's ligation/fragmentation peptide model "the transition happens when [E/N > 1/2] with E being the number of catalyzed reactions and N the number of peptides". The PDF extraction is garbled ("NE > 12"); the random-graph giant-component reading E/N > 1/2 is my reconstruction — [Jeancolas et al. 2020 PDF](https://rcastoragev2.blob.core.windows.net/d5384ef66ddf0a642f3185c25b39223f/PMC7674518.pdf)
- **Probability that a RAF set exists**:
  - Mossel & Steel (J Theor Biol 2005, "Random biochemical networks: the probability of self-sustaining autocatalysis") show a threshold in the ratio μ(x)/|x|. When the ratio is small, the probability that the system contains a RAF is small; when it is large, the probability tends to 1 — [arXiv q-bio/0406044](https://arxiv.org/abs/q-bio/0406044)
  - Hordijk, Kauffman & Steel (2011) find that in the binary polymer model "only linear growth in the level of catalysis" with polymer length n is needed for RAFs to appear with high probability. Kauffman's original argument implied exponential growth — [PMC3116177](https://pmc.ncbi.nlm.nih.gov/articles/PMC3116177)
  - Hordijk & Steel (2016) find universal linear upper and lower bounds even under variable catalysis distributions — [arXiv 1605.03919](https://www.arxiv.org/pdf/1605.03919)
  - Kauffman & Steel extend this to "the expected number of viable autocatalytic sets" — [arXiv 2007.10518](https://arxiv.org/pdf/2007.10518)
  - **Newest (Nov 2026)**: Kim & Sönmez, "Can a self-sustaining chemical network emerge due to just a few catalysts?", is a stochastic RAF model with random catalytic weights. With heavy-tailed (infinite-mean) weights, "RAFs may emerge with probability tending to one" even as the catalytic intensity tends to zero — [arXiv 2611.06033](https://arxiv.org/abs/2611.06033)
- **Jain & Krishna 1998, PRL 81:5684**: population dynamics y(t) = e^{Ct} y(0) on a catalytic adjacency matrix C. The 2002 review states "the relationship between the Perron-Frobenius eigenvectors of a graph and its autocatalytic sets" and tracks the Perron–Frobenius eigenvalue λ1 through time — [arXiv adap-org/9809003](https://arxiv.org/abs/adap-org/9809003); [arXiv nlin/0210070](https://arxiv.org/abs/nlin/0210070)
- **Next-generation matrix for autocatalysis**: Johnston & Jarne Cupons (arXiv 2610.01636, 1 Oct 2026) reinterpret the NGM's "new infections" as autocatalysis in biochemical reaction networks. They introduce an "ALT-graph" (autocatalysis, leak, transition edges) and an algorithm "guaranteed to produce a valid reproduction number, ρ(FV⁻¹)". The abstract does not mention the origin of life — [arXiv 2610.01636](https://arxiv.org/abs/2610.01636)
- The NGM itself comes from epidemiology (Diekmann et al. 1990; van den Driessche & Watmough 2002) — [Wikipedia: Next-generation matrix](https://en.wikipedia.org/wiki/Next-generation_matrix)
- **Blokhuis, Lacoste & Nghe 2020, PNAS 117:25230**: stoichiometric conditions for autocatalysis. Minimal motifs ("autocatalytic cores") "come in five categories". Kinetic "viability conditions" are evaluated as extinction/survival probabilities (details in §4) — [Blokhuis et al. PDF](https://bioinf.boku.ac.at/pub/793.301/2020w/Flamm/blokhuis-PNAS-2020.pdf)
- **Dyson 1982, J Mol Evol 18:344** ("A model for the origin of life"):
  - A statistical model of a population of mutually catalytic molecules with random mutation.
  - The disorder→order transition ("alive") and its reverse ("death") have transition probabilities. "Populations of several thousand molecular units can make the disorder-to-order transition with reasonable probability."
  - The transition rate is defined per mutation — [Springer](https://link.springer.com/doi/10.1007/BF01733901); [PDF copy](https://springerlink.bibliotecabuap.elogim.com/content/pdf/10.1007/BF01733901.pdf)
- **Nowak & Ohtsuki 2008, PNAS 105:14924** ("Prevolutionary dynamics and the origin of evolution"):
  - "Prelife" is a generative chemistry with selection and mutation but no replication.
  - Life outcompetes prelife only when the effective replication rate exceeds a critical value (a phase transition). The error threshold is mutation rate < 1/n.
  - Ohtsuki & Nowak 2009 ("Prelife catalysts and replicators", Proc R Soc B) report a *maintenance* threshold that is linear in sequence length and an *initiation* threshold that is exponential in sequence length — [Santa Fe Institute summary](https://centre.santafe.edu/origins/Prevolutionary_dynamics_and_the_origin_of_evolution); [PMC2567469](https://pmc.ncbi.nlm.nih.gov/articles/PMC2567469); [PMC2817291 (2009 paper, via search abstract)](https://pmc.ncbi.nlm.nih.gov/articles/PMC2817291)
- **Stochastic corrector** (Szathmáry & Demeter 1987) and transient compartmentalisation: Jeancolas et al. note that, unlike Eigen's Eq. 1, "SCM and TC authorize the presence of parasite sequences that replicate faster than the reference sequence". They also note that compartmentalisation lowers the error threshold that delineates sustainable replication (Matsumura et al. 2016) — [Jeancolas et al. 2020 PDF](https://rcastoragev2.blob.core.windows.net/d5384ef66ddf0a642f3185c25b39223f/PMC7674518.pdf)
- **GARD** (Segrè, Ben-Eli & Lancet 2000): Blokhuis et al. classify a "common motif in GARD with a first-order RAF representation" as a type II core (two nonoverlapping allocatalytic cycles). In their framework, GARD, RAF sets and Eigen cycles are all special cases of networks containing autocatalytic cores — [Blokhuis et al. PDF](https://bioinf.boku.ac.at/pub/793.301/2020w/Flamm/blokhuis-PNAS-2020.pdf)
- **Peng, Linderoth & Baum 2022, PLOS Comput Biol** ("hierarchical organization of autocatalytic reaction networks"):
  - Persistence of "seed-dependent autocatalytic systems" (SDAS) is decided by a linear-programming feasibility condition: "SDASs are topological not kinetic features of chemical reaction networks."
  - Complexity accretes, "governed by rare seeding events". In practice a seeded SDAS may fail because "the reaction(s) may not be fast enough to overcome ongoing dilution".
  - No probabilities are given for seeding or establishment — [PLOS Comput Biol 10.1371/journal.pcbi.1010498](https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1010498)

### Inferences
- **R = r·q·τ corresponds directly to Eigen's selective value.** In Eigen's standard notation, W_i = A_i Q_i − D_i (amplification rate, quality/fidelity factor, decomposition rate). An isolated master grows iff A·Q > D, i.e. A·Q·(1/D) > 1. That is r·q·τ > 1 with τ = 1/D. The proposal's R is therefore a re-notation of Eigen's condition; it is not a new threshold. The same structure appears as King's R_reactant·k/a > 1 and as the condition that mean offspring per lifetime exceeds 1 (decay threshold p2 ≥ 1/2 ⇔ 2p2 ≥ 1).
- Eigen's *error threshold* adds the length dependence q = (1 − e)^l and competition with mutants (σ). If the proposal keeps q as an aggregate "fidelity", it collapses the error-threshold physics into one number. That is acceptable as a top-level parameter, but it is not an advance on Eigen.
- **The multi-kind spectral-radius threshold is established.** Jain & Krishna's λ1 (adjacency matrix), Blokhuis's cores (stoichiometry plus branching-process viability) and the NGM ρ(FV⁻¹) for autocatalysis (Johnston & Jarne Cupons 2026) each give a dominant-eigenvalue criterion for growth from the "dead" boundary state. The proposal's NGM version is therefore a known construction. Applying it to "organised matter" in general (not one specific network) is at most a reframing.
- **The RAF probabilities are ingredients of F, not of π.** P(RAF exists | chemistry) is the probability that a candidate chemistry contains a self-producing unit at all. Multiplied by the rate at which new chemistries/compositions are sampled, it gives a founder-appearance rate.
- Ohtsuki & Nowak's split into an "initiation threshold" (exponential in length) and a "maintenance threshold" (linear in length) is the closest conceptual precedent I found for the proposal's split into spark (F·π) and balance (R). It is formulated as thresholds on replication rate, not as a hazard.

### Gaps
- I did not re-read Eigen 1971, Eigen & Schuster's hypercycle papers (Naturwissenschaften 1977–78), Gánti's chemoton, Szathmáry & Demeter 1987 (J Theor Biol 128:463) or Segrè et al. 2000 (PNAS 97:4112) in this session. The statement W = AQ − D and the characterisation "hypercycle/chemoton/GARD/stochastic corrector contain no rate-of-origin formula" come from background knowledge and secondary sources (Jeancolas, Blokhuis). Bibliographic details for those are from memory.
- I did not verify the exact form of Jain & Krishna's theorem (I recall "λ1 ≥ 1 iff the graph contains an autocatalytic set; λ1 = 0 otherwise"); the search confirmed only the PFE–ACS relationship.
- Dyson's closed-form transition probability as a function of N was not retrieved.

---

## 3. Information- and complexity-based views (Walker & Davies; assembly theory; functional information)

### Takeaway
These frameworks give *criteria or observables* for "life-like organisation": an assembly-index threshold, functional information, information control. None gives a rate of origin or an establishment probability. Functional information is directly usable as the "fraction of random candidates that are founders" inside F. Assembly theory's A is a static ensemble measure of selection with a disputed empirical threshold (~15).

### Cited Findings
- **Assembly theory** (Sharma, Czégel, Lachmann, Kempes, Walker & Cronin, Nature 622:321–328, 2023):
  - Assembly equation: A = Σ_{i=1}^{N} e^{a_i} (n_i − 1)/N_T. Here a_i is the assembly index ("the number of steps on a shortest path producing the object"), n_i the copy number, N the number of unique objects and N_T the total number of objects. A is "the total amount of selection necessary to produce an ensemble of observed objects".
  - Threshold: "only living samples can produce assembly index measurements above ~15" (Marshall et al. 2021, Nat Commun 12:3033).
  - The threshold is disputed: Hazen et al. 2024 (J R Soc Interface) say "the contention that only life can generate molecular structures with MA index ≥ 15 is in error". Other critics argue assembly theory reduces to LZ-compression / algorithmic complexity (Abrahão et al. 2024; Uthamacumaran et al. 2024) — [Wikipedia: Assembly theory](https://en.wikipedia.org/wiki/Assembly_theory); [Nature paper PMC10567559](https://pmc.ncbi.nlm.nih.gov/articles/PMC10567559)
- Later Cronin/Walker work describes 15 as an "observational threshold for the evidence of selection and evolution in empirical data" — [search summary: arXiv 2406.06826](https://arxiv.org/abs/2406.06826v1)
- **Functional information**:
  - Szostak 2003 (Nature 423:689) and Hazen, Griffin, Carothers & Szostak 2007 (PNAS 104 suppl. 1:8574–8581) define functional information as −log2 of the fraction of all configurations that achieve at least a given degree of function: I(E_x) = −log2[F(E_x)].
  - Szostak's example: the probability that a random 70-nt RNA binds ATP with micromolar affinity was experimentally determined. The search extract gave ~10^−11, garbled as "10111"; verify — [Szostak 2003 Nature](https://www.nature.com/articles/423689b); [NAS chapter](https://www.nationalacademies.org/read/11790/chapter/5)
- **Information-theoretic replicator discovery**: Adami's "biased typewriter" analysis finds that the probability of discovering a self-replicator by chance depends exponentially on the monomer-formation biases. His example is ~8.8×10^−8 (biased) vs ~7.7×10^−25 (unbiased) — [arXiv 1506.06988](https://arxiv.org/pdf/1506.06988)
- **Endres 2025** (arXiv 2507.18545, "The unreasonable likelihood of being") uses an information/algorithmic-complexity framework. It reports "formidable entropic and informational barriers" to forming a viable protocell within the early-Earth window. The abstract gives no formula — [arXiv 2507.18545](https://arxiv.org/abs/2507.18545)

### Inferences
- Functional information gives a principled way to write F: F(t) ≈ (rate of generation of candidate configurations) × 2^{−I(E_x)}. Here E_x would be "self-production with R > 1" (or the relevant threshold). This is essentially what Jeancolas et al.'s P_r does (§5).
- Assembly index could serve as an *operational detector* of organised matter X in the balance equation. It does not supply r, q or τ.
- Walker & Davies 2013 ("The algorithmic origins of life", J R Soc Interface 10:20120869) is conceptual (information control/causal transitions). From background knowledge, it contains no rate or probability formula; not re-read here.

### Gaps
- I did not fetch the Walker & Davies paper or Hazen 2007's equation text directly. The formula I(E_x) = −log2 F(E_x) is the standard form, but the search extract did not render it cleanly.

---

## 4. Branching-process / birth–death / stochastic-establishment treatments of the first replicators (Wu & Higgs; Shay–Huynh–Higgs; Blokhuis–Lacoste–Nghe; Bagley–Farmer–Fontana; King; Raup & Valentine); use of 1 − 1/R or time-varying survival

### Takeaway
The probability that a single autocatalytic founder escapes stochastic extinction **has** been computed in origin-of-life chemistry:
- Bagley, Farmer & Fontana (1991) used birth–death processes.
- King's decay threshold (1977/1982).
- Blokhuis, Lacoste & Nghe (2020, PNAS) give a general Galton–Watson treatment of autocatalytic cores, with P_ex = 1/p2 − 1 for the simplest cycle.
- Shay, Huynh & Higgs (2015) compute "the probability of spread of the replicating state from a single isolated catalyst".
- Wu & Higgs (2012) treat the origin as a nucleation-like, spatially localised rare event whose waiting time scales inversely with the number of independent regions.

I found **no** origin-of-life paper that (a) writes π = 1 − 1/R, (b) uses Kendall's time-inhomogeneous birth–death survival, or (c) multiplies a founder-appearance rate by π and integrates to a planetary hazard.

### Cited Findings
- **Blokhuis, Lacoste & Nghe 2020** — [PDF](https://bioinf.boku.ac.at/pub/793.301/2020w/Flamm/blokhuis-PNAS-2020.pdf); [DOI](https://doi.org/10.1073/pnas.2013527117):
  - "To address this so-called fixation problem … we examined the probability Pex of extinction (or 1 − Pex of fixation) of species within autocatalytic motifs, as a function of transition probabilities of reaction steps."
  - Offspring generating function: "an autocatalytic species Xs is, after a sequence of reaction steps in the network, replaced by k copies … with a probability p_k". Then P_ex = p0 + p1 P_ex + p2 P_ex² + … = Σ_k p_k P_ex^k (Eq. 5).
  - Type I cycle (Eq. 6–7): ∅ ←(p0) X1 →(p2) 2X1, with "P_ex = 1/p2 − 1 for p2 ≥ 1/2; P_ex = 1 for p2 < 1/2". For reversible cycles, p2 is built from the step probabilities Π±_k.
  - "Bagley et al. (17) used birth–death processes to derive Pex for an autocatalytic loop containing one species (n = 1). Schuster (22) reported detailed time-dependent statistics." Ref 17 is Bagley, Farmer & Fontana, "Evolution of a metabolism", Artificial Life II (1991); ref 22 is Schuster, Monatsh. Chem. 150:763 (2019); ref 38 is King, "Recycling, reproduction, and life's origins", BioSystems 15:89–97 (1982).
  - "Viability can be computed as a survival probability in an appropriately defined branching process." Type V cores tolerate "almost 3 times higher failure rates 1 − ζ" than a type I cycle of the same size.
  - Multi-compartment example: survival requires the degradation/production ratio to be below a threshold and exchange to outpace degradation.
  - The paper is time-homogeneous: there is no time-varying rate and no founder-supply rate.
- **Wu & Higgs 2012, Biology Direct 7:42** ("The origin of life is a spatially localized stochastic transition") — [PMC3541068 / Europe PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3541068/):
  - "Two's Company" well-mixed equation: dφ/dt = (s + rφ + kφ²)(1 − φ) − uφ. Here s is the spontaneous synthesis rate, r the linear (template) replication rate, k the cooperative/catalytic replication rate and u the loss rate.
  - "If s is small and k is fairly large, there are two stable states." In the RNA polymerisation model, r = r0 + kP_m (catalytic feedback).
  - On a lattice, the regional transition time "should vary inversely with the number of regions" (∝ 1/L²). Small living clusters "appear and disappear rapidly"; the origin occurs when "a cluster of this kind becomes large enough to be stable and to continue to grow", after which "it spreads deterministically across the lattice".
  - Conclusion: "a rare stochastic event that is localized in one region of space". Life likely "evolves only once on a planet, and then rapidly occupies the whole surface", though "multiple origins of life could occur if the system is large enough".
- **Shay, Huynh & Higgs 2015, J Theor Biol 364:249–259** ("The origin and spread of a cooperative replicase in a prebiotic chemical system"):
  - "We calculate the probability of spread of the replicating state from a single isolated catalyst."
  - Spreading occurs "in a parameter range that is narrower than that in which existing replicators are stable."
  - "the origin of replication is a spatially-localized stochastic transition between a 'dead' state controlled by prebiotic chemistry and a 'living' state controlled by autocatalytic replication" — [McMaster Experts abstract](https://experts.mcmaster.ca/scholarly-works/1425971)
- **Jeancolas, Malaterre & Nghe 2020**:
  - The Wu & Higgs transition "is stochastic, meaning that the systems explore random chemical compositions in a fixed environment before undergoing the transition".
  - Threshold signatures "are discontinuities, hysteresis, and waiting time distributions, as observed with first order phase transitions".
  - "Theory … estimates the probability of crossing the threshold given the anterior state and environmental conditions"; "The plausibility of scenarios finally results from the probability of successions of such transitions" — [Jeancolas et al. 2020 PDF](https://rcastoragev2.blob.core.windows.net/d5384ef66ddf0a642f3185c25b39223f/PMC7674518.pdf)
- **Raup & Valentine 1983, PNAS 80:2981–2984** ("Multiple origins of life"): "There is some indication that life may have originated readily under primitive earth conditions." Using simple stochastic models of diversification and extinction, survival of life is improbable unless there were multiple origins. With up to ~10 independent origins, all but one would likely have gone extinct, giving today's monophyletic biota — [Europe PMC abstract](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1073/pnas.80.10.2981&resultType=core&format=json); [PMC393957](https://pmc.ncbi.nlm.nih.gov/articles/PMC393957)
- **Koonin (arXiv 2608.22348, Aug 2026)**, "The first major transition: Origin of life from a multilevel selection perspective":
  - Models replicator–reproducer (protocell) coevolution, including conditions for replicator-carrying protocells to be "fixed".
  - Reports that random, stochastic protocell division was advantageous early on.
  - The abstract gives no origin rate or establishment probability — [arXiv 2608.22348](https://arxiv.org/abs/2608.22348)
- Search for "establishment probability" + first replicator + branching process returned no origin-of-life paper using that term — [search result set incl. arXiv 1506.06988, 2507.18545](https://arxiv.org/pdf/1506.06988)

### Inferences
- **π for chemical founders is prior art in time-homogeneous form.** The proposal's π (constant rates) corresponds to Blokhuis et al.'s 1 − P_ex and to Bagley et al.'s birth–death result. Raup & Valentine apply the same logic to lineages *after* origin.
- **Caution on "π = 1 − 1/R".** This formula holds for a linear birth–death process with constant birth rate b and death rate d: π = 1 − d/b, and R = b/d is the mean number of offspring over an exponentially distributed lifetime. It is **not** generic. In Blokhuis's binary-splitting chain (parent replaced by 0 or 2 copies), mean offspring is m = 2p2 but survival is 1 − P_ex = 2 − 1/p2, which differs from 1 − 1/m = 1 − 1/(2p2).
  - Example: p2 = 0.75 gives m = 1.5. Survival is 0.667 by Blokhuis and 0.333 by 1 − 1/m.
  - The two coincide when R is defined as the continuous-time ratio b/d with the parent persisting (embedded jump chain p2 = b/(b+d) ⇒ 2 − 1/p2 = 1 − d/b).
  - The proposal must therefore define R as lifetime offspring under exponential lifetimes, or else use the full offspring distribution. My arithmetic check uses Blokhuis Eq. 7.
- **Nonlinear (cooperative) autocatalysis breaks the branching picture.** In Wu & Higgs's kφ² term, and in Shay et al.'s cooperative replicase, a single founder has negligible π. Establishment needs a critical cluster (nucleation). There F should count critical nuclei, and π is a nucleation/escape probability, not a Kendall survival. Wu & Higgs's own result (rate ∝ number of regions) is exactly an "F ∝ system size" statement with π hidden in the nucleation rate. Blokhuis et al. note that in the dilute regime "appreciable rates require first-order autocatalysis". That is precisely the regime where linear branching processes (and hence Kendall π) apply.
- Shay et al.'s finding that the spread region is narrower than the persistence region is the origin-of-life analogue of "π > 0 needs more than R > 1 in a structured/finite system". It is a concrete published precedent for separating establishment from maintenance.

### Gaps
- I could not retrieve Shay et al.'s actual formula for the spread probability, Bagley et al. 1991's derivation, or Schuster 2019's time-dependent statistics. Takeuchi & Hogeweg's multilevel-selection papers were not checked for establishment-probability calculations.
- The Otto lab's spontaneous emergence of self-replicators from dynamic combinatorial libraries was not checked for stochastic emergence-time statistics.
- I found no paper using Kendall 1948 (time-varying b(t), d(t)) in an origin-of-life context. This is a negative search result, not proof of absence.

---

## 5. Recurrent abiogenesis / multiple origins and "supply of candidates" (combinatorial) arguments

### Takeaway
"Rate = number of trials × probability per trial" arguments are common:
- Scharf & Cronin: N_b f_c/⟨n_o⟩ × P_a.
- Jeancolas et al.: r·t·N·P_r ≈ 1 for the first sustainable replicase.
- Wu & Higgs: rate ∝ number of independent regions.
- Functional-information estimates of P_r.

Multiple-origin arguments use survival probabilities (Raup & Valentine) or spread-versus-waiting-time comparisons (Wu & Higgs). Jeancolas et al. explicitly note that, after a replicase appears, it must still "encounter … a copy of its own sequence" before replication starts. That is a missing establishment factor which they flag but do not quantify.

### Cited Findings
- **Jeancolas, Malaterre & Nghe 2020, iScience 23:101756** — [PDF](https://rcastoragev2.blob.core.windows.net/d5384ef66ddf0a642f3185c25b39223f/PMC7674518.pdf); [PMC7674518](https://pmc.ncbi.nlm.nih.gov/articles/PMC7674518):
  - Probability that a randomly generated polymer is a sustainable replicase: "P_r = Σ_l g(l) ∫_{e_min(l)}^{e_max(l)} f(e,l) de" (Equation 2). Here g(l) is the fraction of generated polymers of length l, f(e,l) the distribution of replicase activity with error rate e, e_max = ln(s)/l from the error threshold, and e_min(l) the biochemical lower bound on error rate.
  - Waiting time: with N random oligomers present and global renewal rate r, "The typical time t required for one replicase to appear then obeys: r t N P_r ≈ 1" (Equation 3).
  - Immediately afterwards: "for the replication dynamics to actually start, a replicase needs to encounter either a copy of its own sequence or a complementary sequence. This should probably take place in a compartmentalized setting".
- **Wu & Higgs 2012**: transition time ∝ 1/(number of regions). Life typically arises once and spreads, but multiple origins are possible in large enough systems — [PMC3541068](https://pmc.ncbi.nlm.nih.gov/articles/PMC3541068/)
- **Scharf & Cronin 2016**: the planet is a "search engine" in which "a very small assembly probability per unit time could in principle be compensated for by the large scale". Their λ is "agnostic to whether there is a sole abiogenesis event or more than one", and many origins could be winnowed to one — [Scharf & Cronin PDF](https://www.chem.gla.ac.uk/cronin/images/pubs/ScharfPNAS.pdf)
- **Raup & Valentine 1983**: multiple origins are needed for a high probability that life survives; up to ~10 origins are compatible with one surviving lineage — [Europe PMC abstract](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1073/pnas.80.10.2981&resultType=core&format=json)
- **Spiegel & Turner 2012**: a second, independent origin would be much stronger evidence that abiogenesis is not rare — [arXiv 1107.3835](https://arxiv.org/abs/1107.3835)
- **Chen & Kipping 2018**: the Poisson framework counts N events, but inference conditions only on ≥1 — [ar5iv 1806.08033](https://ar5iv.labs.arxiv.org/html/1806.08033)
- A critique summarised in the Bayesian literature notes that "λ could be a function of n: life arising once (or more) could change the probability per unit time of life arising again". This is the same feedback as Scharf & Cronin's f_l — [search summary of arXiv 2012.07902 / Spiegel & Turner](https://arxiv.org/pdf/2012.07902)

### Inferences
- Jeancolas's Eq. 3 is the proposal's ∫F dt = 1 with F = r·N·P_r and π implicitly set to 1. Their explicit remark that the replicase must still meet a copy or complement shows that the field recognises a missing π but has not combined it into the rate. Combined with Scharf & Cronin's unformalised "survival or failure rate", this is the clearest evidence that **writing the hazard as F·π with an explicit π is a gap the proposal fills**, at least formally.
- In the proposal's framework, a recurrent-abiogenesis argument becomes the following: the expected number of established origins by T is Λ(T). The number of *visible* independent lineages today is further thinned by competition and later extinction (Raup & Valentine). A single surviving lineage therefore does not imply Λ ≈ 1.

### Gaps
- Totani 2020 (Sci Rep, "Emergence of life in an inflationary universe": number of trials × probability of random polymerisation of a minimal replicating RNA) and similar cosmological "number of trials" arguments were not fetched.
- I found no 2024–2026 paper that revisits multiple-origin statistics with explicit establishment probabilities.

---

## 6. The F·π structure outside origin-of-life: evolutionary rescue and disease emergence (the closest mathematical prior art for σ = F·π, Λ = ∫σ, P = 1 − e^{−Λ}, Kendall π(t))

### Takeaway
The exact mathematical skeleton of the spark function is standard in evolutionary-rescue and pathogen-emergence theory:
- Successful mutants arise as a time-inhomogeneous Poisson process with rate N(t)·u·π(t).
- π(t) comes from time-inhomogeneous branching processes, citing Kendall 1948 and Uecker & Hermisson 2011.
- P(rescue/emergence) = 1 − exp(−∫ rate dt).

Antia et al. 2003 apply multi-type branching processes to emergence with R0 thresholds. The proposal's contribution is therefore a **transfer** of this machinery to abiogenesis, not a new mathematical result.

### Cited Findings
- **Wilson, Pennings & Petrov 2017, Genetics** ("Soft selective sweeps in evolutionary rescue") model successful rescue mutations as a time-inhomogeneous Poisson process with rate 2N(t)·u·P_est. N(t) is the declining population, u the mutation rate and P_est the establishment probability, which is treated as time-dependent — [eScholarship PDF](https://escholarship.org/content/qt20088023/qt20088023.pdf?v=lg)
- **Orr & Unckless 2014, PLoS Genetics** ("The population genetics of evolutionary rescue"):
  - The new-mutation rescue probability is attributed to Orr & Unckless 2008 (Am Nat 172:160–169). "the expected cumulative number produced by new mutation before a population goes extinct is N0 u/r".
  - Establishment uses Haldane's approximation 2(s − r), or the "more exact one, 1-exp(-2(s-r))".
  - The waiting time to the first successful mutation is "approximately geometric (∼ exponential)" — [PLoS Genet](https://journals.plos.org/plosgenetics/article?id=10.1371%2Fjournal.pgen.1004551)
- **Uecker, Otto & Hermisson 2014, Am Nat** ("Evolutionary rescue in structured populations"): establishment probabilities are computed with time-inhomogeneous branching processes, citing Kendall (1948), Allen (2011) and Uecker & Hermisson (2011) — [Am Nat](https://www.journals.uchicago.edu/doi/full/10.1086/673914)
- **Uecker & Hermisson 2011, Genetics 188:915–930**: continuous-time birth–death process with time-dependent parameters. Gives results for fixation (establishment) probability and passage times in variable environments — [PMC3176092](https://pmc.ncbi.nlm.nih.gov/articles/3176092); [secondary description](https://pure.iiasa.ac.at/10215/1/IR-12-061.pdf)
- **Martin, Aguilée, Ramsayer, Kaltz & Ronce 2013, Phil Trans R Soc B**: "The probability of evolutionary rescue: towards a quantitative comparison between theory and evolution experiments". The title and abstract frame a programme of testing rescue probabilities experimentally with replicate populations — [PMC3538454](https://pmc.ncbi.nlm.nih.gov/articles/PMC3538454/)
- **Antia, Regoes, Koella & Bergstrom 2003, Nature 426:658** ("The role of evolution in the emergence of infectious diseases"):
  - Multi-type branching processes. Emergence requires that evolution to R0 > 1 occurs *and* that the evolved lineage escapes stochastic extinction.
  - The probability of emergence approaches the probability of evolution when the evolved strain's R0 is large, and drops when it is near 1. It scales roughly as the mutation rate raised to the number of required steps — [RePEc record](https://ideas.repec.org/a/nat/nature/v426y2003i6967d10.1038_nature02104.html); [UW](https://digital.lib.washington.edu/researchworks/handle/1773/1985)
- The NGM/R0 machinery (Diekmann et al. 1990; van den Driessche & Watmough 2002) is the standard multi-type threshold — [Wikipedia: Next-generation matrix](https://en.wikipedia.org/wiki/Next-generation_matrix)

### Inferences
- The proposal maps onto this literature term by term:
  - founder appearance F(t) ↔ N(t)·u (mutational supply) or spillover rate;
  - π(t) ↔ P_est(t) (Kendall/Uecker–Hermisson);
  - Λ ↔ expected number of successful mutants or emergences;
  - P = 1 − e^{−Λ} ↔ rescue or emergence probability;
  - R ↔ R0 or (1+s)/(1+r) of the mutant.
- Kendall's time-inhomogeneous survival for one individual born at t0, with birth rate b(t) and death rate d(t), is π(t0) = 1/[1 + ∫_{t0}^{∞} d(τ) exp(∫_{t0}^{τ}(d − b)ds) dτ]. With constant rates and b > d this gives 1 − d/b. This is standard probability (Kendall 1948, Ann. Math. Statist. 19:1–15). The proposal uses it correctly in principle, but it is not new.
- What the abiogenesis transfer *adds* conceptually:
  - The "mutational supply" is replaced by abiotic founder generation, which depends on chemistry (functional information, RAF probabilities) and on planetary supply (Scharf & Cronin's N_b f_c).
  - π is tied to environmental R(t) (supply, loss, fidelity) through the balance equation, so the same parameters determine maintenance and establishment.

### Gaps
- I could not open Martin et al. 2013 full text (server error), so its exact rescue formula and experimental designs (likely yeast/bacteria/Chlamydomonas under stress) are not quoted here.
- Kendall 1948 itself was not fetched; the formula above is from standard knowledge.

---

## 7. Experimental designs proposed or used to measure origin rates, de novo emergence, or establishment of replicators

### Takeaway
There are four kinds of evidence.
- **Spontaneous-appearance (F-like) measurements** exist only for the Qβ-replicase system: de novo/template-free RNA synthesis with measurable lag times and RNA "molecular colonies" that count single-molecule founders. Their interpretation (true de novo vs contamination) has been disputed since 1983.
- **Establishment-like measurements**: single-molecule Qβ amplification (one copy → 10^12 in <30 min) and compartment seeding at Poisson-limited occupancy (Matsumura et al. 2016, λ ≈ 0.4 molecules/droplet).
- **Network growth measurements**: droplet microfluidics mapping thousands of autocatalytic RNA networks (Ameta et al. 2021).
- **Rate-constraint proposals**: Chen & Kipping's "many containers" lab test (null → upper bound on λ) and Scharf & Cronin's in-vitro P_a.

I found **no** study that measures the fraction of single-founder seedings that establish and compares it with 1 − 1/R computed from independently measured growth and decay rates. That design appears open.

### Cited Findings
- **Qβ de novo synthesis (Spiegelman-type system)**:
  - Sumper & Luce 1975 (PNAS 72:162): highly purified Qβ replicase *without added template* produces self-replicating RNA after a **lag phase of 20–40 min**. The lag lengthens when substrate or enzyme concentration is lowered, and different enzyme concentrations yield RNAs of different primary structure — [PMC432262](https://pmc.ncbi.nlm.nih.gov/articles/PMC432262)
  - Hill & Blumenthal 1983 (Nature 301:350) argued that apparent de novo products were contaminating RNA — [Nature 301350a0](https://www.nature.com/articles/301350a0)
  - Biebricher, Eigen & Luce 1986 (Nature 321:89) replied that de novo synthesis occurs with enzyme prepared by Hill & Blumenthal's method, and that the replicase condenses NTPs into more or less random oligonucleotides — [Nature 321089a0](https://www.nature.com/articles/321089a0)
- **RNA molecular colonies**: Chetverin, Chetverina & Munishkin 1991 (J Mol Biol 222:3–9), "On the nature of spontaneous RNA synthesis by Qβ replicase". In the colony technique, amplification in an immobilised medium gives "separate colonies, each comprising the progeny of a single RNA molecule", with up to 10^12 copies per colony within about an hour. A companion paper isolated an efficient template "from products of spontaneous RNA synthesis … incubated without added RNA" — [ScienceDirect](https://www.sciencedirect.com/science/article/abs/pii/002228369190729P); [search summary of Chetverin papers, PMC309531 etc.](https://pmc.ncbi.nlm.nih.gov/articles/PMC309531)
- **Single-molecule Qβ amplification**:
  - "RNA can be amplified exponentially from a single copy to 10^12 copies in less than 30 min" — [J Biol Chem kinetic analysis](https://www.jbc.org/article/S0021-9258(20)87426-2/fulltext)
  - In single-molecule detection of RNA reporter probes, the flanking spacer sequences "effected replication sensitivity by six orders of magnitude and replication rate by three fold" — [PubMed 8865174](https://pubmed.ncbi.nlm.nih.gov/8865174/)
- **Transient compartmentalisation (Matsumura et al. 2016, Science 354:1293–1296)**:
  - Repeated cycles of compartmentalising RNA replicators (Azoarcus/VS ribozyme with Qβ replicase) into droplets, then pooling, prevent extinction due to parasites.
  - Droplets were seeded at a Poisson mean of ~0.4 RNA molecules per droplet. "Selected" arms kept only fluorescent (functional) droplets — [PubMed 27940874](https://www.pubmed.gov/27940874/); [core.ac.uk PDF](https://core.ac.uk/download/78477971.pdf)
  - Theory by Blokhuis, Lacoste, Nghe & Peliti (PRL 2018) uses Poisson seeding, with the relative amplification of parasites and compartment size as key parameters. Laurent, Peliti & Lacoste extend it to variable inoculum sizes — [arXiv 1802.00208](https://arxiv.org/abs/1802.00208); [bioRxiv 755355](https://www.biorxiv.org/content/10.1101/755355v1.full.pdf)
- **Autocatalytic RNA networks in droplets (Ameta et al. 2021, Nat Commun 12:842)**: "thousands of networks" of RNAs catalysing their own formation from fragments were mapped using barcoded sequencing and droplet microfluidics. "Growth increases with global connectivity"; there are trade-offs between reproduction and variation — [Nature Communications](https://www.nature.com/articles/s41467-021-21000-1)
- **Cooperative RNA replicator networks**: Vaidya et al. 2012 (Nature), "Spontaneous network formation among cooperative RNA replicators" — [PubMed 23075853](https://pubmed.ncbi.nlm.nih.gov/23075853/)
- **Lab test of λ (thought experiment)**: Chen & Kipping 2018 — many containers holding representative Earth-like environments are monitored for spontaneous life. Null results give an upper limit on λ. They show that, within their parameter ranges, this has greater potential information gain than revising t_obs — [ar5iv 1806.08033](https://ar5iv.labs.arxiv.org/html/1806.08033)
- **In-vitro P_a**: Scharf & Cronin — the emergence of even one evolvable chemical system in prebiotic-network experiments would constrain P_a and ⟨n_o⟩ — [Scharf & Cronin PDF](https://www.chem.gla.ac.uk/cronin/images/pubs/ScharfPNAS.pdf)
- **Threshold signatures**: Jeancolas et al. — thresholds are detected through "discontinuities, hysteresis, and waiting time distributions", and quantifying them "requires back-and-forth adjustments between theory and experiment" — [Jeancolas et al. 2020 PDF](https://rcastoragev2.blob.core.windows.net/d5384ef66ddf0a642f3185c25b39223f/PMC7674518.pdf)
- **Evolutionary-rescue experiments as a methodological template**: Martin et al. 2013 explicitly aim at "quantitative comparison between theory and evolution experiments" for rescue probability — [PMC3538454](https://pmc.ncbi.nlm.nih.gov/articles/PMC3538454/)

### Inferences
- **A concrete design for π that the literature makes feasible but (apparently) has not run.**
  - Seed droplets at limiting dilution (Poisson mean λ_seed ≪ 1) with a candidate replicator or autocatalytic set. Score the fraction of droplets that reach detectable amplification.
  - Estimate per-founder establishment as π̂ = −ln(1 − f_pos)/λ_seed, where f_pos is the fraction of positive droplets (standard digital-assay logic).
  - Independently measure the per-copy production rate r, the fidelity q (sequencing) and the loss rate 1/τ (degradation/dilution) in bulk. Compare π̂ with 1 − 1/(r q τ), or with the full branching-process prediction à la Blokhuis.
  - Then vary the dilution/loss rate over time to test Kendall π(t).
  - The Qβ single-molecule literature already shows that per-molecule success varies over six orders of magnitude with sequence context. This makes π a measurable, strongly variable quantity.
- **A design for F.** Template-free incubations (Sumper & Luce; Chetverin colony counting) give founder-appearance counts per volume, area and time. A colony count is effectively F·π·(area × time), because only established founders become visible colonies. Separating F from π would require combining colony-count rates with a separately measured π̂ from spiked single molecules of the emergent species. The contamination dispute (Hill & Blumenthal vs Biebricher et al.; Chetverin et al. 1991) shows that F measurements need rigorous blank controls.
- Waiting-time distributions (Jeancolas) are the natural readout for testing P = 1 − e^{−Λ}. For constant F·π the times to first establishment should be exponential. For time-varying π (e.g. ramped dilution) they should deviate predictably.

### Gaps
- I did not verify Ichihashi/Mizuuchi translation-coupled replication experiments (spontaneous parasite emergence rates), Otto-lab spontaneous self-replicator emergence statistics, or Cronin-lab robotic "recursive chemistry" experiments (e.g. Asche et al. 2021, Nat Commun). These may contain additional emergence-rate data.
- I found no named "Miller–Urey for replicators" protocol in the sources retrieved.
- I did not confirm whether Matsumura et al. report the fraction of droplets that amplified relative to the Poisson expectation (which would be a de facto π measurement).
- No limiting-dilution study comparing establishment fraction with measured growth rate for prebiotic replicators was found. Digital-PCR-style single-molecule amplification efficiency exists for Qβ, but not framed as establishment probability.

---

## 8. Comparison table and novelty assessment

### Takeaway
- **Known**: the Poisson hazard and 1 − e^{−λt} (Spiegel & Turner 2012 and successors); supply × per-unit-probability decompositions (Scharf & Cronin 2016; Jeancolas et al. 2020); R = r·q·τ as Eigen's A·Q/D; the multi-kind dominant-eigenvalue threshold (Jain & Krishna; Blokhuis et al.; NGM ρ(FV⁻¹) for autocatalysis in 2026); founder extinction probability via branching processes in prebiotic chemistry (Bagley et al. 1991; King; Blokhuis et al. 2020; Shay et al. 2015); and the entire F·π·Kendall skeleton in evolutionary rescue and disease emergence.
- **Appears new, as far as these searches reach**: writing the abiogenesis hazard *explicitly* as λ(t) = F(t)·π(t), with π(t) from time-inhomogeneous birth–death tied to the same r, q, τ that set the balance threshold. Also the derived predictions: λ ∝ F·(1 − 1/R) → 0 linearly as R → 1⁺, the reinterpretation of Spiegel/Kipping λ as F·π, and an experimental programme comparing limiting-dilution π̂ with independently measured R.
- This is best described as a synthesis/transfer, valuable but modest in mathematical novelty. It also carries validity caveats: 1 − 1/R requires linear, first-order autocatalysis with exponential lifetimes, and cooperative or second-order systems need nucleation rather than branching.

### Cited Findings (table; each row's sources are cited in §1–§7)

| # | Authors, year | Formula (as published or closest quote) | Terms | Terms measured? | Relation to R = r·q·τ | Relation to Λ = ∫F·π dt |
|---|---|---|---|---|---|---|
| 1 | Eigen 1971 (quasispecies, error threshold) | l ≲ ln(s)/e ([Jeancolas](https://rcastoragev2.blob.core.windows.net/d5384ef66ddf0a642f3185c25b39223f/PMC7674518.pdf)); Q_c = 1/a ([Wiki](https://en.wikipedia.org/wiki/Error_threshold_(evolution))); selective value W = AQ − D (standard; not re-quoted) | A replication rate, Q fidelity, D decay, s superiority, e error rate, l length | Partly (error rates and replication rates of Qβ/ribozymes; Jeancolas cites experimental data) | **Same condition**: A·Q/D > 1 ⇔ r·q·τ > 1 | None (deterministic; no appearance or establishment) |
| 2 | King 1977/1982 (decay threshold) | p2 = ∏Π+_k ≥ 1/2; single reaction: reactant conc. > a/k ([Blokhuis](https://bioinf.boku.ac.at/pub/793.301/2020w/Flamm/blokhuis-PNAS-2020.pdf); [Jeancolas](https://rcastoragev2.blob.core.windows.net/d5384ef66ddf0a642f3185c25b39223f/PMC7674518.pdf)) | Step success probabilities; degradation a; production k | No (theoretical) | Equivalent to mean offspring 2p2 ≥ 1 (R ≥ 1); a/k ↔ supply × r × τ | Threshold for π > 0 only |
| 3 | Bagley, Farmer & Fontana 1991 | Birth–death P_ex for one-species autocatalytic loop (cited in Blokhuis) | Birth and death probabilities | No | R = b/d | π = 1 − P_ex (time-homogeneous) |
| 4 | Kauffman 1986; Cohen 1988 | Closure transition at E/N > 1/2 (reconstructed) ([Jeancolas](https://rcastoragev2.blob.core.windows.net/d5384ef66ddf0a642f3185c25b39223f/PMC7674518.pdf)) | Catalysed reactions E, polymers N | No | Topological existence, not kinetic R | Feeds F (probability a chemistry contains a founder) |
| 5 | Mossel & Steel 2005; Hordijk, Kauffman & Steel 2011; Hordijk & Steel 2016; Kauffman & Steel 2020; Kim & Sönmez 2026 | P(RAF) → 0 or 1 across a threshold in catalysis level μ(x)/\|x\|; linear catalysis suffices; heavy tails give P → 1 ([arXiv q-bio/0406044](https://arxiv.org/abs/q-bio/0406044); [PMC3116177](https://pmc.ncbi.nlm.nih.gov/articles/PMC3116177); [arXiv 2611.06033](https://arxiv.org/abs/2611.06033)) | Catalysis probability per molecule/reaction | No (random-network theory) | Existence, not kinetic viability | Ingredient of F |
| 6 | Jain & Krishna 1998 | Perron–Frobenius eigenvalue λ1 of catalytic adjacency matrix; PFE ↔ ACS ([arXiv](https://arxiv.org/abs/adap-org/9809003)) | Catalytic graph C | No | **Multi-kind dominant-eigenvalue threshold** (precedent for spectral-radius R) | None |
| 7 | Dyson 1982 | Disorder→order transition probability; several thousand units give "reasonable probability"; rate per mutation ([Springer](https://link.springer.com/doi/10.1007/BF01733901)) | Population N, catalytic parameters | No | Bistable, not linear threshold | A spark rate (escape), with π not separated |
| 8 | Szathmáry & Demeter 1987 (stochastic corrector); Segrè/Lancet 2000 (GARD); Gánti (chemoton); Eigen & Schuster (hypercycle) | No origin-rate formula (group-selection, compositional-inheritance and organisational models) | — | SCM-like setting tested by Matsumura 2016 | Hypercycle and GARD are special cases of autocatalytic cores ([Blokhuis](https://bioinf.boku.ac.at/pub/793.301/2020w/Flamm/blokhuis-PNAS-2020.pdf)) | None |
| 9 | Nowak & Ohtsuki 2008; Ohtsuki & Nowak 2009 | Life beats prelife when replication rate > critical; μ < 1/n; maintenance threshold ∝ length, initiation threshold ∝ exp(length) ([SFI](https://centre.santafe.edu/origins/Prevolutionary_dynamics_and_the_origin_of_evolution)) | Replication rate, mutation rate, length | No | Maintenance threshold ≈ R | Initiation threshold ≈ conceptual precursor of "spark" vs "balance" |
| 10 | Wu & Higgs 2012 | dφ/dt = (s + rφ + kφ²)(1 − φ) − uφ; T_reg ∝ 1/L² ([PMC3541068](https://pmc.ncbi.nlm.nih.gov/articles/PMC3541068/)) | s spontaneous supply, r linear replication, k cooperative replication, u loss | No (simulation) | With k = 0: threshold r > u (R = r/u); the full model is bistable | **F ∝ number of regions**; π implicit in nucleation; spread after establishment |
| 11 | Shay, Huynh & Higgs 2015 | "probability of spread of the replicating state from a single isolated catalyst" ([McMaster](https://experts.mcmaster.ca/scholarly-works/1425971)) | Cooperation, catalyst rarity, parasites | No | Spread region narrower than stability region | **Explicit π of one founder**, not combined with F |
| 12 | Blokhuis, Lacoste & Nghe 2020 | P_ex = Σ p_k P_ex^k; type I: P_ex = 1/p2 − 1 (p2 ≥ 1/2) ([PDF](https://bioinf.boku.ac.at/pub/793.301/2020w/Flamm/blokhuis-PNAS-2020.pdf)) | Offspring distribution from reaction-step probabilities | No (theory and simulation) | Stoichiometric cores; viability threshold | **Explicit time-homogeneous π** for autocatalytic founders |
| 13 | Jeancolas, Malaterre & Nghe 2020 | P_r = Σ_l g(l)∫f(e,l)de; r·t·N·P_r ≈ 1 ([PDF](https://rcastoragev2.blob.core.windows.net/d5384ef66ddf0a642f3185c25b39223f/PMC7674518.pdf)) | g length distribution, f activity distribution, N oligomers, r renewal rate | Partly (aptamer/ribozyme fitness landscapes) | Error threshold gives e_max | **F = r·N·P_r**, π missing but flagged ("needs to encounter … a copy") |
| 14 | Scharf & Cronin 2016 | ⟨N⟩ = N_b·(1/⟨n_o⟩)·f_c·P_a·t; λ = N_b f_c P_a/⟨n_o⟩; f_c = f_p f_a f_e(1 − f_l); P_a′ = P_a E^n ([PDF](https://www.chem.gla.ac.uk/cronin/images/pubs/ScharfPNAS.pdf)) | Building blocks, blocks per organism, availability, assembly probability per time per set | Only N_b, ⟨n_o⟩, f_c roughly; P_a inferred (10^−36–10^−30) | None (no maintenance threshold); f_l ≈ supply loss to existing life | **λ = Λ/t with F·π lumped in P_a**; survival flagged, not formalised |
| 15 | Spiegel & Turner 2012 | P = 1 − e^{−λ(t − t_min)} ([arXiv](https://arxiv.org/abs/1107.3835)) | λ planetary rate, t_min | λ inferred (prior-dominated) | None | **Λ = λ(t − t_min)**: identical outer structure |
| 16 | Lineweaver & Davis 2002 | q > 13% (95% CL) ([arXiv](https://arxiv.org/abs/astro-ph/0205014)) | q probability of biogenesis | Inferred from record | None | P(origin within window) |
| 17 | Chen & Kipping 2018 | L ∝ (1 − e^{−λ t_obs})/(1 − e^{−λτ}) ([ar5iv](https://ar5iv.labs.arxiv.org/html/1806.08033)) | λ, t_obs, τ | Inferred | None | Same Λ; proposes lab-container null tests |
| 18 | Kipping 2020; 2025 | Bayes factor ≥ 2.8 (8.7); 3:1, 9:1, ~13:1 ([2020](https://arxiv.org/abs/2005.09008); [2025](https://arxiv.org/abs/2504.05993)) | λ, evolutionary timescale | Inferred | None | Constrains Λ for Earth |
| 19 | Raup & Valentine 1983 | Stochastic diversification/extinction; survival of life unlikely without multiple origins ([Europe PMC](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1073/pnas.80.10.2981&resultType=core&format=json)) | Origination and extinction rates of lineages | No | — | **π of post-origin lineages**; multiple origins as Poisson count |
| 20 | Maher & Stevenson 1988 | Origin when interval between sterilising impacts > establishment time ([Nature](https://www.nature.com/articles/331612a0)) | Impact flux; origin timescale | Impact flux from lunar record | — | Qualitative time-varying π(t) / window |
| 21 | Sharma et al. 2023 (assembly theory) | A = Σ e^{a_i}(n_i − 1)/N_T; a ≳ 15 threshold (disputed) ([Wiki](https://en.wikipedia.org/wiki/Assembly_theory)) | Assembly index, copy number | Yes (MS/MS assembly indices) | Observable of organised matter, not R | None |
| 22 | Szostak 2003; Hazen et al. 2007 | I(E_x) = −log2 F(E_x) ([NAS](https://www.nationalacademies.org/read/11790/chapter/5)) | Fraction of configurations with function ≥ E_x | Yes for aptamers/ribozymes | — | **Fraction-of-founders factor inside F** |
| 23 | Johnston & Jarne Cupons 2026 | ρ(FV⁻¹) for autocatalysis via ALT-graph ([arXiv](https://arxiv.org/abs/2610.01636)) | Autocatalysis/leak/transition Jacobian split | No | **NGM spectral-radius R for chemistry**: direct precedent | None |
| 24 | Kendall 1948; Uecker & Hermisson 2011; Orr & Unckless 2008/2014; Wilson et al. 2017; Antia et al. 2003 (outside OoL) | Rate N(t)·u·P_est(t); P = 1 − exp(−∫…); time-varying branching survival; emergence with R0 ([eScholarship](https://escholarship.org/content/qt20088023/qt20088023.pdf?v=lg); [Am Nat](https://www.journals.uchicago.edu/doi/full/10.1086/673914); [PLoS Genet](https://journals.plos.org/plosgenetics/article?id=10.1371%2Fjournal.pgen.1004551); [RePEc](https://ideas.repec.org/a/nat/nature/v426y2003i6967d10.1038_nature02104.html)) | Supply of mutants/introductions; establishment | Yes (rescue experiments; Martin et al. 2013) | R0 or mutant growth | **Identical skeleton to σ = F·π, Λ, 1 − e^{−Λ}** |

### Inferences (novelty verdict)
- **Known (not new):**
  - P(origin by T) = 1 − e^{−Λ} with Λ = λ(T − t_min) (Spiegel & Turner 2012; Scharf & Cronin 2016 Eq. 3; Chen & Kipping 2018; Kipping 2020/2025).
  - Supply × per-unit probability decomposition of λ (Scharf & Cronin; Jeancolas Eq. 3; Wu & Higgs's region count).
  - The threshold R = r·q·τ > 1 (Eigen's A·Q > D; King's decay threshold).
  - The spectral-radius/NGM threshold for several kinds (Jain & Krishna 1998; Blokhuis et al. 2020; Johnston & Jarne Cupons 2026).
  - Establishment/extinction probability of a single autocatalytic founder via branching processes (Bagley et al. 1991; Blokhuis et al. 2020; Shay et al. 2015).
  - The full F·π·Kendall construction, in evolutionary rescue and emergence theory.
- **Reformulations:**
  - R = r·q·τ is Eigen's selective value divided by D, in new notation.
  - The balance equation with fresh supply, loss and autocatalytic production is the linearised Wu & Higgs / Nowak & Ohtsuki prelife-to-life model. Its "influx" and "sequestration" terms parallel Scharf & Cronin's E^n and f_l.
  - Λ = ∫σ dt is the time-inhomogeneous generalisation of Spiegel & Turner's λ(t − t_min).
- **Apparently new (no prior source found in these searches):**
  - (a) An explicit decomposition of the astrobiological abiogenesis hazard into founder-appearance rate × time-varying establishment probability. Scharf & Cronin mention a survival factor; Jeancolas flags the encounter problem; neither formalises it.
  - (b) Linking π(t) to the *same* environmental parameters that set the maintenance threshold, via Kendall's formula. This yields testable predictions: the hazard vanishes continuously (∝ 1 − 1/R) as R → 1⁺; impact or dry–wet environmental fluctuations act through π(t), not only through F; and the λ inferred by Spiegel & Turner and Kipping constrains only the product ∫F·π.
  - (c) The paired-measurement experimental programme: limiting-dilution π̂ versus independently measured r, q, τ.
  - The novelty is that of a **cross-field transfer and unification**, not a new theorem. A referee familiar with evolutionary rescue will recognise the mathematics at once. The paper should cite that literature and Blokhuis et al. as the closest origin-of-life precedent.
- **Validity caveats the proposal must handle, or the claim weakens:**
  - (i) π = 1 − 1/R holds only for linear birth–death with exponential lifetimes. Other offspring distributions (e.g. Blokhuis's binary split) give different π for the same mean.
  - (ii) Cooperative or second-order autocatalysis (Wu & Higgs's kφ², cooperative replicases) makes single founders non-viable. Establishment is then a nucleation event, so "founder" must mean a critical nucleus and π is a barrier-crossing probability.
  - (iii) In spatial or finite systems, establishment can require more than R > 1 (Shay et al.: the spread region is narrower than the stability region).
  - (iv) Parasites and error catastrophe (Eigen, the stochastic corrector, Matsumura) can make π depend on the composition of the founder population, not only on R.

### Gaps
- The novelty verdict rests on targeted web searches (Google-like and Europe PMC/arXiv), not on an exhaustive citation-graph search. A forward-citation check of Blokhuis et al. 2020, Shay et al. 2015, Wu & Higgs 2012 and Scharf & Cronin 2016 for any paper combining "rate × establishment" would strengthen (or overturn) the "apparently new" claim.
- Several classic primary sources were characterised from secondary sources or background knowledge rather than re-read: Eigen 1971, Eigen & Schuster's hypercycle papers, Gánti, Szathmáry & Demeter 1987, Segrè et al. 2000, Walker & Davies 2013, Kendall 1948, Martin et al. 2013, Takeuchi & Hogeweg, and Bagley et al. 1991.
