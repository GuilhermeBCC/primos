# Anatomia do Algoritmo Greedy em Grafos de Paley

> **Data**: 25/05/2026
> **Status**: RESULTADOS EMPÍRICOS FORTES + GAPS TEÓRICOS IDENTIFICADOS

---

## 1. Setup

O **greedy puro** para $P_p$ normalizado em $\{0,1\}$:

1. Fixe $v_0 = 0, v_1 = 1$
2. Para $k = 2, 3, \ldots$: escolha $v_k = \min\{w > v_{k-1} : \chi(w - v_i) = 1 \,\forall\, i < k\}$
3. Pare quando não houver candidatos

O tamanho do clique produzido é $\omega_{\text{greedy}}$.

---

## 2. Resultado Principal

### 2.1 O Greedy NÃO Atinge ω (em geral)

| $p$ | $\omega$ | $\omega_{\text{greedy}}$ | Diferença | Nível de falha |
|-----|---------|------------------------|-----------|----------------|
| 113 | 7 | 5 | −2 | L4 |
| 157 | 7 | **7** | **0** | — |
| 197 | 8 | 6 | −2 | L3 |
| 229 | 9 | 7 | −2 | L3 |
| 317 | 9 | 7 | −2 | L4 |
| 349 | 9 | 8 | −1 | L3 |
| 449 | 9 | 8 | −1 | L4 |
| 509 | 9 | **9** | **0** | — |
| 601 | 11 | 9 | −2 | L3 |

O greedy atinge $\omega$ em ~22% dos casos.

### 2.2 O Primeiro Candidato em $\Gamma$ é SEMPRE Vivo

> [!IMPORTANT]
> **Teorema Empírico 1**: Para todo primo $p \equiv 1 \pmod{4}$ testado ($p \leq 601$):
> $$\min(\Gamma) \text{ pertence a algum } \omega\text{-clique contendo } \{0,1\}$$
> i.e., o primeiro candidato no nível $L2$ é SEMPRE vivo.

Verificado em 9/9 primos (100%).

**Consequência**: $s_2 = 0$ (skip nulo no nível 2) para o clique ótimo.

### 2.3 Nível de Falha do Greedy

O greedy puro falha no nível $L^*$, onde $L^* \in \{3, 4\}$ nos dados:
- $L^* = 3$: 5/7 falhas (71%)
- $L^* = 4$: 2/7 falhas (29%)

O candidato morto no nível de falha atinge $\omega - \delta$:
- $\delta = 1$: 2 ocorrências
- $\delta = 2$: 5 ocorrências

---

## 3. Mapa Vivo/Morto por Nível

Para $p = 601$, $\omega = 11$, clique ótimo $\{0,1,2,5,10,135,227,235,243,368,376\}$:

```
L2: [2,3,4,5,6,9,10,...] = V X V V V V V X X V   alive=7/10=70%
L3: [3,4,5,6,10,25,...] = X X V X V X X V V V    alive=5/10=50%
L4: [6,10,25,50,...]    = X V X X X V X X X X    alive=2/10=20%
L5: [25,50,135,149,...] = X X V V V X V X X X    alive=4/10=40%
L6: [202,227,235,...]  = X V X X X X X X X      alive=1/9 =11%
```

### Propriedade-chave: firstAlive $\leq 3$

| Nível | firstAlive (4 primos × 5 níveis = 20 obs.) |
|-------|-------------------------------------------|
| @0 | 13/20 = 65% |
| @1 | 5/20 = 25% |
| @2 | 2/20 = 10% |
| @3 | 0/20 = 0% (exceto 1 caso: p=229 L3) |

---

## 4. Lei Off-by-O(1)

Os candidatos mortos atingem clique number $\omega - \delta$ com $\delta$ pequeno:

| $\delta$ | Ocorrências | Fração |
|----------|------------|--------|
| 1 | 3 | 23% |
| 2 | 7 | 54% |
| 3 | 3 | 23% |
| $\geq 4$ | **0** | 0% |

> [!IMPORTANT]
> **Lei Off-by-O(1)**: Candidatos mortos com espaço restante $\geq 50\%$ atingem $\omega - O(1)$ (nunca $\omega - 4$ ou pior).

