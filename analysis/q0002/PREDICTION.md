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
