---
id: EVD-A-BRAIN-C-091
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-11-27
alvo: "[[research/evidencias/brain/C-091/evidencia.md#^A-BRAIN-C-091]]"
tipo_enunciado: identidade
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - argumento_teorico
  - evidencia_computacional
legado_id: C-091
legado_status: CONFIRMED
legado_claim_sha256: d71ea8cca40543f4abe6bd0cfd821d4cee8e846658671b8e8b13e4e7411a00fa
legado_evidencia_sha256: c596e03ab12fcf1c3ccd04e0990107c24d7ab62f938346347caa67042248ba96
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Prepared dossier — C-091

*(English translation of `research/evidencias/brain/C-091/evidencia.md`. The Portuguese original is the dossier of record and the one the validator reads; front matter, ids, file names, commands and digests are unchanged. Decimal commas of the original are written as points. References such as "line 29" point to the Portuguese original.)*

> [!afirmacao] A-BRAIN-C-091 — identidade
> Bipartite Factorization of the Central Binomial Coefficient $\binom{2n}{n} = A_n B_n$; exact noise $C = \tfrac12+\eta(\tfrac12) = (1-\sqrt2)\zeta(\tfrac12) = 1.1048986$
> Evidence: [[research/evidencias/brain/C-091/evidencia.md]]
^A-BRAIN-C-091

## Legacy state

- Status: CONFIRMED
- Scope: F-08
- Date: 30/May

## Evidence recorded in the legacy

`06_central_binomial_factorization.py`. **Exact (analytic)** constant. ⚠️ Numerical $\ln A_n/\sqrt{2n}\approx 1.14$ (n≤3M) converges **slowly** — 1/ln extrapolation brackets 1.1049 (lab `p007_lei_parabolica_r3`); numerical confirmation only to ~4%. Reconciled with P-007 (same quantity)

## Limitations

Equivalent in phase `preparada`: it is not authoritative and does not alter the legacy claim. Classification and equivalence require review by the revisor-integrador.

## Dated note 2026-11-23 — analytic source of the constant (T-288)

`T-288`, origin `OP-981`, opinion `RC-T-288` (no blocking). It does not touch the statement of C-091, nor
`estado_epistemico`, `rigor` or `legado_*`: it records only where the constant may come from and what is and
is not proved. The writing defect of the statement (below) stays with `OP-982`.

- The form `C_inf(θ) = (k−1)/2 − ζ(1/2)(Σ_j √θ_j − 1)`, at `k = 2`, `θ = 1/2`, gives `1/2 − ζ(1/2)(√2 − 1) = 1/2 + η(1/2)`, which is the first equality of the statement of this dossier. The second equality of the statement, read literally (`= (1−√2)ζ(1/2)`), omits the `1/2`: `(1−√2)ζ(1/2) = 0.60490`, the `c_2` of `binom 1/2` in table A of `T-288` (`tabelas/ruido-kummer-componentes.saida.txt`), and not `1.1048986`; the value `1.1048986 = 1/2 + 0.60490` is right (`telescopagem.js`, line k = 2: form `1.10490`). See `OP-982`.
- The term `i = 2` of the noise (`p² ≤ N`) is **proved** (Theorem A of `RES-T-288`); the term `i = 1` depends on hypothesis H1 (`S_1(N)/√N → (k−1)/2`, for which equidistribution of `N/p` modulo `m` over primes `p ≤ √N` suffices, **open**). Hence the "analytic source" of the constant `1.1048986` is **conditional on H1**. Reading the dossier, it brings no derivation of the constant; this note does not complete it.
- Independent numerics at `N` up to `7.9e15`: `C(N) = 1.10585` (`N = 7943282347242822`) against `1.10490` (limit) and `1.10625` (limit plus terms `i ≥ 3`, these heuristic); the error against the corrected prediction is `−0.04 %` and against the limit `+0.09 %` at that scale (`node research/tarefas/T-288/outbox/codigo/ruido-kummer-componentes.js`, table A, line `binom 1/2`). This improves the numerical confirmation of `~4 %` recorded above (in that dossier, from `n ≤ 3M`). The criterion `|C/pred − 1| ≤ 0.3 %` of `T-288` is descriptive, not pre-registered (`RC-T-288`, finding 1).
- Depth of the literature: precedence of the constant is **not** established (`RES-T-288` section 5; `T-291`).

