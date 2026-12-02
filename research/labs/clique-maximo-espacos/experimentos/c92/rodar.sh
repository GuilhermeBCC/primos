#!/bin/sh
# research-meta
# id: research.labs.clique-maximo-espacos.experimentos.c92.rodar
# tipo_documento: evidencia.codigo
# estado_documental: rascunho
# autoria: Guilherme Farias Lima
# criado_em: 2026-12-01
# atualizado_em: 2026-12-01
# §92: teste fora da amostra da v3 do corte automático (PIVO=min RAMOS_EXATOS=1 RAMOS_MAX=30, CORTE=auto) contra a v2 da
# §90 (RAMOS_MAX=30, congelada) e contra c = 0, 1, 2 fixos. Teto 30 congelado: nada se reajusta aqui.
# Lista fixada ANTES das rodadas (16 configurações, cada uma em controle, cereja e triângulo = 48 grafos), gerada por
#   DUMP=<pasta> [ADVERSARIO=cereja|triangulo] node corrida-final.js "J:5:28:0.7,J:6:28:0.7,J:4:32:0.7,J:5:32:0.7,
#   J:6:32:0.7,J:5:34:0.7,J:5:30:0.75,J:6:30:0.65,J:7:26:0.7,J:4:36:0.7,J:5:36:0.65,P:5:30:0.7:9,P:6:32:0.7:10,
#   J:7:20:0.7,J:5:40:0.7,J:8:24:0.65"
# Critério de escolha: peças de 20 a 40 vértices, densidade 0.65 a 0.75, onde o grafo de cortes tem componentes de mais de
# 40 vértices e a cota de Moon–Moser da v2 pesa (é onde v2 e v3 podem divergir; a §91 mostrou a v3 ganhando em duas
# junções de G(30,0.7), então a lista puxa para o lado em que se espera a v3 ganhar), mais peças pequenas com muitos
# ramos (J:7:20, J:8:24), onde a contagem exata pode deixar passar um c caro em tempo. Nenhuma (t, m, p) está nos 88 da
# §90 nem nos 48 da §91. Todas as rodadas usam PIVO=min (OP-1046), que muda o tempo e não as consultas.
# Uso: G=<pasta dos 48 json> [RAMOS_MAX=L] [RAMOS_EXATOS=1] [P=processos] [T=segundos] sh rodar.sh <corte> <saida>
E=/c/Users/guilh/projects/javascript/primos/research/labs/clique-maximo-espacos/experimentos
corte=$1; saida=$2
ls "$G"/*.json | tr '\n' '\0' |
  xargs -0 -P "${P:-8}" -I{} sh -c "cd $E && PIVO=min RAMOS_EXATOS=${RAMOS_EXATOS:-} RAMOS_MAX=${RAMOS_MAX:-} CORTE=$corte ROTULOS=1 SO_PEDACOS=1 CAP=2e10 timeout ${T:-1200} node aresta-pedacos-exato.js inteiro \"{}\" || echo \"MORREU | {} | CORTE $corte | codigo \$?\"" > "$saida" 2>&1
