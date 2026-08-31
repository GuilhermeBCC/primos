---
id: research.historico.schemas-evento-schema
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/schemas/evento.schema.md
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Histórico — evento.schema.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | e25943cc318d |
| 2 | 2026-08-30 | arquiteto | OP-471 | extensao | OP-471: evento de devolucao passa a registrar fotografia por arquivo dos Markdown da outbox, alem do digest agregado, para que a reentrega sincronize atualizado_em somente nos artefatos efetivamente alterados e preserve os intocados; eventos antigos continuam sem inferencia retroativa | bdf8cb4fb3a8 |
| 3 | 2026-08-30 | arquiteto | OP-452 | extensao | OP-452 exigiu restaurar contratos vivos sem editar tarefa.md em silencio nem inventar transicao operacional; tarefa.reescopo registra ator, estado bloqueado, fonte congelada, digest e hashes anterior/posterior, mantendo o estado. | 8ba5231b6fd8 |
