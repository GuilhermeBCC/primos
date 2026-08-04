#!/bin/bash
N=$1; ROUNDS=$2; shift 2; VS="$@"
declare -A best; for v in $VS; do best[$v]=999999; done
for r in $(seq 1 $ROUNDS); do for v in $VS; do
  t=$(./$v.exe $N 1 | sed -n 's/.*min=\s*\([0-9.]*\)s.*/\1/p')
  best[$v]=$(awk -v a="$t" -v b="${best[$v]}" 'BEGIN{print (a<b)?a:b}')
done; done
echo "N=$N rodadas=$ROUNDS"; b=${best[base]}
for v in $VS; do awk -v n="$v" -v t="${best[$v]}" -v b="$b" 'BEGIN{printf "  %-10s %8.4fs  %.3fx\n", n, t, b/t}'; done
