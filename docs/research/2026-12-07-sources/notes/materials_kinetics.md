# Measured kinetics of self-producing and templating material classes (r, q, τ for R = r·q·τ)

**Scope note on units and on what is "measured".** Throughout, `r` = production rate of new units by existing units (per existing unit per unit time, or an exponential growth constant where the system is genuinely exponential), `q` = fidelity (per-site, or fraction of products that are functional/perfect — these are *different* quantities and are labelled), `τ` = lifetime/half-life of the replicating unit under the same conditions. **Every row marked `[INFERRED]` is a calculation I performed from cited values, not a number reported by the authors.** Where only a yield at a single time point exists, it is labelled as a yield, not a rate. Where τ was not measured in the same study, that is stated as a gap rather than borrowed from another condition.

**A recurring structural problem with this literature:** almost no system has r, q and τ measured *under the same conditions*. The RNA ligase replicators have r (excellent) but no per-site q and no τ. The polymerase ribozymes have q (excellent) and now one τ, but r only as a yield-per-N-days. The nonenzymatic systems have per-site r and per-site q but no τ. The peptide/macrocycle replicators have growth *order* but almost no absolute rate constants and no τ at all. This is the single most important thing for the report-writer to convey.

---

## RNA: cross-catalytic ligase replicators, class I ligase-derived polymerase ribozymes, the 45-nt self-copying ribozyme, and Qβ replicase as reference

### Takeaway

The RNA ligase cross-replicators are the only origin-of-life-relevant system with a cleanly measured exponential growth constant (up to 0.14 min⁻¹, 5 min doubling), but they have no reported per-site fidelity and no lifetime; conversely the polymerase ribozymes have precisely measured per-nucleotide fidelity (85.6–94.1%, with 97.4% reported for one triplet polymerase) and now one measured ribozyme half-life (~117 days for the 45-nt QT45 at −7 °C), but their production rate is only ever reported as a percent yield after days-to-months. No RNA system yet has R ≥ 1 for copying a unit as long as itself.

### Cited Findings

#### Cross-catalytic / self-replicating ligase ribozymes (r is well measured; q and τ are not)

