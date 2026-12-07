# Forward-citation check of the novelty of the origin term (D-0011): papers citing Blokhuis, Lacoste & Nghe 2020; Blokhuis, Lacoste, Nghe & Peliti 2018; Shay, Huynh & Higgs 2015; Wu & Higgs 2012; Scharf & Cronin 2016, plus the verbatim Uecker & Hermisson 2011 Eq. 16 and Hansen 1960

Date of search: 2026-12-07.

What was checked. D-0011 says the following:
- The probability that a setting holds self-maintaining material by T is P(n(T) > 0) for a birth–death–immigration process with saturation.
- For rare founders far from saturation, this reduces to P = 1 − e^(−Λ), with Λ = ∫F(t)π(t)dt, π(t) from Kendall 1948, and π = 1 − 1/R for constant rates, R = r·q·τ.
- The novel part is said to be "using it for the origin of organised material with π tied to the same r, q and τ as the threshold".

The earlier pass (origin_rate_formulations.md §4–§8; cross_field_spark.md) rested on targeted searches. This file is the forward-citation check that its "Gaps" section asked for.

Notation: F = founder arrival rate, π = establishment probability of one founder, Λ = expected number of established founders, R = r·q·τ.

---

## 1. Method and coverage

### Takeaway
I screened 258 distinct works (279 raw records, including 21 chapter records of one book) that cite at least one of the five seed papers. Every title was screened. Abstracts and citing sentences were keyword-flagged, and about 35 candidates were read in full text or by targeted full-text search.

As cross-checks I also screened:
- the citers of Uecker & Hermisson 2011 (137), Carmona & Gandon 2020 (25) and Be'er, Assaf & Meerson 2015 (7), for any origin-of-life use;
- keyword searches in Semantic Scholar, arXiv and the general web.

Coverage of the indexed citation graph is good. Coverage of Google-Scholar-only items (theses, books, non-indexed preprints) is not.

### Cited Findings
- **Seeds and their resolved identifiers.**
  - Blokhuis, Lacoste & Nghe 2020, PNAS 117:25230 — DOI 10.1073/pnas.2013527117; OpenAlex cited_by 150.
  - Blokhuis, Lacoste, Nghe & Peliti 2018, PRL 120:158101 — DOI 10.1103/PhysRevLett.120.158101; arXiv 1802.00208; cited_by 26.
  - Shay, Huynh & Higgs 2015, J Theor Biol 364:249 — DOI 10.1016/j.jtbi.2014.09.019; cited_by 42.
  - Wu & Higgs 2012, Biol Direct 7:42 — DOI 10.1186/1745-6150-7-42; PMID 23176307; cited_by 46.
  - Scharf & Cronin 2016, PNAS 113:8127 — DOI 10.1073/pnas.1523233113; cited_by 54.
- **Sources of citing lists.**
  - Semantic Scholar Graph API citations, which include citing sentences ("contexts").
  - OpenCitations COCI v2 (`api.opencitations.net/index/v2/citations/doi:…`).
  - Europe PMC `/citations` for the PubMed-indexed seeds.
  - Crossref was used to fill missing titles.
  - The OpenAlex keyless daily budget was exhausted ("Rate limit exceeded … Insufficient budget"), so OpenAlex served only to resolve IDs and counts.
  - Google Scholar "cited by" pages were not used, because automated access is not available.
- **Distinct citing works per seed after de-duplication.**

  | Seed | Citing works | OpenAlex count |
  |---|---|---|
  | Blokhuis 2020 | 126 | 150 |
  | Scharf & Cronin 2016 | 74 (21 of them are chapters of one book) | 54 |
  | Shay et al. 2015 | 41 | 42 |
  | Wu & Higgs 2012 | 40 | 46 |
  | Blokhuis 2018 | 21 | 26 |

  - 199 of the works had abstracts and 117 had citing sentences.
  - By source: 90 works were found by all three sources, 77 by S2 + OpenCitations, 52 by S2 only, 45 by OpenCitations only, and 15 involve Europe PMC.
- **Screening keywords** (title + abstract + citing sentences): establish*, branching/Galton/birth–death, extinction/survival/fixation probability, rate of abiogenesis/waiting time/Poisson, Kendall/time-varying/periodic/wet–dry, limiting dilution/single molecule/droplet/compartment, rescue/emergence probability/propagule, nucleation.
- **Full texts read or searched**:
  - Martínez-Reyes & Turyshev 2026 and Turyshev 2026 (both read in full);
  - Kocher & Dill 2024; Bastian & Rabitz 2021; Baum & Vetsigian 2016; Baum et al. 2023; Snyder-Beattie & Bonsall 2022; Kauffman & Roli 2025;
  - Babajanyan et al. 2023; Shah et al. 2019; Laurent, Peliti & Lacoste 2019; Blokhuis et al. 2019 (arXiv 1901.04753); Mathis, Bhattacharya & Walker 2017;
  - Madau 2023; Balbi & Lingam 2023 ("Beyond mediocrity", MNRAS); Sandora 2019; Totani 2020; Doulcier & Lambert 2024; Lingam, Grimaldi & Balbi;
  - Uecker & Hermisson 2011; Hansen 1960 (scanned).

  The full screening list is in the Appendix.
- **Cross-check, citers of the time-varying establishment literature.** Of 137 S2 citers of Uecker & Hermisson 2011, 25 of Carmona & Gandon 2020 and 7 of Be'er, Assaf & Meerson 2015, none mentions origin of life, abiogenesis, prebiotic chemistry, replicators, autocatalysis or protocells in title or abstract. The one exception is Martínez-Reyes & Turyshev 2026, which cites Be'er et al.
- **Cross-check, keyword searches.** S2 searches ("establishment probability origin of life replicator", "abiogenesis branching process extinction probability", "time-inhomogeneous birth-death origin of life", …) and web searches returned no origin-of-life paper with founder supply × establishment, beyond those listed below.

### Inferences
- The most relevant new item (Martínez-Reyes & Turyshev 2026) was found only because it cites Blokhuis 2020. Its parent framework (Turyshev 2026) cites none of the five seeds, nor Kendall, Uecker & Hermisson or Hansen; I counted this in its text. So forward-citation screening of these seeds is a necessary check but not a sufficient one. Work that cites none of them would be missed.

### Gaps
- Google Scholar was not accessed. Google-Scholar-only items, typically 20–50% more than indexed counts, were not screened.
- 80 of the 279 records had no abstract and were judged on title (and citing sentence, where available).
- bioRxiv full-text PDFs were blocked to direct download. For Anderson & Baum 2026 and Peng et al. 2025 I relied on abstracts.
- Lingam, Nichols & Balbi 2024 (Astrobiology) was not accessible beyond its abstract and citing sentence.

---

## 2. What the citing literature contains that bears on D-0011

### Takeaway
**One citing paper already writes the onset probability of an organised chemical state as arrival rate × single-arrival success probability, and checks this against the full immigration process.** It is Martínez-Reyes & Turyshev, arXiv 2611.05458, 3 Nov 2026, citing Blokhuis 2020. It has P_iso(T) ≃ 1 − exp[−η·q_Ω(1,0)·T], where η is the catalyst immigration rate and q_Ω(1,0) the committor of one arriving catalyst.

It differs from D-0011 in four ways:
- the rates are constant;
- the success probability is a committor of a nonlinear (cooperative) jump process, not Kendall's linear birth–death survival;
- the networks it studies have local R = 0 or 0 < R < 1, so establishment is explicitly *decoupled* from R;
- it refuses to map the result to a planet.

Nothing else in the citing set writes an origin hazard as F·π, uses time-varying branching survival for replicator emergence, or proposes limiting-dilution measurement of single-founder establishment against an independently measured growth rate. The closest remaining items are qualitative (Kocher & Dill 2024; Baum et al. 2023) or work at the scale of whole planets (Lingam, Grimaldi & Balbi).

### Cited Findings
- **Martínez-Reyes & Turyshev 2026**, "Finite-amplitude establishment beyond local invasion in cooperative chemical networks", arXiv 2611.05458 (physics.gen-ph; v1 3 Nov 2026; DOI 10.48550/arXiv.2611.05458). It cites Blokhuis et al. 2020 as ref. [7].
  - Setting (Sec. IV.C, "Sources, deadlines, and operational onset"): "To initiate from exact zero, add catalyst arrivals ∅ →(η) C at total rate η. The reference η = 0.02 gives a mean interval of 50 loss-time units while empty."
  - Definition: "'establishment' means first entrance into this target before the stated failure event or deadline … The probability of reaching it before extinction is the committor q_Ω(n) = P_n(τ+ < τ0), L_Ω q_Ω = 0" (Eq. 31).
  - **The F·π form**: "In the dilute-arrival limit, isolated attempts succeed with probability q_Ω(1, 0), giving a leading waiting time [η q_Ω(1, 0)]^−1 when waiting dominates each excursion. Thinning the Poisson arrivals gives the finite-horizon approximation P_iso(T) ≃ 1 − exp[−η q_Ω(1, 0) T]. (36) This connects the calculation to low-immigration colonization [16]."
    - Ref. [16] is Be'er, Assaf & Meerson, "Colonization of a territory by a stochastic population under a strong Allee effect and a low immigration pressure", Phys. Rev. E 91, 062126 (2015).
  - **Check against the full immigration chain**: "Our numerical solution includes overlapping arrivals and full excursion times … At Γ = 2 and Ω = 16, the one-catalyst committors are q_Ω,H(1, 0) = 0.04880 and q_Ω,P(1, 0) = 0.01957, a factor 2.49 apart. Equation (36) therefore predicts 0.623 and 0.324 at η = 0.02 and T = 1000. The full calculations give 0.633 and 0.339 … only 0.010 and 0.015 higher in absolute probability … The remaining difference reflects departures from isolated attempts, including overlapping arrivals and finite excursion durations."
  - Finite-time establishment with immigration: "Finite-time establishment is P(τ+ ≤ T) with immigration, or P(τ+ < min{τ0, T}) for a source-free seed. If A is the subgenerator outside the absorbing targets and h the rates into A+, its success vector obeys ∂_T u = Au + h" (Eq. 38).
  - **Decoupling from R** (abstract): "We prove that an acyclic productive Jacobian has R=0 and λ_kin=−min_i d_i<0 for every drive, while a nonlinear return path can create a stable finite-amplitude branch through a saddle-node … these transitions are fluctuation- and discrete-arrival-enabled … a weak linear return leaves a finite interval with 0<R<1, λ_kin<0, and bistability." Also: "a positive local exponent is sufficient for infinitesimal invasion but is not a mechanism-independent necessary condition for finite-amplitude establishment."
  - **Disclaimer on planets**: "For planetary applications, the process-level probability in Eq. (51) would require compartment sizes, rates, preparation statistics, and environmental durations; it cannot be identified directly with a planet's probability of hosting life or used without recalibration in a target score."
  - What it does not have: no time-varying rates (η and Γ are fixed; T is a deadline only), no Kendall / Uecker–Hermisson / evolutionary-rescue citations, no link to a replication-fidelity term, and no laboratory measurement protocol beyond listing "experimentally accessible signatures".
