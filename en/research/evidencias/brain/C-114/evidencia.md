---
id: EVD-A-BRAIN-C-114
tipo_documento: evidencia.dossie
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-12-07
atualizado_em: 2026-12-09
alvo: "[[research/evidencias/brain/C-114/evidencia.md#^A-BRAIN-C-114]]"
tipo_enunciado: afirmacao_condicional
estado_epistemico: apoiado
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
  - argumento_teorico
  - referencia_secundaria
origem_claim: nativa
tarefa_origem: T-325
parecer_merito: RC-T-325-r2
conformidade_evento: research/tarefas/T-325/eventos/000015-tarefa-transicao.md
ator_executor: sub-cient-u
ator_critico: sub-crit-v
ator_criacao: sub-integ-x
rascunho_sha256: 91061ab46c7058f0749e60f5554c40faaecbb835ee45142e63097d73ea2c38df
relacoes:
  apoia:
    - "[[research/evidencias/brain/C-114/evidencia.md#^A-BRAIN-C-114]]"
---

# C-114 — ceiling ω(C1000.9) ≤ 114 by a "first vertex" tree with theta certified by Cholesky (native dossier, rigor R3 as a conditional statement)

*(English translation of `research/evidencias/brain/C-114/evidencia.md`. The Portuguese original is the dossier of record and the one the validator reads; front-matter values, ids, commands, file names, digests and numbers are unchanged.)*

> [!afirmacao] A-BRAIN-C-114 — afirmacao_condicional
> **Certified ceiling, conditional on H1–H3 below (H1 amended):** the graph `C1000.9` of the file `dados/C1000.9.clq` (1000 vertices, 450079 edges) has clique number `ω ≤ 114`, certified node by node by a "first vertex" tree of 75314 nodes (10651 free, 16137 by proper coloring, 48438 by theta certified by Cholesky, 77 + 11 branched)
> Evidence: [[research/evidencias/brain/C-114/evidencia.md]]
^A-BRAIN-C-114

> **Origin.** Dossier created by the rite of `FLUXO.md` §12 from the accepted candidate of `T-322` (`rascunho_sha256` in the header of the live `C-114`). It gathers `T-320`, `T-321`, `T-324` (check of the own proof, opinion `RC-T-324`) and `T-325` (this amendment and the re-execution of real nodes). It has no `legado_id`. It does not claim originality.

## Target statement

Let `G` be the graph read from `research/labs/clique-maximo-espacos/dados/C1000.9.clq`. Fix the degeneracy order of the vertices, with ties broken by the smallest index `[relato: RC-T-320]`. Let the tree of `arvore-c1000-2026-12-03.md` §2 be: vertex node `(S = N⁺(v), a = 113)`; edge node `(S_w, a = 112)`, with `S_w = {x ∈ S after w, adjacent to w}` and child with `a − 1` (`arvore-c1000-2026-12-03.md` §2); each node exits by (i) `|S| ≤ a`, (ii) proper coloring of `G[S]` with `≤ a` colors, (iii) certified theta — `λ_max(M) < a + 1`, with `M` symmetric, diagonal 1, edges of `G[S]` equal to 1, and the Cholesky of `A = t·I − M`, `t = (a+1) − 1e−6·(a+1)`, completed in double floating point —, or (iv) branches.

**Then, conditional on H1, H2, H3, `ω(G) ≤ 114`.**

