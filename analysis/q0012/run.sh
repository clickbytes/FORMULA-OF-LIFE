#!/usr/bin/env bash
# Q-0012 grid. FITCORE may point at a built simulations/fitcore binary; OUT is where the JSON files go.
set -euo pipefail
FITCORE=${FITCORE:-simulations/fitcore/build/fitcore}
OUT=${OUT:-analysis/q0012}
B="--reps 1000 --sat 1 --iters 1000 --starts 5"
for W in 30 60 120 240; do "$FITCORE" $B --window $W --seed 3000 --out "$OUT/window_$W.json" > /dev/null; echo "window $W done"; done
for S in 0.10 0.05; do for N in 10 20 40 64; do "$FITCORE" $B --window 120 --times $N --noise $S --seed 7000 --out "$OUT/n${N}_s$S.json" > /dev/null; echo "n$N s$S done"; done; done
"$FITCORE" --reps 1000 --sat 1 --iters 3000 --starts 5 --window 120 --seed 3000 --out "$OUT/window_120_i3000.json" > /dev/null; echo "convergence done"
