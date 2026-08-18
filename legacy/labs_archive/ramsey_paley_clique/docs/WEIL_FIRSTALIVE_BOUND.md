# Bound de Weil para firstAlive em Grafos de Paley

> **Data**: 25/05/2026
> **Status**: ARGUMENTO PARCIAL — bound para distribuição, gap para uniformidade

---

## 1. Objetivo

Provar que no nível $k$ da árvore de extensão de $P_p$, o primeiro candidato vivo (firstAlive) está a $O(1)$ posições do início da lista de candidatos.

---

## 2. Setup

### 2.1 Candidatos no Nível $k$

O clique parcial é $C_k = \{v_0 = 0, v_1 = 1, v_2, \ldots, v_{k+1}\}$.

Os candidatos são:

$$\text{Cand}_k = \{w > v_{k+1} : \chi(w - v_i) = 1 \,\,\forall\, i = 0, \ldots, k+1\}$$

onde $\chi$ é o símbolo de Legendre mod $p$.

### 2.2 Tamanho dos Candidatos (Weil)

Pela soma de caracteres de Weil:

$$|\text{Cand}_k| = \frac{p - v_{k+1}}{2^{k+2}} + O\left((k+2)\sqrt{p}\right)$$

Para $k \leq k^* \approx \frac{1}{2}\log_2 p$ e $v_{k+1} \ll p$:

$$|\text{Cand}_k| \approx \frac{p}{2^{k+2}} = b_k$$

### 2.3 Distribuição dos Candidatos

Os candidatos são determinados por $k+2$ condições de Legendre:

$$\chi(w) = 1, \quad \chi(w-1) = 1, \quad \chi(w-v_2) = 1, \quad \ldots$$

Pelo bound de Weil para somas de caracteres multiplicativos em progressões, os candidatos são **quasi-uniformemente distribuídos** em $[v_{k+1}+1, p-1]$:

**Lema (Distribuição de Candidatos)**: Para qualquer intervalo $I = [a, b] \subset [v_{k+1}+1, p-1]$:

$$\left| |\text{Cand}_k \cap I| - \frac{|I|}{2^{k+2}} \right| \leq (k+2)\sqrt{p}\ln p$$

*Prova*: Cada condição $\chi(w - v_i) = 1$ é um filtro multiplicativo. Usando $\frac{1+\chi(n)}{2} = \mathbb{1}[n \in QR]$:

$$|\text{Cand}_k \cap I| = \sum_{w \in I} \prod_{i=0}^{k+1} \frac{1 + \chi(w - v_i)}{2}$$

Expandindo o produto:

$$= \frac{1}{2^{k+2}} \sum_{w \in I} \sum_{S \subseteq \{0,\ldots,k+1\}} \prod_{i \in S} \chi(w - v_i)$$

O termo $S = \emptyset$ dá $|I|/2^{k+2}$. Para $S \neq \emptyset$:

$$\left|\sum_{w \in I} \prod_{i \in S} \chi(w - v_i)\right| \leq |S| \cdot \sqrt{p} \cdot \ln p$$

pelo bound de Weil para somas de caracteres mistos (Polya-Vinogradov para intervalos). O total dos termos de erro é $\leq \binom{k+2}{1} + \binom{k+2}{2} + \ldots = 2^{k+2} - 1$ termos, cada um $\leq (k+2)\sqrt{p}\ln p / 2^{k+2}$.

Resultado: o erro total é $O((k+2)\sqrt{p}\ln p)$. $\square$

**Consequência**: O gap entre candidatos consecutivos é:

$$\text{gap} \approx \frac{p}{|\text{Cand}_k|} \approx 2^{k+2}$$

com desvio $\leq O(\sqrt{p}\ln p / |\text{Cand}_k|)$, que é $O(1)$ para $|\text{Cand}_k| \gg \sqrt{p}\ln p$.

---

## 3. Candidatos Vivos

### 3.1 Definição

$$\text{Alive}_k = \{w \in \text{Cand}_k : \exists\, \omega\text{-clique } S \supseteq C_k \cup \{w\}\}$$

### 3.2 Contagem

Seja $N_k = |\{$ω-cliques contendo $C_k\}|$. Então:

$$|\text{Alive}_k| = |\{w : N_{k,w} \geq 1\}|$$

onde $N_{k,w}$ = número de ω-cliques contendo $C_k \cup \{w\}$.

Pela contagem por inclusão:

$$|\text{Alive}_k| \leq \sum_w N_{k,w} / 1 = N_k \cdot (\omega - k - 2)$$

(cada ω-clique contendo $C_k$ contribui $\omega - k - 2$ "próximos vértices").

E por Cauchy-Schwarz (ou simplesmente):

$$|\text{Alive}_k| \geq 1 \quad \text{(trivial: o caminho ótimo existe)}$$

### 3.3 Fração Viva (Empírica)

| Nível | p=601 | p=449 | p=229 |
|-------|-------|-------|-------|
| L2 | 70% | 100% | 90% |
| L3 | 50% | 90% | 10% |
| L4 | 20% | 50% | 10% |
| L5 | 40% | 20% | 12% |
| L6 | 11% | 17% | 40% |

A fração viva varia entre 10% e 100%, sem tendência clara.

---

## 4. O Argumento para firstAlive = O(1)

### 4.1 Hipótese de Uniformidade

**Hipótese QU (Quasi-Uniformidade)**: Os candidatos vivos estão quasi-uniformemente distribuídos entre todos os candidatos. Formalmente:

