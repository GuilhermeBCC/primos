#!/usr/bin/env bash
# T-104: controle de leitura de mu. Troca so `mu = mu_R2` por `mu = mu_R1` em dd.cpp (resto identico) e roda uma variante e uma escala.
# Com R1 o unico contraste restante contra T-096 e o ajuste de (A,B) sobre as amostras das 4 janelas (mu_linear de T-096 e R1).
# Uso: controle-mu-R1.sh <WORK com dd.cpp> <pasta-tabelas> <baseline|ambas> <MAX_P literal> <rotulo>
set -u; WORK="$1"; TAB="$2"; VAR="$3"; MAXP="$4"; ROT="$5"; cd "$WORK" || exit 2
sed 's|double mu = mu_R2;|double mu = mu_R1;|' dd.cpp > ddR1.cpp
S="ctlR1_${VAR}_${ROT}.cpp"; cp ddR1.cpp "$S"
sed -i "s|const i64 MAX_P=1000000000LL;|const i64 MAX_P=${MAXP}LL;|" "$S"
if [ "$VAR" = ambas ]; then
  sed -i -e 's|ti<4000|ti<3000|' -e 's|alpha=-0.3+1.0\*ti/3999.0|alpha=-0.2+0.8*ti/2999.0|' -e 's|for(int i=0;i<1200;i++){|for(int i=0;i<1000;i++){|' -e 's|\*i/1199.0|*i/999.0|' "$S"
fi
g++ -O3 -march=native -std=c++17 -o "ctlR1_${VAR}_${ROT}" "$S" -lm || exit 7
{ echo "# T-104 controle mu=R1 ${VAR} ${ROT}"; echo "sha256_ddR1_cpp=$(sha256sum ddR1.cpp | cut -d' ' -f1)"; echo "sha256_copia_editada=$(sha256sum "$S" | cut -d' ' -f1)"
  ./ctlR1_${VAR}_${ROT} | grep -E "REFINO LINEAR|mu_linear|MU_R|Log fit|Tempo total"; echo "fim=$(date -u +%Y-%m-%dT%H:%M:%SZ)"; } > "$TAB/saida_controle_muR1_${VAR}_${ROT}.txt"
