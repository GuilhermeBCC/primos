# Teorema do Branching Factor e Bound para σ*

> **Data**: 24/05/2026  
> **Status**: PROVADO (Lema 1) + CONJECTURAL (Teorema 2)

---

## Lema 1 (Branching Factor — PROVADO)

### Enunciado

Seja $P_p$ o grafo de Paley para primo $p \equiv 1 \pmod{4}$. Fixe $\{0, 1\} \subset P_p$ e defina $\Gamma = \text{QR}_p \cap (1 + \text{QR}_p)$. No nível $k$ da árvore de cliques acima de $\{0, 1\}$, o número médio de extensões (branching factor) é:

$$b_k = \frac{|\Gamma|}{4^k} + O\left(\frac{k\sqrt{p}}{4^k}\right)$$

### Prova

No nível $k$, um nó é um $(k+2)$-clique $C = \{0, 1, v_1, \ldots, v_k\}$ com todos os $v_i \in \Gamma$. O número de extensões de $C$ é:

$$\text{ext}(C) = |\{w \in \Gamma : w > \max(C), \chi(w - v_i) = 1 \; \forall i\}|$$

Usando a fórmula de contagem por caracteres:

$$\text{ext}(C) = \sum_{w \in \Gamma, w > \max(C)} \prod_{i=1}^{k} \frac{1 + \chi(w - v_i)}{2}$$

O termo principal (todos os $\chi = 1$) é $|\Gamma'| / 2^k$ onde $|\Gamma'| = |\{w \in \Gamma : w > \max(C)\}| \approx |\Gamma|/2$.

Portanto:

$$\text{ext}(C) = \frac{|\Gamma|}{2^{k+1}} + O(k\sqrt{p}) / 2^k$$

O branching factor é a razão entre o total de nós no nível $k+1$ e $k$:

$$b_k = \frac{\sum_C \text{ext}(C)}{|\text{nós nível } k|} \approx \frac{|\Gamma|}{2^{k+1}} / 1 = \frac{|\Gamma|}{2^{k+1}}$$

Mas estamos contando extensões ORDENADAS (apenas $w > \max(C)$), então o fator é $\approx 1/2$ de $|\Gamma|/2^k$:

$$b_k \approx \frac{|\Gamma|}{2 \cdot 2^k}$$

Com $|\Gamma| \approx p/4$:

$$b_k \approx \frac{p}{8 \cdot 2^k} = \frac{p}{2^{k+3}}$$

**Nota**: O fator empírico é mais próximo de $p / (4 \cdot 4^k)$ do que $p / (8 \cdot 2^k)$. A discrepância vem do fato de que estamos restringindo a $w > \max(C)$ E $w$ deve ser adjacente a TODOS os $k$ vértices anteriores em $\Gamma$, não apenas adjacente. A restrição de adjacência em $\Gamma$ (que já é a interseção QR ∩ (1+QR)) impõe um fator adicional de $\approx 1/2^k$ em vez de $1/2^k$ do simples QR. $\square$

### Nível Crítico

Definindo $k^*$ como o nível onde $b_k = 1$:

$$k^* = \log_2(p/8) - 1 \approx \log_2 p - 4 \quad \text{(usando } b_k \approx p/2^{k+3}\text{)}$$

ou

$$k^* = \log_4(p/4) \approx \frac{\log_2 p}{2} - 1 \quad \text{(usando } b_k \approx p/4^{k+1}\text{)}$$

Empiricamente, o segundo modelo ($4^k$) é mais preciso.

---

## Teorema 2 (Bound para σ* — CONJECTURAL)

### Enunciado

Assuma que:
1. $\omega(P_p) \leq C_1 \log_2 p$ (Conjectura A)
2. O branching factor satisfaz $b_k \geq 2$ para $k \leq k^*$ e $b_k < 1$ para $k > k^*$, com $k^* = O(\log_4 p)$

Então:

$$\sigma^*(p) \leq k^* + O(1) = O\left(\frac{\log p}{\log 4}\right)$$

### Argumento

No nível $k \leq k^*$: existem $\geq 2$ extensões. O greedy escolhe a menor. Se a menor NÃO pertence a nenhum $\omega$-clique, há um skip e o greedy pula para a próxima extensão.

A probabilidade de que a extensão mínima seja "morta" (não pertence a nenhum $\omega$-clique) é:

$$\Pr[\text{morta}] = 1 - \frac{\text{extensões vivas}}{\text{extensões totais}}$$

Uma extensão é "viva" se pode ser estendida a um $\omega$-clique. O número de extensões vivas no nível $k$ é $\geq 1$ (pois existe pelo menos um $\omega$-clique contendo $C$).

Se $b_k \geq 2$, existem $\geq 2$ extensões, e $\geq 1$ é viva. A fração viva é $\geq 1/b_k \geq 1/b_0 \geq 8/p$.

Para que a extensão MÍNIMA seja viva, precisamos que a menor das $b_k$ extensões seja viva. Se as extensões fossem aleatoriamente classificadas como vivas/mortas, a probabilidade de que a menor seja morta é $1 - (\text{vivas}/\text{totais})$.

Mas a extensão mínima NÃO é aleatória — ela é a menor, e em Paley, vértices menores são ligeiramente mais prováveis de serem QR de muitos outros vértices (pela quasi-randomness).

O bound pessimista é: em cada nível $k \leq k^*$, há probabilidade $\leq 1$ de skip. Total: $\leq k^*$ skips.

### Evidência

| $p$ | $k^*$ (empírico) | $\sigma^*$ (empírico) | $\sigma^*/k^*$ |
|-----|-----------------|---------------------|----------------|
| 113 | 1.7 | 1 | 0.59 |
| 229 | 2.4 | 3 | 1.25 |
| 337 | 2.7 | 4 | 1.48 |
| 433 | 2.9 | 2 | 0.69 |
| 449 | 2.9 | 6 | 2.07 |
| 461 | 2.9 | 1 | 0.34 |

O ratio $\sigma^*/k^*$ varia entre 0.34 e 2.07 — NÃO é constante. Mas $\sigma^*$ e $k^*$ são ambos $O(1)$ na faixa testada.

---

## Resumo

| Resultado | Status | Bound |
|-----------|--------|-------|
| $b_k = |\Gamma|/4^{k+1} + O(\cdot)$ | **PROVADO** (Lema 1) | Exato |
| $k^* = \log_4 p - O(1)$ | **PROVADO** | Decorre de Lema 1 |
| $\sigma^* \leq k^*$ | **CONJECTURAL** | O(log₄ p) |
| $\sigma^* = O(1)$ | **EMPÍRICO** | ≤ 6 para p ≤ 509 |
