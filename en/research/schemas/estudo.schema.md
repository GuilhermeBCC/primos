---
id: research.schemas.estudo.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Canonical study schema

*(English translation of `research/schemas/estudo.schema.md`. The Portuguese original is normative; field names and vocabulary values stay in Portuguese.)*

**Intellectual author:** Guilherme Farias Lima

Applicable to `estudo.protocolo`, `estudo.registro_execucao` and `estudo.relatorio`.

## Common fields

`id`, `tipo_documento`, `estado_documental`, `autoria`, `objetivo`, `escopo`,
`proveniencia` and full locators of the related entities.

## If `estudo.protocolo`

Require hypothesis or question, prediction, ground truth, inputs, parameters, metric,
success criterion, failure criterion, kill criterion, controls, minimum number
of realizations and analysis plan. The protocol is frozen before execution.

## If `estudo.registro_execucao`

Require frozen protocol, `estado_execucao`, ISO 8601 start and end, code and digest,
environment, dependencies, flags, threads, seed/seeds, parameters, inputs, outputs and
error messages. A concluded record is immutable; a repetition creates a new ID.

## If `estudo.relatorio`

Require protocol and executions, expected versus obtained, controls executed,
aggregated statistics when applicable, anomalies, limitations, a conclusion restricted to the
scope and an evidence dossier. A report does not promote a claim on its own.

## Benchmark rule

When `desenho_estudo: benchmark`, the relation `demonstra` is forbidden. Comparisons use
the same input, machine, configuration and metric, with correctness verified before
performance.
