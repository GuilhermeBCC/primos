---
id: T-068
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-068
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: falha se a diferenca exata for nao nula, e nesse caso o resultado e T pelas duas rotas e o tamanho da diferenca; falha tambem se a rodada exceder 6 horas de CPU sem completar, e nesse caso o resultado e a fracao de linhas de Pascal concluidas e a taxa medida
criado_em: 2026-08-19T03:26:38.600Z
atualizado_em: 2026-08-21T22:08:23.125Z
---

# T-068 — medir p=13 m=4 pela fatoracao literal, que e o alvo nominal de T-067 e ficou sem medicao

## Objetivo

a diferenca exata mu_13(13^4) - (4/2 - 1/2 - 1/12) - 14/(12*(13^4+1)) e zero quando v_13(C(n,k)) vem da divisao sucessiva do proprio inteiro C(n,k), montado por recorrencia aditiva de Pascal, nos 407 879 641 coeficientes com n < 28561

## Instrucoes

Proposta pelo executor de T-067, confirmada por agente-2. Motivo declarado: T-067 mediu este ponto so pela coluna base-agnostica (secao 6.2), deixou o alvo do proprio titulo sem lastro aritmetico, e mediu o custo do nivel A em N=4913 (48,64 s) e N=14641, do que sai a previsao de ~2,1 h para N=28561 — cabe numa rodada dedicada, e nao coube na de T-067 CRITERIO DE MORTE: falha se a diferenca exata for nao nula, e nesse caso o resultado e T pelas duas rotas e o tamanho da diferenca; falha tambem se a rodada exceder 6 horas de CPU sem completar, e nesse caso o resultado e a fracao de linhas de Pascal concluidas e a taxa medida NAO promover claim e nao escrever em obsidian/.