- **H1 (arithmetic of `choleskyOk`; replaces Higham's theorem).** A conjunction of two conditions, each with its class of check (table below; the structure of `Ã` and the provenance of the `true` are a **reinforcement of H2**, a single condition, and do not make up H1):
  - **H1-a (Proposition).** Let `Ã` be symmetric of order `n`, given by the lower triangle, **with finite diagonal**. If `choleskyOk` returns `true` on `Ã` and (E) holds, then `λ_min(Ã) ≥ −B`, with `u = s = 2^−53`, `μ = 2^−1075`, `X = (1−u)^−n (1−s)^−2`, `ε = X − 1` and `B = ε·X·(tr Ã + n²μX) + n·X·μ·(n + max_j l̂_jj)`. **Corollary:** with `d̂ = fl(t − 1)` and `M̃ = (d̂+1)I − Ã`, `ω(G[S]) ≤ λ_max(M̃) ≤ d̂ + 1 + B`; if `d̂ + 1 + B < a + 1`, the node certifies `ω(G[S]) ≤ a`. Text and proof: `research/labs/clique-maximo-espacos/cholesky-ieee-sem-higham-2026-12-07.md` §2–3 (state `rascunho`, rigor R1 of the draft itself). The hypothesis **`Ã` finite** is written in the Proposition: `choleskyOk([+Inf])` returns `true` (`T-324`, `hipotese-finito.js`; `RC-T-324` finding 2, re-executed by the critic).
  - **H1-b (E).** Node executes each operation of `choleskyOk` as a separate binary64 operation, with round-to-nearest (no FMA, no extended precision) and `Math.sqrt` with relative error `≤ s = u`. Reading support: ECMA-262 §6.1.6.1 (`[LIDO — seção completa]` by the lab, `[relato: rascunho do lab §0]`).
- **H2 (label theta ⇒ complete Cholesky with the right `M`).** *(text unchanged)* In each `theta` node of the round (`rodada-alvo115.tsv`), the Cholesky of `choleskyOk` completed with the stored `M` symmetric, diagonal 1 and edges 1. Basis: **code reading** by the critic of `T-320` (`processaNo` only records `theta` with `certificadoLimiar`; `M` only changes at non-edges) — [juízo], not measurement; plus the re-execution of **72** nodes (41 of the lab and 31 of `T-320`), `certificado true` and Cholesky redone `true` in all 72. *(The re-execution of `T-325` appears in item 7 of Evidence, without altering this text.)*
- **H3 (graph).** *(text unchanged)* The file `C1000.9.clq` is the DIMACS graph `C1000.9`. Basis: 1000 vertices and 450079 unique edges, with no loops or asymmetries (`T-320` §2; recounted by the critic); equality with the official file **by count and by the `.meta.md`**, not by a published `sha256` (`RC-T-320` finding 4b).

### Conditions of H1, one by one, classified (done by `T-325`, from what the bundle contains)

| condition | class | what checked it, with the command |
|---|---|---|
| H1-a, proof (a)–(f) of the Proposition | **by reading** (inherited) | `T-324`: step by step redone, no inequality written false; `RC-T-324`: redid (a)–(f) and found no false inequality. Not redone by `T-325`. **Merit pending from the `revisor-critico` of `T-325`.** |
| H1-a, exact test | **by re-execution** (inherited, today's environment) | `T-324` `teste-exato.js`: 6000 cases `n ≤ 7`, 2669 with `true`, 0 violations of `λ_min ≥ −B`; complete graph up to `n = 809`, 0 violations. Not redone by `T-325`; does not cover `n ≈ 800` outside the complete graph. |
| H1-a, slack `d̂+1+B < a+1` on real nodes | **by re-execution (exact computation)** | `T-325`, `node codigo/recalcular-B-tsv.js` over **real** `m` and `a` of the TSV: 48438 theta nodes, 1055 distinct pairs `(a, m)`; minimum `folga/B` `1.5248e+4` (`a = 112`, `m = 771`) and `1.3850e+4` (`a = 113`, `m = 809`); pairs with `folga/B < 1`: 0 (`tabelas/recalcular-B-tsv.saida.txt`). `recalcular-B-tsv.js` **reapplies the formula of `B` of `T-324`** (the line of `eps`, `Y`, `lmax` coincides verbatim with `T-324/outbox/codigo/recalcular-B.js`) to the `(a, m)` of the real TSV: it is coverage of the pairs, **not** an independent formula; it reproduces `7.410742e-9` and `8.231095e-9` of `T-324`. |
| H1-b (E) | **by re-execution, in today's environment; not checked for the time** | `T-324`: `Math.sqrt` 0 off in 200008 values, FMA 0 in 5e6 calls, 29765 factorizations bit by bit against a separate IEEE emulation (Node v26.7.0). The TSV and the `.meta.md` **do not record** the Node version nor the CPU of the round (`RC-T-324` finding 1(ii)). |
| H2 (reinforcement): structure of `Ã` (`d̂` finite, `M_ii = M_ij = 1`) and provenance of the `true` | **by reading** (structure, 31 nodes of `T-320`); **by re-execution in 109 distinct nodes of 48438, not checked in the other 48329** (certificate and Cholesky redone) | one condition, one basis: 72 earlier + 44 of `T-325` − 7 common = 109 (item 7 of Evidence). `T-325` did **not** check the structure of `M` in the 44 (`arvore-c1000-reexecutar.js` only redoes `choleskyOk` over `R.M`). It is not a rate. |

## Scope

Only `C1000.9`, only the ceiling `≤ 114`, only by the tree and by the round of 2026-12-03 to 2026-12-05. It does **not** cover: the statement that 115 is or is not the exact value of `ω`; `C500.9`, `C2000.9` or other instances; `ω ≥ something` (no clique of 114 was exhibited, and the lab's published floor is 68, `fronteira.md`); precedence or originality (§Limitations); re-execution of the whole tree (not done, ~34 h `[relato: arvore-c1000-2026-12-03.md]`). **The amendment does not touch** the 77 `grande` and 11 `falhou` (branched) nodes nor the 16137 nodes by proper coloring.

## Evidence

1. **Tree, round and structural check.** *(unchanged)* Round: `node arvore-c1000.js rodar 115` (`arvore-c1000-2026-12-03.md` §3, `rodada-alvo115.tsv`, 75314 lines). Own check, without `require` of the lab (`T-320` §2): `LAB=<lab> node research/tarefas/T-320/outbox/codigo/conferencia-propria.js`; output `CONFERIDO`: required nodes 75314 = lines of the TSV 75314, missing 0, outside the tree 0; outputs `{"livre":10651,"dsatur":16137,"theta":48438,"grande":77,"falhou":11}`; 16137 own colorings validated edge by edge; smallest theta slack 0.0001 (node 340/535). Seven mutations of the TSV failed, 7 of 7; coverage of the traversal in 30 small graphs with exact `ω`, 30 of 30. Rechecked by the critic with independent code (`crit.js`: 75314, `bad 0`, 0 violations) — `RC-T-320`, which also redid the argument of the tree and **found no hole**.
2. **Higham's theorem ceases to be a condition of this chain; reading it remains a gap.** The Proposition of the lab's draft proves the bound by its own argument, without citing Higham 10.3/10.7, Rump–Jeannerod 2014 nor the non-SPD form of the lecture note. What was read and what was not read, with the depth of each (`AGENTS.md` §2.11), **stays as it was in `C-114` and becomes support, not dependency**: Darve's notes, Theorem 18, `[LIDO — página inteira do teorema, via WebFetch com resumo por modelo pequeno; texto bruto não conferido; fonte secundária de aula]`; Higham 10.3, 10.7, Higham 1990, Demmel 1989 (LAWN 14) and Rump & Jeannerod 2014 `[NÃO LIDO]` in the primary source by this dossier (the reading of Demmel and Rump 2006, §1–§2, is from `T-324`: `[LIDO — §1–§2 até o Corolário 2.4]`, text extracted from a PDF with lost symbols, **support, not confirmation** — `RC-T-324` finding 3). **The literature gap of `OP-1066` (`sem_desfecho`) is not closed by this amendment and no conclusion here depends on it.** This is a statement of dependency withdrawn, not that Higham is useless or absent.
3. **Rounding bound: two forms, which are not independent.** (a) *Higham/Rump form* (`T-320`, `T-322`): `THETA=<theta-escala.js> node research/tarefas/T-322/outbox/codigo/cota-refeita.js`; maximum `8.2209e-9` at `m = 809`, `a = 113`, margin/bound ratio `1.387e+4`, **conditional on Higham's theorem (old H1)**. (b) *Own Proposition* (`T-325`, `node codigo/recalcular-B-tsv.js`): `B = 8.231095e-9` at `m = 809`, `a = 113`, `folga/B = 1.3850e+4`; `B = 7.410742e-9` at `m = 771`, `a = 112`, `folga/B = 1.5248e+4`. Both are ≈ `γ_{n+1}·tr Ã` and give the same order of magnitude; **the coincidence is not independent evidence** (`RC-T-324` finding 3). The one that supports this amendment is (b), conditional on H1-a, H1-b and H2. `λ_max(M) < t + β ≤ a + 1` with `β` = the error of the bound used, and by Lemma 1 (clique indicator, `xᵀMx = |K|²`) `ω(G[S]) ≤ a`. The rounding error is **not** the margin that is missing: the slack `1.1e-4` exceeds `B` by `~1e4`.
4. **Checks by execution, without a theorem** (`T-322`, `T-320`; unchanged). (B) loop form: 240 pairs `(Â, t)`, dot product, successive update and the lab's `choleskyOk` give the same pass/fail in 240 of 240 and `L` bit by bit equal in the 180 complete factorizations; (C) statement of Higham's bound in exact arithmetic (`BigInt`): maximum ratio `3.119e-1`, no violation, `m ≤ 60` (does not include `m ≈ 809`). A posteriori bound without a theorem (`T-320` §4.2): `F = L̂L̂ᵀ − Â` in double-double on the 31 nodes of the sample and on the 8 of the dense code; maximum bound `1.4758e-12`, minimum margin/bound ratio `7.311e+7`. It covers **39** nodes, and **only in them** the rounding margin does not depend on H1-a.
5. **Reproduction of the certificate in the 72 earlier nodes** *(unchanged)*: 31 nodes of `T-320` and 41 of the lab, `certificado true`, Cholesky redone `true`, `λ` and iterations equal to those of the TSV, 72 of 72; the critic of `T-320` re-executed 3 nodes of smallest slack with the same result.
6. **Precedence: a list zero, only that** *(unchanged)*: `T-321`, `RC-T-321`; 16 queries; positive control Krpan & Povh (arXiv:2607.11726) found again in 7 queries; no ceiling ≤ 114 earlier than 2026-12-05 appeared; no candidate read beyond the abstract. That zero does **not** establish absence (§Limitations).
7. **Re-execution in 44 real nodes, stratified and declared before running** (`T-325`).
   - **Draw.** `outbox/tabelas/declaracao-amostra.txt`, written before any execution, time `2026-12-08T15:18:46-03:00` (`date -Iseconds`). Seed `325`, PRNG mulberry32, Fisher–Yates; script `outbox/codigo/amostrar.js`; output `outbox/tabelas/amostra.tsv`. Population: the 48438 theta nodes of the TSV (619 with `a = 113`, 47819 with `a = 112`; `amostra.stderr.txt`). None of the 72 already re-executed was excluded.
   - **Strata** (`codigo/resumir.js`, `tabelas/resumo.saida.txt`): rule A, the 2 of largest `m` of each level, 4 nodes; rule B, 5 drawn among the 8 theta of the first 96 lines (dense-code era), 5; rule C, 15 of `a = 113` outside the first 96 lines; rule D, 5 of `a = 112` in each band of `m` `[1,400]`, `[401,600]`, `[601,700]`, `[701,2000]`, 20. Total **44**: `a = 113` 22, `a = 112` 22, dense environment 5, sparse 39.
   - **Coincidence with the 72 of `C-114`:** 7 of the 44 (two by rule A: `131` and `916`, which were already there; five by B: the five drawn had already been re-executed — the 8 theta of the first 96 lines were already **all** among the 72). Distinct nodes re-executed, `T-325` ∪ earlier: `72 + 44 − 7 = 109` (`node` over `tabelas/ja72.json` and `tabelas/amostra.tsv`: 109, `109/48438 = 0.2250 %`). **New: 37.**
   - **Command per node:** `node arvore-c1000-reexecutar.js <key>` in the lab's `experimentos/` folder, one process per node, 10 in parallel (`codigo/rodar-amostra.js`), environment of the time: `DENSO=1 REORT=2 JACOBI=1 ITMAX=1500` for `idx ≤ 96` and `REORT=1 ITMAX=3000` in the others.
   - **Result:** **44 of 44** with `certificado true` and Cholesky redone `true`; **0** `false`; 0 interrupted; 0 errors; `λ` (4 places) and iterations equal to those of the TSV in **44 of 44** (`tabelas/reexec.saida.txt`, one line per node; `tabelas/resumo.saida.txt`). By level: `a = 113` 22 of 22; `a = 112` 22 of 22. `m` from 300 to 809.
   - **Provenance of the measurement:** Node v26.7.0, Intel Core i5-13420H, 12 logical processors, Windows 10.0.26300; `sha256` (bytes on disk) of `arvore-c1000-reexecutar.js` `a0386979c652aff9d0d66e20ef331c5dfbace67b97c9b6f35386247563b66de7`, `theta-escala.js` `44d70087d4dada1c6758dbaa28cdcf26e2399800b14fddba0f3c62625e781cac`, TSV `d3437aac5d34eb03d3f394c9634fe94efd3a54f37fc3bedef7f2c8ae7141fc29`, `.clq` `3c63c9b0f172788a96f0940cf165a6b4ff9464e9cd261ea24c1c5724d0402129` (header of `reexec.saida.txt`).
   - **Code of the time.** `theta-escala.js` has **one** commit (2026-12-03 21:02, `RC-T-324` finding 1(i)) and the round resumed at 20:06 and 20:34 the same day, before it: the code that ran on the lines before the commit **is not in git** (the round's `.log` being outside a commit, `.gitignore:24`, does not say its content is outside). From the bundle, all that is known is that the first 96 lines are "from the dense-code era" (`rodada-alvo115.tsv.meta.md`); among them there are 8 theta, all re-executed. **How many of the 48438 theta lines predate the commit: size not measured by the executor.** There is a tracked source outside the bundle (`rodada-alvo115-log.txt` in the lab's `arvore-c1000/` folder, per `RC-T-325` finding 2, which gives mtime-based indication of 106 initial lines, **to be confirmed**); `T-325` did not read it. For those nodes, the re-execution reproduces `λ` and iterations of the TSV and the certificate; this is compatible with the same numerical path, and does **not** prove identity of code.

## Controls and ground truth

- `cota-refeita.js` opens with `π(10^6) = 78498` and `π(10^7) = 664579` (sieve, in the output) and with the `sha256` of `theta-escala.js` against the manifest (`44d70087…ac`); failing aborts. `recalcular-B-tsv.js` has no ground-truth table of its own: its control is reproducing `B = 7.410742e-9` (`a = 112`, `n = 771`) and `8.231095e-9` (`a = 113`, `n = 809`) of the formula of `T-324`, which it reapplies (it reproduced, in the same output; it is a coherence check, not an independence check).
- `T-320` §4.3: residual in double-double against exact `BigInt` (`m = 14`, difference of the order of `1e−32`); `M = J` (`λ_max = 40`): Cholesky **fails** with `t = λ_max − 1e−3` and **passes** with `t = λ_max + 1e−3`; `twoProd` exact in 2000 pairs.
- **What the anchoring exercises (OP-447).** The sieve exercises only the sieve. The re-executions of `T-325` exercise `choleskyOk` and the optimizer over 44 real nodes and compare `λ` and iterations with the TSV (`λ` to 4 places): a control that the numerical path is deterministic and the same; they do **not** exercise the structure of `M`, `Ã` finite nor (E) at the time. No control exercises H2 (provenance of the `true`) in the remaining 48329 nodes.
- Power control of the structural check: seven mutations of the TSV, 7 of 7; coverage in 30 small graphs, 30 of 30. Statistical dependence (shuffle, jitter, binning): **does not apply**, the quantity is a deterministic certificate per node.
- Random data: the sample of `T-325` is **one realization**, stratified (seed 325), with 44 nodes in 48438; it gives **no** rate over the population (`RC-T-320` finding 2). Rule D takes `a = 112` in four bands of `m` and rule C only `a = 113`; the nodes with `λ` below 113 in 1 iteration (most of the small nodes) have a trivial margin and exercise little.

## Expected and obtained result

Expected (pre-registration of `T-325`, kill criterion): no re-executed node with `certificado false` or Cholesky redone `false`; `folga/B ≥ 1` at both levels over real `m` and `a`; no step of the Proposition or of the swap of H1 refuted by the `revisor-critico`. Obtained: 44 of 44 with `true`/`true`; minimum `folga/B` `1.3850e+4` (`a = 113`) and `1.5248e+4` (`a = 112`) over 1055 pairs `(a, m)` of the real TSV; the third item **awaits the opinion**. Execution state of `T-325`: `passou`, **as an execution state**, not a theorem, confirmed claim nor publication. Time anomaly: the 5 nodes of the dense code took `7.4855e+6` to `7.5377e+6` ms wall with 10 processes in parallel and the machine at ~94 % CPU at measurement (`Get-CimInstance Win32_Processor`), against `9.43e+5` to `1.17e+6` ms in the TSV (`amostra.tsv`, column `ms_tsv`) and `4.9e+5` to `5.2e+5` ms in the lab's re-executions [relato: `reexecutar-denso.saida.txt`, lido na montagem]; time is **not** a denominator (`OP-440`), the machine was not quiescent, and CPU summed per process was not measured.

## Proposed classification (justified against `research/taxonomia/`; a proposal, not a decision)

| axis | proposal | justification |
|---|---|---|
| `tipo_enunciado` | `afirmacao_condicional` (unchanged) | the ceiling remains a conditional deduction: H1-a (Proposition, proof in draft without a merit opinion), H1-b (E), H2 (code reading for most nodes; re-execution in 109) and H3 (count). `teorema` requires a complete valid proof and traceability to `formal.prova`, which does not exist; `resultado_computacional` would hide the deduction. The swap of H1 **reduces** the dependence on an unread source, and does **not** eliminate a condition. |
| `estado_epistemico` | `apoiado` (unchanged) | independent structural check, re-execution in 109 nodes, bound redone in two forms and recheck of the computation of `B` over the real TSV; `confirmado_no_escopo` stays out (H1-a without opinion, H1-b at the time, H2 outside the sample). |
| `rigor` | `R3`, by the letter, **proposed** | `revisor-integrador.md` §5: R3 requires 2+ scales, 3+ configurations, an independent alternative method or 5+ data points. Met: 109 nodes re-executed (44 new, stratified by level, band of `m` and environment) and independent code check (`RC-T-320`, `RC-T-324`). The 1055 pairs of the computation of `B` do **not** count as data points: `B` grows with `n`, and only `B(771)` and `B(809)` matter. The nodes with `λ` closest to the limit (e.g. `340/535`, slack `0.0001`) enter only through the 72 earlier ones. **What R3 means here:** the certificate was regenerated in 109 of 48438 nodes; it does **not** mean that the other 48329 were redone, that the proof of the Proposition was accepted on merit, nor that (E) holds for the round of 2026-12-03/05. If the `revisor-critico` does not accept the Proposition, Higham's H1 returns as the condition in force and the proposed rigor does not change by this amendment. |
| `modo_sustentacao` | `evidencia_computacional`, `argumento_teorico`, `referencia_secundaria` | `demonstracao_formal` forbidden without a complete `formal.prova`; `referencia_primaria` omitted: the only source read for a backward-error theorem is a lecture note, and the own argument is a draft. |
| `originalidade` | `nao_avaliada` | only a human decision. The zero hits of `T-321` is not absence; Krpan & Povh already have the method of peeling by theta `[relato: lab, fronteira.md; LIDO — texto completo pelo lab, não por este ator]`. |

## Limitations

- **The Proposition was not judged.** A draft proof (R1), checked by rereading in `T-324` and `RC-T-324` (no false inequality found) and by an exact test at `n ≤ 7` and the complete graph. Merit belongs to the `revisor-critico` of this task; before that, this amendment is a proposal.
- **(E) was only checked in today's environment.** Node v26.7.0 and CPU i5-13420H are those of `T-324` and `T-325`; the TSV does not record Node, CPU nor threads of the round. It is recommended to record the Node version and CPU in the `.meta.md` of rounds that feed a certificate (`RC-T-324`, Opportunities) [juízo].
- **Code of the time.** Outside git for the lines before the commit of 2026-12-03 21:02; their number is **size not measured by the executor**; a tracked source exists outside the bundle (`RC-T-325` finding 2: mtime indication, 106 initial lines, to be confirmed). The re-execution covers the 8 theta of the first 96 lines (all re-executed) and does not assert identity of code.
- **Reinforcement of H2 (structure of `Ã` and provenance of the `true`).** `Ã` finite and `M_ii = M_ij = 1` rest on code reading and on 31 nodes of `T-320`; `T-325` did not check them in the re-executed nodes. The certificate was regenerated in 109 of 48438 nodes (`0.2250 %`); 44 of 44 and 72 of 72 **are not a rate**: the sample has nodes of larger `m`, smaller slack and dense era on purpose.
- **H2 is code reading** for most nodes (the TSV does not store `M` nor the Cholesky result, only the label). **H3 by count**, without an official `sha256` of the `.clq`.
- **A posteriori bound in 39 nodes** (31 + 8); the computation of `B` holds by the Proposition and is conditional on H1-a, H1-b and H2.
- (C) is consistency in random matrices `m ≤ 60`; it does not cover `m ≈ 800` nor the exact structure of the nodes.
- No underflow/overflow: the Proposition treats `μ` and the finiteness of `Ã`; underflow/overflow was **not** measured in the real nodes.
- **Higham, Rump–Jeannerod 2014, Higham 1990, Demmel 1989 and Rump 2006 (partial)**: literature gap `OP-1066` (`sem_desfecho`), not closed. The absence of these sources is **not** asserted; only that they were not opened.
- **Precedence.** `T-321`: zero for its 16 queries and roots; the control only covers title/abstract; the absence of a published ceiling ≤ 114 **is not established**.
- `rodada-alvo115.log` is not in a commit (`.gitignore:24`); wall-clock time and `CONFIG` of the resumptions are `[relato: relatório]`.
- Authorship: the hypothesis (ω ≤ 114 as delta), the tree and the certified theta are Guilherme Farias Lima's; the agent organized, measured and documented.

## Provenance and reproduction

- **Environment:** Node v26.7.0, Windows 10.0.26300, Intel Core i5-13420H (12 logical); no external dependencies and no network.
- **Commands (T-325), from the task's `outbox/` folder, `LAB=<lab folder>`:** `JA72=tabelas/ja72.json node codigo/amostrar.js > tabelas/amostra.tsv`; `node codigo/rodar-amostra.js tabelas/amostra.tsv tabelas/reexec.saida.txt 10`; `node codigo/resumir.js tabelas/amostra.tsv tabelas/reexec.saida.txt`; `node codigo/recalcular-B-tsv.js`. Digests (`sha256`, LF) are in `resultado.md` §7.
- **Inherited, not redone by T-325:** `T-320`, `T-321`, `T-322` (`cota-refeita.js`), `T-324` (`teste-exato.js`, `controle-ieee.js`, `hipotese-finito.js`), opinions `RC-T-320`, `RC-T-321`, `RC-T-324`, and `arvore-c1000-2026-12-03.md`.
- **Amendment applied** on 2026-12-09 by `sub-integ-x` (`FLUXO.md` §12 and §9); commands and outputs in the history `evidencia.log.md`, entry of `correcao`.
