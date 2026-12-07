#!/usr/bin/env bash
# Q-0018: the fit studies with hashed seeds. FITCORE may point at a built binary; OUT is where the JSON files go.
set -euo pipefail
FITCORE=${FITCORE:-simulations/fitcore/build/fitcore}
OUT=${OUT:-analysis/q0018}
B="--reps 1000 --sat 1 --iters 1000 --starts 5 --seeding hashed"
for N in 10 64; do "$FITCORE" $B --window 120 --times $N --noise 0.02 --seed 7000 --out "$OUT/A_n${N}_s0.02.json" > /dev/null; echo "A n$N done"; done
for W in 30 120 240; do "$FITCORE" $B --window $W --seed 3000 --out "$OUT/B_window_$W.json" > /dev/null; echo "B window $W done"; done
for spec in "10 0.05" "20 0.05" "10 0.10"; do set -- $spec; "$FITCORE" $B --window 120 --times $1 --noise $2 --seed 7000 --out "$OUT/C_n$1_s$2.json" > /dev/null; echo "C n$1 s$2 done"; done
for S in 7001 7002 7003 7004; do "$FITCORE" $B --window 120 --times 10 --noise 0.05 --seed $S --out "$OUT/D_seed$S.json" > /dev/null; echo "D seed $S done"; done
