---
title: Archive of articles and preprints — preserved outside the legacy
author: Guilherme Farias Lima
updated: 2026-08-26
---

# `artigos/` — the archive, outside `legacy/`

*(English translation of `artigos/README.md`. The Portuguese original is the record; paths, commands and ids are unchanged.)*

**Byte-for-byte** copies of all the authored publication text that lived inside `legacy/`.
Created on 2026-08-26 by the owner's decision, in the audit that checked whether the README of the 6
objectives survives the deletion of the legacy folder. The record of the gap that motivated this is
[`OP-467`](../research/oportunidades/OP-467-legacy-artigos-e-o-unico-bloco-do-legado-sem-copia-fora-dele.md).

## Why it exists

`fontes-legadas/` keeps the **origins** that `research/migracao/propriedade.md` declares — and
a preprint is not an origin of knowledge, it is a consumer of it. The rule is coherent, but the side
effect was that the articles ended up as the only block cited by the README with no copy at all
outside the legacy: tracked in git, yes, but outside the working tree as soon as `legacy/`
left. Whoever was writing would need the file open, not a blob.

This is **not a migration**: no entity changed phase, no claim was promoted or
retracted, no epistemological field was assigned. It is archive preservation.

## What is here

**1. `legacy/artigos/` in full** — 53 tracked files, in the same 14 folders plus
`INDEX.md` and `referencias_base.bib`. The 19 remaining files of that folder were build artifacts
(`.aux`, `.log`, `.out`) and were left out on purpose.

**2. `_outros-do-legado/`** — 19 files of authored text that did **not** live in
`legacy/artigos/` and so would escape a naive copy. The path inside that folder
mirrors the original without the `legacy/` prefix:

| what it is | original path |
|---|---|
| `paper_primorial_dilation.md` — the preprint of Objective 6, cited by name in the README | `brain/objetivos/obj_6_riemann_hypothesis/analises/` |
| `preprint_cm_resonance` (4 copies: `.tex` × 3, `.pdf` × 1) | `brain/pesquisas/primos_curva_eliptica/` and `labs/curvas_elipticas_schoof/` |
| `PREPRINT_SCHOOF_M2.md` | `labs/curvas_elipticas_schoof/` |
| `draft_artigo_fase1.tex` (Front C) | `brain/pesquisas/complexidade_np_bacias_crt/` |
| `HypergeometricFunctionConnections.tex` + `svmult.cls` | `labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/paper_source/` |
| `survey_3_faces_crt.tex` | `labs/survey_3_faces_crt/` |
| `preprint.tex` / `PREPRINT.md` (Ramsey 5v) | `labs_archive/ramsey_isomorfismo_5v/` |
| `PREPRINT_DRAFT.md` (Paley-clique) | `labs_archive/ramsey_paley_clique/docs/` |
| `paper_kummercarries` and `paper_spectralsquarefree` (`.tex` + `.pdf`) and `24_Rota_Fatoracao_Central_Kummer_Preprint.md` | `labs_archive/relacao_primo_quadrado_avancado/` |

**Why item 2 exists:** the `INDEX.md` itself, on line 22, lists *CM Resonance* as
**ready for submission** and points to `../brain/pesquisas/...` — outside `artigos/`. A
"copy the articles folder" would have left behind a preprint marked as ready.

## How to check fidelity

While `legacy/` exists:

```bash
while IFS= read -r -d '' f; do cmp -s "$f" "artigos/${f#legacy/artigos/}" || echo "DIVERGE $f"; done < <(git ls-files -z -- legacy/artigos)
```

An empty output means 53 of 53 identical — that was the result on 2026-08-26. The 19 of
`_outros-do-legado/` were checked with `cmp` one by one in the same act, 19 of 19 identical.

## What is NOT here

**The reference library of the lab `sato_tate_vertical_cliques`** — 110 files, 26 MB —
is not here because it is not authored publication text. It **was preserved**, on the same day and
by the same decision, in `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/`; the reason
is in [`fontes-legadas/README.md`](../fontes-legadas/README.md) §5.

Apart from that, nothing. After these two copies no block of knowledge of the legacy is left without a copy
outside it — only validated code and regenerable data, which §4.2 and §2 of that README already treat
as archaeology recoverable by `git show`, not as loss.

## Status of each preprint

It is in [`INDEX.md`](INDEX.md), in the *Status* column — including the two already retracted
(07 Selberg Duplication, discarded by `R-11`; 08 Dispersion Floor, retracted by `R-08`) and
10, marked **DO NOT SUBMIT**. The table was copied as it was; this preservation does not alter
the judgment on any of them.

<!-- --- nota datada T-328 (2026-12-10); acrescimo, nada acima foi alterado --- -->
> **Dated note (2026-12-10; T-328; not the author's text).** Lines 16, 66 and 67 above cite `fontes-legadas/` by the
> path that held on 2026-08-26. On 2026-12-10, at the owner's request, `T-328` moved the folder `fontes-legadas/`, which sat at the repository root, to
> **`fontes/fontes-legadas/`** (pure rename, internal name preserved). The relative link on line 67,
> `../fontes-legadas/README.md`, no longer resolves; the current destination is
> [`../fontes/fontes-legadas/README.md`](../fontes/fontes-legadas/README.md) (§5 of the same document), and the reference library cited
> on line 66 is in `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/`. The text above was not altered.
<!-- --- fim da nota datada T-328 --- -->
