---
id: EVD-A-BRAIN-C-112
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-06
atualizado_em: 2026-09-06
alvo: "[[research/evidencias/brain/C-112/evidencia.md#^A-BRAIN-C-112]]"
tipo_enunciado: no_go
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - demonstracao_formal
  - evidencia_computacional
legado_id: C-112
legado_status: CONFIRMED
legado_claim_sha256: c112d97f982d9709fcb504eca9bc6d5fa5ec72ae6406ea218b248d4ceb18a75c
legado_evidencia_sha256: 1d2e2957d314f1bd130f85b83d5cc9cb2db1ea3fd8307738b27da70a9d1cce44
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[fontes-legadas/brain/REGISTRY.md]]'
---

# Prepared dossier — C-112

*(English translation of `research/evidencias/brain/C-112/evidencia.md`. The Portuguese original is the dossier of record; front matter, ids and digests unchanged.)*

> [!afirmacao] A-BRAIN-C-112 — no_go
> **Spectral barrier (no_go):** cospectral strongly regular graphs with the same parameters (n, r, λ, μ) are not distinguished by any level 𝒫_k of the algebraic hierarchy
> Evidence: [[research/evidencias/brain/C-112/evidencia.md]]
^A-BRAIN-C-112

## Legacy state

- Status: CONFIRMED
- Scope: F-09
- Date: 30/mai

## Evidence recorded in the legacy

`TEOREMA_COMPLETUDE.md` §8 (Theorem 4, Fundamental Limit), with a proof closed by ∎ and verification Shrikhande vs L(K₄), both SRG(16,6,2,2): persistent collision in 𝒫_k for k=1..8. **Born on 21/Aug from the split of `C-097` requested by finding 1 of `RC-C-097`; depends_on C-097.** Step 1 of the smallest fix was executed in this round and the barrier is an **own result, not a corollary**: it is labeled Theorem 4 in a document that reserves "Corollary" for §5 (Corollaries 1–3); the proof adds an ingredient absent from the equivalence — the closure in dimension 3 of the algebra span{I, A, J−I−A} of the SRG; and it carries its own, narrower hypothesis. ⚠️ **Scope corrected at the split:** `C-097` asserted the barrier for cospectral graphs **in general**, and the proof of §8 establishes only for cospectral SRGs **with the same parameters** — measured by `research/entregas/T-011-c-097.md`. Rigor to be assigned by whoever migrates: an impossibility statement only reaches R3+ with a proof or an exhaustive sweep of the space, and the Shrikhande/L(K₄) pair is a sample. `C-096` records that FWL with egonets **overcomes** this barrier, and §8 explains why (egonets carry non-polynomial information in A): there is no tension between C-096 and C-112

## Limitations

Equivalent in phase `preparada`: it is not authoritative and does not alter the legacy claim. Classification and equivalence require review by the revisor-integrador.

## Provenance and reproduction

Source: [[fontes-legadas/brain/REGISTRY.md]]. SHA-256 of the file: `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`.
