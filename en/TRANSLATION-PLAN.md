# Translation plan (pt-BR → en)

Scope: every non-code file (Markdown, TXT, TeX, HTML text, YAML prose). Code (`.js`, `.cpp`, `.py`, `.sh`, `.lean`, …), data (`.csv`, `.json`, `.jsonl`) and binaries are **not** translated.
Mirror rule: `en/<same relative path>` as the original. Original paths are never renamed.

## Measured size (`git ls-files`, text types only; script: scratchpad `sz.js`)

| area | files | size |
|---|---|---|
| `research/tarefas` | 21,434 | 403.52 MB (frozen bundles, duplicated copies) |
| `fontes` | 885 | 8.76 MB (legacy sources + frozen copies) |
| `research/oportunidades` | 2,196 | 7.35 MB |
| `research/linhagens` | 1,096 | 5.86 MB |
| `research/revisoes` | 832 | 5.20 MB |
| `research/labs` | 559 | 3.88 MB |

Translating all of it by hand is not realistic: the bulk is frozen history. So the work goes in tiers, most valuable first.

## Tiers

| tier | content | ~size | status |
|---|---|---|---|
| 1 | Root docs: `README.md`, `AGENTS.md`, `FUNCIONAMENTO.md` | [estimate] | **done** (README, AGENTS, FUNCIONAMENTO) |
| 2 | Governance: `research/MANIFESTO.md`, `research/governanca/**`, `research/objetivos/**`, `research/schemas/**`, `research/taxonomia/**` | [estimate] | **done**, except `.log.md` histories (see note) |
| 3 | Articles and docs: `artigos/**`, `docs/**`, `research/avaliacoes/**`, `research/evidencias/**` (non-data) | [estimate] | **done for prose Markdown**: artigos `.md` and docs/historico `.md` done; avaliacoes and evidencias pending; `.tex` papers and raw logs/outputs deferred (see 6b) |
| 4 | Labs: `research/labs/**` (README, status, frontier, logs) | 3.88 MB | pending |
| 5 | Queues and reviews: `research/oportunidades`, `revisoes`, `linhagens`, `zeladoria`, `entregas`, `migracao` | [estimate] | pending |
| 6 | Frozen history: `research/tarefas/**`, `fontes/**` | [estimate] | **proposed to skip**: they are byte-exact frozen copies (AGENTS.md §2.4) and mostly duplicate files already in tiers 1–5 |

## Translation conventions

1. Keep front matter keys, IDs (`T-xxx`, `OP-xxx`, `C-xxx`, `DEC-xxx`), wikilinks, paths, commands and code blocks **unchanged**. Only prose is translated.
2. Front matter values that are controlled vocabularies (`tipo_documento`, `estado`, etc.) stay in Portuguese, because the validator and schemas depend on them.
3. Glossary (fixed so the whole tree is consistent):
   - barra de evidência → evidence bar · parecer → opinion/review verdict · revisor-critico → critical reviewer (role id stays `revisor-critico`) · revisor-integrador → integrating reviewer · dono → owner · despertar → "wake-up" (command `despertar` stays) · oportunidade → opportunity · lab → lab · fronteira → frontier · delta alvo → target delta · linhagem → lineage · tarefa → task · entrega → deliverable · catraca → ratchet (`catraca-normativa.js` stays) · zeladoria → housekeeping
4. Authorship rule (AGENTS.md §2.1) is preserved: all ideas are Guilherme Farias Lima's.
5. The `en/` tree is a read-only translation: nothing in `en/` is read by the validator or tools. Checked on 2026-12-20: `npm run research:validate` scans only `research/` (`validar.js`) and reported PASSOU with no error mentioning `en/`; no exclusion needed. `npm run research:preflight` was not run in full.
5b. `X.log.md` histories (append-only records of why each file changed) are **not translated** in tiers 1-3: they are dated history, every entry has a digest, and the Portuguese `.log.md` remains the record. Revisit after tier 5 if wanted.
5c. Tier 3 split: prose Markdown first. LaTeX papers (`artigos/**/*.tex`) are separate work: articles 01-05 and `coordenadas_primoriais` already have an `en/` version of their own in the repository, and the rest can be translated later. Raw tool output (`*.saida.txt`, `scratch-*/log-*.txt`, `*.pdf.txt`, `mapa.html`) is data, not prose, and is not translated.
6. Each translated file ends up as a faithful translation, with no summaries. Where a file is skipped, `en/` has no file (no stubs).

## Progress log

