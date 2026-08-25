#!/usr/bin/env bash
# T-104 — cadeia de 3 patches + 8 corridas obrigatorias + controles de reproducao.
# Uso: bash medir-duplamente-restrito.sh preparar <variante> <escala_literal> <tag>
#      bash medir-duplamente-restrito.sh rodar <tag> <arquivo_de_saida>
set -euo pipefail
SHA_BASE=bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a
CC="g++ -O3 -march=native -std=c++17"

preparar() {  # $1=variante(baseline|ambas) $2=literal MAX_P $3=tag
  local var="$1" maxp="$2" tag="$3"
  cp dd.cpp "src_$tag.cpp"
  sed -i "s|const i64 MAX_P=1000000000LL;|const i64 MAX_P=${maxp};|" "src_$tag.cpp"
  if [ "$var" = "ambas" ]; then
    # troca A (grade de alpha)
    sed -i 's|ti<4000|ti<3000|; s|alpha=-0\.3+1\.0\*ti/3999\.0|alpha=-0.2+0.8*ti/2999.0|' "src_$tag.cpp"
    # troca B (contagem de alvos de amostra)
    sed -i 's|i<1200|i<1000|; s|\*i/1199\.0|*i/999.0|' "src_$tag.cpp"
  fi
  # conferencia nos dois sentidos, por variante
  local eA eB
  if [ "$var" = "ambas" ]; then eA=1; eB=1; else eA=0; eB=0; fi
  chk "$tag" 'ti<3000' "$eA"; chk "$tag" 'alpha=-0.2+0.8*ti/2999.0' "$eA"
  chk "$tag" 'i<1000'  "$eB"; chk "$tag" '*i/999.0' "$eB"
  chk "$tag" "const i64 MAX_P=${maxp};" 1
  chk "$tag" 'double mu = mu_R2;' 1
  chk "$tag" 'if(s.X<5e2||s.X>5e6)continue;' 1
  chk "$tag" 'w<NW_CV;w++' 3
  chk "$tag" 'w<NW;w++' 0
  chk "$tag" 'wi<NW;wi++' 1
  $CC -o "m2log_$tag" "src_$tag.cpp" -lm
}

chk() { local n; n=$(grep -c -F "$2" "src_$1.cpp" || true)
  [ "$n" = "$3" ] || { echo "CHECK FALHOU [$1] <<$2>> esperado=$3 obtido=$n" >&2; exit 1; }; }

rodar() {  # $1=tag $2=saida
  local tag="$1" out="$2"
  { echo "# T-104 — corrida duplamente restrita (CV em 4 janelas + detrending em [5e2,5e6], leitura R2 de mu)"
    echo "# fonte_congelado_sha256   = $SHA_BASE  (m2_ec_logdetrend.cpp)"
    echo "# apos_find_theta_refinado = $(sha256sum refinado.cpp | cut -d' ' -f1)"
    echo "# copia_editada            = src_$tag.cpp"
    echo "# copia_editada_sha256     = $(sha256sum "src_$tag.cpp" | cut -d' ' -f1)"
    echo "# binario_sha256           = $(sha256sum m2log_$tag.exe | cut -d' ' -f1)"
    echo "# linha_de_compilacao      = $CC -o m2log_$tag src_$tag.cpp -lm"
    echo "# gcc                      = $(g++ -dumpversion)"
    echo "# host_nproc               = $(nproc)"
    echo "#"
  } > "$out"
  local t0 t1
  t0=$(date +%s.%N)
  "./m2log_$tag" >> "$out" 2>"log_$tag.err"
  t1=$(date +%s.%N)
  echo "" >> "$out"
  echo "tempo_de_parede_s = $(awk -v a="$t0" -v b="$t1" 'BEGIN{printf "%.1f", b-a}')" >> "$out"
}

"$@"
