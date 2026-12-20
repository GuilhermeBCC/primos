---
id: research.schemas.tarefa.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-26
---

# Canonical task schema

*(English translation of `research/schemas/tarefa.schema.md`. The Portuguese original is normative; field names, state names and vocabulary values stay in Portuguese.)*

**Intellectual author:** Guilherme Farias Lima

Applicable to `tipo_documento: operacao.tarefa`.

## Mandatory front matter

```yaml
---
id: T-<number>
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-<number>
estado_operacional: criada
papel: <curador|diretor|planejador|agente-cientifico|revisor-critico|revisor-integrador|zelador>
classe: <pesquisa|migracao|plataforma>
prioridade: <0-9, lower is served first>
criterio_de_morte: <the measurement that makes this task fail>
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

Optional: `lab` (links the task to an open research) and
`isencao_criterio_de_morte` (see below).

### `classe` and `criterio_de_morte`

`classe` is the axis by which the queue is quota'd — `research/ferramentas/planejar.js` prevents a
migration batch from consuming the cap alone and leaving research without a vacancy. It is not a scientific
taxonomy and says nothing about rigor or epistemological state.

`criterio_de_morte` is **mandatory at creation**, required by `createTask` and not only by the
planner. The only exit is `isencao_criterio_de_morte`, which must say **why** this
work has no measurement that would make it fail — exempt in silence is the defect the guard
exists to prevent, and the exemption goes into the creation event and shows up in the retrospective.

### `prioridade`

Order of **service**, not of scientific importance: lower is served first, within the
same state. It exists so that the order the `diretor` chooses — "information per cycle",
first the experiment that most reduces uncertainty — survives until the time of serving; before it
the wake-up served FIFO and discarded the decision.

The `planejador` translates the opportunity's type: `defeito` → 1, `pesquisa` → 3, `registro` → 6.
The range is 0–9 and the default is 5, with room between values for the director to slot in.

**The wake-up ages priority**: for every 24 h stalled in the same state, the task rises one
step, down to 0. Without that, priority would not order the queue — it would only change who starves.

**A task created before these guards does not have the fields.** The absence is legacy, not
a defect: `tarefa.md` is a projection and the bundle freezes its hash, so filling them in
retroactively would invalidate already assembled bundles. Whoever consumes treats absence as legacy —
absent priority is worth the default, neither at the front nor at the end.

## Mandatory body

- `## Objetivo`: one verifiable objective;
- `## Instruções`: scope, inputs, outputs, permissions and acceptance criteria.

## State machine

Normal flow:

`criada → contexto_pendente → montando_contexto → contexto_pronto → reivindicada →
executando → resultado_entregue → em_revisao → em_conformidade → concluida|falhou|cancelada`

Two side exits, outside the chain: `bloqueada` (real limit, requires `--oportunidade`) and
`devolvida` (formal defect, only from `em_conformidade`, returns to execution via `reivindicada`).

From any non-terminal state, `cancelada` is allowed. Terminal states do not
admit transition. Every transition is caused by an `operacao.evento`; `tarefa.md` is a
projection and never the authority of the sequence.

## Conditionals by milestone

- `contexto_pronto`: requires a frozen and validated `operacao.manifesto_contexto`.
- `reivindicada`: creates a valid lease for the authorized role.
- `executando`: requires the token of the claimed lease.
- `resultado_entregue`: requires the same token and all outputs of the allowlist; then
  releases the lease.
- `devolvida`: requires a reason naming the formal defect, and records the `outbox/` digest.
- `em_revisao`: requires a closed deliverable; the executor cannot alter it, and whoever returned it for
  formal defect cannot judge it.
- `concluida`: requires an idempotent decision by the revisor-integrador.
- `falhou`: requires class, reason and operational evidence; it does not refute a hypothesis.
