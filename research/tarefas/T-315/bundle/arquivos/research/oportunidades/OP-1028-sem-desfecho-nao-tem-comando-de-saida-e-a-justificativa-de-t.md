---
id: OP-1028
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: em_tarefa
origem: RC-T-311 e T-311/outbox/propostas.md
papel_alvo: planejador
criado_em: 2026-11-28
atualizado_em: 2026-11-29
---

# OP-1028 — sem_desfecho nao tem comando de saida e a justificativa de T-311 o chama de reversivel

## Oportunidade

Existir comando com rastro que tire uma OP de sem_desfecho (para encerrada com artefato, ato do revisor-integrador), e a retrospectiva deixar de sugerir ato que a ferramenta recusa.

## Por que vale

Lendo oportunidades.js, ORIGENS_QUE_ENCERRAM e aberta, aceita, em_tarefa, entao encerrar recusa sem_desfecho; T-311 manda mais OPs para la (OP-598, OP-681, OP-694) e justifica difere por ser reversivel, o que o codigo nega. Sem saida, OP possivelmente resolvida (OP-598) fica parada para sempre.

## Custo estimado

Uma tarefa de plataforma: aresta nova em oportunidades.js, teste, nota em FLUXO.md 7.

## Critério de morte

Morre se ja existir comando que mova sem_desfecho para encerrada ou aberta com rastro (grep em oportunidades.js e tarefas.js) ou se a aresta for barrada por DEC-006 5 de forma que a norma nao admita saida.

## Busca de duplicata

Nao buscada com motor/denominador/controle por este ator; a proposta original esta em T-311/outbox/propostas.md (oportunidade 1) e RC-T-311 achado 1. Duplicata nao descartada, o planejador confere.

## Decisão

**Aceita pelo planejador em 2026-11-29 por `sub-orq-m`.** Encaminhada para `T-315`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
