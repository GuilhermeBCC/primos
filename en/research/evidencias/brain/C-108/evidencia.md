---
id: EVD-A-BRAIN-C-108
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-31
alvo: "[[research/evidencias/brain/C-108/evidencia.md#^A-BRAIN-C-108]]"
tipo_enunciado: resultado_negativo
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
  - argumento_teorico
legado_id: C-108
legado_status: CONFIRMED
legado_claim_sha256: 273f40e8928283b1708226395c0226d11bf6da80b0ac7f7d25e409f349046ed2
legado_evidencia_sha256: 83162d7b27c03d11a7fe3fcf2536df3b173da79b49b82b94fb082166c5649785
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Prepared dossier — C-108

*(English translation of `research/evidencias/brain/C-108/evidencia.md`. The Portuguese original is the dossier of record; front matter, ids and digests unchanged. Decimal commas/points follow the original: the Portuguese "78.495" is a thousands separator.)*

> [!afirmacao] A-BRAIN-C-108 — resultado_negativo
> **R-09 wall (obstruction, negative result):** the estimator $S(X)=\sum_{p\le X}a_p/\sqrt p$ for M₂ of $L(E,s)$ measures the **trivial diagonal variance** $\sum a_p^2/p\sim X/\ln X$ (Sato-Tate), which is **order-invariant**; hence $\|S(X)\|\sim\sqrt{X/\ln X}$ forces $\theta\to0.5^-$ (measured ≈0.44) **with or without GRH**. The M₂ thermometer **does not transfer** from ζ to $L(E,s)$ without subtracting the diagonal term
> Evidence: [[research/evidencias/brain/C-108/evidencia.md]]
^A-BRAIN-C-108

## Legacy state

- Status: CONFIRMED
- Scope: F-02
- Date: 20/jul

## Evidence recorded in the legacy

`labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md`: $E(X)=\sum a_p^2/p \to \pi(X)$ — mean of $a_p^2/p \to 1$, the 2nd moment of Sato-Tate: measured $0.9415 \to 0.9976$ over 9 scales up to $X=10^6$ (78.495 primes). The ratio $E/(X/\ln X)$ is **not** constant (1.084 → 1.107 at $5\cdot10^4$ → 1.082 at $10^6$): the apparent stability in $[2\cdot10^3, 2\cdot10^4]$ is a cancellation of two opposite drifts, with $\pi(X)/(X/\ln X)$ falling from 1.1515 to 1.0845. Order invariance confirmed by shuffle (§27). Verified (not assumed by analogy) at Guilherme's request. **Closes P-009 Claim 2** (which asked for "C-076", an occupied ID) as a citable obstruction — ⛔ it is **NOT evidence of GRH**. It explains R-09/R-10. Basis of §3.1 of paper 10

## Limitations

Equivalent in phase `preparada`: it is not authoritative and does not alter the legacy claim. Classification and equivalence require review by the revisor-integrador.

## Provenance and reproduction

Source: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 of the file: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.
