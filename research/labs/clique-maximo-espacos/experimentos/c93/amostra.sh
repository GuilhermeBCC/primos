#!/bin/sh
# research-meta
# id: research.labs.clique-maximo-espacos.experimentos.c93.amostra
# tipo_documento: evidencia.codigo
# estado_documental: rascunho
# autoria: Guilherme Farias Lima
# criado_em: 2026-12-02
# atualizado_em: 2026-12-02
# §93: grava a estimativa da v3 e da v4 (SO_ESTIMA=1, com o tempo de parede de cada uma) nos grafos DA AMOSTRA que
# motivaram a v4: 6 G(30,0.7) controle, 8 G(30,0.7) controle e triângulo (§90), 5 G(30,0.75) cereja e triângulo (§92).
# Cada linha FORMA/ESCOLHA ganha o prefixo "v3 | <arquivo> | " ou "v4 | <arquivo> | "; a linha TEMPO dá os ms da estimativa.
# Uso: sh amostra.sh <json>... > amostra-v4.txt
E=/c/Users/guilh/projects/javascript/primos/research/labs/clique-maximo-espacos/experimentos
for f in "$@"; do b=$(basename "$f" .json)
  for v in v3 v4; do ( cd $E; if [ $v = v4 ]; then export RAMOS_ADAPTA=1; fi
    t0=$(date +%s%3N); PIVO=min RAMOS_EXATOS=1 RAMOS_MAX=30 CORTE=auto SO_ESTIMA=1 node aresta-pedacos-exato.js inteiro "$f" | sed "s/^/$v | $b | /"
    echo "$v | $b | TEMPO | $(( $(date +%s%3N) - t0 )) ms" ) &
  done; done; wait
