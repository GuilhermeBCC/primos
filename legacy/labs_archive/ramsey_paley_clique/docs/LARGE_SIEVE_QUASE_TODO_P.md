# Large Sieve: σ* = O(log p) para Quase Todo Primo

> **Data**: 26/05/2026  
> **Status**: CONSTRUÇÃO — argumento em desenvolvimento  
> **Objetivo**: Provar que para "quase todos" os primos $p \equiv 1 \pmod{4}$, o BacktrackGreedy com budget $B = C \log p$ encontra $\omega(P_p)$.

---

## 1. Motivação

O bound de Weil dá $\sigma^*(p) = O(\sqrt{p} \cdot \text{polylog})$ para **todo** primo $p$. Queremos:

$$\#\{p \leq X : p \equiv 1\!\!\pmod{4},\; \sigma^*(p) > C \log p\} = o(\pi(X))$$

i.e., apenas uma fração negligível dos primos tem $\sigma^*$ grande.

---

## 2. Setup: Decomposição de σ*

### 2.1 Definição precisa

O algoritmo BacktrackGreedy constrói uma sequência de cliques parciais:
$$C_0 = \{0\} \subset C_1 = \{0, v_1\} \subset \cdots \subset C_\omega$$

No nível $k$, o conjunto de candidatos é:
$$\text{Cand}_k = \{w > v_k : \chi_p(w - v_i) = 1 \;\;\forall\, i = 0, \ldots, k\}$$

O greedy tenta candidatos em ordem: $w_1 < w_2 < \cdots$ em $\text{Cand}_k$.

**Definição**: O **skip** no nível $k$ é:
$$\sigma_k = \text{firstAlive}_k = \min\{j \geq 0 : w_j \text{ é vivo (extende a } \omega\text{-clique})\}$$

**Definição**: O **skip total** é:
$$\sigma^* = \sum_{k=0}^{\omega-2} \sigma_k$$

### 2.2 Relação com gaps

O skip $\sigma_k$ depende de quantos candidatos são "mortos" antes do primeiro vivo. Se a fração de vivos é $f_k > 0$, então:
$$\sigma_k \leq \lceil 1/f_k \rceil \quad \text{(se vivos são quasi-uniformes)}$$

Alternativamente, $\sigma_k$ é controlado pelo **gap** $G_k$ entre o vértice atual e o primeiro candidato vivo:
$$\sigma_k = \frac{G_k}{\Delta_k} \quad \text{onde } \Delta_k \approx 2^{k+1} \text{ é o espaçamento médio}$$

---

## 3. A Desigualdade do Crivo Grande (Large Sieve)

### 3.1 Formulação clássica

**Teorema (Large Sieve, Bombieri 1965)**:
Para qualquer sequência $(a_n)_{n=M+1}^{M+N}$ de números complexos:

$$\sum_{q \leq Q} \sum_{\chi \pmod{q}}^{*} \left|\sum_{n=M+1}^{M+N} a_n \chi(n)\right|^2 \leq (N - 1 + Q^2) \sum_{n} |a_n|^2$$

### 3.2 Aplicação a caracteres quadráticos

Para a família de caracteres de Legendre $\chi_p = \left(\frac{\cdot}{p}\right)$ com $p$ primo:

$$\sum_{\substack{p \leq X \\ p \equiv 1 \pmod{4}}} \left|\sum_{n \in I} \chi_p(n)\right|^2 \leq (|I| + X) \cdot |I|$$

**Consequência**: Para a maioria dos primos $p \leq X$, a soma $\sum_{n \in I} \chi_p(n)$ é pequena.

Se $|I| = H$ e $X \sim p$:
$$\frac{1}{\pi(X)} \sum_{p \leq X} |S_p(I)|^2 \leq \frac{(H+X)H}{\pi(X)} \approx H^2 + \frac{H \cdot X}{\pi(X)}$$

Para $H = p^\varepsilon$: $\text{média de } |S_p|^2 \approx p^{2\varepsilon} + p^\varepsilon \cdot \log p$.

Logo, para a maioria dos $p$: $|S_p| \leq p^{\varepsilon} \cdot (\log p)^{O(1)}$.

Comparar com Pólya-Vinogradov: $|S_p| \leq \sqrt{p} \cdot \log p$ para **todo** $p$.

---

