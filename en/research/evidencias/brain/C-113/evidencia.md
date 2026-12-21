---
id: EVD-A-BRAIN-C-113
tipo_documento: evidencia.dossie
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-11-26
atualizado_em: 2026-11-26
alvo: "[[research/evidencias/brain/C-113/evidencia.md#^A-BRAIN-C-113]]"
tipo_enunciado: afirmacao_condicional
estado_epistemico: apoiado
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - argumento_teorico
  - referencia_primaria
  - evidencia_computacional
origem_claim: nativa
tarefa_origem: T-301
parecer_merito: RC-T-301
conformidade_evento: research/tarefas/T-301/eventos/000009-tarefa-transicao.md
ator_executor: cientista-t301
ator_critico: critico-t301
ator_criacao: integrador-t301
rascunho_sha256: 7471995022f6ade12cf66c0398fdee2d1d0260d6c0ebcc0cbba0d6e099ff7854
relacoes:
  apoia:
    - "[[research/evidencias/brain/C-113/evidencia.md#^A-BRAIN-C-113]]"
---

# C-113 — closed form of the Kummer noise of P-007 (native dossier, rigor R3 as a conditional statement)

*(English translation of `research/evidencias/brain/C-113/evidencia.md`. The Portuguese original is the dossier of record and the one the validator reads; front-matter values, ids, commands, file names and digests are unchanged. Decimal commas of the original are written as points.)*

> [!afirmacao] A-BRAIN-C-113 — afirmacao_condicional
> **Closed form of the Kummer noise (conditional on Sander, Crelle 430, Theorem 3):** for `θ_1, …, θ_k` rational in `(0,1)` summing to 1, `C(N) → (k−1)/2 − ζ(1/2)(Σ_j √θ_j − 1)` as `N → ∞` in `Mℤ`, a limit without a rate
> Evidence: [[research/evidencias/brain/C-113/evidencia.md]]
^A-BRAIN-C-113

> **Origin.** Dossier created by the rite of `research/governanca/protocolos/claim-nativo.md` from the accepted candidate of `T-301` (`research/tarefas/T-301/outbox/evidencia.md`, revision R3 of `EVD-RASCUNHO-T-299`). It has no `legado_id` nor a line in `propriedade.md` (`claim-nativo.md` §3). The edits made at creation are in the section "Creation by the native claim rite", at the end of "Provenance and reproduction".
>
> **Changes relative to `EVD-RASCUNHO-T-299`:** numerical reproduction (4 scales, 7 configurations) added; gap L1 treated (no erratum found, partial); corrections of `RC-T-299` applied (`N^(1/2−c/64)`, no "three independent actors", coherent `tipo_enunciado`, P1 out, `Node` in the environment, sweep of blockers); the native claim rite now exists and was read.

## Target statement

Let `k ≥ 2` and `θ_1, …, θ_k` rational in `(0,1)` with `Σ θ_j = 1`; let `M` be the smallest positive integer with `Mθ_j ∈ ℤ` for all `j`; for `N ∈ Mℤ_{>0}` let `x_j = θ_j N` and

`C(N) := N^(−1/2) · Σ_{p ≤ √N, p prime} v_p( N! / (x_1! ⋯ x_k!) ) · ln p`.

Then, as `N → ∞` in `Mℤ`,

`C(N) → (k−1)/2 − ζ(1/2) · ( Σ_j √θ_j − 1 )`.

Conditional on: (a) Sander, J. reine angew. Math. 430 (1992), Theorem 3, **taken as published**, with the uniformity in `σ` **read from the proof** (not stated) by readers named in `prova.md` §4; (b) the prime number theorem and the textbook results of `prova.md` §4. The `δ` of `H(x) = O(N^(1/2−δ))` is **non-effective**: the statement is a limit, without a rate.

## Scope

Fixed rational `θ_j`; `N` a multiple of `M`; a limit, without a rate. It does not cover irrational `θ_j`, nor the identity of quantities with that of `C-091` (`ln A_n/√(2n)`; `OP-1000`), nor originality. Particular cases: `k = 2`, `θ = (1/2,1/2)` gives `1/2 + η(1/2) = 1.1048986`; central with `k` equal parts gives `(k−1)/2 − ζ(1/2)(√k − 1)`.

