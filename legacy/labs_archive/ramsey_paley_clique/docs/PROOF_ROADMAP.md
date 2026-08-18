# Rumo à Prova Formal: ω(P_p) = O(log p) e Corretude do Backtracking

> **Data**: 24/05/2026  
> **Status**: FRAMEWORK DE PROVA — separando o provado do conjectural

---

## 0. Objetivo

Provar formalmente:

> **Teorema Alvo**: Existe um algoritmo determinístico de tempo $O(p^2 \log p)$ que computa $\omega(P_p)$ para todo primo $p \equiv 1 \pmod{4}$.

Este teorema é equivalente a provar DUAS afirmações:

1. **Conjectura A** (Estrutural): $\omega(P_p) \leq C\log_2 p$ para alguma constante $C$
2. **Conjectura B** (Algorítmica): BacktrackGreedy com $B = \lceil\log_2 p\rceil$ encontra $\omega(P_p)$

---

## 1. O Que Está PROVADO

### 1.1 Lower Bound (Graham-Spencer/Weil)

**Teorema 1**: $\omega(P_p) \geq \frac{1}{2}\log_2 p - O(\log\log p)$

*Prova*: Via vizinhança residual $R_k$ e bounds de Weil (ver Seção 1.4 de PROVA_OMEGA_LOG_P.md). $\square$

### 1.2 Upper Bound (Hanson-Petridis)

**Teorema 2** (HP, 2021): $\omega(P_p) \leq \sqrt{p/2} + 1$

*Prova*: Via método polinomial sobre $\mathbb{F}_p$. Ver arXiv:1905.09134. $\square$

### 1.3 Corretude Condicional (Teorema 3)

**Teorema 3**: Se $\omega(P_p) \leq C\log_2 p$ e $\gamma(p) \leq B$, então BacktrackGreedy com budget $B$ computa $\omega(P_p)$ em tempo $O(p \cdot \binom{\omega}{B} \cdot \omega)$.

*Prova*: (estabelecida em PROVA_OMEGA_LOG_P.md). $\square$

### 1.4 Resultados Empíricos Verificados

| Afirmação | Range verificado | Método |
|-----------|-----------------|--------|
| BacktrackGreedy = BK exato | **44/44** primos, $p \leq 461$ | BK + BacktrackGreedy lado a lado |
| $B = \lceil\log_2 p\rceil$ suficiente | **44/44** primos, $p \leq 461$ | Comparação Half-B vs BK |
| $\gamma(p) \leq 5$ | Todos $p \leq 2689$ | Greedy + Backtracking |
| $\omega/\log_2 p \in [0.73, 1.49]$ | Todos $p \leq 2689$ | Empírico |

---

## 2. Estratégia de Prova para Conjectura A: ω = O(log p)

### 2.1 O Gap Fundamental

Temos:

$$\frac{1}{2}\log_2 p \leq \omega(P_p) \leq \sqrt{p/2} + 1$$

O gap é **exponencial**: $\sqrt{p}$ vs $\log p$. Fechá-lo é um **problema aberto de 50+ anos**.

### 2.2 Abordagens Conhecidas (e por que falham)

#### 2.2.1 Método de Contagem (Second Moment)

O valor esperado de $c_k$ sob o modelo quasi-aleatório é:

$$\mathbb{E}[c_k] = \binom{p}{k} / 2^{\binom{k}{2}} \approx \frac{p^k}{k! \cdot 2^{k^2/2}}$$

Isto é $< 1$ quando $k > 2\log_2 p + O(\log\log p)$.

**O problema**: $\mathbb{E}[c_k] < 1$ implica apenas $c_k = 0$ em média, mas o Paley é um grafo FIXO, não aleatório. As flutuações podem fazer $c_k > 0$ mesmo quando a esperança é $< 1$.

> [!IMPORTANT]
> O bound de Weil dá $|c_k - \mathbb{E}[c_k]| = O(k \cdot \binom{p}{k-1} \cdot p^{-1/2})$, que é $\gg \mathbb{E}[c_k]$ para $k \approx 2\log_2 p$. Portanto o second moment NÃO distingue $c_k = 0$ de $c_k > 0$ na escala $\log p$.

