---
id: research.migracao.plano-brain.v1
tipo_documento: operacao.roadmap
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Migration plan for `brain/`

*(English translation of `research/migracao/PLANO-BRAIN.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths, command names, area names and numbers are unchanged.)*

## 1. The brain is not a lab, and that changes everything

The three migrated lineages (`CTB`, `IPR`, `MER`) were content: verbatim copy, digest, done. The
`brain/` has **three populations of a different nature**, and treating them alike would be the
costliest error possible.

| population | what it is | how it migrates |
|---|---|---|
| **spine** | `REGISTRY` (79 claims), `RETRACTIONS` (13), `ROADMAP` (51 OPs), `STATE` | has **ID, authority and consumers**; requires classification and approval |
| **content** | `concluidas` (197), `pesquisas` (90), `shared` (35) | as a lineage: verbatim + digest, tool ready |
| **navigation** | `objetivos` (46), `fronteiras` (8) | are **projections of the spine** — see §5, the proposal is not to migrate |

## 2. Numbers

| area | `sim` | `talvez` | `nao` |
|---|--:|--:|--:|
| `concluidas` | 197 | 12 | 16 |
| `pesquisas` | 90 | 11 | 1 |
| `shared` | 35 | 36 | 14 |
| `propostas_arquivadas` | 9 | 10 | 2 |
| `objetivos` | 3 | **46** | 17 |
| `fronteiras` | 0 | 8 | 0 |
| `propostas` | 3 | 0 | 0 |
| loose and `.research` | 4 | 5 | 32 |
| **total** | **341** | **128** | 82 |

Current state of the spine: **70 of 79 claims in `preparada`**; 9 outside (7 by `pendencias.md`,
`C-020` by `OP-007`, `C-043` by `OP-010`).

## 3. Two tool gaps, found while measuring

### 3.1 There is no `prepare-retraction`

`migrar.js` has **only** `prepare-claim` and `compare-claim`. The **13 retractions have no
migration path** — and a retraction is a claim: *"X is false"* is an assertion about the world,
with authorship, date, evidence and the possibility of being wrong. The project has already been
bitten twice by a badly grounded retraction.

The canonical parser **already exposes them** (`retractions`, `retractionsById`, 13 items), so
the data is available; the command is missing.

**Without it, migrating the claims without the retractions would produce a record where `C-004`
appears `retratado` and the retraction `R-04` that brought it down does not exist.**
Traceability broken by construction.

### 3.2 `compare-claim` was never executed

The protocol provides for comparing hashes before validating, and the tool exists. I prepared 70
claims without running it. It is not serious — the digests were recorded at preparation and
nothing changed — but it is a protocol step skipped, and a prerequisite of any `validada`.

## 4. The `ROADMAP` must not migrate as a document

It has 51 OPs in a table. The new layer **already has an opportunity queue** with a schema, IDs
allocated under lock and a regenerable projection. Migrating the table would create two queues
— the dual-write that the architecture forbids.

**Proposal:** the `ROADMAP` OPs are **history**, not a live queue. Whichever is still open and
worthwhile, the owner re-registers through the new protocol, with a type and a death criterion.
The rest stay where they are, as a dated record.

This swaps a migration of 51 lines for a triage of how many still matter — which is smaller work
and the owner's decision.

## 5. `objetivos` and `fronteiras` are projection, not source

They add up to **54 of the brain's 128 `talvez`**, and it is no coincidence: the classifiers
hesitated because these documents **describe the state of the claims**, they assert nothing of
their own. `F-09` lists which claims are confirmed; `O-06` says the primorial route was closed.

In the new architecture this is a **regenerable projection**, and a projection does not migrate
— it is rebuilt.

**Proposal:** do not migrate the 54. Once the spine is in `research/`, generate
`research/projecoes/fronteiras.md` and `.../objetivos.md` from the claims. If the generated
projection diverges from the legacy document, the divergence is a **finding**, not a conversion
error.

This resolves 42 % of the brain's `talvez` by an architecture decision, not case by case.

## 6. Phases

### Phase 0 — unblock (blocks everything)

1. run `compare-claim` on the 70 prepared — mine, low cost;
2. **decide the rule for the `talvez`** — if §5 is accepted, 74 remain in the brain instead of
   128;
3. resolve the 6 opportunities of `DECISOES-PENDENTES.md`, of which `OP-007` and `OP-010`
   unblock 2 claims.

### Phase 1 — spine

4. **build `prepare-retraction`** (§3.1), mirroring `prepare-claim`: the reviewer supplies the
   retraction's class (confirmed × pending) and the artifact that supports it; the system does
   not invent;
5. prepare the 13 retractions. Five are already known as confirmed (`R-08`…`R-13`) and eight as
   pending — the triage exists, it is only a matter of applying it;
6. triage the 51 OPs of the `ROADMAP` (§4);
7. `STATE.md` **does not migrate**: it is a projection. Regenerate afterwards.

### Phase 2 — content, in order of least risk

| order | area | `sim` | why in this position |
|---:|---|--:|---|
| 8 | `pesquisas` | 90 | self-contained fronts, complete inventory, no retraction involved |
| 9 | `shared` | 35 | scientifically denser; **already has a canonical × legacy separation declared** by the v2 reorganization, but with 13 byte-identical duplicates to resolve |
| 10 | `propostas` + `propostas_arquivadas` | 12 | small, but requires distinguishing enacted from abandoned |
| 11 | `concluidas` | 197 | largest block; closed research, 5 complete lineages identified in the inventory |

Each through the `preparar-linhagem.js` tool, with a fidelity audit recorded before `validada`.
It is the rite already exercised three times.

### Phase 3 — navigation

12. generate the `fronteiras` and `objetivos` projections from the migrated spine;
13. compare with the legacy documents and record the divergences as findings.

### Phase 4 — authority

14. only here does `migrada` come into discussion, and it requires what no earlier phase does:
    canonical classification by a reviewer **and** a decision of the owner, claim by claim;
15. and it requires resolving the **consumers**: while the frontend reads `obsidian/brain/`,
    marking something `migrada` creates the dual-write that the architecture forbids. This is
    engineering work that nobody has started.

## 7. What this plan does NOT resolve

- **it does not decide the fate of any claim.** `C-020` and `C-043` remain out until the owner
  decides;
- **it retracts or promotes nothing**;
- **it does not define the rule for the `talvez`** — it proposes one for 54 of them (§5) and
  leaves 74 open;
- **it does not estimate a schedule.** Phases 0 and 1 depend on decisions that are not mine, and
  phase 4 depends on frontend work that was not scoped.

## 8. Recommended order, in one line

Unblock (0) → retraction tool (4-5) → `pesquisas` (8) → `shared` (9) → `concluidas` (11) →
projections (12) → and only then discuss authority.

The step that unblocks most at least cost is the **rule for the `talvez`**. What risks most if
skipped is the **retraction tool**: without it, the spine migrates by half and the record is left
with retracted claims whose retraction does not exist on the new side.
