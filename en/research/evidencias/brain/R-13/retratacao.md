---
id: RET-R-13
tipo_documento: avaliacao.retratacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
tipo_enunciado: retratacao
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: R-13
legado_classe: confirmada
legado_claim_sha256: 060f7ae9b3148fa9f9778cb0d530a1b39b72ceb5e50d55ccb812c18ba463740c
legado_motivo_sha256: 637449b3f4003d6495a77924a3b530245365fd58c024f77dec4c09be0ad72038
legado_evidencia_sha256: cb6bfc5b4d97cf33ae8477d8fcd4ab3d6e0a2cdbbfc90d69a6bcdd53b67001da
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
---

# Prepared retraction — R-13

*(English translation of `research/evidencias/brain/R-13/retratacao.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, file names and digests are unchanged.)*

> **Class: CONFIRMED.** Confirmed brings the claim down to retracted;
> pending only **suspends** it as contested. A weak retraction does not bring down a result —
> that is why a retraction based on 1 seed brought down a valid result on 2026-05-11.

## Retracted statement

"Exact" formula of c₅(Γ)/c₇ (R3, 01/Jun): 3·c₅(Γ) − 2·O₂₅₆ + 10·O₁₁ = 3p⁵ − 315p³ + 14712p − 43560

## Reason declared in the legacy

**Semantic** error: the orbit `0_rep0x0_sz1` is T[0]=(p-2)(p-3)(p-4)(p-5)(p-6), not c₅(Γ); O₂₅₆ and O₁₁ are pure polynomials in p. Hence the relation is a **formal identity in ℤ[p]** — verified = 0 at composite/negative/zero/rational (1/2) p — without Frobenius traces nor Legendre symbols. It survived 5 blind out-of-sample predictions with zero error; no statistical control catches a semantic error (origin of the gate AGENTS.md §44). It never entered the REGISTRY (shield §41 worked)

## Evidence declared in the legacy

`labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/c7_independent_audit.py` (8 layers, reconfirmed 20/Jul); counter-audit §29 (5 BigInt layers) + verification of the identity at non-primes; P-016

## Artifact that supports the class

labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/c7_independent_audit.py (8 layers, reconfirmed 20/Jul); counter-audit of Article 29 in BigInt (5 layers) and verification of the identity at non-prime p

## Claims affected

*(no claim in the record points to this retraction)*

> Date declared in the legacy: 06/Jun (record 20/Jul).
