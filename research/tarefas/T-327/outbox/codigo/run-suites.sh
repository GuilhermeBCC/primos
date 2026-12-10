#!/bin/bash
# uso: run-suites.sh <rotulo>
cd /tmp/t327-ensaio-orig
R=$1
S=/c/Users/guilh/AppData/Local/Temp/claude/s/939220356158/scratchpad
for f in oportunidades-saida-sem-desfecho oportunidades-faixa-falhou-cancelada planejar painel operacao; do
  s=$(date +%s)
  node --test research/testes/$f.test.js > $S/suite-$R-$f.txt 2>&1
  rc=$?
  e=$(date +%s)
  echo "$f exit=$rc $((e-s))s $(grep -E '^ℹ (tests|pass|fail|skipped|cancelled) ' $S/suite-$R-$f.txt | tr '\n' ' ')" >> $S/suites-$R.txt
done
echo FIM >> $S/suites-$R.txt
