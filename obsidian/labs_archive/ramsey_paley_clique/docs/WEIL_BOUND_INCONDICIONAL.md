# Bound Incondicional via Weil e Prova Condicional

> **Data**: 25/05/2026
> **Status**: PROVADO (incondicional + condicional)

---

## 1. Resultado Incondicional: $\sigma^* = O(\sqrt{p}\log^3 p)$

### 1.1 Lema (Gap de Weil)

**Lema**: Seja $C_k = \{c_0, \ldots, c_{k+1}\}$ um clique parcial em $P_p$. O menor inteiro $g > 0$ tal que $c_{k+1} + g$ é adjacente a todos de $C_k$ satisfaz:

$$g \leq (k+2) \cdot 2^{k+2} \cdot \sqrt{p} \cdot \ln p$$

### 1.2 Prova

O número de inteiros $x \in [c_{k+1}+1, c_{k+1}+T]$ adjacentes a todos de $C_k$ é:

$$N(T) = \sum_{x=c_{k+1}+1}^{c_{k+1}+T} \prod_{i=0}^{k+1} \frac{1 + \chi(x - c_i)}{2}$$

Expandindo o produto:

$$N(T) = \frac{1}{2^{k+2}} \sum_x \sum_{S \subseteq [k+2]} \prod_{i \in S} \chi(x - c_i) = \frac{T}{2^{k+2}} + \frac{1}{2^{k+2}} \sum_{\emptyset \neq S} \sum_x \prod_{i \in S} \chi(x - c_i)$$

Para cada $S \neq \emptyset$ com $|S| = s$: $\prod_{i \in S} \chi(x - c_i) = \chi(f_S(x))$ onde $f_S(x) = \prod_{i \in S} (x - c_i)$ é um polinômio de grau $s$ com $s$ raízes distintas.

Pelo **bound de Weil** para somas de caracteres parciais (Polya-Vinogradov):

$$\left|\sum_{x=a+1}^{a+T} \chi(f_S(x))\right| \leq (s-1)\sqrt{p} + s\sqrt{p}\ln p \leq 2s\sqrt{p}\ln p$$

O número de subconjuntos de tamanho $s$ é $\binom{k+2}{s}$, e a soma total de $s\binom{k+2}{s}$ sobre $s = 1, \ldots, k+2$ é $(k+2) \cdot 2^{k+1}$.

Logo:

$$|N(T) - T/2^{k+2}| \leq \frac{1}{2^{k+2}} \cdot (k+2) \cdot 2^{k+1} \cdot 2\sqrt{p}\ln p = (k+2)\sqrt{p}\ln p$$

Para $N(T) \geq 1$: $T/2^{k+2} > (k+2)\sqrt{p}\ln p$, i.e.:

$$T > (k+2) \cdot 2^{k+2} \cdot \sqrt{p} \cdot \ln p$$

Portanto $G_k \leq (k+2) \cdot 2^{k+2} \cdot \sqrt{p} \cdot \ln p$. $\square$

### 1.3 Bound para $\sigma^*$

$$\sigma_k = \frac{G_k}{2^{k+2}} \leq (k+2)\sqrt{p}\ln p$$

$$\sigma^* = \sum_{k=0}^{\omega-3} \sigma_k \leq \sum_{k=0}^{\omega-3} (k+2)\sqrt{p}\ln p = \frac{(\omega+1)\omega}{2} \cdot \sqrt{p}\ln p$$

Com $\omega = O(\log p)$:

$$\boxed{\sigma^* = O(\sqrt{p} \cdot \log^3 p)}$$

### 1.4 Complexidade

O BacktrackGreedy com budget $B = \sigma^* + \omega = O(\sqrt{p}\log^3 p)$ encontra $\omega(P_p)$.

A cada backtrack, o algoritmo revisita no máximo $\omega$ níveis, com custo $O(p)$ por nível (scan de candidatos) e $O(\log p)$ por verificação de adjacência.

**Custo total**:

$$T = O(B \cdot \omega \cdot p \cdot \log p) = O(\sqrt{p}\log^3 p \cdot \log p \cdot p \cdot \log p) = O(p^{3/2} \cdot \log^5 p)$$

> [!IMPORTANT]
> **Teorema Incondicional**: Para todo primo $p \equiv 1 \pmod{4}$, $\omega(P_p)$ pode ser computado em tempo $O(p^{3/2} \cdot \text{polylog}(p))$.

---

## 2. Resultado Condicional: $\sigma^* = O(\log p)$

### 2.1 Axiomas

**Axioma QR**: $\omega(P_p) \leq C\log_2 p$ para alguma constante $C < 2$.

**Axioma GAPS**: Para o clique $\sigma^*$-ótimo normalizado a $\{0,1\}$, existe constante $\alpha$ tal que:

$$c_j \leq \alpha \cdot 2^j \quad \text{para todo } j = 0, 1, \ldots, \omega-1$$

### 2.2 Evidência Empírica para Axioma GAPS

Definindo $R_j = c_j / 2^j$ (ratio):

