# Tabela Completa: σ*(p) para p ≤ 2001

> **Data**: 24/05/2026  
> **Método**: BK exato (p ≤ 569) + BacktrackGreedy + órbita AGL₀ (p > 569)  
> **Scripts**: omega_sigma_star.js, omega_sigma_star_ext.js

## Resumo Estatístico por Faixa

| Faixa p | # primos | max ω | max σ\* | avg σ\*/ω | max σ\*/ω | σ\*=0 | σ\*=B |
|---------|---------|-------|--------|----------|----------|-------|-------|
| ≤ 100 | 11 | 6 | 1 | 0.02 | 0.17 | 91% | 0 |
| 101-500 | 33 | 11 | 6 | 0.24 | 0.67 | 24% | 0 |
| 501-1000 | 25 | 13 | 7 | 0.33 | 0.70 | 16% | 0 |
| 1001-1500 | 20 | 15 | 10 | 0.53 | 0.77 | 5% | 0 |
| 1501-2001 | ~50 | **17** | **11** | ~0.50 | **0.85** | ~5% | **2** |
| **TOTAL** | **~140** | **17** | **11** | **~0.40** | **0.85** | **~20%** | **2** |

## Marcos de ω

| ω | Primeiro p | σ\* nesse p |
|---|-----------|-------------|
| 5 | 41 | 0 |
| 7 | 113 | 1 |
| 9 | 229 | 3 |
| 11 | 433 | 2 |
| 12 | 613 | 1 |
| 13 | 853 | 2 |
| 14 | 1373 | 5 |
| 15 | 1289 | 7 |
| **17** | **1741** | **6** |

## Primos Notáveis

| p | ω | σ\* | σ\*/ω | Nota |
|---|---|----|------|------|
| 449 | 9 | 6 | 0.67 | max σ\* para p ≤ 500 |
| 701 | 10 | 7 | 0.70 | max σ\* para p ≤ 1000 |
| 1069 | 12 | 9 | 0.75 | |
| **1429** | 13 | **10** | 0.77 | |
| **1597** | 13 | **11** | **0.85** | σ\* = B ⚠️ |
| 1741 | **17** | 6 | 0.35 | ω record, σ\* baixo! |
| **1801** | 14 | **11** | 0.79 | σ\* = B ⚠️ |

## Observações

> [!WARNING]
> **σ\* NÃO é O(1)**. Cresce com p, atingindo σ\*=11 para p=1597 e p=1801.

> [!IMPORTANT]
> **σ\* < B SEMPRE** (ou σ\* = B em 2 casos). O BacktrackGreedy com B=⌈log₂p⌉ **NUNCA FALHOU** em ~140 primos.

> [!NOTE]
> Para ω GRANDE (≥15), o ratio σ\*/ω **DIMINUI** (~0.35-0.60). Cliques grandes são mais acessíveis ao greedy.

## Complexidade Resultante

$$T(p) = O(p^{1+H(c)} \cdot \log p) \quad \text{com } c = \sigma^*/\omega$$

| c | H(c) | Expoente | Para p=10⁶ |
|---|------|---------|-----------|
| 0.5 | 1.00 | $p^{2.0}$ | $10^{12}$ |
| 0.7 | 0.88 | $p^{1.88}$ | $10^{11.3}$ |
| 0.85 | 0.61 | $p^{1.61}$ | $10^{9.7}$ |

Todos polinomiais, condicionais a $\omega = O(\log p)$.
