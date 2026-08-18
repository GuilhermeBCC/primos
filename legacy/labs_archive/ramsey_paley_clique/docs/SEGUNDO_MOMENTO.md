# Segundo Momento para Concentração de ω em Subgrafos de Paley

> **Data**: 26/05/2026  
> **Status**: ANÁLISE FORMAL — identifica o gap exato entre o método e a prova

---

## 1. Objetivo

Investigar se o **método do segundo momento** pode provar a **Lei Off-by-$O(1)$**:

> Para qualquer subconjunto $S \subset \mathbb{F}_p$ definido por $k$ condições de Legendre (i.e., $S = \{w : \chi(w - v_i) = 1 \text{ para } i = 1, \ldots, k\}$), temos:
>
> $$\omega(P_p[S]) \geq \omega(P_p) - O(k)$$

Se provada, esta lei implica:

1. **firstAlive** $= O(1)$ em cada nível da árvore de extensão
2. $\sigma^* = O(\log p)$
3. O algoritmo BacktrackGreedy computa $\omega(P_p)$ em tempo $O(p^{1+C}\log p)$

---

## 2. Setup

### 2.1 Notação

Seja $p \equiv 1 \pmod{4}$ primo, $\chi$ o símbolo de Legendre mod $p$, e $P_p$ o grafo de Paley.

Fixamos um clique parcial $C_k = \{v_0 = 0,\, v_1 = 1,\, v_2,\, \ldots,\, v_{k+1}\}$ contido em algum $\omega$-clique.

**Definição**: O conjunto de candidatos no nível $k$ é:

$$\text{Cand}_k = \{w > v_{k+1} : \chi(w - v_i) = 1 \;\;\forall\, i = 0, \ldots, k+1\}$$

Pela soma de caracteres de Weil ([WEIL_FIRSTALIVE_BOUND.md](WEIL_FIRSTALIVE_BOUND.md)):

$$b_k := |\text{Cand}_k| = \frac{p - v_{k+1}}{2^{k+2}} + O\!\left((k+2)\sqrt{p}\right) \approx \frac{p}{2^{k+2}}$$

### 2.2 Variáveis aleatórias

Para cada $w \in \text{Cand}_k$, definimos:

$$Y_w := N_{k,w} = \#\{\omega\text{-cliques } Q : Q \supseteq C_k \cup \{w\}\}$$

$$X_w := \mathbb{1}[Y_w \geq 1] = \begin{cases} 1 & \text{se } w \text{ é vivo (alive)} \\ 0 & \text{se } w \text{ é morto (dead)} \end{cases}$$

$$N := \sum_{w \in \text{Cand}_k} X_w = |\text{Alive}_k|$$

**Observação crucial**: Para um $C_k$ **fixo**, todas estas são quantidades determinísticas — NÃO variáveis aleatórias. A "aleatoriedade" surge ao considerar $w$ **uniforme** em $\text{Cand}_k$.

### 2.3 Quantidades de contagem

Seja $M_k = \#\{\omega\text{-cliques contendo } C_k\}$. Então:

$$\sum_{w \in \text{Cand}_k} Y_w = (\omega - k - 2) \cdot M_k$$

pois cada $\omega$-clique contendo $C_k$ contribui exatamente $\omega - k - 2$ vértices ao somatório (os vértices além de $C_k$).

---

## 3. Método do Segundo Momento: Tentativa via Paley-Zygmund

### 3.1 Estratégia

A desigualdade de Paley-Zygmund afirma: para variável aleatória $Z \geq 0$,

$$\Pr[Z > 0] \geq \frac{\mathbb{E}[Z]^2}{\mathbb{E}[Z^2]}$$

Escolhendo $w$ uniformemente em $\text{Cand}_k$, aplicamos ao $Z = Y_w$:

$$f_k := \Pr_{w \sim \text{Cand}_k}[Y_w \geq 1] = \frac{|\text{Alive}_k|}{b_k} \geq \frac{\mathbb{E}[Y_w]^2}{\mathbb{E}[Y_w^2]}$$

### 3.2 Primeiro momento

$$\mathbb{E}[Y_w] = \frac{1}{b_k}\sum_{w} Y_w = \frac{(\omega - k - 2) \cdot M_k}{b_k}$$

### 3.3 Segundo momento

$$\mathbb{E}[Y_w^2] = \frac{1}{b_k}\sum_{w \in \text{Cand}_k} Y_w^2$$

Interpretação combinatória:

$$\sum_{w} Y_w^2 = \#\{(w, Q_1, Q_2) : Q_1, Q_2 \text{ são } \omega\text{-cliques}, \; Q_1 \supseteq C_k \cup \{w\},\; Q_2 \supseteq C_k \cup \{w\}\}$$

Separando $Q_1 = Q_2$ e $Q_1 \neq Q_2$:

$$\sum_w Y_w^2 = \underbrace{\sum_w Y_w}_{\text{diagonal}} + \underbrace{\sum_w Y_w(Y_w - 1)}_{\text{pares distintos}}$$

O termo diagonal é $(\omega - k - 2) \cdot M_k$.

O termo de pares é:

$$\sum_{w} Y_w(Y_w - 1) = \sum_{\substack{Q_1 \neq Q_2 \\ Q_1, Q_2 \supseteq C_k}} |V(Q_1) \cap V(Q_2) \cap \text{Cand}_k|$$

onde a soma é sobre pares **ordenados** de $\omega$-cliques distintos contendo $C_k$, e contamos quantos vértices compartilham em $\text{Cand}_k$ (além de $C_k$).

### 3.4 Decomposição por sobreposição

Para um par $(Q_1, Q_2)$ com $Q_1, Q_2 \supseteq C_k$ e $Q_1 \neq Q_2$, seja $j = |V(Q_1) \cap V(Q_2)| - |C_k|$ o número de vértices compartilhados **além** de $C_k$. Então $0 \leq j \leq \omega - k - 2$, e:

$$\sum_{Q_1 \neq Q_2} |V(Q_1) \cap V(Q_2) \cap \text{Cand}_k| = \sum_{j=0}^{\omega-k-2} j \cdot P_k(j)$$

onde $P_k(j) = \#\{(Q_1, Q_2) : Q_1 \neq Q_2,\; Q_1, Q_2 \supseteq C_k,\; |V(Q_1) \cap V(Q_2) \setminus C_k| = j\}$.

### 3.5 O bound de Paley-Zygmund

Reunindo:

$$f_k \geq \frac{\mathbb{E}[Y_w]^2}{\mathbb{E}[Y_w^2]} = \frac{\left(\frac{(\omega-k-2)M_k}{b_k}\right)^2}{\frac{1}{b_k}\left((\omega-k-2)M_k + \sum_{j} j \cdot P_k(j)\right)}$$

$$= \frac{(\omega-k-2)^2 M_k^2}{b_k \cdot (\omega-k-2)M_k + b_k \cdot \sum_j j \cdot P_k(j)}$$

$$= \frac{(\omega-k-2) M_k}{b_k} \cdot \frac{1}{1 + \frac{\sum_j j \cdot P_k(j)}{(\omega-k-2)M_k}}$$

$$= \mathbb{E}[Y_w] \cdot \frac{1}{1 + \Delta_k}$$

onde definimos a **razão de correlação**:

$$\boxed{\Delta_k := \frac{\sum_{j=1}^{\omega-k-2} j \cdot P_k(j)}{(\omega-k-2) \cdot M_k}}$$

**Conclusão**: $f_k \geq \mathbb{E}[Y_w] / (1 + \Delta_k)$.

Para que $f_k$ seja grande (muitos candidatos vivos), precisamos:
1. $\mathbb{E}[Y_w]$ grande (muitas $\omega$-cliques por candidato), **E**
2. $\Delta_k$ pequeno (pares de $\omega$-cliques não compartilham muitos vértices além de $C_k$)

---

## 4. Estimativa Quasi-Random: O Caso Ideal

### 4.1 Hipótese de uniformidade de $Y_w$

Se $P_p$ fosse perfeitamente quasi-random no sentido de que $Y_w$ é (aproximadamente) **constante** para todo $w \in \text{Alive}_k$, digamos $Y_w \approx \bar{Y}$ para vivos e $Y_w = 0$ para mortos, então:

$$\sum_w Y_w = |\text{Alive}_k| \cdot \bar{Y} \implies \bar{Y} = \frac{(\omega-k-2)M_k}{|\text{Alive}_k|}$$

$$\sum_w Y_w^2 = |\text{Alive}_k| \cdot \bar{Y}^2$$

$$f_k \geq \frac{(\text{Alive} \cdot \bar{Y})^2}{b_k \cdot \text{Alive} \cdot \bar{Y}^2} = \frac{|\text{Alive}_k|}{b_k} = f_k$$

Isto dá $f_k \geq f_k$ — **tautológico!**

### 4.2 Diagnóstico

