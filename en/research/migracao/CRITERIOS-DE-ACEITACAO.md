---
id: research.migracao.criterios-aceitacao.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Migration Acceptance Criteria

*(English translation of `research/migracao/CRITERIOS-DE-ACEITACAO.md`. The Portuguese original is the record and the one the validator reads; front matter, ids and code-formatted terms are unchanged.)*

**Intellectual author:** Guilherme Farias Lima

## Identity and history

- [ ] no historical ID was renumbered;
- [ ] every local ID is qualified by namespace;
- [ ] historical paths remain traceable;
- [ ] old documents were not rewritten to look current.

## Semantics

- [ ] artifact type and assertion type are separated;
- [ ] R0-R4 do not encode originality/publication;
- [ ] `passou`, `apoiado`, active claim and confirmed verdict are not interchangeable;
- [ ] partial retraction names the preserved clauses;
- [ ] formal proof and computational verification are distinguishable.

## Provenance

- [ ] every piece of evidence has a locator and a digest;
- [ ] every execution names protocol, inputs, outputs and environment;
- [ ] an ambiguous reference remains marked as ambiguous;
- [ ] claim/retraction points to proposal and evidence;
- [ ] article cites supporting claims.

## Flow and roles

- [ ] the scientific agent received only bundle + allowlist;
- [ ] the assembler produced no conclusion;
- [ ] the scientific agent did not integrate its own deliverable;
- [ ] the reviewer recorded an explicit decision;
- [ ] the owner's authorizations were preserved.

## Writing

- [ ] a single surface received the canonical transition;
- [ ] no projection was edited as a source;
- [ ] retry did not duplicate an event;
- [ ] divergence was resolved by regeneration, not dual-write;
- [ ] rollback was demonstrated in documentation.

## Approval condition

Failure in identity, provenance, authorization or single writer blocks the migration.
Other failures require a conflict record and a plan before widening the pilot.
