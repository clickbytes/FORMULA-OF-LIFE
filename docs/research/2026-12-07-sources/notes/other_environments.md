# Prebiotic inventories and conditions for environments other than Enceladus (scenario presets for FORMULA-OF-LIFE)

Conventions in this file:
- **M** = measured (lab analysis of samples, in-situ instrument, or remote spectroscopy). **D** = derived by me (unit conversion or ratio of measured values; the arithmetic is shown). **Mod** = model output from the cited paper.
- Unit conversions (ppb = ng/g; nmol/g → ppm uses the molar mass) are mine and are labelled D.
- Model symbols: J = supply of building blocks, τ = lifetime, C = concentration, cycles = wet–dry or freeze–thaw period, I = influx of already-organised or pre-made material, r, q = production rate and fidelity, R = r·q·τ, σ = F·π.

---

## Q1. Asteroid return samples: Bennu (OSIRIS-REx) and Ryugu (Hayabusa2). Abundances, chirality, and what they imply for influx to early Earth

### Takeaway
Bennu is the richest pristine sample so far in N-bearing organics and ammonia. It has ~70 nmol/g amino acids, of which glycine is 44 nmol/g, plus 13.6 µmol/g NH3, ~5 nmol/g N-heterocycles including all five nucleobases, sugars at ≤0.35 nmol/g, and evaporite salts including Na carbonates and phosphates. Every resolvable chiral amino acid is racemic. Ryugu has about 4.7× fewer amino acids and 75× less ammonia, and its uracil is at 11–32 ppb. As influx terms, both bodies deliver building blocks (ppm-level amino acids, sub-ppm nucleobases) with no handedness bias. They do not deliver organised units.

### Cited Findings

**Table Q1a. Bennu (sample return 121.6 g; regolith collected in Hokioi crater down to ~0.5 m)**

