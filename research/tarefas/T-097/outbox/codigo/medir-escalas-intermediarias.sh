#!/usr/bin/env bash
# T-097 - medir ambas-baseline em escalas intermediarias entre 10^6 e 10^7.
# Uso: medir-escalas-intermediarias.sh <MAX_P_literal> <sufixo> <variante>
#   variante: baseline | grade | amostras | ambas
# Executa os nove passos de bundle/instrucoes.md secao "A edicao".
set -euo pipefail

MAXP="$1"; SUF="$2"; VAR="$3"
W="$(cd "$(dirname "$0")" && pwd)"
SRC_CONGELADO="$W/src/base.cpp"          # copia bit-identica ao fonte congelado
REFINADO="$W/src/refinado.cpp"           # base + patch do refinador
SHA_ESPERADO="bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a"
OUT="$W/out/saida_${VAR}_${SUF}.txt"
BIN="$W/log/m2log_${VAR}_${SUF}.exe"
EDIT="$W/log/edit_${VAR}_${SUF}.cpp"

# 1. fonte congelado - confere o sha256 ANTES de cada bloco
SHA_SRC="$(sha256sum "$SRC_CONGELADO" | awk '{print $1}')"
if [ "$SHA_SRC" != "$SHA_ESPERADO" ]; then
  echo "ABORT: sha256 do fonte congelado nao confere ($SHA_SRC)" >&2; exit 1
fi

cp "$REFINADO" "$EDIT"

# 7. cada sed conferido nos dois sentidos: constante nova presente E antiga ausente
chk() { # chk <arquivo> <regex_nova> <regex_antiga> <rotulo>
  local f="$1" nova="$2" velha="$3" rot="$4"
  local cn cv
  cn=$(grep -cF -- "$nova" "$f" || true)
  cv=$(grep -cF -- "$velha" "$f" || true)
  if [ "$cn" -lt 1 ] || [ "$cv" -ne 0 ]; then
    echo "ABORT: sed '$rot' nao pegou (nova=$cn antiga=$cv)" >&2; exit 1
  fi
  echo "  SED_OK $rot: nova='$nova' n=$cn | antiga='$velha' n=$cv"
}

SEDLOG=""
# 6. MAX_P - o unico grau de liberdade novo
sed -i "s/MAX_P=1000000000LL/MAX_P=${MAXP}LL/" "$EDIT"
SEDLOG="$SEDLOG
$(chk "$EDIT" "MAX_P=${MAXP}LL" "MAX_P=1000000000LL" "MAX_P")"

# 4. Troca A (grade de busca em alpha) - so em grade e ambas
if [ "$VAR" = "grade" ] || [ "$VAR" = "ambas" ]; then
  sed -i "s/ti<4000/ti<3000/" "$EDIT"
  sed -i "s/alpha=-0\.3+1\.0\*ti\/3999\.0/alpha=-0.2+0.8*ti\/2999.0/" "$EDIT"
  SEDLOG="$SEDLOG
$(chk "$EDIT" "ti<3000" "ti<4000" "trocaA-contagem")"
  SEDLOG="$SEDLOG
$(chk "$EDIT" "alpha=-0.2+0.8*ti/2999.0" "alpha=-0.3+1.0*ti/3999.0" "trocaA-passo")"
fi

# 5. Troca B (numero de alvos de amostragem) - so em amostras e ambas
if [ "$VAR" = "amostras" ] || [ "$VAR" = "ambas" ]; then
  sed -i "s/i<1200/i<1000/" "$EDIT"
  sed -i "s/\*i\/1199\.0/*i\/999.0/" "$EDIT"
  SEDLOG="$SEDLOG
$(chk "$EDIT" "i<1000" "i<1200" "trocaB-contagem")"
  SEDLOG="$SEDLOG
$(chk "$EDIT" "*i/999.0" "*i/1199.0" "trocaB-passo")"
fi

# controle negativo: em baseline nenhuma das duas trocas pode ter entrado
if [ "$VAR" = "baseline" ]; then
  grep -qF "ti<4000" "$EDIT" || { echo "ABORT: baseline perdeu ti<4000" >&2; exit 1; }
  grep -qF "i<1200"  "$EDIT" || { echo "ABORT: baseline perdeu i<1200"  >&2; exit 1; }
  SEDLOG="$SEDLOG
  SED_OK baseline: ti<4000 e i<1200 intactos (nenhuma troca aplicada)"
fi

SHA_EDIT="$(sha256sum "$EDIT" | awk '{print $1}')"
CC="g++ -O3 -march=native -std=c++17 -o m2log $(basename "$EDIT") -lm"

# 8. compilacao - a linha do cabecalho do proprio fonte (:11)
T0C=$(date +%s.%N)
g++ -O3 -march=native -std=c++17 -o "$BIN" "$EDIT" -lm
T1C=$(date +%s.%N)

{
  echo "# T-097 saida bruta - variante=${VAR} escala=${SUF}"
  echo "sha256_fonte_congelado = $SHA_SRC"
  echo "sha256_copia_editada   = $SHA_EDIT"
  echo "gpp_version            = $(g++ --version | head -1)"
  echo "linha_de_compilacao    = $CC"
  echo "escala                 = ${SUF}"
  echo "MAX_P                  = ${MAXP}"
  echo "variante               = ${VAR}"
  echo "tempo_de_compilacao_s  = $(awk "BEGIN{printf \"%.3f\", $T1C-$T0C}")"
  echo "verificacao_dos_sed (nos dois sentidos):$SEDLOG"
  echo "----------------------------------------------------------------"
} > "$OUT"

# 9. execucao, com date +%s.%N em volta
T0=$(date +%s.%N)
"$BIN" >> "$OUT" 2>&1
T1=$(date +%s.%N)
echo "----------------------------------------------------------------" >> "$OUT"
echo "tempo_de_parede_s = $(awk "BEGIN{printf \"%.3f\", $T1-$T0}")" >> "$OUT"

echo "OK ${VAR}_${SUF}  parede=$(awk "BEGIN{printf \"%.3f\", $T1-$T0}")s  compila=$(awk "BEGIN{printf \"%.3f\", $T1C-$T0C}")s"
