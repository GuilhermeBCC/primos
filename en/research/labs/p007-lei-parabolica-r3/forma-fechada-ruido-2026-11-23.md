---
id: research.labs.p007-lei-parabolica-r3.forma-fechada-ruido-2026-11-23
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-23
atualizado_em: 2026-11-24
---

# Candidate closed form for C_inf(θ) and for the noise of multinomials

*(English translation of `research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md`. The Portuguese original is the record. Ids, commands, paths, formulas, reading markers and numbers are unchanged; decimal commas are written as points. The `T-291` and `T-298` updates at the end are summarized faithfully, shortened only where they repeat the lab.md notes verbatim.)*

Exploratory, in chat, without an opinion. The lab's question: a closed form of `C_inf(θ)` that reproduces the
anchor `C-091` and passes out of sample with r > 1. The question and the line are Guilherme Farias Lima's; derivation and check done by the agent at his request.

## Short answer

[hipótese, com esboço de prova e conferência numérica] (hypothesis, with a proof sketch and numerical check) For a multinomial with k parts of
proportions θ_1..θ_k (sum 1), N = sum of the parts:

```text
C_inf(θ_1..θ_k) = (k−1)/2 − ζ(1/2) · (√θ_1 + … + √θ_k − 1)
```

- Binomial binom(mn, rn): C_inf(θ) = 1/2 − ζ(1/2)(√θ + √(1−θ) − 1).
- θ = 1/2 gives 1/2 − ζ(1/2)(√2 − 1) = 1/2 + η(1/2), the anchor of `C-091`.
- k-central (`generalizacao-ruido-central`): C_k = (k−1)/2 − ζ(1/2)(√k − 1).

## How it comes out (sketch)

v_p(N!/∏x_j!) = Σ_{i≥1} g(N/p^i), with g(u) = ⌊u⌋ − Σ_j ⌊θ_j u⌋, a periodic function of period m
(θ_j = r_j/m) with integer values between 0 and k−1. Summing log p over p ≤ √N:

1. **i = 1** (u = N/p ≥ √N): the mean of g over a period is Σ_j E{θ_j u} − E{u} = (k−1)/2. If
   N/p is uniformly distributed modulo m as p runs over the primes up to √N with weight log p, the
   term is ((k−1)/2)·√N + o(√N).
2. **i = 2** (u = N/p² ≥ 1): by the prime number theorem, the sum becomes ∫ g(N/t²) dt, which with
   t = √(N/u) is (√N/2)·∫_1^∞ g(u) u^(−3/2) du + o(√N). The computation uses
   ζ(s) = s/(s−1) − s ∫_1^∞ {u} u^(−s−1) du at s = 1/2, and gives
   ∫_1^∞ g(u) u^(−3/2) du = −2 ζ(1/2) (Σ_j √θ_j − 1).
3. **i ≥ 3**: p ≤ N^(1/3) contributes O(N^(1/3)) = o(√N).

ζ(1/2) appears because the term i = 2 is the Mellin transform of the fractional parts at
s = 1/2. For θ = 1/2, the same sum is the alternating series that gives η(1/2).

**What is not proved.**
- Step 1 asks for equidistribution of N/p modulo m over primes p ∈ [√N/L, √N], with L fixed and
  then L → ∞. Below √N/L the term is bounded by (k−1)θ(√N/L). In the remaining range the phase
  hN/p has derivative of order 1 and the primes fall in intervals of length less than 1: the
  prime number theorem is not enough and a bound for exponential sums over primes is missing. I did not read
  a result that covers this [literature gap].
- In step 2, p ≥ √N/L has O(L²) jumps, each treated by the prime number theorem; the remainder
  weighs at most (k−1)θ(√N/L) and the tail of the integral is O(1/L). It only remains to write it with constants.

## Numerical check

`node research/labs/p007-lei-parabolica-r3/experimentos/forma-fechada-ruido.js`, output in
`experimentos/forma-fechada-ruido.saida.txt`. Exact count of v_p by Legendre; the sum of
log p is floating point. ζ(1/2) is a tabulated constant in the script; the correction script below
recomputes it (control `zeta(1/2)=-1.4603545088`). Relative error of C(N) against the form:

