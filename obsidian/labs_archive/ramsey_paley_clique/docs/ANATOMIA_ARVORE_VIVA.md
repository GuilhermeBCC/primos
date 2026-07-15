# Anatomia da Árvore Viva: Estrutura Fina dos Cliques em Paley

> **Data**: 24/05/2026  
> **Status**: RESULTADO EMPÍRICO FUNDAMENTAL

---

## 1. O Resultado

Na árvore de cliques acima de $\{0, 1\}$ em $P_p$, definimos:

- **Nó vivo** no nível $k$: um $(k+2)$-subclique que pode ser estendido a um $\omega$-clique
- **Nó morto**: um subclique que NÃO pode ser estendido

### Tabela: $P_{461}$ ($\omega = 9$)

| Nível $k$ | Nós totais | **Nós vivos** | Fração | Vivos/vivos_{k-1} |
|-----------|-----------|-------------|--------|-------------------|
| 0 | 1 | 1 | 100% | — |
| 1 | 114 | **11** | 9.6% | 11.0 |
| 2 | 3186 | **17** | 0.5% | 1.5 |
| 3 | 28684 | **21** | 0.07% | 1.2 |
| 4 | 92106 | **21** | 0.02% | 1.0 |
| 5 | 110796 | **22** | 0.02% | 1.0 |
| 6 | 48384 | **22** | 0.05% | 1.0 |
| 7 | 6624 | **22** | 0.3% | 1.0 |
| 8 | 198 | **22** | 11.1% | 1.0 |
| 9 | 22 | **22** | 100% | 1.0 |

### Tabela: $P_{229}$ ($\omega = 7$)

| Nível $k$ | Nós totais | **Nós vivos** | Fração | Vivos/vivos_{k-1} |
|-----------|-----------|-------------|--------|-------------------|
| 0 | 1 | 1 | 100% | — |
| 1 | 56 | **17** | 30.4% | 17.0 |
| 2 | 756 | **43** | 5.7% | 2.5 |
| 3 | 3240 | **59** | 1.8% | 1.4 |
| 4 | 4900 | **67** | 1.4% | 1.1 |
| 5 | 2688 | **71** | 2.6% | 1.1 |
| 6 | 504 | **72** | 14.3% | 1.0 |
| 7 | 72 | **72** | 100% | 1.0 |

---

## 2. A Estrutura de "Tubos"

### Observação Fundamental

O número de nós vivos é **quase constante** ao longo dos níveis!

$$\text{vivos}(k) \approx N_{0,1} = \frac{4c_\omega\binom{\omega}{2}}{p(p-1)} \quad \text{para } k \geq 2$$

Em $P_{461}$: $N_{0,1} \approx 22$ e vivos(k) = 17, 21, 21, 22, 22, 22, 22, 22 para k=2,...,9.

### Interpretação: Tubos Quase-Lineares

Os $\omega$-cliques formam **$\sim N_{0,1}$ "tubos"** na árvore:

```
Nível 0: {0,1} (raiz)
         |
Nível 1: 11 ramos vivos (de 114 totais)
         |
Nível 2: 17 ramos vivos (alguns se bifurcam)
         |
Nível 3: 21 ramos vivos (quase todos lineares)
         |
  ...    |
Nível 9: 22 folhas (= N_{0,1})
```

A maioria dos tubos se estabelece no nível 1-2 e depois segue um **caminho linear** até a folha. O branching "vivo" é $\approx 1$ após o nível 2.

### Fórmula

$$\text{vivos}(k) = N_{0,1} - \delta(k)$$

onde $\delta(k) \geq 0$ conta as "fusões" — pares de $\omega$-cliques que compartilham os primeiros $k+2$ vértices mas divergem depois. $\delta(k)$ decresce com $k$: no nível $\omega$, $\delta = 0$ (todos os cliques são distintos).

---

## 3. Implicações para σ*

### Por que σ* = O(1)

O greedy segue o ramo MÍNIMO. No nível 1, existem 11 ramos vivos entre 114 candidatos. A probabilidade de que o ramo mínimo (menor vértice de $\Gamma$) seja vivo é $\approx 11/114 \approx 10\%$.

Se o ramo mínimo é morto, o greedy precisa de 1 skip para chegar ao primeiro ramo vivo. Quantos ramos mortos vêm ANTES do primeiro vivo?

Se os ramos vivos estão distribuídos uniformemente entre os 114 candidatos, o menor ramo vivo tem posição $\approx 114/11 \approx 10$. Portanto, o greedy precisa de $\approx 10$ skips no nível 1 para encontrar um tubo vivo.

**Mas**: empiricamente min_alive = YES no nível 1! O menor ramo SEMPRE é vivo no nível 1!

Isto sugere que os vértices menores de $\Gamma$ são preferencialmente parte de $\omega$-cliques — um fenômeno de "bias" do greedy.

