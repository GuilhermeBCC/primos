---
id: EVD-A-BRAIN-C-020
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-06
atualizado_em: 2026-10-10
alvo: "[[research/evidencias/brain/C-020/evidencia.md#^A-BRAIN-C-020]]"
tipo_enunciado: hipotese_experimental
estado_epistemico: apoiado_parcialmente
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-020
legado_status: CONFIRMED
legado_claim_sha256: 55eb8e86b56336a369f05c93b8b9f8d171e6a476d824e730f8017b1e4cd4f475
legado_evidencia_sha256: 3ecd8cbfd018e6c557c27b3d780e85222d98bb2448d03a77512167c543f55008
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[fontes-legadas/brain/REGISTRY.md]]'
---

# Prepared dossier — C-020

*(English translation of `research/evidencias/brain/C-020/evidencia.md`. The Portuguese original is the dossier of record and the one the validator reads; front matter, ids, file names, commands and digests are unchanged. Decimal commas of the original are written as points; dots used as thousands separators in the original, such as 664.579 or 85.276.009, are kept.)*

> [!afirmacao] A-BRAIN-C-020 — hipotese_experimental
> NP×CM transition: the Resonator Law governs SAT→UNSAT
> Evidence: [[research/evidencias/brain/C-020/evidencia.md]]
^A-BRAIN-C-020

## Legacy state

- Status: CONFIRMED
- Scope: F-03
- Date: 15/May

## Evidence recorded in the legacy

`brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` — command in the header of the source itself (`g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm`); output in `brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`: 664.579 primes up to 10⁷ (332K split, 332K inert), 21 resonant and 23 non-resonant primes with q ≤ 199, 15s of execution. The "3 unified fronts" that this cell abbreviated are those declared in the header of the source: Front C (K_crit ≈ 0.43·π(B)² at the Jacobsthal boundary, SAT→UNSAT) and Front B (q | N_p with excess ⟺ (-3/q) = +1). Located by `research/entregas/T-009-c-020.md` (11/Aug) and measured on disk by `RC-T-032` (13/Aug); named here on 21/Aug to close finding 1 of `RC-C-020`. **Finding 3 of `RC-C-020` still stands and is not closed by this cell:** the verb "governs" asserts a causality that correlation evidence does not authorize

## Classification in this phase

On 2026-09-10, by `T-175`, `estado_epistemico` went from `confirmado_no_escopo` to
`apoiado_parcialmente`. `tipo_enunciado` (`hipotese_experimental`) and `rigor` (`R2`) stayed
as they were. The legacy's `CONFIRMED` was not touched and remains in `legado_status` and in the section
*Legacy state*: this classifies the prepared dossier, it neither retracts nor promotes the claim.

**Why `confirmado_no_escopo` does not hold here.** For `hipotese_experimental` it requires
`R3` or `R4` (`research/schemas/documento.schema.md`, normative conditionals), and nothing in this phase
reproduced the evidence. The program `np_cm_transition.cpp` left the working tree at the
removal of `legacy/` (commit `329f324e`, 2026-08-26) and has no copy in `fontes-legadas/`, but
remains in the git history and is recoverable by
`git show 5138c47a:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp`
(there is a second copy in `legacy/labs/curvas_elipticas_schoof/codigo/` in the same commit). What
exists outside the history is the output dated 15/May, which no task re-executed
(`research/entregas/T-009-c-020.md`; `RC-T-032`, which checked the existence of the source and declared
not having executed it). `T-182` was created to recover and re-execute it.

**Why partially.**

- *It supports a part: the sign of the asymmetry, and not through the output.* The output records, for
  `y² = x³ + 7` and 664.579 primes up to 10⁷, divisibility excess `1.40 ± 0.02` for `q` with
  `(-3/q) = +1` against `0.60 ± 0.02` for `(-3/q) = -1` (Phase 2). The values are not those of the
  curve: exact `#E(F_p)` over the same 664.579 primes gives mean excess `1.485` (sd `0.020` among
  the 21 `q`) and `0.513` (sd `0.018` among the 23 `q`) with `f_pred = 1/(q−1)`, or `1.522` and
  `0.529` with `f_pred = 1/q`; and no `q ≤ 199` has the fractions `0.2246` and `0.1629` of the
  line `k = 1` of Phase 3 (the closest are `0.2360` at `q = 7` and `0.1456` at `q = 5`), a test that
  does not depend on assuming which `q` the program used (`RC-T-175-r2` finding 1). What holds is
  the **sign**: resonant primes divide `N_p` more than non-resonant ones, as the CM structure predicts —
  at a split prime a non-resonant `q` is inert in `Z[ω]` and only divides `N_p` together with `q²` (zero
  exceptions for the 23 odd non-resonant `q` up to 199, in the 332.193 split primes up to 10⁷).
  It is the per-prime asymmetry, the **subject** of the statement (the Resonator Law), not what it
  asserts of it ("governs SAT→UNSAT"); and the support comes from the exact computation, not from the output.
