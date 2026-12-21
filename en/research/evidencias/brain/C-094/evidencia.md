---
id: EVD-A-BRAIN-C-094
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-06
atualizado_em: 2026-11-22
alvo: "[[research/evidencias/brain/C-094/evidencia.md#^A-BRAIN-C-094]]"
tipo_enunciado: estimativa
estado_epistemico: apoiado_parcialmente
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-094
legado_status: PARTIAL
legado_claim_sha256: 4794861e8a54f3d28eef7ebb86197a9f07b16b86b43fa3471efe3a89adac59d8
legado_evidencia_sha256: 1d87a1a89c7c10b21d9c584d6686d1c630ecf32fb5f39d6d09a155074c7ff1ee
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[fontes-legadas/brain/REGISTRY.md]]'
---

# Prepared dossier — C-094

*(English translation of `research/evidencias/brain/C-094/evidencia.md`. The Portuguese original is the dossier of record and the one the validator reads; front matter, ids, file names and digests are unchanged. Decimal commas of the original are written as points.)*

> [!afirmacao] A-BRAIN-C-094 — estimativa
> Null-Density Theorem of Squarefree Binomials decaying as $O(N^{-0.415})$
> Evidence: [[research/evidencias/brain/C-094/evidencia.md]]
^A-BRAIN-C-094

## Legacy state

- Status: PARTIAL
- Scope: F-08
- Date: 30/May

## Evidence recorded in the legacy

`19_squarefree_binomial_density.py`. **Audit P-012:** the exponent $-0.415$ is an **empirical fit without a closed form** → "empirical power law **R2**", not "Proved Theorem". Nearby lit.: Sárközy; Granville–Ramaré

## Limitations

Equivalent in phase `preparada`: it is not authoritative and does not alter the legacy claim. Classification and equivalence require review by the revisor-integrador.

## Dated note 2026-11-22 — what the 0.415 is and what the limit exponent is for D=2 (T-287)

`T-287`, origin `OP-977`, basis `RES-T-286` and `RC-T-286`. It does not touch the statement of C-094, nor
`estado_epistemico`, `rigor` or `legado_*`, nor the REGISTRY line: it only records what the 0.415
is and what Corollary 1 of Granville–Ramaré says about the exponent of the density.

- **What the 0.415 is.** It is `log2(4/3)` = `2 − log2 3` = 0.415037: the exponent of the base of the analytic upper
  bound `N_4(2^m)/[2^m(2^m+1)/2]` = `(3/4)^m (1+(m−1)/9) · 2/(1+2^−m)`, where
  `N_4(2^m) = 3^m (1+(m−1)/9)` counts the `C(n,k)`, `0 ≤ k ≤ n < 2^m`, not divisible by 4. The
  computation is in `23_Rota_Teorema_Densidade_Nula_Squarefree_Kummer.md` of the legacy (recovered from git; Route
  16, which proves `N_4`, was not read), and carries the factor `ln N`: `O(ln N · N^−0.415)`. **It is not a
  fit, nor an estimator over data, nor a pre-asymptotic value**, and no datum of the legacy script gives
  0.415. [RES-T-287 §3.2, `C`]
- **The script does not measure an exponent.** `19_squarefree_binomial_density.py` (git, blob `50f813f2…`) prints,
  for `m = 1..10` (N = 2^m rows, up to 1024), the squarefree count, the bound, the ratio and the
  density; it computes no slope, fit nor error (zero occurrences in 1 file, with a positive
  control). The independent exact count reproduces the columns `total`, `SF` and `bound` of the CSV that
  it wrote, 10 of 10 lines, and checks `N_4 = 3^m(1+(m−1)/9)` and `SF ≤ N_4` for m = 1..10. The
  Python script was not executed (the environment has no `numpy`). [RES-T-287 §3.2, `C` and `L`]