Para qualquer intervalo $[w_a, w_b]$ contendo $m$ candidatos:

$$\left|\frac{|\text{Alive}_k \cap [w_a, w_b]|}{m} - \frac{|\text{Alive}_k|}{|\text{Cand}_k|}\right| = o(1)$$

### 4.2 Consequência da Hipótese QU

Se Alive e Cand são quasi-uniformes, o primeiro candidato vivo está na posição:

$$\text{firstAlive} \leq \left\lceil \frac{|\text{Cand}_k|}{|\text{Alive}_k|} \right\rceil = \left\lceil \frac{1}{f_k} \right\rceil$$

Com $f_k \geq 10\%$ (mínimo empírico): firstAlive $\leq 10$.

Com $f_k \geq 20\%$ (típico): firstAlive $\leq 5$.

### 4.3 A Realidade: firstAlive << 1/f_k

Empiricamente, firstAlive é MUITO menor que $1/f_k$:

| p | Nível | $f_k$ | $1/f_k$ | firstAlive |
|---|-------|-------|---------|------------|
| 601 | L4 | 20% | 5 | **1** |
| 601 | L6 | 11% | 9 | **1** |
| 229 | L3 | 10% | 10 | **3** |

Isto sugere que os vivos estão **concentrados no início** (bias para vértices menores), não uniformes.

---

## 5. Por que os Vivos se Concentram no Início

### 5.1 Observação-Chave

Os candidatos vivos tendem a ter vértices **pequenos** porque:

1. **Mais extensões disponíveis**: Um candidato $w$ pequeno deixa $[w+1, p-1]$ grande, oferecendo mais vértices para extensão futura

2. **Quasi-randomness hereditária**: O subgrafo $P_p[\text{Cand}_{k+1}(w)]$ (candidatos no próximo nível após escolher $w$) tem $\approx (p-w)/2^{k+3}$ vértices. Para $w$ pequeno, este subgrafo é maior, logo tem clique number maior.

3. **AGL₀ distribui os ω-cliques uniformemente**: A ação de $x \to ax + b$ (com $a \in QR$) mapeia ω-cliques a ω-cliques. Se há um ω-clique com vértice $w$ grande no nível $k$, a ação de AGL₀ pode mapeá-lo a um com vértice $w'$ pequeno — mas este $w'$ pode não estar no mesmo "tubo" (mesma path parcial $C_k$).

### 5.2 Argumento de Contagem via AGL₀

**Lema**: O número de ω-cliques contendo $\{0, 1, w\}$ é aproximadamente constante em $w \in \Gamma$:

$$N_{0,1,w} \approx \frac{c_\omega \cdot \omega(\omega-1)(\omega-2)}{p(p-1)(p-3)/4}$$

(assumindo uniformidade da ação de AGL₀).

**Consequência**: Se $N_{0,1,w}$ é constante em $w$, cada candidato em $\Gamma$ tem a mesma probabilidade de ser vivo. O firstAlive depende apenas do tamanho de $\Gamma$ e da fração viva.

Mas se $N_{0,1,w}$ NÃO é constante (depende de $w$), os primeiros candidatos podem ser mais ou menos prováveis de ser vivos.

### 5.3 Verificação: N(0,1,w) é Constante?

Isto seria verificável computando o número de ω-cliques contendo $\{0,1,w\}$ para vários $w \in \Gamma$.

---

## 6. O que Pode ser Provado

### 6.1 Provável com Weil

1. ✅ $|\text{Cand}_k| = p/2^{k+2} + O((k+2)\sqrt{p})$
2. ✅ Candidatos são quasi-uniformes em $[v_{k+1}, p]$
3. ✅ Gap médio entre candidatos $\approx 2^{k+2}$

### 6.2 Provável com Contagem

4. ✅ $|\text{Alive}_k| \geq 1$ (existência)
5. ✅ $\omega(N(C_k)) = \omega - |C_k|$ para $C_k$ em ω-clique
6. ✅ Número total de ω-cliques contendo $\{0,1\}$: $N_{0,1} \approx c_\omega \cdot \omega(\omega-1)/(p(p-1)/2)$

### 6.3 NÃO Provável com Técnicas Atuais

7. ❌ firstAlive $= O(1)$ — requer uniformidade dos vivos
8. ❌ $N_{0,1,w}$ é constante em $w$ — requer bounds mais finos que Weil
9. ❌ Lei Off-by-O(1) — requer concentração de ω em subgrafos

---

## 7. Conclusão

> [!IMPORTANT]
> **Estado da arte**: Podemos provar que os candidatos são quasi-uniformes e que existem vivos, mas NÃO que os vivos estão uniformemente distribuídos entre os candidatos. O gap é fundamentalmente um problema de **concentração de clique number** em subgrafos de Paley.
>
> A Lei Off-by-O(1) (candidatos mortos atingem ω-O(1)) é a peça que falta. Se provada, implicaria firstAlive = O(1) e σ* = O(log p), completando a prova de ε > 0.

---

## Referências

- Weil, A. (1948). "Sur les courbes algébriques et les variétés qui s'en déduisent"
- Graham, R.L., Spencer, J.H. (1971). "A constructive solution to a tournament problem"
- Bollobás, B., Erdős, P. (1976). "Cliques in random graphs"
- [PROVA_SIGMA_EPSILON.md](PROVA_SIGMA_EPSILON.md) — Prova principal
- [ANATOMIA_GREEDY.md](ANATOMIA_GREEDY.md) — Dados empíricos
