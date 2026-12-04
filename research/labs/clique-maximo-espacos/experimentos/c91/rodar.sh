#!/bin/sh
# research-meta
# id: research.labs.clique-maximo-espacos.experimentos.c91.rodar
# tipo_documento: evidencia.codigo
# estado_documental: rascunho
# autoria: Guilherme Farias Lima
# criado_em: 2026-12-01
# atualizado_em: 2026-12-01
# §91: teste fora da amostra do corte automático v2 da §90 (RAMOS_MAX=30, congelado; nada se reajusta aqui).
# Lista fixada ANTES das rodadas (16 configurações, cada uma em controle, cereja e triângulo = 48 grafos), gerada por
#   DUMP=<pasta> [ADVERSARIO=cereja|triangulo] node corrida-final.js "J:4:45:0.6,J:5:40:0.6,J:4:50:0.6,J:5:45:0.65,
#   J:4:55:0.7,J:3:60:0.6,J:6:35:0.55,J:4:45:0.5,P:4:45:0.6:12,P:5:40:0.65:11,P:4:55:0.65:13,P:6:35:0.7:10,
#   J:5:30:0.7,J:4:25:0.7,J:6:25:0.65,J:10:15:0.6"
# Critério de escolha: as 12 primeiras são das famílias em que, nos 88 da §90, o melhor c fixo foi 1 ou 2 (peças de 40 a 60
# vértices, G(n,0.5..0.7) e plantadas), com parâmetros que não estão nos 88; as 4 últimas são de peças pequenas e densas,
# onde c ≥ 1 explodiu na §90 e o teto tem de segurar.
# Uso: G=<pasta dos 48 json> [RAMOS_MAX=L] [P=processos] [T=segundos] sh rodar.sh <corte> <saida>
E=/c/Users/guilh/projects/javascript/primos/research/labs/clique-maximo-espacos/experimentos
corte=$1; saida=$2
ls "$G"/*.json | tr '\n' '\0' |
  xargs -0 -P "${P:-10}" -I{} sh -c "cd $E && RAMOS_MAX=${RAMOS_MAX:-} CORTE=$corte ROTULOS=1 SO_PEDACOS=1 CAP=2e10 timeout ${T:-1200} node aresta-pedacos-exato.js inteiro \"{}\" || echo \"MORREU | {} | CORTE $corte | codigo \$?\"" > "$saida" 2>&1
