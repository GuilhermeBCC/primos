---
id: research.migracao.mapeamento-legado.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-31
relacoes:
  substitui:
    - '[[research/taxonomia/aliases-legado.md]]'
---

# Mapping of legacy → canonical vocabulary

*(English translation of `research/migracao/MAPEAMENTO-LEGADO.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths, legacy terms (in code format — they are the Portuguese labels the legacy actually uses), canonical type values and numbers are unchanged.)*

Referenced by `research/governanca/PROTOCOLO-DE-CONVIVENCIA.md` §5 since 2026-08-04, this file
**did not exist**. It exists now, and what it shows changes the migration plan.

It complements — **does not replace** — [[research/taxonomia/aliases-legado.md]], which maps 37
**English** terms. None of those terms occurs in this project's real corpus: a search for the 8
most central ones across the 1266 `.md` files of `obsidian/` returned **zero occurrences each**
(`OP-001`). The real legacy is Portuguese, and it is what this table covers.

## 1. How it was surveyed

An inventory by reading, not by file name: agents opened each document, read the title, front
matter and first lines, and recorded the **label the project itself uses** (`termo_legado`)
alongside the proposed canonical `tipo_documento`.

| measure | value |
|---|--:|
| `.md` universe in `obsidian/` | 1266 |
| individually classified | **1218** |
| resolved by pointer (`labs_archive`) | 84 |
| **unclassified** | **0** |
| records that match no file | 0 |
| distinct legacy terms | **220** |
| safe terms (≥85 % agreement, n≥3) | 37 terms, **393** files |
| ambiguous terms (<85 %, n≥3) | 36 terms, **660** files |
| tail (n<3) | 147 terms, 165 files |

**Complete inventory.** The final audit checked every `.md` of the legacy against the records:
no file was left unclassified and no record points to a nonexistent file.

Distribution over the 1218 classified:

| axis | distribution |
|---|---|
| population | científico 768 · operacional 296 · morto 96 · espinha 58 |
| destination | migrar 670 · não 285 · talvez 263 |
| confidence | alta 797 · média 295 · baixa 126 |

## 2. The finding that governs the migration

> **The legacy term does not determine the canonical type in 54 % of the corpus.**

Only 393 of the 1218 files (32 %) can be converted by the label. This is **not** a failure of
the classifiers — it is the measure of the defect that the new architecture exists to correct.

The central case is `resultado`, the most common term in the legacy, with **200 files** and only
38 % agreement. Independent classifiers distributed it like this:

| canonical type | n | what it means |
|---|--:|---|
| `estudo.registro_execucao` | 76 | what the execution produced |
| `estudo.relatorio` | 56 | the analysis of that |
| `avaliacao.relatorio_validacao` | 55 | the test against a pre-registered criterion |
| others | 13 | — |

Three distinct epistemic authorities, nearly tied, under a single word. A second case with the
same anatomy appeared at closing: **`nota`** (19 files, 37 %) — `estudo.registro_execucao`,
`sintese.nota_tecnica` and `avaliacao.relatorio_validacao` contend, because "nota" in the legacy
designated the **place** where one wrote, not what one wrote.

That is exactly why `PASSOU` became "confirmed" in the old registry: the vocabulary had nowhere
to write the difference.

The third case is `prova`. In a sweep of the 90 `prova_*` files of a single lab, **4 were
`formal.prova`**; 71 were `formal.derivacao` and 15 `formal.rascunho_demonstracao`. The prefix
was misleading in 96 % of the cases.

## 3. Safe conversions

Agreement ≥85 % with at least 3 occurrences. **Even so, lexical conversion does not alter
epistemological state** — see §5.

| legacy term | n | canonical type | agreement |
|---|--:|---|--:|
| `validacao` | 38 | `avaliacao.relatorio_validacao` | 92% |
| `red_team` | 19 | `avaliacao.red_team` | 95% |
| `hipotese` | 18 | `investigacao.hipoteses` | 100% |
| `proposta` | 18 | `investigacao.proposta` | 100% |
| `mapa` | 15 | `formal.derivacao` | 87% |
| `prova agregada` | 13 | `formal.derivacao` | 100% |
| `refino` | 13 | `formal.derivacao` | 100% |
| `briefing` | 11 | `operacao.briefing` | 100% |
| `prova beta` | 11 | `formal.rascunho_demonstracao` | 100% |
| `prova local` | 11 | `formal.derivacao` | 100% |
| `formulas` | 10 | `formal.derivacao` | 100% |
| `subtotal` | 9 | `formal.derivacao` | 100% |
| `fronteira` | 8 | `operacao.estado` | 100% |
| `pre_registro` | 8 | `investigacao.pre_registro` | 100% |
| `classificacao` | 8 | `formal.derivacao` | 100% |
| `log_pesquisa` | 7 | `operacao.log` | 100% |
| `template` | 7 | `governanca.template` | 100% |
| `objetivo` | 6 | `investigacao.objetivo` | 100% |
| `roadmap` | 5 | `operacao.roadmap` | 100% |
| `avancos` | 5 | `operacao.log` | 100% |
| `diario` | 5 | `operacao.diario` | 100% |
| `decisao` | 4 | `governanca.decisao` | 100% |
| `plano` | 4 | `investigacao.plano_estudo` | 100% |
| `hipoteses` | 4 | `investigacao.hipoteses` | 100% |
| `prefixo` | 4 | `formal.derivacao` | 100% |
| `reducao` | 4 | `formal.derivacao` | 100% |
| `paper` | 3 | `publicacao.preprint` | 100% |
| `reflexao` | 3 | `sintese.nota_tecnica` | 100% |
| `formalizacao` | 3 | `formal.modelo_teorico` | 100% |
| `compilado` | 3 | `sintese.estado_da_arte` | 100% |
| `r3_validacao` | 3 | `avaliacao.reproducao_independente` | 100% |
| `bruto` | 3 | `operacao.diario` | 100% |
| `direcoes` | 3 | `operacao.roadmap` | 100% |
| `fila` | 3 | `operacao.fila` | 100% |
| `bloco` | 3 | `formal.derivacao` | 100% |

A pattern that only appeared with the corpus closed: the derivation prefixes of the largest lab
(`mapa`, `refino`, `formulas`, `subtotal`, `classificacao`, `prefixo`, `reducao`, `bloco`) all
converge to `formal.derivacao` with 87–100 %. These are **68 files** that the legacy vocabulary
already distinguished well — the problem is not the whole legacy, it is specific terms.

The operational scaffolding of the discontinued loop — `estado`, `fila`, `diario`, `direcoes`,
`avancos`, `template`, `readme`, `indice` — was classified by a deterministic rule (138 files,
no judgment) and **does not migrate**. See §4 of
[[research/governanca/FLUXO.md]] §11 (formerly `PROTOCOLO-DE-CONVIVENCIA.md`, commit 348f3182):
the cut unit is the lineage.

## 4. Terms that require judgment

Automatic conversion of these is **forbidden**. Each file has to be opened and decided.

| legacy term | n | dominant type | agreement | contenders |
|---|--:|---|--:|---|
| `resultado` | 200 | `estudo.registro_execucao` | **38%** | `estudo.relatorio` 56, `avaliacao.relatorio_validacao` 55 |
| `prova` | 62 | `formal.derivacao` | **71%** | `avaliacao.relatorio_validacao` 10, `formal.prova` 7 |
| `analise` | 45 | `sintese.nota_tecnica` | **33%** | `estudo.relatorio` 6, `formal.derivacao` 6 |
| `teoria` | 32 | `formal.modelo_teorico` | **81%** | `formal.definicoes` 3 |
| `template` | 30 | `operacao.log` | **77%** | `governanca.template` 7 |
| `referencia` | 27 | `avaliacao.auditoria` | **56%** | `evidencia.fonte_secundaria` 10 |
| `auditoria` | 24 | `avaliacao.relatorio_validacao` | **67%** | `avaliacao.auditoria` 8 |
| `nota` | 19 | `estudo.registro_execucao` | **37%** | `sintese.nota_tecnica` 6, `avaliacao.relatorio_validacao` 3 |
| `diagnostico` | 17 | `avaliacao.relatorio_validacao` | **71%** | `sintese.nota_tecnica` 2 |
| `resumo` | 15 | `operacao.estado` | **47%** | `operacao.log` 6, `sintese.relatorio_final` 2 |
| `teorema` | 14 | `formal.prova` | **71%** | `formal.modelo_teorico` 2 |
| `relatorio` | 14 | `estudo.relatorio` | **57%** | `estudo.registro_execucao` 3 |
| `estado` | 13 | `operacao.log` | **62%** | `operacao.estado` 4 |
| `diario` | 12 | `operacao.log` | **58%** | `operacao.diario` 5 |
| `descoberta` | 11 | `sintese.nota_tecnica` | **55%** | `evidencia.dossie` 1 |
| `documentacao` | 10 | `sintese.nota_tecnica` | **40%** | `formal.modelo_teorico` 2 |
| `readme` | 9 | `operacao.estado` | **33%** | `governanca.protocolo` 3 |
| `revisao` | 6 | `avaliacao.auditoria` | **17%** | `avaliacao.revisao_adversarial` 1 |
| `exploratorio` | 6 | `estudo.relatorio` | **50%** | `investigacao.conjectura` 1 |
| `derivacao` | 5 | `formal.derivacao` | **80%** | `sintese.nota_tecnica` 1 |
| `consolidado` | 5 | `sintese.nota_tecnica` | **20%** | `sintese.relatorio_final` 1 |
| `preprint` | 5 | `publicacao.preprint` | **80%** | `sintese.relatorio_final` 1 |
| `estado` | 5 | `operacao.estado` | **80%** | `operacao.historico_arquivo` 1 |

`referencia` is the most instructive case in this table: 56 % went to `avaliacao.auditoria` and
10 to `evidencia.fonte_secundaria`. A folder called `referencias/` contained, in practice, both
bibliography and audits — a folder name does not classify.

A note on form: some records carry a descriptive phrase in place of the label (`rota de
investigação (teorema provado)`). It is collection noise, not a wrong classification; normalize
before using the table as a source.

## 5. Rules of use

1. **Lexical conversion never alters epistemological state.** The label changes; rigor,
   epistemic state, originality and proof state **do not**. If the legacy document does not
   declare rigor — and most do not —, the migrated one is born with no declared rigor.
2. **Agreement <85 % ⟹ open the file.** The table informs judgment; it does not replace it.
3. **`formal.prova` requires a complete demonstration in the declared scope.** When in doubt
   between proof and derivation, choose `formal.derivacao`. Classifying a derivation as a proof
   is the error that already cost one R3 in this project: an "exact formula" with zero error on
   35 primes, and 5 blind out-of-sample predictions, was a polynomial identity with no
   arithmetic content.
4. **The legacy artifact remains authoritative** until the `migrada` phase in
   [[research/migracao/propriedade.md]]. This map moves no one from phase.
5. **Similarity of name is not equivalence** — see [[research/migracao/equivalencias.md]].

## 6. Limitations

The inventory is complete, but two limitations of method remain and affect the reading of all
the numbers above:

1. **A single classifier per file.** Each document was classified by one agent only. The
   "agreement" measures agreement **between files of the same term**, not between independent
   classifiers on the same file. A term with 100 % may be consistently wrong.
2. **Partial reading.** Title, front matter and the first ~40 lines. Enough to classify the
   artifact; **insufficient** to judge whether the conclusion holds. No number in this table is
   evidence about scientific merit.

## 7. Convention of the `Evidência` column of the legacy `REGISTRY.md`

Measured in `fontes-legadas/brain/REGISTRY.md` (`OP-202`): the `Evidência` column of the header
`| ID | Claim | Status | Evidência | Data |` is used with **two opposite senses**, and nothing in
the file declares which applies where.

- **`✅` lines (approved):** the cell carries support for the text of the `Claim` column —
  counts, program names, number of tests.
- **`❌`/`⚠️` lines (not approved):** the cell carries the evidence **for the status**, that is,
  the reason for the rejection or the caveat — never support for the `Claim`. Verbatim, the four
  `❌` lines: `C-004` line 92 (`Red team: β=1.38, depois k log k`), `C-012` line 100 (`3 somas
  comparadas em C++ (10⁸); variância trivial O(X/ln X), não sinal GRH`), `C-034` line 154
  (`Drift ln(x) + confirmation bias`), `C-046` line 169 (`π-li dominado por zeros`).

Reading the cell of a `❌`/`⚠️` line as if it were support for the `Claim` produces an inverted
reading: that is what happened with line 101 (`C-013`, status `⚠️`, cell `Drift residual é
logarítmico`) — read by mistake as a support citation that invalidates itself, when under this
convention it is merely the reason for the `⚠️`. Before judging the merit of a non-approved
line, check the `Status` first: the `Evidência` cell answers "why this status", not "what
supports this claim".
