#!/bin/sh
# research-meta
# id: research.tarefas.t-268.roda-orac
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-10-14
# atualizado_em: 2026-10-14
# Uso: roda-orac-t268.sh <dir-scratch> <nproc> <arquivo-com-um-primo-por-linha>
# Oraculo de forca bruta O(p) (cmp_t268.exe orac) sobre uma lista de primos, em paralelo; saida: orac.txt, carga_orac.txt.
cd "$1" || exit 2
NP=$2; LISTA=$3
LBL=antes powershell.exe -NoProfile -Command '$os=Get-CimInstance Win32_OperatingSystem; $cpu=Get-CimInstance Win32_Processor; "$($env:LBL) LoadPercentage=$(($cpu | Measure-Object LoadPercentage -Average).Average) FreePhysicalMemoryKB=$($os.FreePhysicalMemory) hora=$(Get-Date -Format o)"' >> carga_orac.txt
S0=$(date +%s)
xargs -P "$NP" -L 1 ./cmp_t268.exe orac < "$LISTA" > orac.txt 2> err_orac.txt
S1=$(date +%s)
echo "fase_orac parede_s=$((S1 - S0)) primos=$(grep -c '^ORAC ' orac.txt)" >> tempos.txt