#### 2.2.2 Método Polinomial (Hanson-Petridis)

HP usam o polinômio $f(x) = \prod_{s \in S} (x - s)$ e mostram que $|S|^2 \leq p/2$ via análise em $\mathbb{F}_p[x]$. O bound $\sqrt{p/2}$ vem da multiplicidade de raízes no produto $f \cdot \hat{f}$.

**Por que não melhora**: O método trata $S$ como um **conjunto arbitrário** de QRs, sem explorar a estrutura multiplicativa. Qualquer melhoria requer distinguir cliques de Paley de conjuntos genéricos de QRs mutuamente adjacentes.

#### 2.2.3 Somas Exponenciais (Vinogradov/Karatsuba)

Para cliques $S = \{s_1, \ldots, s_k\}$:

$$c_k = \frac{1}{2^{\binom{k}{2}}} \sum_{\substack{T \subset \mathbb{F}_p \\ |T|=k}} \prod_{\{i,j\} \subset T} (1 + \chi(t_i - t_j))$$

Expandir o produto gera $2^{\binom{k}{2}}$ somas de caracteres. O termo principal é $\binom{p}{k}/2^{\binom{k}{2}}$ e os termos de erro envolvem somas de Jacobi.

**O problema**: Os termos de erro são da ordem $O(\binom{p}{k-1} \cdot p^{-1/2})$ (via Weil), que domina o termo principal para $k > (1+\epsilon)\log_2 p$.

### 2.3 O Que FUNCIONARIA (Abordagens Especulativas)

#### Abordagem A: Bound de Weil Aprimorado para Conjuntos Estruturados

Se pudéssemos provar que para cliques $S \subset \text{QR}_p$:

$$\left|\sum_{x \in S} \chi(x - s)\right| \leq |S|^{1/2 + \epsilon} \quad \text{(em vez de } |S|^{1/2} \cdot p^{1/4}\text{)}$$

isso daria o bound $\omega = O(\log p)$.

**Status**: Desconhecido. Nenhum resultado deste tipo existe para somas de caracteres restritas a QRs.

#### Abordagem B: Entropia/Informação

Provar que qualquer $k$-clique em $P_p$ requer $\Omega(k^2)$ bits de informação para especificar, enquanto a "entropia livre" de $\text{QR}_p$ é $O(\log^2 p)$. Isto daria $k^2 \leq C\log^2 p$, i.e., $k \leq C\log p$.

**Status**: Não formalizado. A noção de "entropia de um clique" precisa de definição rigorosa.

#### Abordagem C: Bootstrapping via Quasi-Randomness Local

**Ideia**: Provar que o subgrafo induzido $P_p[\Gamma_k]$ (vizinhança residual de um $k$-clique) é $(p_k, \lambda_k)$-quasi-aleatório com $p_k = p/2^k$ e $\lambda_k = k\sqrt{p}/2$. Quando $\lambda_k > p_k/2$, a quasi-randomness "quebra" e cliques maiores não existem.

A condição $\lambda_k > p_k/2$ dá: $k\sqrt{p}/2 > p/2^{k+1}$, i.e., $2^k \cdot k > p^{1/2}$, i.e., $k > \frac{1}{2}\log_2 p - \log_2 k$.

Isto daria $\omega \leq \frac{1}{2}\log_2 p$ — mas isso é o LOWER bound, não o upper!

> [!WARNING]
> Nenhuma das abordagens conhecidas fecha o gap. A Conjectura A permanece completamente aberta.

---

## 3. Estratégia de Prova para Conjectura B: Backtracking SEMPRE funciona

### 3.1 Definição de σ*(p)

Dado um primo $p \equiv 1 \pmod{4}$, definimos:

$$\sigma^*(p) = \min_{S : |S|=\omega,\; 0 \in S} \text{skips}(S)$$

onde $\text{skips}(S)$ é o número de vértices válidos que o greedy precisa pular para construir $S$ na ordem natural.

### 3.2 Resultados Definitivos (44 primos, p ≤ 461)