- **Turyshev 2026**, "Quantitative Nonequilibrium Pathway from Fundamental Physics to the Emergence and Persistence of Exoplanetary Biospheres", Discover Life 56, 9 (2026), arXiv 2606.02648 (v1 31 May 2026). It does not cite any seed; I found it as ref. [1] of the paper above.
  - Kinetic gate: "λ_max(J − Λ) > 0 (79) … Then early-time dynamics is approximated by a multitype branching process with basic reproduction number R0^chem = ρ(B), (80) … For first-order losses one has … B ∼ JΛ^−1, so the supercriticality criterion R0^chem > 1 is equivalent … to (79)."
  - Sterilisation hazard: "Survival over a quiescent window [t0, t1] is the Poisson factor S_haz(R; t0, t1) = exp[−∫_{t0}^{t1} h(R, t) dt]. (20)". The quiet-time requirement is Δt_quiet ≥ τ_chem + τ_hered with S_haz ≥ S_min (Eq. 21).
  - Gate 9 diagnostics: "In microfluidic continuous-flow reactors or serial dilution assays: (i) measure b_i, d_i, δ to compute λ_max(BQ − D)".
  - It has no single-founder establishment probability and no founder-supply hazard. The gates are inequalities, and the paper "does not claim point predictions of life prevalence".
- **Kocher & Dill 2024**, "The prebiotic emergence of biological evolution", R Soc Open Sci, DOI 10.1098/rsos.240431 (PMC11265915). It cites Shay 2015 and Wu & Higgs 2012.
  - "The origin of evolution was the 'first successful invasion', the first time where a small population of autocatalysts tried to grow into an environment and succeeded."
  - "the Founding Rock would continually rediscover foldcats with some small rate. Since the foldcats are cooperative, if stochastics were taken into account, the small population of foldcats would fluctuate … If the Founding Rock was given enough time to act, the probability of foldcats jumping the potential barrier would approach unity".
  - This is a qualitative version of "supply rate × per-attempt success, integrated over time". There is no formula.
- **Baum, Peng, Dolson, Smith, Plum & Gagrani 2023**, "The ecology–evolution continuum and the origin of life", J R Soc Interface, DOI 10.1098/rsif.2023.0346 (PMC10618062). It cites Blokhuis 2020.
  - "In succession, seeding of a new AC occurs via stochastic dispersal of a viable seed from a regional species pool." Also: "successive seeding of ACs, whether by import events from distant sites (including delivery from space) or by the local occurrence of rare (i.e. very slow) chemical reactions."
  - Peng, Linderoth & Baum 2022 (PLoS Comput Biol, DOI 10.1371/journal.pcbi.1010498) make complexification "governed by rare seeding events".
  - In both, seeding and establishment are conceptual or deterministic. There is no establishment probability.
- **Lingam, Grimaldi & Balbi**, "A Birth-Death-Migration Model for Life in Astrophysical Environments", MNRAS, DOI 10.1093/mnras/stab3108 per the arXiv record; arXiv 2306.10899. It does not cite the seeds; I found it by search.
  - "(i) Independent abiogenesis events will increase the number of biospheres … constant rate … k_A … (ii) Biospheres can become extinct … at the rate k_E per life-bearing world … (iii) … k_P is representative of the rate of successful panspermia events."
  - "The mean number of life-bearing worlds ⟨n⟩ … yields ⟨n⟩ = λ/(1 − λ1) (8)". From the text, λ1 ≪ 1 means panspermia is much slower than extinction (so λ1 = k_P/k_E, and λ = k_A/k_E is the Poisson mean).
  - "a given astrophysical setting may become eventually saturated with life if the rate of successful transfers of organisms is higher than the extinction rate of biospheres."
  - This is a birth–death–immigration process one level up: the units are worlds, abiogenesis is the immigration term, panspermia the birth term. There is no within-setting founder establishment.
- **Other citing papers that mention rates or waiting times but have no F·π structure** (details in the Appendix):
  - Bastian & Rabitz 2021 (Life 11:1419; PMC8705503) separate "the probability of hitting P(τ(θ) < ∞) and the hitting time τ(θ)" in simulations.
  - Mathis, Bhattacharya & Walker 2017 (Astrobiology; arXiv 1503.02776) report that the waiting time to the transition "follows an exponential distribution".
  - Madau 2023 (ApJ; arXiv 2309.11927) uses "P_ℓ(t − t′) = 1 − e^{−λ_ℓ(t−t′)} (18)" convolved with the formation rate of temperate terrestrial planets.
  - Snyder-Beattie & Bonsall 2022 (Proc R Soc B; PMC8965398) add catastrophes that "undo" critical steps in a Markov chain.
  - Lingam, Nichols & Balbi 2024 (Astrobiology, DOI 10.1089/ast.2024.0037) link "the number of potential locations for abiogenesis" to "the probability of life's emergence per site" (abstract level).
- **Transient-compartment papers** (Blokhuis et al. 2018; Blokhuis, Nghe, Peliti & Lacoste 2019, JTB, arXiv 1901.04753; Laurent, Peliti & Lacoste 2019, Life 9:78):
  - Poisson seeding of compartments ("n is Poisson distributed with average λ") followed by deterministic or branching growth of composition.
  - None measures or predicts the fraction of single-replicator compartments that establish as a function of an independently measured growth/decay ratio.
- **Doulcier & Lambert 2024**, "Neutral diversity in experimental metapopulations", Theor Popul Biol, DOI 10.1016/j.tpb.2024.02.011 (arXiv 2307.06393). It cites Blokhuis 2018. It is not origin-of-life work. Sec. "Survival of a single lineage": "the probability that a single initial cell has no descent in the population after n cycles" for a linear birth–death process with periodic dilution (droplet serial transfer). This is a ready-made theory for π under periodic dilution, usable for the experiment.

### Inferences
- **F·π with a check against the full immigration process is no longer unpublished for chemical organisation.** Martínez-Reyes & Turyshev 2026 do, for a cooperative chemical network, what D-0011 point 2 and I-0011/C-0032 do: a rare-arrival thinned-Poisson formula compared with the full process with immigration, agreeing to 0.010–0.015. D-0011 reports agreement within 0.013.
  - Their "establishment" is first entrance into an organised target, not n(T) > 0.
  - Their π is a committor, not Kendall's.
  - Their rates are constant.
- **They make the opposite point to "π tied to R".** For cooperative return paths, R = 0 or R < 1 at extinction, yet arrivals can establish by fluctuations. This sharpens caveat (ii) of origin_rate_formulations.md §8 with a 2026 citation:
  - "π = 1 − 1/R, zero for R ≤ 1" holds only for first-order (linear) production;
  - for second-order or cooperative production, π must be a committor or nucleation probability and is not a function of R.
- Lingam, Grimaldi & Balbi show that birth–death–immigration language for life is already in astrobiology, but at the planet-population scale. D-0011's process is within a setting, with organised units as individuals. These are different levels and should be cited as such.
- Turyshev 2026 is prior art for an NGM spectral-radius R for prebiotic chemistry (alongside Johnston & Jarne Cupons 2026 in the earlier notes). It is also prior art for measuring growth and loss rates in serial-dilution assays, the "R side" of the paired experiment. It does not measure establishment.

### Gaps
- I did not obtain Eq. (51) of Martínez-Reyes & Turyshev in clean form (the "process-level probability"). From context it is P_est(T; Γ, P) for a specified seed or immigration protocol P.
- The Anderson & Baum 2026 propagule preprint (periodic disturbances, patch colonisation) was judged on its abstract. It might contain colonisation probabilities per propagule, but its abstract reports simulation outcomes only.

---

## 3. Verbatim retrievals

### Takeaway
- **Uecker & Hermisson 2011** give Kendall's solution for a single mutant (Eqs. 10–16). Their Appendix already contains the full skeleton:
  - a time-varying p_fix(τ) for a mutant arising at τ (A5);
  - a rate of successful mutations θ_fix(τ) = u·w(τ)·p_fix(τ);
  - P(t ≤ T) = 1 − exp[−∫θ_fix dτ] (A6) and P_rescue (A7);
  - **the density of the founding time of the successful lineage** (A8).
- **Hansen 1960** has the same skeleton for neutrons:
  - a single-founder persistence probability W from the offspring generating function (Eq. 1), with a near-critical closed form (Eq. 3);
  - first-success density W·S·e^(−WSt) for a step (Eq. 7);
  - a time-dependent W(t) for a reactivity ramp, built by integrating over the founder's future (Eqs. 12–15).

