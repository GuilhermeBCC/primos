---
id: OP-781
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-201 outbox/propostas.md proposta 1 confirmada por codex-ator-d; resultado.md secao O que nao medi declara divergencia de DEC-008 item 3
papel_alvo: diretor
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# OP-781 — piloto.jsonl conta reserva sem evento como ronda servida na frente cientifica

## Oportunidade

`research/tarefas/T-201/outbox/resultado.md`, seção "O que não medi", reconhece que `piloto.jsonl` agora grava a ordem da frente **reservada** antes de qualquer transição no degrau de veredito. `DEC-008` §2 item 3 (linha 90 da cópia congelada em T-201) define ronda como ordem servida que resultou em pelo menos um evento na tarefa. Portanto uma lease de veredito reservada e abandonada pode gerar linha sem gerar ronda. Esta hipótese foi derivada da leitura de `research/ferramentas/despertar.js`; não foi medida em fixture de veredito.

## Por que vale

T-201 removeu linhas de consultas e reservas perdidas, mas um contador que trate cada linha como ronda ainda pode esgotar cedo as cotas de DEC-008. Separar reserva de evento conserva a medição exata prometida pelo piloto.

## Custo estimado

Uma fixture com frente em `em_revisao` ou `em_conformidade`, reserva de veredito sem transição e leitura da linha gravada; depois, escolher cruzamento com `eventos/` ou gravação no ato da transição. O custo maior é definir como ligar a linha da reserva ao evento sem alterar histórico já gravado.

## Critério de morte

Falha se, após o conserto, uma reserva de veredito abandonada ainda for contada como ronda por qualquer relatório que use `piloto.jsonl`, ou se uma reserva seguida de evento elegível deixar de contar uma ronda.

## Busca de duplicata

Origem é a proposta 1 de `T-201/outbox/propostas.md`, confirmada por `propor.js confirmar --task-dir research/tarefas/T-201 --ator codex-ator-d --aceitar 1`. Não foi feita varredura exaustiva de duplicatas; `OP-761` é o antecedente de consulta sem reserva e corrida perdida, distinto da reserva sem evento.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