| case | predicted | N=1e8 | N=1e12 | N=1e14 |
|---|---|---|---|---|
| binom θ=1/2 (anchor `C-091`) | 1.1049 | 2.96% | 0.43% | 0.15% |
| binom θ=2/5 (out of sample) | 1.0944 | 0.39% | 0.69% | 0.23% |
| binom θ=3/7 (out of sample) | 1.0996 | 1.55% | 0.79% | 0.17% |
| binom θ=1/10 | 0.8869 | 2.41% | 0.97% | 0.16% |
| central k=3 | 2.0691 | 3.21% | 0.42% | 0.19% |
| central k=6 | 4.6168 | 1.53% | 0.43% | 0.16% |
| multinomial 1:2:4 | 1.9761 | 1.74% | 0.62% | 0.13% |

The ten cases of the output stay above the predicted value, with an error that falls with N but not monotonically
(θ = 2/5 rises from 1e8 to 1e10).

**Why it converges slowly.** The terms i ≥ 3 sum, by the same Mellin computation at s = 1/i,
−ζ(1/i)·N^(1/i)·(Σ_j θ_j^(1/i) − 1) each [heurística; o erro do teorema dos números primos é
ignorado] (heuristic; the error of the prime number theorem is ignored). Divided by √N, they decay as N^(−1/6), N^(−1/4), … and are positive. A finding of the adversarial
reviewer; the script `experimentos/forma-fechada-ruido-correcao.js` sums those terms:

| case | error against the limit, N=1e14 | error against the limit + terms i ≥ 3 |
|---|---|---|
| binom θ=1/2 | 0.15% | -0.11% |
| binom θ=2/5 | 0.23% | -0.03% |
| binom θ=3/7 | 0.17% | -0.09% |
| central k=3 | 0.19% | -0.07% |
| multinomial 1:2:4 | 0.13% | -0.12% |

With the correction the residual changes sign between cases and between N, with no visible drift. The lab's "~1.14" at small N is that term N^(−1/6), not another limit.

## What changes

- Criterion (a) of the lab: the form exists and the two out-of-sample tests required (θ = 2/5 via
  binom(5n,2n) and θ = 3/7) stay within 0.5% at N = 1e14. The lab does **not** close because of this: the
  bar is missing, step 1 is missing and precedence is missing.
- The parabola 0.76 + 1.65·θ(1−θ) (already discarded) gives 0.76 as θ → 0; the form gives 1/2.
- `generalizacao-ruido-central` closed waiting for `C(θ)`; with the form, C_k comes out directly. The empirical
  values at N = 10.000 recorded there (C_3 ~ 2.19 etc.) stay above the predicted value, as here.
- `R-04` (the linear law (k−1)C retracted) remains retracted: the form has a linear term (k−1)/2 and
  a term in √k, and is not (k−1)·C(1/2).

## Relation to the announced proof of RH

The study of [[research/avaliacoes/estudo-prova-rh-2026-11-22/nota-de-leitura.md]] reduced the
"gain" to `ASK0 = w Σ_{n≤x} Λ(n)(x/n − 1)`: a sum of log p against a function of x/p^i, evaluated by the
prime number theorem. The sum of this lab has the same form, with g a step in place of the ramp. Reading ASK0 is what suggested treating the sum as a Mellin integral. **Nothing of the proof is used**: only the
prime number theorem. The visible error already has an explicit dominant term (i ≥ 3, N^(−1/6)); the
role of RH in the rest of the error was not studied [hipótese].

## Precedence

Four web searches on 2026-11-23 (two by the architect, two by the reviewer), reading only the excerpts
returned by the search engine and one abstract; no article body. No result listed the constant. The closest, Du and
Lagarias, "Partial factorizations of products of binomial coefficients" (arXiv 2006.15439), treats the
product of the whole row with a cut proportional to n [LIDO — só abstract]. That does **not** support
absence. The case θ = 1/2 was already in the project (`C-091`), and its analytic source was not found.

## Holes

- Step 1 without proof (equidistribution of N/p modulo m over primes).
- Step 2 in sketch.
- Shallow precedence.
- No formal opinion. Adversarial review by subagent (Sonnet) on 2026-11-23: PASSES WITH
  CORRECTIONS, no counterexample; an independent counter (Kummer digits) matched the output and
  new cases (θ = 3/10, 1:1:2, 1:2:3:4) to within 0.3% at N = 1e14 [relato: revisor]. Corrections
  applied: description of step 1, step 2 almost closed, cause of the slow convergence, precedence.