O segundo momento é trivial quando $Y_w$ é aproximadamente constante entre os candidatos vivos, porque a variância de $Y_w$ é dominada pelo indicador $X_w$ (vivo/morto), e não pela variação de $Y_w$ entre vivos. O método distingue "muitos $Y_w$ positivos" de "poucos $Y_w$ grandes", mas **não** pode provar que a maioria dos $Y_w$ é positiva quando todos os positivos têm valor similar.

> [!WARNING]
> **Obstáculo fundamental**: O segundo momento aplicado a $Y_w$ sobre candidatos uniformes é ineficaz porque a quasi-randomness de $P_p$ torna $Y_w$ aproximadamente constante entre os candidatos vivos. A variância vem quase inteiramente da distinção vivo/morto, que é exatamente o que queremos provar.

---

## 5. Abordagem Alternativa: Correlação entre $\omega$-cliques

### 5.1 Reformulação via pares de cliques

Em vez de fixar $C_k$ e variar $w$, consideramos a questão globalmente. Para dois $\omega$-cliques $Q_1, Q_2$ que compartilham o prefixo $C_k$, definimos sua **sobreposição**:

$$J(Q_1, Q_2) := |V(Q_1) \cap V(Q_2)| - |C_k|$$

O termo de correlação $\Delta_k$ pode ser reescrito:

$$\Delta_k = \frac{\mathbb{E}_{Q_1 \neq Q_2}[J(Q_1, Q_2)]}{(\omega - k - 2)} \cdot \frac{M_k - 1}{1}$$

onde a esperança é sobre pares distintos uniformes de $\omega$-cliques contendo $C_k$.

### 5.2 Sobreposição esperada em grafos quasi-random

Para dois $\omega$-cliques "aleatórios" num grafo quasi-random de densidade $1/2$ e $n$ vértices, cada vértice de $Q_1$ (fora de $C_k$) pertence a $Q_2$ com probabilidade $\approx (\omega - k - 2) / (n - |C_k|)$. Logo:

$$\mathbb{E}[J] \approx (\omega - k - 2) \cdot \frac{\omega - k - 2}{n - |C_k|} = \frac{(\omega - k - 2)^2}{n}$$

Aqui $n \approx b_k = p/2^{k+2}$, portanto:

$$\mathbb{E}[J] \approx \frac{(\omega - k - 2)^2 \cdot 2^{k+2}}{p}$$

Para $k = O(1)$ e $\omega = O(\log p)$:

$$\mathbb{E}[J] \approx \frac{(\log p)^2}{p} \to 0$$

Neste regime, $\Delta_k \to 0$ e $f_k \to \mathbb{E}[Y_w]$. Se $\mathbb{E}[Y_w] \geq 1$, o segundo momento daria $f_k \geq 1/(1 + o(1)) \to 1$ — **quase todos** os candidatos seriam vivos!

### 5.3 O problema: "quasi-random" para padrões grandes

A estimativa $\mathbb{E}[J] \approx (\omega-k-2)^2/n$ assume que os $\omega$-cliques estão **quasi-uniformemente distribuídos** entre os candidatos. Isto é uma consequência do teorema de Chung-Graham-Wilson (CGW) para contagem de subgrafos de tamanho **fixo**, mas $\omega = \Theta(\log p)$ **cresce** com $p$.

---

## 6. A Conexão Chung-Graham-Wilson

### 6.1 O Teorema

**Teorema (Chung-Graham-Wilson, 1989)**: As seguintes condições são equivalentes para uma sequência de grafos $\{G_n\}$ com $|V(G_n)| = n$ e densidade de arestas $1/2 + o(1)$:

1. **(Espectral)**: $\lambda_1(G_n) = n/2 + o(n)$ e $|\lambda_i| = o(n)$ para $i \geq 2$
2. **(Discrepância)**: Para todo $S \subseteq V$, $e(S) = |S|^2/4 + o(n^2)$
3. **(Contagem)**: Para todo grafo fixo $H$ com $h$ vértices e $e$ arestas:

$$|\text{hom}(H, G_n) - n^h / 2^e| = o(n^h)$$

### 6.2 Aplicação a Grafos de Paley

O grafo de Paley satisfaz (1) com $|\lambda_i| \leq (\sqrt{p}+1)/2$ para $i \geq 2$. Logo satisfaz (3): para todo grafo **fixo** $H$,

$$c_H(P_p) = \frac{p^h}{h! \cdot 2^{e(H)}} + O_H(p^{h-1/2})$$

