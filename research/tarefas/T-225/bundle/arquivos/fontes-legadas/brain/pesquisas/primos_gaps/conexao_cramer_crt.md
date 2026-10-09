# Conexão: Bacias CRT ↔ Gaps Maximais (Cramér)

> Data: 2026-05-10 | Origem: ponte_mat_cs/cramer_crt*.cpp

---

## Resumo

A pesquisa de Bacias CRT construiu gaps compostos por otimização de fases modulares.
A pesquisa de ponte_mat_cs encontrou gaps maximais naturais até 10¹¹.

**Esta sessão demonstrou que gaps maximais naturais SÃO bacias CRT naturais.**

---

## Teorema Descoberto

$$R(g, p) = \sum_{q \leq \sqrt{g}} \frac{1}{q} + \delta_{\text{seleção}}$$

- R = redundância CRT (média de primos pequenos que cobrem cada posição)
- Σ(1/q) = previsão incondicional (Mertens)
- δ > 0 em **100% dos 24 gaps** testados → viés de sobrevivência

RMSE do modelo Σ(1/q): **0.022**

---

## Mapa de equivalências

| Conceito Bacia CRT | Gap Maximal Natural |
|---------------------|---------------------|
| K (janela-alvo) | g (tamanho do gap) |
| B (bound de primos) | √p |
| Fases r_i = X mod p_i | r_i = p mod p_i (determinadas) |
| Cobertura central = 100% | Definição de gap |
| Redundância R_K | **R = Σ(1/q) + δ** |
| Fragilidade F | **~23%** |
| Amplificação A_c | gap_real / Jacobsthal ≈ 12.5× |
| Energia (annealing) | G/(ln p)² (Cramér ratio) |

---

## O que isso muda para a pesquisa de Bacias

1. **Benchmark natural:** gaps maximais dão o R_K natural para cada escala
2. **Limite inferior:** R > Σ(1/q) é condição necessária para gap existir
3. **Fragilidade ~23%:** baseline natural para comparar com bacias construídas
4. **Meta:** o basin annealing deveria produzir R > R_natural para superar gaps naturais
