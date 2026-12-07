// fitcore: the I-0002 fit study, compiled. Usage:
//   fitcore [--reps N] [--sat 0|1] [--window T] [--seed S] [--out file.json]
// Prints one line per condition and writes JSON with the same fields as analysis/q0002/fit_study.py.
#include "study.hpp"
#include <algorithm>
#include <chrono>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <string>

using namespace fol;

static double pct(std::vector<double> v, double f) { std::sort(v.begin(), v.end()); return v[(size_t)(f * v.size())]; }

int main(int argc, char** argv) {
    Config c;
    int reps = 100;
    uint64_t seed0 = 0;
    std::string out = "results.json";
    // Every option takes one value. The loop used to stop at i + 1 < argc, which dropped a trailing option with no value
    // without a word ('fitcore --reps 1000 --sat' ran with sat = 0), and a misplaced flag shifted every later pair.
    for (int i = 1; i < argc; i += 2) {
        if (i + 1 >= argc) { fprintf(stderr, "option %s needs a value\n", argv[i]); return 2; }
        if (!strcmp(argv[i], "--reps")) reps = atoi(argv[i + 1]);
        else if (!strcmp(argv[i], "--sat")) c.fit_sat = atoi(argv[i + 1]);
        else if (!strcmp(argv[i], "--window")) c.t_win = atof(argv[i + 1]);
        else if (!strcmp(argv[i], "--seed")) seed0 = strtoull(argv[i + 1], nullptr, 10);
        else if (!strcmp(argv[i], "--out")) out = argv[i + 1];
        else if (!strcmp(argv[i], "--times")) c.n_times = atoi(argv[i + 1]);
        else if (!strcmp(argv[i], "--noise")) c.noise = atof(argv[i + 1]);
        else if (!strcmp(argv[i], "--iters")) c.iters = atoi(argv[i + 1]);
        else if (!strcmp(argv[i], "--starts")) c.starts = atoi(argv[i + 1]);
        else if (!strcmp(argv[i], "--seeding")) c.hashed = strcmp(argv[i + 1], "linear") != 0;
        else { fprintf(stderr, "unknown option %s\n", argv[i]); return 2; }
    }
    if (c.n_times < 1 || c.n_times > 64) { fprintf(stderr, "--times must be 1 to 64\n"); return 2; }
    if ((int)llround(c.t_win / c.n_times / c.dt) < 1) { fprintf(stderr, "window too short for that many readings\n"); return 2; }
    Condition conds[] = {{0.9, "all five", 0x1F}, {0.9, "D2+D3+D4", 0x0E}, {1.1, "all five", 0x1F}, {1.1, "D2+D3+D4", 0x0E}};
    FILE* f = fopen(out.c_str(), "w");
    if (!f) { perror(out.c_str()); return 1; }
    fprintf(f, "{\n \"backend\": \"%s\", \"reps\": %d, \"fit_sat\": %d, \"t_win\": %g, \"seed0\": %llu, \"n_times\": %d, \"noise\": %g, \"iters\": %d, \"starts\": %d, \"seeding\": \"%s\",\n \"conditions\": [\n",
            backend_name(), reps, c.fit_sat, c.t_win, (unsigned long long)seed0, c.n_times, c.noise, c.iters, c.starts, c.hashed ? "hashed" : "linear");
    for (int k = 0; k < 4; ++k) {
        auto t0 = std::chrono::steady_clock::now();
        auto res = run_condition(conds[k], c, reps, seed0 + 1000003ull * (k + 1));
        double secs = std::chrono::duration<double>(std::chrono::steady_clock::now() - t0).count();
        std::vector<double> R;
        for (auto& r : res) R.push_back(r.R_hat);
        int ok = 0;
        for (double x : R) ok += (x > 1) == (conds[k].R > 1);
        double med = pct(R, 0.5), lo = pct(R, 0.16), hi = pct(R, 0.84);
        std::vector<double> r;
        for (auto& x : res) r.push_back(x.p[RR]);
        double rmed = pct(r, 0.5), rspread = (pct(r, 0.84) - pct(r, 0.16)) / (2 * rmed);
        printf("R=%.1f %-9s median R_hat %.3f [%.3f, %.3f] correct side %.3f  spread r %.3f  (%.1f s)\n", conds[k].R,
               conds[k].designs_label.c_str(), med, lo, hi, (double)ok / reps, rspread, secs);
        fflush(stdout);
        fprintf(f, "  {\"R\": %g, \"designs\": \"%s\", \"median_R_hat\": %.6g, \"p16\": %.6g, \"p84\": %.6g, \"correct_side\": %.6g, \"rel_spread_r\": %.6g, \"seconds\": %.3f}%s\n",
                conds[k].R, conds[k].designs_label.c_str(), med, lo, hi, (double)ok / reps, rspread, secs, k < 3 ? "," : "");
    }
    fprintf(f, " ]\n}\n");
    fclose(f);
    return 0;
}