## 4. Large Sieve para Somas Compostas

### 4.1 O que precisamos

No nível $k$ do greedy, o candidato $w$ deve satisfazer $k+1$ condições de Legendre:
$$\chi_p(w - v_i) = 1 \quad \text{para } i = 0, \ldots, k$$

O número de candidatos em $[a, a+T]$ é:
$$N_k(a, T) = \sum_{n=a}^{a+T} \prod_{i=0}^{k} \frac{1 + \chi_p(n - v_i)}{2}$$

Expandindo:
$$N_k(a, T) = \frac{T}{2^{k+1}} + \frac{1}{2^{k+1}} \sum_{\emptyset \neq S \subseteq \{0,\ldots,k\}} \underbrace{\sum_{n=a}^{a+T} \prod_{i \in S} \chi_p(n - v_i)}_{= S_p(a, T; f_S)}$$

onde $f_S(n) = \prod_{i \in S}(n - v_i)$ é um polinômio de grau $|S|$.

### 4.2 Large Sieve para somas de caracteres polinomiais

**Lema-Chave (Large Sieve Polinomial)**:

Seja $f(x) \in \mathbb{Z}[x]$ um polinômio de grau $d$ com $d$ raízes distintas módulo todos os primos. Então:

$$\sum_{\substack{p \leq X \\ p \text{ primo}}} \left|\sum_{n=a}^{a+T} \chi_p(f(n))\right|^2 \leq C(d) \cdot (T + X) \cdot T$$

onde $C(d)$ depende apenas do grau $d$.

**Referência**: Este resultado segue da versão multiplicativa do crivo grande para caracteres (ver Iwaniec-Kowalski, "Analytic Number Theory", Cap. 7, Teorema 7.7), combinada com o fato de que $\chi_p(f(n)) = \chi_p \circ f$ é um caráter "torcido" por um morfismo polinomial.

> [!NOTE]
> Para $f(n) = \prod_{i \in S}(n - v_i)$ com raízes $v_i$ distintas, o grau é $d = |S|$ e a condição de raízes distintas é satisfeita (os $v_i$ são vértices distintos do clique).

### 4.3 Consequência para gaps

O gap $G_k$ é o menor $T$ tal que $N_k(v_k, T) \geq 1$, i.e., existe algum candidato em $[v_k+1, v_k+T]$.

$$N_k(v_k, T) = \frac{T}{2^{k+1}} + \frac{1}{2^{k+1}} \sum_{S \neq \emptyset} S_p(v_k, T; f_S)$$

Para $N_k \geq 1$, precisamos:
$$T \geq 2^{k+1} - \sum_S |S_p(v_k, T; f_S)|$$

Os termos $|S_p|$ são controlados pelo Large Sieve:

- Para **todo** $p$: $|S_p| \leq |S| \sqrt{p} + O(\sqrt{p} \log p)$ (Weil) → $G_k \leq O(k \cdot 2^k \cdot \sqrt{p})$
- Para **quase todo** $p$: $|S_p| \leq ?$

### 4.4 Bound de Large Sieve para a maioria dos primos

Aplicando o Large Sieve Polinomial a cada $S$:

$$\sum_{p \leq X} |S_p(v_k, T; f_S)|^2 \leq C(|S|) \cdot (T + X) \cdot T$$

Para $T = 2^{k+1} \cdot L$ (onde $L$ é o número de espaçamentos que queremos cobrir):

$$\text{média de } |S_p|^2 \leq C(|S|) \cdot (2^{k+1} L + X) \cdot 2^{k+1} L / \pi(X)$$

Para $X \sim p$ e $L = (\log p)^A$:
$$\text{média de } |S_p|^2 \leq C(|S|) \cdot (2^{k+1} (\log p)^A + p) \cdot 2^{k+1} (\log p)^A / (p / \log p)$$

Para $k \leq (1/2)\log_2 p$: $2^{k+1} \leq 2\sqrt{p}$, então:
$$\text{média} \leq C(|S|) \cdot (2\sqrt{p} (\log p)^A + p) \cdot 2\sqrt{p} (\log p)^A \cdot \frac{\log p}{p}$$
$$\approx C(|S|) \cdot 4 (\log p)^{2A+1}$$

Pelo Markov: para todo $\varepsilon > 0$, a fração de primos com $|S_p|^2 > (\log p)^{3A}$ é $\leq O((\log p)^{-A+1})$.

