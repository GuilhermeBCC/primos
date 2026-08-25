---
id: T-053
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-053
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: nenhuma orbita fechar nos quatro primos, ou toda orbita que fecha ter vetor de coeficientes identicamente zero (o mesmo colapso que matou os 11 candidatos de graus/caudas em T-050) — negativo limpo que encerra a linha vertical de S1.
criado_em: 2026-08-16T15:06:36.122Z
atualizado_em: 2026-08-25T04:30:24.241Z
---

# T-053 — orbitas de D4 sob o estabilizador dos 14 fatores, o pivo que S1-311 declara

## Objetivo

as orbitas de `D4` sob o grupo que permuta os 14 fatores de `c4(Gamma_e)` produzem, no gate completo em `p=61,73,89,97`, algum candidato que fecha e sobrevive ao nulo de emparelhamento e ao teste anti-R-13.

## Instrucoes

Proposta pelo executor de T-050, confirmada por agente-1. Motivo declarado: `S1-311` diz textualmente "se falhar ou colapsar para identidade, pivotar para orbitas". T-050 mediu as duas condicoes de uma vez: 464 candidatos, 11 fecham nos quatro primos, e os 11 sao identidade formal que nem depende de `p`. O pivo esta autorizado pela propria fila e nao foi executado em T-050 porque orbitas nao eram daquela tarefa. Entrada ja disponivel: a decomposicao por estratos so usa `(zeros, negs)`, que e um invariante grosseiro demais — orbitas separam quadruplas que os estratos agregam, e o enumerador parametrizado de T-050 (`outbox/codigo/reenumera_counts_controle.cpp`) ja percorre `D4` para sete primos em 12,8 s. CRITERIO DE MORTE: nenhuma orbita fechar nos quatro primos, ou toda orbita que fecha ter vetor de coeficientes identicamente zero (o mesmo colapso que matou os 11 candidatos de graus/caudas em T-050) — negativo limpo que encerra a linha vertical de S1. NAO promover claim e nao escrever em obsidian/.
