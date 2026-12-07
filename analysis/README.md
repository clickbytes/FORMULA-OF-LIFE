# Analysis guide

How a reader reproduces each number. Every calculation the records or the manuscript quote has a row here: the claim, the script, its inputs, the command and what a run verifies. For a new or revised calculation, update its row in the same change.

## Rules for a calculation

- **Every random computation takes an explicit seed**, written in the script and in the iteration's method.
- **A table is written by its script and never typed.** A test regenerates it and compares it with the saved file; where a second implementation can check the result, it checks the newly generated table, not the saved one.
- **A figure that displays data is generated from the data**, not drawn.
- **An input records where it came from**: its source, its version or access date, and a checksum. Inputs that are not committed are listed in [`data/inputs.tsv`](../data/inputs.tsv).
- **A number is quoted with its denominator, its unit and its date.** A number with a time in it names what the time was.
- **Examples and self-tests are labelled as such**, and a missing input is named, not worked around.

## Guide

One table row per calculation, with these columns: the claim, the script, its inputs, the command, and what a run verifies.

| Claim | Script | Inputs | Command | What a run verifies |
| --- | --- | --- | --- | --- |
| C-0004, C-0005 | `analysis/balance_inventory.py` | `data/inventories/params_*.json` (read at the commits named in S-0001 to S-0005; file paths inside are written `repository:path`), `data/beta_classification.json` | `python analysis/balance_inventory.py` | regenerates `analysis/results/balance_params.json`; `tests/test_inventory.py` compares it with the saved file and checks the counts |
| C-0006, C-0007 | `analysis/balance_model.py` | the axes of C-0003, written in the script; the concentrations of S-0001 section 25 | `python analysis/balance_model.py` | regenerates `analysis/results/balance_model.json`; `tests/test_inventory.py` checks the three levels and the gap |
| C-0008, C-0009, C-0010 | `analysis/identifiability.py` | none: synthetic values fixed in I-0001 | `python analysis/identifiability.py` | regenerates `analysis/results/identifiability.csv` and `identifiability_null.csv`; `tests/test_identifiability.py` compares them and checks the decision rule of I-0001 |
| C-0011, C-0012 | `analysis/q0002/fit_study.py` | none: synthetic values in the script and in `analysis/q0002/PREDICTION.md` | `python analysis/q0002/fit_study.py 100` and `... 100 sat` (about 20 minutes each) | write `analysis/q0002/results.json` and `results_sat.json`; `tests/test_q0002.py` checks the saved results (the second run's file was lost; its printed summary `results_sat_log.txt` is checked instead) |
| none yet (method for Q-0006) | `simulations/fitcore/` (C++, CPU threads and CUDA) | none: the model of `analysis/q0002/fit_study.py`; `tests/reference.json` from `tests/make_reference.py` | `cmake -S simulations/fitcore -B simulations/fitcore/build && cmake --build simulations/fitcore/build && simulations/fitcore/build/test_model simulations/fitcore/tests/reference.json` | the compiled observables equal Python's to 1e-9; `fitcore --reps 100 --sat 1` reproduces the second I-0002 run within sampling error (`tests/cpu_sat_100.json`) |
| C-0013 | `simulations/fitcore` (compiled) | none: synthetic values in `simulations/fitcore/include/fol/model.hpp` | for W in 30 60 120 240: `simulations/fitcore/build/fitcore --reps 1000 --sat 1 --window W --seed 3000 --out analysis/q0006/window_W.json` (seconds each) | `tests/test_q0006.py` checks the saved files |
| C-0014, C-0015 | `analysis/q0005/compartments.py` | none (seed 4000) | `python analysis/q0005/compartments.py` (about 3 minutes) | writes `analysis/q0005/results.json`; `tests/test_q0005.py` checks it |
| C-0016 | `analysis/siblings/calibration.py` | `data/siblings_inputs.json` | `python analysis/siblings/calibration.py` | writes `analysis/siblings/results.json`; `tests/test_siblings.py` regenerates and compares it |
| C-0017 | `analysis/spark/extensions.py` | values of the lab's records written in the script | `python analysis/spark/extensions.py` | writes `analysis/spark/results.json`; `tests/test_spark.py` regenerates and compares it |
| C-0018, C-0019 | `analysis/q0008/fr2_mixture.py`, `analysis/q0008/posthoc.py` | `data/fr2/fr2.csv` (sha256 74d39e4c…, from lifeform-wannabies at 069097f983f2) | `python analysis/q0008/fr2_mixture.py` then `python analysis/q0008/posthoc.py` (under a minute each) | write `results.json` and `posthoc.json`; `tests/test_q0008.py` checks them |
| C-0020 | `analysis/q0009/covariates.py` | `data/fr2/fr2.csv` | `python analysis/q0009/covariates.py` (about 2 minutes) | writes `analysis/q0009/results.json`; `tests/test_q0009.py` checks it |
| C-0021, C-0022 | `simulations/fitcore` (compiled) | none: synthetic values | for N in 10 20 40 64, S in 0.10 0.05 0.02: `fitcore --reps 1000 --sat 1 --window 120 --times N --noise S --seed 7000 --out analysis/q0007/nN_sS.json` (about a minute each) | `tests/test_q0007.py` checks the saved files |
| C-0023, C-0024 | `simulations/fitcore` (compiled) | none: synthetic values | for N in 10 20 40 64: `fitcore --reps 1000 --sat 1 --window 120 --times N --noise 0.02 --seed 7000 --iters 1000 --starts 5 --out analysis/q0011/nN.json` (about five minutes each); after the result, at 10 readings, `--iters 220 --starts 5` and `--iters 1000 --starts 3` into `analysis/q0011/posthoc/` | `tests/test_q0011.py` checks the saved files against `analysis/q0007` |
| C-0025, C-0026 | `analysis/q0013/spark_test.js` (node; the model and the formula in `maquette/spark-model.js`) | `maquette/data.js` for the model's values; no exchange, no influx; seeds 9000 to 9199 | `node analysis/q0013/spark_test.js theory` (the prediction's numbers), `run` (about 15 minutes), `dt`, and after the result `capacity` | write `analysis/q0013/results.json`, `dt_check.json`, `posthoc_capacity.json`; `tests/test_q0013.py` checks them |
| C-0029, C-0030, C-0031 | `simulations/fitcore` (compiled) | none: synthetic values | `analysis/q0012/run.sh` (the windows of C-0013 with seed 3000, the noise grid of C-0021 with seed 7000, all with `--iters 1000 --starts 5`, and a 3,000-iteration check; about 80 minutes on 16 threads) | `tests/test_q0012.py` checks the saved files against `analysis/q0006` and `analysis/q0007` |
| none (the maquette) | `analysis/maquette_data.py` | `analysis/results/*`, `data/beta_classification.json`, the constants of `analysis/identifiability.py` | `python analysis/maquette_data.py` | regenerates `maquette/data.js`; `tests/test_maquette.py` compares it. Open `maquette/index.html` in a browser; it needs no server and no network |
| none (the 3D scene) | `maquette/spark-model.js` (the model, browser and node) and `maquette/scene.js` (drawing) | `maquette/data.js` for the model's values (I-0001; capacity K of I-0002); display choices stated in the scene: assembly u = 0.03 instead of 0.5, so that each founding is an event; no influx by default; exchange with neighbours 0.01; a spark is a lineage of 10 generations made on its site | open `maquette/scene.html`; a deep link such as `scene.html#scenario=cycles&t=120&site=19` opens a given moment | five scenarios (drying pool, wet–dry cycles, mineral protection, more copies per compartment, fixed) on 64 microsites, fixed seed; `tests/test_maquette.py` runs the model through node and checks that it starts without heritable units, that the cut stops founding and the closure stops exchange, and that no site far below one keeps a lineage. A threshold of 5 generations let 20 to 45 percent of ignitions happen on sites with R at most one; 10 lets 0 to 5 percent. It illustrates the model and changes the status of no claim |


## Simulations

A simulation lives in `simulations/<model>/` with a README that states the question it answers, its parameters, the command and the check. Report what the model shows and how sensitive that is to its parameters separately from empirical support: a simulation changes the status of no observation.
