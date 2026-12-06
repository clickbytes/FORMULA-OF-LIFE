// Checks of the compiled model against the Python reference (tests/reference.json, written by
// tests/make_reference.py from analysis/q0002/fit_study.py) and basic properties of the fit.
#include "fol/model.hpp"
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <sstream>
#include <string>
#include <vector>

using namespace fol;
static int fails = 0;
#define CHECK(cond, ...) do { if (!(cond)) { ++fails; printf("FAIL: " __VA_ARGS__); printf("\n"); } } while (0)

static std::vector<double> numbers_after(const std::string& s, const std::string& key) {
    std::vector<double> v;
    size_t i = s.find("\"" + key + "\"");
    if (i == std::string::npos) return v;
    i = s.find('[', i);
    size_t j = s.find(']', i);
    std::stringstream ss(s.substr(i + 1, j - i - 1));
    std::string tok;
    while (std::getline(ss, tok, ',')) v.push_back(std::stod(tok));
    return v;
}

int main(int argc, char** argv) {
    std::ifstream in(argc > 1 ? argv[1] : "tests/reference.json");
    std::stringstream buf;
    buf << in.rdbuf();
    std::string ref = buf.str();
    CHECK(!ref.empty(), "reference file missing");
    Config c;
    for (double R : {0.9, 1.1}) {
        double p[NPAR];
        truth(R, p);
        Obs o;
        observe(p, true, 40.0, c, o);
        char key[32];
        snprintf(key, sizeof key, "R%.1f", R);
        auto v = numbers_after(ref, key);              // d1, d2, d3[10], d4, d5 from Python
        CHECK(v.size() == 14, "reference for %s has %zu numbers", key, v.size());
        if (v.size() == 14) {
            double got[14] = {o.d1, o.d2};
            for (int i = 0; i < 10; ++i) got[2 + i] = o.d3[i];
            got[12] = o.d4; got[13] = o.d5;
            for (int i = 0; i < 14; ++i)
                CHECK(std::fabs(got[i] - v[i]) <= 1e-9 * (1 + std::fabs(v[i])), "%s observable %d: C++ %.12g, Python %.12g", key, i, got[i], v[i]);
        }
    }
    // Noise-free data: the saturating fit started at the truth stays at its cost of zero.
    {
        Config cs; cs.fit_sat = 1;
        double p[NPAR]; truth(1.1, p);
        Obs o; observe(p, true, 40.0, cs, o);
        double x[NPAR]; for (int j = 0; j < NPAR; ++j) x[j] = std::log(p[j]);
        CHECK(cost(x, NPAR, o, cs) < 1e-18, "cost at the truth is not zero");
    }
    // The random generator is deterministic.
    { Rng a(7), b(7); CHECK(a.next() == b.next(), "rng not deterministic"); }
    printf(fails ? "%d check(s) failed\n" : "all checks passed\n", fails);
    return fails ? 1 : 0;
}
