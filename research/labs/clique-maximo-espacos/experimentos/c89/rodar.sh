#!/bin/sh
# research-meta
# id: research.labs.clique-maximo-espacos.experimentos.c89.rodar
# tipo_documento: evidencia.codigo
# estado_documental: rascunho
# autoria: Guilherme Farias Lima
# criado_em: 2026-11-30
# atualizado_em: 2026-11-30
# Os grafos (M/g2 = os 70 da §79, M/g3 = os 18 da §87) foram gravados por DUMP=<pasta> node corrida-final.js (§82, §87).
# §89: roda aresta-por-aresta.js nos 70 (g2) e nos 12 adversários (g3), um processo por (modo, escopo, grafo).
# Uso: sh rodar.sh <modo> <escopo> <saida> [CORTE]
E=/c/Users/guilh/projects/javascript/primos/research/labs/clique-maximo-espacos/experimentos
M=/c/Users/guilh/AppData/Local/Temp/claude/d3222fb37841e3f4/24746dd9-eb9a-4963-8d24-568976708863/scratchpad/e89
modo=$1; escopo=$2; saida=$3; corte=${4:-0}
{ ls "$M"/g2/*.json; ls "$M"/g3/*adversario*.json; } | tr '\n' '\0' |
  xargs -0 -P "${P:-10}" -I{} sh -c "cd $E && CORTE=$corte CAP=2e10 CAPT=2e10 timeout ${T:-2700} node aresta-por-aresta.js $modo $escopo \"{}\" || echo \"MORREU | {} | $modo | $escopo | codigo \$?\"" > "$saida" 2>&1
