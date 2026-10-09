---
id: OP-882
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: RC-T-225 achado A5
papel_alvo: diretor
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# OP-882 — Criterio de morte de T-226 tem ramo errado: K_crit(97) >= 257 do CP-SAT so conflita com a literatura se j(P_25) - 1 < 257, nao para qualquer valor diferente de 257 (RC-T-225 A5)

## Oportunidade

O critério de morte de T-226 trata qualquer j(P_25) - 1 != 257 como conflito com o CP-SAT; o certo é conflito só se j(P_25) - 1 < 257, porque o CP-SAT dá cota inferior K_crit(97) >= 257.

## Por que vale

Achado A5 de RC-T-225 (menor). Executar T-226 com o ramo errado declararia defeito do CP-SAT num valor j(P_25) - 1 > 257 que é compatível com a cota inferior.

## Custo estimado

Um reescopo de T-226 (bloquear citando esta OP, reescopo com --morte corrigido, reabrir).

## Critério de morte

Morre se o critério de T-226 já disser "< 257" (conferir com grep '^criterio_de_morte:' research/tarefas/T-226/tarefa.md).

## Busca de duplicata

Pedido do dono em 2026-10-09 de seguir os itens da T-225; A5 só aparece em RC-T-225 e no §10 de research/tarefas/T-225/outbox/resultado.md. Nenhuma OP anterior.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