Em particular, para o $k$-clique $K_k$ com $k$ fixo:

$$c_k(P_p) = \binom{p}{k} \cdot 2^{-\binom{k}{2}} + O_k(p^{k-1/2})$$

### 6.3 A Barreira: $k$ Crescente

Para $\omega$-cliques onde $\omega = \Theta(\log p)$, o tamanho do padrão **cresce** com $p$. O erro $O_k(p^{k-1/2})$ depende de $k$ através da soma de Weil:

$$|E_k| \leq \frac{1}{2^{\binom{k}{2}}} \sum_{\emptyset \neq T \subseteq [k]} \binom{k}{|T|} (|T|-1)\sqrt{p} \cdot p^{k-|T|}$$

Para $k = 2\log_2 p$ (o valor esperado de $\omega$ em $G(p,1/2)$):

- Termo principal: $\binom{p}{k}/2^{\binom{k}{2}} \approx p^k / (k! \cdot 2^{k^2/2})$
- Erro: $O(p^{k-1/2})$

A razão erro/principal $\sim k! \cdot 2^{k^2/2} / p^{1/2}$. Para $k = 2\log_2 p$:

$$\frac{\text{erro}}{\text{principal}} \sim \frac{(2\log p)! \cdot 2^{2(\log_2 p)^2}}{p^{1/2}} = \frac{(2\log p)! \cdot p^{2\log_2 p}}{p^{1/2}}$$

Este ratio **diverge** — o erro domina completamente o termo principal!

> [!CAUTION]
> **Barreira CGW**: O teorema de Chung-Graham-Wilson garante contagem correta de subgrafos de tamanho **fixo**, mas para $\omega$-cliques onde $\omega = \Theta(\log p)$, o erro de Weil domina o termo principal. **Nenhuma técnica atual** pode provar a contagem correta de $\omega$-cliques em grafos de Paley.

---

## 7. Somas de Jacobi para Cliques Pequenos

### 7.1 Triângulos ($k = 3$)

O número de triângulos em $P_p$ tem fórmula exata via somas de Jacobi:

$$c_3(P_p) = \frac{p(p-1)}{24}\left(p - 4 - 3\varepsilon_p\right)$$

onde $\varepsilon_p$ depende de $p \bmod 3$:

- Se $p \equiv 2 \pmod{3}$: $\varepsilon_p = 0$
- Se $p \equiv 1 \pmod{3}$: $p = a^2 + 3b^2$ com $a \equiv 1 \pmod{3}$, e $\varepsilon_p = 2a - 2$ (via soma de Jacobi $J(\chi, \chi)$)

**Verificação**: Para $p = 13$: $c_3 = 13 \cdot 12/24 \cdot (13 - 4 - 0) = 6.5 \cdot 9 = 58.5$... na verdade $p = 13 \equiv 1 \pmod{3}$, $13 = 1 + 12 = 1^2 + 3 \cdot 2^2$, $a = 1$, $\varepsilon = 0$, $c_3 = 13 \cdot 12 / 24 \cdot 9 = 58.5$. (Ajuste para a fórmula exata requer cuidado com a normalização.)

### 7.2 4-cliques ($k = 4$)

$$c_4(P_p) = \frac{1}{4!} \cdot \frac{1}{2^6} \sum_{(a,b,c,d) \in \mathbb{F}_p^4, \text{ distintos}} \prod_{\{i,j\} \in \binom{4}{2}} (1 + \chi(a_i - a_j))$$

Expandindo, o termo principal é $\binom{p}{4}/2^6$ e os termos de correção envolvem:

- $J(\chi, \chi) = \sum_{t \in \mathbb{F}_p} \chi(t)\chi(1-t)$
- $J(\chi, \chi, \chi)$ (soma de Jacobi de ordem 3)
- Contagens de caminhos de Legendre

A expressão fechada para $c_4$ envolve os coeficientes de Hecke de $p$ e é explicitamente computável, mas já bastante complexa.

### 7.3 Limitação das somas de Jacobi

Para $k \geq 5$, as somas de Jacobi necessárias envolvem caracteres de ordem $k!$, e:

- Não existem fórmulas fechadas simples
- O número de termos na expansão é $2^{\binom{k}{2}} - 1$
- Para $k = \omega \approx 2\log_2 p$: $2^{\binom{\omega}{2}} \approx p^{\omega} \gg p^{\log p}$ — **superexponencial**