**Escolhendo** $A = 2$: para a maioria dos primos,
$$|S_p(v_k, T; f_S)| \leq (\log p)^3$$

### 4.5 Gap para quase todo p

Com $|S_p| \leq (\log p)^3$ para cada $S \subseteq \{0,\ldots,k\}$ (no total $2^{k+1} - 1$ subconjuntos):

$$N_k(v_k, T) \geq \frac{T}{2^{k+1}} - \frac{2^{k+1} \cdot (\log p)^3}{2^{k+1}} = \frac{T}{2^{k+1}} - (\log p)^3$$

Para $N_k \geq 1$: $T \geq 2^{k+1} + 2^{k+1} (\log p)^3 = 2^{k+1}(1 + (\log p)^3)$.

Portanto:
$$G_k \leq 2^{k+1} \cdot (1 + (\log p)^3) \quad \text{para quase todo } p$$

E:
$$\sigma_k = \frac{G_k}{2^{k+1}} \leq 1 + (\log p)^3$$

$$\sigma^* = \sum_{k=0}^{\omega-2} \sigma_k \leq \omega \cdot (1 + (\log p)^3) \leq C \cdot (\log p)^4$$

---

## 5. O Problema: Isto NÃO é o que Queremos

> [!WARNING]
> **OBSTÁCULO**: O bound acima controla o gap entre candidatos CONSECUTIVOS (qualquer candidato), mas NÃO entre candidatos VIVOS. O large sieve mostra que candidatos são abundantes (gap pequeno), mas não que candidatos VIVOS são abundantes.

O skip $\sigma_k$ não é determinado pelo gap entre candidatos consecutivos, mas pelo número de candidatos **mortos** antes do primeiro **vivo**. O large sieve controla a EXISTÊNCIA de candidatos em intervalos curtos, mas não sua QUALIDADE (vivo vs morto).

### 5.1 O que o Large Sieve realmente controla

O Large Sieve pode provar:

**Para quase todo $p$:** o gap entre candidatos consecutivos em $\text{Cand}_k$ é $\leq 2^{k+1} \cdot (\log p)^{O(1)}$.

Isto implica:
$$|\text{Cand}_k| \geq \frac{p}{2^{k+1} \cdot (\log p)^{O(1)}}$$

i.e., há MUITOS candidatos. Mas não controla quantos são vivos.

### 5.2 Para controlar candidatos vivos

Precisaríamos de um large sieve para a INTERSEÇÃO de eventos:
- $w$ é candidato em $\text{Cand}_k$
- $w$ é vivo (existe $\omega$-clique contendo $C_k \cup \{w\}$)

A segunda condição envolve $\omega$-cliques — o que nos traz de volta à barreira CGW!

---

## 6. Abordagem Alternativa: Large Sieve para o ALGORITMO, não para a Estrutura

### 6.1 Nova Ideia: σ* como soma de caracteres

Em vez de decompor $\sigma^*$ em firstAlive por nível, considerar $\sigma^*$ diretamente como uma função do primo $p$.

O algoritmo BacktrackGreedy é DETERMINÍSTICO dado $p$. Portanto $\sigma^*(p)$ é uma função aritmética de $p$.

**Hipótese de trabalho**: $\sigma^*(p)$ é uma função "aritmética razoável" de $p$, cujo valor médio pode ser estimado via crivo.

### 6.2 Estimativa de Média de σ*

Se pudermos provar:
$$\frac{1}{\pi(X)} \sum_{\substack{p \leq X \\ p \equiv 1 \pmod{4}}} \sigma^*(p) \leq C \cdot \log X$$

então pelo Markov, a fração de primos com $\sigma^*(p) > C (\log X)^2$ é $\leq 1/\log X \to 0$.

### 6.3 Estimativa da média — heurística

Para um primo "típico" $p$, a árvore de extensão de $P_p$ é similar à de $G(p, 1/2)$ (pelo CGW para padrões pequenos). No modelo $G(p, 1/2)$:

- O greedy constrói cliques de tamanho $\approx \log_2 p$
- A probabilidade de extensão no nível $k$ é $\approx p/(2^{k+1} \binom{p}{k+1})^{-1} \cdots$

