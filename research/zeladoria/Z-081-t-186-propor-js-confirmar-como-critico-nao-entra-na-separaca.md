---
id: Z-081
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: propor.js
origem: T-186, rodada de agente-4 em 2026-09-24
ator_fechamento: agente-2
op: OP-775
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# Z-081 — T-186: propor.js confirmar como critico nao entra na separacao; apos corrida em em_revisao o despertar serviu revisor-integrador ao mesmo ator que confirmou as propostas e registrou a OP que sustenta o parecer

## O que esta errado

Em T-186 (2026-09-24), `despertar --reservar` de agente-4 recusou `em_revisao` por `PROPOSTAS_PENDENTES`; agente-4 confirmou as 3 propostas (`propor.js confirmar`, ato do papel `revisor-critico` §12) e registrou OP-772; nesse intervalo codex-ator-d reservou `em_revisao` (evento 000008) e fechou `em_conformidade` (000009) com RC-T-186 apoiado em OP-772; o despertar seguinte de agente-4 serviu `revisor-integrador` de T-186 (lease de veredito a805a2cf...), porque a confirmacao de propostas nao e registrada como ato de merito na separacao.

## O menor conserto

Contar o ator de `propor.js confirmar` (gravado em `outbox/propostas.md` / lease `confirmacao-propostas`) entre os excluidos do rito de conformidade em `exigirSeparacao`/despertar; e, ao recusar por `PROPOSTAS_PENDENTES`, reter a vaga de `em_revisao` para quem vai confirmar (Z-071 ja re-serve a mesma tarefa, mas nao impede outro ator de reservar).