## Evidence

1. **Demonstration (draft, with black boxes):** `research/tarefas/T-301/outbox/prova.md` (revision of `PROVA-T-299`), a chain of 7 steps, each with a source. Pieces: Theorem A, reduction and Cor. A1/A2 (`RES-T-288` §3–4, opinion `RC-T-288`); H1\* by Sander Theorem 3 (`RES-T-298` §5, opinion `RC-T-298`, with the three corrections); composition revised by `RC-T-299` (six minors, no blocking), whose corrections enter `prova.md`.
2. **Primary source read:** Sander, Crelle 430, pp. 2, 13 to 16, by the readers and pages of `prova.md` §4 `[LIDO — por RC-T-298 pp. 13–16, executor de T-299 pp. 14–16, RC-T-299 pp. 2, 13–16; sha256 do PDF d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6; esta tarefa NÃO releu]`. Lemmas 1–8, Theorem 2 and Karatsuba: black box.
3. **New numerical reproduction (T-301):** `research/tarefas/T-301/outbox/codigo/reproduzir-forma.js`, output in `tabelas/reproduzir-forma.saida.txt` and aggregate `tabelas/resumo-por-escala.tsv`; `v_p` by Kummer digits (independent of the `g` of `T-288`/`T-299`). 7 configurations (`θ = 1/2, 2/5, 3/7, 4/9`; `k = 3` `1:3:5`; `k = 4` `5:7:11:13`; `k = 5` central), 4 scales (`N ≈ 10^10, 10^12, 10^14, 10^15`), 3 `N` per scale, 84 points. Pre-registration frozen before measuring (`bundle/instrucoes.md`). Pre-registered result: at `N ≥ 10^13` (42 points), `max |C/pred − 1| = 0.115 %` against the threshold of `0.300 %`; kill clauses (a) and (b): did not fire. Detail, with the table per configuration and scale, in `research/tarefas/T-301/outbox/resultado.md` §2.
4. **Inherited numerical check (not redone):** `RES-T-288` §6, 18 cases, `N` from `10^8` to `7.9·10^15`; reproduced with an independent counter in 6 new cases by `RC-T-288`. The two implementations (g and Kummer) coincide in the printed digits in 4 cases compared by `grep` (`resultado.md` §2).
5. **Exact algebraic check of the chain (T-299):** `research/tarefas/T-299/outbox/codigo/verificar-cadeia.js`; only P2 and P3 measure anything; P1 was tautological and **is not cited** as evidence (`RC-T-299` finding 3). It does not exercise Sander.
6. **Erratum search:** no erratum, corrigendum or corrective citation found in the open sources consulted (`resultado.md` §3); **partial** absence: of the 11 citing works from OpenAlex, 5 closed and 5 open **not obtained in extractable form** (the critic's attempt: `HTTP 403`, empty page, image PDF without text); the gap is `OP-1009`.

## Controls and ground truth

`reproduzir-forma.js`, header of the output (failing aborts the program): `π(10^6) = 78498` and `π(10^7) = 664579`; `ζ(1/2)` and `ζ(2)`; `v_p` Kummer = exact `BigInt` in 138 pairs; Kummer = Legendre-by-`g` in 16812 pairs (`N ~ 10^9`); `C(75)` by `BigInt` = by Kummer; `lim(1/2,1/2) = 1.1048986434`. **The anchoring exercises the sieve, `ζ`, `v_p` and the prediction at `θ = 1/2`; it does not exercise Sander's bound nor Theorem A (OP-447).**

**Power control, with the real reach (`RC-T-301` finding 5):** rival predictions tested on the same lines of `N ≥ 10^14` (38 lines with exact `N ≥ 1e14`), criterion `|C/prev − 1| > 0.5 %`: tested form `0/38` rejected; without the term `(k−1)/2`, `38/38` (largest deviation `110.366 %`); with `Σθ_j` in place of `Σ√θ_j` (`c_2 = 0`), `38/38` (`120.561 %`); `lim` without the tail `i ≥ 3`, `0/38` (largest deviation `0.235 %`). Rivals (a) and (b) are **coarse**: any prediction wrong by an order of magnitude rejects them, and the test measures no sharpness with them. The only fine rival is `lim` without the tail, and it is **not separated** at `N ≥ 10^14` (`0/38`, below the rejection criterion of `0.5 %` and the acceptance threshold of `0.3 %`); at `10^12` it rejects `9/21` and at `10^10` `21/21`, as the pre-registration foresaw. **The real sensitivity of the numerics is that of the threshold, `0.3 %` of `C`**: it does not distinguish `lim` from `lim + O(10^(−3))`, and the observed residual, `0.115 %` of `C`, is of the same order. Null control of the distribution of `{N/p}`: `RES-T-288` §4.4 (compatible, proves nothing). Statistical dependence control (shuffle, jitter, binning) **does not apply**: the quantity is an exact deterministic sum, with no dependence estimator.

## Expected and obtained result

Expected (pre-registration): `|C/pred − 1| ≤ 0.3 %` at `N ≥ 10^13`, with no death (a) nor (b). Obtained: `max |C/pred − 1| = 0.115 %`; `estado_execucao: passou`; the task's kill criterion **did not fire** in either clause (numerical and erratum). **Declared anomaly:** at `N ≈ 10^10`, `11` of the `21` lines have `|C/pred − 1| > 0.5 %` (up to `0.679 %`); outside the pre-registered range. **Not explained.** The hypothesis that it is of order `N^(−1/4)` does not hold: `pred` already includes `c_4 N^(−1/4)` and all the `i ≥ 3` (function `cauda` of `reproduzir-forma.js`). What stays outside `pred` are the errors `o(N^(1/i))` of each term `S_i`, not summed, and the fluctuation of `H`; it is compatible with that, and is not demonstrated. The error falls from `0.679` to `0.196`, `0.115` and `0.04 %` (maxima per scale, `RC-T-301`). For this task, `passou` is an execution state; it is not a theorem, confirmed claim nor publication.

## Proposed classification (justified against `research/taxonomia/`)

| axis | proposal | justification |
|---|---|---|
| `tipo_enunciado` | `afirmacao_condicional` | "conclusion dependent on named hypotheses" (`enunciados.md`): depends on a published theorem as a black box, with uniformity read. `teorema` requires a complete valid proof and traceability to `formal.prova`, which does not exist (`prova.md` is `formal.rascunho_demonstracao`). `limite` would also be valid (it describes the statement) but hides the dependency |
| `estado_epistemico` | `apoiado` | there is a revised deduction (`RC-T-298`, `RC-T-299`) and numerical reproduction; `confirmado_no_escopo` stays out because the proof is conditional and `δ` is not effective |
| `rigor` | **`R3`** | `revisor-integrador.md` §5: "R3 requires reproduction: 2+ scales, or 3+ configurations, or an independent alternative method, or 5+ data points". Met: 4 scales, 7 configurations, 84 points. **What R3 means here:** a conditional deduction revised without blocking (`RC-T-298`, `RC-T-299`) plus the numerical reproduction of the **consequence** of the deduction to `0.115 %` of `C` at `N ≤ 10^15`; it does **not** mean "limit verified numerically", nor that gap L1 is closed, nor that the numerics test the hypothesis the deduction depends on (Sander's bound). The reproduction is the condition that §5 requires; what supports the statement is the conditional deduction, and `confirmado_no_escopo` remains out. **An independent alternative method does not count** (the LWY route remains conditional on preprint v1 and on parts read, `resultado.md` §5.1) and R3 **does not rest on it**. The merit opinion `RC-T-301` (an actor distinct from the executor) judged R3 sustainable by the letter of §5 with the text fixes that go in here. If anyone demands L1 closed or an independent alternative method, the rigor falls to R2, and that is not in the text of §5 |
| `modo_sustentacao` | `argumento_teorico`, `referencia_primaria`, `evidencia_computacional` | `demonstracao_formal` and `demonstra` forbidden without a complete `formal.prova` (`relacoes.md`); Sander is a primary source; the reproduction is computational |
| `originalidade` | `nao_avaliada` | only a human decision after a search; the `1/2` and the general form were not found, but that is "zero hits" and not absence (`RES-T-291`). The `η(1/2)` of `θ = 1/2` is Sárközy's (1985, via Sander, Mathematika 39) |

## Limitations

- Black boxes: Lemmas 1–8 and Theorem 2 of Sander via Karatsuba [8] (and Titchmarsh, Vaughan, Davenport); Mathematika 39, Lemma 1; PNT, Chebyshev, formula for `ζ`, Legendre, Abel (`prova.md` §4).
- Dependence on reading: uniformity in `σ` of the `O(·)` of Theorem 3. Basis: `RC-T-298` (pp. 13–16), executor of `T-299` (pp. 14–16), `RC-T-299` (pp. 2, 13–16). **They are not three independent actors** (`RC-T-299` finding 2).
- L1 (erratum): no erratum found in the open sources (Crossref, OpenAlex, zbMATH API, arXiv); 619 items of Crelle from 1992 to 1996 enumerated in Crossref, 59 without a title; MathSciNet and zbMATH HTML inaccessible. Of the 11 citing works from OpenAlex, **10 were not read in the body**: 5 closed and 5 open **not obtained in extractable form** (the critic's attempt: `HTTP 403`, empty page, image PDF without text), and the only open arXiv was read. Partial absence, **not established**; a non-extractable PDF is a literature gap, not a licence (`AGENTS.md` §2.11). Gap recorded in `OP-1009`.
- **L1, dated note of 2026-11-27** (`T-303`, executor `cientista-t303`; merit opinion `RC-T-303`, `critico-t303`, no blocking, finding 1 `maior` of scope; applied by the `revisor-integrador` `integrador-t303`; it does not alter the text of L1 above nor any grade, and the count "10 not read" of it is **replaced** by the one below). Of the 13 citing works of Sander 1992 listed (OpenAlex 11, plus 2 from Semantic Scholar; Crossref and OpenCitations return zero), **5 works were read in the body** (`[LIDO - texto completo]`, Theorem 3 checked by image in `c430.pdf` p. 14), but only **4 of them cite Sander 1992 in the text**: the arXiv preprint 2004.05376 v1 (Sanna) does not cite it (`grep -c -E "Sander|Sárk|Sark"` = `0`; the attribution comes only from Semantic Scholar and the published version was not obtained). Among the 4 that cite: **2 restate Theorem 3 without restricting it** (Sander, Mathematika 39, Lemma 1, and Granville 1999, author's preprint, Lemma 2, `J=1` and `J=2`), of which only Granville is a third party, and by OCR; **1 uses another result** of Sander 1992 (Sander, Math. Proc. Cambridge 1993, estimate of exponential sums, not Theorem 3); **1 only mentions** the article in a list (arXiv 2606.29062). None of the 5 corrects, restricts or contests Theorem 3 in the range `J=1`, `P=⌊√N⌋`, `x ≥ θ0 N`, but this is **acceptance by restatement, not verification**, and it is the expected result also if there were an undetected defect. **8 were not read**: 3 open-access ones blocked by captcha (Kolesnik 2001, Erdős–Kolesnik 1999, Acta Math. 174, 1995; `OP-1014`) and 5 closed by the OpenAlex flag (Granville–Ramaré 1996, Monthly 1995, *Divisibility*, Math. Programming 1995, IJNT 2007; for Granville–Ramaré only two routes were tried). Source: `research/tarefas/T-303/outbox/resultado.md` §4 and §7, `tabelas/citantes.tsv`, `tabelas/trechos.tsv`, `codigo/varrer-citacoes.sh` (GNU grep 3.0, `-E`). Partial absence, not established.
- L2: Sárközy 1985 in the original not read (only the credit for `η(1/2)`). L3 (composition without independent review) was covered by `RC-T-299` for the chain of T-299, and the reproduction, the erratum and the corrections of T-301 were covered by `RC-T-301`, by an actor distinct from the executor; the six minors of `RC-T-299` entered `prova.md`.
- `δ` and `c` not explicit; no rate. Theorem 3 has no explicit constant and is not testable at `N ≤ 8·10^15`. The numerics measure slow convergence (`C − lim ≈ 2e−3` at `10^15`) and do not separate `lim` from `lim + O(N^(−1/4))` at that scale; the real sensitivity is that of the threshold (see "Controls and ground truth").
- The count `42` against `38` (acceptance threshold over `N ≥ 10^13`, `42` lines; death (a) and table C over exact `N ≥ 10^14`, `38` lines) is declared and does not change the verdict (`RC-T-301` finding 6).
- Irrational `θ_j` and identity with `C-091` (`OP-1000`) out of scope.
- **Identity with `C-091`, dated note of 2026-11-27** (`T-306`, executor `executor-t306`; merit opinion `RC-T-306`, `critico-t306`, no blocking, `maior` findings 1 and 2 of scope; applied by the `revisor-integrador` `integrador-t306`; it does not alter the previous item, statement, `estado_epistemico`, `rigor` nor provenance fields). At `θ = (1/2, 1/2)` and `N = 2n`, `ln A_n = √N · C(N)` **exactly**, for all `n ≥ 1`: by Legendre `v_p(N!/(n!)²) = v_p(C(2n,n))`, and the sets `p ≤ √(2n)` and `p ≤ √N` coincide (`research/tarefas/T-306/outbox/prova.md`); it is an identity of definition, and `ln A_n/√(2n) = C(N)`. The definition of `A_n` used is that of the script `06_central_binomial_factorization.py` cited by `P-012` and `C-091`, with `sha256` 9d157ebe2a55e96a5b6ea133bb67350f47368957e4efbbf874b3d826f5777e46, checked by git before the deletion of `legacy/` (`git show 329f324e^:legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/06_central_binomial_factorization.py | sha256sum`, equal to that of `sha256sum research/tarefas/T-144/outbox/codigo/06_central_binomial_factorization.py`, both run by the integrator; `RC-T-306` finding 1); the legacy preprint in `artigos/` repeats the definition (the critic's reading, not reread by the integrator). Measurement: `ln A_n − √N · C(N) = 0` at 11 scales, `n = 1e3` to `4e15`, by three routes of `v_p` in integers (`node research/tarefas/T-306/outbox/codigo/t306-medicao.js`, output `sha256` 62343d09183b7547405fdd6225569fbf7cef21471ff1aac016c52fadf7c023dc, re-executed by the integrator with equal `sha256`). It **neither proves nor refutes** `C(N) → C_inf`: the conditionality of this dossier passes whole to `ln A_n/√(2n)`. Out of scope remain irrational `θ_j` and `k > 2`. Source: `research/tarefas/T-306/outbox/resultado.md` §§1–3, read with `RC-T-306` (which replaces the provenance caveat of §1 and §7).
- **The LWY route is not an independent alternative method** (`resultado.md` §5.1): `T-290` conditional on preprint v1; `T-292` and `T-295` failed by kill criterion; Ma–Wu, published LWY, Vaughan in the original and Graham–Kolesnik A.6 not read (`OP-985`).
- Authorship: the form and hypothesis are Guilherme Farias Lima's; external credit to J. W. Sander (H1\*, Crelle 430, Theorem 3) and to A. Sárközy (`η(1/2)`, 1985, via Sander, Mathematika 39).
- **Blockers (condition 2):** `node research/ferramentas/revisao-critica.js bloqueios` (Node v26.7.0) on 2026-11-26: `25 entidade(s) bloqueada(s)`; none matches `T-288`, `T-290`, `T-291`, `T-298`, `T-299`, `T-301`, `OP-981`, `C-091` (`grep -c -E` = `0`, GNU grep 3.0); positive control: `T-155` and `T-160` appear in the output. Repeated by the integrator at the moment of creation (creation section, below).

## Provenance and reproduction

- **Environment:** Node v26.7.0; GNU grep 3.0; Windows 11; no external dependencies; no network in the program.
- **Command:** `node research/tarefas/T-301/outbox/codigo/reproduzir-forma.js > research/tarefas/T-301/outbox/tabelas/reproduzir-forma.saida.txt` (inputs: none beyond the code; deterministic, no seed, **except the last line `tempo`**, which is wall time and is not a criterion; CPU use not measured). `estado_execucao: passou`.
- **Digests (sha256, LF bytes, no CR checked):** code `ae3dff346218fe19ac3cbbc606b15041d1780328d707c37f4bc175696cdace45` (final; measured version `5b27d5a4d1f58bd93c5b02b29007f530bd3e4be8ce6dec322f333f45747c0f90`, same output except the line `tempo`, see `resultado.md` §6). **Output, without the line `tempo`:** `grep -v '^tempo' research/tarefas/T-301/outbox/tabelas/reproduzir-forma.saida.txt | sha256sum` = `95bcd31570a1c0c6c1902ea46c26c36cbd389a76e96cdd4980dce16afa747f22`, reproduced by the critic and by the integrator in executions with different `tempo` (`24.066 s` and `17.614 s`, against `10.271 s` at delivery). The digest of the whole delivery file (`be50d37d833f49cd49f262aa467d093246b79b8950991f85531906b1f9a96232`) includes the line `tempo` and **is not reproducible** by whoever re-executes. Aggregate: `node research/tarefas/T-301/outbox/codigo/resumir-saida.js research/tarefas/T-301/outbox/tabelas/reproduzir-forma.saida.txt > research/tarefas/T-301/outbox/tabelas/resumo-por-escala.tsv` (sha256 `f184f33e2a57a27f56ebc62ab8fe76c5eb87deab1b119080b768d5e32abbe722`).
- **Inherited:** `node research/tarefas/T-288/outbox/codigo/ruido-kummer-componentes.js` (`RES-T-288` §10); `node research/tarefas/T-299/outbox/codigo/verificar-cadeia.js` (code `ced98bc43cc74919a5a045b2f78d08a7544621215e545a155d6cdc9127a6637a`, output `f0f5896a37b7a3241dd6ce768360300119f5c4237817a0613ee515e80a4c7c33`, re-executed by `RC-T-299` and by the integrator of T-299); `node research/tarefas/T-298/outbox/codigo/sander-conversao.js`.
- **External sources (data):** Sander, Crelle 430, `c430.pdf` sha256 `d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6`; Mathematika 39, `m39.pdf` sha256 `c76ca473947522e16524f5647e55bb1a2362a86130f4dcdb39c789e7fb5b0df8` (checked by `sha256sum` in T-299; in this task the PDF was not reopened). Erratum queries: `resultado.md` §3 (open APIs of Crossref, OpenAlex and zbMATH; no paywall circumvented).
- `tarefa_id: T-301`; execution author `cientista-t301`; merit opinion `RC-T-301` (`critico-t301`, severity minor, no blocking); earlier opinion on the chain: `RC-T-299`.

### Creation by the native claim rite

Created (second act of creation, after the undo caused by OP-1011; the first act was undone on 2026-11-26) on 2026-11-26 by `integrador-t301` (`claim-nativo.md` §6), in an act after the acceptance of `T-301` (`research/tarefas/T-301/eventos/000009-tarefa-transicao.md`, `concluida`). `rascunho_sha256` is that of `outbox/evidencia.md` before the edits. Conditions of `AGENTS.md` §2.5, rechecked at the moment:

1. **Regenerable artifact:** `reproduzir-forma.js` re-executed (Node v26.7.0): `grep -v '^tempo' <output> | sha256sum` = `95bcd315…7f22`; code `ae3dff34…ce45`; `estado_execucao: passou`.
2. **No open blocking:** `node research/ferramentas/revisao-critica.js bloqueios` = `25 entidade(s) bloqueada(s)`; none against `T-288`, `T-290`, `T-291`, `T-298`, `T-299`, `T-301`, `OP-981`, `C-091` (`grep -c -E` = `0`); positive control `T-155` and `T-160`.
3. **Merit opinion:** `RC-T-301`, `alvo_entidade: T-301`, `critico-t301` distinct from `cientista-t301`; no `maior` or `bloqueante` finding.
4. **Conformance:** `integrador-t301`, distinct from both; `tarefas.js verify` = `status concluida`, `events 9`.

Edits made at creation (`claim-nativo.md` §7), each dictated by a finding of `RC-T-301`: A1 (sentence of what R3 means, in the `rigor` line of the classification), A2 (L1: 5 closed, 5 open not obtained; `OP-1009`), A3 (digest of the output without the line `tempo`, with the command), A4 (L3 revised by a distinct actor), A5 (power control with the real reach; explanation of `10^10` corrected). A6 (`42` against `38`) entered as a limitation without changing a number. Mechanical: template header, title, `[!afirmacao]` block, origin note. Statement, scope, numbers, `tipo_enunciado`, `estado_epistemico`, `rigor`, `originalidade` and `modo_sustentacao` **were not altered**.
