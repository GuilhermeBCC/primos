#!/bin/sh
# research-meta
# id: research.tarefas.t-263.roda
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-10-14
# atualizado_em: 2026-10-14
# Uso: roda-t263.sh <dir-scratch-com-psie_nulo.exe> <nproc> <nFIXB> <nMTB> <nCTRL> <nFIXW>
# 1) registra carga da maquina (OP-440); 2) a_p do ORIGINAL em 40 pedacos de [5,10^8], <nproc> processos por vez
# (cada um imprime seu cpu_s por GetProcessTimes); 3) modo nulo (um processo). Saidas: carga.txt, ap_chunks.txt, out_nulo.txt, tempos.txt.
cd "$1" || exit 2
NP=$2; NF=$3; NM=$4; NC=$5; NW=$6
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
xargs -P "$NP" -L 1 ./psie_nulo.exe ap < lista.txt > ap_chunks.txt
S1=$(date +%s)
carga "depois_ap"
echo "fase_ap parede_s=$((S1 - S0)) cpu_s_somada=$(awk '{for(i=1;i<=NF;i++) if($i ~ /^cpu_s=/){split($i,a,"=");s+=a[2]}} END{printf "%.2f", s}' ap_chunks.txt) pedacos=$(grep -c '^AP ' ap_chunks.txt)" >> tempos.txt
./psie_nulo.exe nulo . $NCH $NF $NM $NC $NW > out_nulo.txt 2> err_nulo.txt
S2=$(date +%s)
carga "depois_nulo"
echo "fase_nulo parede_s=$((S2 - S1)) $(grep 'Tempo total' out_nulo.txt)" >> tempos.txt
echo "total parede_s=$((S2 - S0))" >> tempos.txt