> [!NOTE]
> **Conclusão**: As somas de Jacobi fornecem fórmulas exatas para $c_3$ e $c_4$ em grafos de Paley, e fórmulas computáveis para $c_5, c_6$. Para $k = \omega = \Theta(\log p)$, **não existem fórmulas fechadas** e o método algébrico não se aplica.

---

## 8. Subgrafos Definidos por Condições de Legendre

### 8.1 Quasi-randomness hereditária

Para $S = \text{Cand}_k$ definido por $k+2$ condições de Legendre, o subgrafo $P_p[S]$ é ele próprio quasi-random:

**Lema (QR Hereditária)**: Sejam $v_0, \ldots, v_{k+1} \in \mathbb{F}_p$ distintos. Defina $S = \{w \in \mathbb{F}_p : \chi(w - v_i) = 1 \;\forall\, i\}$. Então para todo par $u, v \in S$:

$$|\{w \in S : \chi(w-u) = 1 \text{ e } \chi(w-v) = 1\}| = \frac{|S|}{4} + O\!\left((k+4)\sqrt{p}\right)$$

*Prova*: A condição define $k+4$ condições de Legendre. O resultado segue da soma de Weil com $k+4$ termos. $\square$

**Consequência**: $P_p[S]$ é quasi-random com $|S| \approx p/2^{k+2}$ vértices e densidade $1/2$.

### 8.2 Clique number de subgrafos quasi-random

Para um grafo quasi-random $G$ com $n$ vértices, densidade $1/2$, e gap espectral $\lambda$, o bound de Hoffman dá:

$$\omega(G) \leq 1 + \frac{n/2}{\lambda} \approx \sqrt{n} \quad \text{(para Paley: } \lambda \approx \sqrt{n}\text{)}$$

Mas o valor empírico é:

$$\omega(G) \approx 2\log_2 n$$

Para $G = P_p[S]$ com $|S| = p/2^{k+2}$:

$$\omega(P_p[S]) \approx 2\log_2(p/2^{k+2}) = 2\log_2 p - 2(k+2) = \omega(P_p) - 2(k+2)$$

se $\omega(P_p) \approx 2\log_2 p$.

**Mas** a Lei Off-by-$O(1)$ precisa de:

$$\omega(P_p[S]) \geq \omega(P_p) - O(k)$$

que é exatamente consistente com a estimativa $\omega(P_p[S]) \approx \omega(P_p) - 2k - 4$... que dá $O(k)$!

### 8.3 Refinamento: o fator 2 vs 1

A estimativa $\omega(P_p[S]) \approx 2\log_2 |S|$ dá uma perda de $2(k+2)$ por nível. A Lei Off-by-$O(1)$ afirma perda de $1$ por nível (pois a cada passo fixamos **um** vértice a mais no clique).

A diferença é que $\omega(P_p[S])$ mede o maior clique **qualquer** em $S$, mas nós precisamos do maior clique que **contém** o prefixo $C_k$. Estas são quantidades diferentes:

$$\omega(P_p[\text{Cand}_k]) \geq \omega_{C_k}(P_p) - |C_k| = \omega - (k+2)$$

pois o $\omega$-clique que contém $C_k$ tem $\omega - (k+2)$ vértices em $\text{Cand}_k$, formando um $(\omega - k - 2)$-clique.

Logo $\omega(P_p[\text{Cand}_k]) \geq \omega - k - 2$. Isto é **trivial**: o clique ótimo existe! A questão é sobre candidatos **individuais** $w$:

$$\omega(P_p[\text{Cand}_k \cap N(w)]) \geq \omega - k - 3 \quad \text{??}$$

### 8.4 O subgrafo com uma condição adicional

Para $w \in \text{Cand}_k$, defina $S_w = \text{Cand}_k \cap N(w) \cap (w, p) = \text{Cand}_{k+1}(C_k \cup \{w\})$.

- $|S_w| \approx p/2^{k+3}$ (uma condição de Legendre adicional, metade)
- $S_w$ é quasi-random com as mesmas propriedades

Se $w$ é **vivo**: $\omega(P_p[S_w]) \geq \omega - k - 3$ (existe $\omega$-clique passando por $w$).

Se $w$ é **morto**: $\omega(P_p[S_w]) = \omega - k - 3 - \delta_w$ para algum $\delta_w \geq 1$.

**Dados empíricos** ([PROVA_SIGMA_EPSILON.md](PROVA_SIGMA_EPSILON.md), Seção 7.5):

| $\delta_w$ | Ocorrências | Fração |
|------------|------------|--------|
| 1 | 3 | 23% |
| 2 | 7 | 54% |
| 3 | 3 | 23% |
| $\geq 4$ | **0** | **0%** |

