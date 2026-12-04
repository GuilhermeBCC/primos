#!/bin/sh
# research-meta
# id: research.labs.clique-maximo-espacos.experimentos.c90.rodar
# tipo_documento: evidencia.codigo
# estado_documental: rascunho
# autoria: Guilherme Farias Lima
# criado_em: 2026-11-30
# atualizado_em: 2026-11-30
# §90: ω(V) por pedaços com CORTE=<c|auto>, ROTULOS=1, SO_PEDACOS=1, CAP=2e10, timeout 2700 s, um processo por grafo.
# Os grafos (G/g2 = os 70 da §79, G/g3 = os 18 da §87) foram gravados por DUMP=<pasta> node corrida-final.js (§82, §87).
# Uso: G=<pasta dos grafos> [RAMOS_MAX=L] [P=processos] sh rodar.sh <corte> <g2|g3> <saida>   (RAMOS_MAX: v2 do auto, §90)
E=/c/Users/guilh/projects/javascript/primos/research/labs/clique-maximo-espacos/experimentos
corte=$1; conj=$2; saida=$3
ls "$G/$conj"/*.json | tr '\n' '\0' |
  xargs -0 -P "${P:-10}" -I{} sh -c "cd $E && RAMOS_MAX=${RAMOS_MAX:-} CORTE=$corte ROTULOS=1 SO_PEDACOS=1 CAP=2e10 timeout ${T:-2700} node aresta-pedacos-exato.js inteiro \"{}\" || echo \"MORREU | {} | CORTE $corte | codigo \$?\"" > "$saida" 2>&1
