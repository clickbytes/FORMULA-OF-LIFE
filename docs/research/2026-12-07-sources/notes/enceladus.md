# Enceladus: measured parameters for prebiotic chemistry and the FORMULA-OF-LIFE organised-matter model

Scope note: values below are labelled **[M]** = measured (directly derived from spacecraft or telescope data), **[M+model]** = measurement that needs a model to be converted (for example, ocean concentrations inferred from plume grains), **[Model]** = purely model-derived, **[Lab]** = laboratory analogue. Where only press releases or secondary summaries were reachable, this is stated. Date of research: December 2026.

---

## Plume gas composition (Cassini INMS): H2, CO2, CH4, NH3, HCN, C2H2, C3H6, C2H6

### Takeaway
Plume gas is about 96% H2O. Cassini's INMS instrument measured H2 at 0.4–1.4% (Waite 2017). A 2023–2024 statistical reanalysis (Peter et al.) confirms CO2, CH4, NH3 and HCN at the 0.1–2% level, C2H2 and C3H6 at the 0.004–0.02% level, and C2H6 as "strong but less certain". The reanalysis also gives a higher NH3 value than earlier work. H2S, PH3 and methylamine are not confirmed; they have upper limits only.

### Cited Findings
- **Waite et al. 2017, Science 356:155–159.** INMS, E21 flyby (28 Oct 2015), Open Source Neutral Beaming mode, relative speed 8.5 km/s. Volume mixing ratios: H2O 96–99%, CO2 0.3–0.8%, CH4 0.1–0.3%, NH3 0.4–1.3%, H2 0.4–1.4% (Table 1) **[M]** — [Waite et al. 2017 PDF](https://sseh.uchicago.edu/doc/Waite_et_al_2017.pdf); DOI [10.1126/science.aai8703](https://doi.org/10.1126/science.aai8703)
- Waite 2017 gas ratios: H2/(CH4+CO2) ≈ 0.4–3.5. H2/CH4 ≈ 1–14. The nominal CH4/CO2 used in the energy calculation is 0.4 **[M]** — [Waite et al. 2017](https://sseh.uchicago.edu/doc/Waite_et_al_2017.pdf)
- Waite 2017 H2 release rate: 1×10⁹–5×10⁹ mol H2/yr, assuming a plume water-vapour rate of about 200 kg/s **[M+model]**. Mixed clathrates can be excluded as the H2 source because they would give H2/(CH4+CO2) of only about 0.001–0.05. Present-day radiolysis in the core gives at most 10⁸ mol H2/yr, a minor share. Magnetospheric or surface sources give at most 4×10⁴ mol/yr — [Waite et al. 2017](https://sseh.uchicago.edu/doc/Waite_et_al_2017.pdf)
- **Peter, Nordheim & Hand, Nature Astronomy 8:164–173** (online 14 Dec 2023; Feb 2024 issue). Low-velocity INMS data from flybys E14, E17 and E18. Multi-model averaging over 26,332 high-likelihood models; values are mean ± standard error, scaled to H2 = 0.9% **[M+statistical model]** — [arXiv:2301.05259 v2, Table 1](https://arxiv.org/abs/2301.05259); DOI [10.1038/s41550-023-02160-0](https://link.springer.com/article/10.1038/s41550-023-02160-0)
  - "Confirmed" (>2 SE): H2O 95.9 ± 0.3%; CO2 0.45 ± 0.04%; CO 0.72 ± 0.07% (the authors say most CO is probably made by impact fragmentation inside the instrument, so it is mostly an artefact); CH4 0.11 ± 0.02%; NH3 1.8 ± 0.1%; HCN 0.11 ± 0.02%; C2H2 0.023 ± 0.005% (probability 0.92); C3H6 0.004 ± 0.002% (probability 0.87).
  - "Strong": C2H6 0.013 ± 0.010% (probability 0.70); alcohols < 0.02% (most likely CH3OH); O2 < 0.008% (probability 0.64); ⁴⁰Ar < 0.004%; an unidentified 43 u fragment < 0.01%.
  - "Moderate" or "Poor" (upper limits only): H2S < 0.003%; PH3 < 0.002%; C3H8 < 0.005%; CH3CN < 0.003%; CH5N (methylamine) < 0.003%.
  - Version note: arXiv v1 (Jan 2023) listed CH2O among the headline detections. The v2 and published versions list HCN, C2H2, C3H6 and C2H6 — [arXiv abstract page](https://arxiv.org/abs/2301.05259v1)
- **Conflict between the two studies:** Peter et al. give NH3 = 1.8 ± 0.1%, above Waite 2017's 0.4–1.3%. Their CH4 (0.11%) sits at the low end of the 0.1–0.3% range — [arXiv:2301.05259 Table 1](https://arxiv.org/abs/2301.05259)
- Peter et al. propose that oxidants made by radiolysis at the surface (O2 and others), together with H2, set up redox gradients that could support microbial communities or drive complex organic synthesis. The authors present this as a possibility, not a result — [arXiv:2301.05259](https://arxiv.org/abs/2301.05259)

### Inferences
- Using Peter's values with H2 = 0.9%: H2/CH4 ≈ 8 and CO2/CH4 ≈ 4. Both are inside Waite's ranges.
- HCN at about 0.1% of plume gas means the gas carries roughly one HCN molecule per 900 H2O. Relative to water, this is a rich feedstock for prebiotic nitrile and amino-acid chemistry. The concentration in the ocean itself is not known because of gas–liquid fractionation; see the pH section.

### Gaps
- The published Nature Astronomy Table 1 was not checked line by line against arXiv v2. The values above come from arXiv v2 (6 Aug 2023), which matches the published list of headline species.
- No INMS measurement of carbon or nitrogen isotopes is available for comparison with biology (for example δ¹³C of CH4). It would need future missions.

---

## Ice-grain organics and salts (Cassini CDA): macromolecules, N- and O-bearing organics, fresh E5 grains, phosphate, salts

### Takeaway
CDA ice-grain spectra show four things:
- a salty, carbonate-rich, alkaline ocean, with 0.5–2 wt% salts (NaCl, NaHCO3, Na2CO3, KCl);
- orthophosphate at 0.8–21 mM, at least 100× the level of Earth's oceans;
- insoluble macromolecular organics above 200 u, plus soluble low-mass N-, O-bearing and aromatic organics;
- in fresh E5 grains (ejected minutes earlier), esters, ethers and alkenes, which point to organic chemistry inside the ocean rather than space weathering.

### Cited Findings
- **Postberg et al. 2009, Nature 459:1098–1101.** Sodium salts in E-ring ice grains (cited in [Waite 2017 reference list](https://sseh.uchicago.edu/doc/Waite_et_al_2017.pdf) and [Postberg 2023](https://www.geo.fu-berlin.de/en/geol/fachrichtungen/planet/projects/habitat_oasis/_layout/Postberg_2023_Nature618_Phosphates_Enceladus.pdf)). Postberg 2023 summarises the result: co-adding spectra of 107 salt-rich "Type 3" E-ring grains gives average salt concentrations of **0.5–2.0 wt% (about 0.07–0.30 M)**. NaCl, NaHCO3, Na2CO3 and KCl are the most abundant salts. The grains are interpreted as aerosolised ocean water **[M+model]** — [Postberg et al. 2023 PDF](https://www.geo.fu-berlin.de/en/geol/fachrichtungen/planet/projects/habitat_oasis/_layout/Postberg_2023_Nature618_Phosphates_Enceladus.pdf)
- **Postberg et al. 2011, Nature 474:620–622.** Salt-rich grains make up **>99% of the ejected solid mass flux**, but they are depleted in the population that escapes into the E ring. The authors infer a salt-water reservoir with a large evaporating surface **[M+model]** — [EPSC-DPS 2011 abstract](https://meetingorganizer.copernicus.org/EPSC-DPS2011/EPSC-DPS2011-642.pdf); DOI [10.1038/nature10175](https://www.doi.org/10.1038/NATURE10175)
- **Postberg et al. 2023, Nature 618:489–493 (phosphates).**
  - Sodium-phosphate cluster ions, including (Na3PO4)Na⁺ at 187 u, appear in 9 of 345 Type 3 E-ring spectra (2.6 ± 0.9% by number) **[M]**.
  - Laboratory analogue (LILBID) calibration puts total phosphate in those grains at 0.05–0.60 M. Diluting this over all Type 3 grains gives an **ocean orthophosphate concentration of 0.8–21 mM** **[M+model]**. Even the conservative case gives **>0.3 mM, more than 100× the mean in Earth's oceans**.
  - Phosphite (P(III)) was not detected; its upper limit is at least an order of magnitude below phosphate.
  - Hydrothermal experiments used a CM2 chondrite (Jbilet Winselwan) at 150 °C, with ΣCO2 = 0.2 or 1.0 M and 0.5 M ΣNH3. They show that high phosphate follows from carbonate-rich alkaline water reacting with chondritic rock **[Lab]**.
  - Sources: [Postberg et al. 2023 PDF](https://www.geo.fu-berlin.de/en/geol/fachrichtungen/planet/projects/habitat_oasis/_layout/Postberg_2023_Nature618_Phosphates_Enceladus.pdf); DOI [10.1038/s41586-023-05987-9](https://www.nature.com/articles/s41586-023-05987-9)
- **Postberg et al. 2018, Nature 558:564–568.** CDA found ice grains with organic cations **above 200 u**, interpreted as fragments of macromolecular parent compounds. Earlier plume organics had been mostly below 50 u. The authors propose a thin organic-rich film on top of the ocean's water table, transferred into grains by bubble bursting **[M+model]** — [ADS abstract](https://ui.adsabs.harvard.edu/abs/2018Natur.558..564P/abstract); DOI [10.1038/s41586-018-0246-4](https://www.nature.com/articles/s41586-018-0246-4)
- **Khawaja et al. 2019, MNRAS 489:5231.** CDA "Type 2" organic-bearing grains carry low-mass nitrogen-bearing, oxygen-bearing and aromatic compounds. They are identified from fragment ions (NH4⁺, C2H3,5O⁺, C6H5,7⁺) and interpreted as amines, carbonyls and aromatics. Proposed delivery routes: dissolve in the ocean, evaporate, then adsorb onto grains as vapour; aromatics may instead arrive by aerosolisation. Concentrations in individual grains may reach tens of mmol **[M+model]** — [Khawaja et al. 2019 (OUP)](https://academic.oup.com/mnras/article/489/4/5231/5573821); [EPSC-DPS 2019 abstract](https://meetingorganizer.copernicus.org/EPSC-DPS2019/EPSC-DPS2019-474-1.pdf); [RAS release](https://ras.ac.uk/news-and-press/research-highlights/new-organic-compounds-found-enceladus-ice-grains)
- **Khawaja et al. 2025, Nature Astronomy, DOI 10.1038/s41550-025-02655-y.**
  - Data: CDA spectra from the 2008 E5 flyby, impact speed about 18 km/s. Earlier analyses used speeds mostly below 12 km/s, where water clusters mask organics.
  - The grains were sampled about 21 km above the surface and were "just minutes old".
  - New detections: aliphatic and cyclic **esters and ethers, some with double bonds (alkenes)**. Aromatic, N- and O-bearing compounds seen earlier in older E-ring grains are confirmed in the fresh grains, which argues against radiation in space as their source **[M+model]**.
  - The authors explicitly say this does not show that life exists.
  - Publication date: Eos says October 2025; the JPL release is dated 18 Nov 2025.
  - Sources: [JPL release](https://www.jpl.nasa.gov/news/nasa-cassini-study-finds-organics-fresh-from-ocean-of-enceladus/); [Eos, 12 Nov 2025](https://eos.org/articles/speedy-flyby-adds-new-organics-to-enceladuss-primordial-soup)
- CHNOPS status: Eos reports that before this paper, five of the six CHNOPS elements had been detected in Enceladus material. Sulfur is the one without a firm detection: H2S is only "Moderate" in Peter et al., with an upper limit of < 0.003% — [Eos](https://eos.org/articles/speedy-flyby-adds-new-organics-to-enceladuss-primordial-soup); [arXiv:2301.05259](https://arxiv.org/abs/2301.05259)

### Inferences
- Phosphorus, often the limiting element for prebiotic phosphorylation, does not look limiting here: 0.8–21 mM is in the range used in many prebiotic phosphorylation experiments. This is an inference; the paper itself compares only with Earth's oceans.
- Organic abundance in the ocean (mol/kg) is not constrained for any single compound. Only presence/absence and per-grain levels exist.

### Gaps
- No total dissolved organic carbon (DOC) concentration for the ocean has been measured.
- Sulfur species have not been confirmed.
- Postberg 2009's own numbers were taken from Postberg 2023's summary, not from the 2009 paper directly.

---

## Are amino acids, amines or nucleobases detected?

### Takeaway
No amino acid and no nucleobase has been detected at Enceladus. Amine-type N-bearing organics are inferred from CDA fragment ions (Khawaja 2019), and methylamine (CH5N) has only an upper limit in INMS. Glycine cannot be told apart from C2H7NO with the 1 u resolution of INMS.

### Cited Findings
- Peter et al., Supplementary Information: glycine appears in 2 of the 94 highest-likelihood models. But "at such low concentrations, glycine is virtually indistinguishable from C2H7NO" (correlation ρ = 0.99), and glycine "likely cannot be independently detected at Enceladus using a 1 u resolution mass spectrometer (such as INMS)". A similar ambiguity applies to alanine — [arXiv:2301.05259 v2, SI](https://arxiv.org/abs/2301.05259)
- Methylamine CH5N: evidence rated "Poor", < 0.003%. C2H7NO (for example ethanolamine) is folded into the alcohol upper limit, < 0.002% — [arXiv:2301.05259 Table 1](https://arxiv.org/abs/2301.05259)
- Khawaja 2019: N-bearing low-mass organics, inferred to be amines, in CDA Type 2 grains **[M+model]**. Individual compounds are not uniquely identified — [OUP](https://academic.oup.com/mnras/article/489/4/5231/5573821)
- Lab analogue work (Craddock, Sekine, Khawaja et al.; ELSI 2025 highlight, reported by EarthSky on 18 Jan 2026):
  - Hydrothermal processing at up to 150 °C of Enceladus-like solutions containing HCN and NH3 produced amino acids, aldehydes, carboxylic acids, amines and nitriles. Freezing cycles (−40 °C) produced simple amino acids such as glycine **[Lab]**.
  - However, the amino-acid-related signals from these experiments **seem to be absent** in Cassini's organic-rich grain spectra. The proposed explanation is that amino acids partition into salt-rich grains, which could hide them.
  - The experiments did **not** reproduce the macromolecular organics.
  - Sources: [ELSI highlight](https://www.elsi.jp/en/news_events/highlights/2025/origins_organic_molecules_enceladus/); [EarthSky](https://earthsky.org/space/enceladus-ocean-organics-cassini-astrobiology/). The journal and DOI were not retrieved; one source names Icarus, but this was not confirmed.
- Orbilander's planned biosignature measurements include amino-acid and lipid characterisation, so future detection of amino acids is a stated mission goal. Nothing in the current data meets it — [MacKenzie et al. 2021 PSJ](https://ui.adsabs.harvard.edu/abs/2021PSJ.....2...77M)

### Inferences
- For σ = F·π, the "founder supply" F of monomers (amino acids, nucleobases, sugars) is **unmeasured**. Only precursors are measured: HCN, NH3, carbonyls, aldehyde candidates (CH2O was tentative in arXiv v1), phosphate and macromolecular organics. F has to be modelled from precursor abundances and lab yields, not taken from measurements.

### Gaps
- No upper limit on amino-acid concentration in the ocean was found. CDA's detection limits for amino acids in salt-rich grains are discussed only qualitatively in the sources reached.
- No nucleobase or sugar searches were found in published Cassini analyses.

---

## Ocean pH and carbonate chemistry (all model-derived)

### Takeaway
Every pH value is model-derived **[Model]**. Published estimates run from about 6 to 13.5. The best-supported recent values fall into two groups: about 8–9 (salts, carbonate and CO2 activity; gas-fractionation modelling) and about 10–11 (phosphate speciation; earlier mineral-equilibrium models). This is an active dispute.

### Cited Findings
- Marion et al. 2012: pH 5.74–6.76. This assumes plume gases are in equilibrium with the ocean, with no vapour condensation (as summarised by Fifer et al. 2022) — [Fifer et al. 2022 PSJ](https://doi.org/10.3847/PSJ/ac7a9f)
- Postberg et al. 2009: pH 8.5–9, from the salt distribution in ice grains (via Fifer 2022) — [Fifer et al. 2022](https://doi.org/10.3847/PSJ/ac7a9f)
- Hsu et al. 2015: silica nanoparticles are stable at about pH 7.5–10.5 at low electrolyte levels. The plume source pH is about 8.5–9; a range of 8.5–10.5 is often quoted — [Hsu et al. 2015 Nature, DOI 10.1038/nature14262](https://www.doi.org/10.1038/NATURE14262); [Fifer 2022](https://doi.org/10.3847/PSJ/ac7a9f)
- **Glein, Baross & Waite 2015, Geochim. Cosmochim. Acta:** pH about 11–12 (full range 10.8–13.5) — [arXiv:1502.01946](https://arxiv.org/abs/1502.01946); range from [Fifer 2022](https://doi.org/10.3847/PSJ/ac7a9f)
- Waite 2017 assumed pH 9–11 to compute methanogenesis affinities, and said pH 13.5 seems inconsistent with CDA data — [Waite 2017](https://sseh.uchicago.edu/doc/Waite_et_al_2017.pdf)
- **Glein & Waite 2020, GRL 47, e2019GL085885:**
  - CO2 activity in the ocean is 10^−4.6 to 10^−3.2, consistent with buffering by seafloor rocks containing quartz, talc and carbonate — [DOAJ record](https://doaj.org/article/dc1e031191ed45ceb84155f6e19bef9f)
  - "an ocean pH range of 8.5–9 provides the best fit" to the CDA salts and INMS CO2 data (quoted by Fifer 2022) — [Fifer 2022](https://doi.org/10.3847/PSJ/ac7a9f)
- **Fifer, Catling & Toner 2022, PSJ 3:191.** This model includes gas exsolution and vapour condensation. It gives pH **7.95–9.05**, dissolved gases about 10⁻⁵–10⁻³ molal, NH4⁺ 10⁻²–10⁻¹ molal, and comet-like ammonium and total inorganic carbon. The CO2 and H2 levels would be enough for hydrogenotrophic methanogens — [Fifer et al. 2022](https://doi.org/10.3847/PSJ/ac7a9f)
- **Glein & Truong 2025, Icarus 441:116717.**
  - The HPO4/PO4 ratio in plume grains, combined with the CO2/H2O ratio, gives pH **10.1–11.6, best estimate about 10.6**.
  - About 83% of the water vapour is estimated to be removed as ice during transport through the tiger stripes.
  - Silica nanoparticles would not form above about pH 10.5, which leaves a tension with Hsu 2015 — [arXiv:2506.20937](https://arxiv.org/abs/2506.20937)
- Waite 2017 model inputs: chlorinity 0.1 molal; total dissolved carbonate 0.03 molal. Ocean H2 is about 10⁻⁷–10⁻⁴ mol/kg **[Model]** — [Waite 2017](https://sseh.uchicago.edu/doc/Waite_et_al_2017.pdf)

### Inferences
- In the model, pH changes hydrolysis rates (for example, HCN to formamide or formate), phosphate speciation and the methanogenesis affinity. FORMULA-OF-LIFE should treat pH as a scenario parameter with two branches, about 8.5 and about 10.6, not as a single measured value.

### Gaps
- No direct in-situ pH measurement exists. Ocean–plume fractionation (exsolution and condensation) is the main source of systematic uncertainty.

---

## Hydrothermal temperature, interior structure, tidal heating, ocean age and circulation times

### Takeaway
The seafloor probably hosts hydrothermal activity at **>90 °C** (from silica nanoparticles). The rocky core is porous (about 20–30%) and tidally heated (>10 GW), and could sustain this for tens of millions to billions of years. The ice shell averages about 18–26 km and is under 5–7 km at the south pole. The ocean is about 20–40+ km deep, with a mass of about 10¹⁹ kg. Total heat loss is about 54 GW (2025). Ocean age is disputed: about 100 Myr in one scenario, at least 1 Gyr in another. Seafloor-to-ice transport takes months to years.

### Cited Findings
- **Hsu et al. 2015, Nature 519:207.**
  - CDA stream particles are silica nanoparticles 2–8 nm in radius, indicating high-temperature (>90 °C) hydrothermal reactions **[M+Lab+model]**.
  - The reaction temperature must reach about 90 °C at pH 10.5, and more if the pH is lower.
  - The Sekine-led lab work reproduced the particle sizes; a companion Nature Communications paper (2015) lists conditions of ≥90 °C, salinity ≤4% and pH 8.5–10.5, and allows >50 °C in some scenarios. This is a secondary summary.
  - Sources: [Hsu et al. 2015, DOI 10.1038/nature14262](https://www.doi.org/10.1038/NATURE14262); [NASA release](https://www.nasa.gov/news-release/spacecraft-data-suggest-saturn-moons-ocean-may-harbor-hydrothermal-activity/)
- **Choblet et al. 2017, Nature Astronomy 1:841.**
  - Tidal friction in an unconsolidated, porous core gives **>10 GW** (abstract), up to about 30 GW in press materials, with core porosity of about 20–30%.
  - Hot spots form mostly at the poles.
  - Hydrothermal activity can be sustained for **tens of millions to billions of years**. Without core heating, ice-shell tidal heating alone would let the ocean freeze in about 30 Myr.
  - The entire ocean volume cycles through the core every **25–250 Myr** (NASA).
  - All values **[Model]**.
  - Sources: [Nature Astronomy abstract](https://www.nature.com/articles/s41550-017-0289-8); [ESA](https://www.esa.int/Science_Exploration/Space_Science/Cassini-Huygens/Heating_ocean_moon_Enceladus_for_billions_of_years); [NASA/JPL](https://www.nasa.gov/missions/cassini/powering-saturns-active-ocean-moon/)
- **Ice shell and ocean thickness (gravity, shape and libration inversions) [M+model]:**
  - Čadek et al. 2016: mean shell 18–22 km, under 5 km at the south pole — [ADS](https://ui.adsabs.harvard.edu/abs/2016GeoRL..43.5653C)
  - Van Hoolst et al. 2016: mean shell 14–26 km, ocean 21–67 km thick — [ADS](https://ui.adsabs.harvard.edu/abs/2016Icar..277..311V)
  - Beuthe et al. 2016: 29 ± 4 km at the equator, 7 ± 4 km at the south pole — [arXiv:1610.00548](https://arxiv.org/pdf/1610.00548)
- **Miles et al. 2025, Science Advances, DOI 10.1126/sciadv.adx4338** (Cassini CIRS, 2005 winter vs 2015 summer):
  - Endogenic heat flux at the north pole is 46 ± 4 mW/m², implying a local shell of 20–23 km **[M+model]**.
  - Global conductive loss is about 35 GW; adding the south polar terrain gives about **54 GW total**, matching the predicted tidal input of 50–55 GW. The south polar terrain alone was previously estimated at 5–19 GW.
  - Sources: [PubMed](https://pubmed.ncbi.nlm.nih.gov/41202129/); [Oxford release](https://www.ox.ac.uk/news/2025-11-10-saturn-s-icy-moon-may-host-stable-ocean-fit-life-new-study-finds); [EPSC-DPS 2025 abstract](https://meetingorganizer.copernicus.org/EPSC-DPS2025/EPSC-DPS2025-1620.html)
- Ocean mass is about 10¹⁹ kg (used by Waite 2017). H2 residence time in the ocean is **<1 Myr**, so the ocean is not a long-term H2 reservoir and H2 needs continuous production — [Waite 2017](https://sseh.uchicago.edu/doc/Waite_et_al_2017.pdf)
- **Ocean age (disputed) [Model]:**
  - Ćuk, Dones & Nesvorný 2016 (ApJ): the moons inside Titan are not primordial. This is often summarised as Rhea and the inner moons being possibly only about 100 Myr old; the 100 Myr figure is a secondary characterisation — [arXiv:1603.07071](https://arxiv.org/abs/1603.07071); [ScienceDaily](https://www.sciencedaily.com/releases/2016/03/160328094702.htm)
  - Neveu & Rhoden 2019: the preferred simulation has an ocean about 1 Gyr old; the authors note caveats from a single run — [LiveScience](https://www.livescience.com/65855-enceladus-billion-year-old-ocean.html)
- **Seafloor-to-ice transport [Model]:**
  - Schoenfeld et al. 2023 (Communications Earth & Environment): several months, a lower bound — [Nature](https://www.nature.com/articles/s43247-023-00674-z)
  - Silica-nanoparticle (Hsu 2015) constraint: at most a few years.
  - Zeng & Jansen 2021 (MITgcm): their circulation timescale is inconsistent with the several-year estimate unless salinity is higher or the nanoparticle data are reinterpreted — [arXiv:2101.10530](https://arxiv.org/abs/2101.10530)

### Inferences
- Lifetimes on different scales, for the τ terms: H2 < 1 Myr; ocean water through the core 25–250 Myr; seafloor-to-surface transport months to years; grain time from vent to space minutes to hours (see the plume section).
- The site temperature for vent chemistry is at least about 50–90 °C, probably higher at depth. The lab analogues used 80–150 °C.

### Gaps
- Vent fluid temperatures and flow rates have not been measured directly. The number, size and distribution of vent sites are unknown. Core porosity and permeability are model parameters.
- The ocean's age is unresolved: about 100 Myr or more than 1 Gyr, a factor of about 10 that matters directly for an origin-rate integral ∫σ dt.

---

## Plume mass flux, escape fraction, E ring lifetimes and delivery to other moons

### Takeaway
Water vapour leaves at about 200–300 kg/s; this is fairly constant over the orbit and stable over about 15 years. Solids leave at about 50 kg/s, possibly up to 10× lower. About 9% of the solids escape to the E ring, and these are depleted in salt-rich ocean-spray grains. About 70% of the vapour escapes the Enceladus torus into the wider Saturn system. Published E-ring grain lifetimes conflict, from about 8 years to 50–400 years. The material coats Tethys, Dione and Rhea on their leading hemispheres and Mimas on its trailing hemisphere, raising their albedos to near or above 1. No delivery rate (kg/s) to any specific moon was found.

### Cited Findings
- **Water vapour flux [M+model]:**
  - UVIS occultations give 180–250 kg/s (Tian 2007; Hansen 2011, 2017) — [Hedman et al. 2018, arXiv:1801.01567](https://arxiv.org/abs/1801.01567)
  - In-situ estimates (INMS, magnetometer) give about 200–1000 kg/s and vary by about a factor of 2 between flybys — [Hedman et al. 2018](https://arxiv.org/abs/1801.01567)
  - Hansen et al. 2020: UVIS shows a constant vapour flux through the orbit — [Denny et al. 2024, arXiv:2405.07428](https://arxiv.org/html/2405.07428v1)
  - Denny et al. 2024 (VIMS): no systematic orbital-phase variation; 2005–2007 values are about 3σ higher than 2011–2012 (marginal) — [arXiv:2405.07428](https://arxiv.org/html/2405.07428v1)
- **JWST (Villanueva et al. 2023, Nature Astronomy):** about 300 kg/s, similar to Cassini's value about 15 years earlier — [arXiv:2305.18678](https://arxiv.org/abs/2305.18678); [Nature Astronomy](https://www.nature.com/articles/s41550-023-02009-6)
  - NASA states that about 30% of the water stays in the Enceladus torus and about 70% escapes to supply the rest of the Saturn system — [NASA](https://www.nasa.gov/solar-system/webb-maps-surprisingly-large-plume-jetting-from-saturns-moon-enceladus). This split comes from the press summary and was not checked in the paper body.
- Plume is 96–99% water vapour by composition (Postberg 2018, cited in Denny 2024). Vent interior temperature is 197 ± 20 K (Goguen 2013) — [arXiv:2405.07428](https://arxiv.org/html/2405.07428v1)
- **Solid particle flux [M+model]:**
  - Ingersoll & Ewald 2011 (Icarus 216:492), from the 2006 ISS high-phase eclipse mosaic: 51 ± 18 kg/s; plume solid mass (1.45 ± 0.5)×10⁵ kg; E-ring mass (12 ± 5.5)×10⁸ kg; **about 9% of the particles escape**; E-ring lifetime **about 8 yr** — [Caltech record](https://authors.library.caltech.edu/28691)
  - Gao et al. 2016: with aggregate particles the solid mass could be several times lower. CDA results reported in a 2015 meeting talk suggest a mass about 10× lower than Ingersoll & Ewald — [arXiv:1506.00713](https://arxiv.org/abs/1506.00713)
- Dust-to-gas mass ratio: about 1–10% from Cassini's radio and plasma wave instrument (RPWS); about 20% at E7 including nanograins (Dong 2015). The ratio is about 10× higher over the Baghdad and Damascus fissures than over Alexandria and Cairo — [Hedman et al. 2018](https://arxiv.org/abs/1801.01567)
- **Kempf, Beckmann & Schmidt 2010, Icarus 206:446:**
  - Most grains fall back within about two orbits.
  - Grains larger than 0.7 µm reach the E ring only if launched well above the escape speed, which NASA states as 207 m/s.
  - Escaping grains survive in the E ring for an estimated **50–400 years**.
  - Surface deposition is about 0.5 mm/yr near the south polar vents.
  - Source: [NASA summary](https://science.nasa.gov/missions/cassini/how-a-celestial-snowblower-runs-a-ring-around-saturn)
- Juhász & Horányi 2002: sputtering lifetime **under 50 yr** for any initial grain size, shorter for small grains. Grains migrate outward toward Titan — [Hsu 2016 presentation](https://solarsystem.nasa.gov/system/downloadable_items/2263_2016-January-hsu-presentation.pdf). Part of the E-ring dust stalls between Dione and Rhea — [EPSC 2021 abstract](https://meetingorganizer.copernicus.org/EPSC2021/EPSC2021-146.html)
- Postberg 2011: salt-rich grains are over 99% of the ejected solid mass but are **depleted in the escaping E-ring population**. The E ring therefore preferentially exports salt-poor grains formed from vapour condensation — [EPSC-DPS 2011](https://meetingorganizer.copernicus.org/EPSC-DPS2011/EPSC-DPS2011-642.pdf)
- **Verbiscer et al. 2007, Science 315:815:** HST observations at opposition (Jan 2005) show mean geometric albedos of E-ring moons near or above 1. This is attributed to coating by Enceladus ice ("cosmic graffiti"); impact speeds exceed 22,000 mph (about 10 km/s) — [ADS](https://ui.adsabs.harvard.edu/abs/2007Sci...315..815V/abstract); [Spaceflight Now](https://spaceflightnow.com/news/n0702/08graffiti)
- **Schenk et al. 2011, Icarus 211:740–757:** 1 km/pixel colour maps. E-ring grains hit the leading hemispheres of Tethys, Dione and Rhea and, because Mimas orbits inside Enceladus, probably the trailing hemisphere of Mimas. Enceladus's own colour pattern is dominated by plume redeposition — [Schenk et al. 2011 PDF](https://www.astro.umd.edu/~dphamil/research/reprints/SchHamJoh11.pdf)
- Vent-to-space time: E5 grains sampled about 21 km above the surface were "just minutes old" — [JPL](https://www.jpl.nasa.gov/news/nasa-cassini-study-finds-organics-fresh-from-ocean-of-enceladus/)

### Inferences
- Escaping solids: 9% × 51 kg/s ≈ 4.6 kg/s, or about 0.5 kg/s if the CDA-based 10× lower mass is right. That is about 1.5×10⁸ or 1.5×10⁷ kg/yr. This is the maximum solid "influx channel" to the other moons; it is salt-poor and organic content per grain varies.
- Vapour export: 0.7 × 300 kg/s ≈ 210 kg/s escapes to the system (inference from the NASA percentage).
- Ocean turnover by plume export: 10¹⁹ kg divided by 200–300 kg/s (6.3×10⁹–9.5×10⁹ kg/yr) gives about **1.0–1.6 Gyr**. As a loss lifetime for dissolved, non-volatile ocean solutes, plume export is slow compared with core cycling (25–250 Myr). For dissolved gases it is fast (H2 < 1 Myr). These are inferences, not published values.
- Only a small fraction of plume material reaches the other moons, as grains at about 10 km/s. Organics would likely be heavily processed on impact and by sputtering. Model the "influx elsewhere" term as strongly lossy.

### Gaps
- No deposition rate (kg/s or mm/Myr) onto Mimas, Tethys or Dione was found.
- E-ring lifetimes conflict (about 8 yr, under 50 yr, 50–400 yr), so they should be treated as uncertain by about 1.5 orders of magnitude.
- Hansen 2006/2011/2020 papers were not fetched directly; flux ranges come from secondary summaries (Hedman 2018, Denny 2024).
- Organic content of the escaping E-ring flux (kg C/s) has not been quantified.

---

## Energy (Gibbs free energy for methanogenesis), carbon and nitrogen inventories, biomass estimates

### Takeaway
Waite 2017 finds a strong thermodynamic drive for methanogenesis, with an apparent affinity of about 50–120 kJ per mol CH4 at pH 9–11 (±10 kJ/mol). Bayesian ecological modelling (Affholder 2021) finds the observed CH4 hard to explain abiotically and compatible with hydrogenotrophic methanogens. Any biosphere would be tiny: under about 10 t C (Affholder 2022). A 2026 preprint offers fermentation-driven alternatives. Biomass estimates range over many orders of magnitude.

### Cited Findings
- **Waite 2017:** apparent affinity for CO2 + 4H2 → CH4 + 2H2O is **about 50–120 kJ per mol CH4** for pH about 9–11, with about ±10 kJ/mol uncertainty from input ranges. It stays positive unless pH exceeds 12. The nominal model uses CH4/CO2 = 0.4, chlorinity 0.1 molal and dissolved inorganic carbon 0.03 molal **[Model]** — [Waite 2017](https://sseh.uchicago.edu/doc/Waite_et_al_2017.pdf)
- **H2 source budgets (Waite 2017) [Model]:**
  - Possible organic pyrolysis yield is about 3.5×10¹⁹ mol H2.
  - Possible mineral oxidation (Mg-Si-Fe-S-O-H system) is about 2×10²⁰ mol.
  - Sustaining the observed release for 4.56 Gyr would need 6×10¹⁸–2×10¹⁹ mol.
  - Source: [Waite 2017](https://sseh.uchicago.edu/doc/Waite_et_al_2017.pdf)
- **Nitrogen and carbon in the ocean [Model]** (Fifer 2022): NH4⁺ 10⁻²–10⁻¹ molal; dissolved gases (CO2, H2) about 10⁻⁵–10⁻³ molal. Bulk ammonium and total inorganic carbon are at comet-like levels — [Fifer 2022](https://doi.org/10.3847/PSJ/ac7a9f)
- Postberg 2023's experiments used 0.5 M ΣNH3, which they call "a plausible concentration for Enceladus's ocean" **[Lab assumption]** — [Postberg 2023 PDF](https://www.geo.fu-berlin.de/en/geol/fachrichtungen/planet/projects/habitat_oasis/_layout/Postberg_2023_Nature618_Phosphates_Enceladus.pdf)
- **Affholder et al. 2021, Nature Astronomy 5:805–814:** a Bayesian comparison of H2 and CH4 escape rates. Abiotic serpentinization-based CH4 alone is insufficient to explain the observed CH4. Hydrogenotrophic methanogenesis can explain it, and would consume H2 only slightly. The authors explicitly do not conclude that life exists **[Model]** — [HAL PDF](https://hal.sorbonne-universite.fr/hal-03384808/document); DOI [10.1038/s41550-021-01372-6](https://link.springer.com/article/10.1038/s41550-021-01372-6); [UArizona release](https://news.arizona.edu/news/methane-plumes-saturns-moon-enceladus-possible-signs-life)
- **Affholder et al. 2022, PSJ 3:270:** a hypothetical methanogenic biosphere at the vents would be **small (<10 tons of carbon)**, described in press as "a single whale". Measurable cells or organics could still reach the plume; the analysis assumes cells survive transport **[Model]** — [UArizona record](https://experts.arizona.edu/en/publications/putative-methanogenic-biosphere-in-enceladuss-deep-ocean-biomass-/); DOI 10.3847/PSJ/aca275
- **Steel et al. 2017 (Astrobiology), as reported by a 2021 review:** about 10⁹ cells/mL at the vents. This assumes 10% of energy is carried by hydrothermal flow, Lost City-like H2 (7.8 mM), and full conversion of H2 to biomass. The same review cites Porco et al. at about 10⁵ cells/mL (scaling from geothermal flux). Its own estimate is 10¹⁰–10¹¹ cells/cm³ **[Model, secondary]** — [Life 2021 review, MDPI](https://www.mdpi.com/2075-1729/11/11/1182)
- **Nasreldine, Affholder, Molares Moncayo, Ferrière & Guyot, arXiv:2610.13434 (Oct 2026, preprint, not peer-reviewed):**
  - Fermenter-plus-methanogen communities (glycine standing in for organics) can match Cassini-derived H2 and CH4 flux intervals even with limited serpentinization; Bayesian comparison favours communities with acetoclastic methanogens.
  - The authors suggest searching the plume for acetate and ammonium and measuring δ¹³C of CH4.
  - Source: [arXiv:2610.13434](https://arxiv.org/abs/2610.13434)

### Inferences
- Upper bound on chemical power, if all released H2 were used for methanogenesis: (1–5×10⁹ mol H2/yr ÷ 4) × (50–120 kJ/mol CH4) ≈ 1.3×10¹³–1.5×10¹⁴ J/yr, or **about 0.4–5 MW**. This is my calculation from the Waite numbers. It is 4–5 orders of magnitude below the about 54 GW total heat flow, so chemical (not thermal) energy is the tight budget for any r (production rate) term.
- Model mapping: the H2 release rate is a measured lower bound on the H2 flux reaching the ocean surface. It is the natural proxy for "supply J" of usable free energy.

### Gaps
- Steel 2017 was not accessed directly.
- The cells/mL figures are mutually inconsistent across 5+ orders of magnitude and depend entirely on assumptions.
- Whether the plume's CH4 is biotic or abiotic is unresolved: there are no carbon-isotope data.
- No measurement of total nitrogen or total organic carbon in the ocean exists.

---

## Laboratory experiments under Enceladus-like conditions

### Takeaway
- A methanogen (*Methanothermococcus okinawensis*) grows and makes CH4 under plume-relevant gas mixtures, including inhibitors, at up to 50 bar.
- Alkaline hydrothermal and freeze cycles make amino acids from HCN and NH3.
- Peptides form in alkaline, olivine-bearing, thermally cycled conditions.
- Hydrothermally processed peptides have recognisable CDA-like spectral fingerprints.
- Phosphate dissolves to mM levels from chondrite in carbonate fluid.

### Cited Findings
- **Taubner et al. 2018, Nature Communications 9:748** (DOI [10.1038/s41467-018-02876-y](https://doi.org/10.1038/s41467-018-02876-y)):
  - Three thermophilic methanogens were tested; *M. okinawensis* was chosen for reproducible growth.
  - It grew in the presence of plume-relevant compounds (putative inhibitors), with **up to 72% CO2-to-CH4 conversion at 50 bar**.
  - **No** CH4 production was seen at 90 bar on H2/CO2 alone.
  - Serpentinization may produce enough H2. Some plume CH4 "might, in principle", be produced biologically **[Lab]**.
  - Sources: [Springer](https://link.springer.com/article/10.1038/s41467-018-02876-y); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5829080)
- **Postberg et al. 2023 hydrothermal phosphate experiments:** CM2 chondrite, 150 °C, Na-carbonate fluids (ΣCO2 0.2 and 1.0 M) with 0.5 M ΣNH3. Phosphate-rich fluids are "an inevitable outcome" of alkaline, carbonate-rich water reacting with chondritic rock **[Lab]** — [Postberg 2023 PDF](https://www.geo.fu-berlin.de/en/geol/fachrichtungen/planet/projects/habitat_oasis/_layout/Postberg_2023_Nature618_Phosphates_Enceladus.pdf)
- **Craddock, Sekine, Khawaja et al. (ELSI 2025; reported in Jan 2026):** high-pressure reactor runs at up to 150 °C (hydrothermal) and −40 °C (freezing) with HCN and NH3. Products: amino acids, aldehydes, carboxylic acids, amines and nitriles; glycine forms on freezing. CDA spectra seem to lack these amino-acid signals, and the macromolecular organics were not reproduced **[Lab]** — [ELSI](https://www.elsi.jp/en/news_events/highlights/2025/origins_organic_molecules_enceladus/); [EarthSky](https://earthsky.org/space/enceladus-ocean-organics-cassini-astrobiology/)
- **Takahagi et al. 2019 (ELSI):** at high pressure, pH > 10, with thermal cycling between 30 and 100 °C, 28 dipeptides formed from 6 amino acids. Yields dropped sharply without rock, implying olivine supports polymerization **[Lab]** — [ELSI highlight](https://wpi.elsi.jp/en/news_events/highlights/2020/20200326_kfujishima.html). Details come from a search summary; the original article was not opened.
- **Khawaja et al. 2024, Phil. Trans. R. Soc. A, DOI 10.1098/rsta.2023.0201:** the tripeptide triglycine (GGG) was processed hydrothermally at 80–150 °C and 80–130 bar. The LILBID analogue gives spectra "very similar" to CDA, offering a spectral fingerprint. Matching it in Cassini data is still pending **[Lab]** — [Universe Today](https://www.universetoday.com/articles/linking-organic-molecules-to-hydrothermal-vents-on-enceladus)
- **Hsu/Sekine 2015:** hydrothermal experiments reproduced 2–8 nm silica nanoparticles at ≥90 °C and pH 8.5–10.5 **[Lab]** — [NASA release](https://www.nasa.gov/news-release/spacecraft-data-suggest-saturn-moons-ocean-may-harbor-hydrothermal-activity/)

### Inferences
- The lab results support plausible routes for **production of monomers (amino acids) and short oligomers (dipeptides)** under Enceladus-like vent conditions. None demonstrates self-replication, so the fidelity q and replication rate r in R = r·q·τ have no Enceladus-specific lab constraint.

### Gaps
- No experiment was found on nucleobase formation or stability under Enceladus conditions.
- Not found: measured hydrolysis half-lives of amino acids or peptides at Enceladus pH and temperature. These would be the τ of monomers and oligomers.
- The Craddock et al. paper's journal and DOI were not retrieved.

---

## Planned missions and what they would measure

### Takeaway
ESA's L4 large mission (Voyage 2050) has chosen Enceladus as its target: an orbiter that tours the moons and samples the plume, plus a lander. Launch is planned for about 2042, and the November 2025 ministerial council (CM25) raised the science budget. NASA's Enceladus Orbilander is a decadal-survey concept: launch no earlier than 2038, arrival at least 2050, about $2.5B, with a life-detection payload. Neither is formally adopted or funded for flight as of these sources.

### Cited Findings
- **ESA L4:**
  - In 2024 the L4 Expert Committee recommended Enceladus: a lander near the south polar region plus an orbiter able to sample the plume. The lander would run on batteries for at least two weeks — [EPSC-DPS 2025 abstract](https://meetingorganizer.copernicus.org/EPSC-DPS2025/EPSC-DPS2025-1307.html); [ESA: Enceladus top target](https://www.esa.int/articles/saturn-s-moon-enceladus-top-target-for-esa)
  - ESA's CM25 page lists the mission as "under study", with launch planned for **2042** on two Ariane 6 rockets and assembly in orbit.
  - Science questions: ocean composition and its interaction with the core; prebiotic molecules or signs of life in plume or surface material; how radiation and tides affect habitability. Planned measurements are plume sampling and surface in-situ measurements — [ESA CM25 L4 page](https://www.science.esa.int/web/cm25/l4-to-enceladus)
  - The CM25 outcome (26–27 Nov 2025) gives the science programme +3.5% per year above inflation through 2028, €3,787M over five years, with the L4 Enceladus mission as a headline item. Instruments and technology still need development — [ESA, 10 Dec 2025](https://www.esa.int/Science_Exploration/Space_Science/Funding_boost_unlocks_future_space_science_programme)
  - A 2026 EPSC strawman payload abstract states it does not reflect any down-selection — [EPSC 2026 abstract](https://meetingorganizer.copernicus.org/EPSC2026/EPSC2026-499.html)
- **NASA Enceladus Orbilander (MacKenzie et al. 2021, PSJ 2:77, DOI 10.3847/PSJ/abe4da):**
  - A single spacecraft that orbits, then lands; about 1.5 yr in orbit (plume sampling, landing-site reconnaissance) and about 2 yr landed.
  - Life Detection Suite targets include amino-acid characterisation, lipid characterisation and a pathway-complexity index.
  - Source: [ADS](https://ui.adsabs.harvard.edu/abs/2021PSJ.....2...77M)
- The Planetary Society (Oct 2020) adds:
  - launch no earlier than 2038 and arrival at least 2050;
  - about 200 days in orbit (this conflicts with the 1.5 yr in the 2021 PSJ version);
  - up to 1.5 yr landed;
  - mass spectrometers, microscope, DNA sequencer and seismometer, targeting amino acids, lipids and cells;
  - about $2.5B.
  - Source: [Planetary Society](https://planetary.org/articles/meet-orbilander-enceladus-mission)
- Affholder 2022 discusses the plume sample needed to capture cells from a <10 t C biosphere. One secondary source cites about 0.1 mL, needing more than 100 flybys or a lander; the excerpt is truncated and unverified — [UArizona release](https://news.arizona.edu/story/what-it-would-take-discover-life-saturns-icy-moon-enceladus)

### Inferences
- Both missions would measure what is currently missing for FORMULA-OF-LIFE:
  - amino-acid identity and chirality, which needs resolution better than INMS's 1 u (Peter 2024 SI);
  - lipids and cell counts, which would bear on r and the presence of units;
  - carbon isotopes of CH4;
  - possibly ocean pH, through better measurements of salt and phosphate speciation.

### Gaps
- No confirmed official L4 adoption date or final payload was found; a pre-CM25 Belgian briefing gave a 2034 adoption target.
- Orbilander's current status after the decadal survey (2023–2032) was not verified in these sources. Its ranking as the second-priority flagship is recalled from memory, not sourced here.

---

## Objective: Enceladus parameter table and open or disputed points (for the FORMULA-OF-LIFE scenario)

### Takeaway
The table lists the measured and model-derived quantities that can feed J (supply), τ (lifetime/loss), plume export (loss), E-ring influx elsewhere, and σ = F·π. Nothing constrains the replication terms r and q. Every replication or biomass number is model-only.

### Cited Findings

**Parameter table**

| # | Quantity | Value (uncertainty) | Type | Method / instrument | Source |
|---|---|---|---|---|---|
| 1 | Plume H2O (gas) | 96–99%; 95.9 ± 0.3% | M | INMS E21; INMS E14/E17/E18 reanalysis | [Waite 2017](https://doi.org/10.1126/science.aai8703); [Peter 2024](https://doi.org/10.1038/s41550-023-02160-0) |
| 2 | H2 | 0.4–1.4% (0.9% nominal) | M | INMS OSNB, E21 | [Waite 2017](https://sseh.uchicago.edu/doc/Waite_et_al_2017.pdf) |
| 3 | CO2 | 0.3–0.8%; 0.45 ± 0.04% | M | INMS | Waite 2017; [Peter (arXiv)](https://arxiv.org/abs/2301.05259) |
| 4 | CH4 | 0.1–0.3%; 0.11 ± 0.02% | M | INMS | Waite 2017; Peter 2024 |
| 5 | NH3 | 0.4–1.3% (Waite) vs 1.8 ± 0.1% (Peter); **conflict** | M | INMS | Waite 2017; Peter 2024 |
| 6 | HCN | 0.11 ± 0.02% | M + statistical model | INMS reanalysis | [Peter 2024](https://arxiv.org/abs/2301.05259) |
| 7 | C2H2 / C3H6 / C2H6 | 0.023 ± 0.005% / 0.004 ± 0.002% / 0.013 ± 0.010% (C2H6 "strong" only) | M + statistical model | INMS | Peter 2024 |
| 8 | O2, CH3OH, H2S, PH3, CH5N | < 0.008%, < 0.005%, < 0.003%, < 0.002%, < 0.003% (upper limits) | M (limits) | INMS | Peter 2024 |
| 9 | H2/CH4; H2/(CH4+CO2); CH4/CO2 | about 1–14; about 0.4–3.5; about 0.4 | M | INMS | Waite 2017 |
| 10 | H2 release rate | 1–5 × 10⁹ mol/yr | M+model | INMS × vapour flux 200 kg/s | Waite 2017 |
| 11 | ΔG (affinity) of methanogenesis | 50–120 kJ/mol CH4 (± about 10) at pH 9–11 | Model | thermodynamics from plume ratios | Waite 2017 |
| 12 | Ocean H2 concentration | 10⁻⁷–10⁻⁴ mol/kg; residence < 1 Myr | Model | geochemical model | Waite 2017 |
| 13 | Ocean salts | 0.5–2.0 wt% (about 0.07–0.30 M): NaCl, NaHCO3, Na2CO3, KCl | M+model | CDA Type 3 grains (107 co-added) | Postberg 2009, via [Postberg 2023](https://doi.org/10.1038/s41586-023-05987-9) |
| 14 | Salt-rich share of ejected solid mass | > 99% (depleted in E ring) | M+model | CDA | [Postberg 2011](https://doi.org/10.1038/nature10175) |
| 15 | Ocean orthophosphate | 0.8–21 mM (≥ 0.3 mM conservative); at least 100× Earth's ocean | M+Lab-calibrated | CDA (9/345 grains) + LILBID | [Postberg 2023](https://www.nature.com/articles/s41586-023-05987-9) |
| 16 | Macromolecular organics | cations > 200 u; organic film on the water table proposed | M | CDA HMOC spectra | [Postberg 2018](https://doi.org/10.1038/s41586-018-0246-4) |
| 17 | Low-mass N-, O-bearing, aromatic organics | detected (amines, carbonyls, aromatics inferred); per-grain up to about tens of mmol | M+model | CDA Type 2 | [Khawaja 2019](https://doi.org/10.1093/mnras/stz2280) |
| 18 | Fresh-grain organics | esters, ethers, alkenes, aromatic, N-, O-bearing; grains minutes old; 18 km/s | M | CDA, E5 (2008) | [Khawaja 2025](https://doi.org/10.1038/s41550-025-02655-y) |
| 19 | Amino acids / nucleobases | **not detected**; glycine not separable from C2H7NO with INMS | — | INMS SI analysis | [Peter 2024 SI](https://arxiv.org/abs/2301.05259) |
| 20 | Ocean pH | 8.5–9 (Glein & Waite 2020); 7.95–9.05 (Fifer 2022); 10.1–11.6, best 10.6 (Glein & Truong 2025); 10.8–13.5 (Glein 2015); **disputed** | Model | carbonate/CO2, gas fractionation, phosphate speciation | [Fifer 2022](https://doi.org/10.3847/PSJ/ac7a9f); [Glein & Truong 2025](https://arxiv.org/abs/2506.20937) |
| 21 | Dissolved CO2 activity | 10^−4.6 – 10^−3.2 | Model | INMS + CDA | [Glein & Waite 2020](https://doaj.org/article/dc1e031191ed45ceb84155f6e19bef9f) |
| 22 | NH4⁺ (ocean) | 10⁻²–10⁻¹ molal | Model | plume fractionation model | Fifer 2022 |
| 23 | Hydrothermal temperature | > 90 °C (at pH 10.5; higher if pH is lower); some lab scenarios > 50 °C | M+Lab+model | CDA silica nanoparticles 2–8 nm radius | [Hsu 2015](https://doi.org/10.1038/nature14262) |
| 24 | Vent-region salinity | ≤ about 4% | Lab+model | silica stability | Hsu 2015 / Sekine 2015 (secondary) |
| 25 | Ice shell mean thickness | 18–22 km (Čadek); 14–26 km (Van Hoolst); north pole 20–23 km (Miles 2025) | M+model | gravity, shape, libration; CIRS heat flow | [Čadek 2016](https://ui.adsabs.harvard.edu/abs/2016GeoRL..43.5653C); [Van Hoolst 2016](https://ui.adsabs.harvard.edu/abs/2016Icar..277..311V); [Miles 2025](https://pubmed.ncbi.nlm.nih.gov/41202129/) |
| 26 | Ice shell at south pole | < 5 km (Čadek); 7 ± 4 km (Beuthe) | M+model | gravity, shape | Čadek 2016; [Beuthe 2016](https://arxiv.org/pdf/1610.00548) |
| 27 | Ocean thickness | 21–67 km (libration) | M+model | libration | Van Hoolst 2016 |
| 28 | Ocean mass | about 10¹⁹ kg | Model | interior structure | Waite 2017 (ref. 27 therein) |
| 29 | Core porosity | about 20–30% | Model | tidal-heating model | [Choblet 2017](https://www.nature.com/articles/s41550-017-0289-8) |
| 30 | Core tidal heating | > 10 GW (abstract); up to about 30 GW (press) | Model | numerical model | Choblet 2017; [ESA](https://www.esa.int/Science_Exploration/Space_Science/Cassini-Huygens/Heating_ocean_moon_Enceladus_for_billions_of_years) |
| 31 | Total heat loss | about 54 GW (35 GW conductive + south polar terrain 5–19 GW); north pole 46 ± 4 mW/m² | M+model | Cassini CIRS | [Miles 2025](https://www.ox.ac.uk/news/2025-11-10-saturn-s-icy-moon-may-host-stable-ocean-fit-life-new-study-finds) |
| 32 | Ocean cycling through core | every 25–250 Myr | Model | Choblet 2017 | [NASA](https://www.nasa.gov/missions/cassini/powering-saturns-active-ocean-moon/) |
| 33 | Hydrothermal activity duration | tens of Myr to Gyr | Model | Choblet 2017 | ESA |
| 34 | Ocean age | about 100 Myr (Ćuk 2016) vs about 1 Gyr (Neveu & Rhoden 2019); **disputed** | Model | orbital dynamics; thermal-orbital | [Ćuk 2016](https://arxiv.org/abs/1603.07071); [LiveScience](https://www.livescience.com/65855-enceladus-billion-year-old-ocean.html) |
| 35 | Seafloor-to-ice transport | months (lower bound) to several years; some circulation models are longer | Model (+ M nanoparticle sizes) | ocean models | [Schoenfeld 2023](https://www.nature.com/articles/s43247-023-00674-z); [Zeng & Jansen 2021](https://arxiv.org/abs/2101.10530) |
| 36 | Vent-to-space grain age | minutes (E5 grains at about 21 km altitude) | M | CDA E5 | [JPL 2025](https://www.jpl.nasa.gov/news/nasa-cassini-study-finds-organics-fresh-from-ocean-of-enceladus/) |
| 37 | Water vapour flux | 180–250 kg/s (UVIS); 200–1000 kg/s (in situ); about 300 kg/s (JWST 2022–23); no orbital-phase dependence | M+model | UVIS, INMS, MAG, VIMS, JWST NIRSpec | [Hedman 2018](https://arxiv.org/abs/1801.01567); [Villanueva 2023](https://arxiv.org/abs/2305.18678); [Denny 2024](https://arxiv.org/html/2405.07428v1) |
| 38 | Vapour escaping the torus | about 70% (30% stays in the torus) | M+model | JWST + model | [NASA](https://www.nasa.gov/solar-system/webb-maps-surprisingly-large-plume-jetting-from-saturns-moon-enceladus) |
| 39 | Solid particle flux | 51 ± 18 kg/s; possibly about 10× lower (CDA; aggregate models) | M+model | ISS high-phase imaging | [Ingersoll & Ewald 2011](https://authors.library.caltech.edu/28691); [Gao 2016](https://arxiv.org/abs/1506.00713) |
| 40 | Solids escaping to E ring | about 9% | M+model | ISS + E-ring mass | Ingersoll & Ewald 2011 |
| 41 | Dust/gas mass ratio | about 1–10% (RPWS); about 20% incl. nanograins (E7); varies 10× between fissures | M+model | VIMS/UVIS/RPWS | Hedman 2018 |
| 42 | E-ring grain lifetime | about 8 yr (IE11); < 50 yr (Juhász & Horányi 2002); 50–400 yr (Kempf 2010); **conflicting** | Model | dynamics, sputtering | [Caltech](https://authors.library.caltech.edu/28691); [NASA/Kempf](https://science.nasa.gov/missions/cassini/how-a-celestial-snowblower-runs-a-ring-around-saturn) |
| 43 | Escape speed threshold; size threshold | 207 m/s (as stated); grains > 0.7 µm need a much faster launch | M+model | CDA dynamics | Kempf 2010 (NASA summary) |
| 44 | South-pole surface deposition | about 0.5 mm/yr | Model | plume fallback | Kempf 2010 (NASA summary) |
| 45 | Coating of other moons | geometric albedos near or above 1; leading hemisphere of Tethys, Dione, Rhea; trailing hemisphere of Mimas | M | HST opposition photometry; Cassini ISS colour maps | [Verbiscer 2007](https://ui.adsabs.harvard.edu/abs/2007Sci...315..815V/abstract); [Schenk 2011](https://www.astro.umd.edu/~dphamil/research/reprints/SchHamJoh11.pdf) |
| 46 | Methanogen lab growth | *M. okinawensis*: up to 72% CO2 to CH4 at 50 bar with inhibitors; none at 90 bar on H2/CO2 alone | Lab | batch cultures | [Taubner 2018](https://doi.org/10.1038/s41467-018-02876-y) |
| 47 | Probability that observed CH4 needs biology | abiotic insufficient; methanogenesis compatible (Bayesian) | Model | ecological + thermodynamic | [Affholder 2021](https://doi.org/10.1038/s41550-021-01372-6) |
| 48 | Biomass (hypothetical) | < 10 t C (Affholder 2022); 10⁵–10¹¹ cells/mL in other models | Model | ecological models | [Affholder 2022](https://experts.arizona.edu/en/publications/putative-methanogenic-biosphere-in-enceladuss-deep-ocean-biomass-/); [Life 2021](https://www.mdpi.com/2075-1729/11/11/1182) |

**Open or disputed points**
1. **Ocean pH:** about 8–9 or about 10.6. All model-derived; the two groups conflict (Glein & Waite 2020; Fifer 2022 vs Glein & Truong 2025). Both carry tension with silica-nanoparticle stability (pH < 10.5) — [arXiv:2506.20937](https://arxiv.org/abs/2506.20937); [Fifer 2022](https://doi.org/10.3847/PSJ/ac7a9f)
2. **NH3 abundance:** 0.4–1.3% (Waite 2017) vs 1.8 ± 0.1% (Peter 2024). The minor-species identifications rest on statistical model selection with 1 u resolution — [arXiv:2301.05259](https://arxiv.org/abs/2301.05259)
3. **Source of CH4:** abiotic or biotic (hydrogenotrophic, or fermentation plus acetoclastic per the Oct 2026 preprint). No isotopic data — [Affholder 2021](https://hal.sorbonne-universite.fr/hal-03384808/document); [arXiv:2610.13434](https://arxiv.org/abs/2610.13434)
4. **Amino acids:** not detected. Lab analogues predict them, but they seem absent in CDA spectra; masking in salt-rich grains has been proposed — [ELSI](https://www.elsi.jp/en/news_events/highlights/2025/origins_organic_molecules_enceladus/)
5. **Origin of the macromolecular organics:** hydrothermal synthesis, inherited primordial carbon, or catalysis. Lab work has not reproduced them — [ELSI](https://www.elsi.jp/en/news_events/highlights/2025/origins_organic_molecules_enceladus/)
6. **Ocean and moon age:** about 100 Myr (young moons) vs about 1 Gyr or more — [arXiv:1603.07071](https://arxiv.org/abs/1603.07071); [LiveScience](https://www.livescience.com/65855-enceladus-billion-year-old-ocean.html)
7. **Ocean transport timescale:** months vs several years vs longer in circulation models; the link between silica nanoparticles and seafloor hydrothermalism is questioned by some models — [Zeng & Jansen 2021](https://arxiv.org/abs/2101.10530); [Schoenfeld 2023](https://www.nature.com/articles/s43247-023-00674-z)
8. **Solid plume mass flux:** 51 ± 18 kg/s, or about 10× lower — [Gao 2016](https://arxiv.org/abs/1506.00713)
9. **E-ring grain lifetime:** about 8 yr, under 50 yr, or 50–400 yr — see table rows 42–43.
10. **Vapour flux:** about 200 kg/s (UVIS, JWST about 300) vs up to about 1000 kg/s (some in-situ), with a possible slight decline 2005–2012 — [Hedman 2018](https://arxiv.org/abs/1801.01567); [Denny 2024](https://arxiv.org/html/2405.07428v1)
11. **Biomass and cell densities:** span about 6 orders of magnitude, all assumption-driven — [Life 2021](https://www.mdpi.com/2075-1729/11/11/1182)

### Inferences

**Suggested mapping to the FORMULA-OF-LIFE terms (my inference, not from sources):**

**Sites**
- Seafloor hydrothermal vents at about 90–150 °C or more, in a pH 8.5–10.6 ocean, with porous core water–rock interaction.

**Supply J (free energy and feedstock)**
- Energy:
  - H2 flux 1–5×10⁹ mol/yr;
  - affinity 50–120 kJ/mol CH4;
  - chemical power ≤ about 0.4–5 MW (my calculation).
- Feedstock in plume gas:
  - HCN about 0.1%;
  - NH3 about 1–2%;
  - CO2 about 0.3–0.8%.
- Ocean phosphate 0.8–21 mM.

**τ (loss lifetimes)**
- Dissolved H2: < 1 Myr.
- Ocean water through the core: 25–250 Myr.
- Export of non-volatile solutes by the plume: about 1–1.6 Gyr (my calculation from 10¹⁹ kg ÷ 200–300 kg/s).
- Seafloor-to-surface transport: months to years.
- Monomer and oligomer chemical lifetimes (hydrolysis) under Enceladus conditions: unmeasured, a gap.

**Plume export term**
- About 200–300 kg/s vapour and about 5–50 kg/s solids (ocean-spray grains carry salts, phosphate and organics), against an ocean of about 10¹⁹ kg.

**Influx elsewhere (E ring to other moons)**
- About 0.5–4.6 kg/s of solids escape, depleted in salt-rich grains. They impact at about 10 km/s. E-ring lifetimes are years to centuries.
- They coat the leading hemispheres of Tethys, Dione and Rhea and the trailing hemisphere of Mimas.
- Per-moon delivery rates are unmeasured.
- Any "already-organised material" arriving this way would be heavily degraded; treat transfer efficiency as ≪ 1.

**r, q, R = r·q·τ**
- Not constrained by any measurement. The only biology-adjacent quantities are model biomass (< 10 t C) and methanogen growth in the lab (Taubner 2018).

**σ = F·π**
- F (founder or precursor supply) can be anchored to HCN, NH3, phosphate and organic-class detections, plus lab yields.
- π (establishment probability) is entirely unconstrained.
- The time window ∫dt is uncertain by about 10× (ocean age).

### Gaps

**Not measured at Enceladus (explicit list)**
- In-situ ocean pH.
- Ocean temperature at vents.
- Vent fluxes and number of vent sites.
- Organic carbon concentration (DOC) and nitrogen inventory in the ocean.
- Concentrations of any specific organic molecule in the ocean.
- Amino acids, nucleobases, sugars, lipids.
- Chirality.
- Carbon and hydrogen isotopes of CH4.
- Sulfur species (H2S is an upper limit only).
- Fe and other redox-active metals in the ocean.
- Oxidant flux from the surface into the ocean.
- Monomer and polymer hydrolysis lifetimes under Enceladus conditions.
- Per-moon E-ring deposition rates.
- Organic content of the escaping E-ring flux.
- Ocean age.
- Any replication or biological rate.

**Sources not opened directly in this session (values taken from secondary summaries)**
- Steel 2017; Hansen 2006/2011/2020; Postberg 2009; Glein & Waite 2020 (pH quoted via Fifer 2022); Takahagi 2019; Neveu & Rhoden 2019; Sekine 2015; Kempf 2010 (via NASA summary); Craddock et al. (journal unconfirmed).
