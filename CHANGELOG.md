# Changelog

What changed in what a reader is given, by version. Every entry says which way it cut for the hypothesis: `[for]`, `[against]` or `[neutral]`. A reader is told to weigh the authors' judgement by that ratio, and `python research.py stat` counts it. An entry says what was overturned, not only what was added.

Version numbers: `0.Y.Z`, where `Y` is the iteration and `Z` an erratum to it. Whether the formulation in HYPOTHESIS.md changed is not in the number: a decision record says so, and [VERSIONS.md](VERSIONS.md) shows it. `1.0.0` is reserved for the first formulation with explicit assumptions, its core claims derived, and at least one falsifiable prediction that was not put in by hand. Tooling and rules take no number. A version is in progress until this file has a section for it.

## Unreleased

## 0.13.0 (2026-12-07)

- [against] The origin term does not extend to exchange between sites or to influx, and the mean-field grid of coupled chains is not adopted (D-0013, answering Q-0017). The share of sites that keep a unit is predicted within 0.019 in all twenty cases and one-sidedly high, as Jensen's inequality says a mean field should be (C-0036); but site by site it fails, with 12 of 100 bins off by more than 0.05 and the worst at 0.087, in every configuration including influx with no exchange, which the prediction expected to hold (C-0037). The failed bins sit in the middle of the range, where more than one lineage is likely present, which points at Q-0016. The iteration also shows the 0.05 criterion was already at the edge: independent sites met it at 0.048.
- [neutral] The synthetic cell of Gaut et al. 2026 is recorded (S-0008, read in full from the author's saved copy; no text of it is kept, the pages forbid reuse). It forces two questions: which supplies a self-maintaining setting may keep, rung by rung, since a fed cell replicates its genome by its own functions yet takes ribosomes from outside (Q-0019, needs the author); and whether its generation limit follows from the compositional-fidelity law (Q-0020). Six sibling repositories were given the source and the question it raises there, each in its own format and each on a branch for the author to merge.
- [neutral] Two questions sharpened by reading that source in full, and one raised. The copy number Q-0020 needed is in the methods after all, not in the figures: 10 nM of each plasmid in a compartment of 1.77 fL is 10.7 copies, and the law of C-0014 then predicts 97.9 percent of cells keep all seven plasmids over five generations against the 30 percent reported, underpredicting the loss 33-fold (`analysis/q0020/dilution.py`, run after the result and so not a prediction). Four of the five designed measurements of I-0001 turn out to sit in that one paper on one kind of unit, with closure as a control, which turns Q-0003 from a search for a natural setting into a question about the length of a built one. Q-0021 asks whether the origin term holds when the setting's capacity grows, as it does for a compartment fed material that adds volume but not the copied kind.
- [neutral] The spark model's chain and theory forms are about five times faster with output identical bit for bit, the analysis drivers run on a worker pool, and the test suite went from 68 to 17 seconds.

## 0.12.0 (2026-12-07)

- [neutral] Every fit study had drawn neighbouring replicates from one random stream shifted by a draw (found with the new exact engine `simulations/sparkcore`). With independent streams the shares hold within sampling error except one, which moved by 0.039 (C-0031 withdrawn, restated as C-0034); at 5 percent noise and 10 readings five independent seeds average 0.77 and 0.79, so D-0010's limit of 2 percent stands; a single run's share is uncertain by about 0.02 (C-0035). One part of the prediction could not be tested as designed: its five seeds shared their replicates, and were rerun far apart.
- [neutral] D-0012 restates the origin term with its novelty narrowed: a forward-citation check found supply times establishment already written and tested for an organised chemical state (Martínez-Reyes and Turyshev 2026) and the time-varying hazard and founding-time density in evolutionary rescue (Uecker and Hermisson 2011); what the project may claim is the time-varying survival for replicators tied to the persistence threshold, the hazard of a whole setting, and the paired limiting-dilution measurement. Its scope: first-order production.
- [neutral] The maquette is one page with a small framework (timeline, lamps, controls, layouts, 3D view); the 3D scene fills the window with the spark as its main panel; Enceladus is an environment of the scene, its vents on the rocky core, with the plume, the E ring and the moons it coats; the spark in hindsight marks the founding of every lineage that lasts. `simulations/sparkcore` simulates the scene's model exactly and agrees with the site chain within sampling error.

## 0.11.0 (2026-12-07)

- [for] The formulation gains an origin term (D-0011): the probability that a setting holds self-maintaining material by T is that of a birth–death–immigration process with saturation, and the spark function Λ = ∫ F π is its limit for rare founders. Tested on fresh seeds and on two capacities never simulated before, it predicts the share of sites that keep a unit within 0.013 and every bin within 0.048 (C-0032). One part failed, as the prediction warned: the founding time of the lasting lineage (C-0033, Q-0016). The test is internal to the model; the laboratory counterpart is Q-0015. The 3D scene shows the term per site: a glow that grows with the predicted probability and the expected number of sites against the observed.

## 0.10.0 (2026-12-07)

- [against] The earlier fit studies do not stand with a converged fit: at 10 percent noise the drive-cut measurements place R 0.9 and 1.1 on the correct side in only 65 to 66 percent of replicates, not 79 and 74 (C-0029); at 3 lifetimes the saturating fit is still biased (C-0030); at 10 readings only 2 percent noise reaches 80 percent (C-0031). The unconverged optimiser had flattered high-noise results by staying near true-valued starts. C-0012, C-0013 and C-0021 are withdrawn; D-0010 supersedes D-0008 and narrows the falsifier at the threshold from 5 to 2 percent noise. Three parts of the prediction failed, two held. Found after the result: 5 percent with 20 or more readings reaches 82 to 87 percent; not adopted.

- [against] The ribozyme budget was wrong in its inputs: it used the complementary-strand fidelity of QT45 and a half-life from another record. With r, q and τ from the one paper, QT45 copying itself has R ≈ 1.8 × 10⁻⁴ (C-0028), and production, not fidelity, keeps it below one. C-0017 is withdrawn and its spectral-radius part restated as C-0027.
- [neutral] The research of 2026-12-07 (`docs/research/2026-12-07-sources/`) enters as data: 28 material classes with r, q and τ flagged as measured, inferred or missing (none has all three from one experiment), nine environments in physical units (Enceladus with two pH branches), and the RNA cleavage law of Li & Breaker. The 3D scene lets the reader pick a material and an editable environment. The spark function's mathematics is a transfer of evolutionary-rescue and seasonal-emergence theory; what may be new is its use for the origin of life with π tied to the same r, q and τ.

## 0.9.0 (2026-12-07)

- [against] The spark function in its linear form fails its first test: on 64,000 independent sites of the scene's model it overpredicts which sites keep a lineage by 0.09 to 0.13, by up to 0.54 in bins, and puts the founding of lasting lineages too early (C-0025). All three parts of the prediction failed; it does not enter the formulation. After the result, a capacity ten times larger brings it within 0.02 (C-0026): what it leaves out is the extinction of a saturated population on sites just above one, the repair is Q-0014. Q-0015 asks for the laboratory counterpart, a limiting-dilution measurement of establishment against an independently measured R. T-0003 records that the ribozyme budget used a fidelity from the wrong reaction.

## 0.8.0 (2026-12-07)

- [for] The fall of the share with more readings was the optimiser's: with 1,000 iterations and five starts the drive-cut measurements at 2 percent noise place R 0.9 and 1.1 on the correct side of one in 97 to 99 percent of replicates at 10 to 64 readings (C-0023). C-0022 is withdrawn. The budget of every earlier study had not converged (C-0024; one prediction failed: the small problem was expected to have converged); D-0009 makes the shares of C-0012, C-0013 and C-0021 provisional until rerun (Q-0012, running).
- [neutral] The maquette's 3D scene asks where the spark is: five scenarios that change r, tau or q in time, lineages founded on the grid and counted by generation, ignitions, exchange between neighbours, a timeline, status lamps and a narration; two maquette views show the lab's entities against the threshold and the FR2 genealogy. Q-0013 asks whether a spark function, founders times establishment, says when an origin happens.

## 0.7.0 (2026-12-07)

- [for] The threshold can be tested again: with measurement noise of 5 percent the designed measurements separate R = 0.9 from R = 1.1 in 83 and 80 percent of replicates, with 2 percent in 86 and 88 (C-0021); the falsifier returns to the threshold for such designs (D-0008). The cheapest one is within one standard error of the line.
- [against] More readings do not help and at low noise lower the share (C-0022), suspected to be the optimiser's fixed budget (Q-0011). `simulations/fitcore` takes `--times` and `--noise`.
## 0.6.0 (2026-12-07)

- [neutral] No recorded covariate removes the FR2 split into donor-tracking and donor-independent transfers (C-0020); the pre-feed reading comes within two BIC points and halves the donor-independent share. Read as a discrete event of the transfer (D-0007); one prediction failed narrowly (pre-feed was expected to explain it). Whether single vesicles carry the state is Q-0010.
## 0.5.0 (2026-12-07)

- [neutral] First test on measured data (Project LIFE FR2 vesicle wells). A discrete 27 to 37 percent of transfers carry no donor dependence, and a two-component mixture fits better than a heavy-tailed regression by the margin fixed in advance (C-0018). Those readings do not fall to the background of fresh wells (C-0019): they lose the donor's signal, not the state. That is not the all-or-none loss copy-number fidelity predicts for few copies, and many-vesicle wells were not expected to show it (D-0006). The criterion's weakness, a lost level not tied to background, was found after the result and is recorded.
- [neutral] The CUDA backend of `simulations/fitcore`, run on an RTX 3070 Ti, reproduces the CPU results of I-0003 at 12 lifetimes to six significant digits; it is slower than 16 CPU threads for this double-precision workload.
## 0.4.0 (2026-12-07)

- [for] Fidelity for compositional inheritance is defined by copy number, q = (1 − 2^−m)^k (D-0005), confirmed by simulation within 0.0028 (C-0014); a compartment lineage needs about log2(k / ln 2) + 1 copies of each essential kind, and up to two more when copy number is noisy (C-0015). One prediction failed at a tie (k = 1, R = 1 exactly), recorded as read after the result.
- [neutral] Three research threads enter as exploratory results: the distant-siblings calibration of Desulforudis (C-0016), the next-generation matrix and the budget of R (C-0017), and a compile check of the CUDA backend for sm_86 (162 registers, no spills; not yet run).
## 0.3.0 (2026-12-07)

- [against] A longer window after the drive cut does not test the threshold: the share of replicates on the correct side of one rises to 79 and 74 percent at 12 lifetimes and stays there at 24 (C-0013). The falsifier stays as narrowed (D-0004); the next route is another observable (Q-0007). The fit study is now compiled (`simulations/fitcore`, CPU threads and CUDA), about 650 times faster than the Python reference.
## 0.2.0 (2026-12-07)

- [against] A fit that leaves out saturation puts a system above threshold below it in 99 of 100 replicates (C-0011); with saturation the bias goes, but R = 0.9 and 1.1 are told apart in only 68 to 71 percent of replicates (C-0012). The falsifier of D-0002 is narrowed to settings whose measured R excludes one (D-0003); whether the threshold itself can be tested is Q-0006.
## 0.1.0 (2026-12-06)

- [for] The first formulation (D-0002): one age-structured balance of organised material with production by existing material, and the origin of self-maintaining organisation as the crossing of R = r·q·τ above one in a setting closed to influx. Its decisive parameters are identifiable from five designed measurements (C-0008).
- [against] Prediction 3 of I-0001 failed: a stock that counts error copies separates r from q without repeated readings (C-0010). And closure turned out to be necessary rather than optional: without it R near one is not identifiable (C-0009).
- [against] The inventory of six lab projects finds 504 parameters of this balance, 48 measured, and no measured production by existing material for pre-life material in nature (C-0004, C-0005); the falsifier has no natural setting yet (Q-0003).

- [neutral] The repository starts from the research boilerplate: records, one validator, generated views (D-0001). `main` is an index and each iteration is one branch `version/0.Y`; the README is compiled from the records and `VERSIONS.md` lists the released versions.