- **The definition of density, inside the note (major finding 2 of `RC-T-286`).** In the script, the
  density is `squarefree / total`, with `total = N(N+1)/2` and N = 2^m: count of squarefree binomials
  in the triangle of N rows, divided by the N(N+1)/2 pairs `(n,k)`. It is the quantity that
  Corollary 1 controls (number of squarefree binomials with n ≤ N, divided by the area of the triangle);
  the difference `n < N` against `n ≤ N` does not change the exponent. This comes from the code, not from a hypothesis.
  [RES-T-287 §3.2, command `L`]
- **The measured exponent of the squarefree density rises toward 1.** Local exponent between `m−1` and `m`:
  0.7605 (m=5); 0.5646 (6); 0.8505 (7); 0.7596 (8); 0.9564 (9); 1.0436 (10). OLS at m = 7..10:
  0.9235. The squarefree count per row stays at 10 to 12 (m = 7..10: 10.08; 11.86; 12.20; 11.82).
  These values are pre-asymptotic (N ≤ 1024) and prove **nothing** about the limit. [RES-T-287
  §3.2, `C`]
- **The limit exponent for D=2 is 1, by Corollary 1.** Granville–Ramaré 1996, Corollary 1: there are
  `~ τ₇ N` squarefree binomials up to N, `τ₇ ≈ 10.66` [LIDO — enunciado, p. 4; prova não lida]. With
  ~N²/2 binomials in the triangle, the density is `~ 2τ₇/N`: exact order N⁻¹. **This comes from Corollary
  1 published in 1996, not from the Proposition of `T-286`**: D=2 is not new, and the condition "if the Proposition
  passes the bar" does not apply to C-094. The transcription of the statement carries `k < n` and `τ₇ = 2Σc_k`,
  which only matches `0 ≤ k ≤ n`; `RC-T-286` (finding 3) treats `k < n` as a printing slip and
  this note does not depend on the value of `τ₇`.
- **What stands.** `O(N^−0.415)` remains true **as an upper bound**: Route 23 of the legacy
  gives it with the extra factor `ln N`, and Corollary 1 gives it without it, because N⁻¹ ≤ N⁻⁰·⁴¹⁵. It is a loose
  bound: the exponent of the density is 1, not 0.415.
- **What this note says about the REGISTRY label.** The REGISTRY and the proposal `P-012` call the 0.415
  an "empirical fit without a closed form". With the text of Route 23 and script 19 in front, the 0.415 **has**
  a closed form (`log2(4/3)`) and is not a fit: it is the exponent of a bound. It is not a correction of the
  REGISTRY (which is not edited) nor a retraction; it is the description of what the artifacts read show.
  The sentence of proposal `P-012` about "error < 0.01" and "N ≤ 10⁷" does not correspond to what the recovered script 19
  computes (recorded separately, `RES-T-287` §5).
- **What the note does NOT do.** It does not change the `apoiado_parcialmente` nor the `R2`; it does not assert that the
  proof of `N_4` of Route 16 holds (checked only for m ≤ 10); it does not assert the limit 1 without the
  condition that Corollary 1 holds as transcribed (its proof was not checked by any role of the
  flow); it does not declare originality.

Sources: Granville–Ramaré, Mathematika 43 (1996) 73–107, Corollary 1 [LIDO — enunciado, p. 4; provas
não lidas; profundidade herdada de `RES-T-286` §2 e `RC-T-286`; o PDF, `sha256` `2fc57e71…ad63`, não
foi aberto por `T-287`];
[[research/tarefas/T-286/outbox/resultado.md]] (`RES-T-286` §2 and §6);
[[research/revisoes/RC-T-286-t-286-a-prova-sobrevive-nota-de-escopo-de-c-073-e-c-094-afir.md]]
(`RC-T-286`, findings 2 and 3); legacy script `19_squarefree_binomial_density.py` and text
`23_Rota_Teorema_Densidade_Nula_Squarefree_Kummer.md` (git, parent of `329f324e`, blobs `50f813f2…` and
`314909bf…`); [[research/tarefas/T-287/outbox/resultado.md]].

## Provenance and reproduction

Source: [[fontes-legadas/brain/REGISTRY.md]]. SHA-256 of the file: `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`.