- 2026-12-20: plan written; tier 1 translated (`en/README.md`, `en/AGENTS.md`, `en/FUNCIONAMENTO.md`).
- 2026-12-20: tier 2 translated: MANIFESTO, governanca (FLUXO, DECISOES, piloto, 7 papeis), objetivos/OBJETIVOS, 9 schemas, 5 taxonomia files. Next: tier 3 (artigos, docs, avaliacoes, evidencias).
- 2026-12-21: tier 3 part 1: artigos/README, INDEX, 06 README, 10_rh_primorial_obstructions (README, theorem1_proof, literatura_17, 2 experiments), docs/historico (README, LEIA-ME-WORKTREE, CLASSIFICACAO). Next: research/avaliacoes (10 md) and research/evidencias dossiers (C-NNN first).
- 2026-12-21: tier 3 part 2: research/evidencias/brain dossiers C-100, C-101, C-105..C-114 (C-113 and C-114 in full). Remaining in evidencias: C-001..C-099 (mostly short transcription dossiers, plus long C-020, C-074, C-091), R-01..R-13, externas/, dados/, _templates/. Then research/avaliacoes.
- 2026-12-21: tier 3 part 3: ALL research/evidencias/brain dossiers translated (C-001..C-114, R-01..R-13; short ones generated from a template with the variable text translated by hand). Remaining in evidencias: externas/ (7 files), dados/TO-7, _templates/ (3). Then research/avaliacoes.
- 2026-12-21: tier 3 part 4: research/evidencias complete (externas/ 7 files, dados/TO-7, _templates/ 3 files; MED-C081 and TO-7 had their numeric tables and generator code spliced from the original by script). Remaining in tier 3: research/avaliacoes (10 md).
- 2026-12-21: tier 3 part 5: research/avaliacoes complete (10 md: arxiv-labs, precedencia-candidatos, revisao-op-aceitas, estudo-prova-rh, pequalnp impacto, e-ou-e-menos-1, fluxo-ciencia x4). Tier 3 prose Markdown is DONE. Deferred inside tier 3: artigos/**/*.tex papers, raw outputs/logs/html (data), .log.md histories. Next: tier 4 (research/labs).
- 2026-12-21: tier 4 (research/labs) partial: lab.md of 19 of 20 labs (all except p007-lei-parabolica-r3, 49.6 KB), fronteira.md of curvas-elipticas-schoof and clique-maximo-espacos, and the four notes of curvas-elipticas-schoof (ponte-inversivel, ponte-isogenias, xp-ida-e-volta, xp-volta-b-prova). Pending in tier 4: p007 lab.md and forma-fechada-ruido note; crivagem-kummer notes (expoente-squarefree, razao-chances); sato-tate and unificacao outbox/propostas.md; clique-maximo-espacos key notes (estado-do-lab-2026-11-30, literatura-krpan-povh, algoritmo-em-construcao) — the other ~85 clique notes (claims-certas 324 KB etc.) proposed to skip as working records. Next: tier 5.
- 2026-12-22: tier 4 (research/labs) closed. Added: p007 lab.md and forma-fechada-ruido note, the two crivagem-kummer notes, clique-maximo-espacos key notes (algoritmo-em-construcao, estado-do-lab-2026-11-30, literatura-krpan-povh). Deliberately NOT translated (frozen task-bundle copies / working records, same policy as tier 6): outbox/propostas.md of sato-tate and unificacao (T-034 outputs), estado-do-lab 11-10 and 11-24, and the ~85 other clique-maximo-espacos working notes (claims-certas 324 KB, aresta-pascal-vizinhanca 212 KB, ...). Next: tier 5.
- 2026-12-23: tier 5 started. research/entregas complete (12 md: T-008..T-015 deliverables, REVISAO-T008-T015, T-024 and T-033 critical reviews, PROP-LINGUAGEM-ASERCAO). Scope sizes measured for the rest of tier 5 (non-.log.md files only): oportunidades 1102 files, revisoes 428, linhagens 548, zeladoria 120, migracao 24 (plus one 196 KB propriedade.md manifest). Proposed cut: translate the index-level documents (oportunidades/DEC-003, DECISOES-PENDENTES; the 9 small migracao docs; zeladoria templates), and treat the per-item records (OP-*, RC-*, Z-*, linhagens) as working records, to be done on demand.
- 2026-12-23: tier 5 index-level cut done. Translated: research/oportunidades (DEC-003, DECISOES-PENDENTES, _templates/oportunidade.md, agrupamentos/ x4 root-cause audits); research/migracao (DEC-002, CRITERIOS-DE-ACEITACAO, EQUIVALENCIAS-DE-CAMINHO, equivalencias, pendencias, ACHADOS-FASE-3, AUDITORIA-FASE-2, LABS-ARQUIVADOS, MAPEAMENTO-LEGADO, PLANO-BRAIN). research/zeladoria has no index/template documents (only Z-* items and lease/), nothing to translate at index level. Not translated by decision: per-item records (OP-* ~1100, RC-* ~430 in revisoes, linhagens ~550, Z-* 120), migracao/propriedade.md (196 KB manifest), migracao/auditorias/, .log.md, jsonl. Next: on-demand per-item translation, or tier 5 close-out.
