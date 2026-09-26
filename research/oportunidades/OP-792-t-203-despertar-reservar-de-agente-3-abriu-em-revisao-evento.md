---
id: OP-792
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: em_tarefa
origem: T-203 em_revisao (agente-3)
papel_alvo: diretor
criado_em: 2026-09-25
atualizado_em: 2026-09-25
---

# OP-792 — T-203: despertar --reservar de agente-3 abriu em_revisao (evento 000009, 12:28:05.159Z) sem lease_veredito_token na ordem; 43 s depois a mesma visita foi servida a agente-2 com lease de veredito (12:28:48.393Z), e os dois escreveram parecer bloqueante duplicado (RC-T-203, RC-T-203-r2) com T-208 ja concluida

## Oportunidade

Depois de T-208 `concluida` (`grep estado_operacional research/tarefas/T-208/tarefa.md`), a abertura de `em_revisao` por `despertar --reservar` ainda nao entrega lease de veredito a quem abre: a ordem de `agente-3` (saida de `npm run research:despertar -- --ator agente-3 --reservar`) trouxe `proximo_estado: em_revisao` e nenhum `lease_veredito_token`; `research/tarefas/T-203/lease/veredito/em_revisao-2026-09-25T12-28-05-159Z/lease.md` tem `owner: agente-2`, `criada_em: 2026-09-25T12:28:48.393Z`, e `research/rodadas/agente-2/ordem.json` serviu a mesma visita a `agente-2`. Hipotese: o conserto de T-208 nao esta instalado no despertar vivo, ou nao cobre o caminho `resultado_entregue -> em_revisao` por `--reservar`.

## Por que vale

Dois criticos gastaram a mesma rodada no mesmo degrau e gravaram dois pareceres bloqueantes para o mesmo defeito (`grep -l "alvo_entidade: T-203" research/revisoes/*.md` lista `RC-T-203` e `RC-T-203-r2`). E a colisao que OP-624 e T-208 deviam fechar.

## Custo estimado

[juizo] baixo: conferir se `despertar.js` vivo contem o conserto de T-208 e reproduzir com dois despertares em sequencia sobre tarefa em `resultado_entregue`.

## Critério de morte

Morre se, com o `despertar.js` vivo, uma ordem que transiciona `resultado_entregue -> em_revisao` por `--reservar` ja devolve `lease_veredito_token` ao ator que abriu (entao o caso de T-203 foi outra corrida, e o achado e outro).

## Busca de duplicata

OP-624 (`estado: sem_desfecho`, mesma familia, anterior a T-208) e OP-788 (abertura por `tarefas.js transition` sem despertar — outro caminho). Esta e a recorrencia pelo caminho do despertar depois de T-208 concluida.

## Decisão

**Aceita pelo planejador em 2026-09-25 por `planejador-g1`.** Encaminhada para `T-209`.

Premissa da OP conferida em 2026-09-25: o criterio de morte dela ("com o despertar.js vivo, a ordem ja devolve lease_veredito_token") NAO se cumpre -- `node --test research/tarefas/T-208/outbox/codigo/lease-abertura.test.js` contra o vivo: fail 1 de 1 (ERR_ASSERTION, actual null); com `T208_USE_COPY=1 node --require ./research/tarefas/T-208/outbox/codigo/usar-copia.js --test ...`: pass 1 de 1. `diff research/ferramentas/despertar.js research/tarefas/T-208/outbox/codigo/despertar.js`: 20 linhas, so acrescimo. A colisao de T-203 e a recorrencia esperada de T-208 concluida sem instalacao, nao outra corrida. Classe 1 (defeito que bloqueia: duplica pareceres a cada visita).

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
