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

The CUDA target is built only when CMake finds a CUDA compiler. The default architecture is 86 (RTX 30xx, such as the author's 3070 Ti). Override it with `-DCMAKE_CUDA_ARCHITECTURES=...`. The CUDA backend was **first run on 2026-12-07** on the author's RTX 3070 Ti, for the window of 12 lifetimes of I-0003 (`--reps 1000 --sat 1 --window 120 --seed 3000`, file `tests/cuda_120.json`). Every figure equals the CPU run with the same arguments (`analysis/q0006/window_120.json`) to six significant digits, and every share on the correct side of one is identical. `tests/test_fitcore_cuda.py` holds the comparison. The GPU and CPU use the same counter-based random numbers and the same code.

The GPU was slower than the CPU: 53 to 55 seconds per condition on the 3070 Ti, against 9 seconds on 16 CPU threads. Two reasons, recalled rather than measured here:

- consumer Ampere cards run double precision at 1/64 of their single-precision rate;
- 1,000 threads of 162 registers each do not fill the card.

The GPU would pay off only with single precision or with far more replicates.

`tools/check_cuda_compile.sh` builds the backend for sm_86 without nvcc or a GPU, using clang's CUDA front end and the headers, ptxas and libdevice from PyPI wheels. It reported 162 registers, a 2,896-byte stack and no spills.

## What is checked

- `tests/test_model.cpp` compares the observables of the saturating truth at R = 0.9 and 1.1 with the Python reference. They agree to within 1e-9 relative. `tests/make_reference.py` writes the reference from `fit_study.py`.
- With noise-free data, the cost at the true parameters is zero.
- Replicates are not identical to Python's, because the random generator differs. The comparison is statistical. For the second I-0002 run (`--sat 1`, 100 replicates, `tests/cpu_sat_100.json`), the share of replicates on the correct side of one is 0.71, 0.60, 0.74 and 0.63. Python gave 0.68, 0.63, 0.71 and 0.70. The binomial standard error at 100 replicates is about 0.046.

## Speed

On this machine (16 threads), the four conditions of 100 replicates each take 1.8 s. The Python reference took about 20 minutes. One GPU thread runs one complete fit, so a GPU pays off only with thousands of replicates or with longer windows.

## Limits

- Model and optimiser are copied from the Python study. A mistake in one is a mistake in both, and the reference test catches only a difference between them.
- `--iters N` and `--starts N` set the optimiser's budget: Nelder–Mead iterations per start (default 220) and starts per replicate (default 3).
- `--times N` sets the number of readings after the drive cut (1 to 64, default 10) and `--noise S` the relative measurement noise (default 0.10). The defaults reproduce I-0002 and I-0003.
- The window `--window` is a free argument. Q-0006 asks which length separates R just below one from just above it.

**Random streams.** Since 2026-12-07 each replicate's generator starts from a hash of its seed (`--seeding hashed`, the default). The runs before then started it linearly (`--seeding linear` reproduces them): SplitMix64 started at `seed * G + c`, with `G` its own increment, gives the replicates seeded `i` and `i + 1` the same stream shifted by one draw, so neighbouring replicates were dependent and the shares' sampling error was larger than the binomial one. Found with `simulations/sparkcore`; checked in Q-0018. Hashing does not separate runs whose `--seed` values are close: a run seeds replicate i with `seed + i`, so runs whose seeds differ by less than the number of replicates share replicates. Space independent runs by more than `--reps` (I-0012).
