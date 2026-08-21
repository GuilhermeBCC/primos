#!/usr/bin/env bash
# T-093 - refinar o minimizador de theta abaixo do passo da grade.
#
# Reescrita de research/tarefas/T-090/outbox/codigo/decompor-separacao.sh, cuja
# ordem de passos esta transcrita em bundle/instrucoes.md (o .sh nao pode ser
# congelado no bundle: montar-contexto.js so resolve fonte com front matter, OP-174).
# Mantida a mesma ordem: sha256sum do fonte; copia; sed por troca; GREP DE
# VERIFICACAO de cada sed; sed de MAX_P para a escala; compilacao com a linha do
# cabecalho do fonte; ./bin > saida.txt com o digest da copia editada no topo.
#
# O passo do grep e o que impede sed silencioso: se um alvo mudar de grafia, o
# script para em vez de produzir uma corrida que parece valida e nao e.
#
# Uso:  ./refinar-minimizador.sh <fonte_congelado.cpp> <bloco_novo.cpp> <escala> <dir_saida>
#   escala: 1e9 (medicao) | 1e6 (pre-checagem)
#
# Ambiente medido em T-093: Windows 11 Home 10.0.26200, 12 nucleos,
# g++ (MinGW-W64 x86_64-ucrt-posix-seh) 15.2.0, Git Bash.

set -euo pipefail

SRC="${1:?fonte congelado}"
BLOCO="${2:?bloco novo de find_theta}"
ESCALA="${3:?1e9 ou 1e6}"
OUT="${4:?diretorio de saida}"

CXXFLAGS="-O3 -march=native -std=c++17"     # linha do cabecalho: m2_ec_logdetrend.cpp:11
mkdir -p "$OUT"
cd "$OUT"

echo "=== T-093 :: escala $ESCALA ==="
echo "--- digest do fonte congelado (tem de bater com prova-contexto.md) ---"
sha256sum "$SRC"
echo "--- g++ ---"
g++ --version | head -1

# ---------------------------------------------------------------------------
# Passo 1 - montar o fonte com find_theta refinado.
# A varredura original vira estagio de bracketing; o bloco novo acrescenta a
# secao aurea, a recusa de refinar argmin de extremo, a impressao com 10 casas
# e a varredura densa do CV. Nada a montante de find_theta e tocado.
# ---------------------------------------------------------------------------
REF=m2_ec_logdetrend_T093.cpp
head -n 256 "$SRC"      >  "$REF"
cat "$BLOCO"            >> "$REF"
tail -n +295 "$SRC"     >> "$REF"
sed -i 's/^int main(){$/int main(int argc,char**argv){/' "$REF"

verifica() {   # verifica <arquivo> <padrao> <n_esperado> <rotulo>
  local n; n=$(grep -cF "$2" "$1" || true)
  if [ "$n" != "$3" ]; then
    echo "FALHA[$4]: padrao <<$2>> apareceu $n vez(es), esperado $3 em $1" >&2
    exit 1
  fi
  echo "  ok[$4]: <<$2>> x$n"
}

echo "--- verificacao do fonte refinado ---"
verifica "$REF" 'int main(int argc,char**argv){'      1 montagem
verifica "$REF" 'const int NT=4000;'                  1 alvo-trocaA-1
verifica "$REF" 'return -0.3+1.0*ti/3999.0;'          1 alvo-trocaA-2
verifica "$REF" 'for(int i=0;i<1200;i++){'            1 alvo-trocaB-1
verifica "$REF" '*i/1199.0;'                          1 alvo-trocaB-2
verifica "$REF" 'const i64 MAX_P=1000000000LL'        1 alvo-escala
echo "--- sha256 do fonte refinado (base das quatro variantes) ---"
sha256sum "$REF"