| System | r (measured) | q | τ | Conditions | Source |
|---|---|---|---|---|---|
| Cross-replicating RNA enzymes E/E′ (R3C ligase lineage) | Self-sustained **exponential** amplification, **doubling time ≈ 1 h**; can be continued indefinitely | Not reported as per-site error rate; recombinant replicators arose and came to dominate mixed populations | Not reported | 0.1 µM each E and E′, 5.0 µM each substrate A/A′ and B/B′, 25 mM MgCl₂, 50 mM EPPS pH 8.5, 42 °C, 10 h | Lincoln & Joyce 2009, Science 323:1229–32 — [DOI](https://doi.org/10.1126/science.1167856); conditions from the [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC2652413) |
| Same system, kinetic dissection | **Doubling time ≈ 20 min**; the *catalytic* rate of the underlying enzymes is **~100-fold faster** than the observed replication rate; the generation time is limited chiefly by substrates forming nonproductive complexes | Not reported | Not reported | 25 mM MgCl₂, 50 mM EPPS pH 8.5, 44 °C (per Joyce-lab reports of this result) | Ferretti & Joyce 2013, Biochemistry 52:1227–35 — [DOI](https://doi.org/10.1021/bi301646n) |
| Evolved self-replicating ligase ribozyme | **Exponential growth rate 0.14 min⁻¹**, i.e. **doubling time 5 min**; close to the ceiling of **0.21 min⁻¹ imposed by the rate of product release**; sufficient for **>80 logs of growth per day** | Not reported as per-site error rate; the paper frames population diversity as limited by catalytic efficiency, not by fidelity | Not reported | Directed evolution product; cross-replicates with a partner enzyme giving mutual exponential growth | Robertson & Joyce 2014, Chem Biol 21:238–45 — [DOI](https://doi.org/10.1016/j.chembiol.2013.12.004) |
| Cross-catalytic hexadeoxynucleotide replicator (von Kiedrowski, chemical ligation of aminotrinucleotides) | Kinetic evidence that **cross-catalytic replication of complementary templates is about as efficient as autocatalytic replication of self-complementary templates**; seeding with a labelled template selectively stimulated synthesis of that sequence | Information transfer demonstrated (sequence-selective stimulation) but no error rate per site reported | Not reported | Four trimeric precursors competing for combinatorial synthesis of four templates | Sievers & von Kiedrowski 1994, Nature 369:221–4 — [DOI](https://doi.org/10.1038/369221a0) |
| Azoarcus ribozyme fragment self-assembly networks | A specific **three-membered cooperative network has highly cooperative growth dynamics** and **outgrows selfish autocatalytic cycles** when competed directly | Not reported numerically | Not reported | RNA fragment mixtures that self-assemble into self-replicating recombinase ribozymes | Vaidya et al. 2012, Nature 491:72–7 — [DOI](https://doi.org/10.1038/nature11549) |

#### Class I ligase-derived polymerase ribozymes (q is well measured; r is a yield)

| Ribozyme | Production (measured) | q per nucleotide | τ | Conditions | Source |
|---|---|---|---|---|---|
| **R18** (class I ligase-derived, Bartel lab) | Extends primer by **up to 14 nt**; polymerization general in primer/template sequence | **1088 of 1100 sequenced nucleotides matched the template → 98.9%** (cloned/sequenced +11 products) | **half-life ≈ 16 days** (reported as comparison in the 2026 QT45 paper, under that paper's standard conditions) | NTP substrates, RNA template/primer | Johnston et al. 2001, Science 292:1319–25 — [DOI](https://doi.org/10.1126/science.1060786); τ from [Gianni et al. 2026](https://doi.org/10.1126/science.adt2760) |
| **tC19Z** | Synthesizes RNAs **up to 95 nt**; accurate synthesis of an active hammerhead ribozyme from an RNA template | Not reported numerically in abstract | Not reported | Recombination of traits from separate ribozyme lineages | Wochner et al. 2011, Science 332:209–12 — [DOI](https://doi.org/10.1126/science.1200752) |
| **tC9Y / in-ice evolved polymerases** | Synthesis in water ice down to **−19 °C**; with a 5′ extension, catalyses synthesis of an RNA **longer than itself, adding up to 206 nt** | Described as "accurate"; no per-nt number in abstract | Not reported | Water ice as RNA-stabilizing medium; sub-zero temperatures | Attwater, Wochner & Holliger 2013, Nat Chem 5:1011–8 — [DOI](https://doi.org/10.1038/nchem.1781) |
| **5TU + t1 triplet polymerase** (mutualistic RNA heterodimer) | Uses **trinucleotide triphosphates (triplets)**, which cooperatively invade and unravel stable RNA secondary structure; synthesizes **its own catalytic subunit (+) and (−) strands in segments**, which assemble into a new active ribozyme | **89.5%** per-nt on the seq0-HH template (measured in the 2026 QT45 paper, at CHES-KOH pH 9) | Not reported | Triplet substrates; primer-free and bidirectional modes possible | Attwater et al. 2018, eLife 7:e35255 — [DOI](https://doi.org/10.7554/eLife.35255); fidelity datum from [Gianni et al. 2026](https://doi.org/10.1126/science.adt2760) |
| **t5+1** triplet polymerase | — | **97.4%** per-nt (as reported for that ribozyme, cited in the 2026 paper) | Not reported | — | via [Gianni et al. 2026](https://doi.org/10.1126/science.adt2760) |
| **24-3** polymerase | **Amplifies short RNA templates >10,000-fold** in an RNA-catalysed form of PCR; synthesizes aptamers, ribozymes, and tRNA in low yield | Not reported in abstract | Not reported | In vitro evolved for synthesis of functional RNA from an RNA template | Horning & Joyce 2016, PNAS 113:9786–91 — [DOI](https://doi.org/10.1073/pnas.1610103113) |
| **52-2** polymerase | Synthesizes the class I ligase as **three separate strands** that assemble into a functional ligase, and their complements; **ligase synthesis yield 2% in 24 h**; hammerhead yields per 24-h round **18% (HHR+), 23% (HHR−)** | **85.6%** single-pass (HHR− synthesis, 200 mM Mg²⁺); **81.4%** for reciprocal HHR−/HHR+ synthesis; **84.1%** from the earlier ligase-synthesis measure. **Only a very small fraction of assembled ligases retain catalytic activity, because of disabling mutations** | Not reported | 25 °C; 50 mM Tris-HCl pH 8.3; 4 mM each NTP; 0.05% Tween-20; 100 nM polymerase and 100 nM template; anneal 80 °C/30 s → 17 °C; 200 mM Mg²⁺ for the 52-2 hammerhead replication | Tjhung et al. 2020, PNAS 117:2906–13 — [DOI](https://doi.org/10.1073/pnas.1914282117); fidelity/yield numbers from [Papastavrou et al. 2024](https://doi.org/10.1073/pnas.2321592121) |
| **71-89** polymerase (higher fidelity) | Hammerhead yields per 24-h round **11% (HHR+), 7% (HHR−)**; sustained 8 rounds of hammerhead replication + selection without loss of function; polymerization time reduced from 20 h to 1 h over the evolution campaign | **90.9%** single-pass (HHR−, 50 mM Mg²⁺); **89.1%** reciprocal synthesis; lower fidelity for HHR− than HHR+ | Not reported | 25 °C; 50 mM Tris-HCl pH 8.3; 4 mM each NTP; 0.05% Tween-20; 8% PEG8000; 50 mM Mg²⁺; 100 nM polymerase and template; 24 h synthesis + 30 min cleavage per round | Papastavrou, Horning & Joyce 2024, PNAS 121:e2321592121 — [DOI](https://doi.org/10.1073/pnas.2321592121) |

Additional measured dependences and threshold statements from Papastavrou et al. 2024 ([DOI](https://doi.org/10.1073/pnas.2321592121)):
- **High Mg²⁺ lowers fidelity**, probably by stabilizing mismatches; Mg²⁺ was reduced from 200 mM to 83 mM over the polymerase evolution rounds. Errors were scored as substitutions, insertions and deletions.
- **Error-threshold arithmetic given by the authors:** for the 27-nt copied hammerhead the naive limit is ~1/27 ≈ **3.7% per nucleotide** (so 89.1% fidelity clears it); for the 182-nt polymerase the naive limit is ~**0.5% per nucleotide**, and the authors state that **97–98% fidelity would likely suffice for the polymerase to evolve itself**. Empirical fitness landscapes for other ribozymes suggest the true limit can be up to ~7-fold more permissive than the naive one.
- **Evolutionary consequence, measured:** the low-fidelity 52-2 lineage **lost hammerhead activity by round 8** (Shannon entropy reached 0.97, i.e. population diverging to random sequence); the 71-89 lineage retained and improved activity, evolving variants with **3- to 8-fold higher fitness** than the starting Seq0 (Seq15 and Seq3 each ~30% of progeny after one round vs 4% for Seq0).

#### QT45 — the 45-nt self-copying polymerase ribozyme (the 94.1% figure)

Source: **Gianni E, Kwok SLY, Wan CJK, Goeij K, Clifton BE, Colizzi ES, Attwater J, Holliger P. "A small polymerase ribozyme that can synthesize itself and its complementary strand." Science 391(6789):1022–1028 (2026)** — [DOI](https://doi.org/10.1126/science.adt2760), [PMC7618777](https://pmc.ncbi.nlm.nih.gov/articles/PMC7618777). This is the paper behind the "45-nt, 94.1% per-nucleotide fidelity" claim; it was published in **February 2026**, so it is within the requested 2025–2026 window.

| Quantity | Value | Conditions |
|---|---|---|
| Size | **QT45 = 45 nt**; sibling **QT51 = 51 nt**. 5TU is >5× larger than QT51 | — |
| Rate constant (the only one given) | **k_obs ≈ 0.06 min⁻¹ for triplet addition — for QT51, not QT45** | as below |
| Yield, QT51 on 60-nt CGU-repeat template (product longer than the ribozyme) | **3% in 14 days** | 0.25 µM primer F10, 0.25 µM template, 0.25 µM QT51, 10 µM pppCGU, 0.05% Tween 20, 50 mM MgCl₂, 50 mM CHES-KOH pH 9, frozen at **−7 °C** |
| Yield, QT45 synthesizing hammerhead seq0-HH, defined triplets | **1.88% in 65 days** | 0.25 µM primer, 0.25 µM template, **2.5 µM QT45**, 1.25 µM each triplet, 0.25 µM downstream oligo, 0.05% Tween 20, 50 mM MgCl₂, 50 mM CHES-KOH pH 9, −7 °C |
| Yield, same with all 64 NNN triplets | **0.39% in 65 days** | as above but 64-triplet random pool |
| Yield, QT45 **(−) strand** synthesis, NNN pool | **0.24% in 72 days** | 8 nM primer, 8 nM template, **80 nM ribozyme**, 50 nM each substrate, 0.01% Tween 20, **0.4 mM MgCl₂**, 1.2 mM KCl, 1 mM CHES-KOH pH 9, −7 °C |
| Yield, QT45 **(+) strand self-synthesis**, defined substrates + supplied hexamer | **0.17% in 72 days**, with **one pH–heat–freeze cycle** to favour strand separation | as above |
| **q, per nucleotide, (−) strand with NNN pool** | **94.1%** — this is the headline figure, and it belongs to the **complementary-strand** reaction, not to self-copying | as above |
| **q, fraction of full-length (−) strands that are perfect** | **10.9%** | as above |
| **q, (+) strand self-synthesis, fraction of full-length products perfect** | **43.4%** | defined substrates |
| q, per nucleotide, seq0-HH products | **92.6% average**; **42.2% of full-length products perfect with defined triplets, 8.5% with the random pool** | as above |
| Peer comparisons measured on the same template | 71-89 **90.9%**; 5TU **89.5%** (different assay pH); t5+1 **97.4%** as reported for that ribozyme | — |
| **τ (lifetime of the replicating unit) — measured** | **QT45 half-life ≈ 117 days** under standard reaction conditions; **R18 half-life ≈ 16 days** for comparison. The authors attribute QT45's enhanced stability to its small size | "standard reaction conditions" = the −7 °C, pH 9, 50 mM MgCl₂ regime above |
| Generality | QT45 copied the **hammerhead ribozyme**; the product hammerhead was catalytically active, with initial cleavage rate **0.00570 ± 0.00001 min⁻¹** vs **0.0301 ± 0.0001 min⁻¹** for wild-type seq0-HH, i.e. **18.9 ± 0.1% of wild-type activity** | triplicate time courses, single-exponential fits, R² ≥ 0.999 |
| Authors' own threshold model | At the observed fidelities (92.6%, 94.1%) the model predicts **active variants would be <0.5% of the population**; at 97.4% fidelity, **~12%** | — |
| Doubling time / replication cycle time | **Not reported.** The two copying steps were run as separate reactions, not as a continuous cycle | — |

#### Qβ replicase / Spiegelman monster as reference

| Quantity | Value | Source |
|---|---|---|
| Kinetic model | A reaction mechanism for single-stranded RNA replication by Qβ replicase that reproduces the extensive experimental data, describable with formulas analogous to conventional enzyme kinetics; steady-state and dynamic regimes | Biebricher, Eigen & Gardiner 1983, Biochemistry 22:2544–59 — [DOI](https://doi.org/10.1021/bi00279a036) |
| Template size | MDV-1 is **221 nt**, much smaller than Qβ RNA | reported in search results for [PMC3405988](https://pmc.ncbi.nlm.nih.gov/articles/PMC3405988) — **not verified against the primary text** |
| Qβ error rate | Estimates cluster near **10⁻⁴ substitutions per nucleotide per round of copying**, but published estimates **span two orders of magnitude**, with methodological differences the likely cause | reported in search results for [PMC3405988](https://pmc.ncbi.nlm.nih.gov/articles/PMC3405988); consistent with the RNA-virus range in [Sanjuán et al. 2010](https://doi.org/10.1128/JVI.00694-10) — **treat as uncertain** |
| Spiegelman serial-transfer experiment | Mills, Peterson & Spiegelman 1967, PNAS 58(1):217–224: serial transfers with synthesis intervals adjusted to select the first molecules completed; shorter RNA variants emerged ("Spiegelman's monster") | [PMC335620](https://pmc.ncbi.nlm.nih.gov/articles/PMC335620) |

### Inferences

- `[INFERRED]` **QT45 self-copying R is ~10⁻⁴, four orders of magnitude below the threshold.** Taking the (+) strand self-synthesis reaction at face value: product = 0.17% × 8 nM primer = 13.6 pM made by 80 nM ribozyme in 72 days, so **r ≈ 1.7 × 10⁻⁴ copies per existing ribozyme per 72 days ≈ 2.4 × 10⁻⁶ day⁻¹**. With q = 0.434 (fraction of full-length products that are perfect) and τ = 117 days, **R = r·q·τ ≈ 1.2 × 10⁻⁴**. This assumes the quoted yield is the fraction of primer converted to full-length product and that the ribozyme concentration is the right denominator for "existing units"; both assumptions should be checked against the paper's methods before the number is used in a simulation.
- `[INFERRED]` **Per-site fidelity translates brutally into per-unit fidelity.** At the measured 94.1% per nucleotide, a 45-nt unit copied end-to-end gives 0.941⁴⁵ ≈ **6.4 × 10⁻²** perfect products — close to the authors' separately measured 10.9% for (−) strands, so the per-site figure is roughly self-consistent. At 71-89's measured 90.9% per nucleotide, copying its own 182 nt gives 0.909¹⁸² ≈ **3 × 10⁻⁸**, which is the quantitative reason self-replication of a polymerase ribozyme has not been achieved; it also matches the authors' own statement that 97–98% would be needed.
- `[INFERRED]` **For the ligase replicators, q in the R-formula sense is not the missing parameter — τ is.** These systems achieve r = 0.14 min⁻¹ and are limited by product release (0.21 min⁻¹) and by nonproductive substrate complexes, not by copying errors; a simulation should treat them as high-r/unknown-τ and should not import a fidelity value from the polymerase ribozymes, which are a mechanistically different class (template-directed polymerization vs. ligation of two preformed half-molecules, where "fidelity" means substrate discrimination over ~2 junctions rather than ~N nucleotides).
- `[INFERRED]` The 100-fold gap between catalytic rate and replication rate that Ferretti & Joyce measured means that for this class, **r is set by substrate availability and sequestration, not by catalysis** — so r should be modelled as concentration-dependent, not as a fixed constant.

### Gaps

- **No per-site error rate has been published for any of the cross-catalytic ligase replicators** (Lincoln & Joyce, Ferretti & Joyce, Robertson & Joyce). Their abstracts and the retrieved text report growth rates and recombination, not fidelity. q for this class must be flagged as unmeasured.
- **No lifetime/degradation measurement for any ligase replicator or for any polymerase ribozyme other than QT45 and R18.** In particular there is no measured RNA half-life at 25 °C / pH 8.3 / 50–200 mM Mg²⁺, which is exactly where the Joyce-lab polymerase data were taken. τ at those conditions will be far shorter than QT45's 117 days at −7 °C, but I found no number.
- **Qβ replicase: I could not retrieve numeric rate constants, doubling times, or an authoritative error rate from the primary literature.** The 1983 Biebricher/Eigen/Gardiner abstract describes the model without giving parameter values, and the Mills/Peterson/Spiegelman 1967 figures I was asked about (74 transfers, 15× faster) could not be verified. Do not state a Qβ doubling time without opening those papers.
- **QT45 multi-turnover rate constants** are only in a supplementary figure; no doubling time or replication-cycle time is reported, and the two strand-copying steps were separate reactions. Also unconfirmed: whether the ice is eutectic (the abstract says "mildly alkaline eutectic ice"; the methods excerpt says only "frozen at −7 °C").
- **Temperature and pH dependence of polymerase ribozyme fidelity** is reported only qualitatively (high Mg²⁺ lowers fidelity); I found no fidelity-vs-temperature or fidelity-vs-pH curve.

---

## Nonenzymatic template-directed copying (imidazolium-bridged dinucleotides) and its dependence on Mg²⁺, pH and temperature

### Takeaway

This is the best-parameterized class for r and q at the level of a single site: per-site addition rate constants span 0.35–85 h⁻¹ depending on which bridged dinucleotide is involved (a ~240-fold spread at fixed substrate concentration), and per-site error frequency has been measured on random templates at 5.8–13% depending on the ratio of bridged dinucleotides to free activated monomers — falling to 7.3% with isocyanide-based bridge-forming activation, and to 0.1–0.3% on defined G/C-only templates. No lifetime of the copied product was measured in any of these studies.

### Cited Findings

#### Mechanism and the rate-determining species

- Primer extension with 5′-phosphoryl-imidazole-activated nucleotides does **not** proceed by simple in-line substitution: two monomers first react with each other to form an **imidazolium-bridged dinucleotide intermediate**, which binds the template, and the primer's 3′-OH then displaces an activated nucleotide as the leaving group. The initial rate depends on the **pH and concentration at which the activated monomer was held before the reaction**; NMR confirms pH-dependent formation of the bridged species. — Walton & Szostak 2016, JACS 138:11996–12002 — [DOI](https://doi.org/10.1021/jacs.6b07977)
- 2-aminoimidazole (2AI) activation gives a **10–100-fold rate enhancement over 2-methylimidazole**, and the advantage is at least partly due to the greater stability of the bridged intermediate. — reported in search results for the 2017 JACS 2AI work, [PMC6326525](https://pmc.ncbi.nlm.nih.gov/articles/PMC6326525) — *not verified against the primary text*

#### r: per-site rate constants (Ding, Zhou, Giurgiu & Szostak — "Kinetic explanations for the sequence biases observed in the nonenzymatic copying of RNA templates", Nucleic Acids Res; [PMC8754633](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8754633/), [bioRxiv preprint](https://www.biorxiv.org/content/10.1101/2021.10.06.463393.full.pdf))

Conditions for all of the following: **1.5 µM primer, 2.5 µM template, 3.5 µM helper oligo, 100 mM MgCl₂, 200 mM Tris-Cl pH 8.0.** The reaction temperature is not stated in the paper.

| Parameter | Slowest | Fastest | Spread |
|---|---|---|---|
| k_obs at 5 mM bridged dinucleotide | **U\*U, 0.35 h⁻¹** | **C\*G, 84 h⁻¹** | ~240× |
| k_obs,max (saturating substrate) | **U\*U, 5.7 h⁻¹** | **C\*G, 85 h⁻¹** | ~15× |
| K_m | **G\*G, 0.0071 mM** | **U\*U, 54 mM** | >7,000× |

- Orientation matters: 5′-U\*G 41 h⁻¹ vs 5′-G\*U 10 h⁻¹ (~4×); 5′-U\*A 11 h⁻¹ vs 5′-A\*U 1.7 h⁻¹ (~6×). K_m: G\*C 1.4 mM vs C\*G 0.03 mM; G\*U 11 mM vs U\*G 0.80 mM. Pyrimidine-upstream orientation binds 8–47× more tightly for pyrimidine/purine pairs.
- Downstream-base effect with N2 = G: k_obs order **U < G < A < C** for N1.
- **Intermediate stability (a τ for the *substrate*, not the product):** under the extension conditions, **A\*C half-life ≈ 135 min** and **A\*U ≈ 120 min** (95% and 94% intact at 10 min); **C\*C half-life ≈ 245 min (0.17 h⁻¹)** measured in prior work at 90 mM Tris pH 8.3–8.4, 90 mM MgCl₂.
- Conformational determinant: k_obs,max correlates with the C3′-endo/C2′-endo sugar pucker ratio across 2′-modified G\*G analogues (LNA fastest, DNA slowest).
- Longer bridged substrates are much better: a monomer bridged to a dinucleotide-length oligo (A\*CG vs A\*C) gives **~7× k_obs,max, >20× better binding, ~150× better k_obs,max/K_m**; a trimer-bridged monomer is stated to bind ~1000× more tightly than a simple dinucleotide. 2′-modified sC\*sC reaches **k_obs,max = 220 h⁻¹**.

#### q: per-site error frequencies on random templates (Duzdevich, Carr, Ding, Zhang, Walton & Szostak 2021, Nucleic Acids Res 49:3681–3691 — [DOI](https://doi.org/10.1093/nar/gkab173))

| Condition | Error frequency (mismatches / all incorporations) | Time |
|---|---|---|
| 20 mM 2AIrN, standard | **11%** | 24 h |
| 100 mM 2AIrN | **13%** | 24 h |
| 10 mM 2AIrN + methyl-isocyanide bridge-forming activation | **7.3%** | 24 h |
| 20 mM OAt-activated nucleotides (no bridged dinucleotides formed) | **44%** | not stated |
| Purified bridged dinucleotides vs standard | **5.8% vs 8.5%** at 1 h; **6.4% vs 7.3%** at 3 h | 1 h / 3 h |

- **The error rate is set by the ratio of free activated mononucleotides to bridged dinucleotides**: that ratio is ~14 at 20 mM 2AIrN and ~50 with 100 mM free 2AI. Correct products show the sequence signature of the bridged-dinucleotide mechanism; mismatches show the signature of direct reaction of the primer with activated mononucleotides.
- Per-base correct incorporation at position 1: **rG 95.1%, rC 94.2%, rU 88.4%, rA 54%**. With defined G/C templates and only 2AIrG + 2AIrC present: **99.9% (rG) and 99.7% (rC)**.
- Terminal base pairs are correct **86%** of the time at 20 mM 2AIrN; **95% of mismatches are terminal** (vs 73% of correct incorporations); **49% of mismatches that do extend are followed by another mismatch**. Most common mismatches: **A:G at position 1, G:U downstream**.
- Product length distribution (a yield, not a rate): at 20 mM 2AIrN — **13.5% +1, 1.5% +2, 0.5% +3, <0.13% +4**; at 100 mM — **27% +1, 10.4% +2, 6.6% +3, <3.1% +4**.
- Sequencing error floor: **0.062 ± 0.13% per base identity**.
- Conditions: standard = **1 µM hairpin, 20 mM 2AIrN, 50 mM MgCl₂, 24 h, ~23 °C** (42 °C heated lid), 30 µL. Isocyanide route = **10 mM 2AIrN, 30 mM MgCl₂, 200 mM MeNC, 200 mM 2-methylbutyraldehyde, 200 mM HEPES pH 8, ~23 °C, 24 h**. NMR monitoring: 10 mM each of four 2AI monomers in 200 mM deuterated Tris-Cl pH 8 at 25 °C; bridged dinucleotides accumulate to roughly the 1 mM range.

#### Post-mismatch stalling: a kinetic amplifier of fidelity

- **Most mismatches decrease the rate of primer extension by more than two orders of magnitude** relative to a matched Watson–Crick control. Because accurate copies therefore finish faster and begin a second round sooner, the theoretical limit on genomic information content may be substantially higher than the raw per-site error rate implies. — Rajamani, Ichida, Antal, Treco, Leu, Nowak, Szostak & Chen 2010, JACS 132:5880–5 — [DOI](https://doi.org/10.1021/ja100780p)

### Inferences

- `[INFERRED]` **Nonenzymatic copying has two very different r values depending on what is being modelled.** Per-site on an optimized defined template with a helper oligo, r ≈ 10–85 h⁻¹ (C\*G, G\*C-rich); but the whole-copy throughput on random four-base templates is so low that only 13.5% of primers gain even one nucleotide in 24 h. A simulation must not use the single-site k_obs as the per-unit production rate. The gap is attributable to sequence/structure dependence and the >7,000-fold K_m spread, with U-rich sites as the bottleneck.
- `[INFERRED]` **q is tunable by chemistry, not just by sequence.** Because the error frequency tracks the mononucleotide:bridged-dinucleotide ratio, a model can treat q as a function of activation chemistry: ~0.56 (OAt, no bridges) → ~0.89 (20 mM 2AI) → ~0.927 (isocyanide activation) → ~0.94 (purified bridged dinucleotides) → ~0.998 (two-letter G/C alphabet). The two-letter alphabet result is the only nonenzymatic condition whose per-site fidelity approaches what the error-threshold arithmetic demands.
- `[INFERRED]` Combining the Duzdevich error frequency with Rajamani's stalling result, the *effective* q for a population undergoing repeated rounds is higher than the single-pass q, because mutant copies are kinetically penalized by >100-fold at each subsequent step. This is a mechanism a simulation could represent as a q-dependent r rather than as independent parameters.

### Gaps

- **No measured Mg²⁺ dependence or pH dependence of the primer-extension rate in the Ding et al. dataset** — those conditions were deliberately held fixed (100 mM MgCl₂, pH 8.0). The pH dependence that is documented is of *bridged-intermediate formation* (Walton & Szostak), not of the extension step itself.
- **No reaction temperature reported** in the Ding et al. kinetics paper; the Duzdevich work is at ~23 °C only. So the temperature dependence requested for this class is not available from these sources.
- **No lifetime (τ) of the copied RNA product measured in any of these studies.** Duzdevich et al. report no RNA degradation or primer half-life; the only decay numbers are for the bridged dinucleotide *substrates* (120–245 min). τ for nonenzymatic RNA products must be flagged as unmeasured.
- **No exponential growth rate and no R for this class** — these are single-round, primer-extension experiments, not replicating systems. Any R computed for nonenzymatic copying is a construction, not a measurement.

---

## Self-replicating peptides, self-replicating macrocycles, amyloid/prion templated growth, and formose autocatalysis

### Takeaway

These classes are rich in demonstrated autocatalysis but poor in the numbers R needs: the peptide replicators are characterized by growth *order* (parabolic, exponent 0.5) rather than by rate constants; the Otto macrocycle replicator has a measured growth order of 0.996 ± 0.166 (genuinely exponential, under agitation) but published no rate constants, lag times or decay data; amyloid proliferation has a well-established fibril-catalysed secondary-nucleation mechanism whose rate constants I could not retrieve numerically; and formose autocatalysis is kinetically described only as a lag/exponential/decay phase sequence with no agreed rate constant.

### Cited Findings

#### Self-replicating peptides

| System | Measured kinetics | Conditions | Source |
|---|---|---|---|
| 32-residue α-helical peptide based on the GCN4 leucine zipper; autocatalytic templating of thioester-promoted amide-bond condensation of a 15-mer and a 17-mer | **Parabolic growth**: initial rate of product formation correlates with the **square root of initial template concentration** (i.e. reaction order ≈ 0.5 in template) | Neutral, dilute aqueous solution | Lee, Granja, Martinez, Severin & Ghadiri 1996, Nature 382:525–8 — [DOI](https://doi.org/10.1038/382525a0) |
| Shortened coiled-coil peptide replicator (minimum length for coiled-coil formation) | Modulating coiled-coil stability gave **"remarkable catalytic efficiency"**; the gain comes from **very low background reaction rates**, bringing efficiency "close to naturally occurring enzymes" | pH-dependent; abstract reports no absolute rate constant | Issac & Chmielewski 2002, JACS 124:6808–9 — [DOI](https://doi.org/10.1021/ja026024i) |

#### Self-replicating macrocycles (Otto lab)

| Quantity | Value | Source |
|---|---|---|
| Growth order in replicator (seeded, hexamer seeds at 31, 63, 95, 127 µM) | **r = 0.996 ± 0.166** — consistent with **exponential** growth; the authors note the error bar does not exclude sub-exponential growth | Colomb-Delsuc, Mattia, Sadownik & Otto 2015, Nat Commun 6:7427 — [DOI](https://doi.org/10.1038/ncomms8427) |
| Simulated order | **1.000** with fibre breakage; **≈0.5** (parabolic) without breakage | same |
| Mechanism | Replicator self-assembles into fibres whose **ends** promote replication; agitation breaks fibres, creating more ends, which overcomes the self-inhibition that keeps most synthetic replicators parabolic | same |
| Conditions | **3.8 mM building block 1, 50 mM potassium borate buffer, pH adjusted to 8.1–8.2 with 2.0 M KOH**; default stirring **1,200 rpm**; rates tested 200/400/800/1,000/1,500 rpm. **Temperature not stated** | same |
| Fibre length vs agitation | **~745 nm at 200 rpm** → **97 nm at 1,500 rpm**; t₅₀ correlates linearly with average fibre length | same |
| Background rate | **Negligible**: unagitated libraries form only trimers and tetramers, no fibres by TEM, and **no significant hexamer even after one month** | same |
| Mechanosensitive selection | Two peptide-derived macrocyclic replicators emerge from a dynamic combinatorial library and compete for a common feedstock; **whether the sample is shaken or stirred determines which replicator dominates** | Carnall, Waudby, Belenguer, Stuart, Peyralans & Otto 2010, Science 327:1502–6 — [DOI](https://doi.org/10.1126/science.1182767) |

#### Amyloid / templated protein growth

- **Aβ42 proliferates by fibril-catalysed secondary nucleation, not by homogeneous primary nucleation**: once a small but critical concentration of fibrils has accumulated, new (toxic oligomeric) species are formed predominantly from monomer via a fibril-catalysed reaction, creating a positive feedback loop between monomeric and fibrillar forms. Established by combined kinetic measurements, selective radiolabelling and cell-viability assays. — Cohen, Linse, Luheshi, Hellstrand, White, Rajah, Otzen, Vendruscolo, Dobson & Knowles 2013, PNAS 110:9758–63 — [DOI](https://doi.org/10.1073/pnas.1218402110)
- The **macroscopic aggregation profile is governed by the combined constants k₊k_n and k₊k₂**, not by the individual rate constants; an Arrhenius analysis shows **k₊ and k_n increase with temperature while k₂ has a weak temperature dependence of the opposite sign**. — companion Cohen et al. paper, [PMC5911155](https://pmc.ncbi.nlm.nih.gov/articles/PMC5911155)
- A comparable Aβ40-vs-Aβ42 rate-constant table exists in **Meisl et al. 2014, PNAS** ([PMC4084462](https://pmc.ncbi.nlm.nih.gov/articles/PMC4084462)), which **cautions that the elongation rate and hence all derived parameters are accurate only to within a factor of ~3**.

#### Crystal/tile sequence replication (the one quantitative stand-in for Cairns-Smith-style mineral templating)

- **DNA tile ribbon crystals replicate combinatorial information by growth and scission, with no enzymes and no covalent bond formation: 99.98% of bits are copied correctly; 78% of 4-bit sequences are correct after two generations; roughly 40 sequence copies are made per growth front per generation.** The authors state this is accurate enough in principle for 1,000-fold replication of 4-bit sequences at 50% yield, and for Darwinian evolution. — Schulman, Yurke & Winfree 2012, PNAS 109:6405–10 — [DOI](https://doi.org/10.1073/pnas.1117813109)

#### Formose autocatalysis (Breslow)

- Breslow's mechanism: **glycolaldehyde catalyses the condensation of two formaldehyde molecules to produce an additional glycolaldehyde** — i.e. production of the catalyst by the catalyst. Formation of glycolaldehyde from two formaldehyde molecules is the **rate-determining step of the induction period**. — [Formose reaction overview](https://en.wikipedia.org/wiki/Formose_reaction) (secondary source; Breslow 1959 primary not retrieved)
- **Three kinetic phases**: a lag phase with little formaldehyde consumption, ending once glycolaldehyde and higher sugars pass a critical concentration. Cyanamide inhibits the kinetics while 2-aminooxazole does not. Time courses by HPLC/NMR/LC-MS at **50 °C with ~1 mM glycolaldehyde and 100 mM formaldehyde**, monitored over ~22 min. A competing Cannizzaro reaction steadily lowers pH and slows the reaction over longer timescales. — RSC Chemical Science 2023 — [DOI](https://doi.org/10.1039/d3sc03185c), [open-access HTML](https://pubs.rsc.org/en/content/articlehtml/2023/sc/d3sc03185c)
- **Seeding threshold**: a trace of glycolaldehyde, reported as low as **3 ppm**, suffices to initiate the reaction. — [Formose reaction overview](https://en.wikipedia.org/wiki/Formose_reaction) (secondary source; flag as unverified)
- Medium dependence: in AOT/TX/CTAB reverse micelles **no induction period** is observed, whereas the aqueous reference run shows an induction period of **0–50 min**. — reported in search results for the reverse-micelle formose study; *primary source not retrieved*

#### Self-reproducing lipid catalyst (adjacent class, measured only qualitatively here)

- Artificial membranes embedded with a **self-reproducing autocatalyst** continually form triazole phospholipids and membrane-bound oligotriazole catalysts from simpler precursors, sustaining **indefinite** phospholipid-bilayer formation and vesicle growth, and remodelling composition in response to the environment. No rate constants in the abstract. — Hardy, Yang, Selimkhanov, Cole, Tsimring & Devaraj 2015, PNAS 112:8187–92 — [DOI](https://doi.org/10.1073/pnas.1506704112)

### Inferences

- `[INFERRED]` **For R-formula purposes, the peptide and macrocycle replicators give the growth exponent, not r.** A parabolic replicator (order 0.5, Lee 1996; unagitated Otto systems) cannot give sustained exponential amplification at all, so R as defined (with r a per-unit production rate) is the wrong functional form for them; the Otto system is the one case where mechanical fibre breakage converts order 0.5 into order ~1.0, making the R formalism applicable. This mechanistic switch — mechanical energy input converting parabolic into exponential — is the most transferable finding in this group.
- `[INFERRED]` **The Otto replicator's q is effectively near 1 by construction but has never been measured as such.** Its "fidelity" question is which ring size forms (hexamer vs trimer/tetramer), and only hexamers form fibres; so the inheritance being propagated is ring size plus fibre end structure, not a sequence. A simulation treating it as a high-q replicator should flag that q is a categorical selectivity, not a per-site copying accuracy.
- `[INFERRED]` **Amyloid is the clearest case where r is autocatalytic in the mass of existing material, not in the number of units.** Secondary nucleation makes the generation rate of new aggregates proportional to fibril mass × monomer concentration, so r is not a per-unit constant; this is a different functional form from both ligation-based and template-based replication, and should be modelled separately.
- `[INFERRED]` The DNA-tile crystal result (99.98% per bit, ~40 copies per front per generation) is the only *measured* realization of the Cairns-Smith idea that crystal growth plus breakage can replicate information; its per-bit fidelity exceeds every RNA system cited here by more than two orders of magnitude, but it copies 4 bits, not 45 nucleotides, so the comparison is not like-for-like.

### Gaps

- **No numeric rate constants, doubling times or lag times for the Otto exponential replicator.** The paper gives growth order and fibre lengths; k_R and t₅₀ appear only in figures. **No decay or lifetime measurement at all** — the kinetic model explicitly assumes no replicator destruction. So τ for this class is unmeasured and the model does not even include it.
- **No reaction temperature reported** for the Otto macrocycle work.
- **No absolute rate constant for the Lee/Ghadiri or Issac/Chmielewski peptide replicators** from the sources retrieved — only growth order and qualitative efficiency statements. kcat/Km for the Chmielewski short replicator would need the full text.
- **Numeric k₊, k₂, k_n for Aβ42 could not be retrieved** (the PNAS and PNAS-companion full texts returned server errors and the search snippets did not include Table 1). The report-writer should pull Table 1 of [10.1073/pnas.1218402110](https://doi.org/10.1073/pnas.1218402110) and the Meisl 2014 table directly, and carry the stated factor-of-3 uncertainty.
- **Prion strain-propagation fidelity: no reliable measured values obtained.** My search on this specific topic failed at the search provider, so I have nothing to report on seeding rates or strain-fidelity measurements for prions as distinct from Aβ. This is a genuine hole in the picklist.
- **No agreed rate constant for formose autocatalysis.** The literature gives phase structure, induction periods (0–50 min aqueous at the cited conditions) and inhibitor effects, but the search did not surface a measured autocatalytic rate constant. Socha, Weiss & Sakharov, "Autocatalysis in the formose reaction", Reaction Kinetics and Catalysis Letters (1980) is the most likely primary source and was **not** checked. The 3 ppm seeding figure rests on a secondary source only.

---

## Fatty-acid vesicle growth and division, and compositional inheritance (GARD)

### Takeaway

Vesicle growth and division cycles are demonstrated repeatedly and in detail, but I could not retrieve a single numeric growth rate, division rate or cycle time from the primary sources — the retrievable content is mechanism, conditions and cycle counts. For compositional inheritance there is no measured fidelity at all; the only quantitative statement in the literature is a modelling result that compositional replication is too inaccurate for selection to maintain fitter composomes.

### Cited Findings

| System | What is measured | Conditions | Source |
|---|---|---|---|
| Myristoleate/fatty-acid vesicles + montmorillonite | Montmorillonite **accelerates** the spontaneous conversion of fatty-acid micelles into vesicles; clay particles and clay-adsorbed RNA become encapsulated; vesicles **grow by incorporating fatty acid supplied as micelles** and **divide without dilution of contents by extrusion through small pores**, giving **cycles of growth and division**. Micelles were added at the 2-min mark in the kinetic traces | Buffered aqueous solution; growth followed by FRET and light scattering | Hanczyc, Fujikawa & Szostak 2003, Science 302:618–22 — [DOI](https://doi.org/10.1126/science.1089904) |
| Large multilamellar oleate vesicles | Feeding with oleate micelles in a slow-solute-permeation regime transforms initially spherical vesicles into **long thread-like vesicles** (driven by transient surface-area/volume growth imbalance); **modest shear** then divides them into **multiple daughter vesicles without loss of internal contents**; protocells proceed through **multiple cycles of reproduction**; encapsulated RNA is distributed to the daughters. **5 equivalents of oleate micelles** were added to preformed vesicles | Oleate; gentle shear; pipetted into a hemacytometer for imaging | Zhu & Szostak 2009, JACS 131:5705–13 — [DOI](https://doi.org/10.1021/ja900919c) |
| Oleate vesicles containing RNA | Encapsulated RNA exerts **osmotic pressure** on the membrane that drives uptake of additional membrane components, so **osmotically swollen vesicles grow at the expense of relaxed vesicles, which shrink** — i.e. faster RNA replication could cause faster cell growth, with no genomic function beyond self-replication required. Vesicle growth occurs in **two phases (fast and slow)**, indicating two pathways for fatty-acid incorporation | Oleate vesicles, fatty-acid feeding | Chen, Roberts & Szostak 2004, Science 305:1474–6 — [DOI](https://doi.org/10.1126/science.1100757) |
| Compositional inheritance / GARD "composomes" | **Replication of compositional information is so inaccurate that fitter compositional genomes cannot be maintained by selection**; the system lacks evolvability, i.e. it cannot substantially depart from the asymptotic steady-state solution already built into the dynamical equations. The authors conclude this is a fundamental limitation of "ensemble replicators" | Theoretical/numerical analysis of the GARD-type model, **not an experiment** | Vasas, Szathmáry & Santos 2010, PNAS 107:1470–5 — [DOI](https://doi.org/10.1073/pnas.0912628107) |

### Inferences

- `[INFERRED]` **For the vesicle class, r and τ are properties of the compartment and q is the open question.** Growth is measured in surface-area terms and division is shear- or pore-driven, so r is best modelled as a surface-area accretion rate (not a per-unit copy rate) and division as a threshold event on the area/volume ratio. The Chen & Szostak osmotic-competition result means r for a vesicle is coupled to the replication rate of its contents, which is exactly the kind of coupling the R formalism would need to represent explicitly.
- `[INFERRED]` **q for vesicles is effectively unmeasured and, per Vasas et al., may be fundamentally low.** The one quantitative statement about compositional fidelity is negative and theoretical. A simulation should therefore treat lipid compartments as a high-r, unknown-q class, and should not assign them a fidelity value — the honest entry is "no measured q exists".
- `[INFERRED]` Zhu & Szostak's "no loss of internal contents" is the closest thing to a measured division fidelity in this class (content retention ≈ 100% vs significant loss under extrusion-forced division), but it is a fidelity of *contents partitioning*, not of composition inheritance.

### Gaps

- **No numeric vesicle growth rate, division rate or cycle time retrieved.** Both the Hanczyc 2003 and Zhu & Szostak 2009 full texts returned server errors on the Europe PMC route, and the search snippets gave only protocol details (5 equivalents of micelles; a 10-min micelle-addition step in a Methods in Enzymology protocol; micelles added at 2 min in Hanczyc's traces). Growth half-times for oleate vesicle feeding are almost certainly in those papers' figures and should be read directly from [10.1126/science.1089904](https://doi.org/10.1126/science.1089904) and [10.1021/ja900919c](https://doi.org/10.1021/ja900919c).
- **No measured pH/temperature/concentration dependence of vesicle growth rate** from these sources. A related finding — a strong dependence of initial growth velocity on initial vesicle size under flow (Hentrich & Szostak 2014) — appeared only in a search snippet and was not verified.
- **No measured fidelity for the GARD model or for any compositional-inheritance experiment.** Segré/Lancet's own fidelity claims were not located; the only retrieved quantitative treatment is the critical Vasas et al. analysis, which is a model, not a measurement. This should be reported as "no measured q; one modelling result argues q is too low for selection".
- **No measured lifetime (τ) of a fatty-acid vesicle** under any of these conditions.

---

## Viroids and RNA viruses: per-site error rates and replication rates; clay/mineral templating

### Takeaway

Viroids give the highest measured error rate of any biological replicator — 1/400 per site for chrysanthemum chlorotic mottle viroid — and RNA viruses span 10⁻⁶ to 10⁻⁴ substitutions per nucleotide per cell infection, which brackets the error-threshold region relevant to primitive replicons; these are the best-measured q values in the whole picklist. Replication *rates* for viroids were not found, and clay/mineral templating has no measured fidelity I could locate.

### Cited Findings

| System | q (measured) | Method | Source |
|---|---|---|---|
| **Chrysanthemum chlorotic mottle viroid (CChMVd)** | **Mutation rate 1/400 per site** — "the highest reported for any biological entity". Replication is mediated by host RNA polymerases and by embedded hammerhead ribozymes. The authors conclude such error-prone replication can only be tolerated by extremely simple genomes such as viroids and, presumably, the primitive replicons of the RNA world | Population frequency of nonviable genotypes: screening for changes that inactivated the viroid's hammerheads, using the principle that the frequency of nonviable genotypes equals the mutation rate | Gago, Elena, Flores & Sanjuán 2009, Science 323:1308 — [DOI](https://doi.org/10.1126/science.1169202) |
| **RNA viruses (23 viruses reviewed)** | **10⁻⁶ to 10⁻⁴ substitutions per nucleotide per cell infection (s/n/c)**; DNA viruses **10⁻⁸ to 10⁻⁶ s/n/c**. **Nucleotide substitutions are on average 4× more common than indels.** A negative correlation between mutation rate and genome size appears among RNA viruses but requires further testing. Retroviruses are **not** lower than other RNA viruses. Rates per nucleotide per *strand copying* tend to be lower than per cell infection, because some viruses undergo several rounds of copying per cell | Critical review of >40 original studies, with correction for selection bias by a new statistical method | Sanjuán, Nebot, Chirico, Mansky & Belshaw 2010, J Virol 84:9733–48 — [DOI](https://doi.org/10.1128/JVI.00694-10) |
| Clay/mineral templating (Cairns-Smith) | Montmorillonite is known to **catalyse the polymerization of RNA from activated ribonucleotides** and to accelerate micelle-to-vesicle conversion | — | Hanczyc, Fujikawa & Szostak 2003, Science 302:618–22 — [DOI](https://doi.org/10.1126/science.1089904) |

### Inferences

- `[INFERRED]` **The viroid number is the natural upper bound for a tolerable error rate at small genome size, and it is close to what the best ribozyme systems achieve.** 1/400 per site = 0.25% error, i.e. **q = 0.9975 per site**, which is better than every nonenzymatic and ribozymal system in this picklist except the two-letter-alphabet nonenzymatic case (99.7–99.9%) and the DNA-tile crystal (99.98%). The gap between q ≈ 0.9975 (a functioning ~250–400-nt replicon) and q ≈ 0.909–0.941 (the best polymerase ribozymes) quantifies exactly how far the RNA-world systems are from viroid-like autonomy.
- `[INFERRED]` Applying the naive error threshold q^L ≈ 1/e used by Papastavrou et al.: at 1/400 per site, the tolerable genome length is ~400 nt, which is the right order for CChMVd (~400 nt) — so the measured viroid rate sits essentially *at* its own error threshold. This supports using the naive threshold as a first-pass constraint in the simulation.

### Gaps

- **No replication rate (r) for any viroid** was retrieved — no doubling time, no copies per cell per hour, no rate constant. The Gago et al. report is a mutation-rate measurement only.
- **No lifetime (τ) for viroid or viral RNA** under defined conditions from these sources.
- **No measured fidelity for clay/mineral templating.** I found montmorillonite's catalytic role in RNA polymerization and vesicle formation, but nothing that measures information transfer from a mineral surface to a product — i.e. the Cairns-Smith hypothesis has, as far as these searches reach, **no measured q and no measured r**. The closest *measured* crystal-replication system is the DNA tile work (Schulman et al. 2012, above), which is not a mineral.
- Mineral-surface oligomerization rate constants (e.g. Ferris/Orgel montmorillonite work) were not searched for and should be checked if the picklist needs this class.

---

## HCN polymers and other autocatalytic polymer systems; and the τ problem (RNA lifetime)

### Takeaway

HCN polymerization is describable by an autocatalytic kinetic model at 75–90 °C but reverts to simple nth-order kinetics near 50 °C, and no comparable rate constant for prebiotically relevant conditions emerged from the search; separately, the single most load-bearing missing parameter across the whole picklist is τ — the only directly usable measured RNA lifetimes I found are QT45's ~117 days and R18's ~16 days at −7 °C/pH 9/50 mM Mg²⁺.

### Cited Findings

#### HCN and related autocatalytic polymerizations

| System | Measured kinetics | Conditions | Source |
|---|---|---|---|
| Aqueous HCN precipitation polymerization | Gravimetric kinetics fit by a **Kamal–Sourour autocatalytic model**, with a "significant autocatalytic effect" | **75–90 °C**, aqueous | Fernández et al. 2018, Phys Chem Chem Phys 20(25) — [DOI](https://doi.org/10.1039/C8CP01662C) |
| Ammonium cyanide polymerization | Autocatalytic model fits at **80–90 °C**, but at **~50 °C the reaction follows nth-order kinetics instead** — so the autocatalytic description is temperature-dependent | aqueous ammonium cyanide | Eur Polym J 2020 — [PDF](https://cab.inta-csic.es/wp-content/uploads/2021/04/marta_EurPolymJ_2020-1.pdf) |
| Aminomalononitrile (the HCN trimer), thermal bulk polymerization | DSC kinetics **well described by an autocatalytic model**; dehydrocyanation and deamination proposed as elimination steps | thermal bulk, DSC | Polymers 2023 — [PMC9919159](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9919159/) |
| HCN + cysteamine | **Sigmoidal kinetics driven by an autocatalytic feedback loop**, with pH rising and the newly formed liquid phase itself acting as catalyst, producing hydrophobic catalytic liquid compartments. The authors note that **earlier HCN polymerization reports show only weakly resolved lag and exponential phases**, so the autocatalytic contribution there is limited | aqueous, forms a separate liquid phase | JACS 2025 — [PMC12447481](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12447481/) |

#### τ: lifetime of the replicating unit

| Quantity | Value | Conditions | Source |
|---|---|---|---|
| **QT45 half-life** | **≈117 days** | "standard reaction conditions": −7 °C, 50 mM CHES-KOH pH 9, 50 mM MgCl₂ | Gianni et al. 2026, Science — [DOI](https://doi.org/10.1126/science.adt2760) |
| **R18 half-life** | **≈16 days** | same comparison | same |
| RNA phosphodiester cleavage mechanism | At neutral/alkaline pH, RNA degrades mainly by **internal transesterification promoted by specific base catalysis**, giving a maximum rate enhancement of **~100,000-fold over the background transesterification rate** under representative physiological conditions. Kinetic traces are first-order; **k = 0.014 min⁻¹ at pH 13.4 in 3.16 M KCl**, linear in ln(fraction remaining) over 3 half-lives. The 2′-OH pKa is read from the pH where k is half-maximal | 90 °C and pH-varied series; extrapolations stated | Li & Breaker 1999, JACS 121:5364–5372 — [DOI](https://doi.org/10.1021/ja990592p) |
| Extrapolated physiological half-life | Extrapolating from 90 °C / pH 7 data, the **half-life of the cleavage reaction at 37 °C is on the order of years** | 37 °C, pH 7 | reported in search results citing the Li & Breaker analysis — *extrapolation, not a direct measurement* |
| Mg²⁺ contribution | In a separate study, **Mg²⁺ was catalytically virtually inactive** compared with other cleaving agents studied | — | reported in search results — *secondary, unverified* |
| Bridged-dinucleotide substrate half-lives (for completeness) | **A\*C ≈ 135 min, A\*U ≈ 120 min** under extension conditions; **C\*C ≈ 245 min** at 90 mM Tris pH 8.3–8.4, 90 mM MgCl₂ | 100 mM MgCl₂, 200 mM Tris pH 8.0 | [PMC8754633](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8754633/) |

### Inferences

- `[INFERRED]` **HCN polymers do not currently qualify as a "production by existing material" class in the R sense.** What is measured is that a phenomenological autocatalytic *rate law* fits bulk conversion data at elevated temperature — not that existing polymer units produce new polymer units with any fidelity. There is no q and no unit identity, so R cannot be constructed. The HCN + cysteamine system is the strongest case, because the product phase is itself the catalyst, but that is compartment autocatalysis, not templated copying.
- `[INFERRED]` **The 7-fold ratio between QT45's and R18's half-lives under identical conditions suggests τ is strongly structure-dependent, not a generic "RNA" constant**, and the QT45 authors attribute the difference to size. A simulation should therefore not use one RNA τ across the ribozyme classes.
- `[INFERRED]` **τ is the binding constraint on R at warm temperatures and r is the binding constraint at cold ones.** The polymerase-ribozyme literature buys fidelity and processivity by working at −7 °C, where τ is ~117 days but a single copy takes 72 days; the ligase replicators buy r = 0.14 min⁻¹ at 42–44 °C, where RNA τ is unmeasured but must be far shorter. No published system has both simultaneously, which is a quantitative, citable statement of why no RNA replicator has achieved R ≥ 1 for a unit as long as itself.

### Gaps

- **No single comparable rate constant for prebiotic HCN polymerization** emerged across the four studies; conditions differ (aqueous precipitation, ammonium cyanide, thermal bulk DSC, HCN+cysteamine) and several are materials-science rather than early-Earth conditions. Comparison must be case by case.
- **The Li & Breaker rate equation as a function of pH, temperature, K⁺ and Mg²⁺ could not be retrieved** — the PDF copy returned HTTP 403 and the publisher page was not fetched. The paper is the canonical source for a τ(pH, T, Mg²⁺) law and should be opened directly at [10.1021/ja990592p](https://doi.org/10.1021/ja990592p). Without it, the picklist has no general formula for RNA lifetime, only two point measurements at −7 °C/pH 9.
- **No measured τ at all** for: ligase-replicator RNAs, polymerase ribozymes other than QT45/R18, nonenzymatic copy products, fatty-acid vesicles, the Otto macrocycle replicator, peptide replicators, or viroid RNA under defined conditions.

### Consolidated R = r·q·τ pick-list (all classes)

Legend: **M** = measured under the stated conditions; **I** = inferred/computed by me; **—** = not measured in any source retrieved. Conditions are abbreviated; full conditions are in the sections above.

| # | Material class | r | q | τ | Conditions | R |
|---|---|---|---|---|---|---|
| 1 | Cross-replicating ligase ribozymes E/E′ | **M** doubling ≈1 h (exponential) | — | — | 25 mM Mg²⁺, pH 8.5 EPPS, 42 °C, 5 µM substrates, 0.1 µM enzyme | not computable |
| 2 | Same, kinetically dissected | **M** doubling ≈20 min; catalysis ~100× faster than replication | — | — | 25 mM Mg²⁺, pH 8.5, 44 °C | not computable |
| 3 | Evolved self-replicating ligase ribozyme | **M** 0.14 min⁻¹ (doubling 5 min); ceiling 0.21 min⁻¹ | — | — | as above | not computable |
| 4 | R18 class I polymerase ribozyme | **M** ≤14 nt extension | **M** 98.9%/nt | **M** ≈16 d (at −7 °C/pH 9) | NTPs; τ measured in the 2026 paper's conditions | r and τ conditions differ |
| 5 | tC19Z / tC9Y in-ice polymerases | **M** up to 95 nt; up to 206 nt added (longer than itself) | — | — | water ice, down to −19 °C | not computable |
| 6 | 5TU+t1 triplet polymerase | **M** synthesizes own subunits in segments | **M** 89.5%/nt | — | triplets, CHES-KOH pH 9 | not computable |
| 7 | t5+1 triplet polymerase | — | **M** 97.4%/nt | — | — | not computable |
| 8 | 24-3 polymerase | **M** >10,000-fold template amplification | — | — | NTPs, RNA template | not computable |
| 9 | 52-2 polymerase | **M** 2% ligase yield / 24 h; 18–23% hammerhead / 24 h | **M** 85.6% (200 mM Mg²⁺); 81.4% reciprocal | — | 25 °C, pH 8.3, 200 mM Mg²⁺, 4 mM NTPs, 100 nM enzyme | not computable |
| 10 | 71-89 polymerase | **M** 7–11% hammerhead yield / 24 h | **M** 90.9%; 89.1% reciprocal | — | 25 °C, pH 8.3, 50 mM Mg²⁺, 8% PEG8000 | **I** q over 182 nt ≈ 3×10⁻⁸ |
| 11 | **QT45 (45 nt), (+) self-synthesis** | **M** 0.17% in 72 d → **I** 2.4×10⁻⁶ d⁻¹ | **M** 43.4% of full-length perfect | **M** ≈117 d | −7 °C, pH 9 CHES, 0.4 mM Mg²⁺, 80 nM ribozyme, 50 nM substrates, 1 pH-heat-freeze cycle | **I** ≈1.2×10⁻⁴ |
| 12 | QT45, (−) strand with NNN pool | **M** 0.24% in 72 d | **M** 94.1%/nt; 10.9% perfect | **M** ≈117 d | as above | **I** same order as #11 |
| 13 | QT51 (51 nt) | **M** k_obs ≈0.06 min⁻¹ per triplet addition; 3% of a 60-nt product in 14 d | — | — | −7 °C, pH 9, 50 mM Mg²⁺, 10 µM pppCGU | not computable |
| 14 | Nonenzymatic copying, bridged dinucleotides | **M** k_obs 0.35–84 h⁻¹ per site (5 mM); k_obs,max 5.7–85 h⁻¹; K_m 0.0071–54 mM | **M** 89% (20 mM 2AI) / 92.7% (isocyanide) / 94.2% (purified bridges) per site | — (substrate τ 120–245 min only) | 100 mM Mg²⁺, 200 mM Tris pH 8.0; error data at 50 mM Mg²⁺, ~23 °C | not computable |
| 15 | Nonenzymatic, two-letter G/C alphabet | **M** (per site, as above) | **M** 99.9% rG / 99.7% rC | — | defined G/C templates, 2AIrG+2AIrC only | not computable |
| 16 | Nonenzymatic, mismatch penalty | **M** >100× rate drop after a mismatch | — | — | — | raises effective q |
| 17 | Self-replicating 32-mer peptide (Ghadiri) | **M** growth order 0.5 (parabolic) | — | — | neutral dilute aqueous | R formalism inapplicable |
| 18 | Otto macrocycle replicator (agitated) | **M** growth order 0.996 ± 0.166 (exponential); no rate constant | selectivity for hexamer only | — (model assumes none) | 3.8 mM building block, 50 mM K-borate pH 8.1–8.2, 1200 rpm | not computable |
| 19 | Otto macrocycle (unagitated) | **M** negligible: no hexamer in 1 month | — | — | same, no stirring | ≈0 |
| 20 | Aβ42 amyloid | **M** mechanism = fibril-catalysed secondary nucleation (mass-autocatalytic); rate constants not retrieved | — | — | k₊,k_n rise with T; k₂ weak, opposite sign | not computable |
| 21 | DNA tile crystal sequence replicator | **M** ~40 copies per growth front per generation | **M** 99.98% per bit; 78% of 4-bit sequences correct after 2 generations | — | enzyme-free, no covalent bonds | **I** highest q in picklist |
| 22 | Formose (Breslow) autocatalysis | **M** induction 0–50 min aqueous; 3 phases | — | — | 50 °C, 100 mM CH₂O, ~1 mM glycolaldehyde | not computable |
| 23 | Fatty-acid vesicles (growth + division) | mechanism and multiple cycles **M**; numeric rate **—** | contents retained on shear division; composition fidelity **—** | — | oleate/myristoleate micelle feeding; shear or pore extrusion | not computable |
| 24 | GARD / compositional inheritance | — | **—**; one model concludes replication is too inaccurate for selection | — | numerical model only | not computable |
| 25 | CChMVd viroid | — | **M** 1/400 per site (q = 0.9975) | — | in planta, host polymerase + hammerheads | **I** sits at its own error threshold (~400 nt) |
| 26 | RNA viruses (23 reviewed) | — | **M** 10⁻⁶–10⁻⁴ s/n/c | — | per cell infection | not computable |
| 27 | DNA viruses (reference) | — | **M** 10⁻⁸–10⁻⁶ s/n/c | — | per cell infection | not computable |
| 28 | Qβ replicase / MDV-1 | — (model only) | ~10⁻⁴ /nt, **spans 2 orders of magnitude** | — | — | unreliable |
| 29 | Clay/mineral templating (Cairns-Smith) | montmorillonite catalyses RNA polymerization (**M**, qualitative) | — | — | — | no measurement located |
| 30 | HCN polymers / aminomalononitrile | autocatalytic rate law fits at 75–90 °C; nth-order at ~50 °C | — | — | aqueous or thermal bulk | R not constructible |
| 31 | Self-reproducing lipid catalyst (triazole) | **M** sustained, indefinite membrane growth; no rate constant | — | — | Cu-catalysed cycloaddition in membranes | not computable |
