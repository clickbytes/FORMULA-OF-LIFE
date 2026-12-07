# Q-0012: do the earlier fit studies stand with a converged optimiser?

Written on 2026-12-07, before any run of this grid. The iteration that takes Q-0012 to a decision will cite this file.

## Why

I-0008 found that the optimiser budget of every earlier fit study (220 Nelder–Mead iterations, three starts) had not converged: on the same data, 1,000 iterations and five starts raised the share on the correct side at 2 percent noise from 0.857 / 0.882 to 0.968 / 0.983 (C-0023). The shares that narrowed the falsifier were computed with the old budget: C-0012 (window of 3 lifetimes), C-0013 (windows of 3 to 24 lifetimes, a plateau at 79 and 74 percent) and C-0021 (10, 5 and 2 percent noise).

## Grid

Same commands and seeds as the original runs, with `--iters 1000 --starts 5` added (`run.sh`):

- windows (C-0012, C-0013): W in 30 60 120 240, 10 percent noise, 10 readings, seed 3000;
- noise (C-0021): N in 10 20 40 64, S in 0.10 0.05, window 120, seed 7000 (2 percent was done in I-0008);
- convergence: window 120, 10 percent noise, 10 readings, seed 3000, 3,000 iterations and five starts.

1,000 replicates per condition, all five designs, the saturating fitted model.

## Prediction

1. Converged shares at 10 percent noise exceed the old ones by at least 0.05 at every window, at R = 0.9 and at R = 1.1.
2. No plateau: with the converged fit, the share at a window of 24 lifetimes exceeds that at 12 by more than 0.02 at both values.
3. Ten readings at 10 percent noise reach 0.80 on the correct side at both values (old: 0.784 / 0.742).
4. At 10 percent noise the share does not fall with the number of readings by more than 0.02.
5. The convergence check moves no share by more than 0.02 from the 1,000-iteration run.

## Decision rules, fixed now

- If 5 fails, the budget is raised and the grid rerun before anything else is decided.
- If 3 holds, the noise limit of D-0008 (at most 5 percent) is lifted to 10 percent by a new decision that supersedes it. If 3 fails, the limit is restated with the converged shares: the cheapest noise among 10, 5 and 2 percent at which 10 readings reach 0.80 at both values.
- If 2 holds, C-0013 is withdrawn and the conclusion of D-0004 that a longer window does not help is superseded. If 2 fails, C-0013's plateau stands at the converged level, with its new numbers in a new claim.
- If 1 holds at a window of 3 lifetimes, the share in C-0012 is withdrawn as limited by the optimiser; its first part (with saturation in the fitted model the bias goes) is not in question.
