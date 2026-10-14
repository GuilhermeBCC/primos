#!/bin/sh
# research-meta
# id: research.tarefas.t-258.roda
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-10-14
# atualizado_em: 2026-10-14
# Uso: roda-t258.sh <dir-scratch-com-psie_pod.exe> <nproc_ap> <M> <lista_f_A> <lista_f_B> <lista_f_C>
# 1) registra carga (OP-440); 2) a_p de v2 em 40 pedacos de [5,10^8], <nproc_ap> processos por vez (cada um imprime cpu_s);
# 3) tres processos "poder" em paralelo, cada um com uma lista de f (saidas out_poder_A/B/C.txt); 4) tempos.txt.
cd "$1" || exit 2
NP=$2; M=$3; FA=$4; FB=$5; FC=$6
carga() { LBL="$1" powershell.exe -NoProfile -Command '$os=Get-CimInstance Win32_OperatingSystem; $cpu=Get-CimInstance Win32_Processor; "$($env:LBL) LoadPercentage=$(($cpu | Measure-Object LoadPercentage -Average).Average) FreePhysicalMemoryKB=$($os.FreePhysicalMemory) hora=$(Get-Date -Format o)"' >> carga.txt; }
carga antes
S0=$(date +%s)
NCH=40; TOTAL=99999996   # 10^8 - 4 = numero de inteiros em [5,10^8]
i=0
: > lista.txt
while [ $i -lt $NCH ]; do
  lo=$(( 5 + i * TOTAL / NCH )); hi=$(( 5 + (i + 1) * TOTAL / NCH - 1 ))
  [ $i -eq $((NCH - 1)) ] && hi=100000000
  printf "%s %s ap_%03d.bin\n" $lo $hi $i >> lista.txt
  i=$((i + 1))
done
xargs -P "$NP" -L 1 ./psie_pod.exe ap < lista.txt > ap_chunks.txt
S1=$(date +%s)
carga "depois_ap"
echo "fase_ap parede_s=$((S1 - S0)) cpu_s_somada=$(awk '{for(i=1;i<=NF;i++) if($i ~ /^cpu_s=/){split($i,a,"=");s+=a[2]}} END{printf "%.2f", s}' ap_chunks.txt) pedacos=$(grep -c '^AP ' ap_chunks.txt)" >> tempos.txt
./psie_pod.exe poder . $NCH $M "$FA" > out_poder_A.txt 2> err_A.txt &
./psie_pod.exe poder . $NCH $M "$FB" > out_poder_B.txt 2> err_B.txt &
./psie_pod.exe poder . $NCH $M "$FC" > out_poder_C.txt 2> err_C.txt &
wait
S2=$(date +%s)
carga "depois_poder"
echo "fase_poder parede_s=$((S2 - S1)) A: $(grep 'Tempo total' out_poder_A.txt) B: $(grep 'Tempo total' out_poder_B.txt) C: $(grep 'Tempo total' out_poder_C.txt)" >> tempos.txt
echo "total parede_s=$((S2 - S0))" >> tempos.txt
