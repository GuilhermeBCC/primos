#!/usr/bin/env bash
# research-meta
# id: T-089:codigo:compilar-e-rodar
# tipo_documento: operacao.codigo
# autoria: Guilherme Farias Lima
# gerado_por: agente-cientifico (agente-2)
# tarefa_id: T-089
# ---
# Regenera tudo de T-089 a partir das copias congeladas do bundle.
# Rodado em: Git-Bash/MSYS sobre Windows 11, g++ (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0, 12 nucleos.
# Binarios e saidas ficam FORA do repositorio; a outbox recebe as saidas verbatim em tabelas/.
set -euo pipefail
AQUI="$(cd "$(dirname "$0")" && pwd)"
WORK="${1:?uso: compilar-e-rodar.sh <dir-de-trabalho-fora-do-repo>}"

# 1) variantes (aborta se o sha256 das fontes congeladas nao conferir ou se uma troca nao for unica)
node "$AQUI/alargar.js" "$WORK" </dev/null | tee "$WORK/alargar_saida.txt"
cd "$WORK"

# 2) compilacao: linha do cabecalho de cada fonte (m2_ec_fast.cpp:2, m2_ec_logdetrend.cpp:11)
for v in fast_orig6 fast_largo6 fast_largo9 log_orig6 log_largo6 log_largo9; do
  g++ -O3 -march=native -std=c++17 -o "$v.exe" "$v.cpp" -lm
done

# 3) ground truth (pi(10^6)=78498) e controle de grade original a 10^6 (segundos)
for v in fast_orig6 fast_largo6 log_orig6 log_largo6; do ./"$v.exe" > "$v.out" 2> "$v.err" </dev/null; done
grep -H "Total:" ./*6.out

# 4) medicao a 10^9, em paralelo (cerca de 47 min de parede cada em T-087)
( time ./fast_largo9.exe > fast_largo9.out 2> fast_largo9.err ) 2> fast_largo9.time </dev/null &
( time ./log_largo9.exe  > log_largo9.out  2> log_largo9.err  ) 2> log_largo9.time  </dev/null &
wait
grep -H "Total:\|RAW\|DETRENDED:\|LINEAR (mu\|LOG (C\|LOGFIT (A" ./*.out