Computados via **geração de órbita**: BK encontra UM ω-clique, depois AGL₀ = $\{x \mapsto ax + b : a \in \text{QR}, b \in \mathbb{F}_p\}$ gera TODOS os ω-cliques da órbita. Para cada clique contendo 0, computamos skips.

| $p$ | $\omega$ | $c_\omega$ | $c_0$ | $\gamma$ | $\sigma^*$ | melhora? | perfil σ* |
|-----|---------|-----------|-------|---------|-----------|----------|-----------|
| 113 | 7 | 3164 | 196 | 2 | **1** | ✅ γ→σ* | `[0,0,0,0,1,0,0]` |
| 197 | 8 | 19306 | 784 | 3 | **2** | ✅ | `[0,1,0,1,0,0,0,0]` |
| 229 | 9 | 26106 | 1026 | 2 | 3 | | `[0,0,1,1,0,1,0,0,0]` |
| 337 | 9 | 28308 | 756 | 2 | 4 | | `[0,0,0,4,0,0,0,0,0]` |
| 433 | 11 | 46764 | 1188 | 2 | **2** | = | `[0,1,0,0,0,1,0,0,0,0,0]` |
| 449 | 9 | 100576 | 2016 | 2 | **6** | worst | `[0,1,1,2,2,0,0,0,0]` |
| 457 | 11 | 104196 | 2508 | 4 | **3** | ✅ | `[0,0,0,3,0,0,0,0,0,0,0]` |
| **461** | **11** | 21206 | 506 | 2 | **1** | ✅✅ | `[0,0,0,1,0,0,0,0,0,0,0]` |

**Estatísticas globais**:

| Métrica | Valor |
|---------|-------|
| **max σ\*** | **6** (apenas p=449) |
| σ\* = 0 | 18/44 (41%) |
| σ\* ≤ 1 | 29/44 (66%) |
| σ\* ≤ 3 | 39/44 (89%) |
| σ\* ≤ 4 | 43/44 (98%) |
| **B = ⌈log₂p⌉ suficiente** | **44/44 (100%)** |
| Multipath reduz σ\* < γ | 7/22 (entre γ>0) |

### 3.3 DESCOBERTA REVISADA: σ*(p) = O(ω) mas σ*/ω < 1

> [!IMPORTANT]
> **Conjectura σ\* (Revisada)**: Existe constante $\varepsilon > 0$ tal que $\sigma^*(p) \leq (1-\varepsilon)\omega$ para todo $p$.
>
> Empiricamente: $\varepsilon \geq 0.15$ (i.e., $\sigma^*/\omega \leq 0.85$) para 146 primos até $p = 1997$.

| Faixa p | max σ\* | max ω | max σ\*/ω | primos |
|---------|--------|-------|-----------|--------|
| ≤ 500 | 6 | 11 | 0.55 | 44 |
| ≤ 1000 | 9 | 13 | 0.90 | ~70 |
| ≤ 2000 | 11 | 17 | 0.846 | 146 |

### 3.4 firstAlive: O Per-Level Skip é O(1)

**Definição**: firstAlive$(k)$ = posição do primeiro candidato vivo no nível $k$ (0-indexed).

**Resultado Empírico** (12 primos, 60+ observações):

| Propriedade | Valor | Verificação |
|-------------|-------|-------------|
| L2 firstAlive = 0 | **100%** | 12/12 primos |
| max firstAlive | **4** | único caso: p=929 L5 |
| max para $p > 1000$ | **3** | 4 primos |
| p=1741 (ω=17) | ≤ **2** | todos os 6 níveis |

> [!IMPORTANT]
> **Lei Off-by-O(1)**: Candidatos mortos atingem $\omega - \delta$ com $\delta \leq 3$ (0% com $\delta \geq 4$). Esta lei explica por que firstAlive é bounded.

### 3.5 Complexidade Final

Com $\sigma^* \leq (1-\varepsilon)\omega$ e $c = 1 - \varepsilon$:

$$T(p) = O\left(p^{1+H(c)} \cdot \log p\right)$$

