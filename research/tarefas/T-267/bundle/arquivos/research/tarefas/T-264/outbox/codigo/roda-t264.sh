#!/bin/sh
# research-meta
# id: research.tarefas.t-264.roda
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-10-14
# atualizado_em: 2026-10-14
# Uso: roda-t264.sh <dir-scratch-com-psie_pod.exe> <nproc_ap> <M> <lista_specs_1> [<lista_specs_2> ...]
# 1) registra carga (OP-440); 2) a_p de v2 em 40 pedacos de [5,10^8], <nproc_ap> processos por vez (cada um imprime cpu_s);
# 3) um processo "poder" por lista de specs, todos em paralelo (saidas out_poder_1.txt, out_poder_2.txt, ...); 4) tempos.txt.
# Se ap_000.bin ja existe no dir-scratch, a fase a_p e pulada (reuso declarado em tempos.txt).
cd "$1" || exit 2
NP=$2; M=$3; shift 3
carga() { LBL="$1" powershell.exe -NoProfile -Command '$os=Get-CimInstance Win32_OperatingSystem; $cpu=Get-CimInstance Win32_Processor; "$($env:LBL) LoadPercentage=$(($cpu | Measure-Object LoadPercentage -Average).Average) FreePhysicalMemoryKB=$($os.FreePhysicalMemory) hora=$(Get-Date -Format o)"' >> carga.txt; }
carga antes
S0=$(date +%s)
NCH=40; TOTAL=99999996   # 10^8 - 4 = numero de inteiros em [5,10^8]
if [ ! -f ap_000.bin ]; then
  i=0
  : > lista.txt
  while [ $i -lt $NCH ]; do
    lo=$(( 5 + i * TOTAL / NCH )); hi=$(( 5 + (i + 1) * TOTAL / NCH - 1 ))
    [ $i -eq $((NCH - 1)) ] && hi=100000000
    printf "%s %s ap_%03d.bin\n" $lo $hi $i >> lista.txt
    i=$((i + 1))
  done
  xargs -P "$NP" -L 1 ./psie_pod.exe ap < lista.txt > ap_chunks.txt
else
  echo "a_p reutilizado de execucao anterior neste dir-scratch" > ap_chunks.txt
fi
S1=$(date +%s)
carga "depois_ap"
echo "fase_ap parede_s=$((S1 - S0)) cpu_s_somada=$(awk '{for(i=1;i<=NF;i++) if($i ~ /^cpu_s=/){split($i,a,"=");s+=a[2]}} END{printf "%.2f", s}' ap_chunks.txt) pedacos=$(grep -c '^AP ' ap_chunks.txt)" >> tempos.txt
n=0
for LISTA in "$@"; do
  n=$((n + 1))
  ./psie_pod.exe poder . $NCH $M "$LISTA" > out_poder_$n.txt 2> err_$n.txt &
done
wait
S2=$(date +%s)
carga "depois_poder"
echo "fase_poder parede_s=$((S2 - S1)) processos=$n $(for k in $(seq 1 $n); do printf '%s: %s ' $k "$(grep 'Tempo total' out_poder_$k.txt)"; done)" >> tempos.txt
echo "total parede_s=$((S2 - S0))" >> tempos.txt
