# Changelog

What changed in what a reader is given, by version. Every entry says which way it cut for the hypothesis: `[for]`, `[against]` or `[neutral]`. A reader is told to weigh the authors' judgement by that ratio, and `python research.py stat` counts it. An entry says what was overturned, not only what was added.

Version numbers: `0.Y.Z`, where `Y` is the iteration and `Z` an erratum to it. Whether the formulation in HYPOTHESIS.md changed is not in the number: a decision record says so, and [VERSIONS.md](VERSIONS.md) shows it. `1.0.0` is reserved for the first formulation with explicit assumptions, its core claims derived, and at least one falsifiable prediction that was not put in by hand. Tooling and rules take no number. A version is in progress until this file has a section for it.

## Unreleased

## 0.1.0 (2026-12-06)

- [for] The first formulation (D-0002): one age-structured balance of organised material with production by existing material, and the origin of self-maintaining organisation as the crossing of R = r·q·τ above one in a setting closed to influx. Its decisive parameters are identifiable from five designed measurements (C-0008).
- [against] Prediction 3 of I-0001 failed: a stock that counts error copies separates r from q without repeated readings (C-0010). And closure turned out to be necessary rather than optional: without it R near one is not identifiable (C-0009).
- [against] The inventory of six lab projects finds 504 parameters of this balance, 48 measured, and no measured production by existing material for pre-life material in nature (C-0004, C-0005); the falsifier has no natural setting yet (Q-0003).

- [neutral] The repository starts from the research boilerplate: records, one validator, generated views (D-0001). `main` is an index and each iteration is one branch `version/0.Y`; the README is compiled from the records and `VERSIONS.md` lists the released versions.
