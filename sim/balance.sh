#!/bin/bash
# Two full games side by side, one line each with the hour of every milestone.
# sim/balance.sh 300        always playing actively
# sim/balance.sh 400 .3     active 30% of the time. Takes a few minutes.
cd "$(dirname "$0")/.."; mkdir -p build/node
for s in 1 2; do TAG=_$s node tools/run.mjs sim/clock.mjs h=${1:-300} a=${2:-1} s=$s > build/node/balance_$s.txt 2>&1 & done; wait
for s in 1 2; do echo "seed $s: $(grep -E 'Pass |Swap #1 |Format #1 |leap #1 |FINALE|rror' build/node/balance_$s.txt | sed 's/Pass //' | awk '{print $1" "$2" "$3}' | tr '\n' ',')"; done