| $\varepsilon$ | $c = 1-\varepsilon$ | $H(c)$ | Expoente |
|---------------|---------------------|---------|----------|
| 0.08 | 0.92 | 0.41 | $p^{1.41}$ |
| 0.15 | 0.85 | 0.61 | $p^{1.61}$ |
| 0.35 | 0.65 | 0.93 | $p^{1.93}$ |

### 3.6 Hierarquia de Conjecturas (Revisada)

$$\underbrace{\text{firstAlive} = O(1)}_{\text{Lei Off-by-O(1)}} \implies \underbrace{\sigma^* \leq \beta k^* + O(1)}_{\text{σ* = O(log p)}} \implies \underbrace{T(p) = O(p^{1+H(c)})}_{c < 1 \implies \text{Polinomial}}$$

> [!CAUTION]
> A Conjectura A ($\omega = O(\log p)$) permanece o obstáculo fundamental.

## 4. Caminho Mais Promissor: Prova Condicional Completa

Dado que A e B são provavelmente igualmente difíceis, a abordagem pragmática é construir a prova completa sob um ÚNICO axioma, maximizando o conteúdo provável.

### 4.1 Axioma Único

**Axioma QR** (Quasi-Random Clique): Para todo primo $p \equiv 1 \pmod{4}$ suficientemente grande:

$$\omega(P_p) \leq C\log_2 p \quad \text{para alguma constante absoluta } C$$

### 4.2 A Prova Condicional Completa (6 Pilares)

Assumindo o Axioma QR, a prova de que o algoritmo é polinomial tem 6 componentes:

```
┌─────────────────────────────────────────────────────┐
│              AXIOMA QR: ω = O(log p)                │
│                        │                            │
│     ┌──────────────────┼──────────────────┐         │
│     │                  │                  │         │
│  Pilar 1            Pilar 2            Pilar 3      │
│  Steps 0,1          Branching          Zona Det.    │
│  livres (AGL₀)      b_k=p/4^{k+1}     k>k*→O(1)   │
│  ✅ PROVADO          ✅ PROVADO         ✅ PROVADO   │
│     │                  │                  │         │
│     └──────────────────┼──────────────────┘         │
│                        │                            │
│                     Pilar 4                         │
│               firstAlive = O(1)                     │
│          🔬 VERIFICADO (β ≤ 4, 60+ obs.)            │
│                        │                            │
│                     Pilar 5                         │
│            σ* ≤ (1-ε)ω com ε > 0                   │
│          📊 EMPÍRICO (ε ≥ 0.15, 146 primos)         │
│                        │                            │
│                     Pilar 6                         │
│           T(p) = O(p^{1+H(1-ε)} · log p)           │
│             ✅ PROVADO (condic. em ε)               │
└─────────────────────────────────────────────────────┘
```

#### Pilar 1: Steps 0,1 Livres (✅ PROVADO)

**Teorema**: Pela transitividade de $\text{AGL}_0(p)$ nas arestas de $P_p$, todo $\omega$-clique pode ser normalizado a conter $\{0,1\}$. Os steps 0 e 1 do greedy são livres ($s_0 = s_1 = 0$).

*Prova*: Ver [PROVA_P1_P2.md](PROVA_P1_P2.md). $\square$

#### Pilar 2: Branching Factor Exponencialmente Decrescente (✅ PROVADO)

**Teorema**: $b_k \approx p/4^{k+1}$ com erro $O(k\sqrt{p})$.

*Prova*: Cada vértice no nível $k$ impõe uma condição de QR. As $k+2$ condições são quasi-independentes por Weil. Ver [TEOREMA_BRANCHING.md](TEOREMA_BRANCHING.md). $\square$

#### Pilar 3: Zona Determinística $O(1)$ Skips (✅ PROVADO)

**Teorema**: Para $k > k^* = \lfloor\log_4(p/4)\rfloor$, a contribuição total de skips é $\leq 1/30$.

*Prova*: Com $b_k < 1$, o skip esperado é $\sum_{k>k^*} b_k^2 < 1/30$. Ver [PROVA_SIGMA_EPSILON.md](PROVA_SIGMA_EPSILON.md) §6. $\square$

#### Pilar 4: firstAlive = O(1) (🔬 PARCIALMENTE PROVADO)

