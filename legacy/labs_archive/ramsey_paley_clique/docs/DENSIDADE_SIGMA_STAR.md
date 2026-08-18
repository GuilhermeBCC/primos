# Argumento de Densidade: Por Que σ*(p) = O(1)

> **Data**: 24/05/2026  
> **Status**: ARGUMENTO HEURÍSTICO → caminho para prova formal

---

## 1. Setup

Dado primo $p \equiv 1 \pmod{4}$, o grafo de Paley $P_p$ com $\omega = \omega(P_p)$.

**Definição**: $\sigma^*(p) = \min_{S \in \mathcal{C}_0} \text{skips}(S)$, onde $\mathcal{C}_0$ = conjunto de $\omega$-cliques contendo $0$.

**Objetivo**: Provar $\sigma^*(p) \leq C$ para constante absoluta $C$.

---

## 2. O Argumento em Três Etapas

### Etapa 1: Abundância de Cliques

Pela fórmula de double-counting (ORBITAS_FORMALIZACAO.md):

$$|\mathcal{C}_0| = \frac{c_\omega}{p} \cdot \text{(ajuste de normalização)}$$

O grupo AGL₀ tem ordem $|G| = p(p-1)/2$. As translações $x \mapsto x + b$ mostram que cada vértice pertence ao mesmo número de $\omega$-cliques:

$$|\mathcal{C}_0| = \frac{c_\omega}{p}$$

Empiricamente, $c_\omega / p$ varia entre ~10 e ~220 para $p \leq 461$:

| $p$ | $\omega$ | $c_\omega$ | $c_\omega/p$ | $|\mathcal{C}_0|$ |
|-----|---------|-----------|------------|-----------------|
| 113 | 7 | 3164 | 28 | 196 |
| 229 | 9 | 26106 | 114 | 1026 |
| 337 | 9 | 28308 | 84 | 756 |
| 461 | 11 | 21206 | 46 | 506 |

### Etapa 2: Concentração via QR ∩ (1+QR)

Pelo Lema P1 (PROVA_P1_P2.md), existe $\omega$-clique contendo $\{0, 1\}$. Portanto:

$$\sigma^*(p) \leq \sigma^*_{\{0,1\}}(p) := \min_{S \in \mathcal{C}_{0,1}} \text{skips}_{[2:\omega]}(S)$$

onde $\mathcal{C}_{0,1}$ = cliques contendo $\{0, 1\}$ e skips$_{[2:\omega]}$ exclui os 2 primeiros steps (que são livres).

O número de tais cliques:

$$|\mathcal{C}_{0,1}| = N_{0,1} = \frac{4 c_\omega \binom{\omega}{2}}{p(p-1)}$$

Empiricamente, $N_{0,1} \in [5, 84]$ — há **dezenas** de cliques contendo $\{0, 1\}$.

### Etapa 3: Diversidade nos passos intermediários

Para cada $S \in \mathcal{C}_{0,1}$, o skip profile é $(0, 0, B_2, B_3, \ldots, B_{\omega-3}, 0, 0)$.

A questão é: entre os $N_{0,1}$ cliques, o MÍNIMO de $\sum_{k=2}^{\omega-3} B_k$ é $O(1)$?

**Argumento probabilístico**: Se os cliques em $\mathcal{C}_{0,1}$ fossem "aleatórios" (distribuição quasi-random nos vértices de $\Gamma = \text{QR} \cap (1 + \text{QR})$), então:

Para cada step $k \geq 2$, o greedy escolhe $\min(R_k)$. O vértice $s_k^*$ do clique ótimo é um vértice aleatório em $R_k$. A probabilidade de que $s_k^* = \min(R_k)$ (skip = 0) é:

$$\Pr[B_k = 0] = \Pr[s_k^* = \min(R_k)] = \frac{1}{|R_k|}$$

Mas $|R_k| \approx p / 2^k$ para um clique fixo. Portanto, para $k$ pequeno, $\Pr[B_k = 0] \approx 2^k/p$ — muito pequeno!

