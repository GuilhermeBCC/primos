---
id: research.schemas.oportunidade.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-12-09
---

# Canonical opportunity schema

*(English translation of `research/schemas/oportunidade.schema.md`. The Portuguese original is normative; field names, state names and vocabulary values stay in Portuguese.)*

Applicable to `tipo_documento: investigacao.oportunidade`, in
`research/oportunidades/OP-NNN-<slug>.md`. Protocol in
[[research/governanca/FLUXO.md]] §7.

## Mandatory front matter

```yaml
---
id: OP-<number>
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: <pesquisa|defeito|registro>
estado: <aberta|aceita|em_tarefa|sem_desfecho|recusada|arquivada|encerrada>
origem: <task, artifact or process where it appeared>
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

## Mandatory body

- `## Oportunidade` — the statement, in one falsifiable sentence;
- `## Por que vale` — the concrete gain, and what is lost by not doing it;
- `## Custo estimado` — order of magnitude, and what makes it expensive;
- `## Critério de morte` — what discards it. Mandatory in `tipo: pesquisa`;
- `## Busca de duplicata` — what was searched and what was found;
- `## Decisão` — filled in by the owner: `aceita` or `recusada`, with reason and date; and by the `planejador`, in the `arquivar` act, the reason for `arquivada`.

## Rules

- `tipo` is decided **before** writing the body. If the ideal outcome is an edit to a
  project document, the type is not `pesquisa`;
- `estado: recusada` requires a reason in the `## Decisão` section. A refusal without a reason is indistinguishable
  from forgetting, and it is forgetting that blocks the queue;
- `estado: encerrada` requires pointing at the artifact that resolved it;
- `estado: arquivada` (`DEC-016`) requires a reason in the `## Decisão` section, and the template's HTML comment **does not count**: an untouched section fails. The label asserts this: the **target or premise** of the opportunity ceased to exist or was superseded, and **nothing resolved it and nobody refused it**. It differs from `recusada` (the planner's decision on an `aberta` opportunity, never worked), from `encerrada` (there is an artifact that resolved it) and from `sem_desfecho` (the task on its way ended without resolving). It is **terminal**: the only entry edge is `aceita -> arquivada`, by the command `oportunidades.js arquivar` (`--papel planejador`, `--motivo` with what changed and the command that proves it, minimum 20 characters), which records state, `atualizado_em`, the `## Decisão` section and the `.log.md` entry with origin `oportunidades.js arquivar` in the same act; there is no `arquivada -> *` edge. The validator enforces the **written reason**, and does **not** enforce the trace of the act in the `.log.md` (unlike `sem_desfecho`): a document put into `arquivada` by hand with the section filled in passes, and that gap is declared in `T-327`;
- `estado: sem_desfecho` (`DEC-006`) requires naming the **task** (`T-NNN`) that ended without
  resolving the opportunity **in the trace of the act itself**: the entry of the companion `.log.md` with
  origin `oportunidades.js sem-desfecho`, which the command writes in the same step in which it records the
  state. A loose citation in the body is **not** enough, and the reason is measured by
  `node research/tarefas/T-170/outbox/codigo/medir-guarda-sem-desfecho.js`, on
  2026-09-07T19:04:32-03:00: the first version of this rule accepted any `T-NNN` in any
  position, and `{"total":663,"passariam_guarda_antiga":636,"pct_antiga":"95.9",...}` — almost the whole
  corpus satisfied it by accident. A guard that almost the whole corpus passes without knowing does not prevent
  a statement without a referent, which was its job; by the trace of the act, the same command returns
  `"passariam_guarda_nova":0`. The label asserts two things and no more:
  **nothing resolved this opportunity**, and **there is no task on the way or in progress**. It does **not**
  assert that the opportunity is wrong, dead or refused, and so it does not weaken the
  requirement of the line above: `encerrada` remains the only state that points at the resolving
  artifact, and it is precisely because there is no artifact to point at that `encerrada` does not serve here;
- new evidence about an existing opportunity goes **into the existing document**, with a date.
  Creating a new `OP` for the same item is a duplicate and splits the decider's attention;
- the opportunity's author does **not** fill in `## Decisão`.

## Verified invariants

| invariant | effect of violation |
|---|---|
| `id` matches the file name and the reservation in `RESERVAS.jsonl` | validation error |
| `tipo` and `estado` in canonical values | validation error |
| `recusada` without a reason in `## Decisão` | validation error |
| `arquivada` without a reason in `## Decisão` (the template's HTML comment does not count) | validation error |
| `sem_desfecho` without the act's history entry (`origem` `sem-desfecho`) naming the task | validation error |
| `tipo: pesquisa` without `## Critério de morte` | validation error |
