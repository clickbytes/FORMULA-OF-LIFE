# Degradation lifetimes τ(T, pH) of prebiotic building blocks and polymers: measured kinetics, Arrhenius parameters, and extrapolations for early-Earth pools, alkaline vents and Enceladus

Conventions used throughout these notes:
- t½ = ln2 / k for first-order loss. "yr" = Julian year. Ea in kJ/mol unless stated (1 kcal = 4.184 kJ).
- **[MEASURED]** = value measured within the experimental range of the source.
- **[EXTRAPOLATED-BY-SOURCE]** = the source itself extrapolated (usually Arrhenius from high T to 0–25 °C).
- **[DERIVED]** = my own calculation from the source's parameters (script reproduced the sources' own reference numbers where possible; see checks noted inline). Derived numbers at temperatures outside the measured range are extrapolations and should be treated as order-of-magnitude.
- Correction to the brief: the ribose paper by Larralde, Robertson & Miller (1995) is in **PNAS** (92:8158), not Science.

---

## 1. RNA phosphodiester backbone hydrolysis vs pH, Mg2+, T; RNA vs DNA; single- vs double-stranded

### Takeaway
The Li & Breaker (1999) empirical model gives a per-linkage RNA cleavage rate k = 1.30×10⁻⁹ min⁻¹ × 10^{0.983(pH−6)} × 10^{−0.24(3.16−[K⁺])} × 10^{0.07(T−23 °C)} [× 69.3[Mg²⁺]^0.80 × 3.57[K⁺]^−0.419 when Mg²⁺ is present]. So RNA lifetime falls roughly 10-fold per pH unit, and about 5-fold per +10 °C. At Enceladus-like pH 9–11 an unpaired RNA linkage lasts years to centuries at 0 °C, but only minutes to an hour at 90 °C (DERIVED). DNA's P–O bond is about 10⁵-fold more stable: t½ ≈ 3×10⁷ yr at 25 °C. DNA instead decays mainly by depurination and deamination (Section 2). Base pairing or structure suppresses RNA cleavage by up to about 10⁴-fold.