Update `T-290` (2026-11-23), origin `OP-981`, opinion `RC-T-290` (no blocking). Same restrictions: it does not touch the statement, `estado_epistemico`, `rigor` nor `legado_*`.

- The item above "the term `i = 1` depends on H1, open" changes grade, not merit: `RES-T-290` covers H1* by citing Proposition 4.1, eq. (4.3), of Liu–Wu–Yang (arXiv 2105.10844 v1), with final exponent `6/13`. The analytic source of the constant `1.1048986` of `θ = 1/2` becomes **conditional on Proposition 4.1 of LWY** (preprint v1, type I term delegated to Ma–Wu eq. (5.16), not read) **and** on Theorem A of `RES-T-288`: it holds unconditionally **if** that proposition is right. H1 remains a hypothesis until the verification, which is `T-292`.
- A compatible numerical check, not independent of the executor's sieve, up to `x = 8e15` (`RES-T-290` §6); the `4.11σ` anomaly was explained by measurement in `RC-T-290`. The command the integrator ran was `node research/tarefas/T-290/outbox/codigo/expoentes-prop41.js` (output equal to the one stored in `tabelas/`).
- This dossier remains without promotion to claim; the rigor stays as the dossier declares.

Update `T-293` (2026-11-23), opinion `RC-T-293` (no blocking). Same restrictions: it does not touch the statement, `estado_epistemico`, `rigor` nor `legado_*`.

- The condition "conditional on Proposition 4.1 of LWY" of the `T-290` note remains **without promotion**. `RES-T-293` closed the separation by Perron (cost `2F ≈ 1.2·ln x`, error `≪ x^(−1/2+ε)`, clause 1 of the kill criterion not fired) and replaced the Fouvry–Iwaniec count by a direct proof **only for `α = β = 1`**, which is what the derivation uses. **The Perron and Fouvry–Iwaniec pending item is closed; the reading of Vaaler and of van der Corput in the original remains open** (`OP-985`): no original was read (HTTP 403 at Vaaler, reproduced by the integrator; Graham–Kolesnik is a book), the statements come from secondary sources and clause 2 of the kill criterion could not fire without reading. The analytic source of the constant `1.1048986` of `θ = 1/2` depends on that derivation and on Theorem A of `RES-T-288`. The dossier remains without promotion to claim; the rigor stays as the dossier declares.


Update `T-294` (2026-11-23), opinion `RC-T-294` (no blocking). Same restrictions: it does not touch the statement, `estado_epistemico`, `rigor` nor `legado_*`.

- The condition "conditional on Proposition 4.1 of LWY" remains **without promotion**. `RES-T-294` read **in the original** Vaaler (Theorem 18; `[LIDO — p. 192 e 206–212]`) and Graham–Kolesnik (Theorems 2.1 and 2.2; `[LIDO — págs. 6–9]`): the statement of Vaaler matches the one used; the position of `α` in the second-derivative test is closed, and the constant is absolute **by the executor's derivation** (`C = 10`, redone by the critic), with the convention `≪` of chapter 1 **not read**. The text of `RES-T-292` §4.2 (type I) and §4.3 (type II, real `N`) has two slips of application, non-integer endpoints and `λ₂ = 0.25`, with a written fix (`⌊·⌋`, identity; `0.249625`) **without changing** `11/24` nor `3/7`; the sums satisfy the theorem. **The pending reading of Vaaler and of van der Corput (Theorem 2.2) is closed; still open are** Theorem A.6 of the book (not read), Ma–Wu and the published LWY (`OP-985`), and Vaughan's identity with the classification into types I and II (reading; `T-295`). The analytic source of the constant `1.1048986` of `θ = 1/2` depends on that derivation and on Theorem A of `RES-T-288`. The dossier remains without promotion to claim; the rigor stays as the dossier declares.

Update `T-296` (2026-11-23), basis `RES-T-296`, opinion `RC-T-296` (minor, no blocking). Same restrictions: it does not touch the statement, `estado_epistemico`, `rigor` nor `legado_*`.

