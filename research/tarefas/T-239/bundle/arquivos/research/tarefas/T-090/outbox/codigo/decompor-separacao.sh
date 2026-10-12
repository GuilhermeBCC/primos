#!/usr/bin/env bash
# T-090 — decompor a separacao de 4e-4 entre theta LINEAR de m2_ec_fast (0.8938)
# e de m2_ec_logdetrend (0.8934), medida por T-087 a 10^9.
#
# Aplica as duas trocas de m2_ec_fast sobre m2_ec_logdetrend, uma de cada vez:
#   troca A (grade de busca em alpha): 4000 alvos / -0.3+1.0*ti/3999  ->  3000 / -0.2+0.8*ti/2999
#   troca B (numero de alvos de amostragem): 1200 / i/1199.0          ->  1000 / i/999.0
#
# Uso: ./decompor-separacao.sh <variante> <escala> <saida.txt>
#   variante: baseline | grade | amostras | ambas | fast
#   escala:   1e6 | 1e9
#
# Fontes congelados no bundle (sha256 conferido antes de cada compilacao):
#   m2_ec_logdetrend.cpp  bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a
#   m2_ec_fast.cpp        4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e
set -euo pipefail

VARIANTE="$1"; ESCALA="$2"; SAIDA="$3"
SRCDIR="${SRCDIR:?defina SRCDIR com a pasta dos fontes congelados}"
WORK="${WORK:?defina WORK com a pasta de trabalho}"
mkdir -p "$WORK"

SHA_LOG=bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a
SHA_FAST=4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e

# --- 1. conferir o digest do fonte antes de copiar ---
if [ "$VARIANTE" = "fast" ]; then
  BASE="$SRCDIR/m2_ec_fast.cpp"; ESPERADO="$SHA_FAST"
else
  BASE="$SRCDIR/m2_ec_logdetrend.cpp"; ESPERADO="$SHA_LOG"
fi
OBTIDO=$(sha256sum "$BASE" | cut -d' ' -f1)
[ "$OBTIDO" = "$ESPERADO" ] || { echo "ABORT: digest de $BASE nao confere ($OBTIDO)"; exit 1; }

CP="$WORK/${VARIANTE}_${ESCALA}.cpp"
cp "$BASE" "$CP"

# --- 2. escala (MAX_P e constante de compilacao) ---
if [ "$ESCALA" = "1e6" ]; then
  sed -i 's/const i64 MAX_P=1000000000LL/const i64 MAX_P=1000000LL/' "$CP"
fi

# --- 3. as duas trocas ---
# troca A: grade de busca em alpha (as duas constantes andam juntas)
aplica_A() {
  sed -i 's/for(int ti=0;ti<4000;ti++){/for(int ti=0;ti<3000;ti++){/' "$CP"
  sed -i 's|double alpha=-0.3+1.0\*ti/3999.0;|double alpha=-0.2+0.8*ti/2999.0;|' "$CP"
}
# troca B: numero de alvos. 1200->1000 E 1199.0->999.0. Trocar so a primeira
# produziria 1000 alvos sobre 999/1199 do intervalo log, isto e um teto perto de
# 10^7.9 em vez de 10^9 — uma TERCEIRA alteracao, que nao existe em nenhum dos
# dois programas.
aplica_B() {
  sed -i 's/for(int i=0;i<1200;i++){/for(int i=0;i<1000;i++){/' "$CP"
  sed -i 's|\*i/1199.0;|*i/999.0;|' "$CP"
}
case "$VARIANTE" in
  baseline|fast) ;;
  grade)    aplica_A ;;
  amostras) aplica_B ;;
  ambas)    aplica_A; aplica_B ;;
  *) echo "ABORT: variante desconhecida '$VARIANTE'"; exit 1 ;;
esac

# --- 4. conferir que as edicoes pegaram (sed silencioso é sed que nao editou) ---
verifica() { grep -qF -e "$1" "$CP" || { echo "ABORT: esperava '$1' em $CP"; exit 1; }; }
if [ "$VARIANTE" != "fast" ]; then
  case "$VARIANTE" in
    baseline) verifica "ti<4000"; verifica "-0.3+1.0*ti/3999.0"; verifica "i<1200"; verifica "*i/1199.0" ;;
    grade)    verifica "ti<3000"; verifica "-0.2+0.8*ti/2999.0"; verifica "i<1200"; verifica "*i/1199.0" ;;
    amostras) verifica "ti<4000"; verifica "-0.3+1.0*ti/3999.0"; verifica "i<1000"; verifica "*i/999.0"  ;;
    ambas)    verifica "ti<3000"; verifica "-0.2+0.8*ti/2999.0"; verifica "i<1000"; verifica "*i/999.0"  ;;
  esac
fi
if [ "$ESCALA" = "1e6" ]; then verifica "MAX_P=1000000LL"; else verifica "MAX_P=1000000000LL"; fi

# --- 5. compilar com a linha do cabecalho do fonte ---
BIN="$WORK/${VARIANTE}_${ESCALA}.exe"
g++ -O3 -march=native -std=c++17 -o "$BIN" "$CP" -lm

# --- 6. rodar; o ground truth (pi(X)) sai na propria saida, antes de qualquer theta ---
echo "# T-090 variante=$VARIANTE escala=$ESCALA fonte=$(basename "$BASE") sha256=$OBTIDO" > "$SAIDA"
echo "# copia editada: $(sha256sum "$CP" | cut -d' ' -f1)" >> "$SAIDA"
"$BIN" >> "$SAIDA" 2>&1
