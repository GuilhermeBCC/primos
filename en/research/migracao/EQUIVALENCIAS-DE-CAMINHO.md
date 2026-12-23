---
id: research.migracao.equivalencias-caminho.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Path equivalences — legacy references that do not resolve

*(English translation of `research/migracao/EQUIVALENCIAS-DE-CAMINHO.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths and file names are unchanged.)*

Append-only record of references that legacy artifacts declare and that **do not resolve in the
current layout**, with the corresponding live path when it exists.

It resolves `OP-002` and `OP-006` **without touching the legacy**: a dated record is clarified
with a note, not rewritten. The legacy documents stay as they are; whoever reads them from the
new layer finds the route here.

## Why this file exists

Six of the ten defects found in the migration are traceability defects — the link between the
assertion and the artifact that supports it. Two of them are purely of **route**: the artifact
exists, the declared path does not.

Fixing by editing the legacy would be rewriting a dated record. Fixing here preserves the
original and restores navigability.

## Table

| declared reference | where it appears | state | live path |
|---|---|---|---|
| `labs_archive/c7_paley_modular/` | `brain/propostas/P-016_retratacao_c7_gate_tautologia/PROPOSTA.md`; `labs/sato_tate_vertical_cliques/LOG.md`; `.../exploratorio_c6/LOG.md`; `labs/inevitabilidade_estrutural_primos_ramsey/LOG.md`; `labs/langlands_geometric_bridge/LOG_PESQUISA.md` | **nonexistent directory** | material absorbed by `obsidian/labs/sato_tate_vertical_cliques/`; the artifact that supports `R-13` is `obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/c7_independent_audit.py` (24 KB, verified present) |
| `C:\projects\javascript\primos\pesquisa\propostas\P-004-erro-de-contagem-aninhado.md` | `MER-veredito-p-004-…` (verdict declared unappealable) | **absolute path of an extinct layout** | `obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-004-erro-de-contagem-aninhado.md` |
| `C:\projects\javascript\primos\pesquisa\dados\confirmacao-P004-2026-07-26T01-10-37-041Z.json` | same | **absolute path of an extinct layout** | `obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/dados/confirmacao-P004-2026-07-26T01-10-37-041Z.json` (same name, verified present) |

## What changed in the layout, and when

The project used to be at `C:\projects\javascript\primos` and is at
`C:\Users\guilh\projects\javascript\primos`. The `pesquisa/` structure at the root became
`obsidian/labs/<lab>/pesquisa/`. Absolute references predating the change do not resolve.

## Limit of this table

It **restores the route, it does not validate the content**. In particular:

- it does not re-evaluate the verdict of `MER-P-004`, which is unappealable by norm;
- it does not change the state of `R-13` or of any claim;
- it does not assert that the artifact pointed to supports what the document says it supports —
  that is a separate question, and in the case of `C-041` and `C-043` the answer is **no** (see
  `OP-008` and `OP-010`).

A live route and valid evidence are distinct things. This file deals only with the first.

## How to add

One line per broken reference, with where it appears and the live path. If there is no live path,
write **"sem equivalente conhecido"** (no known equivalent) — a recorded absence is worth more
than an omitted line.
