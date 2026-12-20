#!/usr/bin/env bash
# T-104 -- mede `ambas - baseline` com CV restrito as 4 janelas comuns E detrending (mu, A, B) restrito
# as amostras dessas 4 janelas (uniao [5e2,5e6]). Leitura de mu: R2 (R1 e R3 impressas em toda saida).
# Uso:
#   medir-duplamente-restrito.sh preparar <BUNDLE> <WORK>
#   medir-duplamente-restrito.sh correr   <WORK> <variante:baseline|ambas> <MAX_P literal, ex 1000000> <rotulo, ex 1e6> <SAIDA.txt>
# Cadeia (nesta ordem): patch de refino (T-096) -> restringir-janelas (NW_CV=4) -> passo3-detrending-restrito.js.
# O patch e o sed estao transcritos em bundle/instrucoes.md e sao extraidos de la por awk (nao ha copia aparte).
set -u
cmd="$1"; shift
if [ "$cmd" = preparar ]; then
  BUNDLE="$1"; WORK="$2"; mkdir -p "$WORK"; cd "$WORK" || exit 2
  SRC="$BUNDLE/arquivos/research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp"
  H0=$(sha256sum "$SRC" | cut -d' ' -f1)
  [ "$H0" = bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a ] || { echo "ABORTA: digest do fonte congelado diverge: $H0"; exit 3; }
  cp "$SRC" base.cpp
  awk '/^```diff/{f=1;next} /^```/{if(f){exit}} f' "$BUNDLE/instrucoes.md" > find_theta_refinado.patch
  awk '/^```sed/{f=1;next} /^```/{if(f){exit}} f' "$BUNDLE/instrucoes.md" > restringir-janelas.sed
  cp base.cpp ref.cpp && patch ref.cpp < find_theta_refinado.patch || exit 4
  H1=$(sha256sum ref.cpp | cut -d' ' -f1)
  [ "$H1" = f35f49b14b25c9c9be2bdcc5bce055fdf92dd2d73a3fe2ec6f84be9238a0ac6a ] || { echo "ABORTA: digest apos patch de refino diverge: $H1"; exit 5; }
  cp ref.cpp nw4.cpp && sed -i -f restringir-janelas.sed nw4.cpp
  cp "$BUNDLE/../outbox/codigo/passo3-detrending-restrito.js" . 2>/dev/null || cp "$(dirname "$0")/passo3-detrending-restrito.js" .
  node passo3-detrending-restrito.js || exit 6
  echo "sha_fonte_congelado=$H0"; echo "sha_apos_patch_refino=$H1"; echo "sha_dd_cpp=$(sha256sum dd.cpp | cut -d' ' -f1)"
  exit 0
fi
if [ "$cmd" = correr ]; then
  WORK="$1"; VAR="$2"; MAXP="$3"; ROT="$4"; OUT="$5"
  cd "$WORK" || exit 2
  B="m2log_${VAR}_${ROT}_$$"; S="${B}.cpp"
  cp dd.cpp "$S"
  sed -i "s|const i64 MAX_P=1000000000LL;|const i64 MAX_P=${MAXP}LL;|" "$S"
  if [ "$VAR" = ambas ]; then
    sed -i -e 's|ti<4000|ti<3000|' -e 's|alpha=-0.3+1.0\*ti/3999.0|alpha=-0.2+0.8*ti/2999.0|' \
           -e 's|for(int i=0;i<1200;i++){|for(int i=0;i<1000;i++){|' -e 's|\*i/1199.0|*i/999.0|' "$S"
  fi
  g++ -O3 -march=native -std=c++17 -o "$B" "$S" -lm || exit 7
  {
    echo "# T-104 saida_dd_${VAR}_${ROT}"
    echo "sha256_fonte_congelado_m2_ec_logdetrend=bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a"
    echo "sha256_dd_cpp_antes_das_trocas=$(sha256sum dd.cpp | cut -d' ' -f1)"
    echo "sha256_copia_editada=$(sha256sum "$S" | cut -d' ' -f1)"
    echo "sha256_binario=$(sha256sum "$B.exe" 2>/dev/null | cut -d' ' -f1)"
    echo "compilacao=g++ -O3 -march=native -std=c++17 -o $B $S -lm"
    echo "g++=$(g++ --version | head -1)"
    echo "variante=$VAR MAX_P=$MAXP inicio=$(date -u +%Y-%m-%dT%H:%M:%SZ)"
    echo "---- SAIDA DO PROGRAMA ----"
  } > "$OUT"
  TIMEFORMAT='%R %U %S'
  T=$( { time "./$B" >> "$OUT" 2> "${B}.stderr"; } 2>&1 )
  set -- $T
  { echo "---- FIM ----"; echo "tempo_de_parede_s=$1 cpu_user_s=$2 cpu_sys_s=$3"; echo "fim=$(date -u +%Y-%m-%dT%H:%M:%SZ)"; } >> "$OUT"
  exit 0
fi
echo "uso: preparar|correr"; exit 1
