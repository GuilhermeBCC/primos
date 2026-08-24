#!/usr/bin/env bash
# T-096 — medir `ambas - baseline` com CV restrito as janelas comuns.
#
# Uso: ./medir-janelas-comuns.sh <tag_escala> <MAX_P_literal> <NW_CV> <variante>
#   variante: baseline | grade | amostras | ambas
#   troca A (grade)    : m2_ec_logdetrend.cpp:261-262, ti<4000 -> ti<3000 e a grade de alpha
#   troca B (amostras) : m2_ec_logdetrend.cpp:157-158, i<1200 -> i<1000 e *i/1199.0 -> *i/999.0
# Nove passos, na ordem de T-093 §2 / T-094 §2, com grep de verificacao nos DOIS sentidos.
set -euo pipefail

TAG="$1"; MAXP="$2"; NWCV="$3"; VAR="$4"
BUNDLE="/c/Users/guilh/projects/javascript/primos/research/tarefas/T-096/bundle"
FONTE="$BUNDLE/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp"
SHA_CONGELADO="bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a"
SHA_REFINADO_BASE="f35f49b14b25c9c9be2bdcc5bce055fdf92dd2d73a3fe2ec6f84be9238a0ac6a"
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="$HERE/tabelas/saida_nwcv${NWCV}_${VAR}_${TAG}.txt"
D="$HERE/build/${TAG}_${NWCV}_${VAR}"
rm -rf "$D"; mkdir -p "$D"

die(){ echo "ABORTA: $*" >&2; exit 1; }
n_fixed(){ grep -c -F -- "$2" "$1" || true; }

# --- passo 1: digest do fonte congelado, aborta se nao conferir
h=$(sha256sum "$FONTE" | cut -d' ' -f1)
[ "$h" = "$SHA_CONGELADO" ] || die "fonte congelado tem sha $h, esperado $SHA_CONGELADO"
cp "$FONTE" "$D/src.cpp"

# --- passo 2: aplica o patch do refinador
patch --no-backup-if-mismatch -s "$D/src.cpp" < "$HERE/find_theta_refinado.patch" || die "patch falhou"

# --- passo 3: verificacao de que o patch pegou (marcas presentes, %.4f do bloco theta ausente)
[ "$(n_fixed "$D/src.cpp" 'auto cv_at = [&](double alpha, int mode) -> double {')" = 1 ] || die "patch: cv_at ausente"
[ "$(n_fixed "$D/src.cpp" 'CURVA_CV_HEADER')" = 1 ] || die "patch: CURVA_CV_HEADER ausente"
[ "$(n_fixed "$D/src.cpp" 'SATURADO-NAO-REFINADO')" = 1 ] || die "patch: marca de saturacao ausente"
[ "$(n_fixed "$D/src.cpp" '%.4f    %.4f')" = 0 ] || die "patch: printf %.4f do bloco theta sobreviveu"
hb=$(sha256sum "$D/src.cpp" | cut -d' ' -f1)
[ "$hb" = "$SHA_REFINADO_BASE" ] || die "refinado base tem sha $hb, esperado $SHA_REFINADO_BASE"

# --- passo 4: copia por variante (ja feita: $D/src.cpp)

# --- passo 5+6: sed de cada troca, com verificacao nos dois sentidos
aplica_A(){
  sed -i 's/ti<4000/ti<3000/; s|alpha=-0\.3+1\.0\*ti/3999\.0|alpha=-0.2+0.8*ti/2999.0|' "$1"
  [ "$(n_fixed "$1" 'ti<3000')" = 1 ]                        || die "A: ti<3000 ausente"
  [ "$(n_fixed "$1" 'ti<4000')" = 0 ]                        || die "A: ti<4000 sobreviveu"
  [ "$(n_fixed "$1" 'alpha=-0.2+0.8*ti/2999.0')" = 1 ]       || die "A: grade nova ausente"
  [ "$(n_fixed "$1" 'alpha=-0.3+1.0*ti/3999.0')" = 0 ]       || die "A: grade antiga sobreviveu"
}
aplica_B(){
  sed -i 's/i<1200/i<1000/; s|\*i/1199\.0|*i/999.0|' "$1"
  [ "$(n_fixed "$1" 'i<1000')" = 1 ]     || die "B: i<1000 ausente"
  [ "$(n_fixed "$1" 'i<1200')" = 0 ]     || die "B: i<1200 sobreviveu"
  [ "$(n_fixed "$1" '*i/999.0')" = 1 ]   || die "B: divisor novo ausente"
  [ "$(n_fixed "$1" '*i/1199.0')" = 0 ]  || die "B: divisor antigo sobreviveu"
}
case "$VAR" in
  baseline) ;;
  grade)    aplica_A "$D/src.cpp" ;;
  amostras) aplica_B "$D/src.cpp" ;;
  ambas)    aplica_A "$D/src.cpp"; aplica_B "$D/src.cpp" ;;
  *) die "variante desconhecida: $VAR" ;;
