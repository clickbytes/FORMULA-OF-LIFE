// CUDA backend: one GPU thread per replicate fit. Built only when a CUDA compiler is found.
#include "study.hpp"
#include <cstdio>
#include <cuda_runtime.h>

namespace fol {
const char* backend_name() { return "cuda"; }

__global__ void k_replicates(Obs truth_obs, Config c, int reps, unsigned long long seed0, FitResult* out) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < reps) out[i] = replicate(truth_obs, c, seed0 + (unsigned long long)i);
}

#define CK(x) do { cudaError_t e = (x); if (e != cudaSuccess) { fprintf(stderr, "CUDA %s: %s\n", #x, cudaGetErrorString(e)); std::abort(); } } while (0)

std::vector<FitResult> run_condition(const Condition& cond, const Config& c0, int reps, uint64_t seed0) {
    Config c = c0;
    c.designs = cond.designs;
    double p[NPAR];
    truth(cond.R, p);
    Obs t;
    observe(p, true, c.k_true, c, t);
    FitResult* d = nullptr;
    CK(cudaMalloc(&d, sizeof(FitResult) * reps));
    int block = 64, grid = (reps + block - 1) / block;
    k_replicates<<<grid, block>>>(t, c, reps, (unsigned long long)seed0, d);
    CK(cudaGetLastError());
    CK(cudaDeviceSynchronize());
    std::vector<FitResult> out(reps);
    CK(cudaMemcpy(out.data(), d, sizeof(FitResult) * reps, cudaMemcpyDeviceToHost));
    CK(cudaFree(d));
    return out;
}
}  // namespace fol
