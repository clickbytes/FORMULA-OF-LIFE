#!/usr/bin/env bash
# Compile the CUDA backend for sm_86 on a machine without an NVIDIA GPU or nvcc, to catch errors early.
# It uses clang's CUDA front end and the headers, ptxas and libdevice from PyPI wheels; it does not link
# or run anything, so it proves the code compiles for the target, not that it gives the right numbers.
#   simulations/fitcore/tools/check_cuda_compile.sh [workdir]
set -euo pipefail
W="${1:-$(mktemp -d)}"
python3 -m venv "$W/venv"
"$W/venv/bin/pip" install -q nvidia-cuda-nvcc-cu12 nvidia-cuda-runtime-cu12 nvidia-cuda-cccl-cu12 nvidia-curand-cu12
NV=$(echo "$W"/venv/lib/python3.*/site-packages/nvidia)
C="$W/cuda-root"
mkdir -p "$C/bin" "$C/include" "$C/lib64" "$C/nvvm"
cp -r "$NV/cuda_nvcc/bin/." "$C/bin/"
cp -r "$NV/cuda_nvcc/nvvm/." "$C/nvvm/"
for d in cuda_runtime cuda_cccl cuda_nvcc curand; do [ -d "$NV/$d/include" ] && cp -r "$NV/$d/include/." "$C/include/"; done
cp -r "$NV/cuda_runtime/lib/." "$C/lib64/"
cd "$(dirname "$0")/.."
F=(-std=c++20 -O2 -x cuda "--cuda-path=$C" --cuda-gpu-arch=sm_86 -Wno-unknown-cuda-version -Iinclude)
clang++ "${F[@]}" --cuda-device-only -S src/backend_cuda.cu -o "$W/backend_cuda.ptx"
clang++ "${F[@]}" --cuda-host-only -c src/backend_cuda.cu -o "$W/backend_cuda_host.o"
"$C/bin/ptxas" -arch=sm_86 -v "$W/backend_cuda.ptx" -o "$W/backend_cuda.cubin" 2>&1 | grep -E 'k_replicates|registers|stack' || true
echo "compiled for sm_86: $W/backend_cuda.cubin"
