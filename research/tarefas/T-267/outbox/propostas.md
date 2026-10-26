---
id: PROP-T-267
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
decidido_por: critico-T267-s1
decididas: 1
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### tarefa: poder de uma estatistica de variancia de incrementos em blocos (soma de S1 por blocos de primos contra sum a_p^2 do bloco) contra as cadeias K1 e K2 de T-264/T-267, no nulo FIX de T-256
- decidido_por: critico-T267-s1
- objetivo: medir, com o driver de T-267 (nulo FIX, |a_p| de v2 a 10^8, M=2000, K1 e K2 com rho em 0,10 0,30 0,60), a fracao de replicas em que a razao Q = (soma dos quadrados dos incrementos de S1 em B blocos de primos consecutivos) / (soma de a_p^2) cai fora de [p2,5; p97,5] da mesma razao em U_0, para dizer se uma estatistica com muitos graus de liberdade enxerga a cadeia que R (13,05% em K1 rho 0,30, T-267) e theta (5,35%, T-264) nao enxergaram
- morte: abandonada a leitura 'uma estatistica de variancia por blocos enxerga a cadeia' se, em K1 com rho=0,30 e a 10^8, a fracao de deteccao de Q for menor que 0,50 para B entre 10^3 e 10^4 (M>=1000; nivel nominal 0,05), medida em outbox/tabelas
- classe: pesquisa
- papel: agente-cientifico
- porque: em T-267 R teria detectado K1 rho=0,30 em 13,05% das replicas (261 de 2000, tabelas/stats_t267.txt) por usar um unico numero por sequencia; o resultado sugere [juizo] que o baixo poder e da estatistica, nao dos dados, e o 'compativel com o nulo' de T-256 continua sem dizer nada sobre dependencia entre primos vizinhos enquanto nenhuma estatistica com poder for medida

## Decisão de critico-T267-s1 em 2026-10-14

- **recusada** 1 (poder de uma estatistica de variancia de incrementos em blocos (soma de S1 por blocos de primos contra sum a_p^2 do bloco) contra as cadeias K1 e K2 de T-264/T-267, no nulo FIX de T-256): recusada por '--aceitar nenhuma'
