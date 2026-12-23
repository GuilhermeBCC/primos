---
id: AUD-FASE-3
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Phase 3 findings — projected navigation against legacy navigation

*(English translation of `research/migracao/ACHADOS-FASE-3.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths, file names and numbers are unchanged.)*

Phase 3 of `research/migracao/PLANO-BRAIN.md`: generate the frontier and objective projections
from the migrated spine and compare them with the legacy documents. `DEC-002` §2 had already
foreseen the outcome: *"Divergence between the generated projection and the legacy document is
a finding, not a conversion error"*.

## 1. How the projection was made

`research/ferramentas/projetar-espinha.js` reads **only** `research/evidencias/brain/` — 70
claim dossiers and 13 retraction dossiers, all in the `preparada` phase. Nothing is read from
`obsidian/`.

That restriction is the experiment, not a limitation: if the projection could consult the
legacy to fill gaps, the comparison would measure itself. Where the spine lacks the data, the
projection declares that it lacks it.

The scope of each claim comes from the `Estado legado` section of the dossier, transcribed by
`prepare-claim`. The reader fails loudly if any dossier has no scope — a scope missing in
silence would take the claim out of the frontier without leaving a trace.

Output: `research/projecoes/fronteiras.md` (9 scopes, 66 claims) and
`research/projecoes/objetivos.md` (1 scope, 4 claims).

## 2. The comparison

| scope | spine | legacy document | document exists |
|---|--:|--:|---|
| F-01 | 4 | 4 | yes |
| F-02 | 11 | 6 | yes |
| F-03 | 1 | 1 | yes |
| F-04 | 8 | 5 | yes |
| F-05 | 5 | 7 | yes |
| F-06 | 2 | 2 | yes |
| F-07 | 8 | 8 | yes |
| F-08 | 7 | — | **no** |
| F-09 | 20 | 8 | yes |
| O-01 | 4 | 0 | yes (no claims field) |
| O-02 … O-06 | 0 | 0 | yes |
| **total** | **70** | **41** | |

**The navigation documents list 41 of the registry's 79 claims.**

## 3. The three findings, and why they are three and not one

Recorded in the queue as `OP-012`, `OP-013` and `OP-014`. They are distinct causes, with
distinct fixes — merging them into one would produce an item nobody can close.

| | finding | n |
|---|---|--:|
| `OP-012` | F-08 is the only frontier defined in the REGISTRY **without a document** | 10 claims |
| `OP-013` | claims whose frontier **exists but does not list them** | 23 claims |
| `OP-014` | claims scoped directly on an objective, and the objective **has no claims field** | 4 claims |

## 4. What was verified and did **not** become a finding

This matters as much as what did. Two apparent divergences explain themselves:

**The 5 claims the document lists and the projection does not have** — C-012, C-013 (F-02),
C-020 (F-03), C-043, C-044 (F-05). All five are among the nine left out of the migration by a
recorded decision. The absence is the spine's, not the document's. Recording it as a navigation
defect would blame the document for what the migration has not yet done.

**The third count, from `analise_claims_fronteiras.md`** — that document gives different
numbers on both sides (F-02 with 10, F-05 with 7). It is not a third source in conflict: it
declares itself on the first line as *"Data: 30/mai/2026 | Base: REGISTRY.md (46+ claims)"*. A
dated photograph that states its date and its base is an honest record, not a divergence.

## 5. A tool defect, found while executing

`oportunidades.js` stamped `OP-012` through `OP-014` with **2026-08-12** at 23:58 on **11 Aug**.
The cause: the tools derived the civil date from `new Date().toISOString().slice(0, 10)`, which
is UTC. From 21:00 to midnight at `-03:00`, the civil date comes out one day ahead of the rest
of the archive — and the ownership manifest already records `-03:00` explicitly on the
hand-written lines, so the two conventions coexisted in the same column.

Fixed: `metadata.js` now exposes `dataLocal()` and `agoraLocal()`, and the four **civil-date**
stamp points (`historico`, `migrar`, `oportunidades`, `preparar-linhagem`) now use them.
**Instant** stays in UTC with `Z` — lease, task event and bundle have no timezone; a civil date
does. The three opportunities were redated to 11 Aug.

It is worth noting where it came from: not from code review, but from running the tool near
midnight. A three-hour window per day is the kind of defect that desk-checking does not catch.

## 6. Limit of this audit

It classifies no claim, decides no scope, alters no legacy document, and does not fix the three
findings — it records them. `OP-014` in particular **must not** be closed without an
architecture decision: if a claim can belong directly to an objective, a field is missing; if
it cannot, the four claims of O-01 are badly scoped. Both readings are coherent, and choosing is
the owner's.
