---
id: EVD-A-BRAIN-C-081
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-081/evidencia.md#^A-BRAIN-C-081]]"
tipo_enunciado: estimativa
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-081
legado_status: CONFIRMED
legado_claim_sha256: 7ae33aa388ec703dd6b8a65235f3c41560ca2b1e5dec6bafd3b033c77c3e8db4
legado_evidencia_sha256: 93029532df5bed63569101c5f387882614784b56d7588f7eeae32e0be97a3743
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-081

> [!afirmacao] A-BRAIN-C-081 — estimativa
> Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)
> Evidência: [[research/evidencias/brain/C-081/evidencia.md]]
^A-BRAIN-C-081

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 24/mai

## Evidência registrada no legado

`complexity_analysis.js`, consistente com ω=O(log p)

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

⚠️ **O número transcrito não regenera.** `complexity_analysis.js` usa 8 primos e mede tempo de swap, não a razão `ω₀/ln p`; o 1.17 é a média exata dos **5** primos de `pattern_search.js` (evidência de C-078), valor 1.1741. Sobre a amostra declarada (95 primos, p≤1201) a medição exata dá **1.5512**, com deriva 1.4123 → 1.6872 e ω(P₁₂₀₁)=13. O rótulo `ω = O(log p)` é falso por citação (Graham–Ringrose, via ω ≥ n(p)). Fonte: [[research/evidencias/externas/MED-C081-omega-exato-ate-1493.md]]. **Retratação não executada** — pendente do rito de `AGENTS.md §2.5` por [[research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md]].

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.
