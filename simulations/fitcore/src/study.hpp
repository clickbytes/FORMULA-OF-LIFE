#pragma once
#include "fol/model.hpp"
#include <string>
#include <vector>

namespace fol {
struct Condition { double R; std::string designs_label; int designs; };
// Runs `reps` replicates of one condition; backend-specific (CPU threads or CUDA).
std::vector<FitResult> run_condition(const Condition& cond, const Config& c, int reps, uint64_t seed0);
const char* backend_name();
}