- The condition "conditional on Proposition 4.1 of LWY" remains **without promotion**. `T-295` (closed `falhou` by kill criterion, by the task's wording) had reproduced Vaughan's identity of the own proof of `RES-T-292` §4.1; `RC-T-295` finding 2 pointed out that the bounds `|c(r)| ≤ log r` and `|β(e)| ≤ log e` and the rearrangement by coefficient had no command. `RES-T-296` checked them by **exact enumeration** (`D` from `27` to `3000` all and five more values up to `10^6`; `6739839` values of `n`; `0` violations; five mutation controls fail, of value and not of domain) and by a **short proof of one to five lines**, by the executor and redone line by line by the `revisor-critico` in `RC-T-296`, with no merit finding. The bound `|c(r)| ≤ log r` is tight at `r` prime `≤ V`, not at a prime above `V` (`RC-T-296` finding 1). The kill criterion did not fire (execution state `passou`).
- **Still without a command or without reading in the original:** the comparison with Vaughan 1980 (formula (3)); the sum bounds of `RES-T-292` §§4.2–4.3 and the exponents `11/24` and `3/7` (given the bounds); Theorem A.6 of Graham–Kolesnik; Ma–Wu and the published LWY (`OP-985`). Nothing here is a theorem; H1\* remains a **hypothesis**.

Update `T-291` (2026-11-24), basis `RES-T-291`, opinion `RC-T-291` (major, no blocking). Same restrictions: it does not touch the statement, `estado_epistemico`, `rigor`, `originalidade` nor `legado_*`.

- **Term `η(1/2)`: known, with credit.** Sárközy's theorem (J. Number Theory 20, 1985), stated by Sander (Mathematika 39, 1992, §1 and Theorem 1, pp. 25–26) `[LIDO pelo crítico — §1 e Teorema 1]`: the largest square dividing `C(2n,n)` is `s(n)²` with `ln s(n) ∼ (√2/2 − 1)ζ(1/2)√n`, that is, `ln(largest square) = η(1/2)·√N`, `N = 2n`. Sárközy in the original was **not read**. For that term the dossier ceases to be "without an analytic source"; the own numerical check (`node research/tarefas/T-291/outbox/codigo/sarkozy-conferencia.js`, error `0.39 %` at `N ≈ 1.6e14`, pre-registered threshold of `1.0 %` not met at `N ≈ 1.4e12`) is R1 and is not the basis of the identification.
- **Not found (this is not "unpublished"):** the `1/2` (`S_sf/√N`, measured `0.49992`), the whole sum `C = 1/2 + η(1/2) = 1.1048986…`, the general form `C_inf(θ)` and the multinomials; local Gate over `26 949` files with controls and external readings with declared depth, in `RES-T-291`. This is **not** originality (field `originalidade` kept `nao_avaliada`; only a human decision alters it, `revisor-integrador.md` §9). Not read: Sárközy 1985, Granville–Ramaré 1996, Broughan 2002, Ma–Wu, Sander J. Number Theory 46 (multinomials).
- **Open lead, not asserted (`OP-993`):** Sander, J. reine angew. Math. 430 (1992), Theorem 3, as a possible source of H1 (only the statement was read, by the critic).

Update `T-298` (2026-11-24), basis `RES-T-298`, opinion `RC-T-298` (major, no blocking). Same restrictions: it does not touch the statement, `estado_epistemico`, `rigor`, `originalidade` nor `legado_*`.

- **Term `η(1/2)` checked at the source.** Sander, Mathematika 39 (1992), Theorem 1 `[LIDO — pp. 1–4 pela imagem; pp. 25–26 conferidas pelo crítico]`, with `a = 2`, `d = 0`: `log s_2(n,0) = C_2 √n + O(√n/(log n)^ε)`, `C_2 = (√2/2 − 1) ζ(1/2)`; `N = 2n` and the largest square `s²` give `ln(largest square) = η(1/2)√N` (`node research/tarefas/T-298/outbox/codigo/sander-conversao.js`). The `1/2` of `C = 1/2 + η(1/2)` **does not appear** in Theorems 1 and 2 (`[LIDO — pp. 1–4]`) nor in a search of the extracted text of pp. 5–12 (GNU grep 3.0, 1 file, positive control `q_a`); pp. 5–12 were not read line by line, and the extracted text loses the formulas.
- **H1\* and the "condition" of `T-290`.** Sander, Crelle 430 (1992), Theorem 3 `[LIDO — pp. 1–16; Lemas 1–8 e Teorema 2 tomados como publicados, Karatsuba [8] não lido]`, plus the deduction of `RES-T-298` §5, **supported on merit (`RC-T-298`)**, gives `Σ_{p≤√N} ln p · ψ(x/p) = O(N^(1/2 − δ))` for `x ≥ θ₀N`, `δ > 0` non-effective, a qualitative bound without an explicit constant. The condition "conditional on Proposition 4.1 of LWY" becomes "H1\* by Sander, `δ` non-effective, with a revised deduction; LWY as an independent route with an explicit exponent". **Without promotion**: H1\* remains a hypothesis until the bar of `AGENTS.md` §2.5.

Update `T-306` (2026-11-27), origin `OP-1000` and `OP-982`, basis `RES-T-306`, opinion `RC-T-306` (major, no blocking), integrator `integrador-t306`. Same restrictions: it does not touch the statement, `estado_epistemico`, `rigor`, `originalidade` nor `legado_*`.

- **(a) Reconciliation with `P-007`, now proved by definition.** `ln A_n = Σ_{p≤√(2n)} v_p ln p` is the definition of the script `06_central_binomial_factorization.py` (`sha256` 9d157ebe2a55e96a5b6ea133bb67350f47368957e4efbbf874b3d826f5777e46, checked by git before the deletion of `legacy/`: `git show 329f324e^:legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/06_central_binomial_factorization.py | sha256sum`; `RC-T-306` finding 1). With `N = 2n`, it equals `√N · C(N)` of `C-113` at `θ = (1/2, 1/2)`, by Legendre, with difference exactly 0 (`research/tarefas/T-306/outbox/prova.md`); measured 0 at 11 scales, `n = 1e3` to `4e15` (`node research/tarefas/T-306/outbox/codigo/t306-medicao.js`, output `sha256` 62343d09183b7547405fdd6225569fbf7cef21471ff1aac016c52fadf7c023dc, re-executed by the integrator). Hence `ln A_n/√(2n)` of this dossier is the `C(N)` of `P-007`, and the conditionality of the constant (H1*, Sander) holds for it; the limit `C(N) → C_inf` remains **not proved** here.
- **(b) `OP-982`: writing defect confirmed by command.** Line 29 of this dossier writes `(1−√2)ζ(1/2) = 1.1048986`; the product is worth `0.6048986` and `1.1048986 = 1/2 + (1−√2)ζ(1/2)` (`node research/tarefas/T-306/outbox/codigo/t306-op982.js`, output `sha256` e52bb253c5e8d44db7ab4a64d5f353623412db60d3ebdd7e4b63963e7e870f04, re-executed by the integrator; `zeta(1/2)` by two routes). Proposed correction sentence: `C = 1/2 + η(1/2) = 1/2 + (1−√2)ζ(1/2) = 1.1048986`. The correction of the statement only holds in the legacy `REGISTRY` (phase `preparada`, `research/migracao/propriedade.md` line 181, authoritative `fontes-legadas/brain/REGISTRY.md`) and **does not apply in this phase**: line 29 stays as it is.
- **(c) The "~1.14" is a window, not a point.** The lab says `N = 1e4 .. 3e6` (`research/labs/p007-lei-parabolica-r3/lab.md`, line 183); this dossier writes "n≤3M", and `N = 2n`. `ln A_n/√(2n)` has mean 1.14112 and median 1.13963 over 1500 values of `n` with `N = 1e4 .. 3e6` (step 997; `RC-T-306` finding 2, script `crit1.js` of the critic, `sha256` 919d3e572ac149a9fcb2f123008bb58e87f11fa7014e2f2fd5412f307625e681, output `sha256` db69c32f02906501ce8fa131426b063fbc74a5742d862d2c5e83ff8bd4ea1dc2, re-executed by the integrator with equal `sha256`). The script stays **outside the repository**: it is not regenerable from it, and it is not proved that this was the lab's statistic. The note `research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md` line 87 attributes the "~1.14" to the term `N^(−1/6)`. The comment of `RES-T-306` §6.1 ("origin unverified") is replaced by this item.

## Provenance and reproduction

Source: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 of the file: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.
