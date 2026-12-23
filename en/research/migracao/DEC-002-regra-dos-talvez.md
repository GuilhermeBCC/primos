---
id: DEC-002
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# DEC-002 — the rule for the `talvez` and the fate of the ROADMAP

*(English translation of `research/migracao/DEC-002-regra-dos-talvez.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths, file names and numbers are unchanged.)*

Phase 0 of [[research/migracao/PLANO-BRAIN.md]]. The owner instructed to execute the plan; this
records the decisions the plan proposed, plus a third one that the phase 0 measurement made
possible.

## 1. The ROADMAP is historical, not a live queue

The 51 OPs of `obsidian/brain/ROADMAP.md` **do not migrate as a document**. The new layer
already has an opportunity queue with a schema, IDs allocated under lock and a regenerable
projection; migrating the table would create two queues — the dual-write the architecture
forbids.

Whatever is still open and worthwhile, the owner re-registers through the new protocol, with a
type and a death criterion. The rest stay where they are, as a dated record.

## 2. `objetivos` and `fronteiras` are projection — they do not migrate

**54 files** (46 + 8), all marked `talvez` in the inventory. The classifiers' hesitation had a
cause: these documents **describe the state of the claims** instead of asserting something of
their own. `F-09` lists which claims are confirmed; `O-06` says the primorial route was closed.

In the new architecture this is a regenerable projection, and a projection does not migrate — it
is rebuilt from the source.

**Operational consequence:** once the spine is in `research/`, generate
`research/projecoes/fronteiras.md` and `.../objetivos.md` from the claims. Divergence between
the generated projection and the legacy document is a **finding**, not a conversion error — and
worth investigating, because it means the navigation document asserted something the claims do
not support.

## 3. `shared/teorias/legado/` does not migrate — the project already decided this

**17 files.** This decision **is not new**:
`obsidian/brain/shared/teorias/organizacao_teorias_v2.md` had already declared that the root of
`teorias/` would keep the canonical documents and that raw material would go to `legado/`,
marked *"consultável, não recomendado para continuação"* (consultable, not recommended for
continuation).

The inventory measured what happened in practice: **13 of the 17 are byte-identical duplicates**
(modulo CRLF) of files already in the root — unsanitized residue of the reorganization itself,
not distinct content.

Honoring a decision the project already took is not taking a new one. The 4 remaining files of
`legado/` that are **not** duplicates follow the same rule, for the same reason declared in v2 —
but they are named here so that a future review can reopen them without having to rediscover
which they are.

### 3.1 One exception, found while executing — and it is not a violation of the rule

`shared/teorias/legado/fundamentos/base_de_tudo_harmonica_primos.md` **was migrated**, on
2026-08-11, with the lineage `SHD`.

The rule of §3 covers the **17 files marked `talvez`**. This one was classified **`sim`** by the
inventory, hence was never within its scope. On finding it during execution, I checked before
deciding:

- **it is not a duplicate**: the digest matches no file in the root of `teorias/`;
- **306 lines of unique content**, which self-declare as *"Documento fundamental"* and name the
  script that supports it.

Neither of the two reasons that ground §3 — superseded raw material, and 13 duplicates —
applies to it. Migrating was right, and recording the exception here keeps the rule from
appearing to have been breached in silence.

## 4. What these three rules resolve, and what they leave

| | files |
|---|--:|
| `talvez` in the brain before this decision | **128** |
| resolved by §2 (projection) | −54 |
| resolved by §3 (superseded by v2) | −17 |
| **remaining `talvez`** | **57** |

The 57 remain without a rule, and **I do not invent one**. They are concentrated as follows:

| where | n | nature of the doubt |
|---|--:|---|
| `shared/algoritmos` + `shared/teorias` (root) | 19 | theory and algorithm without a status declaration; most do not declare rigor |
| `concluidas/*` | 12 | intermediate draft × final document in the same folder |
| `pesquisas/*` | 11 | satellite × main document of the front |
| `propostas_arquivadas/*` | 10 | enacted × abandoned without a decision note |
| loose (`README`, `TIMELINE`, `PESQUISA`, `prompt_inicial`, `estrategia_financiamento`) | 5 | navigation or non-scientific material |

**The doubt of the 10 in `propostas_arquivadas` has a known shape:** the inventory already found
that none of them has an explicit rejection note — the pattern is silent enactment or
abandonment. For the enacted ones, the content already lives in the corresponding claim, so
migrating the document would duplicate. For the abandoned ones, the reason is missing. Deciding
this requires knowing which is which, and that determination is the owner's.

## 5. Limit of this decision

It does not decide the fate of any claim, retracts or promotes nothing, and does not alter the
inventory — the record of what the classifiers marked as `talvez` remains as it is, because it is
the data that supports this decision. What changes is the **destination** of the files, not the
recorded classification.
