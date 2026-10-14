---
id: T-267
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-267
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: abandonada a leitura 'uma estatistica de nivel enxerga a cadeia que theta nao enxerga' se, em K1 com rho=0,30 e a 10^8, a fracao de deteccao da razao for menor que 0,20 (M>=1000; nivel nominal 0,05), medida em outbox/tabelas
criado_em: 2026-10-14T17:29:41.720Z
atualizado_em: 2026-10-14T22:41:17.534Z
---

# T-267 — poder de uma estatistica de nivel (variancia da soma S1 final normalizada por sqrt(sum a_p^2)) contra a cadeia de…

## Objetivo

medir, com o driver de T-264 (nulo FIX, |a_p| de v2 a 10^8, M=2000, cadeias K1 e K2 com rho em 0,10 0,30 0,60), a fracao de replicas em que a razao S1_final/sqrt(sum a_p^2) cai fora de [p2,5; p97,5] da mesma razao em U_0, para dizer se uma estatistica de nivel enxerga a correlacao que theta (expoente log-log) nao enxergou

## Instrucoes

Proposta pelo executor de T-264, confirmada por critico-T264-s1. Motivo declarado: em T-264 o criterio de theta teria detectado a cadeia em no maximo 7,05% das replicas ate rho=0,60 (nominal 5%; blocos PODER K1 e PODER K2 de tabelas/stats_t264.txt): o expoente e cego a mudanca de variancia que uma cadeia simetrica produz; sem outra estatistica o 'compativel com o nulo' de T-256 nao diz nada sobre dependencia entre primos vizinhos CRITERIO DE MORTE: abandonada a leitura 'uma estatistica de nivel enxerga a cadeia que theta nao enxerga' se, em K1 com rho=0,30 e a 10^8, a fracao de deteccao da razao for menor que 0,20 (M>=1000; nivel nominal 0,05), medida em outbox/tabelas NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
