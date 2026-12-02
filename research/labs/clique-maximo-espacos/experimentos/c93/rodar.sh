#!/bin/sh
# research-meta
# id: research.labs.clique-maximo-espacos.experimentos.c93.rodar
# tipo_documento: evidencia.codigo
# estado_documental: rascunho
# autoria: Guilherme Farias Lima
# criado_em: 2026-12-02
# atualizado_em: 2026-12-02
# §93: o teto 30 morde? Teste fora da amostra da v4 do corte automático (v3 + RAMOS_ADAPTA=1: o componente que bateu
# 2^20 maximais é recontado até min(2^(30 - piso dos outros), 2^22)) contra a v3 da §92, contra a regra sem teto (só os
# bits da v3) e contra c = 0, 1, 2 fixos. Teto 30 e limite 2^22 congelados: nada se reajusta aqui.
# Lista fixada ANTES das rodadas (8 configurações, cada uma em controle, cereja e triângulo = 24 grafos), gerada por
#   DUMP=<pasta> [ADVERSARIO=cereja|triangulo] node corrida-final.js "J:9:30:0.7,J:6:29:0.7,J:8:29:0.7,J:7:31:0.7,
#   J:6:31:0.7,J:7:30:0.68,J:8:30:0.72,J:9:28:0.7"
# Critério de escolha: as famílias em que, nos grafos da §90, a cota mudou a decisão do teto (6 e 8 G(30,0.7)): de 6 a
# 9 peças G(28..31, 0.68..0.72). É onde v3 e v4 podem divergir, então a lista puxa para o lado em que se espera a v4
# ganhar; a v4 foi desenhada olhando três grafos da §90. Nenhuma (t, m, p) está nos 88 da §90, nos 48 da §91 nem nos 48
# da §92. Todas as rodadas usam PIVO=min.
# Timeouts fixados antes: 1200 s para c = 0 e c = 1, 600 s para c = 2 (na §92, c = 2 morreu em 21 de 48 e nunca foi o
# escolhido onde a estimativa passava de 30).
# Uso: G=<pasta dos 24 json> [P=processos] [T=segundos] sh rodar.sh <corte> <saida>
E=/c/Users/guilh/projects/javascript/primos/research/labs/clique-maximo-espacos/experimentos
corte=$1; saida=$2
ls "$G"/*.json | tr '\n' '\0' |
  xargs -0 -P "${P:-8}" -I{} sh -c "cd $E && PIVO=min CORTE=$corte ROTULOS=1 SO_PEDACOS=1 CAP=2e10 timeout ${T:-1200} node aresta-pedacos-exato.js inteiro \"{}\" || echo \"MORREU | {} | CORTE $corte | codigo \$?\"" > "$saida" 2>&1
