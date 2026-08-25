---
id: EVD-A-BRAIN-C-100
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-100/evidencia.md#^A-BRAIN-C-100]]"
tipo_enunciado: limite
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-100
legado_status: CONFIRMED
legado_claim_sha256: 17f73219d1d2fd8d1498918b3cc50f22c937a9512496e9a1f8572cc8d39d0bff
legado_evidencia_sha256: 78fc71ea80d5a43f22d7f9062fc70f6ddd6f9711ba1374315950fc7f1ee25513
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-100

> [!afirmacao] A-BRAIN-C-100 — limite
> Limite espectral da coprimalidade: λ₁(A_N)/N → C_spec ≈ **0.67846226** (produto de Euler); autovetor principal **multiplicativo** sobre radicais, pesos w_p = raiz⁺ de w²+(p−1)w−(p−1)=0
> Evidência: [[research/evidencias/brain/C-100/evidencia.md]]
^A-BRAIN-C-100

## Estado legado

- Status: CONFIRMED
- Escopo: F-08
- Data: 16/jul

## Evidência registrada no legado

`20_coprime_eigenvector_weights.py`; verificação independente (8 casas). Contexto: grafo de coprimalidade (Erdős 1962) — **distinto** de Banerjee arXiv 2506.10583 (espectro finito). Originalidade não-verificada exaustivamente (§17); R4 formal aguarda truncagem N→∞ (Preprint 1 §3.1)

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.
