#!/bin/bash
# A/B interleaved: cada rodada executa as 4 variantes em sequencia, 1 rep.
# O minimo por variante ao longo das rodadas e robusto a interferencia externa
# (interferencia so ADICIONA tempo).
N=$1; ROUNDS=$2
declare -A best
for v in base sodiv sosys opt; do best[$v]=999999; done
for r in $(seq 1 $ROUNDS); do
  for v in base sodiv sosys opt; do
    t=$(./$v.exe $N 1 | sed -n 's/.*min=\s*\([0-9.]*\)s.*/\1/p')
    cur=${best[$v]}
    best[$v]=$(awk -v a="$t" -v b="$cur" 'BEGIN{print (a<b)?a:b}')
  done
done
echo "N=$N  rodadas=$ROUNDS  (minimo por variante, A/B interleaved)"
b=${best[base]}
for v in base sodiv sosys opt; do
  awk -v n="$v" -v t="${best[$v]}" -v b="$b" 'BEGIN{printf "  %-8s %8.4fs   speedup %.3fx\n", n, t, b/t}'
done