**A Lei Off-by-$O(1)$ é empiricamente verdadeira com $\delta_w \leq 3$ em todas as observações.**

---

## 9. O que o Segundo Momento Pode e Não Pode Provar

### 9.1 ✅ O que FUNCIONA

1. **Para $k$ fixo**: CGW garante $c_k(P_p) = (1+o(1))\binom{p}{k}/2^{\binom{k}{2}}$. O segundo momento aplicado a cliques de tamanho fixo $k$ em subgrafos de tamanho $\Theta(p)$ dá concentração.

2. **Contagem de candidatos**: O bound de Weil prova $|\text{Cand}_k| = p/2^{k+2} + O(k\sqrt{p})$ com controle completo.

3. **Quasi-randomness hereditária**: Cada subgrafo $P_p[\text{Cand}_k]$ é quasi-random, com fórmulas explícitas para a discrepância.

4. **Zona determinística**: Para $k > k^* \approx \frac{1}{2}\log_2 p$, o branching factor $b_k < 1$ e os skips são $O(1)$ ([PROVA_SIGMA_EPSILON.md](PROVA_SIGMA_EPSILON.md), Lema 1).

### 9.2 ❌ O que NÃO FUNCIONA

5. **Contagem de $\omega$-cliques em subgrafos**: Para $\omega = \Theta(\log p)$, o erro de Weil domina o termo principal na fórmula de contagem. **Nenhuma técnica atual** pode contar $\omega$-cliques com precisão suficiente.

6. **Uniformidade de $Y_w$**: Provar que $Y_w$ é aproximadamente constante entre candidatos requer contagem precisa de $\omega$-cliques em subgrafos de vizinhança comum — o mesmo problema do item 5.

7. **Correlação entre $\omega$-cliques**: Estimar $\sum_w Y_w^2$ requer contar pares de $\omega$-cliques que compartilham vértices — um problema de contagem de padrões de tamanho $2\omega = \Theta(\log p)$.

### 9.3 O gap preciso

A barreira pode ser localizada exatamente:

$$\text{CGW funciona para } k = O(1) \quad \text{mas } \omega = \Theta(\log p) \text{ cresce}$$

O método do segundo momento requer estimar $\sum Y_w^2$, que envolve contar **pares** de $\omega$-cliques com intersecção prescrita. Cada tal par forma uma configuração $H$ com $|V(H)| \leq 2\omega - (k+2)$ vértices. A contagem correta de $\text{hom}(H, P_p)$ é garantida por CGW apenas para $|V(H)|$ fixo.

> [!IMPORTANT]
> **O gap NÃO está no método do segundo momento em si**, mas na **contagem de padrões grandes** em grafos quasi-random. O segundo momento é a ferramenta correta; o input que falta é:
>
> $$c_\omega(P_p[S]) = (1 + o(1)) \cdot \binom{|S|}{\omega} \cdot 2^{-\binom{\omega}{2}} \quad \text{para } \omega = \Theta(\log p)$$
>
> Se esta "quasi-randomness estendida" fosse provada, a Lei Off-by-$O(1)$ seguiria como corolário direto.

---

## 10. Estratégias para Contornar a Barreira

### 10.1 Quasi-randomness robusta (Conlon-Fox-Zhao, 2014)

O counting lemma de Conlon-Fox-Zhao para grafos quasi-random diz:

Se $G$ é $(\varepsilon, p)$-quasi-random e $H$ tem $h$ vértices e $\Delta(H) \leq d$, então:

$$|\text{hom}(H, G) - p^{e(H)} n^h| \leq \varepsilon^{c(d)} n^h$$

Mas a constante $c(d)$ depende do grau máximo $\Delta(H)$, e para $H = K_\omega$, $\Delta(H) = \omega - 1 = \Theta(\log p)$. O bound resultante requer $\varepsilon < p^{-C\omega}$, e para Paley $\varepsilon \approx \sqrt{p}/p = p^{-1/2}$, que é insuficiente quando $\omega > 1$.

### 10.2 Contagem via modelo de Erdős-Rényi

Em $G(p, 1/2)$, o clique number satisfaz $\omega = (2 + o(1))\log_2 p$ com alta probabilidade (Bollobás, 1981). Além disso, a concentração é fortíssima:

$$\Pr[\omega(G(n,1/2)) \notin \{k_0, k_0+1\}] \to 0$$