- *Recorded by the output, not supported: the SAT→UNSAT transition.* The output gives `K_crit` of the
  resonant ones greater than that of the non-resonant ones by 1, and the zeros that define this `K_crit` are
  neither law nor sample: they are the arithmetic of this curve at this scale. Assuming `q₁…qₖ` are the `k`
  smallest primes of each class, as the output's example lists suggest (it does not say): the
  zero at `k = 6` is forced by the Hasse limit, because the products `85.276.009` and
  `25.569.445` exceed the ceiling `N_p ≤ p + 1 + 2√p ≈ 10.006.317` for `p ≤ 10⁷`; and the zero at
  `k = 5` non-resonant is exact: at a split prime a non-resonant `q` only divides `N_p` with
  `q²`, which for `k ≥ 4` exceeds the Hasse ceiling (`21.505² = 462.465.025`); what remains are the inert ones,
  with `N_p = p + 1` and `p ≡ −1 (mod 623.645)`, and the two candidates up to 10⁷ are composite
  (`3.741.869 = 727 · 5.147`, `7.483.739 = 19 · 307 · 1.283`). By the same computation, `k = 4`
  non-resonant has exactly 25 primes on the curve, where the output gives `0.000041`, that is, `≈ 27`
  (`RC-T-175-r2` finding 2).
- *It does not support the verb nor the unification.* "Governs" asserts a causality that correlation does not
  authorize (`RC-C-020` finding 3, standing). The output itself says that the `K_crit` it measures and that of
  Jacobsthal (`≈ 0.43·π(B)²`, Front C) "are different complexity measures". And `OP-305`
  measured 0 occurrences of "Ressonador" and of "C-020" in the research folder of Front C.
- *The output is not consistent with the curve it declares, nor with itself.*
  - With the curve: in the nine non-null cells of Phase 3, assuming the `k` smallest `q` of each
    class, the values differ from those of exact `#E(F_p)` (the five resonant ones from 5 % to 22 % below,
    the four non-resonant from 9 % to 17 % above), and only the pattern of zeros matches, `K_crit` `5/4`
    included. No single denominator reconciles the two computations: the output/curve ratios go from
    `0.78` to `1.17`. Either the program does not compute `#E(F_p)` of this curve, or it measures something else
    over another set without saying (`RC-T-175-r2` finding 1).
  - In the number of the transition: the "Key Result" gives `K_crit(R) = 5` and `K_crit(N) = 4`; the scaling
    table gives `4` and `3` for B = 10M, which is the same scale as the Technical Data. The Phase 3
    table itself gives both pairs: `5/4` counting up to the first zero, `4/3` with any fraction
    threshold `t` in `0.000041 < t ≤ 0.000147`. It is a difference of definition, readable in the
    frozen output (`RC-T-175-r2` finding 3); what the output does not say is which threshold Phase 4 used.
  - In the formula of Phase 2: the "Precise Formulation" gives `frac(q | N_p) ≈ 1/(q−1)` for resonant,
    which at `q = 7` is worth `1/6 ≈ 0.1667`, and the line `k = 1` of Phase 3 gives `0.2246` (ratio `1.35`);
    for the non-resonant `q = 5`, `1/(q+1) = 0.1667` against `0.1629`, which matches. The same formula
    also does not produce the two flat clusters: at `q = 191` (non-resonant) and `q = 193`
    (resonant) it gives the same value, `1/192`, so excesses `0.60` and `1.40` would require
    `f_pred` to change by a factor `2.33` between the two neighbors.
  - It is not an inconsistency of counting: the "46 primes tested" are `π(199) = 46`, and
    `21 + 23 = 44` are the odd ones other than 3; `2` and `3` remain. The `3` the rule does not
    classify (`(-3/3) = 0`, ramifies); the `2` falls outside the Legendre symbol and, by the Kronecker one,
    `(-3/2) = −1`, but the output itself does not count it among the 23 non-resonant. The
    defect is asserting "100% agreement in 46 primes" counting two that it itself does not classify.

  What only the source decides is what the program computed — `#E(F_p)` of this curve with some
  defect, or another quantity —, which threshold Phase 4 used and where the Precise Formulation comes from.
  The test is to reread or re-execute `np_cm_transition.cpp` and compare with the exact computation, not with the
  May output.

The numbers in this block that are not a direct reading of the output come from
`research/tarefas/T-175/outbox/codigo/medir-rc-t-175.js` (output in
`research/tarefas/T-175/outbox/tabelas/medir-rc-t-175.txt`). Those of the exact curve come from the
script published in `RC-T-175-r2`, re-executed in `T-175` with output byte-identical to that of the opinion, and from
`research/tarefas/T-175/outbox/codigo/conferir-rc-t-175-r2.js` (output in
`research/tarefas/T-175/outbox/tabelas/conferir-rc-t-175-r2.txt`), which computes `#E(F_p)` by a route
independent of the opinion's (sextic residue symbol, without point order) and checks
against brute force over all the 9.589 primes `7 < p ≤ 10⁵`.