**Isto parece contradizer σ\* = O(1)**... a menos que os cliques NÃO sejam independentes.

### O Ponto Crucial: Correlação via Subcliques Compartilhados

Os $N_{0,1}$ cliques em $\mathcal{C}_{0,1}$ NÃO são independentes. Eles compartilham os primeiros vértices $\{0, 1\}$ e potencialmente mais.

**Observação chave**: Se existem cliques $S_1, S_2 \in \mathcal{C}_{0,1}$ que compartilham os primeiros $k$ vértices (i.e., $S_1 \cap [0, m] = S_2 \cap [0, m]$ para algum $m$) mas divergem depois, então um deles tem $B_k = 0$ e o outro pode ter $B_k > 0$ — o melhor dos dois tem σ\* menor.

O número de $(\omega-2)$-cliques em $\Gamma$ que ESTENDEM um dado $k$-subclique $\{s_2, \ldots, s_{k+1}\}$ é:

$$\text{ext}(k) = c_{\omega-2-k}(P_p[\Gamma \cap N(s_2) \cap \cdots \cap N(s_{k+1})])$$

Para $k = \omega - 4$ (dois passos antes do fim): $\text{ext}(\omega-4) \approx 1$, cada subclique tem ~1 extensão.

Para $k = 0$ (nenhum vértice fixo além de $\{0,1\}$): $\text{ext}(0) = N_{0,1} \approx 20-80$.

Portanto, no passo $k=2$, existem $\sim N_{0,1}$ extensões diferentes. O greedy escolhe aquela cujo 3º vértice é MÍNIMO. Se esta escolha for "boa" (pertence a um ω-clique), temos $B_2 = 0$.

A probabilidade de que a escolha greedy no passo $k=2$ NÃO pertença a NENHUM ω-clique é:

$$\Pr[\text{nenhuma extensão inclui } \min(R_2)] \leq \left(1 - \frac{1}{|R_2|}\right)^{N_{0,1}}$$

Para $|R_2| \approx p/4$ e $N_{0,1} \approx 20$:

$$\left(1 - \frac{4}{p}\right)^{20} \approx e^{-80/p}$$

Para $p = 200$: $e^{-0.4} \approx 0.67$. Para $p = 1000$: $e^{-0.08} \approx 0.92$.

**Conclusão**: O greedy step $k=2$ é "errado" com alta probabilidade! Portanto $B_2 \geq 1$ é esperado para a maioria dos cliques.

No entanto, o multipath (σ\*) pede o MÍNIMO. Se existem $N_{0,1} = 20$ cliques com step-2 independente, o mínimo de $B_2$ é:

$$\min_{i=1}^{N_{0,1}} B_2^{(i)} = 0 \text{ se algum clique tem } s_2 = \min(R_2)$$

A probabilidade é $1 - (1 - 1/|R_2|)^{N_{0,1}} \approx N_{0,1}/|R_2| \approx 20 \cdot 4/p \approx 80/p$.

Para $p = 100$: ~80%. Para $p = 500$: ~16%.

Portanto, para $p$ grande, σ\* tende a ter $B_2 \geq 1$ — o mínimo não é 0.

**Mas**: o argumento falha porque os cliques NÃO são independentes! Cliques que compartilham o step 2 vertex formam "clusters" — se um cluster tem $B_2 = 0$, todos os $\sim \text{ext}(1)$ cliques nesse cluster também têm.

---

## 3. Argumento Refinado: Branching Factor Empírico

### O Dado Chave

A árvore de cliques acima de $\{0, 1\}$ em $P_p$, onde cada nó no nível $k$ é um $(k+2)$-subclique contendo $\{0, 1\}$ e as arestas são extensões por um vértice em $\Gamma = \text{QR} \cap (1+\text{QR})$:

**Branching factors $b_k = (\text{nós no nível } k+1) / (\text{nós no nível } k)$:**