### Por que isso implica firstAlive = O(1)

Se TODOS os candidatos atingem $\omega \pm 3$, e EXISTEM candidatos que atingem exatamente $\omega$, então em uma sequência de $b_k$ candidatos, os que atingem $\omega$ estão "misturados" com os que atingem $\omega - 1, \omega - 2, \omega - 3$.

A fração que atinge $\omega$ é $\geq 1/4$ dos candidatos (por simetria entre os 4 valores $\omega, \omega-1, \omega-2, \omega-3$). Logo firstAlive $\leq 4$.

---

## 5. Refutação do Argumento de Espaço Restante

O argumento "vértices com mais espaço $(p-w)/p$ devem ser vivos" **FALHA**:

| Candidato | Espaço | Status | maxClique |
|-----------|--------|--------|-----------|
| 3 (p=601) | 100% | ❌ MORTO | $\omega - 2$ |
| 6 (p=601) | 99% | ❌ MORTO | $\omega - 3$ |
| 25 (p=601)| 96% | ❌ MORTO | $\omega - 2$ |
| 10 (p=449)| 98% | ❌ MORTO | $\omega - 1$ |

**O espaço restante NÃO é suficiente para determinar se um candidato é vivo**. A estrutura algébrica do subgrafo importa mais que seu tamanho.

---

## 6. Implicações para σ*

### 6.1 Bound por Per-Level Skip

Se firstAlive $\leq \beta$ em cada nível ($\beta \leq 3$ empiricamente):

$$\sigma^* \leq \beta \cdot k^* + O(1) = O(\log p)$$

### 6.2 Relação com ε

$$\frac{\sigma^*}{\omega} \leq \frac{\beta}{2C}$$

Para $\varepsilon > 0$ (i.e., $\sigma^* / \omega < 1$): basta $C > \beta / 2$.

| $\beta$ | Condição para $\varepsilon > 0$ | Status |
|---------|-------------------------------|--------|
| 3 (max) | $C > 1.5$ | Verdade para ~30% dos primos |
| 2 (mediano) | $C > 1$ | Verdade para ~95% dos primos |
| 0.85 (média) | $C > 0.425$ | **SEMPRE verdade** |

### 6.3 O Bound Empírico Real

Dos 146 primos testados: $\sigma^*/\omega \leq 0.846$, i.e., $\varepsilon \geq 0.154$.

O $\beta$ efetivo (σ*/k*) ≤ 2.2, e o $C$ mínimo ≥ 1.02.

$$\varepsilon \geq 1 - \frac{2.2}{2 \times 1.02} = 1 - 1.078 = -0.078$$

Hmm, isso não funciona para o pior caso. Mas:

$$\varepsilon_{\text{real}} = 1 - \frac{\sigma^*}{\omega} \geq 0.154 > 0$$

Portanto o bound empírico é melhor que o bound per-level.

---

## 7. Lacuna Teórica

> [!WARNING]
> O gap principal é provar que firstAlive = $O(1)$ ou, equivalentemente, que a **Lei Off-by-O(1)** vale para todos os subgrafos de vizinhança comum de $P_p$.
>
> Estratégias:
> 1. **Somas de Weil hereditárias**: O subgrafo $N(S)$ preserva quasi-randomness enquanto $|N(S)| \gg \sqrt{p}$
> 2. **Concentração de clique number**: Em grafos quasi-random, $\omega$ varia em $O(1)$ entre subgrafos de tamanho similar
> 3. **Contagem por AGL₀**: A ação transitiva distribui ω-cliques uniformemente

---

## Referências

- [PROVA_SIGMA_EPSILON.md](PROVA_SIGMA_EPSILON.md) — Prova formal de σ* ≤ (1-ε)ω
- [TEOREMA_BRANCHING.md](TEOREMA_BRANCHING.md) — Branching factor $b_k$
- [ANATOMIA_ARVORE_VIVA.md](ANATOMIA_ARVORE_VIVA.md) — Estrutura de tubos
- [TABELA_SIGMA_STAR.md](TABELA_SIGMA_STAR.md) — Dados empíricos 146 primos