**Update T-288 (2026-11-23).** A dated note applied by the `revisor-integrador`; the body above
was not rewritten (a dated record is clarified by a note). Basis: `RES-T-288`, opinion `RC-T-288`.

1. Step 2 ceases to be a "sketch": it is proved, with constants, in Theorem A of `RES-T-288`
   (section 3). Step 1 gains the mean over `n` (Proposition B, section 4.2); the pointwise one remains H1.
2. The table of errors of this note uses `Math.floor(N / q)` in floating point (line 20 of
   `experimentos/forma-fechada-ruido.js`); `T-288` uses floor with integer correction
   (`fl`, line 39 of `ruido-kummer-componentes.js`). Comparison done by
   `node` over the two outputs (integrator's script): the 45 error cells against the limit
   that exist in both (cases binom 1/2, 2/5, 3/7, 1/3, 1/10, central k=3, 4, 6 and 1:2:4, at
   N ≈ 1e8, 1e10, 1e12, 1e13, 1e14) coincide to two decimal places; central k=5 has no equivalent line in `T-288`. The five residuals of the second table (N = 1e14) also coincide
   with the `rel` column of `T-288`, read side by side.

**Update T-290 (2026-11-23).** A dated note applied by the `revisor-integrador`; the body above and the note of `T-288` were not rewritten. Basis: `RES-T-290`, opinion `RC-T-290` (without blocker).

The hole of step 1 (pointwise H1) gains a source: `RES-T-290` covers it by citation of Proposition 4.1, eq. (4.3), of Liu–Wu–Yang (arXiv 2105.10844 v1) with `δ = 0`, `Σ_{p≤√N} ln p ψ(aN/p) = O(N^(6/13+ε))` (final exponent `6/13`). This is **conditional on Proposition 4.1 of LWY**: the closed form holds unconditionally **if** it is right, and H1 remains a hypothesis until the citation is verified. A preprint v1 without a published reference that the critic found; type I term delegated to Ma–Wu eq. (5.16), not read; the critic redid it on his own without finding a defect. What remains open: the independent verification of the citation (`T-292`) and the precedence of the constant (`T-291`). A compatible numerical check, not independent, up to `x = 8e15`; the `4.11σ` anomaly was explained by a measurement in `RC-T-290`.
3. The paragraph "Precedence" stays as it is (shallow); the deeper reading of `T-288` is in
   `RES-T-288` section 5 and also does not establish absence (`T-291` continues it).
4. The 0.3 % threshold of `RES-T-288` is descriptive, not pre-registered (see the dated note in
   `lab.md`, section "Intermediate result").

**Update T-293 (2026-11-23).** A dated note applied by the `revisor-integrador`; the body above and the notes of `T-288` and `T-290` were not rewritten. Basis: `RES-T-293`, opinion `RC-T-293` (without blocker). The lab's "Update T-292" (`lab.md`) records that `T-292` failed by the kill criterion and that the own derivation stayed without integration; this note does not repeat it, and **no degree of certainty changes**.

Two of the points that `RES-T-292` left as a sketch or an unread citation were closed in `T-293`: the separation by Perron (`T = D²`) was written in full and does **not** fire the kill criterion (truncation error `≪ x^(−1/2+ε)`, against the limit `x^(11/24)`); the Fouvry–Iwaniec count was **replaced by a direct proof, only for `α = β = 1`** (Lemma C, constant `≈ 48.9` and not `48.8`, `RC-T-293` finding 3), tested with `H' ≠ M`. **Remains open, and was not met:** rereading Vaaler and van der Corput in the original (the task's objective). The originals did not open (HTTP 403 at `ams.org`, reproduced by the integrator; Graham–Kolesnik book), the statements come from secondary sources, the position of `α` in the second-derivative test is consistent and not demonstrated, and clause 2 of the kill criterion ("read in the original") could not fire without reading. Ma–Wu (5.16) remains unread (`OP-985`). The derivation is still an agent's reconstruction. H1 remains a **hypothesis**; the form remains a hypothesis of Guilherme Farias Lima; precedence of the constant remains with `T-291`.

**Update T-294 (2026-11-23).** A dated note applied by the `revisor-integrador`; the body above and the notes of `T-288`, `T-290` and `T-293` were not rewritten. Basis: `RES-T-294`, opinion `RC-T-294` (without blocker, one major of scope, already incorporated here). **No degree of certainty rises to a claim.**

Vaaler (Theorem 18, Bull. AMS 1985; `[LIDO — p. 192 e 206–212]`) and Graham–Kolesnik (Theorems 2.1 and 2.2, `[LIDO — págs. 6–9]`) were **read** in the copies that the owner supplied, not the whole article nor the whole book. Vaaler's statement matches the one used in the derivation. In the second-derivative test, `α` multiplies the first term: `α|I|λ^(1/2) + λ^(−1/2)`; the constant is absolute by the **executor's derivation** (`C = 10`, redone on paper by the critic), and the `≪` convention of chapter 1 of the book was **not read**. The **text of `RES-T-292` §4.2 has two application slips** (half-integer endpoints; `λ₂ = 0.25`), and that of type II (§4.3, with real `N`) has the first; the **sums** satisfy the theorem with `(⌊A/m⌋, ⌊B/m⌋]` and `λ = 0.2496`, **without changing** `11/24` nor `3/7` (`OP-991`, `OP-987`). "Constant 1" of `RES-T-293` §4.2 holds only in the real phases (ratio `1.197` in an adversarial quadratic phase). **Remains open:** Theorem A.6 of the book (not read); Ma–Wu and the published LWY, not read (`OP-985`); the derivation remains an agent's reconstruction. H1 remains a **hypothesis**; the form remains a hypothesis of Guilherme Farias Lima; the precedence of the constant remains with `T-291`.

**Update T-296 (2026-11-23).** A dated note applied by the `revisor-integrador`; the body above and the notes of `T-288`, `T-290`, `T-293` and `T-294` were not rewritten. Basis: `RES-T-296`, opinion `RC-T-296` (minor, without blocker, four minor findings already incorporated here). **No degree of certainty rises to a claim.**

Vaughan's decomposition with `U = V = D^(1/3)` of `RES-T-292` §4.1 had checked by exact enumeration (`vaughan-cotas.js`, Node v26.7.0, re-executed by the integrator; `D` from `27` to `3000` all and also `10^4`, `10^5`, `123456`, `999999`, `10^6`; `n ∈ (D, ⌊2001D/1000⌋]`; `6739839` values of `n`) the bounds `|c(r)| ≤ log r` and `|β(e)| ≤ log e`, the rearrangement `A₁ + A₂ + A₃ = Λ(n)` coefficient by coefficient (integer vectors in `log p`, `0` failures) and the ranges of the active pairs (`A₃`: `b ∈ (U, B/V]`, `e ∈ (V, B/U]`; `A₂`: `r ≤ D^(2/3)`; `0` outside). Five mutation controls (sign of `A₂`, index of `A₂`, `0.5·log r`, `0.5·log e`, range of `A₃`) **fail**, so the verifier catches an error of **value**; it does **not** catch an error of domain (`B + 1`, start of `n`), which rests on the `BigInt` guards and on the comparison with `tarefa.md`. The bound `|c(r)| ≤ log r` is tight at `r` prime `≤ V`, **not** at a prime with `V < r ≤ D^(2/3)` (`c(r) = 0` there; it corrects `RES-T-296` §5 (i)). The executor's floating point uses the same sieve: a second layer, not an independent check. Each item has a **proof of one to five lines** (`Σ_{c|r} Λ(c) = log r`; `Σ_{b|m} μ(b) = [m=1]`), by the executor and **redone line by line by the `revisor-critico` in `RC-T-296`, without a finding of merit**; the opinion reports a reproduction in other code at `17` values of `D` (not re-executed by the integrator). The enumeration checks the transcription, it adds no analytic evidence. `T-296` ended `passou` (state of execution; criterion did not fire). **H1\* remains a hypothesis.** Remain without a command or without reading in the original: the comparison with Vaughan 1980 (formula (3)); the sum bounds of §§4.2–4.3 and the exponents `11/24` and `3/7` (given the bounds); A.6 of Graham–Kolesnik; Ma–Wu and the published LWY (`OP-985`); the split `D^(1/6)` (`OP-992`).

**Update T-291 (2026-11-24).** A dated note applied by the `revisor-integrador` (`integrador-t291`); the body and the previous notes were not rewritten. Basis: `RES-T-291`, opinion `RC-T-291` (major, without blocker, already incorporated). **No degree of certainty changes.**

The paragraph "Precedence" above (four web searches, abstract only) is superseded by `RES-T-291`: a local Gate over `26 949` UTF-8 files with controls (`93` non-UTF-8 not read) and twenty-two external queries with declared readings. **Known, with credit:** the term `η(1/2)·√N` of `C_inf(1/2)` is the theorem of Sárközy (J. Number Theory 20, 1985), stated by Sander (Mathematika 39, 1992, §1 and Theorem 1) `[LIDO pelo crítico — §1 e Teorema 1, pp. 25–26]`: the largest square dividing `C(2n,n)` is `s(n)²`, `ln s(n) ∼ (√2/2 − 1)ζ(1/2)√n`, that is `ln(largest square) = η(1/2)√N` with `N = 2n`; Sárközy in the original was **not read**. The secondary source of `RES-T-291` (MathWorld) writes `s` as the square itself, which is why the label "secondary source, original not read" falls on that term. **Not found (not "unprecedented"):** the `1/2`, the whole sum `1/2 + η(1/2)`, the general form `C_inf(θ)` and the multinomials; the `1/2` does not come out of Sárközy. Du–Lagarias and Du–Lagarias–Yangjit, read in the body with the depth of `RES-T-291` §4, do not have the constant. The phrase "term `i ≥ 2` plus the parity correction" of an earlier proposal mixes two decompositions: `η(1/2)√N` is the limit of `S_smooth − S_sf`, and the equivalence with `i ≥ 2` holds only if `S_g1 − S_sf = o(√N)` (`S_g1/√N` and `S_sf/√N` measure `0.49981` and `0.49992`). An open lead for H1, **not asserted**: Sander, J. reine angew. Math. 430 (1992), Theorem 3 (`OP-993`; only the statement was read, by the critic). `OP-986` was not touched. Command: `node research/tarefas/T-291/outbox/codigo/sarkozy-conferencia.js`.

**Update T-298 (2026-11-24).** A dated note applied by the `revisor-integrador` (`integrador-t298`); the body and the previous notes were not rewritten. Basis: `RES-T-298`, opinion `RC-T-298` (major, without blocker). **No degree of certainty changes.** The "open lead for H1, not asserted" of the `T-291` note (Sander, J. reine angew. Math. 430, Theorem 3) was **read in the body** `[LIDO — Crelle 430, pp. 1–16 pela imagem; Lemas 1–8 e Teorema 2 tomados como publicados, Karatsuba [8] não lido]`: the theorem imposes no class on `x`, defines `A(P,x) = (log P / log x)²` in §2 (p. 2) and, with `J = 1`, `P = ⌊√N⌋`, `x ≥ θ₀N`, the error is `o(π(P))` (power `N^(−c/8)`, `c = c(ε)` not explicit; a qualitative bound, without an explicit constant and not testable at the project's scales). From it, by the deduction of §5 of `RES-T-298` (layer identity in `σ` plus Abel sum with weight `ln p`), **reviewed by the critic**, comes `Σ_{p≤√N} ln p · ψ(x/p) = O(N^(1/2 − δ))`, that is **H1\* with `δ` not effective**. The uniformity of the `O(·)` in `σ`, which the statement does not assert, was read from the proof (eqs. (31)–(38)) by the critic and survived; the edge `σ > 1 − 4Δ`, absent from the printed proof, closes by monotonicity of `D(σ)`. Sources cited by Sander and not read: Karatsuba [8], Titchmarsh 4.2 and 4.8, Vaughan. The term `η(1/2)·√N` of `C_inf(1/2)` matches Mathematika 39, Theorem 1 `[LIDO — pp. 1–4]`; the `1/2` does not appear in Theorems 1 and 2 nor in a search of the extracted text of pp. 5–12 (GNU grep 3.0, 1 file, control `q_a`), which were not read line by line. **H1\* remains a hypothesis** (deduction supported on merit, `RC-T-298`; promotion by the bar of `AGENTS.md` §2.5 is missing); the form remains a hypothesis of Guilherme Farias Lima. `T-289` ceases to be the only path (`OP-984`); prioritizing or archiving it is the planner's decision. Command: `node research/tarefas/T-298/outbox/codigo/sander-conversao.js`.