| $p$ | $\omega$ | $b_0$ | $b_1$ | $b_2$ | $b_3$ | $b_4$ | $b_5$ | $b_6$ |
|-----|---------|-------|-------|-------|-------|-------|-------|-------|
| 113 | 7 | 27 | 6.1 | 1.7 | 0.4 | 0.2 | | |
| 229 | 9 | 56 | 13.5 | 4.3 | 1.5 | 0.5 | 0.2 | 0.1 |
| 337 | 9 | 83 | 20.1 | 6.2 | 2.0 | 0.6 | 0.1 | 0.1 |
| 461 | 11 | 114 | 27.9 | 9.0 | 3.2 | 1.2 | 0.4 | 0.1 |

**Fórmula empírica**: $b_k \approx |\Gamma| / 4^k \approx p / (4 \cdot 4^k)$.

### Interpretação

O branching factor cai **EXPONENCIALMENTE** como $4^{-k}$. O "nível crítico" onde $b_k = 1$ é:

$$k^* = \log_4(|\Gamma|) = \log_4(p/4) \approx \frac{\log p}{2\log 2} - 1$$

Para $p = 461$: $k^* \approx 3.4$, consistent com $b_3 = 3.2$ e $b_4 = 1.2$.

### Consequência para σ*

Nos **níveis $k < k^*$** ($b_k > 1$): existem muitos ramos alternativos. O greedy pode escolher um ramo "errado" (que não leva a um ω-clique), mas entre os $\sim b_k$ ramos, pelo menos um é "bom". Um skip ocorre quando o ramo mais à esquerda (menor vértice) é "morto" — o greedy precisa ir ao próximo.

Nos **níveis $k \geq k^*$** ($b_k < 1$): quase todo ramo morre. Os poucos sobreviventes são determinísticos — NÃO há escolha, logo NÃO há skip.

**Total de skips**: concentrados em $k \in [0, k^*] = [0, \log_4 p - O(1)]$. Cada nível contribui $\leq 1$ skip (o greedy pula o ramo morto). Total:

$$\sigma^* \leq k^* = O(\log_4 p)$$

Mas empiricamente, $\sigma^*$ cresce MUITO mais lentamente que $\log_4 p \approx 4.4$ para $p = 461$. Isso porque:

1. Nem todo nível $k < k^*$ tem skip — o ramo esquerdo frequentemente é "vivo"
2. O multipath (minimizar sobre $\sim N_{0,1}$ cliques) elimina skips adicionais

> [!IMPORTANT]
> **Bound conjectural**: $\sigma^*(p) \leq k^*/2 = O(\log p / \log 4)$, mas empiricamente $\sigma^* \leq 6$ parece **constante**, possivelmente porque os skips nos primeiros níveis (onde $b_k \gg 1$) quase nunca acontecem.

### O Modelo de Árvore de Ramificação

Os $N_{0,1}$ cliques em $\mathcal{C}_{0,1}$ formam uma **árvore de ramificação**:

```
{0,1}
├── {0,1,s₂¹} ── ext(1) cliques
│   ├── {0,1,s₂¹,s₃¹} ── ext(2) cliques
│   └── {0,1,s₂¹,s₃²} ── ext(2) cliques
├── {0,1,s₂²} ── ext(1) cliques
│   └── ...
└── {0,1,s₂³} ── ext(1) cliques
    └── ...
```

O greedy segue o caminho mais à esquerda (menor vértice a cada passo). O σ\* corresponde ao caminho ÓTIMO na árvore que tem o menor total de "desvios da esquerda".

**Propriedade da árvore**: Em cada nível $k$, o branching factor (número de extensões) é:

$$b_k = \frac{\text{ext}(k-1)}{\text{ext}(k)} \approx \frac{|\Gamma_k|}{2^{(\omega-k)}} / \frac{|\Gamma_{k+1}|}{2^{(\omega-k-1)}} \approx 2$$

