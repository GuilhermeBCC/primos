#!/usr/bin/env bash
# T-093 — refinar o minimizador de theta abaixo do passo da grade.
#
# Reescrito a partir da ordem de passos de outbox/codigo/decompor-separacao.sh
# de T-090, transcrita em bundle/instrucoes.md (o .sh original nao pode ser
# congelado no bundle: montar-contexto.js so resolve fonte com front matter,
# OP-174). Passos, na ordem: sha256 do fonte congelado -> aplica o patch do
# refinamento -> copia -> sed de cada troca -> GREP DE VERIFICACAO de cada sed
# -> sed de MAX_P para a escala -> compila com a linha do cabecalho do fonte
# -> roda, com o digest da copia editada no topo da saida.
#
# O passo do grep e o que impede sed silencioso (sed que nao casou e sai 0).
#
# Uso: refinar-minimizador.sh <fonte-congelado.cpp> <patch> <escala> <outdir>
#   escala: 1e6 | 1e9
set -euo pipefail

FONTE="${1:?fonte congelado}"
PATCHF="${2:?patch do refinamento}"
ESCALA="${3:?1e6 ou 1e9}"
OUT="${4:?diretorio de saida}"

SHA_ESPERADO="bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a"

mkdir -p "$OUT"
cd "$OUT"

# --- 1. digest do fonte congelado, ANTES de copiar ---
SHA_FONTE="$(sha256sum "$FONTE" | awk '{print $1}')"
if [ "$SHA_FONTE" != "$SHA_ESPERADO" ]; then
  echo "ABORTA: sha256 do fonte ($SHA_FONTE) nao confere com prova-contexto.md ($SHA_ESPERADO)" >&2
  exit 1
fi
echo "  fonte congelado OK: $SHA_FONTE"

# --- 2. aplica o patch do refinamento ---
cp "$FONTE" refinado_base.cpp
patch --quiet refinado_base.cpp < "$PATCHF"
SHA_REF="$(sha256sum refinado_base.cpp | awk '{print $1}')"
echo "  refinado_base.cpp: $SHA_REF"

# grep de verificacao do proprio refinamento: as tres marcas tem de existir
for marca in 'auto cv_at' 'struct ThetaRes' 'CURVA_CV_HEADER'; do
  if ! grep -qF -- "$marca" refinado_base.cpp; then
    echo "ABORTA: patch nao pegou, marca ausente: $marca" >&2; exit 1
  fi
done
# e a impressao ampliada tem de ter substituido as quatro linhas de %.4f
if grep -qF -- '%.4f    %.4f' refinado_base.cpp; then
  echo "ABORTA: sobrou printf %.4f no bloco de theta" >&2; exit 1
fi