**Why not `em_teste` nor `nao_testado`.** When this classification was made, no
task executed the program: `em_teste` would assert a test in progress that did not exist. When
`T-182` is executing, the question can be asked again. `nao_testado` is the smallest fix 2 of
`RC-C-020`, written when the evidence was the phrase "3 unified fronts"; after finding 1
named the output, there is a declared measurement, only not reproduced. The task does not admit that value, and
the choice stays exposed to the `revisor-critico`.

**What this classification does not assert.** The `R2` was not reassessed: it is a single output, of one
configuration (one curve), without control or null model, and never reproduced in this project.
Raising the rigor requires reproducing the program, and the source would have to return to the working tree by
a route of its own. The exact computation of `#E(F_p)` is not that reproduction: it does not execute the program,
it checks the output against the curve and supports the sign on its own, and therefore does not raise the
rigor of what the output records.

## Dated note 2026-10-09 — the scale of Front C cited in this cell (T-227)

`T-227`, origin `OP-877`, opinion `RC-T-227`. It does not touch claim C-020 (the Resonator Law), nor
`estado_epistemico`, `rigor` or `legado_status`: it only says how to read the component of Front C that the
legacy cell cites, *"Front C (K_crit ≈ 0.43·π(B)² at the Jacobsthal boundary, SAT→UNSAT)"*
(`REGISTRY.md:116`, repeated above in *Evidence recorded in the legacy*).

- **It is a fit over a finite range.** The data of Front C were collected *"for the limits up to B=97"*
  (`LOG_PESQUISA.md` l.5, only in the git history, `329f324e^`); the exact origin of the 0.43 was not
  reconstructed. The pairs `(n = π(B), K_crit)` that are in T-227's frozen bundle are the 10 of the
  table `tab:validation` of the draft
  (`artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex`,
  l.59-68), with B from 13 to 97: the ratio `K_crit/π(B)²` goes from 0.5833 to 0.4112, is not monotone, and the
  least-squares fit `K = c·n²` gives `c = 0.4246`. The draft says that the ratio *"has not
  stabilized to a constant"* (l.76). Neither the cell nor the two RESUMO that carry the 0.43 declare
  that range.
- **Outside the range, the fit does not hold.** The output that this cell cites applies the formula at B = 5000:
  *"K_crit ≈ 0.43·π(B)² would give ~192K for B=5000"* (`resultados_np_cm_transition_2026-05-15.md:72`;
  `0.43 · 669² = 192.451`, with `π(5000) = 669`). It is an extrapolation to a B about 52 times larger than the largest B measured (5000/97 = 51.5), and the
  same output says the two quantities *"are different complexity measures"* (l.74).
- **openai/math 021, if correct.** [LIDO — excerto: §1–§2 + referências + janelas de 021a]. The Lean
  comparator covers the statement (`lean-docs/021.md` l.9); catalog `review: status: unchecked`.
  Theorem 1.1: `h(k) ≤ C·k²/(log log 3k)²`. Since `K_crit = j(P_k) − 1 ≤ h(k) − 1`, the 0.43 as an asymptotic law is contradicted
  (`K_crit/π(B)² → 0`); as an upper bound of order π(B)², the quadratic scale is confirmed
  (`RC-T-225` A4). As for the "analytic validation" that the RESUMO attribute to
  Iwaniec 1978: the body of Iwaniec 1978 was not read; 021a attributes to him `h(k) ≪ k² log² k`
  (l.84-85), not a quadratic bound. This note does not assert the absence of a quadratic bound earlier than 021:
  `lean-docs/021.md` l.9 mentions *"The earlier quadratic bound"*, without saying from what work.

Numbers: `research/tarefas/T-227/outbox/codigo/verifica-t227.js` (output in
`research/tarefas/T-227/outbox/tabelas/verifica-t227.txt`).

## Dated note 2026-10-13 — the body of Iwaniec was read; erratum to the T-227 note (T-244)

`T-244`, origin `OP-903`, basis `RES-T-240` and `RC-T-240`, opinion of this note `RC-T-244`. It does not touch claim C-020 nor `estado_epistemico`, `rigor` or `legado_status`. The sentence "the body of Iwaniec 1978 was not read" of the `T-227` note on this page becomes obsolete: the body was read `[LIDO — 1978 texto completo, camada OCR, pp. 227-229 só por OCR; 1971 imagens, pp. 1-3 e 28-30, pp. 4-27 não lidas]` and proves `C(r) ≪ r² log² r` for arbitrary primes (1978) and `C₀(r) ≪ r² log² r` for the first ones (1971), that is, `h(k) ≪ k² log² k` with `h(k) = j(p₁⋯p_k)` (translation of `T-240`). The attribution of 021a is confirmed; no `r²` bound without a log appears in the pages read (a statement of absence limited to them). The rest of the `T-227` note does not change, and `OP-877`/021a (`k²/(log log 3k)²`) remains unverified. Numbers and excerpts: `research/tarefas/T-244/outbox/codigo/verifica-t244.js`.

## Limitations

Equivalent in phase `preparada`: it is not authoritative and does not alter the legacy claim. Classification and equivalence require review by the revisor-integrador.

## Provenance and reproduction

Source: [[fontes-legadas/brain/REGISTRY.md]]. SHA-256 of the file: `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`.