esac
# residuo cruzado: a variante que nao devia levar a troca nao a tem
if [ "$VAR" = "baseline" ] || [ "$VAR" = "amostras" ]; then
  [ "$(n_fixed "$D/src.cpp" 'alpha=-0.3+1.0*ti/3999.0')" = 1 ] || die "vazou troca A em $VAR"
fi
if [ "$VAR" = "baseline" ] || [ "$VAR" = "grade" ]; then
  [ "$(n_fixed "$D/src.cpp" '*i/1199.0')" = 1 ] || die "vazou troca B em $VAR"
fi

# --- passo 7: a constante nova da funcao objetivo, com verificacao nos dois sentidos
sed -i "s|^    int NW=7;\$|    int NW=7;\n    int NW_CV=${NWCV};  // T-096: janelas comuns as quatro escalas|" "$D/src.cpp"
sed -i 's/w<NW;w++/w<NW_CV;w++/g' "$D/src.cpp"
[ "$(n_fixed "$D/src.cpp" 'w<NW;w++')"    = 0 ] || die "NW_CV: laco antigo sobreviveu em cv_at"
[ "$(n_fixed "$D/src.cpp" 'w<NW_CV;w++')" = 3 ] || die "NW_CV: esperava 3 lacos trocados"
[ "$(n_fixed "$D/src.cpp" 'wi<NW;wi++')"  = 1 ] || die "NW_CV: laco da tabela M2 foi tocado"
[ "$(n_fixed "$D/src.cpp" 'int NW=7;')"   = 1 ] || die "NW_CV: NW=7 sumiu"
[ "$(n_fixed "$D/src.cpp" "int NW_CV=${NWCV};")" = 1 ] || die "NW_CV: constante nova ausente"

# --- passo 8: MAX_P, com verificacao nos dois sentidos
sed -i "s|const i64 MAX_P=1000000000LL;|const i64 MAX_P=${MAXP};|" "$D/src.cpp"
[ "$(n_fixed "$D/src.cpp" "const i64 MAX_P=${MAXP};")" = 1 ] || die "MAX_P novo ausente"
if [ "$MAXP" != "1000000000LL" ]; then
  [ "$(n_fixed "$D/src.cpp" 'const i64 MAX_P=1000000000LL;')" = 0 ] || die "MAX_P antigo sobreviveu"
fi
SHA_COPIA=$(sha256sum "$D/src.cpp" | cut -d' ' -f1)

# --- passo 9: compilacao (linha do cabecalho do proprio fonte) e execucao cronometrada
g++ -O3 -march=native -std=c++17 -o "$D/m2log" "$D/src.cpp" -lm
SHA_BIN=$(sha256sum "$D/m2log" | cut -d' ' -f1)

{
  echo "# T-096 corrida: escala=${TAG} MAX_P=${MAXP} NW_CV=${NWCV} variante=${VAR}"
  echo "# fonte congelado:  ${SHA_CONGELADO}"
  echo "# copia editada:    ${SHA_COPIA}"
  echo "# binario:          ${SHA_BIN}"
  echo "# compilacao: g++ -O3 -march=native -std=c++17 -o m2log <copia> -lm"
} > "$OUT"

t0=$(date +%s.%N)
"$D/m2log" >> "$OUT"
t1=$(date +%s.%N)
echo "  tempo_de_parede_s = $(awk -v a="$t0" -v b="$t1" 'BEGIN{printf "%.1f", b-a}')" >> "$OUT"
echo "OK ${TAG} nwcv=${NWCV} ${VAR}  $(awk -v a="$t0" -v b="$t1" 'BEGIN{printf "%.1fs", b-a}')  copia=${SHA_COPIA:0:12}"