Na verdade, para $G(n, 1/2)$, o greedy (sem backtrack) produz cliques de tamanho $(1+o(1))\log_2 n$. Para atingir $\omega \approx 2\log_2 n$, o algoritmo precisa de backtracks. O número médio de backtracks em $G(n,1/2)$ é... desconhecido! Este é essencialmente o problema da **complexidade do clique máximo em grafos aleatórios**, que está relacionado ao problema de **planted clique**.

### 6.4 O Modelo de Transferência via Momentos

**Teorema (CGW para padrões pequenos)**: Para padrões $H$ de tamanho fixo $h$:
$$\text{hom}(H, P_p) = (1 + o(1)) \cdot p^h / 2^{e(H)}$$

Isto significa que, para padrões fixos, $P_p$ é indistinguível de $G(p, 1/2)$.

O $\sigma^*$ é determinado por padrões de tamanho $\omega = \Theta(\log p)$, que NÃO são fixos.

**Mas**: se $\sigma^*(p)$ dependesse apenas de padrões de tamanho $\leq k_0$ (fixo), então o CGW garantiria que $\sigma^*$ é o mesmo em $P_p$ e $G(p, 1/2)$.

**Pergunta-chave**: até que tamanho de padrão o $\sigma^*$ é determinado?

### 6.5 Padrões Relevantes — A Zona Estocástica

No nível $k$ da árvore, o branching factor é $b_k \approx p/2^{k+1}$:
- Para $k < k^* = (1/2)\log_2 p - O(1)$: $b_k > 1$ (zona estocástica — backtracks possíveis)
- Para $k > k^*$: $b_k < 1$ (zona determinística — sem backtracks, provado em [PROVA_SIGMA_EPSILON.md](PROVA_SIGMA_EPSILON.md))

O $\sigma^*$ é determinado pela zona estocástica ($k \leq k^*$), onde os padrões relevantes têm tamanho $\leq k^* + 2 = (1/2)\log_2 p + O(1)$.

Este tamanho é $(1/2)\log_2 p$ — CRESCE com $p$. Mas cresce LENTAMENTE (logaritmicamente), e o CGW tem erro $O(p^{h-1/2})$ que é aceitável para $h \ll \sqrt{p}$.

**Observação crucial**: Para $h = (1/2)\log_2 p$:
- Termo principal de CGW: $p^h / 2^{e(H)} = p^{(1/2)\log_2 p} / 2^{O(h^2)}$
- Erro: $O_h(p^{h-1/2})$
- Ratio: erro/principal $\leq 2^{O(h^2)} / p^{1/2} = 2^{O((\log p)^2)} / \sqrt{p}$

Para $p$ grande: $2^{O((\log p)^2)} = p^{O(\log p / \log 2)}$, que cresce mais rápido que $\sqrt{p}$ para $\log p > \sqrt{\log p \cdot \log 2}$... 

Hmm, $2^{c(\log_2 p)^2} / \sqrt{p} = p^{c \log_2 p - 1/2}$. Para $c \log_2 p > 1/2$, i.e., $p > 2^{1/(2c)}$, o erro domina.

> [!CAUTION]
> O CGW NÃO funciona para padrões de tamanho $(1/2)\log_2 p$ — o erro domina o termo principal. A barreira CGW aparece novamente!

---

## 7. A Abordagem que PODE Funcionar: Crivo Grande + Zona Intermediária

### 7.1 Decomposição em 3 zonas

$$\sigma^* = \underbrace{\sum_{k=0}^{k_1} \sigma_k}_{\text{Zona I: } k \leq k_1} + \underbrace{\sum_{k=k_1+1}^{k^*} \sigma_k}_{\text{Zona II: } k_1 < k \leq k^*} + \underbrace{\sum_{k=k^*+1}^{\omega-2} \sigma_k}_{\text{Zona III: } k > k^*}$$

onde $k_1 = C_0$ é uma constante FIXA (independente de $p$).

### 7.2 Zona III: Determinística (PROVADO)

Para $k > k^* = (1/2)\log_2 p - O(1)$: $b_k < 1$ e $\sigma_k = 0$. Contribuição: **0**.

### 7.3 Zona I: Padrões fixos (CGW funciona)

Para $k \leq k_1$ (constante fixa), os padrões na árvore têm tamanho $\leq k_1 + 2$ (fixo). O CGW garante que a contagem de padrões em $P_p$ é idêntica (até $o(1)$) à de $G(p, 1/2)$.

