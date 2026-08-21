---
id: DEC-001
tipo_documento: governanca.decisao
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# DEC-001 — convivência controlada

Em 2026-08-04 foi aprovada a criação de `research/` na raiz, com migração incremental,
propriedade explícita por entidade, proibição de dual-write, projeções derivadas e Git
local como recuperação. Itens não migrados continuam canônicos em `legacy/` (renomeado de `obsidian/` para `legacy/` no commit 425706c, 2026-08-18); itens
migrados passam a ter `research/` como única origem autorizada.

`brain.db` não é fonte, cache ou fallback permitido. O último banco histórico poderá ser
preservado fora do fluxo operacional apenas durante a transição; nenhum consumidor pode
depender dele.
