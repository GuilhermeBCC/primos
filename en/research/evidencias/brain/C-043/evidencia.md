---
id: EVD-A-BRAIN-C-043
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-06
atualizado_em: 2026-09-06
alvo: "[[research/evidencias/brain/C-043/evidencia.md#^A-BRAIN-C-043]]"
tipo_enunciado: estimativa
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-043
legado_status: CONFIRMED
legado_claim_sha256: ebdefcfabfd27f5a6fc471e67669d2e80a4e5c78d4b5ba6076c94b6cf404f9df
legado_evidencia_sha256: 0e57b17205c100a176867ded859bf9af40565711730dcba66f497dd0e0458837
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[fontes-legadas/brain/REGISTRY.md]]'
---

# Prepared dossier — C-043

*(English translation of `research/evidencias/brain/C-043/evidencia.md`. The Portuguese original is the dossier of record and the one the validator reads; front matter, ids, file names, digests and numbers are unchanged, including the original's thousands separators.)*

> [!afirmacao] A-BRAIN-C-043 — estimativa
> R_sieve(x) < 0 at every x measured in [10⁹, 10¹⁸], growing monotonically toward zero; the extrapolation `L + a/ln(x)` over the 9 points with x ≥ 10¹⁰ gives **L = -0.0289** (RMSE 6.5e-4), **conditional** on the declared exclusion of x = 10⁹ (GUE signature)
> Evidence: [[research/evidencias/brain/C-043/evidencia.md]]
^A-BRAIN-C-043

## Legacy state

- Status: CONFIRMED
- Scope: F-05
- Date: May

## Evidence recorded in the legacy

`auditoria_r_crivo.cpp` (self-contained: no arguments, inputs fixed in the source; compiling and running is the command). **Number corrected on 21/Aug by `RC-C-043`, partial correction: the value falls, not the sign.** The earlier `-0.034` was the limit of the 10-point fit (`+0.034148`, RMSE 0.0195) with the sign inverted, and none of the 10 measured points is worth -0.034 (the closest is -0.048). The 9-point fit has an RMSE 30× better; the 8-point one (control) gives -0.027486. **Rigor sustained: R2** — a single set of 10 points, one configuration, no independent method. `RC-C-043` finding 3 (`maior`) remains open and is not closed here: the exclusion of x = 10⁹ decides the sign and was not declared as a prior criterion; separating "converges to -0.029" from "grows slowly without limit" requires points at x ≥ 10¹⁹, which is a new measurement. The conclusion line of `auditoria_r_crivo.cpp` itself ("BOTH contradict") is wrong and is `OP-015`

## Limitations

Equivalent in phase `preparada`: it is not authoritative and does not alter the legacy claim. Classification and equivalence require review by the revisor-integrador.

## Provenance and reproduction

Source: [[fontes-legadas/brain/REGISTRY.md]]. SHA-256 of the file: `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`.