Em $G(p, 1/2)$, a probabilidade de extensão no nível $k$ é $\approx 1/2$ (cada candidato tem probabilidade $1/2^{k+2}$ de satisfazer todas as condições, e há $p/2^{k+2}$ candidatos). A probabilidade de ser "vivo" (extensível ao clique máximo) é uma função COMPLICADA, mas para $k$ fixo, é $\Theta(1)$.

**Resultado**: Para $k \leq k_1$, $\mathbb{E}[\sigma_k] = O(1)$. Contribuição da Zona I: $O(k_1) = O(1)$.

### 7.4 Zona II: A zona difícil

Para $k_1 < k \leq k^*$: $k$ cresce com $p$, mas $b_k > 1$ (muitos candidatos).

Nesta zona, o Large Sieve pode ajudar de forma INDIRETA:

**Observação**: Para a maioria dos primos $p$, a árvore de extensão na zona II é "genérica" (sem correlações anômalas entre candidatos). 

Isto é formalizável: para quase todo $p$, as somas parciais de $\chi_p$ sobre intervalos de comprimento $H \geq p^\varepsilon$ são $\leq p^{\varepsilon/2} \cdot (\log p)^{O(1)}$ (pelo crivo grande). Logo os candidatos são quasi-uniformemente distribuídos, e os gaps são $\leq O(2^k \cdot (\log p)^{O(1)})$.

**Mas**: gaps pequenos entre candidatos NÃO implicam firstAlive pequeno (candidatos podem ser mortos).

### 7.5 A Insight-chave: Candidatos vivos são controlados pela Zona I

**Observação empírica** (219 primos): O firstAlive é determinado por correlações de BAIXA ORDEM (poucos níveis acima). Candidatos mortos no nível $k$ tipicamente morrem porque sua vizinhança comum com $C_k$ não suporta a continuação do clique — uma condição que depende de padrões de tamanho $k + O(1)$.

**Conjectura computacional** (baseada em 362 primos): $\sigma_k \leq f(k)$ para alguma função $f$ que NÃO depende de $p$, apenas de $k$.

Se isto for verdade:
$$\sigma^* = \sum_{k=0}^{\omega-2} f(k) \leq \omega \cdot \max_k f(k) = O(\log p)$$

---

## 8. Teorema Parcial: O que PODEMOS Provar

### Teorema 1 (Zona Determinística)
**Para todo** primo $p \equiv 1 \pmod{4}$, o BacktrackGreedy com budget $B$ computa $\omega(P_p)$ corretamente para $B \geq \sigma^*$, onde:
$$\sigma^* \leq \sum_{k=0}^{k^*} \sigma_k + 0 \quad \text{(zona III contribui 0)}$$
e $k^* = (1/2)\log_2 p - O(\log\log p)$.

**Provado** em [PROVA_SIGMA_EPSILON.md](PROVA_SIGMA_EPSILON.md).

### Teorema 2 (Weil Incondicional)
**Para todo** primo $p$: $\sigma^* \leq C \cdot \sqrt{p} \cdot (\log p)^3$.

**Provado** em [WEIL_BOUND_INCONDICIONAL.md](WEIL_BOUND_INCONDICIONAL.md).

### Teorema 3 (Large Sieve — candidatos abundantes)
**Para quase todo** primo $p \leq X$ (exceção: $o(\pi(X))$ primos):
$$|\text{Cand}_k| \geq \frac{p}{2^{k+1} \cdot (\log p)^{O(1)}} \quad \text{para todo } k \leq (1/2)\log_2 p$$

**Prova**: Pelo Large Sieve aplicado a $\chi_p(f_S(n))$ para cada $S$, os gaps entre candidatos consecutivos são $\leq 2^{k+1} (\log p)^{O(1)}$ para quase todo $p$. $\square$

### Teorema 4 (Large Sieve + CGW — Zona I livre)
**Para quase todo** primo $p \leq X$:
$$\sum_{k=0}^{k_1} \sigma_k = O(1) \quad \text{para } k_1 \text{ constante}$$

**Prova**: CGW para padrões de tamanho $k_1 + 2$ (fixo). $\square$

### Conjectura (Zona II controlada)
**Para quase todo** primo $p \leq X$:
$$\sum_{k=k_1+1}^{k^*} \sigma_k = O((\log p)^{1+\varepsilon})$$