| Quantity | Value (± unc.) | M/D | Method | Source |
|---|---|---|---|---|
| Total returned mass | 121.6 g | M | curation | [Glavin et al. 2025, Nat. Astron. 9:199–210, doi:10.1038/s41550-024-02472-9](https://doi.org/10.1038/s41550-024-02472-9) |
| Bulk C; bulk N | 4.5–4.7 wt% C; 0.23–0.25 wt% N | M | EA-IRMS on aggregates | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| δ15N of hot-water extract | +180 ± 47 ‰ | M | EA-IRMS | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| Free ammonia (hot-water extract) | ~13.6 µmol/g (≈ 0.23 mg/g ≈ 0.023 wt%, D) | M | hot-water extraction, LC | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| NH3 relative to others | 12× Murchison; 75× Ryugu (A0106). Exceeded only by CR2 GRA 95229 and some Orgueil extracts | M | same lab for Bennu/Murchison | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| NH3 share of extract N | ~40 % of estimated total N in the hot-water extract. A lower limit, because 300 °C/100 MPa treatment releases more bound NH3 in chondrites | M | mass balance | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| Amino acids identified | 33 named, plus unnamed C6–C7 aliphatics. 14 of the 20 protein amino acids; 19 non-protein. Met, Tyr, Asn only tentative, near the 0.1 nmol/g detection limit | M | LC-FD/MS; pyGC-QqQ-MS | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| Glycine | 44 nmol/g (≈ 3.3 ppm, D: 44 nmol/g × 75.07 g/mol), mostly free | M | LC-FD/MS, hot-water extract | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| Total C2–C6 amino acids | ~70 nmol/g. That is 3.6× lower than Murchison and 4.7× higher than Ryugu. By ratio (D): Murchison ≈ 250 nmol/g, Ryugu ≈ 15 nmol/g | M (ratios), D (absolutes) | LC-FD/MS | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| β-alanine/glycine | ~0.08 (Ryugu and CI1 chondrites: >2.7) | M | LC-FD/MS | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| Chirality | All resolvable chiral non-protein amino acids are racemic or near-racemic within error (isovaline, norvaline, β-ABA, β-AIBA, 3-aminopentanoic acid). Ala and Asp are racemic too, which points to negligible contamination. A ~34 % L-valine excess also appears in the blank, so it is probably lab contamination | M | enantioselective LC | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| Amines | methylamine 914 nmol/g; ethylamine 121 nmol/g (16 aliphatic amines in total) | M | hot-water extract | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| Carboxylic acids | formic 4,106 nmol/g; acetic 1,436 nmol/g (9 C1–C7 monocarboxylic + 2 dicarboxylic acids) | M | GC-QqQ-MS | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| N-heterocycles (incl. A, G, C, T, U) | ≥23 species; total ~5 nmol/g, which is 5–10× Ryugu and Orgueil. Purine/pyrimidine ratio 0.55 (Murchison ~2.8; Orgueil ~1.1) | M | HPLC/ESI-HRMS on acid extract | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| Molecular diversity | ~16,000 molecular formulae (CHNOS-Mg) at m/z 100–700; ~10,000 N-bearing species; up to 7 N atoms per molecule | M | FTICR-MS | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| Formaldehyde, NH3 in grains | detected; NH3 heterogeneous at the ~5 µm scale | M | µ-L2MS | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| Sugars | ribose plus all 4 aldopentoses (ribose, lyxose, xylose, arabinose) and glucose. Glucose is the most abundant at 0.35 ± 0.05 nmol/g. No deoxyribose. ~600 mg of powder analysed | M | derivatization GC-MS (per press) | [Furukawa et al. 2025, Nat. Geosci. (pub. 2 Dec 2025)](https://experts.arizona.edu/en/publications/bio-essential-sugars-in-samples-from-asteroid-bennu/); [NASA release](https://www.nasa.gov/missions/osiris-rex/sugars-gum-stardust-found-in-nasas-asteroid-bennu-samples/) |
| Evaporite sequence | Ca/Mg carbonates (calcite, dolomite, Fe,Mn-magnesite) → Na-bearing phosphates → Na carbonates → halides (chlorides, fluorides) and sulfates, precipitated in order from an evaporating brine | M | SEM/EDS, XRD, TEM on curated grains (salts decompose in air) | [McCoy et al. 2025, Nature 637:1072–1077, doi:10.1038/s41586-024-08495-6](https://doi.org/10.1038/s41586-024-08495-6); [LBNL ALS summary](https://als.lbl.gov/bennus-ancient-brine-sheds-light-on-recipe-for-life/) |
| Brine conditions | alkaline pH, high dissolved inorganic C, fluid T below ~55 °C | M (inferred from mineral assemblage) | thermodynamic interpretation | [Glavin 2025 citing McCoy 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| NH3–H2O eutectic | 176 K, so liquid brines can survive to very low T | literature constant | — | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| Parent body history | aqueous alteration <100 °C (remote sensing). Bennu derives from an inner-belt (2.1–2.5 au) parent body disrupted 730–1,550 Myr ago | Mod/M | spectroscopy, dynamics | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |

**Table Q1b. Ryugu (Hayabusa2)**

| Quantity | Value (± unc.) | M/D | Method | Source |
|---|---|---|---|---|
| Uracil | 11 ± 6 ppb (A0106) and 32 ± 9 ppb (C0107). D: ≈ 0.10 and 0.29 nmol/g at 112.09 g/mol | M | hot-water extract, HPLC/ESI-HRMS, ~10 mg sample | [Oba et al. 2023, Nat. Commun. 14:1292, doi:10.1038/s41467-023-36904-3](https://doi.org/10.1038/s41467-023-36904-3) |
| Nicotinic acid (vitamin B3) | 49–99 ppb | M | same | [Hokkaido Univ. release](https://www.global.hokudai.ac.jp/?p=68201) |
| Orgueil (CI) comparison | all 5 nucleobases at 4–72 ppb | M | literature | quoted via [Oba 2023 coverage](https://phys.org/news/2023-03-rna-molecule-uracil-asteroid-ryugu.pdf) |
| Amino acids | ~15 identified (incl. Gly, Ala, α-ABA). Chiral ones racemic. Total "markedly smaller" than Murchison and below Orgueil | M | LC-FD/MS, hot-water extract | [Naraoka et al. 2023, Science 379:eabn9033](https://doi.org/10.1126/science.abn9033); [JAXA release](https://global.jaxa.jp/press/2023/02/20230224-1_e.html) |
| Total amino acids relative to Bennu | Bennu/Ryugu = 4.7. D: Ryugu ≈ 15 nmol/g | M ratio | — | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| Ammonia relative to Bennu | Bennu/Ryugu = 75. D: Ryugu ≈ 0.18 µmol/g | M ratio | — | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| Chemistry character | S-rich (polythionates), versus Bennu's N-rich chemistry. Higher β-Ala/Gly (>2.7), consistent with more extensive hydrothermal alteration | M | FTICR-MS, LC | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |

### Inferences
- **Chirality (M):** delivered amino acids from Bennu and Ryugu carry no measurable L-excess, and [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) says this "challenges" exogenous seeding of homochirality. For the model, the influx of chiral monomers should be set to racemic (ee = 0). Any symmetry breaking has to come from production (r, q) or selection, not from influx.
- **Influx type:** asteroid material supplies building blocks (it raises J and initial C) and possibly catalytic minerals (phyllosilicates, phosphates, carbonates). It supplies no organised units (I_organised = 0). In σ = F·π, asteroidal delivery enters F through J and through local concentration spikes.
- **Concentration scale (D):** 1 g of Bennu-like regolith dissolved in 1 L of water gives glycine ≈ 44 nM, total amino acids ≈ 70 nM, NH3 ≈ 13.6 µM, nucleobases ≈ 5 nM in total, and glucose ≈ 0.35 nM. Getting to the µM–mM concentrations that lab prebiotic chemistry uses needs roughly 10³–10⁶-fold concentration by evaporation, eutectic freezing or adsorption. That concentration factor is a key preset parameter.
- **A possible extra preset, "parent-body brine" (Bennu-like):** T from 176 K (NH3–H2O eutectic) to ~55 °C, alkaline pH, high NH3 and DIC, evaporitic phosphate. Its lifetime is set by radionuclide heating and is not directly quantified in these papers.

### Gaps
- Per-nucleobase concentrations in Bennu (A, G, C, T, U each). Glavin gives only the ~5 nmol/g total and the purine/pyrimidine ratio. A 2026 follow-up ([Communications Chemistry, doi:10.1038/s42004-026-01966-z](https://doi.org/10.1038/s42004-026-01966-z)) reports the nucleobase distribution, but I did not retrieve its numbers.
- Absolute Ryugu glycine and total amino acid values from Naraoka 2023 were not retrieved directly. The ~15 nmol/g above is a ratio-derived estimate.
- Quantitative phosphate content of Bennu (wt% P, or mass fraction of Na-phosphates) was not found in the sources I read.
- Abundances of ribose and the other pentoses (only glucose had a number in the coverage), plus the "gum" polymer and tryptophan claims from 2025 coverage. I found no primary numbers for these.

---

## Q2. Carbonaceous meteorites (Murchison and others) and the delivery flux of organics to early Earth

### Takeaway
CM/CI meteorites carry amino acids at ~10²–10³ nmol/g (Murchison ≈ 250 nmol/g by the same lab as Bennu) and nucleobases at ~0.25–1,000 ppb. Delivery to early Earth was very large in total mass, up to 10¹²–10¹⁵ kg/yr of all meteoritic material in the Hadean. In a pond, though, the useful nucleobase supply arrives as rare large-fragment pulses. These give at most ~ppm adenine, which is lost within one to a few wet–dry cycles. Dust (IDP) delivery is far larger in mass but gives negligible pond concentrations.

### Cited Findings

**Table Q2a. Meteorite inventories**

| Quantity | Value (± unc.) | M/D | Method | Source |
|---|---|---|---|---|
| Murchison total amino acids | 3.6× Bennu's ~70 nmol/g, so ≈ 250 nmol/g (D) | M ratio | LC-FD/MS, same lab | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| CI/CM total C | typically ~1–3 wt%, rarely up to ~5 wt% | M (compilation) | — | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |
| Murchison purines | 951 ± 104 ppb in 6 M HCl extract; 199 ± 3 ppb in hot-water extract | M | sequential extraction, HPLC/HRMS | [Koga et al. 2024, GCA 365:253–265](https://williams.chemistry.gatech.edu/course_Information/6532_OOL/2026_reading/Chapter_10_Koga_murchison.pdf) |
| Murchison guanine | 649 ± 103 ppb (total over extracts) | M | same | [Koga 2024](https://williams.chemistry.gatech.edu/course_Information/6532_OOL/2026_reading/Chapter_10_Koga_murchison.pdf) |
| Murchison pyrimidines | 185 ± 17 ppb (hot-water), 297 ± 5 ppb (acid hydrolysate), 51 ± 4 ppb (6 M HCl) | M | same | [Koga 2024](https://williams.chemistry.gatech.edu/course_Information/6532_OOL/2026_reading/Chapter_10_Koga_murchison.pdf) |
| Older purine values | 114–655 ppb across three meteorites (2008 study). Other Murchison aqueous extracts: 152 and 11 ppb (large sample-to-sample variation) | M | HPLC/GC-MS | [Martins et al. 2008 (arXiv 0806.2286)](https://arxiv.org/pdf/0806.2286), as summarised in search |
| Nucleobase range used in the pond model | G, A, U at 0.25–515 ppb in carbonaceous meteorites | M (compilation) | — | [Pearce et al. 2017, PNAS 114:11327, doi:10.1073/pnas.1710339114](https://arxiv.org/abs/1710.00434) |
| Purine/pyrimidine ratio | Murchison ~2.8; Orgueil ~1.1; Bennu 0.55 | M | — | [Glavin 2025](https://doi.org/10.1038/s41550-024-02472-9) |

**Table Q2b. Delivery to early Earth**

| Quantity | Value | M/Mod | Basis | Source |
|---|---|---|---|---|
| Hadean meteoritic mass delivery rate (all types) | ~1–1000 × 10¹² kg/yr, i.e. ~8–11 orders of magnitude above today | Mod | fits to lunar cratering record | [Pearce 2017](https://arxiv.org/abs/1710.00434) |
| Intact cometary organics, 4.5 Ga (dense CO2 atmosphere) | ≥ ~10⁶–10⁷ kg/yr, declining with time | Mod | impact/ablation model | [Chyba et al. 1990 / Chyba & Sagan 1992, Nature 355:125, doi:10.1038/355125a0](https://doi.org/10.1038/355125a0); [NTRS abstract](https://ntrs.nasa.gov/citations/19920004395) |
| Carbonaceous meteoroids (40–80 m diameter) whose fragments land in 1–10 m-radius ponds, 4.5–3.7 Ga | 10–3,840 events; 1–38,400 when pond density is varied ±1 order of magnitude | Mod | crust growth × pond density (today: ~304 million lakes/ponds) × impactor size-frequency distribution | [Pearce 2017](https://arxiv.org/abs/1710.00434) |
| Timing | max-bombardment model: most depositions before 4.17 Ga; LHB model: before 3.82 Ga; minimum model: before 3.77 Ga | Mod | — | [Pearce 2017](https://arxiv.org/abs/1710.00434) |
| Nucleobase per carrier | IDP: up to ~1 pg of each nucleobase; meteorite fragment: up to ~3 mg | Mod input | — | [Pearce 2017](https://arxiv.org/abs/1710.00434) |
| Peak pond adenine, meteorite source | up to ~2 ppm (D: ≈ 15 µM at 135.13 g/mol), in a 1 m radius × 1 m deep pond | Mod | ODE model | [Pearce 2017](https://arxiv.org/abs/1710.00434) |
| Peak pond adenine, IDP source only | <2 × 10⁻⁷ ppb; still ≲150 ppq with seepage turned off. Meteorites give >10 orders of magnitude more | Mod | — | [Pearce 2017](https://arxiv.org/abs/1710.00434) |
| Release time from fragments | 99 % released in ~10 d (1 cm radius), ~8 months (5 cm), ~32 months (10 cm). Adenine inside large fragments survives up to ~7 yr | Mod | diffusion model | [Pearce 2017](https://arxiv.org/abs/1710.00434) |

### Inferences
- **Model shape of supply:** for a pond preset, J_meteoritic should be a sparse Poisson process of pulses, not a constant rate. Event rate per pond is very low (≤10⁴ events over 800 Myr across all ponds on Earth). Each pulse raises C to ~µM nucleobase and decays with τ of months to a few years (seepage in wet phases, UV in dry phases). This makes σ = F·π strongly episodic. π (establishment) has to succeed within the τ of one pulse.
- **IDP flux and continuous J:** IDP flux is much larger in total mass but too dilute to matter for local C. The rule for the model is that total delivered mass is a poor proxy for effective J. What matters is mass per pulse per pond volume.
- **Composition:** meteoritic influx is racemic (Q1), glycine-dominated, and purine-rich (CM) or pyrimidine-rich (Bennu-like). The ratio depends on the parent body, which justifies a parameter for influx composition.

### Gaps
- I could not open the Chyba & Sagan 1992 paywalled text to check the IDP organic flux and the endogenous (UV/lightning/shock) production rates in kg/yr. Only the ≥10⁶–10⁷ kg/yr cometary lower bound is confirmed (from an abstract).
- No direct Murchison total amino acid value in ppm from a primary source in this session. The ≈250 nmol/g is ratio-derived from Glavin 2025. (A search snippet gave ~15,300 ppb total for Murchison, but I could not attribute it reliably.)
- The time-dependent delivery curve itself (kg/yr as a function of Ga) is in Pearce 2017 Fig. 1A and its SI. I did not digitise it.

---

## Q3. Early-Earth settings: warm little ponds, alkaline vents, HCN, phosphate, UV chemistry, evaporation

### Takeaway
Early-Earth presets are well constrained in their physical conditions. Lost City has T 40–91 °C, pH 9–11, H2 <1–15 mmol/kg, formate 36–158 µM, and has been active for ≥30 kyr. Wet–dry ponds have yearly cycles, 50–80 °C (hot) or 5–35 °C (warm), and UV attenuation of ~95 % per metre of water. Chemical supply is mostly model-derived: HCN rain-out depends on CH4/H2 and is UV-dominated. Phosphate is the one supply term with strong modern analogue data. Carbonate lakes hold 5–50+ mM phosphate today, and models give 0.1 to >1 molal.

### Cited Findings

**Table Q3a. Warm little ponds / hot springs (wet–dry cycles)**

| Quantity | Value | M/Mod | Basis | Source |
|---|---|---|---|---|
| Fiducial pond | cylinder, 1 m radius × 1 m depth. The optimal range is 1–10 m radius: avoids drying out in months while still reaching high C | Mod | — | [Pearce 2017](https://arxiv.org/abs/1710.00434) |
| Pond temperature | hot early Earth 50–80 °C (model uses 65 °C); warm early Earth 5–35 °C (uses 20 °C) | Mod input | heat-flow arguments | [Pearce 2017](https://arxiv.org/abs/1710.00434) |
| Wet–dry cycle | seasonal (sinusoidal rainfall, period 1 yr). "Wet" ponds stay 60–100 % full. "Intermediate" ponds are dry ~½ yr and fill to ~20 %; "dry" ponds are dry ~¾ yr and fill to ~10 %. Pond state stabilises within ~2 yr | Mod (driven by modern precipitation records) | water balance: rain − evaporation − seepage | [Pearce 2017](https://arxiv.org/abs/1710.00434) |
| Seepage pores | 0.001–400 µm at the pond base | M (literature) | — | [Pearce 2017](https://arxiv.org/abs/1710.00434) |
| UV shielding | 1 m of water absorbs up to ~95 % of UV; ~0.6 mm of basaltic sediment attenuates >99.99 % | M (lab literature) | — | [Pearce 2017](https://arxiv.org/abs/1710.00434) |
| Nucleotide lifetime vs T | >80 °C: hydrolysis in days to a few years. 5–35 °C: kyr to Myr | M (lab literature) | — | [Pearce 2017](https://arxiv.org/abs/1710.00434) |
| Nucleoside phosphorylation time | a few weeks at 65 °C vs a couple of hours at 100 °C | M (lab) | — | [Pearce 2017](https://arxiv.org/abs/1710.00434) |
| Cycles needed | lab polymerisation of nucleotides in 1–16 wet–dry cycles. Model: nucleotide synthesis and polymerisation have to happen within 1 to a few cycles after a deposition | M (lab) / Mod | — | [Pearce 2017](https://arxiv.org/abs/1710.00434) |
| Clay template | chains up to 55 nt on clays; vent-condition experiments give only a few monomers | M (lab literature) | — | [Pearce 2017](https://arxiv.org/abs/1710.00434) |
| Critique | the polymerisation cited "has not yet been demonstrated under natural conditions" | opinion | commentary | [Deamer 2017 PNAS commentary](https://pmc.ncbi.nlm.nih.gov/articles/PMC5664559) |
| Hot-spring hypothesis | freshwater hot-spring pools. Wet–dry cycling makes lipid-encapsulated polymers. A moist "hydrogel" phase gathers protocells (the "progenote"). Selection among protocells is combinatorial. Field tests at Hell's Gate (NZ) used acidic hot-spring water | hypothesis + field experiments | — | [Damer & Deamer 2020, Astrobiology 20:429–452](https://pubmed.ncbi.nlm.nih.gov/31841362/); [Science News](https://sciencenews.org/article/life-earth-origins-hostile-hot-springs-microbes) |

**Table Q3b. Phosphate (concentration term)**

| Quantity | Value | M/Mod | Basis | Source |
|---|---|---|---|---|
| Typical natural waters | micromolar phosphate (apatite limits it) | M | — | [Toner & Catling 2020, PNAS 117:883, doi:10.1073/pnas.1916109117](https://doi.org/10.1073/pnas.1916109117) |
| Acid hot springs | <1 mM | M | — | [Toner & Catling 2020](https://doi.org/10.1073/pnas.1916109117) |
| Searles Lake brine (CA) | 5–17 mM phosphate | M | field data | [Toner & Catling 2020](https://doi.org/10.1073/pnas.1916109117) |
| Goodenough and Last Chance Lakes (BC) | total P can exceed 50 mM (seasonally) | M | field data | [Toner & Catling 2020](https://doi.org/10.1073/pnas.1916109117) |
| Modern carbonate lake, steady-state evaporation | up to ~0.1 molal | Mod | equilibrium geochemistry | [Toner & Catling 2020](https://doi.org/10.1073/pnas.1916109117) |
| Early Earth (CO2-rich atmosphere, no biological P sink) | >1 molal possible; pH buffered to 6.5–9 | Mod | same | [Toner & Catling 2020](https://doi.org/10.1073/pnas.1916109117) |
| Enrichment vs seawater | up to ~50,000× (press figure) | M/Mod | — | [UW news](https://www.washington.edu/news/2019/12/30/life-lakes-high-phosphorus/) |
| Lab benchmark | prebiotic phosphorylation experiments commonly use ~1 molal phosphate | — | — | [Toner & Catling 2020](https://doi.org/10.1073/pnas.1916109117) |

**Table Q3c. Alkaline hydrothermal vent (Lost City, Mid-Atlantic Ridge)**

| Quantity | Value | M/Mod | Method | Source |
|---|---|---|---|---|
| Vent fluid T | ~40–91 °C (hottest sample, Poseidon: 91 °C) | M | in-situ probes | [Kelley et al. 2005, Science 307:1428, doi:10.1126/science.1102556](https://doi.org/10.1126/science.1102556) |
| Subsurface reaction T | <150 °C currently (from sulfate 1–4 mmol/kg, i.e. no anhydrite). Basement paleo-T up to ~185 °C | M/inferred | — | [Kelley 2005](https://doi.org/10.1126/science.1102556) |
| pH | 9–11 (end-member fluids 10–11) | M | — | [Kelley 2005](https://doi.org/10.1126/science.1102556) |
| H2 | <1 to 15 mmol/kg | M | gas-tight samplers | [Kelley 2005](https://doi.org/10.1126/science.1102556) |
| CH4 | 1–2 mmol/kg | M | — | [Kelley 2005](https://doi.org/10.1126/science.1102556) |
| Ca; Mg; SO4 | Ca up to 30 mmol/kg; Mg <1 mmol/kg (zero-Mg end member); SO4 1–4 mmol/kg | M | — | [Kelley 2005](https://doi.org/10.1126/science.1102556) |
| DIC | low; CO3²⁻ is the dominant species. Carbonate alkalinity <⅓ of seawater; no magmatic CO2 | M | — | [Kelley 2005](https://doi.org/10.1126/science.1102556) |
| Formate | ~36–158 µM, interpreted as abiotic (formed in a subsurface at ~180 °C, above the ~175 °C needed) | M (Lang et al. 2010 GCA data, as cited) | — | [Lang et al. 2018, Sci. Rep.](https://pmc.ncbi.nlm.nih.gov/articles/PMC5768773) |
| System lifetime | venting for ≥30,000 yr; chimneys 30–60 m tall | M (dating) | — | [Kelley 2005](https://doi.org/10.1126/science.1102556) |
| Max venting T (review) | never exceeds ~110 °C; one chimney measured at ~95 °C, pH 10.8 (at 25 °C) | M | — | [Lang & Brazelton 2020 review](https://pmc.ncbi.nlm.nih.gov/articles/PMC7015304) (attribution per search result) |
| Vent objection | there are no wet–dry cycles at vents | argument | — | [Pearce 2017](https://arxiv.org/abs/1710.00434) |

**Table Q3d. HCN and UV-driven (cyanosulfidic) supply**

| Quantity | Value | M/Mod | Source |
|---|---|---|---|
| HCN yield in H2-rich cold-plasma experiments (upper atmosphere) | ~0.13 × CH4 abundance; adding 1 % H2O roughly halves production. Surface HCN is ~2–3 orders of magnitude lower | M (lab) / Mod | [Pearce, He & Hörst 2022 (arXiv 2209.09257)](https://arxiv.org/abs/2209.09257) |
| Dominant HCN source | UV photochemistry rather than lightning. HCN rains out into ponds | Mod (1D photochemistry) | [Pearce et al. 2022, ApJ, via arXiv 2209.09257 discussion](https://arxiv.org/abs/2209.09257) |
| Cyanosulfidic UV vs dark chemistry | the rate constant of UV "light" chemistry is compared with bimolecular "dark" side reactions (SO3²⁻ and HS⁻ as electron donors). This defines an "abiogenesis zone" by stellar UV flux | M (lab) + Mod | [Rimmer et al. 2018, Sci. Adv. 4:eaar3302](https://doi.org/10.1126/sciadv.aar3302) |
| Bisulfite vs HS⁻ | bisulfite is the better photoreductant (larger photodetachment cross-section) | M (lab) | [Later study, PMC8570677](https://pmc.ncbi.nlm.nih.gov/articles/PMC8570677) |

### Inferences (model mapping)
- **Preset "Warm little pond (hot)":** T = 65 °C (50–80). Cycle period 1 yr; dry fraction 0–0.75. Nucleotide τ ~ days–years. Phosphorylation timescale ~weeks. J = HCN rain-out (continuous, small) + meteoritic pulses (rare, ~µM). UV loss only in the dry phase. Seepage loss only in the wet phase.
- **Preset "Warm little pond (temperate)":** T = 20 °C (5–35). Product τ ~ kyr–Myr, but formation (r) is very slow. This is a natural test of R = r·q·τ, where long τ trades against small r.
- **Preset "Carbonate (soda) lake":** phosphate C = 5–50 mM (modern measured) up to 0.1 to >1 molal (model). pH 6.5–9. Evaporative concentration is the mechanism. Set phosphate as non-limiting; the cycles come from evaporation and recharge.
- **Preset "Alkaline vent":** T 40–91 °C, pH 9–11, H2 up to 15 mmol/kg, formate up to ~0.16 mM, continuous flow, environment lifetime ≥3×10⁴ yr. No wet–dry cycles (cycles = 0). J of C1 compounds (formate, CH4) is continuous and reduced. Nucleotide-polymerisation steps are not supported by the cited experiments.
- **Evaporation timescale:** in the Pearce model, 1–10 m ponds dry in months and refill seasonally. A ~1 yr cycle period with 0.5–0.75 yr dry phase is a sourced default.

### Gaps
- No numeric HCN rain-out flux to the surface (mol m⁻² yr⁻¹) or HCN concentration in ponds was retrieved in this session. Pearce et al. 2022 (ApJ) has these numbers, but I did not extract them.
- No numeric rate constants from Rimmer 2018 or Patel et al. 2015 (cyanosulfidic yields, UV fluence needed per step). The paper text was blocked (PMC reCAPTCHA).
- The pH and temperature ranges of Damer & Deamer's hot-spring pools were not extracted (Hell's Gate is acidic; I have no numbers).
- Pearce 2017's exact seepage rate and UV photodestruction rate constants are in its SI, which I did not extract.
- No primary Lang et al. 2010 GCA text. The formate range comes via Lang et al. 2018.

---

## Q4. Titan: surface organics, lakes, temperature; places where liquid water meets organics (impact melts, cryovolcanism); Dragonfly

### Takeaway
Titan's surface is very cold: 93.65 ± 0.25 K and 1,467 hPa measured by Huygens. Its seas are mostly methane, up to ~160 m deep. Organics there are plentiful but sit in non-aqueous solvents. Liquid water exists only transiently in impact melts or cryovolcanic flows, for 10²–10⁴ yr and possibly up to tens of kyr. Tholin hydrolysis yields amino acids, but at near-melt temperatures it may be slow (half-lives of possibly hundreds of years). In the model, a Titan preset is influx-rich with a short aqueous τ.

### Cited Findings

| Quantity | Value | M/Mod | Method | Source |
|---|---|---|---|---|
| Surface T, P | 93.65 ± 0.25 K; 1,467 ± 1 hPa | M | Huygens HASI, in situ | [Fulchignoni et al. 2005, Nature 438:785, doi:10.1038/nature04314](https://doi.org/10.1038/nature04314) |
| Surface volatiles | N2 and CH4 major; ethane and cyanogen (C2N2) detected at the surface. Surface wet with CH4 that evaporated as the probe warmed the soil | M | Huygens GCMS | [Niemann et al. 2005, Nature](https://pubmed.ncbi.nlm.nih.gov/16319830/); later superseded by Niemann et al. 2010 JGR (refined values) |
| Ligeia Mare composition | mostly methane, not ethane; seabed possibly organic sludge (nitriles, benzene sink) | M (radar sounding) | Cassini RADAR | [ESA](https://www.esa.int/Science_Exploration/Space_Science/Cassini-Huygens/Profile_of_a_methane_sea_on_Titan) |
| Ligeia Mare depth | up to ~160 m along the radar track (other sources ~170–200 m) | M | Cassini RADAR altimetry | [ESA](https://www.esa.int/Science_Exploration/Space_Science/Cassini-Huygens/Profile_of_a_methane_sea_on_Titan) |
| North-polar lakes | deep (>100 m), methane-dominated; southern Ontario Lacus is more ethane-rich | M | RADAR | [Mastrogiuseppe et al. 2019, Nat. Astron.](https://www.nature.com/articles/s41550-019-0714-2.pdf) |
| Impact-melt liquid water lifetime | ~10²–10⁴ yr for a water–ammonia melt (O'Brien, Lorenz & Lunine 2005, Icarus; thermal-conduction code) | Mod | finite-difference conduction | secondary: [Neish CHARM slides](https://pdsatmospheres.nmsu.edu/data_and_services/atmospheres_data/Cassini/Cassini/1919-3644/55-20100330_CHARM_Neish.pdf) and search summaries |
| Impact-melt lifetime (later estimate) | melt pools can survive up to tens of thousands of years. Craters make more melt than cryovolcanoes, so the water stays liquid longer | Mod | — | [Pearce et al. 2024 citing Neish 2018](https://ntrs.nasa.gov/api/citations/20240003295/downloads/Pearce_et_al_2024.pdf); [phys.org](https://phys.org/news/2018-07-life-titan.pdf) |
| Best sites for biomolecules | impact-melt deposits on floors of large fresh craters (Sinlap, Selk, Menrva). Biomolecules can only be identified in situ, not by remote sensing | Mod/assessment | — | [Neish et al. 2018, Astrobiology 18(5)](https://core.ac.uk/download/215388509.pdf) |
| Tholin hydrolysis products | amino acids (4 identified in Neish et al. 2010 hydrolysis experiments). With 3–25 wt% NH3, diverse amino acids are detected even at 96 K, though yields fall strongly with T (Ramírez et al. 2010) | M (lab) | GC-MS of hydrolysates | as summarised in search results (primary papers not opened) |
| Hydrolysis kinetics | extrapolating Arrhenius parameters from ~253 K to the 176 K NH3–H2O peritectic gives half-lives of hundreds of years for most reactions (Neish et al. 2009; Lunine et al. 2020) | Mod (extrapolated) | — | search summary of a recent review; exact URL not verified |
| Delivery to subsurface ocean | ~65 % of melt sinks; ~7,500 kg/yr glycine reaches the ocean (a later Neish-group paper, used to argue for tiny possible biomass) | Mod | — | [Space.com, secondary](https://space.com/titan-ocean-saturn-moon-inhospitable-life-earth-study) |
| Dragonfly | launch window 5–25 Jul 2028 (Falcon Heavy), arrival 2034. Landing south of Selk crater (~80–90 km) in the Shangri-La dunes; 3.3-yr nominal surface mission. Goal: prebiotic chemistry where organics and (past) liquid water met | mission plan | — | [EPSC-DPS2025-209](https://meetingorganizer.copernicus.org/EPSC-DPS2025/EPSC-DPS2025-209.html) |

### Inferences (model mapping)
- **Two Titan presets:**
  - **"Hydrocarbon sea":** T = 92–94 K, non-aqueous solvent. Water-based r is essentially 0, so R ≈ 0 for water-based chemistry.
  - **"Impact-melt pond (Selk-like)":** starting T near 273 K, falling to 176 K (NH3–H2O peritectic). Environment lifetime τ_env ~10²–10⁴ yr (up to a few ×10⁴). Large, continuous I of atmospheric tholins and nitriles (organics are abundant). Single freeze-down, no wet–dry cycles. Slow r: hydrolysis half-lives of ~hundreds of years at low T.
- In the Titan melt, the limiting factor is r against τ_env, not J. This is the opposite of an Earth pond, where J is limited and pulsed.

### Gaps
- No measured surface HCN, acetonitrile or tholin abundances (wt%) on Titan's surface were retrieved. These are mostly atmospheric measurements (Cassini CIRS/INMS, ALMA). Surface composition is poorly constrained, and Dragonfly's DraMS is meant to measure it.
- Measured lake composition fractions (CH4 : C2H6 : N2) for Ligeia Mare were not extracted numerically.
- The O'Brien 2005 primary text was not opened. The 10²–10⁴ yr figure comes from secondary sources, which differ slightly ("up to thousands of years" vs 10²–10⁴ yr).
- Rates of cryovolcanic water–organic contact on Titan: no measured or constrained numbers found.

---

## Q5. Europa: ocean, salts, CO2, oxidants; Europa Clipper

### Takeaway
For Europa only surface spectroscopy exists. There is NaCl in chaos terrain (Hubble) and CO2 concentrated in Tara Regio (JWST, two independent 2023 Science papers), both interpreted as ocean-derived. There are no measured ocean concentrations of organics, phosphate, pH or temperature, and no plume was detected in the JWST data. Europa presets would be almost entirely assumption-driven until Europa Clipper (in orbit at Jupiter from April 2030), which assesses habitability and is not a life-detection mission.

### Cited Findings

| Quantity | Value | M/Mod | Method | Source |
|---|---|---|---|---|
| NaCl on surface | 450 nm absorption of irradiated NaCl (colour centres), associated with geologically disrupted chaos terrain, so an endogenous source | M | HST STIS spectra; lab irradiation of salts (Hand) | [Trumbo, Brown & Hand 2019, Sci. Adv.](https://pmc.ncbi.nlm.nih.gov/articles/PMC6561749); [NASA](https://science.nasa.gov/missions/hubble/table-salt-compound-spotted-on-europa/) |
| Interpretation of NaCl | may indicate a hydrothermally active seafloor; this is disputed | opinion | — | [Scientific American](https://www.scientificamerican.com/article/water-on-europa-with-a-pinch-of-salt/) |
| CO2 on surface | concentrated in Tara Regio (recently resurfaced terrain), so an internal carbon source. CO2 may be ocean-formed, or made at the surface by radiolysis of ocean-derived organics or carbonates | M | JWST NIRSpec | [Trumbo & Brown 2023, Science, doi:10.1126/science.adg4155](https://arxiv.org/abs/2309.11684) |
| CO2 ice mixture; plumes | endogenous CO2 mixed with other compounds in Tara Regio; no plume activity detected | M | JWST | [Villanueva et al. 2023, Science 381:1305](https://ui.adsabs.harvard.edu/abs/2023Sci...381.1305V) |
| Europa Clipper | launched 14 Oct 2024; Jupiter orbit insertion 11 Apr 2030; 49 close Europa flybys. Goal: determine whether Europa currently has habitable conditions; not life detection | mission | — | [JPL press kit](https://jpl.nasa.gov/press-kits/europa-clipper/mission) |
| Brine analogue | Bennu's evaporite sequence suggests similar brines may persist in icy bodies (Ceres, Enceladus) | opinion (authors) | — | [McCoy 2025](https://doi.org/10.1038/s41586-024-08495-6) |

### Inferences (model mapping)
- **Preset "Europa ocean":** salinity is NaCl-bearing (exact molality unmeasured). The C source is endogenous (CO2 at surface). Oxidant influx from the irradiated surface into the ocean is a lever, but it is unmeasured. Cycles = 0 in the bulk ocean. Treat T, pH, organics and phosphate as free parameters, with the Enceladus preset as the closest measured analogue.
- **Preset "Europa chaos/ice-ocean interface":** surface exposure means strong radiolysis, so short τ for organics at the surface. This could serve as an "influx-destroyer" boundary condition.

### Gaps
- No quantitative CO2 abundance or band depth retrieved (I only had abstracts).
- No numbers for oxidant (H2O2, O2, sulfate) production or delivery flux to the ocean. These exist in model literature (e.g. Hand et al. 2007; Greenberg 2010) but I did not retrieve or verify them here.
- No measured ocean pH, temperature or salinity. Model estimates exist in the literature but were not retrieved.
- Possible 2024–2026 JWST updates (e.g. further CO2/H2O2 mapping, EPSC-DPS2025 abstracts) were not reviewed in detail.

---

## Q6. Mars (brief): Jezero (Perseverance, Cheyava Falls 2024) and Gale (Curiosity, long-chain alkanes 2025)

### Takeaway
Mars gives preservation constraints, not origin-environment chemistry. Gale crater mudstone (~3.7 Ga) preserved C10–C12 alkanes, the largest organics found on Mars, at tens of pmol per analysis. Jezero's "Sapphire Canyon" core from Cheyava Falls shows organic-associated redox reaction fronts (vivianite and greigite). It is a "potential biosignature" only, and abiotic routes cannot be excluded from rover data.

### Cited Findings

| Quantity | Value | M/Mod | Method | Source |
|---|---|---|---|---|
| Gale long-chain alkanes | decane, undecane, dodecane at tens of pmol in the Cumberland mudstone (drilled May 2013, Yellowknife Bay). Likely pyrolysis fragments of undecanoic, dodecanoic and tridecanoic acids | M | SAM pyrolysis-GCMS, modified procedure | [Freissinet et al. 2025, PNAS 122(13):e2420580122](https://doi.org/10.1073/pnas.2420580122); [JPL](https://www.jpl.nasa.gov/news/nasas-curiosity-rover-detects-largest-organic-molecules-found-on-mars/) |
| Largest Mars organic | dodecane: the highest-mass organic molecule identified at the Martian surface | M | — | [Freissinet 2025 (GSFC PDF)](https://cisto-news.gsfc.nasa.gov/sed/content/uploadFiles/publication_files/freissinet-et-al-2025-long-chain-alkanes-preserved-in-a-martian-mudstone.pdf) |
| Cheyava Falls / Sapphire Canyon | "leopard-spot" reaction fronts enriched in Fe²⁺ phosphate (likely vivianite) and sulfide (likely greigite), associated with organic matter. No evidence of high T or acidity. Labelled a "potential biosignature" | M | PIXL, SHERLOC, Raman/XRF | [Hurowitz et al. 2025, Nature 645, doi:10.1038/s41586-025-09413-0](https://doi.org/10.1038/s41586-025-09413-0); [NASA/JPL](https://www.jpl.nasa.gov/news/nasa-says-mars-rover-discovered-potential-biosignature-last-year/) |
| Caveat | abiotic processes cannot be ruled out with rover data; sample return needed | opinion (PI) | — | [NASA/JPL](https://www.jpl.nasa.gov/news/nasa-says-mars-rover-discovered-potential-biosignature-last-year/) |

### Inferences (model mapping; also cross-environment summary)
- **Mars presets:** Mars mainly informs τ of organics in sediments. Long-chain organics can survive ~3.7 Gyr in mudstone. A "Noachian lake" preset could reuse the Earth lake/pond settings, with lower temperature and redox-stratified sediments (vivianite/greigite show Fe/P/S redox cycling). Mars data say nothing directly about supply rates.
- **Cross-environment summary for presets** (the figures repeat the sourced numbers above; "free" = not measured):

| Preset | T | pH | Key C (measured / model) | Cycles | Supply J | Influx I (pre-made) | τ_env |
|---|---|---|---|---|---|---|---|
| Hadean warm pond (hot) | 50–80 °C | free (≈6.5–9 if carbonate-buffered) | adenine ≤~2 ppm (~15 µM) after a pulse (Mod) | 1 yr, dry 0–0.75 yr | HCN rain-out (UV) + rare meteoritic pulses | racemic monomers, no organised units | years (pond); nucleotides days–yr |
| Hadean pond (temperate) | 5–35 °C | free | as above | 1 yr | as above | as above | nucleotides kyr–Myr |
| Carbonate/soda lake | ambient | 6.5–9 (early), higher today | PO4 5–50 mM (M), 0.1 to >1 molal (Mod) | evaporative, seasonal | weathering P + atmospheric HCN | meteoritic | lake lifetime (free) |
| Alkaline vent (Lost City) | 40–91 °C | 9–11 | H2 <1–15 mmol/kg; CH4 1–2 mmol/kg; formate 36–158 µM (M) | none | continuous serpentinisation | none | ≥3×10⁴ yr |
| Bennu-like parent-body brine | 176 K–~55 °C | alkaline | NH3 13.6 µmol/g rock; Gly 44 nmol/g (M) | evaporation sequence | in-situ Strecker/HCN, formaldehyde | ices from outer disk | free (radiogenic heating) |
| Titan impact melt | ~273 → 176 K | alkaline (NH3) | tholin-rich (not measured) | single freeze | hydrolysis of tholins (slow) | continuous haze organics | 10²–10⁴ yr (up to ~10⁴·⁵) |
| Titan sea | ~93.65 K | n/a | CH4-dominated solvent | none | n/a for aqueous chemistry | haze sedimentation | Gyr |
| Europa ocean | free | free | NaCl, CO2 (surface only) | none | free | surface oxidants (free) | Gyr |

### Gaps
- Freissinet 2025 alkane amounts in ppb/ppm by mass of rock were not retrieved (only "tens of pmol").
- The total organic carbon in the Cheyava Falls/Sapphire Canyon samples and SHERLOC band intensities were not retrieved numerically.
- No Mars-specific supply-rate data (e.g. Noachian exogenous delivery) were researched, because the brief was limited.
