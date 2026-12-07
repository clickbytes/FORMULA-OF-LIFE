// sparkcore: ensembles of independent sites, simulated exactly (include/spark/model.hpp), with the site chain's
// prediction for each site. Writes one JSON object.
//   sparkcore --scenario drying --sites 128000 --seed 1 --K 40 [--J 1 --u 0.03 --I 0 --cut 200 --close 200 --tEnd 300
//             --meanLogR 0.1 --spread 0.3 --threads N --no-chain] --out result.json
#include "spark/model.hpp"

#include <algorithm>
#include <atomic>
#include <chrono>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <thread>
#include <vector>

using namespace spark;

static double median(std::vector<double> v) {
    if (v.empty()) return -1;
    std::sort(v.begin(), v.end());
    size_t n = v.size();
    return n % 2 ? v[n / 2] : 0.5 * (v[n / 2 - 1] + v[n / 2]);
}

int main(int argc, char** argv) {
    Params p;
    long sites = 12800;
    uint64_t seed = 1;
    int threads = (int)std::thread::hardware_concurrency();
    bool chain = true;
    const char* out = nullptr;
    for (int i = 1; i < argc; i++) {
        auto is = [&](const char* s) { return !std::strcmp(argv[i], s) && i + 1 < argc; };
        if (!std::strcmp(argv[i], "--no-chain")) chain = false;
        else if (is("--scenario")) p.scenario = argv[++i];
        else if (is("--sites")) sites = std::atol(argv[++i]);
        else if (is("--seed")) seed = std::strtoull(argv[++i], nullptr, 10);
        else if (is("--K")) p.K = std::atof(argv[++i]);
        else if (is("--k")) p.k = std::atoi(argv[++i]);
        else if (is("--m")) p.m = std::atoi(argv[++i]);
        else if (is("--J")) p.J = std::atof(argv[++i]);
        else if (is("--u")) p.u = std::atof(argv[++i]);
        else if (is("--I")) p.I = std::atof(argv[++i]);
        else if (is("--cut")) p.cut = std::atof(argv[++i]);
        else if (is("--close")) p.close = std::atof(argv[++i]);
        else if (is("--tEnd")) p.tEnd = std::atof(argv[++i]);
        else if (is("--meanLogR")) p.meanLogR = std::atof(argv[++i]);
        else if (is("--spread")) p.spread = std::atof(argv[++i]);
        else if (is("--threads")) threads = std::atoi(argv[++i]);
        else if (is("--out")) out = argv[++i];
        else { std::fprintf(stderr, "unknown option %s\n", argv[i]); return 2; }
    }
    if (!known_scenario(p.scenario)) {
        std::fprintf(stderr, "unknown scenario '%s': drying, cycles, mineral, copies or fixed\n", p.scenario.c_str());
        return 2;
    }
    threads = std::max(1, threads);
    auto t0 = std::chrono::steady_clock::now();

    // the sites' log10 R: a stream of its own, so that a site's value does not depend on how the run is split
    std::vector<double> base(sites);
    Rng zr(seed ^ 0xA5A5A5A5DEADBEEFull);
    for (long i = 0; i < sites; i++) base[i] = p.meanLogR + p.spread * zr.gauss();

    std::vector<SiteResult> res(sites);
    std::atomic<long> next{0};
    auto work = [&]() { for (long i; (i = next++) < sites;) res[i] = run_site(p, base[i], seed * 1000003ull + (uint64_t)i); };
    std::vector<std::thread> pool;
    for (int k = 0; k < threads; k++) pool.emplace_back(work);
    for (auto& th : pool) th.join();
    double simSeconds = std::chrono::duration<double>(std::chrono::steady_clock::now() - t0).count();

    // the site chain on a grid of bases, interpolated, as in analysis/q0014/sat_test.js
    std::vector<double> pred;
    if (chain) {
        const int G = 161;
        double lo = *std::min_element(base.begin(), base.end()), hi = *std::max_element(base.begin(), base.end());
        if (hi <= lo) hi = lo + 1e-9;
        std::vector<double> grid(G);
        std::atomic<int> gi{0};
        auto gwork = [&]() { for (int g; (g = gi++) < G;) grid[g] = site_chain_kept(p, lo + (hi - lo) * g / (G - 1)); };
        std::vector<std::thread> gp;
        for (int k = 0; k < threads; k++) gp.emplace_back(gwork);
        for (auto& th : gp) th.join();
        pred.resize(sites);
        for (long i = 0; i < sites; i++) {
            double x = (base[i] - lo) / (hi - lo) * (G - 1);
            int a = std::min(G - 2, std::max(0, (int)x));
            double w = x - a;
            pred[i] = grid[a] * (1 - w) + grid[a + 1] * w;
        }
    }
    double seconds = std::chrono::duration<double>(std::chrono::steady_clock::now() - t0).count();

    long kept = 0, events = 0, founders = 0;
    std::vector<double> founded, ignited;
    for (long i = 0; i < sites; i++) {
        kept += res[i].kept;
        events += res[i].events;
        founders += res[i].founders;
        if (res[i].kept) founded.push_back(res[i].founded);
        if (res[i].ignited >= 0) ignited.push_back(res[i].ignited);
    }
    FILE* f = out ? std::fopen(out, "w") : stdout;
    std::fprintf(f, "{\"engine\": \"sparkcore exact (thinning)\", \"scenario\": \"%s\", \"sites\": %ld, \"seed\": %llu, \"K\": %g, \"J\": %g, \"u\": %g, "
                    "\"I\": %g, \"cut\": %g, \"close\": %g, \"tEnd\": %g, \"meanLogR\": %g, \"spread\": %g,\n",
                 p.scenario.c_str(), sites, (unsigned long long)seed, p.K, p.J, p.u, p.I, p.cut, p.close, p.tEnd, p.meanLogR, p.spread);
    std::fprintf(f, " \"observed_keep\": %.6f, \"observed_median_founding\": %.4f, \"sites_ignited\": %ld, \"median_ignition\": %.4f,\n",
                 (double)kept / sites, median(founded), (long)ignited.size(), median(ignited));
    if (chain) {
        double mean = 0;
        for (double v : pred) mean += v;
        std::fprintf(f, " \"predicted_keep_chain\": %.6f,\n \"bins\": [", mean / sites);
        const double edges[] = {0, 0.2, 0.4, 0.6, 0.8, 1.0000001};
        for (int b = 0; b < 5; b++) {
            long n = 0, k = 0; double s = 0;
            for (long i = 0; i < sites; i++) if (pred[i] >= edges[b] && pred[i] < edges[b + 1]) { n++; s += pred[i]; k += res[i].kept; }
            std::fprintf(f, "%s{\"from\": %.1f, \"sites\": %ld, \"predicted\": %.6f, \"observed\": %.6f}", b ? ", " : "", edges[b], n,
                         n ? s / n : -1.0, n ? (double)k / n : -1.0);
        }
        std::fprintf(f, "],\n");
    }
    std::fprintf(f, " \"mean_founders\": %.5f,\n", (double)founders / sites);
    std::fprintf(f, " \"events\": %ld, \"threads\": %d, \"seconds_simulation\": %.2f, \"seconds\": %.2f}\n", events, threads, simSeconds, seconds);
    if (out) std::fclose(f);
    return 0;
}
