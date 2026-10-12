#!/usr/bin/env bash
# T-087 — compila os dois fontes congelados e mede theta_EC do detrend LINEAR.
# Rodado em: MSYS/Git-Bash sobre Windows 11, g++ (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0, 12 nucleos.
# Os binarios e as saidas ficam FORA do repositorio (scratchpad da sessao); a outbox
# recebe apenas este script e as saidas verbatim em tabelas/.
set -euo pipefail

BUNDLE="$(cd "$(dirname "$0")/../.." && pwd)/bundle"
SRC="$BUNDLE/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo"
WORK="${1:?uso: compilar-e-medir.sh <dir-de-trabalho-fora-do-repo>}"

mkdir -p "$WORK" && cd "$WORK"
cp "$SRC/m2_ec_fast.cpp" "$SRC/m2_ec_logdetrend.cpp" .

# 1) identidade das fontes usadas (o bundle e congelado; isto prova qual copia rodou)
sha256sum m2_ec_fast.cpp m2_ec_logdetrend.cpp | tee sha256.txt

# 2) GROUND TRUTH — copias com MAX_P=10^6, para conferir pi(10^6)=78498 antes de
#    interpretar qualquer resultado. MAX_P e constante de compilacao nos dois fontes
#    (m2_ec_fast.cpp:131, m2_ec_logdetrend.cpp:138); nenhuma outra linha foi tocada.
sed 's/const i64 MAX_P=1000000000LL/const i64 MAX_P=1000000LL/' m2_ec_fast.cpp      > smoke_fast.cpp
sed 's/const i64 MAX_P=1000000000LL/const i64 MAX_P=1000000LL/' m2_ec_logdetrend.cpp > smoke_log.cpp

# 3) compilacao — a linha e a do cabecalho de cada fonte (m2_ec_fast.cpp:2, m2_ec_logdetrend.cpp:11)
for pair in "m2_ec_fast.cpp m2fast" "m2_ec_logdetrend.cpp m2log" \
            "smoke_fast.cpp smokefast" "smoke_log.cpp smokelog"; do
  set -- $pair
  g++ -O3 -march=native -std=c++17 -o "$2" "$1" -lm
done

# 4) ground truth a 10^6 (segundos)
./smokefast > smoke_fast.out  2> smoke_fast.err
./smokelog  > smoke_log.out   2> smoke_log.err
grep -E "Total:" smoke_fast.out smoke_log.out   # ambos devem trazer 78498

# 5) medicao a 10^9, mesma entrada nos dois, em paralelo (~37 min cada)
./m2fast > saida_m2_ec_fast.txt      2> saida_m2_ec_fast.err &
./m2log  > saida_m2_ec_logdetrend.txt 2> saida_m2_ec_logdetrend.err &
wait

# 6) as duas linhas que o criterio de morte compara
grep -E "DETRENDED:" saida_m2_ec_fast.txt
grep -E "LINEAR \(mu\*pi\)" saida_m2_ec_logdetrend.txt
