# Relação Quadrado-Primo — Resumo Final

> **Status:** CONCLUÍDO | 18 fatos, 16 provas (P3-P18), 10 scripts Python

---

## Principais Descobertas

| Prova | Descoberta | Verificação |
|:-----:|------------|:-----------:|
| P3 | **6/π² converge** como fração squarefree | Erro 10⁻⁶ ✅ |
| P7 | **Primos = camada ω=1 do sqfree** (10.93%) | π(5M)/Q(5M) ✅ |
| P5,P8 | **Primos indistinguíveis de compostos sqfree** em resíduos mod | ✅ |
| P9-deep | **Gaps forçam deficiência sqfree** (CAUSAL) | ✅ |
| P11 | **R_sq/n = ∏(1-2/p²) ≠ (6/π²)²** — ANTI-CORRELAÇÃO | ✅ |
| P13 | **Primos nas bordas** de runs não-sqfree: **1.48×** excesso | ✅ |
| P14 | **Fragilidade prediz sqfree**: **1.53×** | 71.9% vs 45.1% ✅ |
| P15 | **C₂ = (16/π²) × ∏R(p)** — 6/π² dentro da constante de Hardy-Littlewood | Algebricamente exato ✅ |
| P10 | **Espectro de μ²** dominado por freq 1/p² | Fourier rank 1 ✅ |
| P17-18 | **Invisibilidade**: ω e vazio primorial invisíveis a R_sq | spread 0.000356 ✅ |

## Cadeia Causal Completa

```
P3: 6/π² existe → P7: Primos = camada ω=1 → P5,P8: Indistinguíveis em resíduos
  → P9-deep: Gaps forçam deficiência (CAUSAL) → P12: Selberg opera no sqfree
  → P13: Inversão: primos nas bordas (1.48×) → P14: Ponte CRT (fragilidade 1.53×)
  → P15: C₂ contém 6/π² → P11: Anti-correlação → P10: Espectro 1/p²
  → P17-P18: Invisibilidade total
```

## Inovações

1. **Causalidade gaps→sqfree**: prova de que gaps entre primos FORÇAM deficiência squarefree (P9-deep)
2. **Decomposição algébrica de C₂**: C₂ = (16/π²) × ∏R(p) — liga Hardy-Littlewood ao fundo squarefree
3. **Anti-correlação**: R_sq/n = ∏(1-2/p²) ≠ (6/π²)² — pairs de sqfree se repelem
4. **Invisibilidade**: dentro do sqfree, nem ω nem o vazio primorial afetam R_sq

## Desafios / Limitações

- **"Camada p² é a ÚNICA visível"**: testado apenas com R_sq (aditivo 2-point); falta testar funções multiplicativas k-point com k>2
- **K_crit ~ 1.93 × p_B**: ajuste linear simples, ratio cresce para k grandes (2.65 para k=25) — pode ser sublinear em log
- **Fato 8 redundante**: funde-se com fato 13 (C₂ exato)
- **3 erros de contagem**: header dizia 15 fatos (são 18) e 13 scripts (são 10) — corrigidos na revisão

## Constantes Verificadas

| Constante | Valor |
|-----------|:-----:|
| 6/π² | 0.60792710... ✅ |
| (6/π²)² | 0.36957... ✅ |
| ∏(1-2/p²) | 0.32311... ✅ |
| C₂ (Hardy-Littlewood) | 1.32032... ✅ |
| 16/π² | 1.62114... ✅ |

## Arquivos-chave
- `revisao_final.md` — auditoria completa
- `constante_quadratica_6_pi2.md` — teoria do fundo 6/π²
- `relacao_quadrado_primo.md` — síntese principal
- `binomio_primorial.md` — teoria do binômio
- `codigos/` — 10 scripts de provas + 4 auxiliares
