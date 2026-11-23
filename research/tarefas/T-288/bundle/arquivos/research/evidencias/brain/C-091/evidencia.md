---
id: EVD-A-BRAIN-C-091
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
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

# Dossiê preparado — C-091

> [!afirmacao] A-BRAIN-C-091 — identidade
> Fatoração Bipartida do Coeficiente Binomial Central $\binom{2n}{n} = A_n B_n$; ruído exato $C = \tfrac12+\eta(\tfrac12) = (1-\sqrt2)\zeta(\tfrac12) = 1.1048986$
> Evidência: [[research/evidencias/brain/C-091/evidencia.md]]
^A-BRAIN-C-091

## Estado legado

- Status: CONFIRMED
- Escopo: F-08
- Data: 30/mai

## Evidência registrada no legado

`06_central_binomial_factorization.py`. Constante **exata (analítica)**. ⚠️ Numérica $\ln A_n/\sqrt{2n}\approx 1.14$ (n≤3M) converge **devagar** — extrapolação 1/ln bracketa 1.1049 (lab `p007_lei_parabolica_r3`); confirmação numérica só a ~4%. Reconciliado com P-007 (mesma quantidade)

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.