### Os Skips Ocorrem nos Níveis 2-3

No nível 2, min_alive = NO. O greedy entra num tubo vivo no nível 1, mas no nível 2, o sub-ramo mínimo pode ser morto. Aqui é onde ocorre o primeiro skip.

No nível 3-4, a mesma coisa: poucos ramos vivos entre muitos mortos.

**Total de skips** = número de níveis onde o greedy erra + custo de cada erro (quantos mortos antes do próximo vivo).

Como o branching vivo é $\approx 1$ nos níveis 3+, os erros são "raros" e "baratos" (o próximo ramo vivo está logo depois).

### Bound

Se no nível $k$, existem $b_k$ ramos totais e $a_k$ ramos vivos:

$$\text{skips no nível } k \leq b_k - a_k \approx b_k \quad \text{(quando } a_k \ll b_k\text{)}$$

Mas com multipath (sobre os $\sim N_{0,1}$ tubos), o σ* é:

$$\sigma^* = \min_{\text{tubo } t} \sum_{k} \text{skips}_k(t)$$

O tubo com menos skips é aquele cujos vértices estão mais perto do mínimo em cada nível.

---

## 4. Tabela Completa

| $p$ | $\omega$ | $N_{0,1}$ | min_alive k=1 | Primeiro NO |
|-----|---------|----------|--------------|-------------|
| 41 | 3 | 5 | YES | k=2 |
| 73 | 3 | 40 | YES | k=2 |
| 97 | 4 | 70 | **NO** | k=1 |
| 113 | 5 | 21 | YES | k=2 |
| 137 | 5 | 126 | YES | k=2 |
| 173 | 6 | 84 | YES | k=2 |
| 229 | 7 | 72 | YES | k=2 |
| 337 | 7 | 135 | YES | k=2 |
| 461 | 9 | 22 | YES | k=2 |

**p=97 é a exceção**: min_alive = NO no nível 1. Mas σ\*(97) = 1 → apenas 1 skip basta.

Para TODOS os outros primos: **o ramo mínimo no nível 1 é vivo** (min_alive = YES para k=1).

---

## 5. Quantificação: $N_{0,1,v_1}$

Definimos $v_1 = \min(\Gamma)$ — o menor vértice de $\Gamma = \text{QR} \cap (1+\text{QR})$, que é a escolha do greedy no nível 1.

$N_{0,1,v_1}$ = número de $\omega$-cliques contendo $\{0, 1, v_1\}$.

| $p$ | $\omega$ | $v_1$ | $|\Gamma|$ | $N_{0,1}$ | $N_{0,1,v_1}$ | fração |
|-----|---------|-------|-----------|----------|-------------|--------|
| 41 | 3 | 2 | 9 | 5 | 1 | 20% |
| 73 | 3 | 2 | 17 | 40 | 12 | 30% |
| **97** | **4** | **2** | **23** | **70** | **0** | **0% ❌** |
| 113 | 5 | 2 | 27 | 21 | 5 | 23.8% |
| 137 | 5 | 2 | 33 | 126 | 28 | 22.2% |
| 173 | 6 | 10 | 42 | 84 | 12 | 14.3% |
| 229 | 7 | 4 | 56 | 72 | 2 | 2.8% |
| 337 | 7 | 2 | 83 | 135 | 13 | 9.6% |
| 433 | 9 | 2 | 107 | 55 | 13 | 23.6% |
| 461 | 9 | 5 | 114 | 22 | 6 | 27.3% |

### Observações

1. **p=97 é a ÚNICA exceção** com $N_{0,1,v_1} = 0$
2. Para todos os outros primos: $N_{0,1,v_1} \geq 1$ ✅
3. A fração $N_{0,1,v_1}/N_{0,1}$ oscila entre 2.8% e 30% — NÃO tende a 0
4. O $v_1$ é quase sempre 2 (pois $1 \in \text{QR}$ e $2 = 1+1 \in 1+\text{QR}$, e $2 \in \text{QR} \iff p \equiv \pm 1 \pmod 8$)

### Conjecturas

> [!IMPORTANT]
> **Conjectura Fraca (Nível 1 Vivo)**: Para todo primo $p \equiv 1 \pmod 4$ suficientemente grande, $N_{0,1,v_1} \geq 1$.
>
> **Conjectura Forte (σ\* Bounded)**: $\sigma^*(p) \leq C$ para constante absoluta $C$.
>
> A Conjectura Fraca implica $B_1 = 0$ no skip profile, reduzindo σ\* a skips nos níveis 2+.

---

## Referências

- [TEOREMA_BRANCHING.md](TEOREMA_BRANCHING.md): Decaimento do branching factor
- [DENSIDADE_SIGMA_STAR.md](DENSIDADE_SIGMA_STAR.md): Argumento de densidade
- [omega_sigma_star.js](../src/omega_sigma_star.js): Computação de σ*
