---
id: AUD-FASE-2
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Fidelity audit — phase 2 of the brain plan

*(English translation of `research/migracao/AUDITORIA-FASE-2.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths, field names and numbers are unchanged.)*

Phase 2 of `research/migracao/PLANO-BRAIN.md`: preparation of the four remaining lineages of
the brain. This audit decides the transition of **334 entities** from `preparada` to
`validada`.

## 1. What was measured

For each manifest line with prefix `PSQ`, `SHD`, `PRP` or `CCL`: the destination file and the
legacy source were read, `destino.endsWith(origem)` was compared byte by byte, the SHA-256 of the
source was recomputed against the recorded hash, and the front matter was swept for any of the
seven epistemological axes.

| lineage | legacy area | entities | verbatim body | digest matches | declaration transcribed |
|---|---|--:|--:|--:|--:|
| `PSQ` | `brain/pesquisas` | 90 | 90/90 | 90/90 | 16 |
| `SHD` | `brain/shared` (minus `teorias/legado/`) | 35 | 35/35 | 35/35 | 3 |
| `PRP` | `brain/propostas` + `propostas_arquivadas` | 12 | 12/12 | 12/12 | 8 |
| `CCL` | `brain/concluidas` | 197 | 197/197 | 197/197 | 72 |
| **total** | | **334** | **334/334** | **334/334** | **99** |

- **epistemological field attributed: 0** of 334. No `rigor`, `estado_epistemico`,
  `originalidade`, `estado_prova`, `modo_sustentacao`, `tipo_enunciado` or
  `estado_publicacao` was written by the preparation.
- **companion history: 334/334.** Every entity has its `.log.md` with the creation entry and the
  reason.
- **write to `obsidian/`: none.** `git status obsidian/` comes out empty.
- **99 of 334 (30%) carry a transcribed declaration.** The other 235 **declare nothing** about
  status or rigor in the original — it is not a failure of the transcription, it is an absence
  in the source, and that is precisely why classifying is the reviewer's work and not the
  migrator's.

## 2. What this audit certifies

That **the copy is faithful**: the body is the original byte by byte, the source digest matches
the recorded snapshot, the historical IDs were preserved, no classification was invented and the
legacy was not touched.

## 3. What it does **not** certify

That the entities are classified, correct, or fit to assume authority. `validada` is an
assertion about the **fidelity of the copy**, not about the **merit of the content**. All 334
remain with `Origem atual: obsidian` — the legacy remains authoritative. Transferring authority
is phase 4, and requires a reviewer.

In particular, **the 99 transcribed labels do not count as classification**. That a document
says of itself *"Status: validado"* is data about what the legacy asserted, not a verdict of
this layer.

## 4. Two conflicts with the validator, and how they were resolved

Preserving the verbatim body collides with rules the validator applies to canonical content. Both
cases have the same root: **the rule demands a classification that the preparation is forbidden
to make.**

1. **21 wikilinks do not resolve** — all in `research/linhagens/`, written in the Obsidian
   convention (bare name, resolved by search in the vault). Making them resolve would require
   rewriting the body.
2. **14 documents typed `formal.prova` and 8 `evidencia.dossie`** require `estado_prova`,
   `rigor` and the like. Filling them in would be attributing.

**Resolution:** the validator now exempts content under `linhagens/` from those rules — and the
exemption is **limited by phase, not by path**. It holds in `preparada` and `validada`; on moving
to `migrada`, the full rules apply again. A document under `linhagens/` that is not in the
manifest is not exempt: with no recorded phase, there is nothing to exempt.

That is what keeps the exemption from becoming a back door — the same distinction that separates
copying from transferring authority. A test covers the three cases (`preparada` exempt, `migrada`
fails, outside the manifest fails) in `research/testes/nucleo.test.js`.

## 5. An exception found during execution

`shared/teorias/legado/fundamentos/base_de_tudo_harmonica_primos.md` was migrated, although
`DEC-002` §3 excludes `teorias/legado/`. Verified before deciding: classified `sim` (not
`talvez`, hence outside the scope of the rule), it is not a duplicate of any root file, 306 lines
of unique content. Recorded in `DEC-002` §3.1.

## 6. Verdict

The 334 entities **pass** to `validada`.

Preflight: `1058 documentos, 1058 IDs, 3 aviso(s)`. Tests: 59/59.