# ---------------------------------------------------------------------------
# Passo 2 - uma copia por variante, com os sed de cada troca e o grep de cada sed.
#
#   troca A - grade de busca em alpha   (m2_ec_logdetrend.cpp:261-262 no original)
#             4000 -> 3000  e  -0.3+1.0*ti/3999.0 -> -0.2+0.8*ti/2999.0
#             correspondendo a m2_ec_fast.cpp:273-274
#   troca B - numero de alvos de amostragem (m2_ec_logdetrend.cpp:157-158)
#             1200 -> 1000  E  *i/1199.0 -> *i/999.0  -- AS DUAS ANDAM JUNTAS.
#             So a primeira produziria 1000 alvos sobre 999/1199 do intervalo
#             logaritmico (teto perto de 10^7.9), que e uma terceira alteracao
#             inexistente nos dois programas.
# ---------------------------------------------------------------------------
monta() {   # monta <nome> <trocaA:sim|nao> <trocaB:sim|nao>
  local nome="$1" A="$2" B="$3" f="v_$1.cpp"
  echo ""
  echo "=== variante $nome (troca A=$A, troca B=$B) ==="
  cp "$REF" "$f"

  if [ "$A" = sim ]; then
    sed -i 's|const int NT=4000;|const int NT=3000;|'                                   "$f"
    sed -i 's|return -0.3+1.0\*ti/3999.0;|return -0.2+0.8*ti/2999.0;|'                  "$f"
    verifica "$f" 'const int NT=3000;'              1 trocaA-1
    verifica "$f" 'return -0.2+0.8*ti/2999.0;'      1 trocaA-2
    verifica "$f" 'const int NT=4000;'              0 trocaA-1-limpa
    verifica "$f" 'return -0.3+1.0*ti/3999.0;'      0 trocaA-2-limpa
  else
    verifica "$f" 'const int NT=4000;'              1 trocaA-ausente-1
    verifica "$f" 'return -0.3+1.0*ti/3999.0;'      1 trocaA-ausente-2
  fi

  if [ "$B" = sim ]; then
    sed -i 's|for(int i=0;i<1200;i++){|for(int i=0;i<1000;i++){|'                       "$f"
    sed -i 's|\*i/1199.0;|*i/999.0;|'                                                   "$f"
    verifica "$f" 'for(int i=0;i<1000;i++){'        1 trocaB-1
    verifica "$f" '*i/999.0;'                       1 trocaB-2
    verifica "$f" 'for(int i=0;i<1200;i++){'        0 trocaB-1-limpa
    verifica "$f" '*i/1199.0;'                      0 trocaB-2-limpa
  else
    verifica "$f" 'for(int i=0;i<1200;i++){'        1 trocaB-ausente-1
    verifica "$f" '*i/1199.0;'                      1 trocaB-ausente-2
  fi

  if [ "$ESCALA" = 1e6 ]; then
    sed -i 's/const i64 MAX_P=1000000000LL/const i64 MAX_P=1000000LL/'                  "$f"
    verifica "$f" 'const i64 MAX_P=1000000LL'       1 escala-1e6
    verifica "$f" 'const i64 MAX_P=1000000000LL'    0 escala-1e6-limpa
  else
    verifica "$f" 'const i64 MAX_P=1000000000LL'    1 escala-1e9
  fi

  g++ $CXXFLAGS -o "bin_$nome" "$f" -lm
  echo "  compilado: bin_$nome"
}

roda() {   # roda <nome>
  local nome="$1" f="v_$1.cpp"
  {
    echo "# T-093 :: variante $nome :: escala $ESCALA"
    echo "# sha256 do fonte refinado editado desta variante:"
    sha256sum "$f"
    echo "# g++ $CXXFLAGS  ($(g++ --version | head -1))"
    echo "# ---------------------------------------------------------------"
  } > "saida_$nome.txt"
  "./bin_$nome" "curva_cv_$nome.txt" >> "saida_$nome.txt" 2>&1
  echo "  fim: $nome"
}

for v in "baseline nao nao" "grade sim nao" "amostras nao sim" "ambas sim sim"; do
  monta $v
done

echo ""
echo "=== rodando as quatro variantes em paralelo ==="
for nome in baseline grade amostras ambas; do roda "$nome" & done
wait
echo "=== todas terminaram ==="
ls -la saida_*.txt curva_cv_*.txt
