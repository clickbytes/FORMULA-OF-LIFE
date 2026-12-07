// Checks of the exact site simulation against results known in closed form.
#include "spark/model.hpp"

#include <cstdio>
#include <cstdlib>

using namespace spark;

static int failures = 0;
static void check(bool ok, const char* what, double a, double b) {
    std::printf("%s %s: %.5f against %.5f\n", ok ? "ok  " : "FAIL", what, a, b);
    if (!ok) failures++;
}

int main() {
    // With q = 1 (no essential kinds, so no error copies) the event simulation and the site chain describe the same
    // continuous-time process: founders from the pool, births n b g(n), losses n d. The chain is solved numerically,
    // the simulation is exact, so they must agree within sampling error.
    Params p;
    p.scenario = "fixed";
    p.k = 0;              // q = 1: no error copies, so the chain is exact
    p.K = 30;
    p.cut = 200; p.close = 200; p.tEnd = 300;
    const double bases[] = {-0.1, 0.05, 0.2};
    for (double base : bases) {
        const long n = 40000;
        long kept = 0;
        for (long i = 0; i < n; i++) kept += run_site(p, base, 777 + (uint64_t)i).kept;
        const double obs = (double)kept / n, pred = site_chain_kept(p, base, 0.02);
        const double se = std::sqrt(pred * (1 - pred) / n);
        char what[96];
        std::snprintf(what, sizeof what, "q = 1, log10 R = %.2f, share kept (4 SE = %.4f)", base, 4 * se);
        check(std::fabs(obs - pred) < 4 * se + 0.002, what, obs, pred);
    }
    return failures ? 1 : 0;
}
