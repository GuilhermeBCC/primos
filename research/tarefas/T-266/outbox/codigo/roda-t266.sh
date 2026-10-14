#!/bin/sh
# research-meta
# id: research.tarefas.t-266.roda
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-10-14
# atualizado_em: 2026-10-14
# Uso: roda-t266.sh <dir-scratch-com-psie_nulo.exe-e-perm_t266.exe> <nproc> <M_global> <M_estrato> <M_pseudo>
# 1) carga (OP-440); 2) a_p do ORIGINAL em 40 pedacos (modo ap de psie_nulo.exe = m2_ec_psiE.cpp verbatim + nulo-t263.cpp);
# 3) perm_t266.exe sobre os pedacos. Saidas: carga.txt, ap_chunks.txt, out_perm.txt, tempos.txt.
cd "$1" || exit 2
NP=$2; MG=$3; MS=$4; MP=$5
carga() { LBL="$1" powershell.exe -NoProfile -Command '$os=Get-CimInstance Win32_OperatingSystem; $cpu=Get-CimInstance Win32_Processor; "$($env:LBL) LoadPercentage=$(($cpu | Measure-Object LoadPercentage -Average).Average) FreePhysicalMemoryKB=$($os.FreePhysicalMemory) hora=$(Get-Date -Format o)"' >> carga.txt; }
carga antes
S0=$(date +%s)
NCH=40; TOTAL=99999996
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
./perm_t266.exe . $NCH $MG $MS $MP > out_perm.txt 2> err_perm.txt
S2=$(date +%s)
carga "depois_perm"
echo "fase_perm parede_s=$((S2 - S1))" >> tempos.txt
echo "total parede_s=$((S2 - S0))" >> tempos.txt
