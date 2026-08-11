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
legado_registry_sha256: 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463
---

# Retratação preparada — R-13

> **Classe: CONFIRMADA.** Confirmada derruba o claim para retratado;
> pendente apenas o **suspende** como contestado. Retratação fraca não derruba resultado —
> foi por isso que uma retratação de 1 seed derrubou um resultado válido em 2026-05-11.

## Enunciado retratado

"Fórmula 'exata' de c₅(Γ)/c₇ (R3, 01/jun): 3·c₅(Γ) − 2·O₂₅₆ + 10·O₁₁ = 3p⁵ − 315p³ + 14712p − 43560"

## Motivo declarado no legado

Erro **semântico**: a órbita `0_rep0x0_sz1` é T[0]=(p-2)(p-3)(p-4)(p-5)(p-6), não c₅(Γ); O₂₅₆ e O₁₁ são polinômios puros em p. Logo a relação é **identidade formal em ℤ[p]** — verificada = 0 em p composto/negativo/zero/racional (1/2) — sem traços de Frobenius nem símbolos de Legendre. Sobreviveu a 5 predições cegas out-of-sample com erro zero; nenhum controle estatístico pega erro semântico (origem do gate AGENTS.md §44). Nunca entrou no REGISTRY (blindagem §41 funcionou)

## Evidência declarada no legado

`labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/c7_independent_audit.py` (8 camadas, reconfirmado 20/jul); contra-auditoria §29 (5 camadas BigInt) + verificação de identidade em não-primos; P-016

## Artefato que sustenta a classe

labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/c7_independent_audit.py (8 camadas, reconfirmado 20/jul); contra-auditoria do Artigo 29 em BigInt (5 camadas) e verificacao da identidade em p nao-primo

## Claims atingidos

*(nenhum claim do registro aponta para esta retratação)*

> Data declarada no legado: 06/jun (registro 20/jul).
