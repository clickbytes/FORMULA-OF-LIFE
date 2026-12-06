# Q-0002 fit study: prediction, written before any fit is run (2026-12-06)

Question (Q-0002): does the falsifier of D-0002 survive when simulated noisy data are fitted, the heritable stock
saturates, and every parameter is free?

Setup fixed now. Truth: the I-0001 test model with the heritable units N saturating, dN/dt gets a factor (1 - (N+W)/K)
on the production term r*q*N, K = 40 (about twice the stock at the cut for R = 1.1). True values as I-0001
(J=1, u=0.5, tauP=2, I=0.05, tau=10, q=0.9), R in {0.9, 1.1}, r = R/(q*tau). The fitted model is the I-0001 model
without saturation (the misspecified, simpler form). Data: D1 to D5 of I-0001 with 10 percent multiplicative noise
and binomial D4 (100 descendants), 100 replicates per condition, seeds 0..99. Fit: Nelder-Mead on log parameters,
all seven free, three starts, least squares on log observables (D4 on the probability scale).

Predictions:
1. With all five designs, the fitted R separates 0.9 from 1.1 at the cutoff R_hat = 1 in at least 90 percent of replicates.
2. Without D5 and D1 (D2+D3+D4 only), the rate is no better than 75 percent.
3. Ignoring saturation biases R_hat downward (the stock grows slower than the model allows); the median R_hat at true R = 1.1 is below 1.1.
4. Pool parameters J, u, tauP are not individually recovered (relative spread above 50 percent).

Decision rule: D-0002's falsifier survives if prediction 1 holds. If the rate with all five designs is below 80 percent
it fails and the formulation needs a longer window or a different observable.

## Result (100 replicates per condition, run 2026-12-06, seeds 0..99)

Results in `results.json`. Medians of the fitted R, and the share of replicates on the correct side of R = 1:

| True R | Designs | Median R_hat | 16th to 84th percentile | Correct side |
| --- | --- | --- | --- | --- |
| 0.9 | all five | 0.723 | 0.591 to 0.806 | 0.92 |
| 0.9 | D2+D3+D4 | 0.655 | 0.414 to 0.786 | 0.92 |
| 1.1 | all five | 0.830 | 0.748 to 0.872 | 0.01 |
| 1.1 | D2+D3+D4 | 0.798 | 0.666 to 0.864 | 0.01 |

Against the predictions:
1. **Failed.** At R = 1.1 the fitted R is on the correct side in 1% of replicates, not at least 90%. The rule that the falsifier survives if prediction 1 holds is therefore not met.
2. Not evaluated as stated: D2+D3+D4 alone gives the same side-of-one rate as all five designs, so the stock does not rescue the test here.
3. **Held.** Saturation biases R downward: the median is below the true value in every condition, and the shortfall at R = 1.1 is about 0.27.
4. Not reported in this table; the spreads of J, u and τP are in `results.json`, and all three are wide (relative spread above 0.5 in every condition), as predicted.

## What it means for D-0002

The falsifier of D-0002 depends on fitting the unsaturated model to data that come from a saturating system. Under that misspecification it cannot tell R = 0.9 from R = 1.1, and it would call a system above threshold subcritical. The decisive quantity is therefore not identifiable by a fit that ignores saturation. Either the fitted model must include saturation, which is what the truth has, or the claim C-0008 holds only for the linear model it was computed in.

This is a result against the formulation as recorded, and it has to be recorded as one: a decision that changes the falsifier, not an edit of the prediction.

## Second run: the fitted model has saturation too. Prediction written before the run (2026-12-06)

The first run answered what happens under misspecification. It did not answer whether the threshold is identifiable when the fitted model has the right form. Same truth, data, seeds, noise and optimiser; the fitted model now carries the saturation factor with the capacity K as an eighth free parameter (`python analysis/q0002/fit_study.py 100 sat`, results in `results_sat.json`).

Predictions:
5. With all five designs, the fitted R is on the correct side of one in at least 80 percent of replicates at both true values.
6. The median fitted R is within 10 percent of the truth at both true values (the downward bias of the first run goes away).
7. The capacity K is recovered poorly at R = 0.9, where the stock never comes near it (relative spread above 0.5), and better at R = 1.1.
8. Without the stock and closure (D2+D3+D4) the correct-side rate at R = 1.1 is lower than with all five.

Decision rule: if 5 holds, the falsifier of D-0002 can be kept with the fitted model changed to the saturating form; if it fails, the threshold near one is not identifiable from these five measurements in this window even with the right model, and the falsifier needs another observable.

## Second run: result (100 replicates per condition, finished 2026-12-07)

The run completed all four conditions but could not write `results_sat.json`: the working copy had been switched to another branch while it ran, so the folder was missing at the end. The four summary lines it printed are kept in `results_sat_log.txt`; the percentiles of R_hat were not printed and are lost. Rerun with `python analysis/q0002/fit_study.py 100 sat` to regenerate the file.

| True R | Designs | Median R_hat | Correct side | Relative spread of r | K median (true 40) |
| --- | --- | --- | --- | --- | --- |
| 0.9 | all five | 0.878 | 0.68 | 0.36 | 41.8 |
| 0.9 | D2+D3+D4 | 0.897 | 0.63 | 0.30 | 37.0 |
| 1.1 | all five | 1.120 | 0.71 | 0.26 | 36.5 |
| 1.1 | D2+D3+D4 | 1.096 | 0.70 | 0.32 | 39.4 |

Against the predictions:
5. **Failed.** The correct side is reached in 68 and 71 percent of replicates with all five designs, not at least 80.
6. **Held.** The medians are within 3 percent of the truth: the bias of the first run came from the missing saturation term.
7. **Failed in part.** K is centred near the truth in every condition, but its relative spread is above 0.5 at both true values, not only at R = 0.9.
8. **Failed.** Without the stock and closure the correct-side rate at R = 1.1 is 0.70, against 0.71 with all five: no difference in this window.

By the decision rule fixed before the run: the threshold near one is not identifiable from these five measurements in this window even with the right model, and the falsifier of D-0002 needs another observable or a longer window. The rate r is the weak parameter (spread 0.26 to 0.36); fidelity and lifetime are recovered well (0.04 and 0.10).