### Cited Findings
- Li & Breaker 1999, "Kinetics of RNA degradation by specific base catalysis of transesterification involving the 2′-hydroxyl group", JACS 121:5364–5372. At neutral or alkaline pH, the main RNA degradation route is internal phosphoester transfer (2′-OH attack) under specific-base catalysis. Flanking nucleotide identity has only a minor effect on the 2′-OH pKa and the maximum rate constant. — [Li & Breaker 1999, DOI 10.1021/ja990592p](https://doi.org/10.1021/ja990592p)
- The Li & Breaker model, reproduced verbatim by Wayment-Steele et al.: k_projected = k_background × 10^{0.983(pH−6)} × 10^{−0.24(3.16−[K⁺]/1 M)} × 10^{0.07(T−23 °C)} × 69.3([Mg²⁺]/1 M)^{0.80} × 3.57([K⁺]/1 M)^{−0.419}. Here k_background = 1.30×10⁻⁹ min⁻¹ at the reference point pH 6, 23 °C, [K⁺] = 3.17 M. The Mg²⁺ terms were parametrised over 0.005–0.01 M Mg²⁺ and are omitted when Mg²⁺ = 0. — [Wayment-Steele et al. (PMC7457604; bioRxiv 10.1101/2020.08.22.262931)](https://pmc.ncbi.nlm.nih.gov/articles/PMC7457604/)
- Worked values from that model (per 4,000-nt mRNA, average unpaired probability 0.4, 0.14 M K⁺):
  - 5 °C, pH 7.4, 0 Mg: k_deg = 5.1×10⁻⁷ min⁻¹, t½ = 941 days.
  - 37 °C, pH 7.4, 0 Mg: 890×10⁻⁷ min⁻¹, t½ = 5.4 days.
  - 37 °C, pH 7.4, 1 mM Mg²⁺: 2,000×10⁻⁷ min⁻¹, t½ = 2.4 days.
  - 37 °C, pH 7.6, 14 mM Mg²⁺: 57,000×10⁻⁷ min⁻¹, t½ = 0.084 days.
  - 5 °C, apparent pH 9.4: 470×10⁻⁷ min⁻¹, t½ = 10.2 days.
  - In this framework the molecule's t½ = ln2 / Σ(per-linkage k × unpaired probability).
  — [Wayment-Steele et al., Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC7457604/)
- A citing paper puts the uncatalysed per-linkage constant at ~10⁻⁸ min⁻¹ for pH 7.0, 250 mM K⁺, 5 mM Mg²⁺, 23 °C. Under conditions resembling the inside of human cells, the figure is ~10⁻⁷ min⁻¹. Specific-base catalysis gives up to ~10⁵-fold rate enhancement over background. — search summary of [Li & Breaker 1999](https://doi.org/10.1021/ja990592p) and citing works ([RNA 9:949](https://rnajournal.cshlp.org/content/9/8/949.full)). My check: the formula gives 1.6×10⁻⁸ min⁻¹ for the first set of conditions, which is consistent.
- Li & Breaker measured rate constants between pH 8.75 and 14.5; the high-pH data were taken at 3.16 M KCl. — [search description of the Li & Breaker paper copy](https://phmpt.org/wp-content/uploads/2024/06/125752_S2_M3_33_li-1999.pdf). This is a secondhand description of an OCR-garbled copy; I could not read it directly.
- Structure dependence: spontaneous cleavage rates of different linkages vary almost 10,000-fold and correlate with "in-line" geometry. The most labile of 136 sites (in an ATP aptamer) cleaved about 12-fold faster than an unconstrained linkage. — [Soukup & Breaker 1999, RNA 5:1308, DOI 10.1017/s1355838299990891](https://doi.org/10.1017/s1355838299990891)
- DNA backbone: the dineopentyl phosphate anion, a model for DNA P–O cleavage (C–O cleavage is sterically blocked), hydrolyses with t½ ≈ 30,000,000 yr at 25 °C [EXTRAPOLATED-BY-SOURCE from elevated T]. Earlier data gave an upper limit of 10⁻¹⁵ s⁻¹ for P–O cleavage of phosphodiester anions at 25 °C. The breakdown of TpT at pH 7 and in 1 M KOH is initiated by thymidine breakdown, not by phosphodiester hydrolysis. — [Schroeder et al. 2006, PNAS 103:4052, DOI 10.1073/pnas.0510879103](https://doi.org/10.1073/pnas.0510879103)
- Monnard et al.: non-enzymatic, non-templated polymerisation of activated RNA monomers in ice/eutectic phases incorporated >80% of monomers into oligomers. The same polymerisation was markedly inhibited in higher-ionic-strength aqueous solutions. — [Monnard et al. 2002, Astrobiology 2:139, DOI 10.1089/15311070260192237](https://doi.org/10.1089/15311070260192237)

### Inferences
- **[DERIVED] Per-linkage t½ of an unpaired RNA phosphodiester** from the Li & Breaker formula, with 0.14 M K⁺ and no Mg²⁺. My implementation reproduces Wayment-Steele Table 1 exactly: 5.12 vs 5.1, 890 vs 890 and 1,998 vs 2,000 ×10⁻⁷ min⁻¹.

  | pH | 0 °C | 25 °C | 50 °C | 90 °C |
  |---|---|---|---|---|
  | 7 | 2.3×10⁴ yr | 410 yr | 7.2 yr | 4.2 d |
  | 8 | 2.4×10³ yr | 42 yr | 270 d | 10 h |
  | 9 | 250 yr | 4.4 yr | 28 d | 1.1 h |
  | 10 | 26 yr | 170 d | 3 d | ~7 min |
  | 11 | 2.7 yr | 17 d | 7.4 h | ~45 s |

  - Adding 10 mM Mg²⁺ at pH 7, 25 °C shortens the per-linkage t½ from about 410 yr to 29 yr.
  - 50 mM Mg²⁺ at pH 8, 0 °C gives about 46 yr. This is outside the 5–10 mM parametrisation range, so it is an extrapolation.
  - All 0 °C and 90 °C entries are extrapolations of a fit made near room temperature.
  - The T-term is exponential in T, not Arrhenius. Its local slope near 23 °C corresponds to Ea ≈ 117 kJ/mol. Extrapolated to 90 °C it predicts about 10⁴·⁷-fold acceleration, against about 10³·⁸-fold for a 117 kJ/mol Arrhenius law. Hot-end values may therefore be too short by about 10×.
  - pH is defined at the measurement temperature. The model does not separate the temperature dependence of pKw from the intrinsic T-dependence.
- For a strand of N unpaired linkages, strand t½ ≈ per-linkage t½ / N. For example, a 100-mer at pH 10 and 0 °C has t½ ≈ 0.26 yr.
- Paired (duplex) or structured linkages should be weighted by unpaired probability (Wayment-Steele) or reduced by up to 10²–10⁴ (Soukup & Breaker). For simulation, τ_dsRNA ≈ τ_ssRNA / p_unpaired is a reasonable model choice.
- RNA vs DNA backbone: at pH 7 and 25 °C, an RNA linkage lasts about 4×10² yr against 3×10⁷ yr for DNA P–O. That is a gap of about 10⁵. DNA's practical lifetime is set by depurination and strand breaks at abasic sites (Section 2), not by P–O hydrolysis.
- Enceladus salts are mainly Na⁺/Cl⁻/carbonate, while the Li & Breaker cation terms are for K⁺. Treat the K⁺ terms as a generic monovalent-cation correction (uncertain).

### Gaps
- I could not access the Li & Breaker full text, so the fitted temperature range, measured activation parameters and exact Mg²⁺ protocol are not verified. The 2′-OH pKa (~13–14) is cited only secondhand.
- I did not retrieve Oivanen/Lönnberg pH–rate profiles for dinucleoside monophosphates (e.g. UpU), with their acid, water and base terms and Ea values, or Järvinen et al. 1991 JOC. These would cover the pH < 6 branch, where the Li & Breaker formula does not apply.
- I found no measurement of RNA backbone hydrolysis at Enceladus-like pressures (tens of MPa) or in carbonate-rich, Na-dominated brines. Penn State lists an undergraduate project on RNA degradation under simulated Enceladus conditions, but no results — [PSU project page](https://urfm.psu.edu/node/12569).
- I found no direct quantitative ssRNA vs dsRNA rate ratio for perfect duplexes beyond the ~10⁴ structural range.

---

## 2. Nucleobase stability (A, G, C, U, T) and cytosine deamination; DNA depurination

### Takeaway
Levy & Miller (1998) measured nucleobase decomposition at pH 7. Half-lives at 100 °C are about 1 yr for A and G, 12 yr for U and 19 days for C. At 0 °C they are ≥10⁶ yr for A, U, G and T, but only 17,000 yr for C. Arrhenius fits (Ea ≈ 108–146 kJ/mol) let τ(T) be computed. In DNA, cytosine deamination is ~140× slower in duplex than in single strands (Ea = 28 kcal/mol). Depurination of native DNA has Ea = 31 kcal/mol. Pressure up to 200 MPa roughly halves cytosine's t½ at 100 °C, and lowering pH from 7 to 6 shortens it.

### Cited Findings
- Levy & Miller 1998 (PNAS 95:7933). At 100 °C, t½ ≈ 1 yr for A and G, 12 yr for U and 19 days for C. At 0 °C, A, U, G and T have t½ ≥ 10⁶ yr, and C has t½ = 17,000 yr. — [Levy & Miller 1998, DOI 10.1073/pnas.95.14.7933](https://doi.org/10.1073/pnas.95.14.7933)
- Arrhenius fits to the Levy & Miller pH 7 data, as used by Pearce et al. 2017 (k in s⁻¹, T in K):
  - log₁₀ k_A = −5902/T + 8.15
  - log₁₀ k_G = −6330/T + 9.40
  - log₁₀ k_U = −7649/T + 11.76
  - log₁₀ k_C = −5620/T + 8.69

  Pearce et al. also state that hydrolysis rates of A, G and C "remain relatively stable" across pH 4.5–9. — [Pearce et al. 2017 (arXiv:1710.00434), SI Eqs. S25–S28](https://arxiv.org/abs/1710.00434)
- Cytosine deamination in DNA was measured at 30–90 °C in single-stranded DNA with a genetic reversion assay. Ea = 28 ± 1 kcal/mol (117 kJ/mol). At 37 °C and pH 7.4, k = 1×10⁻¹⁰ s⁻¹ in ssDNA (t½ ≈ 200 yr) and ~7×10⁻¹³ s⁻¹ in dsDNA (t½ ≈ 30,000 yr), i.e. about 140× slower in duplex. Rates at six sites at 80 °C differed by less than 3×. Deamination depends strongly on DNA structure and cytosine protonation. — [Frederico, Kunkel & Shaw 1990, Biochemistry 29:2532, DOI 10.1021/bi00462a015](https://doi.org/10.1021/bi00462a015)
- Cytosines in T·C or C·C mispairs deaminate at 8–40×10⁻¹⁰ s⁻¹ at 60 °C and 0.4–1.3×10⁻¹⁰ s⁻¹ at 37 °C. This is similar to ssDNA and 1–2 orders of magnitude faster than in Watson–Crick G·C pairs. — [Frederico et al. 1993, Biochemistry 32:6523, DOI 10.1021/bi00077a005](https://doi.org/10.1021/bi00077a005)
- Pressure effect: in situ NMR gave a cytosine t½ at 100 °C of 18.0 ± 0.7 days at 0.1 MPa and 8.64 ± 0.18 days at 200 MPa. The activation volume is ΔV‡ = −11.8 ± 0.5 cm³/mol. Cytidine behaves similarly. Lowering pH from 7.0 to 6.0 markedly shortens t½. — [Lepper et al. 2018, ChemBioChem 19:540, DOI 10.1002/cbic.201700555](https://doi.org/10.1002/cbic.201700555)
- Depurination of native dsDNA in a Mg²⁺ buffer of physiological ionic strength: k = 4×10⁻⁹ s⁻¹ at 70 °C, pH 7.4, with Ea = 31 ± 2 kcal/mol. — [Lindahl & Nyberg 1972, Biochemistry 11:3610, DOI 10.1021/bi00769a018](https://doi.org/10.1021/bi00769a018). These values come from a reproduced copy of the paper text: [PTAB exhibit](https://s3-us-west-1.amazonaws.com/ptab-filings%2FIPR2018-00322%2F2087). A wiki summary instead gives ~29 kcal/mol — [OpenWetWare](https://openwetware.org/wiki/DNA_stability).
- Lindahl & Nyberg also measured heat-induced cytosine deamination in DNA. Its numbers were not retrieved here. — [Lindahl & Nyberg 1974, DOI 10.1021/bi00713a035](https://doi.org/10.1021/bi00713a035)

### Inferences
- **[DERIVED] Free-nucleobase t½ at pH 7** from the Levy & Miller fits. The script reproduces the abstract's anchors: A 1 yr, G 0.8 yr, U 12 yr and C 19 d at 100 °C; C 17,000 yr at 0 °C.

  | Base | Ea (kJ/mol) | 0 °C | 25 °C | 50 °C | 90 °C | 100 °C |
  |---|---|---|---|---|---|---|
  | Adenine | 113 | 6.3×10⁵ yr | 9.7×10³ yr | 290 yr | 2.8 yr | 1.0 yr |
  | Guanine | 121 | 1.3×10⁶ yr | 1.5×10⁴ yr | 340 yr | 2.4 yr | 0.8 yr |
  | Uracil | 146 | 3.8×10⁸ yr | 1.7×10⁶ yr | 1.8×10⁴ yr | 44 yr | 12 yr |
  | Cytosine | 108 | 1.7×10⁴ yr | 320 yr | 11 yr | 49 d | 19 d |

  Values at 0 and 25 °C are Arrhenius extrapolations; the experimental T range was not retrievable.
- **[DERIVED] Cytosine deamination in DNA** (Ea 117 kJ/mol, anchored at 37 °C). The dsDNA row assumes the same Ea as ssDNA.

  | Context | 0 °C | 25 °C | 37 °C | 50 °C | 90 °C |
  |---|---|---|---|---|---|
  | ssDNA | ~1×10⁵ yr | 1.4×10³ yr | 220 yr | 35 yr | 110 d |
  | dsDNA | ~1.5×10⁷ yr | 2×10⁵ yr | 3×10⁴ yr | 5×10³ yr | 41 yr |

- **[DERIVED] Depurination of dsDNA, per purine** (Ea 130 kJ/mol, anchored at 70 °C): 6.3×10⁵ yr at 0 °C, 5.2×10³ yr at 25 °C, 690 yr at 37 °C, 92 yr at 50 °C and 160 d at 90 °C.
- **[DERIVED] Pressure.** With ΔV‡ = −11.8 cm³/mol, the rate ratio k(P)/k(0.1 MPa) at 0 °C is about 1.05 at 10 MPa, 1.23 at 40 MPa and 2.8 at 200 MPa. At 100 °C, 200 MPa gives 2.1×, consistent with the measured 18.0/8.64 = 2.08. For Enceladus-like seafloor pressures (assumed of order 10⁷ Pa; not sourced here), the pressure effect is a ≤10–25% correction, much smaller than the T and pH effects.
- For a two-letter code or a C-free alphabet, U and A/G set the base lifetime. Cytosine is limiting at every temperature, 30–50× shorter-lived than A.

### Gaps
- Not retrieved: Levy & Miller's own tabulated Arrhenius parameters, experimental temperature range, buffer and concentration effects, and their thymine/xanthine/hypoxanthine fits. Pearce et al. give only A, G, U and C.
- No nucleobase decomposition data at pH 9–11 were found. The pH 4.5–9 "relatively stable" claim (Pearce, citing Levy & Miller) does not cover Enceladus' upper pH range. Cytosine deamination is acid-promoted, but base-catalysed pathways at pH > 10 are uncharacterised here.
- Nucleoside and nucleotide glycosidic-bond hydrolysis rates for RNA (as opposed to DNA depurination) were not found.

---

## 3. Ribose and other sugars

### Takeaway
Ribose is the shortest-lived core building block. Its t½ is 73 min at pH 7 and 100 °C, and 44 yr at pH 7 and 0 °C (extrapolated from 40–120 °C measurements). Other aldopentoses, aldohexoses, 2-deoxyribose and ribose phosphates fall within about 10× of these values. A two-point Arrhenius fit implies Ea ≈ 107 kJ/mol (DERIVED).

### Cited Findings
- Larralde, Robertson & Miller 1995 measured ribose decomposition at pH 4–8 and 40–120 °C. At pH 7.0, t½ = 73 min at 100 °C [MEASURED range] and 44 yr at 0 °C [EXTRAPOLATED-BY-SOURCE]. Other aldopentoses and aldohexoses have half-lives within an order of magnitude of ribose, as do 2-deoxyribose, ribose-5-phosphate and ribose-2,4-bisphosphate. — [Larralde et al. 1995, PNAS 92:8158, DOI 10.1073/pnas.92.18.8158](https://doi.org/10.1073/pnas.92.18.8158)
- Polysaccharide (glycoside) hydrolysis is 190,000-fold faster at 100 °C than at 25 °C. — [Stockbridge et al. 2010, PNAS 107:22102, DOI 10.1073/pnas.1013647107](https://doi.org/10.1073/pnas.1013647107)

### Inferences
- **[DERIVED] Ribose at pH 7**, from a two-point Arrhenius fit through 73 min (100 °C) and 44 yr (0 °C), giving Ea ≈ 107 kJ/mol:

  | 0 °C | 25 °C | 50 °C | 90 °C | 100 °C |
  |---|---|---|---|---|
  | 44 yr (source) | ~310 d | ~11 d | ~3.2 h | 73 min (source) |

- [DERIVED] The polysaccharide factor implies Ea ≈ 150 kJ/mol for glycoside hydrolysis.
- Ribose is about 10²–10³× shorter-lived than A, G or U at every T. In a τ-threshold model it is the bottleneck for any ribose-backbone polymer built from free monomers, unless it is stabilised (e.g. by borate or as a nucleoside or phosphate ester). Those stabilisation data were not retrieved here.

### Gaps
- Not retrieved: the per-pH Arrhenius parameters for pH 4, 5, 6 and 8, and the buffer/phosphate effects. The 1995 PDF was not accessible. Sugar degradation, through enolisation and the Lobry de Bruyn–van Ekenstein / retro-aldol pathways, is known to speed up at high pH. No quantitative pH 9–11 ribose half-lives were found, and these are needed for Enceladus.
- No data on borate- or silicate-stabilised ribose lifetimes were retrieved.

---

## 4. Amino acid decomposition and racemization (incl. hydrothermal and Enceladus)

### Takeaway
Truong et al. (2019) compiled literature high-temperature (374–613 K) decomposition data for 14 amino acids and fitted Arrhenius parameters (Ea 83–196 kJ/mol). At 0 °C most amino acids survive more than 10⁹ yr. Asp, Thr and Arg are the exceptions, with 99.9%-loss times of about 10⁴–10⁷ yr. Above about 170 °C all of them are destroyed in under 1,000 yr. Racemization is much faster than decomposition: sediment-bound Asx, Glx, Ser and Ala reach half-equilibrium in about 10⁴ yr at 0 °C and well under 1 yr at 90 °C (DERIVED). Rates are roughly pH-independent between pH 3 and 8.5 for many amino acids. No alkaline (pH 9–11) data were found.

### Cited Findings
- Truong, Monroe, Glein, Anbar & Lunine 2019 (Icarus 329:140) fitted ln k = ln A − Ea/RT, with k in s⁻¹ (Table 1):

  | AA | Ea (kJ/mol) | ln A (s⁻¹) | T range of data (K) |
  |---|---|---|---|
  | Gly | 196 ± 12 | 36.7 ± 2.7 | 473–603 |
  | Ala | 149.0 ± 8.8 | 26.0 ± 1.9 | 473–603 |
  | Val | 189 ± 16 | 33.9 ± 3.5 | 489–603 |
  | Leu | 146 ± 19 | 25.6 ± 4.3 | 473–603 |
  | Ile | 117.1 ± 12.2 | 19.5 ± 2.6 | 503–603 |
  | Met | 168 ± 24 | 32.1 ± 5.2 | 503–573 |
  | Phe | 169 ± 12 | 28.9 ± 3.0 | 450–603 |
  | Ser | 147.0 ± 8.6 | 28.7 ± 2.0 | 425–573 |
  | Asp | 111.1 ± 15.4 | 22.8 ± 3.7 | 473–573 |
  | Thr | 130 ± 6 | 25.0 ± 1.4 | 386–573 |
  | Pro | 172 ± 31 | 28.5 ± 6.78 | 489–613 |
  | His | 156 ± 14 | 27.9 ± 3.1 | 503–603 |
  | Arg | 83.2 | 11.7 | 374–489 (Vallentyne 1968; no error reported) |
  | Glu | 152.2 ± 6.8 | 21.7 ± 1.6 | 489–553 (Povoledo & Vallentyne 1964) |

  — [Truong et al. 2019, arXiv:1904.04407](https://arxiv.org/abs/1904.04407)
- Truong Table 3 gives nominal times to 99.9% loss (t₀.₉₉₉) at 273 K, with lower–upper bounds:

  | AA | Nominal t₀.₉₉₉ (yr) | Range (yr) |
  |---|---|---|
  | Asp | 4.9×10⁴ | 10¹–10⁸ |
  | Arg | 1.3×10⁴ | no error reported |
  | Thr | 2.7×10⁷ | — |
  | Ile | 1.9×10⁷ | — |
  | Ser | 9.9×10⁸ | — |
  | Leu | 1.2×10¹⁰ | — |
  | Ala | 3.6×10¹⁰ | — |
  | His | 1.1×10¹¹ | — |
  | Met | 3.7×10¹¹ | — |
  | Glu | 1.1×10¹³ | — |
  | Phe | 1.2×10¹³ | — |
  | Pro | 6.7×10¹³ | — |
  | Val | 5.4×10¹⁴ | — |
  | Gly | 7.8×10¹⁴ | 4.2×10¹²–6.4×10¹⁶ |

  All of these are [EXTRAPOLATED-BY-SOURCE] from ≥374 K data. Above 443 K all 14 drop below 1 nM within <1,000 yr. Even 323 K would destroy Ala, Arg, His, Ile, Leu, Met and Ser in a geologically short time. — [Truong et al. 2019](https://arxiv.org/abs/1904.04407)
- Truong et al. note that observed decomposition rate constants are "relatively independent of the solution pH in the range 3–8.5" for Gly, Ala, Val, Leu, Ile, Ser, Thr, Met and Pro (citing Li & Brill 2003). Minerals can matter: norvaline decomposes more than 10× faster with pyrite–pyrrhotite–magnetite, and H₂ slows some pathways. The Enceladus constraint they used is ocean water heated to at least 90 °C by water–rock interaction in the core (citing Hsu et al. 2015). — [Truong et al. 2019](https://arxiv.org/abs/1904.04407)
- Truong Table S1 example raw data for alanine: k = 7.11×10⁻⁶ s⁻¹ at 473 K (Andersson & Holm 2000), 4.70×10⁻⁶ s⁻¹ at 473 K (Snider & Wolfenden 2000), and 3.70×10⁻² s⁻¹ at 603 K (Li et al. 2002). — [Truong et al. 2019, Table S1](https://arxiv.org/abs/1904.04407)
- Aubrey, Cleaves & Bada 2009: amino acids made under submarine-hydrothermal conditions (~125–175 °C) are "significantly decomposed after exposure times of approximately 1 week". At hydrothermal temperatures, equilibrium favours net degradation. — [Aubrey et al. 2009, OLEB 39:91, DOI 10.1007/s11084-008-9153-2](https://doi.org/10.1007/s11084-008-9153-2)
- Racemization, from sediment-bound amino acids (Steen et al. 2013, PLoS ONE). Consensus Ea values: Asx 110, Glx 106, Ser 101, Ala 93 kJ/mol. Consensus ln k (yr⁻¹) equations: Glx 34.4 − 12700/T; Ser 33.3 − 12100/T; Ala 30.0 − 11100/T. The Asx equation is printed as "37.5 − 1300/T", almost certainly a typo for ≈13,300/T given Ea = 110 kJ/mol. The authors find these rates "considerably faster" than Bada's free amino acid rates; protein-bound residues can racemize up to 7× faster than free ones. At <30 °C, racemization half-lives are thousands to hundreds of thousands of years. — [Steen et al. 2013, DOI 10.1371/journal.pone.0071648](https://doi.org/10.1371/journal.pone.0071648)
- Free amino acid racemization vs pH: Bada 1972, JACS. Only the citation was retrieved; no numbers. — [Bada 1972, DOI 10.1021/ja00759a064](https://doi.org/10.1021/ja00759a064)
- Enceladus pH estimates conflict. A Glein-model news summary gives a Na–Cl–carbonate ocean with pH 11–12 — [NASA Astrobiology](https://astrobiology.nasa.gov/news/endly-is-enceladus-ocean-to-life/). A later NASA-supported model gives pH 7.95–9.05 — [NASA Astrobiology](https://astrobiology.nasa.gov/news/details-of-enceladus-subsurface-ocean/).

### Inferences
- **[DERIVED] Decomposition t½ from Truong Table 1.** This is an extrapolation far below the 374–613 K data range; the script reproduces Truong's 273 K t₀.₉₉₉ values (t₀.₉₉₉ ≈ 9.97 × t½).

  | AA | 0 °C | 25 °C | 50 °C | 90 °C |
  |---|---|---|---|---|
  | Gly | 7.7×10¹³ yr | 5.5×10¹⁰ yr | 1.2×10⁸ yr | 3.9×10⁴ yr |
  | Ala | 3.5×10⁹ | 1.4×10⁷ | 1.4×10⁵ | 300 yr |
  | Val | 5.8×10¹³ | 5.4×10¹⁰ | 1.5×10⁸ | 6.4×10⁴ yr |
  | Leu | 1.4×10⁹ | 6.4×10⁶ | 6.7×10⁴ | 170 yr |
  | Ile | 1.8×10⁶ | 2.4×10⁴ | 630 | 5.2 yr |
  | Met | 3.4×10¹⁰ | 6.8×10⁷ | 3.6×10⁵ | 370 yr |
  | Phe | 1.3×10¹² | 2.5×10⁹ | 1.3×10⁷ | 1.3×10⁴ yr |
  | Ser | 9.8×10⁷ | 4.3×10⁵ | 4.4×10³ | 11 yr |
  | Asp | 4.9×10³ | 80 | 2.5 | 9.6 d |
  | Thr | 2.2×10⁶ | 1.8×10⁴ | 320 | 1.5 yr |
  | Pro | 7.2×10¹² | 1.3×10¹⁰ | 5.9×10⁷ | 5.1×10⁴ yr |
  | His | 1.1×10¹⁰ | 3.6×10⁷ | 2.8×10⁵ | 460 yr |
  | Arg | 1.5×10³ | 69 | 5.1 | 62 d |
  | Glu | 1.1×10¹² | 3.8×10⁹ | 3.3×10⁷ | 6.5×10⁴ yr |

  Values are in years unless marked. The uncertainty is huge at 0–25 °C: the Gly 95% CI spans more than 4 orders of magnitude. Note also that Gly at 0 °C (≈10¹⁴ yr) is far longer than its known ~10⁹ yr decarboxylation half-life at 25 °C (Snider & Wolfenden 2000, not retrieved). Low-T channels with lower Ea may dominate, so high-T extrapolations likely overestimate low-T lifetimes.
- **[DERIVED] Racemization half-time to equilibrium** (t = ln2/2k) from Steen's consensus equations. These are sediment-bound rates, faster than free amino acids; the Asx row uses the corrected constant 13,300.

  | AA | 0 °C | 25 °C | 50 °C | 90 °C |
  |---|---|---|---|---|
  | Asx | ~2.5×10⁴ yr | ~420 yr | ~13 yr | ~0.14 yr |
  | Glx | ~6×10⁴ yr | ~1.3×10³ yr | ~47 yr | ~0.6 yr |
  | Ser | ~2×10⁴ yr | ~500 yr | ~22 yr | ~0.35 yr |
  | Ala | ~1.4×10⁴ yr | ~480 yr | ~27 yr | ~0.6 yr |

  Chirality, as a "q" (fidelity) parameter, is lost 10³–10⁶× faster than the molecules themselves at 0–25 °C.
- For a FORMULA-OF-LIFE Enceladus scenario, the cold ocean (~0 °C) is benign for most amino acids. Hydrothermal transit at ≥90 °C dominates the integrated loss: τ_eff ≈ [f_cold/τ(0 °C) + f_hot/τ(T_hot)]⁻¹, where f is the time fraction spent at each temperature.

### Gaps
- No experimental amino acid decomposition or racemization rates at pH 9–12 were found. Truong explicitly lists pH as an open parameter. Racemization is base-catalysed, so it should accelerate at high pH, but Bada 1972 numbers were not retrieved.
- Free amino acid racemization Arrhenius parameters (Bada & Schroeder 1975; Bada 1972) were not retrieved.
- Glycine decarboxylation at 25 °C (Snider & Wolfenden 2000, ~10⁹ yr scale) was not verified in this session.
- I found no experimental work (2015–2026) measuring amino acid survival under combined Enceladus conditions: cold, pH 9–11, saline and pressurised. Truong 2019 is a literature-kinetics model. An EPSC2026 abstract appeared in search results but was not read — [EPSC2026-116](https://meetingorganizer.copernicus.org/EPSC2026/EPSC2026-116.html).

---

## 5. Peptide bond hydrolysis (neutral, hot water, pH effects)

### Takeaway
The uncatalysed peptide bond has t½ ≈ 350–600 yr at 25 °C and neutral pH. This is an Arrhenius extrapolation by Radzicka & Wolfenden (1996) from high-temperature data. In hydrothermal settings (≥150–250 °C), short peptides hardly accumulate: glycine oligomers form and are destroyed within minutes to hours. Glycine dimerization rates rise from pH 7 to 9.8 and then fall. I did not obtain an activation energy.

### Cited Findings
- Radzicka & Wolfenden 1996 (JACS 118:6105) give half-times at 25 °C of about 500 yr (C-terminal bond of acetylglycylglycine), 600 yr (internal bond of acetylglycylglycine N-methylamide) and 350 yr (glycylglycine). These are [EXTRAPOLATED-BY-SOURCE] from linear Arrhenius plots, with a typical value of about 400 yr. Wolfenden's later review gives about 500 yr. — [BioNumbers 105352](https://bionumbers.hms.harvard.edu/bionumber.aspx?id=105352) and search summary of the abstract.
- My conversion: t½ ≈ 400 yr corresponds to k ≈ 5.5×10⁻¹¹ s⁻¹ at 25 °C. — derived from [BioNumbers 105352](https://bionumbers.hms.harvard.edu/bionumber.aspx?id=105352)
- 0.1 M glycine heated to 250 °C for <20 min gave oligomers up to tetramers plus diketopiperazine (DKP). Below 150 °C nothing beyond Gly₂ and DKP formed. At ≤10⁻² M only Gly₂, DKP and Gly₃ appeared, and only above 200 °C at <20 min; Gly₃ disappeared at longer times. — [Cleaves, Aubrey & Bada 2009, OLEB 39:109, DOI 10.1007/s11084-008-9154-1](https://doi.org/10.1007/s11084-008-9154-1)
- Sakata, Kitadai & Yokoyama 2010 (GCA 74:6841) ran experiments at 140 °C (later work also at 120–180 °C at pH 9.8). The glycine dimerization rate was nearly constant at pH 3–7, rose from pH 7 to 9.8, then fell. The Gly± + Gly⁻ reaction is 10× faster than Gly⁻ + Gly⁻ and 98× faster than Gly± + Gly±. — [record/abstract](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_miscellaneous_831206940); [Sakata dissertation](https://ir.library.osaka-u.ac.jp/repo/ouka/all/34031/26676_Dissertation.pdf)

### Inferences
- With Ea unknown, an illustrative bracket can be built from the Ea of comparable slow hydrolyses (≈100–150 kJ/mol), assuming t½(25 °C) = 400 yr. This gives t½ at 0 °C of about 10⁴–10⁵ yr and t½ at 90 °C of about 1–30 days. **This is an assumption, not a sourced value.**
- At pH 9–11 the dimerization (synthesis) rate peaks near pH ~9.8 (Sakata). Hydroxide-catalysed peptide hydrolysis should also increase with pH, so the alkaline-vent "window" is a balance of the two. The quantitative hydrolysis term was not retrieved.

### Gaps
- Not obtained: the Radzicka & Wolfenden 1996 activation enthalpy, and pH–rate profiles for non-enzymatic peptide cleavage. A 2020 PCCP paper on "pH dependent mechanisms of non-enzymatic peptide bond cleavage" returned 403 — [RSC](https://pubs.rsc.org/en/content/articlehtml/2020/cp/c9cp05240b).
- Not obtained: Qian et al. 1993 GCA (peptide hydrolysis at high T) and the Yokoyama-group diglycine hydrolysis rate equations at 170–230 °C.

---

## 6. HCN hydrolysis, HCN steady state, formamide, HCN polymers

### Takeaway
Miyakawa, Cleaves & Miller (2002) measured HCN and formamide hydrolysis at 30–150 °C and pH 0–14. At 100 °C and pH 8, the steady-state concentrations are only 7×10⁻¹³ M HCN and 1×10⁻¹⁵ M formamide, which argues for cold or eutectic concentration. A 2026 remeasurement (Murali, White & Rimmer; preprint) fits base-catalysed hydrolysis with Ea ≈ 89.5 kJ/mol. In that fit, HCN lasts longest (more than 10³ yr) at 0 °C and pH 6–7, but only about 1–50 yr at pH ≳ 9. That matters for alkaline Enceladus. Formamide hydrolyses about 100× faster than HCN.

### Cited Findings
- Miyakawa et al. 2002 measured hydrolysis at 30–150 °C and pH 0–14. At 100 °C and pH 8, the steady-state concentrations are 7×10⁻¹³ M HCN and 1×10⁻¹⁵ M formamide. HCN polymerisation in a warm ocean is therefore unlikely, and eutectic freezing may have been needed. — [Miyakawa et al. 2002, OLEB 32:195, DOI 10.1023/a:1016514305984](https://doi.org/10.1023/a:1016514305984)
- Murali, White & Rimmer 2026 (arXiv:2608.00025, preprint):
  - Rate law: k_obs = k⁺[H⁺] + k⁻[OH⁻]/(1 + 10^{pH−pKa}), with pKa = 9.2 and no neutral term.
  - Rate constants at 273.15 K: ln k⁺ = −12.7 ± 1.12 (k⁺ ≈ 3.1×10⁻⁶ M⁻¹ s⁻¹) and ln k⁻ = −9.0 ± 1.27 (k⁻ ≈ 1.2×10⁻⁴ M⁻¹ s⁻¹).
  - Ea⁻ = 89.5 kJ/mol. Ea⁺ is given as 67.1 kJ/mol in the abstract but 60.0 kJ/mol in Table 1, an internal inconsistency.
  - With salt, Ea⁺ = 65 (sulfite), 60.5 (sulfide) and 58.0 (phosphate) kJ/mol, and Ea⁻ = 89.3, 93.0 and 90.0 kJ/mol.
  - Salts speed up acid hydrolysis 6–14× and slow base hydrolysis about 2.5× (sulfite, sulfide) at pH ≳ 8.
  - Stated lifetimes: more than 1,000 yr at 0 °C and pH 6–7; 1–50 yr at 0 °C and pH ≳ 9; under 1 yr at pH ≲ 4.
  - The maximum stability sits at pH 6–7 at 0 °C. Miyakawa's maximum is near pH 4 at 100 °C, and the two agree down to about pH 5 at 100 °C. Base-catalysed values agree with the literature within uncertainty at pH > 8.
  - Formamide hydrolysis is about 100× faster than HCN hydrolysis (citing Miyakawa).
  
  — [Murali et al. 2026, arXiv:2608.00025](https://arxiv.org/abs/2608.00025)
- A conference abstract of the same work reports different activation energies: about 75.7 ± 6.7 kJ/mol (acid) and 49.7 ± 4.0 kJ/mol (base). This **conflicts** with the arXiv values. — [EPSC2026-1168](https://meetingorganizer.copernicus.org/EPSC2026/EPSC2026-1168.html), via search summary.
- A temperature-dependent HCN hydrolysis rate equation at pH 7 was derived by Kua & Thrush from the Miyakawa data. It was cited in [Michaelian, arXiv:2007.00618](https://arxiv.org/pdf/2007.00618); the equation itself was not retrieved.

### Inferences
- **[DERIVED] HCN t½** from the Murali Table 1 parameters (Ea⁺ = 60 kJ/mol), using [OH⁻] = 10^{pH−14}. This convention reproduces the paper's qualitative statements; using the true pKw at 0 °C (14.94) would make the base-dominated lifetimes about 9× longer.

  | T | pH 4 | pH 6 | pH 7 | pH 8 | pH 9 | pH 10 | pH 11 |
  |---|---|---|---|---|---|---|---|
  | 0 °C | ~70 yr\* | ~5,100 yr | ~1,700 yr | ~190 yr | ~29 yr | ~13 yr | ~11 yr |
  | 25 °C | ~8 yr | ~360 yr | ~65 yr | ~7 yr | ~1.1 yr | ~170 d | ~150 d |

  \* The pH 4 entry conflicts with the paper's "<1 yr at pH ≲ 4", so the paper or the parameters need checking.

  Above pH ≈ 9.2 the model plateaus, because CN⁻ is assumed unreactive. At 90 °C (extrapolated, Ea⁻ = 89.5) the base-branch rate is about 10³× faster than at 25 °C, giving t½ of a few hours at pH 9–11.
- [DERIVED] Formamide t½ ≈ HCN t½ / 100 (ratio cited by Murali from Miyakawa).
- For an Enceladus ocean at pH 9–11 and ~0 °C, τ_HCN ≈ 10–30 yr. That is short compared with geological time, so any HCN must be produced continuously, as for amino acids at hydrothermal temperatures.

### Gaps
- Not retrieved: Miyakawa et al.'s own k(T, pH) expressions and the Kua & Thrush fit.
- No quantitative stability data for HCN polymers (azulmic acid / "HCN tholins") were found.
- The Murali et al. results are a 2026 preprint with internal Ea inconsistencies (60.0 vs 67.1 kJ/mol; EPSC abstract 75.7/49.7 kJ/mol), so use them with caution.

---

## 7. Fatty acids and vesicle stability vs pH, divalent cations and salt; phosphate esters

### Takeaway
Single-chain fatty acid vesicles are fragile in seawater-like brines. Low millimolar Mg²⁺/Ca²⁺ and high NaCl disrupt pure decanoic or oleic vesicles. Mixtures of C10–C15 fatty acids with 1-alkanols (and isoprenoids) do form vesicles from pH ~6.5 to more than 12 at modern seawater NaCl, Mg²⁺ and Ca²⁺. They form best near 70 °C, and they need salinity and alkalinity, which is favourable for alkaline vents and plausibly Enceladus. Vesicle stability is a phase window (CVC, pH, salt), not a first-order lifetime. Phosphate ester bonds are extremely stable chemically: monoester dianion t½ ≈ 1.1×10¹² yr at 25 °C, but about 10⁷-fold faster at 100 °C.

### Cited Findings
- Monocarboxylic acid vesicles "are completely disrupted by low concentrations of divalent cations, such as magnesium and calcium, and by high sodium chloride concentrations". — [Monnard, Apel, Kanavarioti & Deamer 2002, Astrobiology 2:139, DOI 10.1089/15311070260192237](https://doi.org/10.1089/15311070260192237)
- The critical vesicle concentration (CVC) falls as NaCl rises for decanoic acid, oleic acid and monoacylglycerol, with the fatty acids most affected because salt screens their head groups. 100 mM NaBr, NaCl and KCl had the same effect. — [Maurer & Nguyen 2016, OLEB 46:215, DOI 10.1007/s11084-015-9476-8](https://doi.org/10.1007/s11084-015-9476-8)
- Amphiphile mixtures resist low millimolar divalent cations at room temperature. Decylamine plus polar cosurfactants, and decanoic acid/decylamine mixtures, form stable vesicles under extreme pH (including pH 2 with salt and high T), high ionic strength and high temperature. — [Maurer et al. 2018, Langmuir 34:15560, DOI 10.1021/acs.langmuir.8b02830](https://doi.org/10.1021/acs.langmuir.8b02830)
- Mixtures of C10–C15 single-chain amphiphiles (fatty acids plus 1-alkanols) form vesicles between pH ~6.5 and >12 at modern seawater concentrations of NaCl, Mg²⁺ and Ca²⁺. C10 isoprenoids improve stability further. Vesicles form most readily at ~70 °C and "require salinity and strongly alkaline conditions to self-assemble". — [Jordan et al. 2019, Nat Ecol Evol 3:1705, DOI 10.1038/s41559-019-1015-y](https://doi.org/10.1038/s41559-019-1015-y)
- Decylamine/decanoic acid vesicles are stable even at pH 11 in the presence of some salts, and 1-alkanols stabilise fatty acid vesicles at alkaline-vent pH. — search summary of [Jordan et al. accepted MS](https://discovery.ucl.ac.uk/10085211/1/Jordan%20Lane%20Nat%20Ecol%20Evol%20accepted%20MS%202019.pdf)
- None of the tested amphiphiles formed stable vesicles in seawater, whereas they did in hydrothermal hot-spring water (Milshteyn et al. 2018, Life). — [UMN record](https://experts.umn.edu/en/publications/amphiphilic-compounds-assemble-into-membranous-vesicles-in-hydrot/)
- Across temperatures and NaCl levels, C16 fatty acid membranes need less salt to be stable than C12 membranes. — [Int. J. Astrobiology 2024, "Environmental constraints on the origin of life based on membrane formation: the role of salinity"](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/405FE598146DD5691D46FF3AEAF3E02C/S147355042400020Xa.pdf/environmental-constraints-on-the-origin-of-life-based-on-membrane-formation-the-role-of-salinity.pdf)
- Phosphate monoester dianions (methyl phosphate and others) are attacked by water with t½ = 1.1×10¹² yr (k = 2×10⁻²⁰ s⁻¹) at 25 °C [EXTRAPOLATED-BY-SOURCE]. Even in 1 M KOH the reaction is specific-acid catalysed, and earlier estimates were inflated by silicate leaching from quartz vessels. — [Lad, Williams & Wolfenden 2003, PNAS 100:5607, DOI 10.1073/pnas.0631607100](https://doi.org/10.1073/pnas.0631607100)
- Phosphate monoester dianion hydrolysis is 10,300,000-fold faster at 100 °C than at 25 °C, and the slowest reactions are the most heat-sensitive. — [Stockbridge et al. 2010, DOI 10.1073/pnas.1013647107](https://doi.org/10.1073/pnas.1013647107)
- Phosphodiester P–O t½ ≈ 3×10⁷ yr at 25 °C (dineopentyl phosphate). — [Schroeder et al. 2006](https://doi.org/10.1073/pnas.0510879103)

### Inferences
- **[DERIVED] Phosphate monoester dianion.** The 10⁷·⁰¹ fold-change implies Ea ≈ 199 kJ/mol. That gives t½ ≈ 1.7×10¹⁵ yr at 0 °C, 2.2×10⁹ yr at 50 °C, 6×10⁵ yr at 90 °C and 1.1×10⁵ yr at 100 °C. Phosphate esters are never the τ bottleneck in any of the three environments.
- For FORMULA-OF-LIFE, a vesicle can be modelled as a compartment that exists only inside a (pH, [Na⁺], [Mg²⁺+Ca²⁺], T, chain-length mix) window. Inside the window its τ is set by the amphiphile's chemical lifetime (very long; not quantified here) and by exchange/fusion dynamics. Outside it, τ ≈ 0, or the vesicle precipitates.
  - Pure C10 fatty acid vesicles fail in seawater-like or Enceladus-like Na–Cl brines with any appreciable divalent cations.
  - Mixed C10–C15 acid + alkanol systems are the relevant case for pH 9–12 brines.
- Cold (0 °C) Enceladus water may hinder vesicle formation for short chains. Jordan et al. found optimal formation near 70 °C, and short-chain fatty acids have Krafft-point limits (general knowledge, not sourced here).

### Gaps
- No quantitative chemical degradation rates (decarboxylation, oxidation) for fatty acids or alkanols in water vs T and pH were found.
- No numeric divalent-cation thresholds (mM Mg²⁺/Ca²⁺ at which decanoate or oleate vesicles fail) were retrieved from Monnard 2002 or related work.
- No experiment testing vesicles in Enceladus-specific chemistry (Na–Cl–HCO₃⁻/CO₃²⁻ at pH 9–11, near 0 °C, elevated pressure) was found.
- Pyrophosphate, ATP and polyphosphate hydrolysis lifetimes were not retrieved.

---

## 8. Existing compilations, recent (2015–2026) Enceladus-relevant work, and a consolidated τ(T, pH) parameter table

### Takeaway
I found no single "Cleaves-style" compilation of prebiotic compound stability. The nearest compilations are:
- Truong et al. 2019, for amino acids, with Enceladus framing;
- Wolfenden's benchmark-rate work (Stockbridge et al. 2010; Lad 2003; Schroeder 2006; Radzicka 1996), for uncatalysed hydrolyses at 25 °C and their temperature sensitivity;
- Pearce et al. 2017, which re-expresses the Levy & Miller nucleobase data as Arrhenius equations.

Direct experimental stability measurements under combined Enceladus conditions (cold, pH 9–11, saline, high pressure) appear essentially absent. The closest are Lepper 2018 (pressure, cytosine) and Murali 2026 (HCN vs pH and salts).

### Cited Findings
- Stockbridge et al. 2010: the slowest uncatalysed biological reactions are the most temperature-sensitive. Going from 25 to 100 °C accelerates polysaccharide hydrolysis 1.9×10⁵-fold and phosphate monoester dianion hydrolysis 1.03×10⁷-fold, "collapsing" by up to five orders of magnitude the time needed for chemical evolution in a warm environment. — [Stockbridge, Lewis, Yuan & Wolfenden 2010, PNAS 107:22102, DOI 10.1073/pnas.1013647107](https://doi.org/10.1073/pnas.1013647107)
- Truong et al. 2019 is the main Enceladus-specific kinetic synthesis for amino acids (Section 4). — [arXiv:1904.04407](https://arxiv.org/abs/1904.04407)
- Pearce et al. 2017 provide Arrhenius forms for A, G, U and C hydrolysis at pH 7 (Section 2). — [arXiv:1710.00434](https://arxiv.org/abs/1710.00434)
- Lepper et al. 2018 is the pressure study for cytosine (Section 2). — [DOI 10.1002/cbic.201700555](https://doi.org/10.1002/cbic.201700555)
- Murali et al. 2026 covers HCN vs T, pH and salts (Section 6). — [arXiv:2608.00025](https://arxiv.org/abs/2608.00025)
- Enceladus pH: 11–12 in one model and 7.95–9.05 in a later one. — [NASA Astrobiology (2016)](https://astrobiology.nasa.gov/news/endly-is-enceladus-ocean-to-life/); [NASA Astrobiology (later)](https://astrobiology.nasa.gov/news/details-of-enceladus-subsurface-ocean/)
- Enceladus hydrothermal temperature is at least 90 °C. — [Truong et al. 2019 citing Hsu et al. 2015](https://arxiv.org/abs/1904.04407)

### Inferences
**Consolidated parameter table for τ(T, pH).** Functional forms:
- Arrhenius: k = A·exp(−Ea/RT), or log₁₀ k = −a/T + b.
- Reference-point form: k = k_ref·exp[−(Ea/R)(1/T − 1/T_ref)].
- τ = t½ = ln2/k; use τ_e = 1/k if the model wants e-folding.

Values are rounded. "Status" says whether Ea and k come from the source (S), were derived by me (D), or are assumptions (A).

| Class / unit | k_ref (T_ref, pH) | Ea (kJ/mol) | pH dependence | t½ 0 °C | t½ 25 °C | t½ 50 °C | t½ 90 °C | Status | Source |
|---|---|---|---|---|---|---|---|---|---|
| RNA linkage, unpaired (0.14 M K⁺, 0 Mg) | 1.30×10⁻⁹ min⁻¹ (23 °C, pH 6, 3.17 M K⁺) | ~117 (local equiv.; formula uses 10^{0.07ΔT}) | ×10^{0.983 ΔpH} | 2.3×10⁴ yr (pH 7); 250 yr (pH 9); 2.7 yr (pH 11) | 410 yr (pH 7); 4.4 yr (pH 9); 17 d (pH 11) | 7 yr (pH 7) | 4 d (pH 7); 1 h (pH 9) | S (formula) / D (values) | [Li & Breaker 1999](https://doi.org/10.1021/ja990592p) via [Wayment-Steele](https://pmc.ncbi.nlm.nih.gov/articles/PMC7457604/) |
| RNA, Mg²⁺ effect | ×69.3[Mg]^0.8·3.57[K]^−0.419 | — | — | — | 29 yr at 10 mM Mg, pH 7 | — | — | S/D | same |
| DNA P–O (dineopentyl phosphate proxy) | t½ 3×10⁷ yr (25 °C) | not retrieved | — | — | 3×10⁷ yr | — | — | S (extrap.) | [Schroeder 2006](https://doi.org/10.1073/pnas.0510879103) |
| DNA depurination (per purine, ds) | 4×10⁻⁹ s⁻¹ (70 °C, pH 7.4) | 130 (31 kcal) | not retrieved | 6×10⁵ yr | 5×10³ yr | 92 yr | 160 d | S/D | [Lindahl & Nyberg 1972](https://doi.org/10.1021/bi00769a018) |
| Cytosine deamination, ssDNA | 1×10⁻¹⁰ s⁻¹ (37 °C, pH 7.4) | 117 (28 kcal) | faster at lower pH | 1×10⁵ yr | 1.4×10³ yr | 35 yr | 110 d | S/D | [Frederico 1990](https://doi.org/10.1021/bi00462a015) |
| Cytosine deamination, dsDNA | 7×10⁻¹³ s⁻¹ (37 °C) | 117 assumed | — | 1.5×10⁷ yr | 2×10⁵ yr | 5×10³ yr | 41 yr | S/A/D | same |
| Adenine (free, pH 7) | log k = −5902/T + 8.15 | 113 | ~flat pH 4.5–9 | 6×10⁵ yr | 1×10⁴ yr | 290 yr | 2.8 yr | S/D | [Levy & Miller 1998](https://doi.org/10.1073/pnas.95.14.7933) via [Pearce 2017](https://arxiv.org/abs/1710.00434) |
| Guanine | log k = −6330/T + 9.40 | 121 | ~flat pH 4.5–9 | 1.3×10⁶ yr | 1.5×10⁴ yr | 340 yr | 2.4 yr | S/D | same |
| Uracil | log k = −7649/T + 11.76 | 146 | — | 4×10⁸ yr | 1.7×10⁶ yr | 1.8×10⁴ yr | 44 yr | S/D | same |
| Cytosine (free) | log k = −5620/T + 8.69 | 108 | ~flat pH 4.5–9; faster at pH 6 than 7; faster at high P (ΔV‡ −11.8 cm³/mol) | 1.7×10⁴ yr | 320 yr | 11 yr | 49 d | S/D | same; [Lepper 2018](https://doi.org/10.1002/cbic.201700555) |
| Ribose (pH 7) | 73 min (100 °C); 44 yr (0 °C) | ~107 (two-point) | measured pH 4–8, values not retrieved | 44 yr | ~310 d | ~11 d | ~3 h | S/D | [Larralde 1995](https://doi.org/10.1073/pnas.92.18.8158) |
| Glycine (decomp.) | ln A = 36.7 s⁻¹ | 196 ± 12 | ~flat pH 3–8.5 | 8×10¹³ yr | 5×10¹⁰ yr | 1×10⁸ yr | 4×10⁴ yr | S/D (huge extrap.) | [Truong 2019](https://arxiv.org/abs/1904.04407) |
| Alanine | ln A = 26.0 | 149 | ~flat pH 3–8.5 | 3.5×10⁹ yr | 1.4×10⁷ yr | 1.4×10⁵ yr | 300 yr | S/D | same |
| Aspartic acid | ln A = 22.8 | 111 | n/a | 4.9×10³ yr | 80 yr | 2.5 yr | 10 d | S/D | same |
| Serine | ln A = 28.7 | 147 | ~flat pH 3–8.5 | 1×10⁸ yr | 4×10⁵ yr | 4×10³ yr | 11 yr | S/D | same |
| (other AAs) | see Section 4 table | 83–189 | — | — | — | — | — | S/D | same |
| AA racemization (sediment-bound, Ala) | ln k(yr⁻¹) = 30.0 − 11100/T | 93 | base-catalysed (not quantified) | ~1.4×10⁴ yr | ~480 yr | ~27 yr | ~0.6 yr | S/D | [Steen 2013](https://doi.org/10.1371/journal.pone.0071648) |
| Peptide bond (Gly-Gly, neutral) | t½ 350–600 yr (25 °C) | not retrieved | not retrieved | (10⁴–10⁵ yr, A) | ~400 yr | — | (days–weeks, A) | S (extrap.) / A | [Radzicka & Wolfenden 1996 via BioNumbers](https://bionumbers.hms.harvard.edu/bionumber.aspx?id=105352) |
| HCN | k⁺ 3.1×10⁻⁶, k⁻ 1.2×10⁻⁴ M⁻¹s⁻¹ (0 °C) | 60–67 (acid), 89.5 (base) | k⁺[H⁺] + k⁻[OH⁻]/(1+10^{pH−9.2}) | ~1.7×10³ yr (pH 7); ~29 yr (pH 9); ~11 yr (pH 11) | ~65 yr (pH 7); ~1 yr (pH 9) | — | hours (pH 9–11, D) | S (preprint) / D | [Murali 2026](https://arxiv.org/abs/2608.00025); [Miyakawa 2002](https://doi.org/10.1023/a:1016514305984) |
| Formamide | ~100× faster than HCN | — | — | ~HCN/100 | — | — | — | S (ratio) / D | [Murali 2026 citing Miyakawa](https://arxiv.org/abs/2608.00025) |
| Phosphate monoester dianion | 2×10⁻²⁰ s⁻¹ (25 °C) | ~199 (from 10⁷-fold 25→100 °C) | specific-acid catalysed even in 1 M KOH | 2×10¹⁵ yr | 1.1×10¹² yr | 2×10⁹ yr | 6×10⁵ yr | S/D | [Lad 2003](https://doi.org/10.1073/pnas.0631607100); [Stockbridge 2010](https://doi.org/10.1073/pnas.1013647107) |
| Fatty acid vesicles | phase window, not a rate | — | mixtures: pH ~6.5 to >12 in seawater salts; pure C10: disrupted by mM Mg/Ca and high NaCl | — | — | — | — | S (qualitative) | [Jordan 2019](https://doi.org/10.1038/s41559-019-1015-y); [Monnard 2002](https://doi.org/10.1089/15311070260192237) |

Environment-level implications for R = r·q·τ, based on the derived values above:
- **Early-Earth warm pool (25–50 °C, pH ~6–8).** τ is limited by ribose (days to a year), then cytosine and Asp (decades to centuries), then RNA linkages (years to centuries per linkage; divide by strand length).
- **Alkaline hydrothermal vent (~70–90 °C, pH 9–11).** RNA unpaired linkages last only minutes to hours, which makes this the most hostile environment for RNA. Nucleobases last years (C: weeks), ribose hours, HCN hours, and Asp/Arg/Thr days to years. Vesicle formation from mixed amphiphiles is favoured.
- **Enceladus cold ocean (~0 °C, pH 9–11, saline).** Most amino acids and A/G/U are effectively permanent (≥10⁵–10⁸ yr). Cytosine lasts about 10⁴ yr, ribose about 44 yr (pH 7 value; probably much shorter at pH 9–11), HCN about 10–30 yr, and unpaired RNA linkages about 3–250 yr (pH 11–9). The integrated τ is controlled by the fraction of time each molecule spends cycling through ≥90 °C hydrothermal zones.

### Gaps
- No single published compilation of prebiotic-compound τ(T, pH) was found, including a "Cleaves review" of stabilities. Cleaves co-authored primary studies here (Miyakawa 2002; Aubrey 2009; Cleaves 2009), but I did not locate a compilation table.
- No quantitative stability data at pH 9–12 were found for ribose, nucleobases, peptides, amino acid racemization or fatty acids. This is the largest gap for Enceladus simulations.
- High-pressure (tens of MPa) effects are quantified only for cytosine (and cytidine qualitatively).
- Wolfenden-group ΔH‡ tables, which would give Ea for peptide and DNA phosphodiester hydrolysis, were not accessible (PNAS and review PDFs returned 403).