### Cited Findings
- **Uecker & Hermisson 2011, Genetics 188:915–930, DOI 10.1534/genetics.110.124297, PMC3176092.** Text from the PMC HTML. The MathML was linearised by me; symbols are as in the paper: λ(t) birth rate, μ(t) death rate, s selection, r population growth, ρ(t) = ∫_0^t[λ(τ) − μ(τ)]dτ.
  - Eq. 10: "The solution is known from the mathematical literature (Kendall 1948; Allen 2011, p. 280) and given as P_{n0}(z,t) = (1 + 1/(e^{−ρ(t)}/(z−1) − ∫_0^t λ(τ)e^{−ρ(τ)}dτ))^{n0}".
  - Eqs. 12a/12b: "A(t) := e^{−ρ(t)}, B(t) := ∫_0^t λ(τ)e^{−ρ(τ)}dτ."
  - Eq. 13: "p_0(n0,t) = P_{n0}(0,t) = (1 − 1/((A+B)(t)))^{n0} = [∫_0^t μ(τ)e^{−ρ(τ)}dτ / (1 + ∫_0^t μ(τ)e^{−ρ(τ)}dτ)]^{n0}."
  - Eq. 14: "p_fix(n0) = 1 − lim_{t→∞} p_0(n0,t) = 1 − (1 − 1/(A+B))^{n0}".
  - Eq. 15: "A+B = lim_{t→∞}(A+B)(t) = 1 + ∫_0^∞ μ(t)e^{−ρ(t)}dt = ∫_0^∞ λ(t)e^{−ρ(t)}dt. The last equality is valid for lim_{t→∞} exp(−ρ(t)) = 0."
  - **Eq. 16**: "For a single mutant (n0 = 1), it thus holds: p_fix = 1/(A+B) = 2/[1 + ∫_0^∞ (λ+μ)(t) exp(−∫_0^t (s+r)(τ)dτ) dt] (16a) = 2/[1 + ∫_0^∞ (N(0)/N_e(t)) exp(−∫_0^t s(τ)dτ) dt] (16b), where we have used ∫_0^t r(τ)dτ = ∫_0^t (Ṅ(τ)/N(τ))dτ = ln(N(t)/N(0)) for the last equality and N_e(t) is defined analogously to Equation 5. A similar expression was also derived by Ohta and Kojima (1968)."
  - Eq. 17, constant case: "Setting λ(t) = ξ + s and μ(t) = ξ yields … p_fix = s/(ξ+s) ≈ s/ξ ≈ 2s N_e/N". In the project's notation this is 1 − μ/λ = 1 − 1/R.
  - Validity: "the approximation will usually be excellent if the estimate of p_fix from Equation 16 fulfills p_fix N ≳ 10."
  - **Appendix, rescue mutation**:
    - "The fixation probability of a single mutation arising τ time units after the decline in the carrying capacity started is then given by p_fix(τ) = 2[1 + ∫_0^∞ r(1 + w(τ+t)/K_0) exp[−∫_0^t r(1 − w(τ+x)/K_0)dx] dt]^{−1}. (A5)"
    - "The rate at which new successful mutations arise is given by θ_fix(τ) = u w(τ) p_fix(τ) … The probability that a successful mutation arises before time T is P(t ≤ T) = 1 − exp[−∫_0^T θ_fix(τ)dτ]. (A6) The probability that a successful mutation arises at all, i.e., that the population is rescued from extinction, is therefore given by P_rescue = 1 − exp[−∫_0^∞ θ_fix(τ)dτ]. (A7)"
    - "Given the population is rescued, the probability that the rescuing mutation arises in the infinitesimal time interval [τ, τ + dτ] is given by p(τ)dτ with p(τ) = θ_fix(τ) exp[−∫_0^τ θ_fix(τ̂)dτ̂] / P_rescue. (A8)"
    - "Note that the fixation probability increases with τ … it thrives due to relaxed competition as the resident population declines" — [PMC3176092](https://pmc.ncbi.nlm.nih.gov/articles/PMC3176092/)
- **Hansen 1960**, "Assembly of Fissionable Material in the Presence of a Weak Neutron Source", Nucl. Sci. Eng. 8(6):709–719, DOI 10.13182/NSE60-3.
  - Source: the OCR text of the scanned journal pages at [scintillators.ru ref_097.pdf](http://scintillators.ru/booc/criticality/reports/ref_097.pdf). The OCR is noisy.
  - Words in [brackets] are my corrections of evident OCR errors. Formulas marked *reconstructed* are pieced together from garbled OCR and checked by re-deriving them. They are not clean quotes.
  - Introduction: "Section 2 derives an expression for the probability, W, of a source neutron sponsoring a persistent fission chain and defines a 'weak' source. Section 3 develops expressions for the probability distribution in time of occurrence of fission bursts following step and ramp increases of reactivity". The approximation consists "in identifying as the main source of fluctuations the distribution between neutron induced finite fission chains and neutron induced persistent (nonfinite) fission chains."
  - Eq. (1): "Since the probability (1 − W_f) of a source fission not sponsoring a persistent fission chain is equal to the probability that none of its emitted neutrons sponsor such a chain, one has (1 − W_f) = Σ_ν P(ν)[1 − pW_f]^ν". Here p is the probability that a neutron produces a fission, and W = pW_f is the probability per neutron.
  - Eq. (3), *reconstructed*: W = 2Δk/(ν̄Γ₂) for 0 < Δk = k − 1 ≪ 1, and W = 0 for Δk < 0, with Γ₂ = \overline{ν(ν−1)}/ν̄² ("Γ₂ ≈ 0.8 for the various fissionable nuclides").
    - My re-derivation from Eqs. (1)–(2) gives W = 2(k−1)/(k·ν̄·Γ₂). This equals 2Δk/(ν̄Γ₂) at k ≈ 1.
    - The quantity "pν̄, which is equal to the average number of daughter fissions produced per fission is conventionally called the reproduction number k".
  - Weak source, Eq. (4), *reconstructed*: 2Sτ/(ν̄Γ₂) ≪ 1.
  - Founder rate × success probability: "With a neutron source of strength S neutrons per second, the expected number of persistent chain initiations per second is evidently WS and the average time interval between successive initiations 1/WS."
  - Step increase, Eq. (7), legible: "The probability, P(t₁)dt₁, of the first persistent fission chain being sponsored at t₁ in the interval dt₁ is … composed of the probability e^{−WSt₁} of no persistent chains sponsored up to t₁ and the probability WSdt₁ of a persistent chain sponsored in dt₁: P(t₁)dt₁ = e^{−WSt₁} WS dt₁ (7) and leads to t̄₁ = 1/SW". The burst time is "t = t₁ + t₂, where t₁ represents the time at which the first persistent fission chain is sponsored; and t₂, the time for the neutron population associated with this chain to grow to a maximum or other fiducial value."
  - Time-dependent reproduction number (Eq. 12): "For a time-dependent reproduction number, the quantity pW_f appearing in the right-hand sides of Eqs. (1) and (2) must be generalized slightly to [∫ W(t′) e^{−(t′−t)/τ} dt′/τ] (12) which merely indicates that a neutron emitted by the source fission at time t is absorbed at the later time t′ with probability e^{−(t′−t)/τ}dt′/τ."
    - This is the reason W(t) depends on the future of k(t), as Kendall's π(t) does.
    - For the ramp Δk = αt, Eq. (15) gives W(t) in terms of exp(−αt²/2τ) and the error integral (OCR too garbled to quote).
    - The first-chain density is, *reconstructed*, P(t₁) ≈ (2αS t₁/ν̄Γ₂)·exp(−αS t₁²/ν̄Γ₂) for t₁ > 0. This is consistent with W(t) ≈ 2αt/(ν̄Γ₂) and P(t₁) = S W(t₁) exp(−∫S W dt).
  - Founders before criticality, two legible passages:
    - "source fissions occurring prior to t′ = 0 are responsible for one-half of the average asymptotic neutron population … This indicates that persistent fission chains sponsored prior to the system reaching critical play an important role in determining n̄(t)";
    - later, for the burst-time statistics: "thus indicating that persistent fission chains sponsored prior to the system reaching critical play an unimportant role in determining t̄".

### Inferences
- With this retrieval, every piece of D-0011 point 2's mathematics has a dated precedent:
  - single-founder persistence from the offspring generating function, with a near-critical linear form: Hansen 1960;
  - founder rate × persistence as a Poisson hazard: Hansen 1960 Eq. 7; Uecker & Hermisson A6;
  - time-dependent persistence probability for a founder arriving at t, depending on the future of the reproduction number: Hansen 1960 Eq. 12; Kendall 1948; Uecker & Hermisson Eqs. 13–16, A5;
  - P = 1 − exp(−∫ rate × persistence): Uecker & Hermisson A6–A7;
  - founding-time density of the lasting lineage: Hansen 1960 t₁ distribution; Uecker & Hermisson A8.
- **Hansen's near-critical W reproduces 1 − 1/R only for geometric offspring** (my derivation). For a geometric offspring distribution with mean m, \overline{ν(ν−1)} = 2m², so ν̄Γ₂ = 2m and W ≈ 2(m − 1)/(2m) = 1 − 1/m. For fission multiplicities (Γ₂ ≈ 0.8) the prefactor differs.
  - This is the same caution as origin_rate_formulations.md §4: π depends on the offspring distribution, not on R alone.
  - The linear birth–death form in D-0011 implies geometric offspring over an exponential lifetime.
- **For C-0033 / Q-0016** ("when the lasting lineage was founded"), Uecker & Hermisson's A8 and Hansen's t₁ density are the standard rare-founder predictions. Two things would be informative:
  - whether C-0033's failure is a failure of this formula (the saturation regime) or of a different "lineage form";
  - Uecker & Hermisson's own remark that p_fix(τ) *increases* with τ as the resident declines. That is a non-monotone founding-time density from a rising π(t) and a falling supply.
- Hansen's remark that persistent chains sponsored *before* criticality matter for the mean population is the nuclear version of a property D-0011 inherits from Kendall. Founders arriving while R(t) < 1 have π(t) > 0 if R rises later. A setting that is improving (falling loss, rising supply) therefore "pre-loads" founders.

### Gaps
- Kendall 1948 itself was not fetched. Its formula is quoted via Uecker & Hermisson Eq. 10 and Carmona & Gandon 2020 Eq. 2.
- Hansen's Eqs. (3), (4), (12), (15)–(17) are reconstructions from OCR. A clean copy (ANS/Taylor & Francis, DOI 10.13182/NSE60-3) should be checked before quoting them in the manuscript. Eq. (1), the WS sentence and Eq. (7) are legible.

---

## 4. Verdict: what is published, what appears new

### Takeaway
The mathematics of D-0011 point 2 is published, including in time-varying form: Hansen 1960; Kendall 1948; Uecker & Hermisson 2011 Appendix; Carmona & Gandon 2020. Since November 2026 it is also published for the onset of an organised chemical state from single arriving catalysts, with a check against the full immigration process (Martínez-Reyes & Turyshev 2026).

What still appears new:
- (a) writing a *setting's* or *planet's* origin probability as ∫F(t)π(t)dt with π(t) the time-varying Kendall survival;
- (b) tying π to the same r, q, τ that give the persistence threshold R = r·q·τ, with the hazard vanishing linearly as R → 1⁺;
- (c) the paired limiting-dilution design.

D-0011's sentence "what is new here is using it for the origin of organised material" overstates the case. It should be narrowed to (a)–(c), and the paper should cite Martínez-Reyes & Turyshev 2026 as the nearest precedent.

### Cited Findings
| Component of D-0011 | Status | Closest published source(s) |
|---|---|---|
| P(origin by T) = 1 − e^(−Λ), Poisson hazard | Published | Spiegel & Turner 2012; Scharf & Cronin 2016 Eq. 3; Madau 2023 Eq. 18 |
| Hazard = founder rate × single-founder persistence, Poisson thinning | Published (1960 onward) | Hansen 1960 Eq. 7; Uecker & Hermisson 2011 A6–A7; Martínez-Reyes & Turyshev 2026 Eq. 36 (chemistry) |
| Same, for onset of an organised chemical state from single arrivals | **Published, Nov 2026, constant rates** | Martínez-Reyes & Turyshev 2026 (arXiv 2611.05458), committor q_Ω(1,0); cf. Be'er, Assaf & Meerson 2015 |
| Full birth–death–immigration chain, checked against the rare-founder reduction | Published for a cooperative chemical model (first-entrance target; agreement 0.010–0.015) | Martínez-Reyes & Turyshev 2026 Eqs. 37–38 and Fig. 4(a) |
| Birth–death–immigration for life at the planet-population level | Published (different level: worlds, not units) | Lingam, Grimaldi & Balbi (MNRAS; arXiv 2306.10899) |
| Time-varying π(t) (Kendall) for a founder arriving at t | Published outside origin of life | Kendall 1948; Hansen 1960 Eq. 12; Uecker & Hermisson 2011 Eqs. 13–16, A5; Carmona & Gandon 2020 Eqs. 2–6 |
| Time-varying π(t) applied to the emergence of replicators or autocatalytic sets | **Not found** | None. Snyder-Beattie & Bonsall 2022 (catastrophe resets) and Turyshev 2026 (sterilisation-hazard survival factor) are the nearest time-dependent treatments, but neither has a single-founder π |
| π = 1 − 1/R tied to R = r·q·τ (the maintenance threshold) | **Not found in origin of life**; the constant-rate formula is textbook (Uecker & Hermisson Eq. 17; Carmona & Gandon Eq. 5) | Martínez-Reyes & Turyshev 2026 show the *failure* of R-based onset for cooperative chemistry |
| Planet- or setting-level abiogenesis hazard written explicitly as F·π | **Not found** | Scharf & Cronin 2016 flag survival but do not formalise it; Kocher & Dill 2024 state it qualitatively; Martínez-Reyes & Turyshev 2026 explicitly decline a planetary mapping |
| Founding-time density of the lasting lineage | Published (rare-founder limit) | Uecker & Hermisson 2011 A8; Hansen 1960 t₁ density |
| Limiting-dilution measurement of single-replicator establishment against independently measured r, q, τ | **Not found in origin of life** | Turyshev 2026 proposes measuring b, d, δ by serial dilution (growth side only). Doulcier & Lambert 2024 give π under periodic dilution (theory). Alexander & MacLean 2020 (bacteria) and nuclear initiation-probability measurements are the cross-field precedents (cross_field_spark.md) |

### Inferences
- **Confidence.**
  - "Already published" items: **high**. Each rests on retrieved text, with the Hansen OCR caveat for the reconstructed equations.
  - "Not found" items: **moderate**. They rest on 258 citers of five seed papers in the indexed graph, 169 citers of three time-varying-establishment papers, and keyword searches.
  - The main risk is work that cites none of the seeds. Turyshev 2026 shows this happens.
  - Smaller risks: Google-Scholar-only items, the 80 records without abstracts, and blocked bioRxiv full texts.
  - The time-varying and setting-level parts are the novelty claims most exposed to an unscreened 2026 preprint in the Turyshev line of work.
- **Recommended citations for the manuscript and records.**
  - Hansen 1960, as the earliest closed treatment of founder rate × single-founder persistence with time-varying reproduction number.
  - Kendall 1948.
  - Uecker & Hermisson 2011: Eq. 16, the Appendix A5–A8, and A8 for Q-0016.
  - Carmona & Gandon 2020.
  - Martínez-Reyes & Turyshev 2026, the nearest origin-adjacent precedent, and the counter-example to π tied to R for cooperative chemistry.
  - Be'er, Assaf & Meerson 2015, for colonisation under low immigration.
  - Turyshev 2026, for the NGM R for prebiotic chemistry and the serial-dilution rate diagnostics.
  - Lingam, Grimaldi & Balbi, for birth–death–migration of life-bearing worlds.
  - Blokhuis et al. 2020 and Shay et al. 2015, for time-homogeneous single-founder survival in prebiotic chemistry.
  - Doulcier & Lambert 2024, for π under periodic dilution in a droplet experiment.
- **Wording.** "The mathematics is that of Hansen (1960), Kendall (1948) and evolutionary rescue (Uecker & Hermisson 2011); for an organised chemical state with constant arrivals it was used by Martínez-Reyes & Turyshev (2026). New here are the time-varying survival π(t) tied to the same r, q and τ as the persistence threshold, its use for the origin probability of a setting, and the paired measurement." This would be accurate on present evidence.
- **Scope condition the manuscript should state.** π = 1 − 1/R and π(t) from Kendall apply to first-order production only. For cooperative production, Martínez-Reyes & Turyshev's committor framework is the appropriate one, and establishment can occur with R = 0.

### Gaps
- The Turyshev line has had two papers in six months (May and Nov 2026), plus a lithopanspermia paper (arXiv 2604.03916; not screened for an establishment term). It should be re-checked before submission.
- A general 2026 mathematical paper on periodic Kendall extinction (arXiv 2610.40466, "Mutant invasion in stochastic individual-based models with cyclic resident dynamics") surfaced in a search. It was not read and is not origin-of-life work.
- The Lingam, Grimaldi & Balbi publication year and volume were not verified beyond the DOI on the arXiv record.

---

## Appendix. All screened citing works

Seeds: BLN20 = Blokhuis, Lacoste & Nghe 2020; BLNP18 = Blokhuis, Lacoste, Nghe & Peliti 2018; SHH15 = Shay, Huynh & Higgs 2015; WH12 = Wu & Higgs 2012; SC16 = Scharf & Cronin 2016.

"Not relevant" means that title, abstract and citing sentences (where available) contain nothing on founder supply × establishment, time-varying survival of replicators, or single-founder establishment measurement. Years are as indexed (preprint or online year). IDs starting "s2:" or "epmc:" had no DOI in the sources.

| Year | Title | DOI / ID | Cites | Screening result |
|---|---|---|---|---|
| 2014 | An improved cellular automata model of enzyme kinetics based on genetic algorithm | 10.1016/j.ces.2013.08.013 | WH12 | Not relevant (title only + citing sentences, no abstract) |
| 2014 | The RNA World: molecular cooperation at the origins of life | 10.1038/nrg3841 | SHH15,WH12 | Not relevant (title only, no abstract) |
| 2015 | A NON-CATALYTIC SEQUENCE | s2:d4a2c4dff73939a0a06d4d369284c8ab9a2b9914 | SHH15 | Not relevant (title only, no abstract) |
| 2015 | Evolving an Enzyme From a Non-Catalytic Sequence | s2:eb0740c511c376156880e0a8b2c6782c7812aa7e | SHH15 | Not relevant (title only, no abstract) |
| 2015 | The Emergence of Life as a First-Order Phase Transition | 10.1089/ast.2016.1481 | WH12 | Exponential waiting time to the life transition; no decomposition (full text, LANL/arXiv copy) |
| 2015 | The origin and spread of a cooperative replicase in a prebiotic chemical system. | 10.1016/j.jtbi.2014.09.019 | WH12 | Not relevant (title only, no abstract) |
| 2015 | The Role of Environmental Dynamics in the Emergence of Autocatalytic Networks | 10.15760/etd.2456 | WH12 | Not relevant (title only, no abstract) |
| 2016 | A Hypothesis: Life Initiated from Two Genes, as Deduced from the RNA World Hypothesis and the Characteristics of Life-Like Systems | 10.3390/life6030029 | SHH15 | Not relevant (title + abstract + citing sentences) |
| 2016 | A Self-Assembled Aggregate Composed of a Fatty Acid Membrane and the Building Blocks of Biological Polymers Provides a First Step in the Emergence of Protocells | 10.3390/life6030033 | SHH15 | Not relevant (title + abstract + citing sentences) |
| 2016 | An Experimental Framework for Generating Evolvable Chemical Systems in the Laboratory | 10.1007/s11084-016-9526-x | SHH15,WH12 | Experimental proposal: serial-transfer selection of surface chemistries; no measurement of single-founder establishment (full text) |
| 2016 | Co-operation between Polymerases and Nucleotide Synthetases in the RNA World | 10.1371/journal.pcbi.1005161 | SHH15,WH12 | Not relevant (title + abstract) |
| 2016 | Computational Problems in Modeling Evolution and Inferring Gene Families | s2:9536a6fff01c0786b8e93e9e419ecb642e871d38 | WH12 | Not relevant (title only + citing sentences, no abstract) |
| 2016 | Crucial steps to life: From chemical reactions to code using agents | 10.1016/j.biosystems.2015.12.007 | SHH15 | Not relevant (title only + citing sentences, no abstract) |
| 2016 | Evolution of ribozymes in the presence of a mineral surface | 10.1261/rna.057703.116 | SHH15 | Not relevant (title + abstract + citing sentences) |
| 2016 | Origin of Life, RNA World and | 10.1016/b978-0-12-800049-6.00164-5 | SHH15,WH12 | Not relevant (title only, no abstract) |
| 2016 | Synthetic transitions: towards a new synthesis | 10.1098/rstb.2015.0438 | WH12 | Not relevant (title only + citing sentences, no abstract) |
| 2016 | The Effect of Limited Diffusion and Wet–Dry Cycling on Reversible Polymerization Reactions: Implications for Prebiotic Synthesis of Nucleic Acids | 10.3390/life6020024 | SHH15,WH12 | Not relevant (title + abstract + citing sentences) |
| 2016 | The first and second major transitions : from pre-cellular communities of replicators to protocellular reproducers | s2:The first and second major transitions : from pre-cellular communities of replicators to protocellular reproducers | SHH15 | Not relevant (title only, no abstract) |
| 2016 | The Log Log Prior for the Frequency of Extraterrestrial Intelligences | arXiv:1609.05931 | SC16 | Not relevant (title + abstract + citing sentences) |
| 2016 | Understanding Life: A Bioinformatics Perspective | 10.1017/s1062798716000570 | SHH15 | Not relevant (title only, no abstract) |
| 2016 | Viruses and mobile elements as drivers of evolutionary transitions | 10.1098/rstb.2015.0442 | SHH15 | Not relevant (title + abstract) |
| 2017 | A recursive microfluidic platform to explore the emergence of chemical evolution | 10.3762/bjoc.13.164 | SC16 | Recursive droplet platform; no π measurement (abstract) |
| 2017 | Chemical Evolution and the Evolutionary Definition of Life | 10.1007/s00239-017-9799-3 | SHH15,WH12 | Not relevant (title only, no abstract) |
| 2017 | Discoveries and Other Information in Physics and Astronomy of the Last Decade, which Have a Potential to Influence our View on the Universe | 10.26552/com.c.2017.1.112-116 | SC16 | Not relevant (title + abstract) |
| 2017 | Ecology and Evolution in the RNA World Dynamics and Stability of Prebiotic Replicator Systems | 10.3390/life7040048 | WH12 | Not relevant (title + abstract) |
| 2017 | Enhanced interplanetary panspermia in the TRAPPIST-1 system | 10.1073/pnas.1703517114 | SC16 | Panspermia probability in TRAPPIST-1 (abstract) |
| 2017 | Error thresholds for RNA replication in the presence of both point mutations and premature termination errors. | 10.1016/j.jtbi.2017.05.037 | SHH15,WH12 | Not relevant (title only, no abstract) |
| 2017 | Exoplanet Biosignatures : A Framework for Their Assessment 1 2 | s2:ff8bc041e9c65222f75e5e5e101e09439531b6bc | SC16 | Not relevant (title only + citing sentences, no abstract) |
| 2017 | Exoplanet Biosignatures: A Framework for Their Assessment | 10.1089/ast.2017.1737 | SC16 | Not relevant (title + abstract + citing sentences) |
| 2017 | Exoplanet Biosignatures: Future Directions | 10.1089/ast.2017.1738 | SC16 | Bayesian P(emerge) after Scharf & Cronin; no π (abstract + citing sentences) |
| 2017 | Kin Selection in the RNA World | 10.3390/life7040053 | SHH15 | Not relevant (title + abstract + citing sentences) |
| 2017 | Nonequilibrium abundances for the building blocks of life. | 10.1103/physreve.99.052101 | SC16 | Not relevant (title + abstract + citing sentences) |
| 2017 | On the emergence of structural complexity in RNA replicators | 10.1261/rna.070391.119 | SHH15 | Not relevant (title + abstract + citing sentences) |
| 2017 | Philosophy and data in astrobiology | 10.1017/s1473550417000192 | SC16 | Not relevant (title only, no abstract) |
| 2017 | Physical constraints on the likelihood of life on exoplanets | 10.1017/s1473550417000179 | SC16 | Not relevant (title + abstract + citing sentences) |
| 2017 | Reaction: A New Genesis for Origins Research? | 10.1016/j.chempr.2017.04.014 | SC16 | Not relevant (title only, no abstract) |
| 2017 | The Drake Equation as a Function of Spectral Type and Time | 10.1016/b978-0-12-811940-2.00013-7 | SC16 | Not relevant (title + abstract + citing sentences) |
| 2017 | The evolution of cooperation in simple molecular replicators | 10.1098/rspb.2017.1967 | SHH15 | Not relevant (title only, no abstract) |
| 2018 | [Revisiting the origins of life: from atoms to molecules, reproduction, then replication]. | 10.1051/medsci/2018212 | BLNP18 | Not relevant (title + abstract) |
| 2018 | Commentary: The habitability mantra: Hunting the Snark | 10.1063/pt.3.4054 | SC16 | Not relevant (title only, no abstract) |
| 2018 | Cooperative Ligation Breaks Sequence Symmetry and Stabilizes Early Molecular Replication | 10.1103/physrevx.9.011056 | SHH15 | Not relevant (title + abstract) |
| 2018 | On the Rate of Abiogenesis from a Bayesian Informatics Perspective | 10.1089/ast.2018.1836 | SC16 | Already in earlier notes (Chen & Kipping 2018) |
| 2018 | The RNA World and Divine Action in and Through Quantum Mechanics | 10.1080/14746700.2018.1525229 | SHH15,WH12 | Not relevant (title + abstract) |
| 2018 | Why Life? | 10.1007/978-3-319-95459-2_10 | WH12 | Not relevant (title only, no abstract) |
| 2019 | Anomalous thermal fluctuation distribution sustains proto-metabolic cycles and biomolecule synthesis. | 10.1039/c9cp05756k | WH12 | Not relevant (title + abstract) |
| 2019 | Astrovirology, Astrobiology, Artificial Intelligence: Extra-Solar System Investigations | 10.1007/978-3-030-29022-1_20 | SC16 | Not relevant (title + abstract + citing sentences) |
| 2019 | Can the RNA World still function without cytidine? | 10.1093/molbev/msz200 | SHH15 | Not relevant (title + abstract) |
| 2019 | Defining Behavior and its Relationship to the Science of Psychology | 10.1007/s12124-019-09504-4 | SC16 | Not relevant (title only, no abstract) |
| 2019 | From prelife to life: a bio-inspired toy model | 10.1088/1742-5468/ab99c2 | WH12 | Not relevant (title + abstract) |
| 2019 | Horizontal transfer between loose compartments stabilizes replication of fragmented ribozymes | 10.1371/journal.pcbi.1007094 | BLNP18 | Not relevant (title + abstract + citing sentences) |
| 2019 | Inductive Probabilities in Astrobiology and SETI: Have Sceptics Retreated? | 10.1007/978-3-030-00075-2_5 | SC16 | Not relevant (title only, no abstract) |
| 2019 | Life in space | s2:e867a514a18ce0584a614182cba7e190303ec6a3 | SHH15 | Not relevant (title only + citing sentences, no abstract) |
| 2019 | Multiverse Predictions for Habitability:Fraction of Planets that Develop Life | 10.3390/universe5070171 | SC16 | Habitability weights by sites × time; no π (full text) |
| 2019 | On Mautner-Type Probability of Capture of Intergalactic Meteor Particles by Habitable Exoplanets | 10.3390/sci1020040 | SC16 | Not relevant (title + abstract + citing sentences) |
| 2019 | Probing complexity: thermodynamics and computational mechanics approaches to origins studies | 10.1098/rsfs.2019.0058 | BLNP18 | Not relevant (title + abstract) |
| 2019 | Randomness and optimality in enhanced DNA ligation with crowding effects | 10.1103/physrevresearch.2.013360 | BLNP18 | Not relevant (title + abstract + citing sentences) |
| 2019 | Survival of RNA Replicators Is Much Easier in Protocells Than in Surface-Based, Spatial Systems | 10.3390/life9030065 | SHH15,WH12 | No establishment/rate terms (full text) |
| 2019 | Survival of Self-Replicating Molecules under Transient Compartmentalization with Natural Selection | 10.1101/755355 | BLNP18 | Poisson seeding, then deterministic growth (Life 9:78 full text, PMC6958486) |
| 2019 | The generality of transient compartmentalization and its associated error thresholds. | 10.1016/j.jtbi.2019.110110 | BLNP18 | Branching processes for compartment composition; no single-founder establishment vs growth rate (arXiv 1901.04753 full text) |
| 2019 | The social coevolution hypothesis for the origin of enzymatic cooperation | 10.1038/s41559-019-1039-3 | SHH15 | Not relevant (title only, no abstract) |
| 2019 | Transient Compartmentalization dynamics in the presence of mutations and noise | 10.1101/521211 | BLNP18 | Preprint of the previous |
| 2019 | Using predictive Bayesian Monte Carlo- Markov Chain methods to provide a probablistic solution for the Drake equation | 10.1016/j.actaastro.2018.11.033 | SC16 | Not relevant (title + abstract) |
| 2020 | A scaling law of multilevel evolution: how the balance between within- and among-collective evolution is determined | 10.1093/genetics/iyab182 | BLNP18 | Not relevant (title + abstract + citing sentences) |
| 2020 | A scaling law of multilevel selection on a continuous trait | s2:db9188bdb4b180f1fa104f677f9414740d0c273d | BLNP18 | Not relevant (title only + citing sentences, no abstract) |
| 2020 | A Statistical Estimation of the Occurrence of Extraterrestrial Intelligence in the Milky Way Galaxy | 10.3390/galaxies9010005 | SC16 | Not relevant (title + abstract + citing sentences) |
| 2020 | An objective Bayesian analysis of life’s early start and our late arrival | 10.1073/pnas.1921655117 | SC16 | Already in earlier notes (Kipping 2020) |
| 2020 | Biological Chirality: Bibliography | 10.1016/b978-0-12-812212-9.16001-4 | SC16 | Not relevant (title only, no abstract) |
| 2020 | Critical events of the origins of life | 10.1101/2020.09.09.289678 | WH12 | Preprint of the previous (abstract) |
| 2020 | Emergence of ribozyme and tRNA-like structures from mineral-rich muddy pools on prebiotic earth. | 10.1016/j.jtbi.2020.110446 | SHH15 | Not relevant (title + abstract) |
| 2020 | Evolutionary dynamics of the delayed replicator-mutator equation: Limit cycle and cooperation. | 10.1103/physreve.101.042410 | BLNP18 | Not relevant (title + abstract) |
| 2020 | Exploring Biogenic Dispersion Inside Star Clusters with System Dynamics Modeling | 10.20944/preprints202010.0232.v1 | SC16 | Epidemic-style dispersal of biogenic units between planets; no founder establishment (abstract) |
| 2020 | From Drake’s Equation to Cosmobiology in the Timeless Quantum Vacuum | s2:9cb5a2e6899d0693d80c7fcf756dcbb131db53c2 | SC16 | Not relevant (title only + citing sentences, no abstract) |
| 2020 | Great Salt Lake as an Astrobiology Analogue for Ancient Martian Hypersaline Aqueous Systems | 10.1007/978-3-030-40352-2_16 | SC16 | Not relevant (title only, no abstract) |
| 2020 | Great Salt Lake Biology: A Terminal Lake in a Time of Change | 10.1007/978-3-030-40352-2 | SC16 | Not relevant (title only + citing sentences, no abstract) |
| 2020 | Liquid Crystal Peptide/DNA Coacervates in the Context of Prebiotic Molecular Evolution | 10.3390/cryst10110964 | BLNP18 | Not relevant (title + abstract + citing sentences) |
| 2020 | RNA beyond humans | 10.1016/b978-0-12-817193-6.00005-4 | SHH15 | Not relevant (title + abstract) |
| 2020 | Slightly beneficial genes are retained by bacteria evolving DNA uptake despite selfish elements | 10.7554/elife.56801 | WH12 | Not relevant (title + abstract) |
| 2020 | Slightly beneficial genes are retained by evolving Horizontal Gene Transfer despite selfish elements | 10.1101/2020.02.13.947077 | WH12 | Not relevant (title + abstract) |
| 2020 | The Timing of Evolutionary Transitions Suggests Intelligent Life is Rare | 10.1089/ast.2019.2149 | SC16 | Not relevant (title + abstract + citing sentences) |
| 2020 | Thresholds in Origin of Life Scenarios | 10.1016/j.isci.2020.101756 | BLN20,WH12 | Already in earlier notes (Jeancolas et al. 2020) |
| 2020 | Ultradeep Microbial Communities at 4.4 km within Crystalline Bedrock: Implications for Habitability in a Planetary Context | 10.3390/life10010002 | SC16 | Not relevant (title + abstract + citing sentences) |
| 2021 | A Bioelectromagnetic Proposal Approaching the Complex Challenges of COVID-19 | 10.4236/ojbiphy.2021.111001 | WH12 | Not relevant (title only, no abstract) |
| 2021 | A mechanism of abiogenesis based on complex reaction networks organized by seed-dependent autocatalytic systems | 10.26434/chemrxiv-2021-1nj64 | BLN20 | Preprint of the previous; same (abstract) |
| 2021 | A robust transition to homochirality in complex chemical reaction networks | 10.1098/rspa.2021.0590 | BLN20 | Not relevant (title + abstract) |
| 2021 | Clean Energy Certificates and Energy Transition: Assessing Mexico's Intermittent Renewable Generation from a Metabolism Perspective | 10.2139/ssrn.3978367 | BLN20 | Not relevant (title + abstract) |
| 2021 | Close Relationship between Amino Acid Biosynthesis and CO&lt;sub&gt;2&lt;/sub&gt; Fixation: From Green Biochemistry to Evolution of Life | 10.1271/kagakutoseibutsu.59.458 | BLN20 | Not relevant (title only, no abstract) |
| 2021 | Correction for Laurent et al., Emergence of homochirality in large molecular systems | 10.1073/pnas.2112849118 | BLN20 | Not relevant (title + abstract) |
| 2021 | Determining the “Biosignature Threshold” for Life Detection on Biotic, Abiotic, or Prebiotic Worlds | 10.1089/ast.2021.0079 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2021 | Dynamic scaling of stochastic thermodynamic observables for chemical reactions at and away from equilibrium. | 10.1063/5.0106714 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2021 | Elementary growth modes/vectors and minimal autocatalytic sets for kinetic/constraint-based models of cellular growth | 10.1101/2021.02.24.432769 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2021 | Elementary vectors and autocatalytic sets for computational models of cellular growth | 10.1101/2021.10.31.466640 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2021 | Emergence of homochirality in large molecular systems | 10.1073/pnas.2012741118 | BLN20 | Not relevant (title + abstract) |
| 2021 | Encapsulation of ribozymes inside model protocells leads to faster evolutionary adaptation | 10.1073/pnas.2025054118 | BLNP18 | Not relevant (title + abstract) |
| 2021 | Formulation and resolutions of the red sky paradox | 10.1073/pnas.2026808118 | SC16 | Not relevant (title + abstract) |
| 2021 | Hessian geometric structure of chemical thermodynamic systems with stoichiometric constraints | 10.1103/physrevresearch.4.033065 | BLN20 | Not relevant (title + abstract) |
| 2021 | Hitting Times of Some Critical Events in RNA Origins of Life | 10.3390/life11121419 | WH12 | Hitting probability and time from simulation; no supply × establishment split (full text) |
| 2021 | Metacode: One code to rule them all | 10.1016/j.biosystems.2021.104486 | SC16 | Not relevant (title only, no abstract) |
| 2021 | Microbial Symbiosis through Advantageous Leakage of Essential Metabolites | 10.2142/biophys.61.400 | BLN20 | Not relevant (title only, no abstract) |
| 2021 | Natural Selection beyond Life? A Workshop Report | 10.3390/life11101051 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2021 | Primitive Compartmentalization for the Sustainable Replication of Genetic Molecules | 10.3390/life11030191 | BLNP18,SHH15 | Not relevant (title + abstract) |
| 2021 | Reciprocally-Coupled Gating: Strange Loops in Bioenergetics, Genetics, and Catalysis | 10.3390/biom11020265 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2021 | Self-Assembly of Informational Polymers by Templated Ligation | 10.1103/physrevx.11.031055 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2021 | Self-reproducing catalytic micelles as nanoscopic protocell precursors | 10.1038/s41570-021-00329-7 | BLN20 | Not relevant (title only, no abstract) |
| 2021 | Self-Reproduction and Darwinian Evolution in Autocatalytic Chemical Reaction Systems | 10.3390/life11040308 | BLN20 | Not relevant (title + abstract) |
| 2021 | Specific Versus Non‐specific Response in Exponential Molecular Amplification from Cross‐Catalysis: Modeling the Influence of Background Amplifications on the Analytical Performances | 10.1002/cphc.202100342 | BLN20 | Not relevant (title + abstract) |
| 2021 | Stoechiometric and dynamical autocatalysis for diluted chemical reaction networks | 10.1007/s00285-022-01798-0 | BLN20 | Deterministic dilute-regime autocatalysis; cites Blokhuis survival only (abstract + citing sentences) |
| 2021 | The automatic parameter-exploration with a machine-learning-like approach: Powering the evolutionary modeling on the origin of life | 10.1371/journal.pcbi.1009761 | WH12 | Not relevant (title + abstract) |
| 2021 | Thermodynamics of Darwinian selection in molecular replicators. | 10.1098/rstb.2024.0436 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2021 | When Is a Reaction Network a Metabolism? Criteria for Simple Metabolisms That Support Growth and Division of Protocells | 10.3390/life11090966 | SHH15,WH12 | Not relevant (title + abstract) |
| 2022 | A novel recipe for prebiotic systems chemistry arising from autocatalytic relationships: Comment on "Unified representation of life's basic properties by a 3-species stochastic cubic autocatalytic reaction-diffusion system of equations", by A.P. Muñuzuri and J. Pérez-Mercader. | 10.1016/j.plrev.2022.12.014 | BLN20 | Not relevant (title only, no abstract) |
| 2022 | Abiogenesis through gradual evolution of autocatalysis into template‐based replication | 10.1002/1873-3468.14507 | BLN20 | Not relevant (title + abstract) |
| 2022 | An interdisciplinary effort to understand chemical organizations at the origin of life | 10.1016/j.isci.2022.105834 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2022 | An open source computational workflow for the discovery of autocatalytic networks in abiotic reactions | 10.1039/d2sc00256f | BLN20 | Not relevant (title + abstract) |
| 2022 | Analytic solution to the rate law for a fundamental autocatalytic reaction mechanism operating in the “efficient” regime | 10.1002/kin.21598 | BLN20 | Not relevant (title only, no abstract) |
| 2022 | Catastrophe risk can accelerate unlikely evolutionary transitions | 10.1098/rspb.2021.2711 | SC16 | Critical-steps Markov chain with catastrophes that undo steps; no π (full text) |
| 2022 | Chemical thermodynamics for growing systems | 10.1103/physrevresearch.4.033191 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2022 | Clean Energy Certificates and Emissions Seem to Be a Zero-Sum Game: Analyzing the Intermittent Electricity Generation in Mexico | 10.2139/ssrn.4093817 | BLN20 | Not relevant (title only, no abstract) |
| 2022 | Conditions for Darwinian evolution in compartmentalized autocatalytic reaction networks | arXiv:2211.03155 | BLN20 | Compositional inheritance in protocells (abstract) |
| 2022 | Darwin meets dr. Frankenstein: Using the Drake equation to calculate the probability of volcanic lightning's impact on chemical evolution | 10.5937/bpa2235049n | SC16 | Not relevant (title + abstract + citing sentences) |
| 2022 | Elementary vectors and autocatalytic sets for resource allocation in next-generation models of cellular growth | 10.1371/journal.pcbi.1009843 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2022 | Error-suppression mechanism of PCR by blocker strands | 10.1101/2022.06.02.494611 | BLN20 | Not relevant (title + abstract) |
| 2022 | Extraterrestrial Intelligence: A Cognitive Evolutionary Perspective | s2:1931c8069cbbe82de28175018b086fcd23a481b2 | SC16 | Not relevant (title only, no abstract) |
| 2022 | Geometry of Nonequilibrium Reaction Networks | 10.1103/physrevx.13.021040 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2022 | History Dependence in a Chemical Reaction Network Enables Dynamic Switching. | 10.1002/smll.202107523 | BLN20 | Not relevant (title + abstract) |
| 2022 | Investigating Prebiotic Protocells for an Understanding of the Origin of Life: A Comprehensive Perspective Combining the Chemical, Evolutionary and Historical Aspects | 10.1039/9781839164798-00347 | BLNP18 | Not relevant (title + abstract) |
| 2022 | Kinetic error suppression of PCR | s2:6ddc75feeef2688cac9211b0c50e76930b9c5afe | BLN20 | Not relevant (title only, no abstract) |
| 2022 | Network Analysis Reveals Spatial Clustering and Annotation of Complex Chemical Spaces: Application to Astrochemistry | 10.1021/acs.analchem.2c01271 | BLN20 | Not relevant (title + abstract) |
| 2022 | New Directions for an Experimental Approach to the Chemistry of the Origin of Life | 10.1039/9781839164798-00424 | BLN20 | Not relevant (title + abstract) |
| 2022 | Phase transitions in evolutionary dynamics. | 10.1063/5.0124274 | WH12 | Not relevant (title + abstract + citing sentences) |
| 2022 | Small-molecule autocatalytic networks are universal metabolic fossils | 10.1098/rsta.2021.0244 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2022 | Spatial structure supports diversity in prebiotic autocatalytic chemical ecosystems | 10.1038/s44260-025-00045-z | BLN20,WH12 | Not relevant (title + abstract + citing sentences) |
| 2022 | The Effect of Environment on the Evolution and Proliferation of Protocells of Increasing Complexity | 10.3390/life12081227 | SHH15 | Not relevant (title + abstract + citing sentences) |
| 2022 | The hierarchical organization of autocatalytic reaction networks and its relevance to the origin of life | 10.1371/journal.pcbi.1010498 | BLN20 | Related, conceptual: rare seeding events activate seed-dependent systems; deterministic (abstract) |
| 2022 | The Variables of SU(3) x SU(2) x U(1) are Formally Capable of Collective Autocatalysis | 10.31219/osf.io/mdh4p | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2022 | Thermodynamic and Kinetic Sequence Selection in Enzyme-Free Polymer Self-Assembly inside a Non-equilibrium RNA Reactor | 10.3390/life12040567 | BLN20 | Not relevant (title + abstract) |
| 2022 | Toward Evolution in Chemical Reaction Networks | 10.1039/9781839164798-00379 | BLN20,BLNP18 | Not relevant (title + abstract) |
| 2022 | What Wilhelm Ostwald meant by "Autokatalyse" and its significance to origins-of-life research: Facilitating the search for chemical pathways underlying abiogenesis by reviving Ostwald's thought that reactants may also be autocatalysts: Facilitating the search for chemical pathways underlying abiogenesis by reviving Ostwald's thought that reactants may also be autocatalysts. | PMID 35832007 | BLN20 | Not relevant (title only, no abstract) |
| 2022 | What Wilhelm Ostwald meant by “Autokatalyse” and its significance to origins‐of‐life research | 10.1002/bies.202200098 | BLN20 | Not relevant (title + abstract) |
| 2023 | A Bayesian Analysis of Technological Intelligence in Land and Oceans | 10.3847/1538-4357/acb6fa | SC16 | Not relevant (title + abstract + citing sentences) |
| 2023 | A Low-Cost, Active Tracking Approach for an Antenna Control Unit (ACU) Ground Station | s2:e7aab072fb50b64e1762831c83de76f8aed032e7 | SC16 | Not relevant (title only, no abstract) |
| 2023 | Applying Novel Techniques from Physical and Biological Sciences to Life Detection | 10.34133/space.0040 | SC16 | Not relevant (title + abstract) |
| 2023 | Assessment of Stoichiometric Autocatalysis across Element Groups | 10.1021/jacs.3c07041 | BLN20 | Not relevant (title + abstract) |
| 2023 | Beyond fitness: the nature of selection acting through the constructive steps of lifecycles | 10.1093/evolut/qpad068 | BLN20 | Not relevant (title + abstract) |
| 2023 | Beyond mediocrity: how common is life? | 10.1093/mnras/stad1155 | SC16 | Bayesian lower bounds on abiogenesis probability; no π (full text) |
| 2023 | Beyond the Drake Equation: A Time-dependent Inventory of Habitable Planets and Life-bearing Worlds in the Solar Neighborhood | 10.3847/1538-4357/acfe0e | SC16 | Poisson λ_ℓ, 1−e^{−λ(t−t′)} convolved with planet formation; no π (full text) |
| 2023 | Coevolution of reproducers and replicators at the origin of life and the conditions for the origin of genomes | 10.1073/pnas.2301522120 | BLNP18 | No establishment/rate terms (full text) |
| 2023 | Deficiency, kinetic invertibility, and catalysis in stochastic chemical reaction networks. | 10.1063/5.0147283 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2023 | Did the Universe Construct Itself? | 10.31219/osf.io/s5t9p | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2023 | Emergent cooperative behavior in transient compartments | 10.1101/2023.05.02.539113 | BLNP18 | Not relevant (title + abstract) |
| 2023 | Multistable Protocells Can Aid the Evolution of Prebiotic Autocatalytic Sets | 10.3390/life13122327 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2023 | On data and dimension in chemistry -- irreversibility, concealment and emergent conservation laws | arXiv:2306.09553 | BLN20 | Not relevant (title + abstract) |
| 2023 | On the Emergence of Autonomous Chemical Systems through Dissipation Kinetics | 10.3390/life13112171 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2023 | Orígenes físicos del citoplasma y la emergencia del código genético | 10.21897/rfcb.v3i1.3352 | SC16 | Not relevant (title + abstract) |
| 2023 | Polyhedral geometry and combinatorics of an autocatalytic ecology in chemical and cluster chemical reaction networks | s2:d5befbc80f7f4279450f421b544d33b62c110b19 | BLN20 | Not relevant (title only, no abstract) |
| 2023 | Polyhedral geometry and combinatorics of an autocatalytic ecosystem | 10.1007/s10910-024-01576-x | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2023 | Prevalence of multistability and nonstationarity in driven chemical networks. | 10.1063/5.0142589 | BLN20 | Not relevant (title + abstract) |
| 2023 | Primitive purine biosynthesis connects ancient geochemistry to modern metabolism | 10.1038/s41559-024-02361-4 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2023 | Rethinking nucleic acids from their origins to their applications | 10.1098/rstb.2022.0027 | SC16 | Not relevant (title + abstract) |
| 2023 | Rules, hypergraphs, and probabilities: the three-level analysis of chemical reaction systems and other stochastic stoichiometric population processes | 10.1101/2023.12.11.571120 | BLN20 | Not relevant (title + abstract) |
| 2023 | Self-generating autocatalytic networks: structural results, algorithms, and their relevance to evolutionary processes | 10.1101/2023.09.01.556005 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2023 | Small-molecule autocatalysis drives compartment growth, competition and reproduction | 10.1038/s41557-023-01276-0 | BLN20,BLNP18 | Not relevant (title only, no abstract) |
| 2023 | Structural constraints limit the regime of optimal flux in autocatalytic reaction networks | 10.1038/s42005-024-01704-8 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2023 | The ecology–evolution continuum and the origin of life | 10.1098/rsif.2023.0346 | BLN20 | Related, conceptual: seeding then establishment of autocatalytic cycles, no formula (full text) |
| 2023 | The Geometry of Thermodynamic Uncertainty Relations in Chemical Reaction Networks | arXiv:2308.04806 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2023 | The prebiotic emergence of biological evolution | 10.1098/rsos.240431 | SHH15,WH12 | Related, qualitative only: repeated rediscovery × barrier crossing, no formula (full text) |
| 2023 | Thermodynamic and stoichiometric laws ruling the fates of growing systems | 10.1103/physrevresearch.6.023173 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2023 | Universal Transitions between Growth and Dormancy via Intermediate Complex Formation. | 10.1103/physrevlett.132.118401 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2023 | Unstable cores are the source of instability in chemical reaction networks | 10.1098/rspa.2023.0694 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2024 | A Bayesian Analysis of the Probability of the Origin of Life Per Site Conducive to Abiogenesis | 10.1089/ast.2024.0037 | SC16 | Per-site origin probability vs number of sites (Bayesian); no sign of an establishment factor (abstract + citing sentence; full text not accessible) |
| 2024 | A Distributed Co-Evolutionary Optimization Method With Motif for Large-Scale IoT Robustness | 10.1109/tnet.2024.3407769 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2024 | A Fresh Start on the Problem of the Origin of Life | 10.1002/9781119901228.ch1 | SHH15 | Not relevant (title only, no abstract) |
| 2024 | An Ensemble Approach to the Origin of Life | 10.1002/9781119901228.ch8 | BLN20,WH12 | Not relevant (title only, no abstract) |
| 2024 | An Open-Ended Approach to Understanding Local, Emergent Conservation Laws in Biological Evolution | 10.1109/cec60901.2024.10612085 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2024 | Autocatalytic Sets and Assembly Theory: A Toy Model Perspective | 10.3390/e26090808 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2024 | Beyond fitness: The information imparted in population states by selection throughout lifecycles. | 10.1016/j.tpb.2024.04.003 | BLN20 | Not relevant (title + abstract) |
| 2024 | Biomathematical enzyme kinetics model of prebiotic autocatalytic RNA networks: degenerating parasite-specific hyperparasite catalysts confer parasite resistance and herald the birth of molecular immunity | 10.1371/journal.pcbi.1012162 | SHH15 | Not relevant (title + abstract) |
| 2024 | Could Life Have Started on Mars? Planetary Conditions That Assemble and Destroy Protocells | 10.3390/life14030415 | SC16 | Not relevant (title + abstract) |
| 2024 | Design principles, growth laws, and competition of minimal autocatalysts | 10.1038/s42004-024-01250-y | BLN20 | Not relevant (title + abstract) |
| 2024 | Effect of Alkali‐ and Alkaline‐Earth‐Metal Promoters on Silica‐Supported Co−Fe Alloy for Autocatalytic CO<sub>2</sub> Fixation | 10.1002/ange.202316110 | BLN20 | Not relevant (title + abstract) |
| 2024 | Evolutionary features in a minimal physical system: Diversity, selection, growth, inheritance, and adaptation | 10.1073/pnas.2425753122 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2024 | Evolutionary Game-Theoretic Approach to the Population Dynamics of Early Replicators | 10.3390/life14091064 | BLNP18 | Fixation probability and time of replicator types near a threshold; not an origin rate (abstract) |
| 2024 | Exploring Biocomplexity in Cancer: A Comprehensive Review | 10.4236/ojbiphy.2024.142009 | WH12 | Not relevant (title only, no abstract) |
| 2024 | Graph characterization of higher-order structure in atmospheric chemical reaction mechanisms | 10.1017/eds.2024.30 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2024 | Identifying Self-Amplifying Hypergraph Structures through Mathematical Optimization | arXiv:2412.15776 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2024 | Introduction to methods and applications of geochronology | 10.1016/b978-0-443-18803-9.00007-9 | SC16 | Not relevant (title only, no abstract) |
| 2024 | Mass Action Systems: Two Criteria for Hopf Bifurcation Without Hurwitz | 10.1137/24m1666859 | BLN20 | Not relevant (title + abstract) |
| 2024 | Membrane Catalyzed Formation of Nucleotide Clusters and Their Role in the Origins of Life: Insights from Molecular Simulations and Lattice Modeling. | 10.1021/acs.jpcb.3c08061 | WH12 | Not relevant (title + abstract) |
| 2024 | Multi-Layer Autocatalytic Feedback Enables Integral Control Amidst Resource Competition and Across Scales | 10.1101/2024.08.22.609155 | BLN20 | Not relevant (title + abstract) |
| 2024 | Neutral diversity in experimental metapopulations. | 10.1016/j.tpb.2024.02.011 | BLNP18 | Single-lineage survival under periodic dilution (serial-transfer droplets); useful for the experiment design, not origin of life (arXiv 2307.06393 full text) |
| 2024 | Nonequilibrium properties of autocatalytic networks. | 10.1103/physreve.111.014414 | BLN20 | Not relevant (title + abstract) |
| 2024 | Origins of Life: The Protein Folding Problem all over again? | 10.1073/pnas.2315000121 | SHH15,WH12 | Not relevant (title + abstract) |
| 2024 | Prebiotic Evolution: The Self-Assembly of Primordial Biomolecules | 10.1007/978-3-031-56687-5_12 | SC16 | Not relevant (title only, no abstract) |
| 2024 | Self-generating autocatalytic networks: structural results, algorithms and their relevance to early biochemistry | 10.1098/rsif.2023.0732 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2024 | Space Junk Ethics | 10.5325/jpoststud.8.2.0226 | SC16 | Not relevant (title + abstract) |
| 2024 | The evolution of complexity and the transition to biochemical life | arXiv:2407.11728 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2024 | Thermodynamics of Growth in Open Chemical Reaction Networks | 10.1103/physrevlett.132.268001 | BLN20 | Not relevant (title only, no abstract) |
| 2024 | Two mechanisms for the spontaneous emergence, execution, and reprogramming of chemical logic circuits | 10.1016/j.chaos.2024.114955 | BLN20 | Not relevant (title only, no abstract) |
| 2024 | UNRESOLVED HTTP Error 404: Not Found | 10.11470/oubutsu.93.11_624 | BLN20 | Not relevant (title only, no abstract) |
| 2025 | A Microbiological Sulfammox Process Emerges in Chemical Reaction Networks | 10.1134/s0016702925700016 | BLN20 | Not relevant (title only + citing sentences, no abstract) |
| 2025 | A niche construction-based perspective on chemical evolution before replication and reproduction | 10.1101/2025.07.29.667458 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2025 | A Self-Sustaining Supramolecular (Auto)Photocatalysis via the Synthesis of N-Vinylacetamides. | PMID 40192180 | BLN20 | Not relevant (title only, no abstract) |
| 2025 | A Self‐Sustaining Supramolecular (Auto)Photocatalysis via the Synthesis of <i>N</i> ‐Vinylacetamides | 10.1002/chem.202404624 | BLN20 | Not relevant (title + abstract) |
| 2025 | A stepwise emergence of evolution in the RNA world | 10.1002/1873-3468.70065 | BLN20,SHH15 | Not relevant (title + abstract + citing sentences) |
| 2025 | An exploration of origin of life for exoplanetary science | 10.3389/fspas.2025.1544426 | SC16 | Not relevant (title + abstract) |
| 2025 | An introduction to random rule-based chemical networks | arXiv:2502.11692 | BLN20 | Not relevant (title + abstract) |
| 2025 | Comprehensive Mapping of Compositional Dynamics in the Formose Reaction Network | 10.1002/anie.202525258 | BLN20 | Not relevant (title + abstract) |
| 2025 | Conditions enabling the persistence of cooperating ribozymes without cellular encapsulation | 10.1101/2025.06.10.658808 | SHH15 | Not relevant (title + abstract + citing sentences) |
| 2025 | Data-Driven Mathematical Abstraction of Autocatalytic Chemical Networks | 10.2139/ssrn.5229351 | BLN20 | Not relevant (title only, no abstract) |
| 2025 | Dissipation Bounds the Coherence of Stochastic Limit Cycles | 10.1103/vfdp-sdfm | BLN20 | Not relevant (title only, no abstract) |
| 2025 | Enumeration of Autocatalytic Subsystems in Large Chemical Reaction Networks | 10.1021/acs.jctc.5c01979 | BLN20 | Not relevant (title + abstract) |
| 2025 | Evolution of complexity and the transition to biochemical life. | 10.1103/physreve.111.064403 | BLN20 | Not relevant (title + abstract) |
| 2025 | How hard is it to encapsulate life? The general constraints on encapsulation | 10.1098/rstb.2024.0297 | BLN20 | Not relevant (title + abstract) |
| 2025 | Is the emergence of life and of agency expected? | 10.1098/rstb.2024.0283 | BLN20 | Origin as a first-order phase transition; no rate decomposition (full text) |
| 2025 | Kinetic Network Models to Elucidate the Kinetic-Controlled Molecular Assembly Processes. | 10.1002/asia.202500283 | BLN20 | Not relevant (title + abstract) |
| 2025 | Life, its origin, and its distribution: a perspective from the Conway-Kochen Theorem and the Free Energy Principle | 10.1080/19420889.2025.2466017 | SC16 | Not relevant (title + abstract) |
| 2025 | Maintaining an autocatalytic reaction system in a protocell: Nonenzymatic RNA templating and the link between replication and metabolism. | 10.1103/physreve.111.014424 | BLN20,SHH15,WH12 | Not relevant (title + abstract) |
| 2025 | Multilayered substructures of a non-enzymatic chemical reaction network for synthesizing sugars | 10.1038/s42004-025-01560-9 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2025 | Mutual multilinearity of nonequilibrium network currents | 10.21468/scipostphys.19.4.111 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2025 | On the transitional character and regularity of planetary abiogenesis | 10.1016/j.biosystems.2025.105660 | SC16 | Conceptual "adaptability ladder"; no formula (abstract) |
| 2025 | Stability conditions of chemical networks in a linear framework | 10.1088/1367-2630/ae2153 | BLN20 | Not relevant (title + abstract) |
| 2025 | Steady Out‐of‐Equilibrium Chemistry: What? Why? How? | 10.1002/syst.202500011 | BLN20 | Not relevant (title + abstract) |
| 2025 | Stoichiometric recipes for periodic oscillations in reaction networks | 10.1098/rspa.2025.0886 | BLN20 | Not relevant (title + abstract) |
| 2025 | Tectonics and Surface Environments on Early Earth | 10.1089/ast.2024.0093 | SC16 | Not relevant (title + abstract + citing sentences) |
| 2025 | The Nature of Organization in Living Systems | arXiv:2503.03950 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2025 | The Similarity Between Epidemiologic Strains, Minimal Self-Replicable Siphons, and Autocatalytic Cores in (Chemical) Reaction Networks: Towards a Unifying Framework | 10.3390/math14010023 | BLN20 | NGM/R0 ↔ autocatalytic cores; relevant to the many-kind R, not to π (abstract) |
| 2025 | Thermodynamic consistency of autocatalytic cycles | 10.1101/2024.10.11.617739 | BLN20 | Not relevant (title + abstract) |
| 2025 | Thermodynamic ranking of pathways in reaction networks | 10.1088/1742-5468/ae22eb | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2025 | Viedma deracemization mechanisms in self-assembly processes | 10.1039/d4cp03910f | BLN20 | Not relevant (title + abstract) |
| 2026 | Autocatalytic Cores in Reaction Networks with Explicit Catalysis | arXiv:2603.02770 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2026 | Autocatalytic cores in the diluted regime: classification and properties | 10.1007/s00285-026-02357-7 | BLN20 | Deterministic classification of cores (abstract) |
| 2026 | Bridging two theoretical frameworks of autocatalysis: RAF sets and stoichiometric autocatalysis. | 10.1016/j.jtbi.2026.112580 | BLN20 | Not relevant (title + abstract) |
| 2026 | Complex and Messy Prebiotic Chemistry: Obstacles and Opportunities for an RNA World | 10.3390/life16020240 | WH12 | Not relevant (title + abstract + citing sentences) |
| 2026 | Compositional memory matters for early molecular systems | 10.1073/pnas.2537522123 | BLNP18,SHH15,WH12 | Not relevant (title + abstract) |
| 2026 | Conditions Enabling the Persistence of Cooperating Synthetase, Ligase, and Mutation-Inhibitor Catalytic Polymers | 10.1007/s00239-026-10323-6 | SHH15 | Not relevant (title + abstract + citing sentences) |
| 2026 | Constructing Nested Self-Amplifying Multiperiod Hypergraphs through Mathematical Optimization | arXiv:2604.12511 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2026 | Could allometric constraints on fertility explain the Great Silence? | 10.64898/2026.11.26.769409 | SC16 | Not relevant (title + abstract) |
| 2026 | Detecting autocatalytic cores: a simple proof of NP-completeness | arXiv:2611.37549 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2026 | Electric Field Catalysis and the Metabolic Origin of Life. | 10.1021/jacs.6c15198 | BLN20 | Not relevant (title + abstract) |
| 2026 | Emergent conserved quantities via irreversibility | arXiv:2605.05934 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2026 | Evolution from Composome to RNA Replicase | 10.3390/life16020219 | WH12 | Not relevant (title + abstract) |
| 2026 | Experimental evolution toward extinction in a molecular host–parasite system | 10.1093/molbev/msag084 | SHH15 | Qβ host–parasite evolution under dilution; not establishment (abstract) |
| 2026 | Finite-amplitude establishment beyond local invasion in cooperative chemical networks | arXiv:2611.05458 | BLN20 | RELEVANT, closest prior art: η·q_Ω(1,0) and P ≃ 1−exp(−ηqT), checked against the full immigration chain (full text) |
| 2026 | Gravity as a Physical Selector of Chemical Evolution and the Origin of Life. | 10.1016/j.plrev.2026.06.008 | WH12 | Not relevant (title + abstract) |
| 2026 | How Strong Is the Case for the RNA World? | 10.3390/life16101633 | SHH15 | Not relevant (title + abstract + citing sentences) |
| 2026 | Implications of the Pessimistic Lower Limit on the Drake Equation | arXiv:2603.02372 | SC16 | Not relevant (title + abstract + citing sentences) |
| 2026 | Mathematical modeling and analysis of the Notch–Delta pathway | 10.3934/dcds.2026.105533 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2026 | Minimality in Reflexive and Stoichiometric Autocatalysis | arXiv:2609.23602 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2026 | Optimization of Kinetic--Stoichiometric Growth Bounds over Autocatalytic Subnetworks | arXiv:2607.23107 | BLN20 | Not relevant (title + abstract + citing sentences) |
| 2026 | Programming disorder: A materials design paradigm transforming ethylene tar into tailored carbon architectures for energy storage | 10.1016/j.jpowsour.2026.240847 | WH12 | Not relevant (title only, no abstract) |
| 2026 | Reaction-diffusion processes with surface autocatalysis. | 10.1063/5.0351634 | BLN20 | Not relevant (title + abstract) |
| 2026 | Selection for propagule formation in prebiotic chemical ecosystems | 10.64898/2026.09.08.750225 | BLN20 | Propagules in patchy, disturbed environments, reaction–diffusion simulations; no F·π formula (abstract) |
| 2026 | Self-Organized Bioelectricity via Collective Pump Alignment: Toward a Physical Origin of Chemiosmosis | arXiv:2602.16171 | BLN20 | Not relevant (title + abstract) |
| 2026 | Self‐Replicating Fuels via Autocatalytic Molecular Bond Fission | 10.1002/syst.202500060 | BLN20 | Not relevant (title + abstract) |
| 2026 | Toward a systems view of life’s origins: Modeling the emergence of complexity across chemical, informational and ecological levels | 10.1016/j.coisb.2026.100588 | BLN20 | Not relevant (title only, no abstract) |
| 2026 | Triangularity of the Jacobian on siphon faces, the Metzler property of its transversal component and other results | arXiv:2603.06778 | BLN20 | NGM theorem via siphon Jacobians; relevant to the many-kind R, not to π (abstract) |
| 2026 | Using MR-chordless circuits for efficient enumeration of autocatalytic cores in large chemical reaction networks | 10.1186/s13321-026-01240-3 | BLN20 | Not relevant (title + abstract + citing sentences) |
| ? | Exoplanets and Astrotheology | s2:fba71dd97ef2a535f4bad0766e4036c2f45f10b0 | SC16 | Not relevant (title only + citing sentences, no abstract) |
| ? | Self-Organized Bioelectricity via Collective Pump Alignment: Physical Origin of Chemiosmosis | s2:e9f540a86970781d2fb9338cd66ac04a661a1784 | BLN20 | Not relevant (title only, no abstract) |
| 2018 | The Exoplanet Handbook (2nd ed.), 20 chapter records | 10.1017/9781108304160.* | SC16 | Not relevant (book chapters) |

Rows: 258 works + 1 book collapsed from 21 chapter records; 279 raw records in all.
