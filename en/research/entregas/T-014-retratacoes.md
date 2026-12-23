---
id: ENT-T-014
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa: T-014
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# T-014 — the 13 retractions, and an internal contradiction in REGISTRY

*(English translation of `research/entregas/T-014-retratacoes.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, line numbers, status values and file names are unchanged.)*

## The graph, measured in both directions

I crossed `RETRACTIONS.md` (which names claims in a column) with `REGISTRY.md` (where the
claim declares `retraction`). **The two directions do not coincide.**

| R | claim named in the ledger | its status in REGISTRY | claim declares itself retracted |
|---|---|---|---|
| R-01, R-02, R-05, R-06, R-10, R-11, R-12, R-13 | — | — | — |
| R-03 | — | — | **C-046** |
| R-04 | C-004 | RETRACTED | C-004 ✅ |
| **R-07** | **C-051** | **CONFIRMED** | — |
| R-08 | C-034 | RETRACTED | C-034 ✅ |
| **R-09** | **C-012** | **CONFIRMED** | — |

## Finding 1 — the ledger's claim column means two different things

In `R-04` and `R-08`, the claim named is **the one that fell**. In `R-07`, the claim named is
`C-051` — *"Σ²(L) linear (not log) → non-GUE"* — which is **the one that replaced** the
retracted statement (*"Gaps follow GUE"*). `C-051` is `CONFIRMED`, and **correctly so**: it is
the result that survived.

Same column, two opposite senses: *victim* and *successor*. A reader of the ledger cannot tell
which is which without opening the claim.

**This reclassifies `R-07`.** `OP-011` listed it among the five "with no explanation declared
anywhere". Wrong: `R-07` has a declared link, only in the direction opposite to the one
presumed.

## Finding 2 — REGISTRY asserts both states for `C-012` and `C-013`

| where | what it says |
|---|---|
| line 21 | "Confirmed claims: C-010–C-019 (**except C-012, C-013 retracted**)" |
| line 22 | "**Retracted claims**: C-012, C-013 (R-09, R-10)" |
| line 100 | `| C-012 | Σa_p/√p is the correct sum for M₂ EC | **✅** | …` |
| line 101 | `| C-013 | θ_EC(…) = 0.894 | **⚠️** | …` |

The prose declares retraction; the table declares `CONFIRMED` and `PARTIAL`. **The parser
reads the table**, so every derived projection — `graph.json`, `index.md`, the frontend graph —
propagates `C-012 = CONFIRMED`.

This is worse than a missing link. A missing link is silence; here the record **asserts both
things** and the machine picks one without warning. `pendencias.md` describes this as
"aligning historical lines with the retractions" — the measurement shows it is not a
historical misalignment, it is a standing contradiction.

## Final classification of the 13

| category | R | fix |
|---|---|---|
| **(a) correct orphan — shielding worked** | R-13 (never entered REGISTRY, §41) | declare intentional |
| **(b) correct orphan — was not a claim** | R-11 (editorial decision about arXiv) | declare intentional |
| **(c) standing contradiction** | **R-09→C-012**, **R-10→C-013** | **do not touch** — scientific review |
| **(d) inverted link (successor, not victim)** | R-07→C-051 | annotate the direction in the ledger |
| **(e) partial, by clause** | R-12→C-044 (named only in the prose of the reason) | preserve the partiality |
| **(f) correct and complete link** | R-03, R-04, R-08 | nothing |
| **(g) no explanation declared** | **R-01, R-02, R-05, R-06** | investigate |

**The "five with no explanation" became four**, and category (d) is new — it did not exist in
`OP-011`.

## Acceptance criterion, checked

- ✅ all 13 with an assigned category and a cited justification;
- ✅ none was left as "no explanation" **without being named as such**: the four in (g) are
  the declared residue, not an omission.

## Limit

Does not change `obsidian/`. Categories (a), (b), (d) and (e) are resolved in the retraction
document on the new side; (c) is the contradiction, and touching it changes the canonical
record — it remains blocked on scientific review, as `pendencias.md` already said.
