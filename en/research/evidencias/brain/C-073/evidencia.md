---
id: EVD-A-BRAIN-C-073
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-11-22
alvo: "[[research/evidencias/brain/C-073/evidencia.md#^A-BRAIN-C-073]]"
tipo_enunciado: limite
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-073
legado_status: CONFIRMED
legado_claim_sha256: f4653baf195500703418f10a525ebc3ed81fe9a8e7756b52de0fca99167a0622
legado_evidencia_sha256: a5cc5778b44bf265a1f1aa691eb0341fa71a99b57c72d3159ea3859c2425cf39
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Prepared dossier — C-073

*(English translation of `research/evidencias/brain/C-073/evidencia.md`. The Portuguese original is the dossier of record and the one the validator reads; front matter, ids, file names and digests are unchanged. Decimal commas of the original are written as points; dots used as thousands separators in the original, such as 302.621, are kept.)*

> [!afirmacao] A-BRAIN-C-073 — limite
> The squarefree density of trinomials (D=3) converges to zero sub-exponentially fast $O(N^{-1.44})$: $41.6\% \to 1.53\%$ over 12 monotone scales
> Evidence: [[research/evidencias/brain/C-073/evidencia.md]]
^A-BRAIN-C-073

## Legacy state

- Status: CONFIRMED
- Scope: F-08
- Date: 26/May

## Evidence recorded in the legacy

`25_densidade_nula_3d.py`, 302.621 elements at N=120

## Limitations

Equivalent in phase `preparada`: it is not authoritative and does not alter the legacy claim. Classification and equivalence require review by the revisor-integrador.

## Dated note 2026-11-22 — where the 1.44 comes from and what the limit exponent is (T-287)

`T-287`, origin `OP-977`, basis `RES-T-286` and `RC-T-286`. It does not touch the statement of C-073, nor
`estado_epistemico`, `rigor` or `legado_*`: it only records what the 1.44 is, what the same estimator
gives at larger N and what can be said of the limit exponent.

- **What the 1.44 is.** It is the log–log slope of **two** points, d(40) and d(120), of
  `25_densidade_nula_3d.py` (`research/tarefas/T-144/outbox/codigo/`, lines 59 and 66), with
  d(N) = fraction of the trinomials x+y+z ≤ N whose multinomial is squarefree. It is not a fit over the 12
  scales. `node research/labs/crivagem-kummer-altas-dimensoes/experimentos/alfa-dois-pontos.js 1800`
  reproduces the value (1.4359) and the densities 7.4305 % (N=40) and 1.5343 % (N=120), with output byte-for-byte
  identical to the stored one. The Python script itself was not executed (the environment has no `numpy`); what
  reproduces is the estimator reimplemented in the lab, which uses the same object and the same
  Legendre test. [RES-T-287 §3.1, A1]
- **It is not the fit of `RES-T-286`.** The OLS fit at N = 10, 20, …, 120 (12 points) gives 1.3591, and
  that number does **not** reproduce the 1.44: it is another estimator. [RES-T-287 §3.1, A3]
- **The same estimator, at larger N, rises to about 2.** alpha(N, 3N): 1.0933 (N=10); 1.4021
  (20); **1.4359 (40)**; 1.7839 (60); 1.8017 (100); 1.8151 (200); 2.0391 (300); 2.0005 (400);
  2.0782 (500); 2.0568 (600, the last with N ≤ 1800). The rise is **not monotone** (1.7839 → 1.7007 from
  N=60 to N=80; 2.0391 → 2.0005), and passes 2 at N=500: for N ≥ 300 it oscillates between 2.00 and 2.08. The
  lab's hypothesis for the oscillations (the count depends on the digits of N in base p) was not
  tested. [RES-T-287 §3.1, A1]
- **Why the 1.44 stays below (measured).** The count A(N) of squarefree trinomials divided by N
  is worth 22.9 at N=40 and 38.7 at N=120: in that window it is still growing, and the two-point alpha reads
  that growth as a slower decay of the density. The 1.44 is, therefore, the value the
  two-point estimator has at N = 40..120; it is not the exponent of the density. [RES-T-287 §3.1, A2]
- **The limit exponent is 2, conditional.** The Proposition of `RES-T-286` (Theorems 2, 6 and 7 of
  Granville–Ramaré 1996 [LIDO — enunciados, pp. 2–4; provas não lidas]) gives A(3,2,N) = Θ(N) and, with
  C(N+3,3) ≈ N³/6, the density Θ(N⁻²). The proof of `RES-T-286` depends on the three theorems and has
  no effective N₀; it is conditional R2. The measurements above are coherent with the limit 2 and **do not
  prove it**.
- **What stands.** The statement `O(N^-1.44)` remains true **as a bound**, under the same
  condition (N⁻² ≤ N⁻¹·⁴⁴ for N ≥ 1, up to a constant); it is a loose bound. The four legacy values
  (41.6084 / 7.4305 / 3.1007 / 1.5343 at N = 10, 40, 80, 120) were regenerated; the
  other eight of the 12 points were not printed here, and the monotonicity among them was not checked.
- **What falls.** The reading of `P-008`, cited by the lab's note, that the exponent "converges
  to 1.44" (`P-008` was not read in this task; the sentence is the one the lab's note attributes to it): the
  estimator that generated the 1.44 passes 1.7 already at the pair (60, 180) and stays near 2 from N ≈ 300.
- **What the note does NOT do.** It does not prove Θ(N⁻²) (conditional on three theorems whose proofs no role of the
  flow checked; an exploratory reviewer reports having read parts, without verification); it does not extend the result to K ≥ 3 (`OP-978`); it does not declare originality (the
  theorems are Granville's and Ramaré's, and the precedence of the multinomial case was not searched in depth).
  The copy of Granville–Ramaré was not opened by `T-287`: the depth above comes from `RES-T-286`
  §2 and `RC-T-286`.
- **If the Proposition of `RES-T-286` falls** (one of Theorems 2, 6, 7 does not hold with the uniformity
  used, or an error in Step 3), this note falls in what it says about the limit exponent; what it says about the 1.44
  as a two-point estimator, and about the measurements, stays.

Sources: [[research/tarefas/T-286/outbox/resultado.md]] (`RES-T-286`, `sha256`
`42927be2fee63d33403f89cc52309cf14920742f8b11b03cf622d524ce2cbf66`);
[[research/revisoes/RC-T-286-t-286-a-prova-sobrevive-nota-de-escopo-de-c-073-e-c-094-afir.md]]
(`RC-T-286`, major findings 1 and 2); [[research/labs/crivagem-kummer-altas-dimensoes/experimentos/alfa-dois-pontos.js]]
and its output `alfa-dois-pontos.saida.txt` (`sha256` `5450c441…1946`);
`research/tarefas/T-144/outbox/codigo/25_densidade_nula_3d.py`; [[research/tarefas/T-287/outbox/resultado.md]].

## Provenance and reproduction

Source: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 of the file: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.
