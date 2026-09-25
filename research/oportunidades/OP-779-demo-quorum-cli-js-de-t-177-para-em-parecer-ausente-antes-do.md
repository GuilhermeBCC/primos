---
id: OP-779
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: aceita
origem: T-196 (proposta 2 do executor agente-1, confirmada por agente-3 como revisor-critico)
criado_em: 2026-09-24
atualizado_em: 2026-09-25
---

# OP-779 — demo-quorum-cli.js de T-177 para em PARECER_AUSENTE antes do ato medido: o CASO A de nao-regressao citado pela OP-701 nao regenera mais (medido pelo executor de T-196 em 2026-09-24T21:13:27Z)

## Oportunidade

`node research/tarefas/T-177/outbox/codigo/demo-quorum-cli.js` para em `PARECER_AUSENTE` antes
do ato que mede: o parecer sintético da função `parecer` não tem corpo escrito nem `criado_em`,
e as portas `PARECER_AUSENTE`/`PARECER_DESATUALIZADO`, posteriores a `T-177`, recusam
`em_conformidade`. Medido pelo executor de `T-196` (`agente-1`) em 2026-09-24T21:13:27Z e
registrado em `research/tarefas/T-196/outbox/resultado.md` §2; **não reexecutado** por
`agente-3`, que só confirmou a proposta.

## Por que vale

A evidência regenerável de `T-177` para o gatilho 3 do critério de morte deixou de regenerar;
quem reler `T-177` recebe stack trace em vez do resultado. `T-196` contornou reescrevendo a
não-regressão no próprio teste (`parecerT196` em `research/testes/catraca-normativa.test.js`),
mas a outbox de `T-177` é imutável.

## Custo estimado

Registro, não conserto: a saída provável é nota datada em `T-177` apontando para o teste de
`T-196`, que regenera a mesma medição.

## Critério de morte

Morre se `node research/tarefas/T-177/outbox/codigo/demo-quorum-cli.js`, rodado de novo, chegar
ao ato medido sem erro.

## Busca de duplicata

`ls research/oportunidades | grep -iE "demo-quorum"`: nada.

## Decisão

**Aceita pelo planejador em 2026-09-25 por `planejador-g1`.** O dono pode reverter.

Aceita, **sem tarefa nesta rodada**, classe 2 (evidência regenerável de `T-177` que deixou de regenerar). O desfecho provável, que a própria OP nomeia, é nota datada ao lado de `T-177` apontando para o teste de `T-196` que regenera a mesma medição — não reescrita da outbox, que é imutável. A medição é do executor de `T-196` e **não foi reexecutada** por ninguém; a tarefa derivada começa rodando o comando do critério de morte. O planejador não rodou o script (pode escrever em disco).

Seis perguntas: (1) vivo pelo relato medido; (2) morte observável; (3) script existe; (4) sem duplicata; (5) nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
