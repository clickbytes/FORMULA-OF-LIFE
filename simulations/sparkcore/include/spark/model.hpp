// sparkcore: the model of the 3D scene (maquette/spark-model.js) simulated exactly, event by event.
//
// One site, independent of the others (no exchange): a pool supplied at J while the drive is on, decaying at 1/tauP
// and assembling into a heritable unit at u while the drive is on; units and error copies lost at 1/tau(t); a unit makes
// a new unit at r(t) g, g = max(0, 1 - (units + copies) / K), heritable with probability q(t), else an error copy;
// optional influx I of units from outside until closure. The rates change in time (the scenarios of the scene), so the
// simulation uses thinning (Lewis and Shedler 1979): candidate events at a constant rate that bounds every true rate,
// each accepted with probability true rate / bound at its time. This is exact for the continuous-time process; the
// scene's model steps time by dt and is its approximation.
#pragma once
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <string>
#include <vector>

namespace spark {

inline uint64_t mix64(uint64_t z) {   // the SplitMix64 finaliser
    z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ull;
    z = (z ^ (z >> 27)) * 0x94D049BB133111EBull;
    return z ^ (z >> 31);
}
// SplitMix64. The seed is hashed into the starting state: with a linear start (seed * G + c, as in simulations/fitcore)
// consecutive seeds give the same stream shifted by one draw, so sites or replicates seeded i and i + 1 are dependent.
struct Rng {
    uint64_t s;
    explicit Rng(uint64_t seed) : s(mix64(seed + 0x632BE59BD9B4E019ull)) {}
    uint64_t next() {
        uint64_t z = (s += 0x9E3779B97F4A7C15ull);
        z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ull;
        z = (z ^ (z >> 27)) * 0x94D049BB133111EBull;
        return z ^ (z >> 31);
    }
    double uniform() { return (next() >> 11) * (1.0 / 9007199254740992.0); }
    double open01() { double x; do { x = uniform(); } while (x <= 0.0); return x; }
    double gauss() { return std::sqrt(-2.0 * std::log(open01())) * std::cos(6.283185307179586 * uniform()); }
    double exp(double rate) { return -std::log(open01()) / rate; }
};

struct Params {
    std::string scenario = "drying";
    double meanLogR = 0.1, spread = 0.3;
    int k = 5, m = 6;
    double K = 40, J = 1, u = 0.03, I = 0;
    int gspark = 10;
    double tau = 10, tauP = 2, cut = 200, close = 200, tEnd = 300;
    // Emigration to neighbouring sites while the site is open, as in maquette/spark-model.js, where it is a loss of the
    // chain. Only `site_chain_kept` reads it: `run_site` simulates one site alone, with no neighbours to send units to,
    // so it has nothing to apply it to. It is not a command-line option for that reason, and it exists so that the
    // chain can be compared with the JavaScript one at the JavaScript default (mig = 0.01) and not only at zero.
    double mig = 0;
};

// The five scenarios of the scene. Anything else ran as 'fixed' without a word, so a misspelling gave plausible output.
inline bool known_scenario(const std::string& s) {
    return s == "drying" || s == "cycles" || s == "mineral" || s == "copies" || s == "fixed";
}

inline double smooth(double t, double a, double b) {
    double x = std::fmin(1.0, std::fmax(0.0, (t - a) / (b - a)));
    return x * x * (3 - 2 * x);
}
inline double fidelity(int m, int k) { return std::pow(1.0 - std::pow(2.0, -m), k); }

struct Cond { double fr, ftau, q; };

// The scenarios of maquette/spark-model.js, in lifetimes: conditions improve from 2 tau to 14 tau; cycles of 3 tau.
inline Cond conditions(const Params& p, double t) {
    double fr = 1, ftau = 1;
    int m = p.m;
    const double T1 = 2 * p.tau, T2 = 14 * p.tau;
    if (p.scenario == "drying") fr = 0.125 / (1 - 0.875 * smooth(t, T1, T2));
    else if (p.scenario == "cycles") fr = std::pow(10.0, -0.45 + 0.45 * std::sin(2 * M_PI * t / (3 * p.tau) - M_PI / 2));
    else if (p.scenario == "mineral") ftau = std::pow(10.0, -0.824 * (1 - smooth(t, T1, T2)));
    else if (p.scenario == "copies") m = 1 + (int)std::lround((p.m - 1) * smooth(t, T1, T2));
    return {fr, ftau, fidelity(m, p.k)};
}
// Strict bounds over the whole run: fr <= 1 and ftau >= its minimum in every scenario.
inline double frMax(const Params&) { return 1.0; }
inline double ftauMin(const Params& p) { return p.scenario == "mineral" ? std::pow(10.0, -0.824) : 1.0; }

// Thinning is exact only while the candidate rate bounds the true rate. The bounds above are right for the five scenarios
// here (fr peaks at exactly 1 in drying and cycles, ftau bottoms at its minimum in mineral). A scenario ported from the
// JavaScript model could break that: its 'env' scenario has fr = a cycle's concentration, which exceeds 1. Then the
// acceptance probability would pass 1 and the simulation would be wrong without a sign, so it stops instead.
inline void require_bound(double rate, double bound, const char* what) {
    if (rate > bound * (1 + 1e-9)) {
        std::fprintf(stderr, "sparkcore: the %s rate %.9g exceeds its thinning bound %.9g; the scenario needs a larger bound\n",
                     what, rate, bound);
        std::abort();
    }
}

struct Unit { int gen; float rootBirth; };

struct SiteResult {
    bool kept = false;          // holds a heritable unit at tEnd
    double founded = -1;        // founding time of the earliest lineage alive at tEnd
    double ignited = -1;        // first time a lineage reached gspark generations on the site
    long events = 0;
    long founders = 0;          // units assembled from the pool or arrived by influx
};

inline SiteResult run_site(const Params& p, double base, uint64_t seed) {
    Rng rng(seed);
    const double qRef = fidelity(p.m, p.k), rRef = std::pow(10.0, base) / (qRef * p.tau);
    const double bMax = rRef * frMax(p), dMax = 1.0 / (p.tau * ftauMin(p)), poolRate = 1.0 / p.tauP + p.u;
    std::vector<Unit> units;
    units.reserve(128);
    long copies = 0, pool = 0;
    SiteResult out;
    double t = 0;
    for (;;) {
        const double U = (double)units.size(), C = (double)copies, P = (double)pool;
        const double wDeath = (U + C) * dMax, wBirth = U * bMax, wPool = P * poolRate, wJ = p.J, wI = p.I;
        const double total = wDeath + wBirth + wPool + wJ + wI;
        t += rng.exp(total);
        if (t >= p.tEnd) break;
        out.events++;
        const bool drive = t < p.cut, open = t < p.close;
        double x = rng.uniform() * total;
        if ((x -= wDeath) < 0) {                       // a unit or a copy is lost
            const Cond c = conditions(p, t);
            require_bound(1.0 / (p.tau * c.ftau), dMax, "loss");
            if (rng.uniform() * dMax >= 1.0 / (p.tau * c.ftau)) continue;
            const double pick = rng.uniform() * (U + C);
            if (pick < U) { size_t i = (size_t)pick; units[i] = units.back(); units.pop_back(); }
            else copies--;
        } else if ((x -= wBirth) < 0) {                // a unit makes a new one
            const Cond c = conditions(p, t);
            const double g = std::fmax(0.0, 1.0 - (U + C) / p.K);
            require_bound(rRef * c.fr * g, bMax, "birth");
            if (rng.uniform() * bMax >= rRef * c.fr * g) continue;
            const Unit& parent = units[(size_t)(rng.uniform() * U)];
            if (rng.uniform() < c.q) {
                Unit child{parent.gen + 1, parent.rootBirth};
                if (child.gen >= p.gspark && out.ignited < 0) out.ignited = t;
                units.push_back(child);
            } else copies++;
        } else if ((x -= wPool) < 0) {                 // a pool particle decays or assembles
            if (rng.uniform() * poolRate < 1.0 / p.tauP) pool--;
            else if (drive) { pool--; units.push_back(Unit{0, (float)t}); out.founders++; }
        } else if ((x -= wJ) < 0) {                    // supply to the pool
            if (drive) pool++;
        } else {                                       // influx of a unit from outside
            if (open) { units.push_back(Unit{0, (float)t}); out.founders++; }
        }
    }
    out.kept = !units.empty();
    if (out.kept) {
        double f = 1e300;
        for (const Unit& u : units) f = std::fmin(f, (double)u.rootBirth);
        out.founded = f;
    }
    return out;
}

// The site as one chain (maquette/spark-model.js, sparkSiteChain): P(the site holds a unit at tEnd).
// Fext (optional, one value per step): extra founders per unit time, e.g. units arriving from neighbours (Q-0017).
// The arithmetic is the same as the JavaScript chain's but not in the same order: it adds the three flows into Q[m]
// one after another and then P[m] += Q[m], where the JavaScript sums them as pm + ((carry - out) + down). The two agree
// to rounding, about 1e-12, and not bit for bit; a comparison needs a tolerance.
inline double site_chain_kept(const Params& p, double base, double h = 0.05, const std::vector<double>* Fext = nullptr) {
    const int n = (int)std::lround(p.tEnd / h);
    const double qRef = fidelity(p.m, p.k), rRef = std::pow(10.0, base) / (qRef * p.tau);
    const int N = std::max(1, (int)std::floor(qRef * p.K)) + 12;
    std::vector<double> P(N + 1, 0.0), Q(N + 1);
    P[0] = 1;
    double pool = 0;
    for (int i = 0; i < n; i++) {
        const double t = (i + 0.5) * h;
        const Cond c = conditions(p, t);
        const bool drive = t < p.cut, open = t < p.close;
        const double b = rRef * c.fr * c.q, d = 1.0 / (p.tau * c.ftau) + (open ? p.mig : 0.0), cap = c.q * p.K;
        const double k = 1.0 / p.tauP + (drive ? p.u : 0.0), target = drive ? p.J / k : 0.0;
        pool = target + (pool - target) * std::exp(-k * h / 2);
        const double F = (drive ? p.u * pool : 0.0) + (open ? p.I : 0.0) + (Fext ? (*Fext)[i] : 0.0);
        pool = target + (pool - target) * std::exp(-k * h / 2);
        const double maxRate = N * (b + d) + F;
        const int sub = std::max(1, (int)std::ceil(h * maxRate / 0.3));
        const double hs = h / sub;
        for (int s = 0; s < sub; s++) {
            std::fill(Q.begin(), Q.end(), 0.0);
            for (int m = 0; m <= N; m++) {
                if (P[m] == 0) continue;
                const double lam = m * b * std::fmax(0.0, 1.0 - m / cap), mu = m * d, imm = m < N ? F : 0.0;
                Q[m] -= hs * (lam + mu + imm) * P[m];
                if (m < N) Q[m + 1] += hs * (lam + imm) * P[m];
                if (m > 0) Q[m - 1] += hs * mu * P[m];
            }
            for (int m = 0; m <= N; m++) P[m] += Q[m];
        }
    }
    return 1 - P[0];
}

}  // namespace spark
