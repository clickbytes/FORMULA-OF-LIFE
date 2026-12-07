// The test model of I-0001/I-0002 and its fit, written once for the CPU and for CUDA.
// Mirrors analysis/q0002/fit_study.py: same equations, step, observables, cost and optimiser.
// The random numbers differ (a counter-based generator here, Python's Mersenne Twister there),
// so replicates are not identical, only statistically comparable.
#pragma once
#include <cmath>
#include <cstdint>

#if defined(__CUDACC__)
#define FOL_HD __host__ __device__
#else
#define FOL_HD
#endif

namespace fol {

enum Par { J = 0, U, TAUP, INFLUX, RR, Q, TAU, KCAP, NPAR };   // KCAP used only when the fit carries saturation

struct Config {
    double dt = 0.05, t_pre = 30.0, t_win = 30.0;
    int n_times = 10;
    double noise = 0.10;
    int n_desc = 100;
    double k_true = 40.0;
    int fit_sat = 0;            // 1: the fitted model carries the saturation factor and K is free
    int designs = 0x1F;         // bit d-1 set: design Dd used (D1..D5); 0x1F all five, 0x0E is D2+D3+D4
    int starts = 3, iters = 220;
    int hashed = 1;             // 1: each replicate's generator starts from a hash of its seed; 0: the linear start of
                                // the runs before 2026-12-07, kept to reproduce them (consecutive seeds then share a stream)
    double step = 0.4;
};

struct Obs {                    // D1 stock, D2 tau, D3 series (n_times), D4 q, D5 closed stock
    double d1, d2, d4, d5;
    double d3[64];
};

FOL_HD inline void rhs(const double* p, bool sat, double kcap, double influx, double drive, const double* s, double* ds) {
    double P = s[0], N = s[1], W = s[2];
    double g = 1.0;
    if (sat) { g = 1.0 - (N + W) / kcap; if (g < 0) g = 0; }
    ds[0] = drive * p[J] - P / p[TAUP] - drive * p[U] * P;
    ds[1] = drive * p[U] * P + influx + g * p[RR] * p[Q] * N - N / p[TAU];
    ds[2] = g * p[RR] * (1 - p[Q]) * N - W / p[TAU];
}

// Integrate over time t from state s; if rec != nullptr, store N every `every` steps.
FOL_HD inline void run(const double* p, bool sat, double kcap, double influx, double t, double* s, double drive,
                       const Config& c, double* rec, int every) {
    int steps = (int)llround(t / c.dt);
    int n = 0;
    double k1[3], k2[3], k3[3], k4[3], tmp[3];
    for (int k = 0; k < steps; ++k) {
        rhs(p, sat, kcap, influx, drive, s, k1);
        for (int i = 0; i < 3; ++i) tmp[i] = s[i] + c.dt / 2 * k1[i];
        rhs(p, sat, kcap, influx, drive, tmp, k2);
        for (int i = 0; i < 3; ++i) tmp[i] = s[i] + c.dt / 2 * k2[i];
        rhs(p, sat, kcap, influx, drive, tmp, k3);
        for (int i = 0; i < 3; ++i) tmp[i] = s[i] + c.dt * k3[i];
        rhs(p, sat, kcap, influx, drive, tmp, k4);
        for (int i = 0; i < 3; ++i) s[i] += c.dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
        if (rec && (k + 1) % every == 0 && n < 64) rec[n++] = s[1];
    }
}

FOL_HD inline void observe(const double* p, bool sat, double kcap, const Config& c, Obs& o) {
    double pre[3] = {0, 0, 0}, closed[3] = {0, 0, 0};
    run(p, sat, kcap, p[INFLUX], c.t_pre, pre, 1.0, c, nullptr, 1);
    run(p, sat, kcap, 0.0, c.t_pre, closed, 1.0, c, nullptr, 1);
    o.d1 = pre[1] + pre[2];
    o.d2 = p[TAU];
    o.d4 = p[Q];
    o.d5 = closed[1] + closed[2];
    int every = (int)llround(c.t_win / c.n_times / c.dt);
    run(p, sat, kcap, p[INFLUX], c.t_win, pre, 0.0, c, o.d3, every);
}

// ---- counter-based random numbers (SplitMix64), the same on host and device ----
FOL_HD inline uint64_t mix64(uint64_t z) {
    z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ull;
    z = (z ^ (z >> 27)) * 0x94D049BB133111EBull;
    return z ^ (z >> 31);
}
struct Rng {
    uint64_t s;
    FOL_HD explicit Rng(uint64_t seed) : s(seed * 0x9E3779B97F4A7C15ull + 0x632BE59BD9B4E019ull) {}
    FOL_HD uint64_t next() {
        uint64_t z = (s += 0x9E3779B97F4A7C15ull);
        z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ull;
        z = (z ^ (z >> 27)) * 0x94D049BB133111EBull;
        return z ^ (z >> 31);
    }
    FOL_HD double uniform() { return (next() >> 11) * (1.0 / 9007199254740992.0); }
    FOL_HD double gauss() {
        double u1 = uniform(), u2 = uniform();
        if (u1 < 1e-300) u1 = 1e-300;
        return sqrt(-2.0 * log(u1)) * cos(6.283185307179586 * u2);
    }
};

FOL_HD inline void noisy(const Obs& o, const Config& c, Rng& rng, Obs& out) {
    out = o;
    int hits = 0;
    for (int i = 0; i < c.n_desc; ++i) hits += rng.uniform() < o.d4;
    double f = (double)hits / c.n_desc;
    out.d4 = f < 0.005 ? 0.005 : (f > 0.995 ? 0.995 : f);
    out.d1 = o.d1 * exp(rng.gauss() * c.noise);
    out.d2 = o.d2 * exp(rng.gauss() * c.noise);
    for (int i = 0; i < c.n_times; ++i) out.d3[i] = o.d3[i] * exp(rng.gauss() * c.noise);
    out.d5 = o.d5 * exp(rng.gauss() * c.noise);
}

FOL_HD inline double sqlog(double a, double b, double noise) {
    double x = log(a > 1e-12 ? a : 1e-12) - log(b > 1e-12 ? b : 1e-12);
    return x * x / (noise * noise);
}

FOL_HD inline double cost(const double* theta, int npar, const Obs& data, const Config& c) {
    double p[NPAR];
    for (int i = 0; i < npar; ++i) p[i] = exp(theta[i]);
    double minp = 1e300;
    for (int i = 0; i < npar; ++i) minp = p[i] < minp ? p[i] : minp;
    double kcap = npar > KCAP ? p[KCAP] : c.k_true;
    if (p[Q] >= 1.0 || p[RR] > 5 || p[TAU] > 500 || minp < 1e-6 || kcap > 1e5) return 1e9;
    Obs m;
    observe(p, c.fit_sat != 0, kcap, c, m);
    double s = 0;
    if (c.designs & 1) s += sqlog(data.d1, m.d1, c.noise);
    if (c.designs & 2) s += sqlog(data.d2, m.d2, c.noise);
    if (c.designs & 4) for (int i = 0; i < c.n_times; ++i) s += sqlog(data.d3[i], m.d3[i], c.noise);
    if (c.designs & 8) s += (data.d4 - m.d4) * (data.d4 - m.d4) / (0.05 * 0.05);
    if (c.designs & 16) s += sqlog(data.d5, m.d5, c.noise);
    return s;
}

// Nelder-Mead exactly as in fit_study.py: reflection, expansion, inside contraction, shrink.
FOL_HD inline double nelder_mead(const Obs& data, const Config& c, int n, double* x0) {
    double pts[NPAR + 1][NPAR], vals[NPAR + 1];
    for (int i = 0; i <= n; ++i) {
        for (int j = 0; j < n; ++j) pts[i][j] = x0[j] + ((i > 0 && j == i - 1) ? c.step : 0.0);
        vals[i] = cost(pts[i], n, data, c);
    }
    for (int it = 0; it < c.iters; ++it) {
        for (int a = 1; a <= n; ++a)                       // insertion sort by value, stable like Python's sorted
            for (int b = a; b > 0 && vals[b] < vals[b - 1]; --b) {
                double tv = vals[b]; vals[b] = vals[b - 1]; vals[b - 1] = tv;
                for (int j = 0; j < n; ++j) { double t = pts[b][j]; pts[b][j] = pts[b - 1][j]; pts[b - 1][j] = t; }
            }
        double cen[NPAR], xr[NPAR], xe[NPAR], xc[NPAR];
        for (int j = 0; j < n; ++j) { cen[j] = 0; for (int i = 0; i < n; ++i) cen[j] += pts[i][j]; cen[j] /= n; }
        for (int j = 0; j < n; ++j) xr[j] = cen[j] + (cen[j] - pts[n][j]);
        double fr = cost(xr, n, data, c);
        if (fr < vals[0]) {
            for (int j = 0; j < n; ++j) xe[j] = cen[j] + 2 * (cen[j] - pts[n][j]);
            double fe = cost(xe, n, data, c);
            if (fe < fr) { for (int j = 0; j < n; ++j) pts[n][j] = xe[j]; vals[n] = fe; }
            else { for (int j = 0; j < n; ++j) pts[n][j] = xr[j]; vals[n] = fr; }
        } else if (fr < vals[n - 1]) {
            for (int j = 0; j < n; ++j) pts[n][j] = xr[j]; vals[n] = fr;
        } else {
            for (int j = 0; j < n; ++j) xc[j] = cen[j] + 0.5 * (pts[n][j] - cen[j]);
            double fc = cost(xc, n, data, c);
            if (fc < vals[n]) { for (int j = 0; j < n; ++j) pts[n][j] = xc[j]; vals[n] = fc; }
            else {
                for (int i = 1; i <= n; ++i) {
                    for (int j = 0; j < n; ++j) pts[i][j] = pts[0][j] + 0.5 * (pts[i][j] - pts[0][j]);
                    vals[i] = cost(pts[i], n, data, c);
                }
            }
        }
    }
    int best = 0;
    for (int i = 1; i <= n; ++i) if (vals[i] < vals[best]) best = i;
    for (int j = 0; j < n; ++j) x0[j] = pts[best][j];
    return vals[best];
}

// The true parameters of I-0001 at a given R.
FOL_HD inline void truth(double R, double* p) {
    p[J] = 1.0; p[U] = 0.5; p[TAUP] = 2.0; p[INFLUX] = 0.05; p[TAU] = 10.0; p[Q] = 0.9;
    p[RR] = R / (p[Q] * p[TAU]);
    p[KCAP] = 40.0;
}

struct FitResult { double R_hat; double p[NPAR]; double cost; };

// One replicate: noisy data from the saturating truth, best of `starts` fits.
FOL_HD inline FitResult replicate(const Obs& truth_obs, const Config& c, uint64_t seed) {
    // With the linear start (seed * G + c) the replicates seeded i and i + 1 draw the same stream shifted by one draw.
    Rng rng(c.hashed ? mix64(seed + 0x632BE59BD9B4E019ull) : seed);
    Obs data;
    noisy(truth_obs, c, rng, data);
    int n = c.fit_sat ? NPAR : KCAP;
    double base[NPAR];
    truth(1.0, base);
    base[RR] = 0.1;
    base[KCAP] = c.k_true;
    FitResult best;
    best.cost = 1e300;
    for (int s = 0; s < c.starts; ++s) {
        double x[NPAR];
        for (int j = 0; j < n; ++j) x[j] = log(base[j]) + rng.gauss() * 0.5;
        double v = nelder_mead(data, c, n, x);
        if (v < best.cost) {
            best.cost = v;
            for (int j = 0; j < n; ++j) best.p[j] = exp(x[j]);
            if (n == KCAP) best.p[KCAP] = c.k_true;
        }
    }
    best.R_hat = best.p[RR] * best.p[Q] * best.p[TAU];
    return best;
}

}  // namespace fol
