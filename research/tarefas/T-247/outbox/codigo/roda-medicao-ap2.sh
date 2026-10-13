#!/bin/sh
# research-meta
# id: research.tarefas.t-247.roda-medicao-ap2
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-10-13
# atualizado_em: 2026-10-13
#
# Gera, compila e roda a medicao de T-247 para as quatro fontes. Executar a partir da raiz do repositorio.
# Uso: sh research/tarefas/T-247/outbox/codigo/roda-medicao-ap2.sh <pasta-temporaria-fora-do-repositorio>
set -e
W="$1"; [ -n "$W" ] || { echo "falta pasta temporaria"; exit 2; }
T=research/tarefas/T-247
C=$T/outbox/codigo
R=$T/outbox/codigo-recuperado
L=fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo
mkdir -p "$W"
node $C/gera-medicao-ap2.js fast    $L/m2_ec_fast.cpp                  $C/main-medicao-ap2.inc $W/med_fast.cpp    > $W/gera_fast.txt
node $C/gera-medicao-ap2.js psiE    $L/m2_ec_psiE.cpp                  $C/main-medicao-ap2.inc $W/med_psiE.cpp    > $W/gera_psiE.txt
node $C/gera-medicao-ap2.js psiEpre $R/m2_ec_psiE.pre-OP-152.cpp       $C/main-medicao-ap2.inc $W/med_psiEpre.cpp > $W/gera_psiEpre.txt
node $C/gera-medicao-ap2.js ldv2    $R/m2_ec_logdetrend_v2.cpp         $C/main-medicao-ap2.inc $W/med_ldv2.cpp    > $W/gera_ldv2.txt
g++ --version | head -1 > $W/g++versao.txt
for n in fast psiE psiEpre ldv2; do g++ -O2 -std=c++17 -o $W/med_$n.exe $W/med_$n.cpp; done
# fast e o controle positivo: 1319 acertos (T-239). Os demais: -1 (sem esperado).
for a in "fast 1319" "psiE -1" "psiEpre -1" "ldv2 -1"; do
  set -- $a
  $W/med_$1.exe $W/ap-$1.tsv $2 > $W/saida-$1.txt 2>&1 || echo "$1 saiu com $?"
done
echo concluido