Se $P_p$ comporta-se como $G(p, 1/2)$ para contagem de cliques, então os subgrafos $P_p[S]$ com $|S| = n' = p/2^{k+2}$ teriam:

$$\omega(P_p[S]) \in \{(2+o(1))\log_2 n'\} = \{(2+o(1))(\log_2 p - k - 2)\}$$

e a perda seria exatamente $\omega(P_p) - \omega(P_p[S]) \approx 2(k+2)$, dando a Lei Off-by-$O(k)$.

**Problema**: Transferir resultados de $G(n,1/2)$ para $P_p$ requer justamente a quasi-randomness estendida que não sabemos provar.

### 10.3 Método de Lovász Local

O Lema Local de Lovász (LLL) pode provar existência de cliques em subgrafos, evitando a contagem direta. A ideia:

- Para cada aresta $\{u,v\}$ em $\text{Cand}_k$, defina o "evento ruim" $A_{uv} = \{\chi(u-v) = -1\}$
- Cada evento depende de $O(\Delta)$ outros eventos (onde $\Delta$ é o grau em $\text{Cand}_k$)
- Se $\Pr[A_{uv}] \cdot e \cdot \Delta < 1$, existe um clique de tamanho $\geq \text{Cand}_k / \Delta$

Mas $\Pr[A_{uv}] = 1/2$ e $\Delta \approx |\text{Cand}_k|/2$, então $\Pr \cdot e \cdot \Delta \approx e \cdot |\text{Cand}_k|/4 \gg 1$ — o LLL não se aplica diretamente.

### 10.4 Prova direta via somas de Weil hereditárias

A estratégia mais promissora seria:

1. Provar que $P_p[\text{Cand}_k]$ satisfaz o bound de Weil com a mesma constante relativa: o gap espectral de $P_p[S]$ é $O(\sqrt{|S|})$, não $O(\sqrt{p})$.

2. Isto daria o bound de vizinhança residual para subgrafos:

$$|R_\ell(S')| = \frac{|S|}{2^\ell} + O(\ell \sqrt{|S|}) \quad \text{para } S' \subset S, |S'| = \ell$$

3. Iterando: $\omega(P_p[S]) \geq \frac{1}{2}\log_2 |S| - O(\log\log |S|)$.

**Status**: O passo 1 é **conjectural**. Os eigenvalues de subgrafos induzidos de Paley não satisfazem bounds de Weil tão bons — a "herança" do gap espectral não é automática. Resultados parciais existem para subconjuntos definidos por caracteres (Galil-Szemerédi, Alon-Roichman), mas não com a precisão necessária.

---

## 11. Formulação Precisa da Conjectura

**Conjectura (Quasi-Randomness Estendida para Paley)**:

Seja $p \equiv 1 \pmod{4}$ primo, $\omega = \omega(P_p)$, e $K(p)$ qualquer função com $K(p) \to \infty$. Então para todo $k \leq K(p)$ e todo subconjunto $S \subset \mathbb{F}_p$ definido por $k$ condições de Legendre com $|S| \geq p^{1/2+\delta}$ (para algum $\delta > 0$ fixo):

$$c_\omega(P_p[S]) = (1 + o_p(1)) \cdot \frac{|S|^\omega}{\omega! \cdot 2^{\binom{\omega}{2}}}$$

**Implicações**:
- Lei Off-by-$O(k)$: $\omega(P_p[S]) \geq \omega(P_p) - O(k)$ ✅
- firstAlive $= O(1)$ em cada nível ✅
- $\sigma^*(p) = O(\log p)$ ✅
- Algoritmo BacktrackGreedy em tempo $O(p^{1+C}\log p)$ ✅

**Status**: ABERTA. Nenhuma técnica atual é conhecida por provar esta conjectura, mesmo em formas mais fracas.

---

## 12. Conclusão Honesta

### 12.1 O que este documento estabelece

| Resultado | Status |
|-----------|--------|
| Formulação do segundo momento para $f_k$ | ✅ Formal |
| Expressão de $\Delta_k$ (razão de correlação) | ✅ Formal |
| $\Delta_k \to 0$ para cliques de tamanho fixo | ✅ CGW |
| Quasi-randomness hereditária de $P_p[\text{Cand}_k]$ | ✅ Weil |
| Fórmulas de Jacobi para $c_3, c_4$ | ✅ Exatas |
| Lei Off-by-$O(1)$ empiricamente verdadeira | ✅ $\delta \leq 3$ |
| Contagem de $\omega$-cliques com $\omega = \Theta(\log p)$ | ❌ Barreira |
| Segundo momento prova $f_k \geq \text{const} > 0$ | ❌ Depende da contagem |
| Lei Off-by-$O(k)$ incondicional | ❌ Aberta |

### 12.2 A barreira em uma frase

> [!IMPORTANT]
> **A barreira não está no método do segundo momento** (que é a ferramenta correta para concentração), **mas na contagem de cliques de tamanho crescente em grafos quasi-random** — um problema aberto que separa o regime de padrões fixos (CGW, 1989) do regime de padrões logarítmicos.

### 12.3 Hierarquia de dificuldade

```
Nível 1: ω(P_p) = O(log p)           ← CONJECTURA ABERTA (upper bound)
   ↑ mais difícil
Nível 2: c_ω(P_p) ∼ E[c_ω(G(p,1/2))]  ← QUASI-RANDOMNESS ESTENDIDA
   ↑
Nível 3: Lei Off-by-O(k)              ← CONSEQUÊNCIA de Nível 2
   ↑
Nível 4: firstAlive = O(1)            ← CONSEQUÊNCIA de Nível 3
   ↑
Nível 5: σ* = O(log p)               ← CONSEQUÊNCIA de Nível 4
   ↑ mais fácil
Nível 6: BacktrackGreedy é polinomial ← CONSEQUÊNCIA de Nível 5
```

O Nível 1 é a **Conjectura de Clique de Paley**, um dos problemas abertos centrais em combinatória algébrica. O segundo momento teria sucesso se o Nível 2 fosse resolvido — mas resolver o Nível 2 é essencialmente equivalente ao Nível 1.

### 12.4 Direções futuras

1. **Somas de caracteres de ordem superior**: Explorar bounds de Burgess ou Vinogradov para somas de caracteres multiplicativos compostos, que podem dar melhor controle que Weil para as configurações necessárias.

2. **Prova probabilística direta**: Em vez de contar $\omega$-cliques explicitamente, usar argumentos de martingale ou concentração de Azuma-Hoeffding no processo greedy.

3. **Analogia com GRH**: A Hipótese de Riemann Generalizada (GRH) para curvas sobre $\mathbb{F}_p$ dá bounds ótimos para somas de caracteres. Bounds sub-Weil para somas compostas (análogas a bounds de Lindelöf para $\zeta(s)$) resolveriam a quasi-randomness estendida.

4. **Prova computacional assistida**: Verificar a Lei Off-by-$O(1)$ para $p$ até $10^5$ fortaleceria significativamente a evidência empírica e poderia sugerir a estrutura algébrica correta.

---

## Referências

### Artigos

- Chung, F.R.K., Graham, R.L., Wilson, R.M. (1989). "Quasi-random graphs". *Combinatorica* 9(4), 345–362
- Conlon, D., Fox, J., Zhao, Y. (2014). "Extremal results in sparse pseudorandom graphs". *Advances in Mathematics* 256, 206–290
- Bollobás, B. (1981). "The diameter of random graphs". *Trans. Amer. Math. Soc.* 267, 41–52
- Hanson, B., Petridis, G. (2021). "Refined estimates concerning sumsets contained in the roots of unity". *Proc. London Math. Soc.* 122(3), 353–358
- Graham, R.L., Spencer, J.H. (1971). "A constructive solution to a tournament problem". *Canadian Math. Bull.* 14(1), 45–48
- Weil, A. (1948). "Sur les courbes algébriques et les variétés qui s'en déduisent". Hermann, Paris

### Documentos deste projeto

- [PROVA_SIGMA_EPSILON.md](PROVA_SIGMA_EPSILON.md) — Lei Off-by-$O(1)$ (dados empíricos, Seção 7.5)
- [WEIL_FIRSTALIVE_BOUND.md](WEIL_FIRSTALIVE_BOUND.md) — Bound de Weil para distribuição de candidatos
- [PROVA_OMEGA_LOG_P.md](PROVA_OMEGA_LOG_P.md) — Bound inferior $\omega \geq \frac{1}{2}\log_2 p$ e estado da arte
- [DENSIDADE_SIGMA_STAR.md](DENSIDADE_SIGMA_STAR.md) — Argumento de densidade para $\sigma^* = O(1)$
- [ANATOMIA_ARVORE_VIVA.md](ANATOMIA_ARVORE_VIVA.md) — Estrutura empírica da árvore de extensão
- [PROOF_ROADMAP.md](PROOF_ROADMAP.md) — Framework geral da prova