# --- funcoes de troca, cada uma com sed + grep de verificacao ---
# As duas constantes da troca B andam JUNTAS: trocar so a primeira produziria
# 1000 alvos sobre 999/1199 do intervalo logaritmico (teto perto de 10^7.9),
# que e uma terceira alteracao inexistente nos dois programas.
aplica_A() { # grade de busca em alpha: logdetrend:261-262 -> fast:273-274
  local f="$1"
  sed -i 's/ti<4000/ti<3000/'                                     "$f"
  sed -i 's|alpha=-0\.3+1\.0\*ti/3999\.0|alpha=-0.2+0.8*ti/2999.0|' "$f"
  grep -qF -- 'ti<3000'                   "$f" || { echo "ABORTA: troca A (ti) nao pegou em $f" >&2; exit 1; }
  grep -qF -- 'alpha=-0.2+0.8*ti/2999.0'  "$f" || { echo "ABORTA: troca A (alpha) nao pegou em $f" >&2; exit 1; }
  if grep -qF -- 'ti<4000' "$f"; then echo "ABORTA: troca A (ti) deixou residuo em $f" >&2; exit 1; fi
  if grep -qF -- '3999.0' "$f"; then echo "ABORTA: troca A (alpha) deixou residuo em $f" >&2; exit 1; fi
  echo "    troca A aplicada e verificada"
}
aplica_B() { # numero de alvos de amostragem: logdetrend:157-158 -> fast:149-150
  local f="$1"
  sed -i 's/i<1200/i<1000/'         "$f"
  sed -i 's|\*i/1199\.0|*i/999.0|'  "$f"
  grep -qF -- 'i<1000'    "$f" || { echo "ABORTA: troca B (i) nao pegou em $f" >&2; exit 1; }
  grep -qF -- '*i/999.0'  "$f" || { echo "ABORTA: troca B (alvos) nao pegou em $f" >&2; exit 1; }
  if grep -qF -- 'i<1200' "$f"; then echo "ABORTA: troca B (i) deixou residuo em $f" >&2; exit 1; fi
  if grep -qF -- '1199.0' "$f"; then echo "ABORTA: troca B (alvos) deixou residuo em $f" >&2; exit 1; fi
  echo "    troca B aplicada e verificada"
}
aplica_escala() { # MAX_P e constante de compilacao (logdetrend:138)
  local f="$1"
  if [ "$ESCALA" = "1e6" ]; then
    sed -i 's/const i64 MAX_P=1000000000LL/const i64 MAX_P=1000000LL/' "$f"
    grep -qF -- 'const i64 MAX_P=1000000LL' "$f" || { echo "ABORTA: MAX_P nao pegou em $f" >&2; exit 1; }
    echo "    MAX_P=1e6 aplicado e verificado"
  else
    grep -qF -- 'const i64 MAX_P=1000000000LL' "$f" || { echo "ABORTA: MAX_P de 1e9 ausente em $f" >&2; exit 1; }
    echo "    MAX_P=1e9 (sem edicao) verificado"
  fi
}

prepara() { # prepara <nome> <A?> <B?> — sed + grep de verificacao + compilacao
  local nome="$1" usaA="$2" usaB="$3"
  local src="v_${nome}.cpp" bin="v_${nome}.exe"
  echo "  == prepara $nome (A=$usaA B=$usaB escala=$ESCALA) =="
  cp refinado_base.cpp "$src"
  if [ "$usaA" = "sim" ]; then aplica_A "$src"; fi
  if [ "$usaB" = "sim" ]; then aplica_B "$src"; fi
  aplica_escala "$src"
  local sha; sha="$(sha256sum "$src" | awk '{print $1}')"
  echo "$sha" > "sha_${nome}.txt"
  # linha de compilacao do cabecalho do proprio fonte (m2_ec_logdetrend.cpp:11)
  g++ -O3 -march=native -std=c++17 -o "$bin" "$src" -lm
  echo "    copia editada: $sha"
}

executa() { # executa <nome> <A?> <B?>
  local nome="$1" usaA="$2" usaB="$3"
  local src="v_${nome}.cpp" bin="v_${nome}.exe" out="saida_${nome}.txt"
  local sha; sha="$(cat "sha_${nome}.txt")"
  {
    echo "# T-093 corrida: $nome"
    echo "# escala: $ESCALA   troca A: $usaA   troca B: $usaB"
    echo "# fonte congelado:  $SHA_FONTE"
    echo "# refinado_base:    $SHA_REF"
    echo "# copia editada:    $sha"
    echo "# compilacao: g++ -O3 -march=native -std=c++17 -o $bin $src -lm"
    echo "#"
  } > "$out"
  "./$bin" >> "$out" 2>/dev/null
  echo "  == $nome pronto -> $out =="
}

prepara baseline nao nao
prepara grade    sim nao
prepara amostras nao sim
prepara ambas    sim sim

# T-090 mediu 2754,2s a 2758,0s por corrida de 10^9, cinco simultaneas em nucleos
# distintos sem penalidade aparente (programa monothread). Quatro corridas em
# paralelo numa maquina de 12 nucleos: mesma condicao.
if [ "${PARALELO:-nao}" = "sim" ]; then
  executa baseline nao nao &
  executa grade    sim nao &
  executa amostras nao sim &
  executa ambas    sim sim &
  wait
else
  executa baseline nao nao
  executa grade    sim nao
  executa amostras nao sim
  executa ambas    sim sim
fi
