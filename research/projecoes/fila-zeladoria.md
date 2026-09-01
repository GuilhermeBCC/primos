---
id: research.projecao.fila-zeladoria
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Fila de zeladoria

> Projecao regeneravel por `node research/ferramentas/zeladoria.js fila`. Nao edite.

**Abertas: 1.** Esta fila termina toda rodada em zero — ver
[[research/governanca/papeis/zelador.md]].

| item | alvo do conserto | titulo |
|---|---|---|
| Z-027 | `lease.js` | createAtomic de lease.js:86-88 publica a lease em duas etapas e deixa janela de 0 byte, e despertar.js:1111 so roteia LOCK_BUSY para a proxima tarefa: LEASE_CORRUPT serve a ordem do degrau de veredito que outro ator ja detem, medido em T-134 com a lease de agente-2 viva ate 2026-09-01T13:17:57Z |

## Fechadas: 26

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
| Z-010 | resolvida | — |
| Z-011 | promovida | `OP-475` |
| Z-012 | promovida | `OP-477` |
| Z-013 | promovida | `OP-484` |
| Z-014 | promovida | `OP-485` |
| Z-015 | promovida | `OP-487` |
| Z-016 | resolvida | — |
| Z-017 | resolvida | — |
| Z-018 | resolvida | — |
| Z-019 | resolvida | — |
| Z-020 | promovida | `OP-475` |
| Z-021 | resolvida | — |
| Z-022 | promovida | `OP-514` |
| Z-023 | promovida | `OP-531` |
| Z-024 | resolvida | — |
| Z-025 | promovida | `OP-548` |
| Z-026 | resolvida | — |
