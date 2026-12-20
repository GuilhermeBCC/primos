---
id: research.schemas.evento.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-31
---

# Canonical operational event schema

*(English translation of `research/schemas/evento.schema.md`. The Portuguese original is normative; field names and vocabulary values stay in Portuguese.)*

**Intellectual author:** Guilherme Farias Lima

Applicable to the extension `tipo_documento: operacao.evento`. Events are append-only,
immutable and form the authority of the task state machine.

## Mandatory front matter

```yaml
---
id: <event UUID>
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
evento_id: <event UUID>
tarefa_id: T-<number>
sequencia: <positive integer>
tipo_evento: <tarefa.criada|tarefa.transicao|tarefa.reescopo>
ocorrido_em: <ISO-8601>
hash_anterior: <SHA-256|null>
hash: <SHA-256 of the normalized event without this field>
---
```

## If `tipo_evento: tarefa.criada`

Require `titulo`, `papel`, `objetivo_sha256` and `instrucoes_sha256`. It must be sequence
1, with `hash_anterior: null`, and initializes `estado_operacional: criada`.

## If `tipo_evento: tarefa.transicao`

Require `estado_anterior`, `estado_destino` and a reason in the body. The prior state must
be the exact reduction of the preceding event and the destination must obey the task
schema.

## If `tipo_evento: tarefa.reescopo`

Require `estado_operacional: bloqueada`, `ator`, `fonte`, `fonte_sha256`, the prior and
posterior digests of the objective, the prior digest and the posterior value of the `criterio_de_morte`, and the
prior and posterior classes. The event does not change the state: it restores a recoverable contract
only while the task is blocked and anchors the restoration in a frozen source whose
digest was checked. A rescope without change, without a source or outside `bloqueada` is refused.

In `estado_destino: devolvida`, the tool records `outbox_sha256` for the whole outbox
and `outbox_markdown_sha256` as a stable `path=digest` snapshot of the Markdown files. The first
prevents redelivery without a fix; the second lets the redelivery update `atualizado_em`
only in the artifacts that actually changed. An old event without the snapshot remains
legible and receives no retroactive inference.

## Integrity

- `evento_id` is unique and idempotent;
- the sequence is continuous from 1;
- `hash_anterior` matches the hash of the preceding event;
- an existing event is never edited or removed;
- divergent projections are regenerated from the valid chain;
- an operational event does not declare an epistemological state.