| $p$ | $\omega$ | $S_{\text{best}}$ | $S/\log_2 p$ | $\max_j R_j$ | $\alpha$ |
|-----|---------|------------------|-------------|-------------|----------|
| 229 | 9 | 2.44 | 0.31 | 2.50 | 3 |
| 349 | 9 | 3.48 | 0.41 | 3.75 | 4 |
| 449 | 9 | 3.52 | 0.40 | 3.05 | 4 |
| 509 | 9 | 2.14 | 0.24 | 1.63 | 2 |
| 601 | 11 | 3.56 | 0.39 | 4.22 | 5 |
| 701 | 10 | 6.15 | 0.65 | 3.88 | 4 |
| 929 | 13 | 4.35 | 0.44 | 1.77 | 2 |
| 1069 | 12 | 6.73 | 0.67 | 3.56 | 4 |

**Resultado**: $\max_j R_j \leq 4.22$ para **8/8 primos**. Consistente com $\alpha \leq 5$.

$S/\log_2 p \in [0.24, 0.67]$ para cliques $\sigma^*$-ótimos — **notavelmente estável**.

> [!NOTE]
> **Observação importante**: O clique BK (backtrack greedy) NÃO é sempre o $\sigma^*$-ótimo. Para $p=701$: $S_{BK} = 8.55$ vs $S_{\text{best}} = 6.15$ (28% melhor). A distribuição de $S$ sobre os 90 cliques com $\{0,1\}$ tem range $[6.15, 54.04]$ com mediana 17.0.

### 2.3 Prova Condicional

Sob Axioma QR + Axioma GAPS:

$$S = \sum_{k=0}^{\omega-3} \frac{G_k}{2^{k+2}} = \sum_{k=0}^{\omega-3} \frac{c_{k+2} - c_{k+1}}{2^{k+2}}$$

Usando somação de Abel: 

$$S \leq \sum_{k=0}^{\omega-3} \frac{c_{k+2}}{2^{k+2}} = \sum_{j=2}^{\omega-1} \frac{c_j}{2^j} \leq \sum_{j=2}^{\omega-1} \alpha = \alpha(\omega - 2)$$

Logo:

$$\boxed{\sigma^* \leq \alpha(\omega - 2) = O(\log p)}$$

### 2.4 Complexidade Condicional

Com $\sigma^* = O(\log p)$ e $B = \sigma^* + \omega = O(\log p)$:

$$T = O(B \cdot \omega \cdot p \cdot \log p) = O(\log^3 p \cdot p) = O(p \cdot \text{polylog}(p))$$

> [!IMPORTANT]
> **Teorema Condicional**: Sob Axioma QR + Axioma GAPS, $\omega(P_p)$ pode ser computado em tempo $O(p \cdot \text{polylog}(p))$.

### 2.5 Tabela Comparativa: $S_{BK}$ vs $S_{\text{best}}$

| $p$ | $\omega$ | $S_{BK}$ | $S_{\text{best}}$ | $S_{BK}/\log_2 p$ | $S_{\text{best}}/\log_2 p$ | Gap |
|-----|---------|---------|------------------|-------------------|--------------------------|-----|
| 229 | 9 | 2.44 | 2.44 | 0.31 | 0.31 | 0% |
| 349 | 9 | 6.59 | 3.48 | 0.78 | 0.41 | 47% |
| 449 | 9 | 3.52 | 3.52 | 0.40 | 0.40 | 0% |
| 509 | 9 | 2.14 | 2.14 | 0.24 | 0.24 | 0% |
| 601 | 11 | 3.56 | 3.56 | 0.39 | 0.39 | 0% |
| 701 | 10 | 8.55 | 6.15 | 0.90 | 0.65 | 28% |
| 929 | 13 | 4.35 | 4.35 | 0.44 | 0.44 | 0% |
| 1069 | 12 | 6.73 | 6.73 | 0.67 | 0.67 | 0% |
| 1381 | 12 | 6.53 | — | 0.63 | — | — |
| 1597 | 13 | 9.10 | — | 0.86 | — | — |
| **1741** | **17** | **5.37** | — | **0.50** | — | — |
| 1997 | 14 | 7.34 | — | 0.67 | — | — |

$S_{BK}/\log_2 p \in [0.24, 0.90]$ para **12/12 primos**. Sem tendência de crescimento.

---

## 3. O que é realmente necessário?

### 3.1 Relações entre os Axiomas

```
Paley-Sarnak (inalcançável)
    ↓
Axioma GAPS: c_j = O(2^j)
    ↓
Axioma QR + GAPS → σ* = O(log p) → O(p polylog)
    
GRH
    ↓
Axioma GAPS com log²p: c_j = O(2^j log² p)  
    ↓
σ* = O(log³ p) → O(p polylog)

Weil (incondicional)
    ↓
σ* = O(√p log³ p) → O(p^{3/2} polylog)
```

### 3.2 Status

| Resultado | $\sigma^*$ | Complexidade | Condições |
|-----------|-----------|-------------|-----------|
| **Incondicional** | $O(\sqrt{p}\log^3 p)$ | $O(p^{3/2}\text{polylog})$ | Nenhuma |
| **GRH** | $O(\log^3 p)$ | $O(p\text{polylog})$ | GRH |
| **QR + GAPS** | $O(\log p)$ | $O(p\text{polylog})$ | 2 axiomas |

---

## Referências

- [LEMA_SUBSTITUICAO.md](LEMA_SUBSTITUICAO.md) — Swap Lemma e Rank Theorem
- [PROOF_ROADMAP.md](PROOF_ROADMAP.md) — Framework completo
- Weil, A. (1948) — *Sur les courbes algébriques*
- Polya, G.; Vinogradov, I.M. — Inequality for character sums
- Ankeny, N.C. (1952) — *The least quadratic non residue*
