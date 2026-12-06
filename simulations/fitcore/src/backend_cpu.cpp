#include "study.hpp"
#include <thread>
#include <atomic>

namespace fol {
const char* backend_name() { return "cpu-threads"; }

std::vector<FitResult> run_condition(const Condition& cond, const Config& c0, int reps, uint64_t seed0) {
    Config c = c0;
    c.designs = cond.designs;
    double p[NPAR];
    truth(cond.R, p);
    Obs t;
    observe(p, true, c.k_true, c, t);                     // the truth always saturates
    std::vector<FitResult> out(reps);
    std::atomic<int> next{0};
    unsigned nt = std::thread::hardware_concurrency();
    if (nt == 0) nt = 1;
    std::vector<std::thread> pool;
    for (unsigned w = 0; w < nt; ++w)
        pool.emplace_back([&] {
            for (int i; (i = next++) < reps;) out[i] = replicate(t, c, seed0 + (uint64_t)i);
        });
    for (auto& th : pool) th.join();
    return out;
}
}  // namespace fol