Com $b_k \approx 2$ a cada nível, e $\omega - 4$ níveis, a árvore tem $\sim 2^{\omega-4} = p/16$ folhas, consistent com $N_{0,1} \approx 20-80$.

### Skips como Desvios

Um "skip" no passo $k$ corresponde a NÃO seguir o ramo mais à esquerda (menor vértice) na árvore. O budget $\sigma^*$ é o comprimento do caminho ótimo medido em desvios.

**Analogia**: É como uma busca em profundidade com "backtrack limitado" numa árvore binária de altura $\sim \log_2 p$. O caminho ótimo desvia no máximo $\sigma^*$ vezes.

### Bound pelo Branching Factor

Se $b_k \geq 2$ em cada nível, e o greedy segue sempre o ramo esquerdo, a probabilidade de que o ramo esquerdo leva a uma folha (ω-clique) é $\geq 1/\text{folhas no subramo} \geq 2^{-(k_\text{max})}$.

O número total de ramos "errados" que o greedy toma é ~$\sum_k (1 - 1/b_k) \approx \omega/2$.

Mas com multipath (minimizando sobre todas as folhas), o caminho ótimo desvia muito menos.

> [!NOTE]
> **Heurística**: O σ\* ótimo na árvore de ramificação com branching $\sim 2$ e altura $\sim \omega$ é O(1). Isto é porque a árvore é suficientemente "larga" para que exista um caminho com poucos desvios.

---

## 4. Conjectura Formal

**Conjectura (Diversidade de Extensões)**: Para todo primo $p \equiv 1 \pmod{4}$ suficientemente grande, e para qualquer 2-subclique $\{0, 1\} \subset P_p$:

O número de $\omega$-cliques contendo $\{0, 1\}$ cujo 3º vértice é $\min(R_2)$ é $\geq 1$.

Equivalentemente: o 3º vértice do greedy ($\min(R_2)$) pertence a pelo menos um $\omega$-clique contendo $\{0, 1\}$.

Se isto for verdade, e se a mesma propriedade vale para cada nível $k$ (o greedy sempre pertence a algum ω-clique), então $\sigma^* = 0$.

**Evidência empírica**: σ\* = 0 em 18/44 primos (41%). Mas σ\* > 0 em 59% dos casos — a conjectura forte (σ\*=0 sempre) é FALSA.

A conjectura correta é: $\sigma^* = O(1)$ (bounded, não zero).

---

## 5. Conexão com a Estrutura de Ramsey

A razão fundamental para σ\* = O(1) em grafos de Paley é:

1. **Alta simetria**: $|Aut| = \Theta(p^2)$ → poucos tipos distintos de cliques
2. **Quasi-randomness**: a distribuição de cliques é "uniforme" → extensões são abundantes
3. **Cliques apertados**: $R_{\omega-1} = 1$ → a árvore é determinada nos últimos níveis
4. **P1**: os dois primeiros passos são livres → σ\* ≤ total de skips em $\omega - 4$ passos intermediários

Combinando (3) e (4): σ\* ≤ $\sum_{k=2}^{\omega-3} B_k$, e cada $B_k$ é bounded pelo branching factor $b_k \approx 2$.

### Bound Final (Heurístico)

$$\sigma^*(p) \leq \max_{k \in [2, \omega-3]} B_k \cdot (\omega - 4) / \omega \leq O(1)$$

O fator $(\omega-4)/\omega$ vem do fato de que nem todos os passos intermediários têm skip — empiricamente, apenas 2-3 passos têm $B_k > 0$.

---

## Referências

- [PROOF_ROADMAP.md](PROOF_ROADMAP.md): Framework geral
- [PROVA_P1_P2.md](PROVA_P1_P2.md): Provas de P1 e P2
- [ORBITAS_FORMALIZACAO.md](ORBITAS_FORMALIZACAO.md): #órbitas = O(1)
- [omega_sigma_star.js](../src/omega_sigma_star.js): Computação de σ*
