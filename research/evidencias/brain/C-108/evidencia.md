---
id: EVD-A-BRAIN-C-108
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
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
legado_evidencia_sha256: 2675b2ad33e580cd9483f6b50631a3a8df61e5d1c1428ff687582fb04970d9e5
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-108

> [!afirmacao] A-BRAIN-C-108 — resultado_negativo
> **Muro R-09 (obstrução, resultado negativo):** o estimador $S(X)=\sum_{p\le X}a_p/\sqrt p$ para M₂ de $L(E,s)$ mede a **variância trivial diagonal** $\sum a_p^2/p\sim X/\ln X$ (Sato-Tate), que é **invariante à ordem**; logo $\|S(X)\|\sim\sqrt{X/\ln X}$ força $\theta\to0.5^-$ (medido ≈0.44) **com ou sem GRH**. O termômetro M₂ **não transfere** de ζ para $L(E,s)$ sem subtrair o termo diagonal
> Evidência: [[research/evidencias/brain/C-108/evidencia.md]]
^A-BRAIN-C-108

## Estado legado

- Status: CONFIRMED
- Escopo: F-02
- Data: 20/jul

## Evidência registrada no legado

`labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md`: razão $\sum a_p^2/p \div (X/\ln X)\approx1.09$ **constante em 4 escalas**; invariância à ordem confirmada por shuffle (§27). Verificado (não suposto por analogia) a pedido do Guilherme. **Encerra P-009 Claim 2** (pedia "C-076", ID ocupado) como obstrução citável — ⛔ **NÃO é evidência de GRH**. Explica R-09/R-10. Base da §3.1 do paper 10

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.
