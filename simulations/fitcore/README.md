# fitcore: the fit study of I-0002, compiled for CPU threads and CUDA

The test model of I-0001 and I-0002 and its Nelder–Mead fit are written once, in `include/fol/model.hpp`. The same code is compiled for the CPU (threads, one replicate per task) and for CUDA (one GPU thread per replicate). The Python study `analysis/q0002/fit_study.py` remains the reference, and this is a faster copy of it.

## Build and run

```sh
cmake -S simulations/fitcore -B simulations/fitcore/build -G Ninja      # finds nvcc if installed
cmake --build simulations/fitcore/build
simulations/fitcore/build/test_model simulations/fitcore/tests/reference.json
simulations/fitcore/build/fitcore --reps 100 --sat 1 --window 30 --out results.json         # CPU
simulations/fitcore/build/fitcore_cuda --reps 10000 --sat 1 --window 120 --out results.json # GPU, if built
```

The CUDA target is built only when CMake finds a CUDA compiler. The default architecture is 86 (RTX 30xx, such as the author's 3070 Ti). Override it with `-DCMAKE_CUDA_ARCHITECTURES=...`. The CUDA backend has been **compiled but never run**. The machine this was written on has only Intel graphics.

`tools/check_cuda_compile.sh` builds it for sm_86 without nvcc and without a GPU. It uses clang's CUDA front end plus the headers, ptxas and libdevice from PyPI wheels. On 2026-12-07 the kernel `fol::k_replicates` compiled to PTX and sm_86 machine code with these figures:

- 162 registers;
- a 2,896-byte stack frame;
- no spills.

The host side compiled as well. With 162 registers at most about 400 threads stay resident per multiprocessor, so the GPU pays off at thousands of replicates, not hundreds. The large stack comes from the per-thread Nelder–Mead simplex and the observation buffers.

Before the GPU results are used, its first run on a CUDA machine must reproduce the CPU results within sampling error.

## What is checked

- `tests/test_model.cpp` compares the observables of the saturating truth at R = 0.9 and 1.1 with the Python reference. They agree to within 1e-9 relative. `tests/make_reference.py` writes the reference from `fit_study.py`.
- With noise-free data, the cost at the true parameters is zero.
- Replicates are not identical to Python's, because the random generator differs. The comparison is statistical. For the second I-0002 run (`--sat 1`, 100 replicates, `tests/cpu_sat_100.json`), the share of replicates on the correct side of one is 0.71, 0.60, 0.74 and 0.63. Python gave 0.68, 0.63, 0.71 and 0.70. The binomial standard error at 100 replicates is about 0.046.

## Speed

On this machine (16 threads), the four conditions of 100 replicates each take 1.8 s. The Python reference took about 20 minutes. One GPU thread runs one complete fit, so a GPU pays off only with thousands of replicates or with longer windows.

## Limits

- Model and optimiser are copied from the Python study. A mistake in one is a mistake in both, and the reference test catches only a difference between them.
- The window `--window` is a free argument. Q-0006 asks which length separates R just below one from just above it.
