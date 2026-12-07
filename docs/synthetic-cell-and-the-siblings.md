# A built cell, read against the lab's projects on life

A note of 2026-12-07, written when [S-0008](../sources/S-0008.md) was recorded. It changes no record of any project; what it proposes is held as [Q-0019](../questions/Q-0019.md), [Q-0020](../questions/Q-0020.md) and [T-0004](../tasks/T-0004.md) here, and as questions for the siblings to take or leave.

**What was read.** Gaut, Deich, Cash, Hoog, Engelhart and Adamala, *A Chemically Defined Synthetic Cell Capable Of Growth And Replication*, bioRxiv 2026-07-02, [doi:10.64898/2026.07.01.735724](https://doi.org/10.64898/2026.07.01.735724), not peer reviewed. **Abstract level only**: bioRxiv returns HTTP 403 to an automated client for the full text and the PDF, and a Europe PMC query timed out. Three secondary accounts of the same week (Quanta, Nautilus, the New York Times piece reprinted by Carl Zimmer) were read and are recorded as secondary. Everything below that rests on them is marked *press*; no claim of this project rests on them.

From the abstract itself: a complete cell cycle, under selection, with genome replication, growth, resource acquisition by feeding and genetically encoded division, from a 90 kb genome encoding uptake, transcription, translation, growth, replication and division.

## The number that does not move

[C-0004](../claims/C-0004.md) and [C-0005](../claims/C-0005.md) are the lab's own measure of where it stands: across the six projects, 504 parameters map onto the balance equation, 48 of them measured; of the six **measured** parameters of production by existing material (β), four were measured in the laboratory and two inside existing lineages, and **none concerns pre-life material in a natural setting**.

A built cell does not change that line, and it is worth being plain about why. Its parts are biological — press reports genes borrowed from *E. coli* and a phage — and its setting is a flask. On the inventory's own classification it would be a fifth laboratory measurement of β, in material that is neither pre-life nor natural. The gap C-0005 names is not narrowed by it; the contrast is sharper than before, because the lab can now point to a complete engineered cycle in a flask beside zero measured natural β.

That is the first thing to carry to every sibling: **the demonstration is of sufficiency in the laboratory, not of occurrence in nature.** The lab's whole life strand asks the second question.

## Project by project

### [FORMULA-OF-LIFE](https://github.com/clickbytes/FORMULA-OF-LIFE) (this project)

- **It puts the definition of self-maintaining in question.** The formulation calls material self-maintaining when it persists after supply *and* influx are removed. This cell replicates its genome and divides by its own encoded functions, yet takes resources by feeding, and press says ribosomes are among them. Read strictly, the term excludes every cell, including living ones. Read rung by rung, the cell is above the threshold on its genome and below it on its ribosomes. The two readings disagree about what would count as a refutation, so the falsifier of D-0002 is at stake. Recorded as **Q-0019**, needing the author.
- **It offers a second setting for the fidelity law.** [C-0014](../claims/C-0014.md) and [C-0015](../claims/C-0015.md) give q = (1 − 2^−m)^k for a unit that inherits composition. A kind the cell cannot make is halved per daughter at every division, so the generation at which a daughter is left without it follows the same arithmetic. Press reports about five generations, and attributes the stop to ribosome assembly rather than to dilution — a competing reading that has to be weighed, not assumed away. Recorded as **Q-0020**; it cannot be computed without the full text.
- **It is a candidate for three open questions, not an answer to any.** Dated lines were added to [Q-0003](../questions/Q-0003.md) (a setting that can carry all five measurements on one unit: plausible here, but D-0010 asks for a window of at least 12 lifetimes and at most 2 percent noise, and five to ten generations under a microscope is not known to give either), [Q-0010](../questions/Q-0010.md) (the single-unit record that the FR2 vesicles lack exists here, for a different material) and [Q-0015](../questions/Q-0015.md) (the paired limiting-dilution measurement is conceivable; the RNA ligase pair and the Qβ template stay nearer, because their r, q and τ are already measured).

### [Recurrent Abiogenesis on Earth](https://github.com/clickbytes/recurrent-abiogenesis) (the parent question)

The parent writes the assisted rate as p₀(1 + S)(1 − C), and its own D-0020 records that this form gives zero whenever p₀ is zero, so it cannot express origins that need the remnants of a biosphere. A cell assembled from 90 kb of borrowed biosphere is the limiting case of that objection: the assist is total and p₀ for *this* path is not defined at all. It is an argument for the additive repair that [docs/proposals/recurrent-abiogenesis-additive-term.md](proposals/recurrent-abiogenesis-additive-term.md) already drafts and that this project's [Q-0004](../questions/Q-0004.md) would decide on a graded series. It says nothing about p₀ itself: nothing here was spontaneous.

Also worth carrying: section 27's finding that origination and influx cannot be separated. The feeder liposomes are influx, by construction and on a schedule. If the full text gives the feeding rate, this is the rare setting where the two are separable because one of them is set by the experimenter.

### [Fate of Carbon](https://github.com/clickbytes/fate-of-carbon) (the nine rungs)

The carbon road runs atom → one-carbon → small compounds → chains → bodies → keeping → copied → variation → lineage ([C-0003](../claims/C-0003.md)). This cell is **assembled at the top and skips every rung below it**: its chains and bodies were bought, not made from one-carbon compounds. So it tests no rung transition, and it is not evidence for the road.

What it does give the road is a measured target for the upper rungs: a *keeping* and *copied* entity needs, in this one realisation, 90 kb and the listed functions. [C-0078](https://github.com/clickbytes/fate-of-carbon/blob/HEAD/claims/C-0078.md) there was refuted on whether a chain or a body is marked as found; a built example sets a scale against which natural candidates can be judged too demanding or not.

### [Half-Life 3](https://github.com/clickbytes/half-life-3) (the radiocarbon census)

Of 97 classes of natural carbon-based structures, the structure's own radiocarbon is measured in six. A built cell is made of modern laboratory carbon of known provenance, so it is the clean case of that project's fresh-structure null (its D-0008): a structure that keeps a property while its material is exchanged, with the exchange schedule known. Whether it is worth a measurement is that project's call, and the cost is theirs; the point is only that the provenance is known in advance, which is true of nothing in the census.

### [Project LIFE](https://github.com/clickbytes/lifeform-wannabies) (vesicles and heredity)

The closest sibling in material. The FR2 transfers give a donor-tracking share of 0.63 to 0.73 ([C-0018](../claims/C-0018.md)), rising to about 0.85 when the pre-feed reading is used ([C-0020](../claims/C-0020.md)), and a donor-independent component well above the background of fresh wells ([C-0019](../claims/C-0019.md)). Both systems are vesicles fed from outside; this one adds a replicated genome, so the inheritance is not compositional alone.

That makes it the test case for whether the compositional-fidelity law carries over, which is Q-0020. It does not close [Q-0010](../questions/Q-0010.md): a built cell is a different material, and OC-0003 there — carry-over not separable from measurement error without repeated readings of the same well — is a limit of that dataset, not of this one.

### [Origins of Organization](https://github.com/clickbytes/origins-of-organization) (the order in which things meet)

That project's scenarios are compartment-networks, pulse-wash, reaction-diffusion and surface-exchange, and its H1, H2 and H5 ask how the order in which materials meet changes the outcome. Feeder liposomes fusing with a cell on a schedule are **surface-exchange with the order chosen by the experimenter**. If the full text gives the schedule and the fusion efficiency, it is a calibration point for those simulations: one case where the answer to "what if they meet in this order" was measured rather than simulated. Its Q0006 (age dependence of release not separable from transport or rebinding) may be separable here for the same reason as above.

### [reasoning-trail](https://github.com/clickbytes/reasoning-trail) and the 500-light-year survey

Remote detection is untouched: nothing about a flask bears on what can be seen at interstellar distance. The one transfer is negative and useful — a minimal gene set of this size is a statement about how much machinery a cell needs, and therefore about how much a biosignature has to be produced by. The balance equation was first drafted there; Q-0019 would change the reading of one of its terms, so that is where the change should be reported.

### [recurrent-abiogenesis-supplement](https://github.com/clickbytes/recurrent-abiogenesis-supplement) (what persists when a photogranule breaks)

**This paragraph was an overreach, and is withdrawn.** It read: *"A photogranule broken apart and a cell divided are the same question at different scales: what does a fragment have to carry to go on. C-0015's copy-number threshold, about log₂(k / ln 2) + 1, is the quantity both need, and neither has measured k."* The analogy is arguable, but that repository holds no record it attaches to: it is a study of oxygenic photogranule formation, shape, oxygen activity and fragment recovery, with four card kinds and no rate model, no vesicle, no copy number and no bibliography. Nothing was written there. The parallel, if it is worth anything, belongs in a record of this project first.

### [poszlaka](https://github.com/clickbytes/poszlaka) (the game: telling rival histories apart)

The game is about distinguishing rival histories of a structure. A built cell is the one specimen whose history is known completely, so it is the natural tutorial case and the honest control: the player who cannot tell it from a natural one has learned what the census is up against.

## Two systems below the threshold, for two different reasons

This is the part worth testing, and it is not yet a claim.

- [C-0028](../claims/C-0028.md): for the QT45 polymerase ribozyme copying itself, R ≈ 1.8 × 10⁻⁴. Fidelity can recover at most 0.36 orders of magnitude; about 3.4 must come from the rate. **Production holds it below one.**
- The built cell, on press accounts: replication is accurate, division works, growth works, and the cycle fails because the cell cannot make its own ribosomes. **An unclosed loop holds it below one** — and by [C-0027](../claims/C-0027.md), with several kinds of unit the threshold is the spectral radius of the next-generation matrix, which a single weak link pulls below one however strong the others are (2, 2, 2 and 0.1 give 0.95).

If that reading survives the full text, the two best-characterised attempts at a self-maintaining system fail below the same threshold by different routes, and the matrix form of C-0027 is what distinguishes them. It would also say something practical: improving replication fidelity in the built cell cannot cross the threshold, because fidelity is not the weak entry.

## What was recorded, and what is owed

| Record | What it holds |
| --- | --- |
| [S-0008](../sources/S-0008.md) | the preprint at reading level `abstract`, with the refusal of the full text stated as a measured failure |
| [Q-0019](../questions/Q-0019.md) | which supplies must be cut for a setting to count as self-maintaining, rung by rung; `needs: author` |
| [Q-0020](../questions/Q-0020.md) | whether the generation limit follows from the compositional-fidelity law |
| [T-0004](../tasks/T-0004.md) | read the full text; `needs: access`, because an automated client is refused |

Nothing here was filled in the same pass that found it, and no claim was added: the formulation is not changed while [I-0013](../iterations/I-0013.md) is open on Q-0017, and a change to its scope is the author's decision.

**The order I would work in.** T-0004 first, because six of the judgements above are waiting on numbers that one download would settle. Then Q-0019, because it decides what the falsifier means and every sibling reads the same term. Then Q-0020, which is a computation once T-0004 is done. The proposal to recurrent-abiogenesis, already drafted, gains an argument and could be filed in the same pass.

---

## What was written, repository by repository

Done on 2026-12-07. Each sibling got a branch `research/synthetic-cell`, pushed, so nothing lands on anyone's `main` without the author's merge. Each repository's own validator was run and passes.

| Repository | What was written | Why that and not more |
| --- | --- | --- |
| [recurrent-abiogenesis](https://github.com/clickbytes/recurrent-abiogenesis) | `references.bib` entry `gaut2026` at reading level *full text*; question **Q-053**, needs `data, author` | Their D-0020 defers the additive repair and demands a statement of what the new parameter is measured against; this is the first candidate for that. **No clue was recorded**: a clue must discriminate between hypotheses, and an engineered assembly discriminates nothing about rates in nature. |
| [fate-of-carbon](https://github.com/clickbytes/fate-of-carbon) | source **S-0060**; claim **C-0080**, `step: copied`, `shown: with-life` | Under their D-0004 the mark is `with-life`, because the expression mixture is purified from a bacterium. So it raises no rung's best mark, and recording that is the point. `variation` and `lineage` were **not** claimed: the two variants were prepared separately and mixed, and the mutation was introduced. |
| [half-life-3](https://github.com/clickbytes/half-life-3) | source **S-0031**; question **Q-0012**, needs `author` | The census row was written as SP26 and **reverted in the same pass**: it raises the class count from 131 to 132, C-0031's statement quotes 131, and a statement is never reworded — so the row costs the withdrawal of C-0031. That is a curation decision, so it is a question with its price, not a row. The 97 natural structures are unaffected. |
| [lifeform-wannabies](https://github.com/clickbytes/lifeform-wannabies) | source **SRC-spudcell** | OC-0003 names the missing measurement as repeated readings of the same unit; this study reads single cells, not wells. **No card was opened**: a card needs two rival histories each executable under `simulations/`, and the numbers to write one are images that were not read. |
| [origins-of-organization](https://github.com/clickbytes/origins-of-organization) | source **S-0019**; question **Q-0009** | Their compartment-networks plan fixes division as a binomial partition and nothing measures it. This is a measured compartment that fuses and divides, so the partition rule can be calibrated before it is coded. |
| [reasoning-trail](https://github.com/clickbytes/reasoning-trail) | graph node **H6** | Where the balance equation was drafted. The node carries no number, as that repository requires. |
| [half-life-3-demo](https://github.com/clickbytes/half-life-3-demo) | nothing | It holds no records; it pins half-life-3 at a tag and renders it. It changes only when half-life-3 releases a census row, and that row is withheld pending the question above. |
| [recurrent-abiogenesis-supplement](https://github.com/clickbytes/recurrent-abiogenesis-supplement) | nothing | Photogranules. No record there attaches to this, and its open edition branch already holds `SRC-003` to `SRC-023`, so a card numbered from the checked-out branch would collide. |
| [poszlaka](https://github.com/clickbytes/poszlaka) | nothing | A game whose README states that nothing in it is evidence about the origin of life. Its content kinds are modes and maps; there is no case or specimen kind to write. |

**One defect found and not touched**, because it is the author's to reconcile: in fate-of-carbon, `D-0006` and `T-0023` mean different things on `main` and on `origin/version/0.3`, and neither branch is a superset of the other. The records added here use identifiers free on both. Separately, in half-life-3 the record tool offered `Q-0011`, which `origin/version/0.8` already uses for another question; the question written here is `Q-0012`.