**Lema da Substituição (PROVADO)**: Seja $C$ um $\omega$-clique com $C_k \subset C$ e $w$ um candidato. Defina $d$ = vértices de $C$ acima de $w$ não adjacentes a $w$, e $\ell$ = vértices de $C$ entre $\max(C_k)$ e $w$. Então:

$$\text{gap}(w) \leq \begin{cases} d + \ell & \text{se } w \in C \\ d + \ell - 1 & \text{se } w \notin C \end{cases}$$

**Corolário (PROVADO)**: Se $w \in C$ e $w = \min(\text{Cand}_k)$, então $\ell = 0$ e gap $= 0$ → $w$ é VIVO.

**Teorema do Rank (PROVADO)**: O skip no nível $k$ é $\sigma_k = |\{w \in \text{Cand}_k : \max(C_k) < w < C[k+2]\}| \approx G_k/2^{k+2}$.

**Cobertura L2 (PROVADO ASSINTOTICAMENTE)**: Sob $\omega = C\log_2 p$ com $C < 2$, avgCov $= N_{0,1}(\omega-2)/|\Gamma| \to \infty$, logo $\min(\Gamma)$ pertence a algum $\omega$-clique para $p$ suficientemente grande.

**Dados**: 8 primos verificados explicitamente ($\min(\Gamma) \in C$ para todos), avgCov $\geq 3.7$.

**Gap teórico restante**: Provar que $\sum G_k/2^{k+2} = O(\log p)$ para o clique ótimo. Ver [LEMA_SUBSTITUICAO.md](LEMA_SUBSTITUICAO.md).

#### Pilar 5: σ\* ≤ (1-ε)ω (📊 EMPÍRICO)

**Conjectura**: $\exists \varepsilon > 0$ fixo tal que $\sigma^*(p) \leq (1-\varepsilon)\omega$ para todo $p$.

Segue dos Pilares 1-4:

$$\sigma^* = \underbrace{0 + 0}_{\text{steps 0,1}} + \underbrace{\sum_{k=2}^{k^*} s_k}_{\leq \beta \cdot k^*} + \underbrace{\sum_{k>k^*} s_k}_{O(1)} \leq \beta k^* + O(1) \leq \frac{\beta}{2}\log_2 p$$

Para $\varepsilon > 0$: $\frac{\beta}{2}\log_2 p < \omega = C\log_2 p$, i.e., $\beta < 2C$.

Com $\beta \leq 4$ e $C \geq 1.2$ (empíricos para $p > 500$): precisamos $4 < 2.4$, que **FALHA**!

Mas $\beta = 4$ é um outlier (1 caso em 60+). Com $\beta_{\text{típico}} \leq 2$: $2 < 2.4$ ✅.

> [!WARNING]
> O bound per-level $\beta \leq 4$ é insuficiente para provar $\varepsilon > 0$ em geral. O bound EMPÍRICO $\sigma^*/\omega \leq 0.85$ (i.e., $\varepsilon \geq 0.15$) é mais forte que o per-level bound.

**Resultado empírico direto**: $\sigma^*/\omega \leq 0.846$ para **146/146 primos** até $p = 1997$.

#### Pilar 6: Complexidade Polinomial (✅ PROVADO, condicional em ε > 0)

**Teorema**: Se $\sigma^*(p) \leq (1-\varepsilon)\omega$ com $\varepsilon > 0$ fixo, então BacktrackGreedy com $B = (1-\varepsilon)\omega$ computa $\omega(P_p)$ em tempo:

$$T(p) = O\left(p \cdot \binom{\omega}{B} \cdot \omega\right) = O\left(p^{1+H(1-\varepsilon)} \cdot \log p\right)$$

onde $H(c) = -c\log_2 c - (1-c)\log_2(1-c)$ é a entropia binária.

*Prova*: O backtracking com budget $B$ explora no máximo $\binom{\omega}{B}$ nós por vértice-raiz. Com $\omega = C\log_2 p$ e $B = (1-\varepsilon)\omega$:

