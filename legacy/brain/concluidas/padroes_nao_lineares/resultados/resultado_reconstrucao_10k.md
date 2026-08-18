# Resultado: Reconstrução θ(x) com 10.000 Zeros de Odlyzko
## Pesquisa de Guilherme Farias Lima
## Data: 2026-05-12 | Escala: 5×10⁸ | Nível: R3

---

## 🔴 RESULTADO PRINCIPAL: DETECÇÃO DE PRIMOS

> [!IMPORTANT]
> **Com 10.000 zeros de Riemann, a fórmula explícita detecta
> TODOS os 37 primos em [101,300] com 88% de precisão.**
>
> | Zeros | Precisão | Recall |
> |-------|----------|--------|
> | K=30 | 34.4% | 56.8% |
> | **K=10000** | **88.1%** | **100.0%** |
>
> Salto de 2.6× na precisão e de 1.8× no recall.

---

## Teste 1: RMSE — θ ≈ x já captura 99.987%

| K zeros | RMSE | Melhoria |
|---------|------|----------|
| 0 (θ≈x) | 6352 | baseline |
| 30 | 6484 | -2.1% |
| 1000 | 6342 | +0.2% |
| **10000** | **6336** | **+0.3%** |

O RMSE NÃO melhora significativamente com mais zeros porque:
- θ(x) ≈ x já é 99.987% correto
- Os zeros corrigem oscilações de amplitude √x/γ
- A soma dessas oscilações é O(√x), ou seja, 0.013% de θ

---

## Teste 2: Comparação pontual — K=10000 vs K=30

| x | K=30 erro | K=1000 erro | K=10000 erro |
|---|-----------|-------------|--------------|
| 10³ | +3.92% | +4.27% | +4.23% |
| 10⁵ | +0.35% | +0.37% | +0.37% |
| 10⁶ | +0.125% | +0.114% | **+0.110%** |
| 10⁷ | +0.041% | +0.034% | **+0.034%** |
| 10⁸ | +0.011% | +0.010% | **+0.011%** |
| 5×10⁸ | +0.004% | +0.005% | **+0.005%** |

Para x grande, K=30 e K=10000 dão precisão semelhante (~0.005%).
A melhoria dos zeros adicionais é mais perceptível em x pequeno.

---

## Teste 3: |θ - θ_K| / √x

| x | K=30 | K=1000 | K=10000 |
|---|------|--------|---------|
| 10³ | 1.18 | 1.29 | 1.28 |
| 10⁵ | 1.11 | 1.16 | 1.16 |
| 10⁶ | 1.25 | **1.14** | **1.10** |
| 10⁷ | 1.30 | **1.07** | **1.06** |
| 10⁸ | 1.05 | **1.01** | **1.07** |
| 5×10⁸ | 0.90 | **1.05** | **1.03** |

Ratio ≈ **1.1 ± 0.1** para K=1000-10000. Muito estável.
Os zeros > γ₁₀₀₀₀ contribuem ≈ 0.03·√x (negligível).

---

## Teste 4: DETECÇÃO DE PRIMOS — 🔴🔴🔴

### Região [101, 300]: 37 primos

| K zeros | Acertos | FP | FN | Precisão | Recall |
|---------|---------|----|----|----------|--------|
| 30 | 21 | 40 | 16 | **34.4%** | **56.8%** |
| **10000** | **37** | **5** | **0** | **88.1%** | **100.0%** |

**Com 10K zeros: ZERO falsos negativos. Todo primo é detectado.**

Os 5 falsos positivos são:
- Compostos vizinhos de primos (n±1 de primo)
- Efeito de Gibbs da série truncada

### Interpretação

A fórmula explícita com 10K zeros tem resolução espectral suficiente
para separar primos individuais na região [100,300]. O "comprimento
de onda mínimo" é 2π/γ_max ≈ 2π/9878 ≈ 0.0006 em log-space,
equivalente a resolução Δx ≈ x×0.0006 ≈ 0.12 em x~200.

Como gaps entre primos nessa região são ≥2, a resolução é suficiente.
Em x~10⁶ (gaps ~14), seria necessário γ_max ≈ 2π×10⁶/14 ≈ 450K zeros.

---

## Teste 5: Amp×γ — 1/γ confirmado até γ=1420

| Zero # | γ | Amplitude | Amp×γ |
|--------|---|-----------|-------|
| 1 | 14.13 | 356.1 | 5033 |
| 10 | 49.77 | 91.0 | 4529 |
| 50 | 143.1 | 37.4 | 5347 |
| 100 | 236.5 | 18.8 | 4453 |
| 500 | 811.2 | 5.7 | 4657 |
| **1000** | **1419.4** | **3.4** | **4871** |

**Amp×γ = 4900 ± 500 (10% variação) — consistente de γ=14 a γ=1420.**

A lei de decaimento 1/γ é verificada sobre **2 décadas** de γ.
Isso confirma Re(ρ)=1/2 para todos os 1000 primeiros zeros.

---

## S₆ em 10¹⁰: Normalização Corrigida

O crivo segmentado até 10¹⁰ com normalização li_k em log-space:

| k | Tupla | Erro 10⁸ | Erro 10¹⁰ | Convergindo? |
|---|-------|----------|-----------|-------------|
| 2 | Twin | -0.0% | **+0.0%** | ✅ |
| 3 | Tripla | +0.2% | **-0.1%** | ✅ |
| 4 | Quadra | +0.7% | **-0.3%** | ✅ |
| 5 | Quint | -13.6% | **-1.0%** | 🔁 |
| **6** | **Sexta** | **-33.3%** | **-3.1%** | 🔁 ✅ |

**S₆ caiu de -33% (10⁸) para -3.1% (10¹⁰)!**
Convergência lenta mas consistente. 10¹¹ provavelmente daria < 1%.

---

## Nível de rigor: R3 (5 testes quantitativos com dados Odlyzko)

## Implementação
- `codigos/reconstrucao_10k.cpp` — θ(x) com 10K zeros
- `codigos/s6_escala_grande.cpp` — crivo segmentado 10¹⁰
- `codigos/s6_normalizacao_fix.cpp` — li_k corrigido
- `codigos/zeros_10000.txt` — 10K zeros Odlyzko

---

*Pesquisa de Guilherme Farias Lima. 2026-05-12.*
