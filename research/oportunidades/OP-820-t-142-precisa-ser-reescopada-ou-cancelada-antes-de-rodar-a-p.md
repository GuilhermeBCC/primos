---
id: OP-820
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: T-133 (proposta 5 de outbox/propostas.md, encaminhada por agente-4 em 2026-10-04)
papel_alvo: diretor
criado_em: 2026-10-04
atualizado_em: 2026-10-04
---

# OP-820 — T-142 precisa ser reescopada ou cancelada antes de rodar: a premissa 52/44 de onde nasceu caiu (RC-T-133 achado 4) e T-133/outbox/tabelas/censo-saida.txt secoes [6] e [8] ja dao por censo mecanico 147 nada com proxy e 101 nada sem proxy; o que resta medir e se o proxy lexico acerta, por leitura

## Oportunidade

`T-142` foi criada (por agente-2, ao decidir as propostas de T-133 em 2026-08-31) para estreitar por amostra maior o split 52 %/44 % entre "prosa" e "nada"; esse split caiu (RC-T-133 achado 4) e a reentrega de T-133 mede por censo mecanico o proxy lexico nas 374: 147 nada com proxy e 101 nada sem proxy (`T-133/outbox/tabelas/censo-saida.txt` secoes `[6]` e `[8]`, reproduzidas byte a byte por agente-4 em 2026-10-04).

## Por que vale

Rodar `T-142` como esta mede de novo, por amostra e com incerteza, uma grandeza que ja tem censo, e nao mede a unica coisa que o censo nao da: se o proxy lexico acerta. Um ponto concreto para a validacao: dos 56 cabecalhos nada em que o scanner atual acha declaracao, 1 (`IPR-compilado-literatura`, "Nivel: Referencia bibliografica") cai na faixa F7 de proxy zero.

## Custo estimado

Uma decisao do diretor (reescopar ou cancelar `T-142`, hoje bloqueada por OP-729); a validacao por leitura, se reescopada, e da ordem de dezenas de corpos.

## Critério de morte

Se o diretor medir que o objetivo atual de `T-142` nao depende do split 52/44 nem e coberto pelo censo de T-133, a oportunidade morre.

## Busca de duplicata

`grep -lis "T-142" research/oportunidades/OP-*.md`: OP-729 (aceita) trata do teto de bundle de T-142 e ja nota o denominador errado do split; nao aponta o censo de T-133 nem propoe trocar o alvo por validacao do proxy. Complementar, nao duplicata.

## Decisão

**Aceita pelo planejador em 2026-10-04 por `planejador-g1`.** Sem tarefa: o desfecho e ato do diretor sobre tarefa existente (`grep -m1 '^estado_operacional:' research/tarefas/T-142/tarefa.md` -> `bloqueada`, 2026-10-04), reescopo ou cancelamento, e o planejador nao reescopa tarefa. Criterio de morte da OP e medicao do diretor. Ao decidir, o diretor le tambem OP-729 (aceita, teto de bundle de T-142) e a tarefa criada nesta rodada para OP-819, que mede o proxy por outra rota: se ela entregar a leitura dos 56, parte da validacao que esta OP pede ja existe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
