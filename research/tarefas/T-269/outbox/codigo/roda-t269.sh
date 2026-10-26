#!/bin/sh
# research-meta
# id: research.tarefas.t-269.roda
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-10-26
# atualizado_em: 2026-10-26
# Uso: roda-t269.sh <dir-scratch-com-psie_rec.exe-e-cmp_t269.exe> <nproc>
# 1) carga (OP-440); 2) registros (ao, s', t', via) do ORIGINAL em 40 pedacos (psie_rec.exe rec); 3) cmp_t269.exe cmp por pedaco.
# Saidas: carga.txt, rec_chunks.txt, cmp_chunks.txt, tempos.txt.
cd "$1" || exit 2
NP=$2
carga() { LBL="$1" powershell.exe -NoProfile -Command '$os=Get-CimInstance Win32_OperatingSystem; $cpu=Get-CimInstance Win32_Processor; "$($env:LBL) LoadPercentage=$(($cpu | Measure-Object LoadPercentage -Average).Average) FreePhysicalMemoryKB=$($os.FreePhysicalMemory) hora=$(Get-Date -Format o)"' >> carga.txt; }
carga antes
S0=$(date +%s)
NCH=40; TOTAL=99999996
i=0
: > lista.txt
while [ $i -lt $NCH ]; do
  lo=$(( 5 + i * TOTAL / NCH )); hi=$(( 5 + (i + 1) * TOTAL / NCH - 1 ))
  [ $i -eq $((NCH - 1)) ] && hi=100000000
  printf "%s %s rec_%03d.bin\n" $lo $hi $i >> lista.txt
  i=$((i + 1))
done
xargs -P "$NP" -L 1 ./psie_rec.exe rec < lista.txt > rec_chunks.txt
S1=$(date +%s)
carga "depois_rec"
echo "fase_rec parede_s=$((S1 - S0)) cpu_s_somada=$(awk '{for(i=1;i<=NF;i++) if($i ~ /^cpu_s=/){split($i,a,"=");s+=a[2]}} END{printf "%.2f", s}' rec_chunks.txt) pedacos=$(grep -c '^REC ' rec_chunks.txt)" >> tempos.txt
xargs -P "$NP" -L 1 ./cmp_t269.exe cmp < lista.txt > cmp_chunks.txt 2> err_cmp.txt
S2=$(date +%s)
carga "depois_cmp"
echo "fase_cmp parede_s=$((S2 - S1)) cpu_s_somada=$(awk '{for(i=1;i<=NF;i++) if($i ~ /^cpu_s=/ && $1=="CMP"){split($i,a,"=");s+=a[2]}} END{printf "%.2f", s}' cmp_chunks.txt) pedacos=$(grep -c '^CMP ' cmp_chunks.txt)" >> tempos.txt
echo "total parede_s=$((S2 - S0))" >> tempos.txt