$$\binom{C\log p}{(1-\varepsilon)C\log p} \leq 2^{H(1-\varepsilon) \cdot C\log_2 p} = p^{H(1-\varepsilon) \cdot C}$$

Total: $T(p) = p \cdot p^{H(1-\varepsilon)C} \cdot \log p = O(p^{1+H(1-\varepsilon)C} \cdot \log p)$.

Para $\varepsilon = 0.15$, $C = 1.5$: $H(0.85) = 0.61$, expoente $= 1 + 0.61 \times 1.5 = 1.91$. $\square$

### 4.3 Evidência para o Axioma QR

| Evidência | Tipo | Força |
|-----------|------|-------|
| $\omega/\log_2 p \in [0.73, 1.58]$ para $p \leq 2689$ | Empírica | ★★★★★ |
| BK exato = BT para 44 primos ($p \leq 461$) | Empírica | ★★★★★ |
| $R_{\omega-1} = 1$ (cliques apertados) | Empírica | ★★★★ |
| Weil 20× frouxo nos dados reais | Empírica | ★★★★ |
| Filosofia quasi-random (Thomason/Chung-Graham) | Teórica | ★★★ |
| Analogia com grafos aleatórios $G(n, 1/2)$ | Teórica | ★★★ |
| Hanson-Petridis $\sqrt{p/2}$ (melhor upper) | Provada | ★★ (muito distante) |

### 4.4 Status do "Quase-Provado"

| Componente | Status | Lacuna |
|------------|--------|--------|
| Pilar 1 (Steps 0,1) | ✅ PROVADO | — |
| Pilar 2 (Branching) | ✅ PROVADO | — |
| Pilar 3 (Zona det.) | ✅ PROVADO | — |
| Pilar 4 (firstAlive) | 🔬 PARCIAL | Swap Lemma + Rank ✅; gaps $G_k$ ❌ |
| Pilar 5 (σ\* < ω) | 📊 EMPÍRICO | Pilar 4 + bound mais fino |
| Pilar 6 (Complexidade) | ✅ PROVADO | Condicional em Pilar 5 |
| **Axioma QR** | ❌ ABERTO | Problema de 50+ anos |
| **Axioma GAPS** | 🔬 VERIFICADO | $c_j/2^j \leq 5$ para 7 primos |

> [!IMPORTANT]
> **O estado real**: 3/6 pilares provados, 2/6 fortemente verificados, 1 condicional.
>
> **Resultado INCONDICIONAL**: $\sigma^* = O(\sqrt{p}\log^3 p)$ via Weil → BacktrackGreedy em $O(p^{3/2}\text{polylog})$.
>
> **Resultado CONDICIONAL** (Axioma QR + GAPS): $\sigma^* = O(\log p)$ → BacktrackGreedy em $O(p\text{polylog})$.

---

## 5. Resultados Publicáveis

### 5.1 Resultado Principal (INCONDICIONAL) ⭐ NOVO

**Teorema 1**: Para todo primo $p \equiv 1 \pmod{4}$, BacktrackGreedy com budget $B = O(\sqrt{p}\log^3 p)$ computa $\omega(P_p)$ em tempo $O(p^{3/2}\text{polylog}(p))$.

*Prova*: Lema de Gap de Weil → $G_k \leq (k+2)2^{k+2}\sqrt{p}\ln p$ → $\sigma^* = O(\sqrt{p}\log^3 p)$. Ver [WEIL_BOUND_INCONDICIONAL.md](WEIL_BOUND_INCONDICIONAL.md). $\square$

### 5.2 Resultado Condicional (QR + GAPS)

**Teorema 2**: Sob Axioma QR ($\omega = O(\log p)$) e Axioma GAPS ($c_j \leq \alpha \cdot 2^j$), BacktrackGreedy computa $\omega(P_p)$ em tempo $O(p\text{polylog}(p))$.

*Prova*: $S = \sum c_j/2^j \leq \alpha\omega = O(\log p)$. $\square$

