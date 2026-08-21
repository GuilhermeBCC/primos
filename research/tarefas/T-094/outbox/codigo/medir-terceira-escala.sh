#!/usr/bin/env bash
# T-094 — medir `ambas - baseline` refinado numa terceira escala (10^7), e opcionalmente 10^8.
# Ordem de passos herdada de T-093:resultado §2, transcrita no bundle de T-094.
# Uso: medir-terceira-escala.sh <MAX_P_novo> <sufixo> <variante...>
#   ex: medir-terceira-escala.sh 10000000 1e7 baseline grade amostras ambas
#
# Escreve build/ e saidas em $WORK (scratchpad); os artefatos finais sao copiados
# para outbox/ por quem chama.
set -euo pipefail

SRC_FROZEN="${SRC_FROZEN:?defina SRC_FROZEN=<caminho do fonte congelado>}"
PATCH="${PATCH:?defina PATCH=<caminho de find_theta_refinado.patch>}"
WORK="${WORK:?defina WORK=<diretorio de trabalho>}"
DIGEST_ESPERADO=bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a

MAXP_NOVO="$1"; SUF="$2"; shift 2
VARIANTES=("$@")

mkdir -p "$WORK"

# ---- passo 1: sha256 do fonte congelado, abortando se nao conferir ----
D=$(sha256sum "$SRC_FROZEN" | awk '{print $1}')
echo "[1] sha256(fonte congelado) = $D"
[ "$D" = "$DIGEST_ESPERADO" ] || { echo "ABORTA: digest do fonte nao confere"; exit 1; }

# ---- passo 2: aplica o patch de find_theta ----
cp "$SRC_FROZEN" "$WORK/m2_ec_logdetrend.cpp"
patch --no-backup-if-mismatch -s "$WORK/m2_ec_logdetrend.cpp" < "$PATCH"
echo "[2] patch aplicado"

# ---- passo 3: grep de verificacao de que o patch pegou ----
BASE="$WORK/m2_ec_logdetrend.cpp"
for m in 'cv_at' 'SATURADO-NAO-REFINADO' 'CURVA_CV_HEADER'; do
  n=$(grep -cF "$m" "$BASE") || n=0
  [ "$n" -ge 1 ] || { echo "ABORTA: marca ausente apos patch: $m"; exit 1; }
  echo "[3] marca presente: $m ($n ocorrencias)"
done
n4=$(grep -n 'printf' "$BASE" | grep -F '%.4f' | grep -Ec 'theta|RAW|LINEAR|LOG' || true)
[ "${n4:-0}" -eq 0 ] || { echo "ABORTA: printf %.4f sobreviveu no bloco de theta"; exit 1; }
echo "[3] nenhum printf %.4f sobrevivente no bloco de theta"

# ---- passos 4-7: copia por variante, sed das trocas e do MAX_P, com grep nos dois sentidos ----
verifica() { # arquivo, novo (fixo, tem de existir), antigo (fixo, tem de sumir)
  local f="$1" novo="$2" antigo="$3"
  local a b
  a=$(grep -cF "$novo"   "$f" || true)
  b=$(grep -cF "$antigo" "$f" || true)
  [ "$a" -ge 1 ] || { echo "ABORTA: constante nova ausente: $novo"; exit 1; }
  [ "$b" -eq 0 ] || { echo "ABORTA: constante antiga sobreviveu ($b): $antigo"; exit 1; }
  echo "    ok: '$novo' presente, '$antigo' ausente"
}

for V in "${VARIANTES[@]}"; do
  F="$WORK/m2_${V}_${SUF}.cpp"
  cp "$BASE" "$F"
  echo "[4] variante $V -> $F"

  case "$V" in
    grade|ambas)  # troca A — grade de busca em alpha (m2_ec_fast.cpp:273-274)
      sed -i 's/ti<4000/ti<3000/'                                     "$F"
      sed -i 's/alpha=-0\.3+1\.0\*ti\/3999\.0/alpha=-0.2+0.8*ti\/2999.0/' "$F"
      echo "[5] troca A aplicada em $V"
      verifica "$F" 'ti<3000'                    'ti<4000'
      verifica "$F" 'alpha=-0.2+0.8*ti/2999.0'   'alpha=-0.3+1.0*ti/3999.0'
      ;;
  esac
  case "$V" in
    amostras|ambas)  # troca B — numero de alvos de amostragem (m2_ec_fast.cpp:149-150)
      sed -i 's/i<1200/i<1000/'         "$F"
      sed -i 's/\*i\/1199\.0/*i\/999.0/' "$F"
      echo "[5] troca B aplicada em $V"
      verifica "$F" 'i<1000'    'i<1200'
      verifica "$F" '*i/999.0'  '*i/1199.0'
      ;;
  esac

  # ---- passo 7: MAX_P ----
  sed -i "s/MAX_P=1000000000LL/MAX_P=${MAXP_NOVO}LL/" "$F"
  echo "[7] MAX_P -> ${MAXP_NOVO}LL em $V"
  verifica "$F" "MAX_P=${MAXP_NOVO}LL" 'MAX_P=1000000000LL'

  # ---- passo 8: compilacao (linha do cabecalho do proprio fonte, :11) ----
  g++ -O3 -march=native -std=c++17 -o "$WORK/m2log_${V}_${SUF}" "$F" -lm
  echo "[8] compilado: m2log_${V}_${SUF}"
done

# ---- passo 9: execucao, com os digests no topo da saida ----
for V in "${VARIANTES[@]}"; do
  F="$WORK/m2_${V}_${SUF}.cpp"
  OUT="$WORK/saida_${V}_${SUF}.txt"
  {
    echo "# T-094 variante=$V escala=$SUF MAX_P=${MAXP_NOVO}LL"
    echo "# sha256(fonte congelado original) = $(sha256sum "$SRC_FROZEN" | awk '{print $1}')"
    echo "# sha256(copia editada compilada)  = $(sha256sum "$F"          | awk '{print $1}')"
    echo "# g++: $(g++ --version | head -1)"
    echo "# linha de compilacao: g++ -O3 -march=native -std=c++17 -o m2log <fonte> -lm"
  } > "$OUT"
  S=$(date +%s.%N)
  "$WORK/m2log_${V}_${SUF}" >> "$OUT" 2>&1
  E=$(date +%s.%N)
  echo "# tempo_de_parede_s = $(awk -v s="$S" -v e="$E" 'BEGIN{printf "%.1f", e-s}')" >> "$OUT"
  echo "[9] $V $SUF concluida em $(awk -v s="$S" -v e="$E" 'BEGIN{printf "%.1f", e-s}')s -> $OUT"
done
