---
id: research.projecao.fila-zeladoria
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Fila de zeladoria

> Projecao regeneravel por `node research/ferramentas/zeladoria.js fila`. Nao edite.

**Abertas: 1.** Esta fila termina toda rodada em zero — ver
[[research/governanca/papeis/zelador.md]].

| item | alvo do conserto | titulo |
|---|---|---|
| Z-007 | `tarefas.js` | motivo de transicao com quebra de linha corrompe a cadeia de eventos de tarefas.js: eventToMarkdown grava o motivo inteiro no corpo e assina o hash sobre ele, eventFromFile o recaptura com regex de flag m onde o ancora fim de LINHA, so a primeira linha volta, e verifyEvents passa a dar EVENT_CHAIN_CORRUPT em toda leitura da tarefa |

## Fechadas: 6

Ficam listadas para que `promovida` sem oportunidade seja visivel — ver `F6`.

| item | estado | oportunidade |
|---|---|---|
| Z-001 | promovida | `OP-414` |
| Z-002 | resolvida | — |
| Z-003 | resolvida | — |
| Z-004 | resolvida | — |
| Z-005 | resolvida | — |
| Z-006 | resolvida | — |