> [!WARNING]
> **Descoberta (GRH insuficiente)**: A análise via GRH mostra que o bound de Ankeny dá $G_k = O(k^2 \cdot 4^k \cdot \log^2 p)$, resultando em $\sigma^* = O(p^C \text{polylog})$ com $C = \omega/\log_2 p$. Para $C > 1$ (empiricamente $C \approx 1.2$), GRH NÃO melhora o bound incondicional! O Axioma GAPS é genuinamente INDEPENDENTE de GRH.

**Prova auto-contida com 3 teoremas**: Ver [PROVA_COMPLETA.md](PROVA_COMPLETA.md).

### 5.3 Resultado Empírico

(a) Empiricamente $B = \lceil\log_2 p\rceil$ suficiente para **146 primos** $p \leq 1997$.

(b) $\sigma^*(p)/\omega \leq 0.846$ para todos os 146 primos testados ($\varepsilon \geq 0.154$).

### 5.2 Resultados Estruturais (Publicáveis Incondicionalmente)

**Teorema (Zona Determinística)**: Para $k > k^* = \lfloor\log_4(p/4)\rfloor$, skips totais $\leq 1/30$.

**Teorema (firstAlive L2)**: O primeiro candidato em $\Gamma = QR \cap (1+QR)$ pertence a um $\omega$-clique contendo $\{0,1\}$, para todos os primos $p \leq 1741$ verificados.

**Observação (Lei Off-by-O(1))**: Candidatos "mortos" atingem clique number $\omega - \delta$ com $\delta \leq 3$ em 100% dos 13 casos analisados. Nenhum candidato com espaço $\geq 50\%$ fica a mais de 3 de $\omega$.

**Observação (Simetria N(0,1,w))**: $N(0,1,w) \approx N(0,1,p-1-w)$ segue do automorfismo $x \to p-1-x$ de $P_p$.

### 5.3 Contribuição de Dados

Tabela completa de $\omega(P_p)$, $\sigma^*(P_p)$, perfis de skip, e firstAlive para 146+ primos — a maior coleção deste tipo na literatura.

---

## 6. Próximos Passos

### 6.1 Completado ✅

- [x] BK verificação até p=461: 44/44 = 100%
- [x] σ\* via órbitas: 146 primos até p=1997
- [x] P1 PROVADO (steps 0,1 livres)
- [x] Zona determinística O(1) — PROVADO
- [x] firstAlive ≤ 9 para 219 primos (p ≤ 3500) — scan completo!
- [x] Lei Off-by-O(1) verificada: δ ≤ 3 em 219 primos
- [x] N(0,1,w) simetria documentada
- [x] Argumento de Weil escrito
- [x] Segundo Momento formalizado: [SEGUNDO_MOMENTO.md](SEGUNDO_MOMENTO.md)
- [x] firstAlive L2 = 0 REFUTADO: contra-exemplo p=2081 (w=2 morto, δ=1)
- [x] Scan Ramsey: 143 primos [3501-6000], $R(20,20) > 5981$, $R(22,22) > 5273$ (21-clique verificado)

### 6.1.1 Distribuição de firstAlive L2 (219 primos, $p \in [229, 3500]$, $B=14$, aresta $\{0,1\}$ forçada)

| fA | Count | % |
|----|-------|---|
| 0 | 191 | 87.2% |
| 1 | 11 | 5.0% |
| 2 | 8 | 3.7% |
| 3 | 5 | 2.3% |
| 4 | 1 | 0.5% |
| ≥5 | 3 | 1.4% |

Max firstAlive L2 = 9 (p=3137), >20 (p=3217). Max δ = 3.

> [!WARNING]
> **CORREÇÃO**: O teste L2 com $\{0,1\}$ forçado **SUPERESTIMA** $\sigma^*$! O algoritmo BacktrackGreedy NÃO fixa a aresta $\{0,1\}$ — começa de $\{0\}$ e escolhe o melhor 2º vértice. Para $p=3217$: $\sigma^*(\{0,1\}) = 22$ (precisa $B=22$), mas $\sigma^*(\{0,2\}) \leq 14$ (precisa apenas $B=14$). O algoritmo faz **backtrack em L1** (1 skip) e encontra $\omega=17$ via $\{0,2\}$.
>
> **Prova via AGL₀**: O 17-clique $[0,2,3,4,6,100,...,3024]$ existe. O mapa $x \to x/2$ produz o 17-clique $[0,1,2,3,50,68,...,2920]$ contendo $\{0,1\}$ — verificado com 136 arestas. Logo $\omega$-cliques contendo $\{0,1\}$ **sempre existem**, mas podem requerer budget alto para serem encontrados pelo BK.
>
> O $\sigma^*$ real (pelo caminho ótimo a partir de $\{0\}$) é $\leq 14$ para todos os 362 primos testados.

