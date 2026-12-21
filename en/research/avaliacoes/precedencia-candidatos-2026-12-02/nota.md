---
id: research.avaliacoes.precedencia-candidatos-2026-12-02.nota
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-02
atualizado_em: 2026-12-02
---

# Precedence search for the candidates never searched (2026-12-02)

*(English translation of `research/avaliacoes/precedencia-candidatos-2026-12-02/nota.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, claim ids, arXiv ids, commands and numbers are unchanged. Decimal commas of the original are written as points.)*

Guilherme's request (2026-12-02): run the precedence search for the candidates that, in the project sweep, had
never had a search. They are the spectral family of coprimality (C-100, C-101, C-105, C-072) and the Paley
counts (C-075, C-079, C-082).

This note **does not decide originality.** By §2.12 of `AGENTS.md`, that belongs to the owner. The note records what was found
and with what depth of reading. Nor does it edit a dossier: the update goes by opportunity (§2.9).

## 1. C-100, C-101 and C-105: they are already Zagier's theorem (2017)

**Source.** D. Zagier, Appendix C, "Eigenvalues of the coprimality matrix", Theorem 1, in G. Mussardo, A. Giudici,
J. Viti, "The Coprime Quantum Chain", *J. Stat. Mech.* (2017) 033104, [arXiv:1701.02317](https://arxiv.org/abs/1701.02317).
`[LIDO — Apêndice C §1–§4 e eq. (97), texto completo extraído por pdftotext]`

Theorem 1 has three parts, and each covers a dossier:

| dossier | what the dossier asserts | where it is in Zagier |
|---|---|---|
| C-100 | λ₁(A_N)/N tends to the Euler product 0.67846226; multiplicative principal eigenvector, with w_p the positive root of w² + (p−1)w − (p−1) = 0 | Theorem 1(a), eq. (C1): λ₁ = ∏_p (p − 1 + √((p−1)(p+3)))/(2p) = 0.67846225243465570728; Theorem 1(c), eq. (C3): components (−p + 1 + √((p−1)(p+3)))/2, which is the same positive root |
| C-101 | λ_S/N → per-prime ∏, sign (−1)^\|S\|; trace → 0; energy → 6/π² | Theorem 1(b), eq. (C2): the whole spectrum converges to {0} ∪ {λ_D : D squarefree}, with the Galois conjugate giving the sign. Completeness is proved by tr((N⁻¹C)²) → 1/ζ(2) = Σ λ_D² |
| C-105 | spectral gap Δ_N/N → C_spec − P_{2,3} = 0.60902335 | the second largest eigenvalue tabulated by Zagier is λ₆ = 0.0694389046956844; the difference λ₁ − λ₆ gives the gap |

**Numerical check.**

- Command: `node -e` of this session, with λ₆ = λ₁ · 2/(3+√5) · 1/(2+√3).
  - Output: `lambda6=... 0.0694389046956844`, equal to Zagier's table.
  - The difference came out `gap=... 0.6090233477`, which matches the 0.60902335 of C-105.
- The same command did the Euler product up to the prime 2750159 and gave `0.678462268076`.
  - It is the value of (C1) with the slow convergence that Zagier himself points out before accelerating the product.

**What the legacy dossier did not have.** The precedence note of C-100 cited only Banerjee,
[arXiv:2506.10583](https://arxiv.org/abs/2506.10583), and not Zagier.

## 2. C-072 (generalization to Z[i]): not found

- **Web search.** An extended search (`"Zagier constant" coprimality Gaussian integers number field`) brought no
  result.
- **Sweep of Zagier's text.** `grep -c -i -E "gaussian|Z\[i\]|number field|ring of integers"`, run with GNU
  grep 3.0 over the extracted text (3554 lines), gave 0 hits.
  - Positive control: `Zagier`, 8 hits in the same file.
- **Reading.** `[juízo]` C-072 remains an open candidate. But it is the natural extension of a known theorem to another
  ring, and the search was short. Before any claim, one still has to look for the coprimality matrix over number
  fields.
- **And the dossier's constant is already contested.** OP-359 (accepted, blocked) measured that the value of C-072 is wrong at the
  sixth decimal place. The very product the claim states gives another number. Any use of C-072 awaits that correction.

## 3. C-075 (K5 in Paley by Legendre curves): not found, but the search was not the first

**Correction of the starting point.** The project sweep, done earlier in this session, listed C-075 as never searched.
That was wrong. The duplicate search (`git grep -l "C-075"` and `git grep -l -E "Zagier|1701\.02317"` in
`research/oportunidades` and `research/tarefas`, git 2.47.1) found
`research/tarefas/T-041/outbox/linhagens/stv/STV-precedencia-c5-t5.md`. It is a legacy precedence search, from 2026-06
to 2026-07, for the same formula.

- **What it read:**
  - the body of Evans–Pulham–Sheehan 1981, filed and validated on 12 primes;
  - Dawsey–McCarthy 2020;
  - Bhowmik–Barman;
  - Gallo–Videla 2025;
  - the trail of cyclotomic numbers.
- **What it concluded.** It found no direct formula for K₅(P_p), c₃(Γ) or T₅. The literature
  located stops at orders 3 and 4. The cyclotomic trail (Katre–Rajwade 1985) was left as the next reading.
- **What today's search adds.** Little. It is the same conclusion, now with grep and a positive control on the text of the two
  sources of 2020 and 2022.

**Today's search:**

- **Open sources.**
  - Dawsey & McCarthy (2020), [arXiv:2006.14716](https://arxiv.org/abs/2006.14716).
    `[LIDO — introdução; corpo varrido por grep]`
  - Bhowmik & Barman (2022), [arXiv:2205.03928](https://arxiv.org/abs/2205.03928).
    `[LIDO — introdução; corpo varrido por grep]`
  - Both treat orders 3 and 4. They cite the K4 formula in Paley of Evans–Pulham–Sheehan and that of Atanasov et al. For
    general m, Bhowmik & Barman give only asymptotics, in Peisert graphs.
- **Sweep of the two texts.** `grep -c -i -E "K_?5|order 5|order five|5-clique|cliques of order 5|k5"` (GNU
  grep 3.0).
  - Bhowmik & Barman (1315 lines): 0 hits. Positive control `order 4|K_?4|k4`: 24 hits.
  - Dawsey & McCarthy (1580 lines): 20 hits, all of notation (character indices such as `tk5` and the power
    `k^5` in the polynomial of the order-4 count). None treats a clique of order 5. Positive control: 44 hits.
- **Not read today.** The body of Evans–Pulham–Sheehan was not read today `[NÃO LIDO — nesta busca]`; the legacy search
  read it. The body of Atanasov et al. was not read `[NÃO LIDO]`. Three web searches brought no K5 formula.
- **Reading.** `[juízo]` An open candidate. The sum of the two searches is stronger than each one, but the cyclotomic trail
  and what came out after Gallo–Videla 2025 are still missing.

## 4. C-079 and C-082: a direct search does not apply

C-079 (amplification R_k) and C-082 (multiscale extension variance) are statements about objects that the lab itself
defined. There is nothing to search by name. A useful search would first have to translate each object into a
standard quantity, and that was not done.

## Record

- Opportunities opened by this note:
  - OP-1048: Zagier's precedence on the dossiers C-100, C-101 and C-105;
  - OP-1049: C-072 over number fields;
  - OP-1050: C-075, what is missing beyond the legacy search.
- Related, already opened earlier: OP-359 (constant of C-072) and OP-407 (the per-prime identities of C-101 are
  the Viète formulas).
- Extracted text of the sources: the session's scratchpad (ephemeral). The PDFs come from the URLs above.
