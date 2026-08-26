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

**Abertas: 2.** Esta fila termina toda rodada em zero — ver
[[research/governanca/papeis/zelador.md]].

| item | alvo do conserto | titulo |
|---|---|---|
| Z-010 | `research/ferramentas/despertar.js` | duas propostas sem '- classe:' em T-053 derrubaram despertar.js inteiro com exit 1 e nenhuma ordem servida: a porta PROPOSTAS_PENDENTES estoura dentro do --reservar, sem try/catch |
| Z-011 | `research/ferramentas/despertar.js` | escalada por esgotamento manda cunhar subator para tarefa emparedada, mas o subator novo nao satisfaz barrados.has(ator) e cai no ramo do muro, entao nunca recebe essa tarefa enquanto houver fila servivel (medido por agente-1 em T-053, proposta 7) |

## Fechadas: 9

Ficam listadas para que `promovida` sem oportunidade seja visivel — ver `F6`.

| item | estado | oportunidade |
|---|---|---|
| Z-001 | promovida | `OP-414` |
| Z-002 | resolvida | — |
| Z-003 | resolvida | — |
| Z-004 | resolvida | — |
| Z-005 | resolvida | — |
| Z-006 | resolvida | — |
| Z-007 | resolvida | — |
| Z-008 | resolvida | — |
| Z-009 | resolvida | — |