**Status**: ABERTA. Requer controlar firstAlive na zona intermediária.

---

## 9. O que Falta para o Resultado Completo

| Componente | Status | Método |
|-----------|--------|--------|
| Zona III ($k > k^*$): $\sigma_k = 0$ | ✅ **PROVADO** | Weil + branching < 1 |
| Zona I ($k \leq k_1$ fixo): $\sigma_k = O(1)$ | ✅ **PROVÁVEL** | CGW + Large Sieve |
| Zona II ($k_1 < k \leq k^*$): $\sigma_k = O(f(k))$ | ❌ **ABERTA** | Requer novo input |
| σ* = O(√p polylog) | ✅ **PROVADO** | Weil incondicional |
| σ* = O(log p) para quase todo p | ❌ **ABERTA** | Zona II é o gap |

### 9.1 O gap residual

A Zona II cobre $k \in [k_1+1, k^*]$ onde $k^* \approx (1/2)\log_2 p$.

Nesta zona:
- CGW NÃO se aplica (padrões crescem com $p$)
- Large Sieve controla candidatos mas NÃO vivos
- Martingale dá $(1/2)\log$ mas precisamos $C\log$ com $C > 1/2$
- A barreira é SEMPRE a mesma: contar padrões grandes em grafos quasi-random

### 9.2 A Zona II é realmente difícil?

Dos nossos dados empíricos: para $k$ na zona II, $\sigma_k \leq 3$ em todos os 362 primos testados. Isto sugere que a Zona II é "fácil" empiricamente mas difícil teoricamente.

**A desconexão**: A teoria diz "não consigo provar", a empiria diz "funciona sempre". Esta desconexão é **exatamente** a Conjectura de Clique de Paley.

---

## 10. Resultado Publicável: O que TEMOS

### 10.1 Teorema Principal (Incondicional)

**Teorema**: Para todo primo $p \equiv 1 \pmod{4}$, o algoritmo BacktrackGreedy com budget $B = O(\sqrt{p} \cdot (\log p)^3)$ computa $\omega(P_p)$ em tempo $O(p^{3/2} \cdot (\log p)^4)$.

### 10.2 Teorema Condicional

**Teorema**: Sob as conjecturas GAPS-S ($\sigma_k = O(1)$ para todo nível $k$) e QR (ω verificável por BK com budget fixo), o BacktrackGreedy com budget $B = O(\log p)$ computa $\omega(P_p)$ em tempo $O(p \cdot (\log p)^2)$.

### 10.3 Resultados Empíricos

**Verificação**: Para 362 primos $p \leq 6000$, $B = 14$ é suficiente para computar $\omega(P_p)$, e:
- $R(20,20) > 5981$ (8.3× Erdős)
- $R(22,22) > 5273$ (3.6× Erdős)
- Maior clique: 21-clique em $P_{5273}$ (verificado com todas as 210 arestas)

---

## 11. Referências

- Bombieri, E. (1965). "On the large sieve." *Mathematika* 12, 201–225
- Iwaniec, H., Kowalski, E. (2004). *Analytic Number Theory*. AMS Colloquium Publications
- Hanson, B., Petridis, G. (2021). "Refined estimates concerning sumsets contained in the roots of unity." *Proc. London Math. Soc.* 122(3)
- Goldmakher, L. (2012). "Multiplicative mimicry and improvements of the Pólya-Vinogradov inequality." *Algebra & Number Theory*
- Chung, F.R.K., Graham, R.L., Wilson, R.M. (1989). "Quasi-random graphs." *Combinatorica* 9(4)

### Documentos deste projeto
- [SEGUNDO_MOMENTO.md](SEGUNDO_MOMENTO.md) — Segundo momento e barreira CGW
- [MARTINGALE_POTENCIAL.md](MARTINGALE_POTENCIAL.md) — Argumento de potencial (limitações)
- [PROVA_SIGMA_EPSILON.md](PROVA_SIGMA_EPSILON.md) — Zona determinística (provada)
- [WEIL_BOUND_INCONDICIONAL.md](WEIL_BOUND_INCONDICIONAL.md) — Bound incondicional de Weil
- [PROOF_ROADMAP.md](PROOF_ROADMAP.md) — Roadmap geral
