#!/bin/sh
# research-meta
# id: research.tarefas.t-248.roda-psie
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-10-13
# atualizado_em: 2026-10-13
# Uso: roda-psie.sh <dir-com-exe>  -- roda psie_{orig,v2} em 10^6, 10^7, 10^8 em paralelo (saida em out_<n>_<k>.txt)
cd "$1" || exit 2
for n in orig v2; do for k in 6 7 8; do
  ( s=$(date +%s); ./psie_$n.exe 1$(printf '0%.0s' $(seq 1 $k)) > out_${n}_$k.txt 2> err_${n}_$k.txt; echo "parede_s=$(( $(date +%s) - s ))" > tempo_${n}_$k.txt ) &
done; done
wait