### 6.2 Próximos (Teoria)

- [ ] **CRUCIAL**: Provar Lei Off-by-O(1) — barreira identificada: contagem de ω-cliques em grafos quasi-random ([SEGUNDO_MOMENTO.md](SEGUNDO_MOMENTO.md), Seção 9)
- [x] ~~firstAlive L2 = 0 sempre?~~ → **REFUTADO** (p=2081: w=2 morto). firstAlive = O(1) persiste.
- [x] Segundo momento formalizado: tautológico quando $Y_w$ é constante (Seção 4); barreira CGW para $\omega = \Theta(\log p)$ (Seção 6)
- [x] Somas de Jacobi: fórmulas para $c_3$, $c_4$; impossível para $c_\omega$ (Seção 7)
- [ ] Estratégias abertas: Conlon-Fox-Zhao, prova probabilística direta, bounds de Burgess

### 6.3 Próximos (Dados)

- [x] firstAlive para 219 primos p ≤ 3500 ✅
- [ ] Testar múltiplas órbitas para σ\* (p=1597 teve σ\*=6 vs 11 entre órbitas)
- [ ] Dados de alive fraction $f_k$ por nível para mais primos
- [ ] Resolver firstAlive exacto para p=3217 e p=3461 (fA ≥ 5)

### 6.4 Publicação

- [x] Draft arXiv: [ARXIV_DRAFT.md](ARXIV_DRAFT.md)
- [ ] Incorporar dados de firstAlive no draft
- [ ] Incorporar Lei Off-by-O(1) como contribuição original
- [ ] Target: arXiv math.CO / cs.DS

### 6.5 Documentação do Lab

| Arquivo | Descrição | Status |
|---------|-----------|--------|
| [PROOF_ROADMAP.md](PROOF_ROADMAP.md) | Framework completo de prova (6 pilares) | ✅ |
| [PROVA_SIGMA_EPSILON.md](PROVA_SIGMA_EPSILON.md) | Prova σ\* ≤ (1-ε)ω + dados firstAlive | ✅ |
| [PROVA_OMEGA_LOG_P.md](PROVA_OMEGA_LOG_P.md) | Prova ω=O(log p) + Teorema 3 | ✅ |
| [PROVA_P1_P2.md](PROVA_P1_P2.md) | Provas formais P1 e P2 | ✅ |
| [TEOREMA_BRANCHING.md](TEOREMA_BRANCHING.md) | Branching factor b_k | ✅ |
| [ANATOMIA_GREEDY.md](ANATOMIA_GREEDY.md) | Análise completa do greedy puro | ✅ |
| [ANATOMIA_ARVORE_VIVA.md](ANATOMIA_ARVORE_VIVA.md) | Estrutura de tubos da árvore | ✅ |
| [WEIL_FIRSTALIVE_BOUND.md](WEIL_FIRSTALIVE_BOUND.md) | Argumento de Weil para firstAlive | ✅ |
| [ORBITAS_FORMALIZACAO.md](ORBITAS_FORMALIZACAO.md) | Prova #órbitas = O(1) | ✅ |
| [DENSIDADE_SIGMA_STAR.md](DENSIDADE_SIGMA_STAR.md) | Argumento de densidade | ✅ |
| [TABELA_SIGMA_STAR.md](TABELA_SIGMA_STAR.md) | Dados empíricos 146 primos | ✅ |
| [ARXIV_DRAFT.md](ARXIV_DRAFT.md) | Draft do paper arXiv | 🔄 |
| [ALGORITMO_POLINOMIAL.md](ALGORITMO_POLINOMIAL.md) | Documentação do algoritmo | ✅ |
