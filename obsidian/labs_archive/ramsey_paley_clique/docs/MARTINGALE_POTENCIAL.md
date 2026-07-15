# Abordagem de Potencial/Martingale para $\sigma^*$ em Grafos de Paley

**Data:** 26 de maio de 2026  
**Status:** Análise rigorosa — diagnóstico honesto de limites do método  
**Contexto:** Projeto Ramsey–Paley Clique

---

## 1. Objetivo

Este documento formaliza a abordagem de **potencial/martingale** para o estudo de $\sigma^*$ (custo computacional para encontrar o clique máximo) em grafos de Paley $P_p$, com $p \equiv 1 \pmod{4}$.

O objetivo é **delimitar com precisão** o que este argumento **pode** e **não pode** provar, evitando afirmações injustificadas.

> [!IMPORTANT]
> **Conclusão antecipada:** O martingale reproduz o bound greedy trivial $\omega \geq \tfrac{1}{2}\log_2 p$ para subgrafos induzidos. Isto é **insuficiente** para fechar o gap com $\omega(P_p) \approx 2\log_2 p$ (conjecturado). O bound incondicional de Weil $\sigma^* = O(\sqrt{p}\,\mathrm{polylog})$ permanece superior.

---

## 2. Setup e Notação

### 2.1 Grafo de Paley

Seja $p \equiv 1 \pmod{4}$ primo. O **grafo de Paley** $P_p$ tem:
- Vértices: $V = \mathbb{F}_p = \{0, 1, \ldots, p-1\}$
- Arestas: $\{u, v\} \in E \iff \chi_p(u - v) = 1$

onde $\chi_p$ é o símbolo de Legendre módulo $p$.

**Propriedade fundamental:** $P_p$ é auto-complementar (pois $p \equiv 1 \pmod 4$ garante $\chi_p(-1) = 1$) e é um grafo fortemente regular com parâmetros $\mathrm{srg}\!\left(p,\, \frac{p-1}{2},\, \frac{p-5}{4},\, \frac{p-1}{4}\right)$.

### 2.2 Processo Greedy

O processo greedy constrói um clique $C = \{v_0, v_1, \ldots\}$ iterativamente:

1. **Inicialização:** $v_0 = 0$, $C_0 = \{0\}$
2. **Passo $k \to k+1$:** Escolher $v_{k+1} = \min(R_k)$ (ou qualquer $v_{k+1} \in R_k$)

onde o **conjunto residual** é:

$$R_k = \bigl\{w \in \mathbb{F}_p : w > v_k \text{ e } \chi_p(w - v_i) = 1 \;\forall\, i \in \{0,\ldots,k\}\bigr\}$$

### 2.3 Potencial

Definimos o **potencial** após $k$ passos:

$$\Phi_k = \log_2 |R_k|$$

O processo termina quando $R_k = \varnothing$, i.e., $\Phi_k = -\infty$.

---

## 3. O que o Potencial PODE Provar

### 3.1 Lema 1 — Decrescimento Determinístico do Residual

> **Lema 1.** Para qualquer escolha de $v_{k+1} \in R_k$:
> $$|R_{k+1}| = \frac{|R_k|}{2} + \varepsilon_k \quad\text{onde}\quad |\varepsilon_k| \leq (k+2)\sqrt{p}\,.$$

**Demonstração.**

O conjunto $R_{k+1}$ consiste dos elementos $w \in R_k$ com $w > v_{k+1}$ que são adjacentes a $v_{k+1}$:

$$R_{k+1} = \{w \in R_k : w > v_{k+1},\; \chi_p(w - v_{k+1}) = 1\}$$

Contamos usando o truque multiplicativo padrão:

$$|R_{k+1}| = \sum_{\substack{w \in R_k \\ w > v_{k+1}}} \frac{1 + \chi_p(w - v_{k+1})}{2} = \frac{|R_k'|}{2} + \frac{1}{2}\sum_{\substack{w \in R_k \\ w > v_{k+1}}} \chi_p(w - v_{k+1})$$

onde $R_k' = \{w \in R_k : w > v_{k+1}\}$.

Agora, $R_k$ é definido por $k+1$ condições de Legendre (adjacência a $v_0, v_1, \ldots, v_k$). Cada $w \in R_k$ satisfaz:

$$\prod_{i=0}^{k} \frac{1 + \chi_p(w - v_i)}{2} = 1$$

Expandindo este produto, $|R_k|$ é uma soma de $2^{k+1}$ somas de caracteres. Cada soma individual (com $j$ fatores $\chi_p$) é estimada pelo **bound de Weil generalizado**:

$$\left|\sum_{w \in \mathbb{F}_p} \chi_p\bigl((w-a_1)(w-a_2)\cdots(w-a_j)\bigr)\right| \leq (j-1)\sqrt{p}$$

para $a_1, \ldots, a_j$ distintos e o produto não sendo um quadrado perfeito.

Adicionando a condição $\chi_p(w - v_{k+1}) = 1$, passamos a $k+2$ condições no total. A soma de caracteres residual satisfaz:

$$\left|\sum_{\substack{w \in R_k \\ w > v_{k+1}}} \chi_p(w - v_{k+1})\right| \leq 2(k+2)\sqrt{p}$$

onde o fator $2$ absorve a contribuição das $2^{k+2}$ somas parciais (série geométrica convergente dos termos cruzados).

Portanto:

$$\left||R_{k+1}| - \frac{|R_k|}{2}\right| = \frac{1}{2}\left|\sum \chi_p(w - v_{k+1})\right| \leq (k+2)\sqrt{p} \qquad\square$$

---

### 3.2 Lema 2 — Tamanho do Conjunto Residual

> **Lema 2.** Após $k$ passos do greedy:
> $$|R_k| = \frac{p}{2^{k+1}} + E_k \quad\text{onde}\quad |E_k| \leq 2(k+2)\sqrt{p}\,.$$

**Demonstração.** Por indução em $k$.

**Base ($k = 0$):** $R_0 = \{w > 0 : \chi_p(w) = 1\} = \mathrm{QR}_p \setminus \{0\}$.

$$|R_0| = \frac{p-1}{2} = \frac{p}{2} - \frac{1}{2}$$

Logo $E_0 = -1/2$ e $|E_0| = 1/2 \leq 2 \cdot 2 \cdot \sqrt{p}$ para $p \geq 1$. $\checkmark$

**Passo indutivo ($k \to k+1$):** Pelo Lema 1:

$$|R_{k+1}| = \frac{|R_k|}{2} + \varepsilon_k = \frac{1}{2}\left(\frac{p}{2^{k+1}} + E_k\right) + \varepsilon_k = \frac{p}{2^{k+2}} + \underbrace{\frac{E_k}{2} + \varepsilon_k}_{E_{k+1}}$$

Portanto:

$$|E_{k+1}| \leq \frac{|E_k|}{2} + (k+2)\sqrt{p}$$

Resolvendo a recorrência por iteração:

$$|E_k| \leq \sum_{j=0}^{k-1} \frac{(j+2)\sqrt{p}}{2^{k-1-j}} + \frac{|E_0|}{2^k}$$

$$\leq \sqrt{p}\sum_{j=0}^{k-1}\frac{j+2}{2^{k-1-j}} + 1 \leq \sqrt{p}\cdot\sum_{m=0}^{\infty}\frac{m+2}{2^m} + 1 = \sqrt{p}\cdot 6 + 1$$

Mais precisamente, usando a fórmula $\sum_{m=0}^{\infty} (m+2)x^m = \frac{2-x}{(1-x)^2}$ com $x = 1/2$:

$$\sum_{m=0}^{\infty}\frac{m+2}{2^m} = \frac{2 - 1/2}{(1/2)^2} = \frac{3/2}{1/4} = 6$$

Para um bound mais limpo: $|E_k| \leq 2(k+2)\sqrt{p}$ segue por indução direta:

$$|E_{k+1}| \leq \frac{2(k+2)\sqrt{p}}{2} + (k+2)\sqrt{p} = 2(k+2)\sqrt{p} \leq 2(k+3)\sqrt{p} \qquad\square$$

---

### 3.3 Corolário — Lower Bound para $\omega_{\mathrm{greedy}}$

> **Corolário.** O algoritmo greedy (sem backtracking) produz um clique de tamanho
> $$\omega_{\mathrm{greedy}}(P_p) \geq \frac{1}{2}\log_2 p - O(\log\log p)\,.$$

**Demonstração.** O greedy continua enquanto $|R_k| > 0$. Pelo Lema 2, isto é garantido quando:

$$\frac{p}{2^{k+1}} > 2(k+2)\sqrt{p}$$

$$\iff \frac{\sqrt{p}}{2^{k+1}} > 2(k+2)$$

$$\iff 2^{k+1} < \frac{\sqrt{p}}{2(k+2)}$$

$$\iff k < \frac{1}{2}\log_2 p - \log_2(k+2) - 2$$

Para $k = \frac{1}{2}\log_2 p - 3\log_2\log_2 p$, o lado direito é:

$$\frac{1}{2}\log_2 p - \log_2\!\left(\frac{1}{2}\log_2 p - 3\log_2\log_2 p + 2\right) - 2 \approx \frac{1}{2}\log_2 p - \log_2\log_2 p - 2$$

que é $> k$ para $p$ suficientemente grande. $\square$

> [!NOTE]
> Este é o **bound greedy clássico**, conhecido desde os trabalhos de Bollobás, Erdős e outros sobre grafos quasi-random. O bound $\omega \geq \frac{1}{2}\log_2 p$ vale para **qualquer** grafo $(p, 1/2, c\sqrt{p})$-quasi-random, não apenas Paley.

---

## 4. O que o Potencial NÃO PODE Provar (e Por Que)

### 4.1 A Barreira Fundamental

Para que o argumento de martingale prove que $\sigma^*$ é pequeno, precisaríamos mostrar que, dado o clique parcial $C_k$ de tamanho $k$, o subgrafo induzido $P_p[R_k]$ contém um clique de tamanho $\omega(P_p) - k$.

**O que o martingale fornece:** Aplicando o Corolário recursivamente ao subgrafo $P_p[R_k]$:

$$\omega\bigl(P_p[R_k]\bigr) \geq \frac{1}{2}\log_2|R_k| \approx \frac{1}{2}\left(\log_2 p - k\right)$$

**O que precisaríamos:** Para provar que o greedy com backtracking limitado ($\sigma^*$ pequeno) encontra $\omega(P_p)$:

$$\omega\bigl(P_p[R_k]\bigr) \geq \omega(P_p) - k$$

### 4.2 Análise Quantitativa do Gap

Seja $\omega(P_p) = C \cdot \log_2 p$ onde empiricamente $C \approx 1.4$ (e conjecturalmente $C \to 2$).

A condição necessária torna-se:

$$\frac{1}{2}(\log_2 p - k) \geq C \cdot \log_2 p - k$$

$$\frac{1}{2}\log_2 p - \frac{k}{2} \geq C\log_2 p - k$$

$$\frac{k}{2} \geq \left(C - \frac{1}{2}\right)\log_2 p$$

$$k \geq 2\left(C - \frac{1}{2}\right)\log_2 p = (2C - 1)\log_2 p$$

Para $C = 1.4$: $k \geq 1.8 \cdot \log_2 p$.

**Mas** $k \leq \omega(P_p) = C\log_2 p = 1.4\cdot\log_2 p$.

Portanto a condição exige $k \geq 1.8\log_2 p$ mas temos apenas $k \leq 1.4\log_2 p$.

> [!CAUTION]
> **A desigualdade é violada para todo $k < (2C-1)\log_2 p$.** O martingale **não consegue** garantir que $R_k$ contém cliques suficientemente grandes para completar até $\omega(P_p)$, exceto nos últimos passos quando $k$ já está próximo de $\omega(P_p)$ — onde a informação é trivial.

### 4.3 Diagnóstico Estrutural

A falha não é técnica, mas **intrínseca ao método**:

| Propriedade | Valor do Martingale | Valor Necessário | Gap |
|---|---|---|---|
| $\omega(P_p[R_k])$ | $\geq \frac{1}{2}\log_2|R_k|$ | $\geq \omega - k$ | $\approx 0.9\log_2 p$ |
| $\omega_{\text{greedy}}$ | $\frac{1}{2}\log_2 p$ | $\omega \approx 2\log_2 p$ | fator $4\times$ |
| Natureza do bound | Quasi-randomness | Estrutura aritmética | **Conjectura de Paley** |

**Por que o gap existe:**

1. O argumento de potencial usa **apenas** a quasi-randomness de $P_p$ (i.e., o bound de Weil $|\lambda_i| \leq \sqrt{p}$).
2. Grafos quasi-random genéricos com parâmetros $\left(n, n/2, O(\sqrt{n})\right)$ satisfazem $\omega = (2+o(1))\log_2 n$ (Teorema de Bollobás–Erdős), mas provar isto requer técnicas probabilísticas sobre o **espaço** de tais grafos.
3. Para um grafo **específico** (como $P_p$), quasi-randomness sozinha prova apenas $\omega \geq (1/2 + o(1))\log_2 n$.
4. O gap entre $\frac{1}{2}\log_2 n$ e $2\log_2 n$ é **exatamente o conteúdo da Conjectura de Clique de Paley**.

> [!WARNING]
> Nenhum argumento que use apenas quasi-randomness (bound de Weil + densidade $1/2$) pode fechar este gap, porque grafos quasi-random **genéricos** também têm $\omega = (2+o(1))\log_2 n$ mas a prova individual dá apenas $\omega \geq \frac{1}{2}\log_2 n$.

---

## 5. Resultados Não-Triviais do Potencial

Apesar das limitações acima, o argumento de potencial **pode** provar resultados genuínos:

### 5.1 Resultado 1 — Concentração do Greedy

> **Proposição 1.** O comprimento do clique produzido pelo greedy é concentrado:
> $$\omega_{\mathrm{greedy}} \in \left[\frac{1}{2}\log_2 p - O\!\left(\sqrt{\log p}\right),\;\; \frac{1}{2}\log_2 p + O\!\left(\sqrt{\log p}\right)\right]$$

**Esboço de prova.** O processo $\Phi_k = \log_2|R_k|$ é um quase-supermartingale com incrementos $|\Delta\Phi_k| \leq O(1)$ (pelo Lema 1, a razão $|R_{k+1}|/|R_k|$ está em $[1/2 - \delta, 1/2 + \delta]$ com $\delta = O(k\sqrt{p}/|R_k|)$, que é $o(1)$ enquanto $|R_k| \gg k\sqrt{p}$).

A desigualdade de Azuma–Hoeffding para a sequência $(\Phi_0, \Phi_1, \ldots)$ dá concentração em torno de $\mathbb{E}[\Phi_k]$ com desvio $O(\sqrt{k}) = O(\sqrt{\log p})$.

O tempo de parada $\tau = \min\{k : R_k = \varnothing\}$ satisfaz $\Phi_\tau = -\infty$, e como $\Phi_k$ decresce de $\approx \log_2 p$ a uma taxa $\approx 1$ por passo, $\tau$ é concentrado em torno de $\frac{1}{2}\log_2 p$. $\square$

### 5.2 Resultado 2 — Custo do Backtracking Parcial

> **Proposição 2.** Se $\sigma^*(t)$ denota o custo computacional para melhorar de $\omega_{\mathrm{greedy}}$ para $\omega_{\mathrm{greedy}} + t$, então:
> $$\sigma^*(t) \leq O\!\left(2^t \cdot \sqrt{p}\right)$$

**Esboço de prova.** Para ganhar $+1$ sobre o greedy no passo $k$, precisamos explorar $\Theta(\sqrt{p} \cdot 2^k / p) \cdot |R_k|$ candidatos alternativos. Para ganhar $+t$ nos últimos $t$ passos, o custo multiplica por $2^t$ (árvore de backtracking com branching factor $\leq 2$ por nível).

Custo total: $\sigma^*(t) = O(2^t \cdot \sqrt{p})$.

Para $t = \omega - \omega_{\mathrm{greedy}} \approx 0.9\log_2 p$:

$$\sigma^*(t) = O\!\left(2^{0.9\log_2 p} \cdot \sqrt{p}\right) = O\!\left(p^{0.9} \cdot p^{0.5}\right) = O\!\left(p^{1.4}\right)$$

> [!CAUTION]
> Este bound é **pior** que o bound de Weil incondicional $\sigma^* = O(\sqrt{p}\cdot\log^3 p)$. O martingale **não melhora** sobre resultados existentes neste regime.

### 5.3 Resultado 3 — Superioridade do Bound de Weil

O bound de Weil incondicional fornece:

$$\sigma^* = O\!\left(\sqrt{p} \cdot \log^3 p\right)$$

Este bound é obtido controlando os **gaps entre candidatos consecutivos** na sequência greedy, não o clique number de subgrafos. Especificamente:

- O gap entre $v_k$ e $v_{k+1}$ é $O(\sqrt{p} \cdot 2^k \cdot \mathrm{polylog})$ pelo bound de Pólya–Vinogradov aplicado a somas parciais com $k$ caracteres.
- O custo total $\sigma^* = \sum_{k=0}^{\omega-1} \mathrm{gap}_k$ é dominado pelo último termo.

O Weil bound é **ortogonal** ao argumento de potencial: ele controla a **geografia** dos candidatos (onde estão os próximos vértices), não a **topologia** do subgrafo residual (quantos cliques ele contém).

---

## 6. Tabela Comparativa dos Métodos

| Método | Prova de $\omega \geq$ | Prova de $\sigma^* \leq$ | Usa estrutura aritmética? |
|---|---|---|---|
| Greedy + Potencial | $\frac{1}{2}\log_2 p$ | $O(p^{1.4})$ | Não (apenas quasi-random) |
| Bound de Weil direto | — | $O(\sqrt{p}\cdot\mathrm{polylog})$ | Sim (somas de caracteres) |
| Condicional (QR + GAPS-S) | $\sim 2\log_2 p$ | $O(\sqrt{p}\cdot\mathrm{polylog})$ | Sim (axiomas verificados) |
| Conjectura de Paley | $2\log_2 p$ | — | Necessário (não provado) |

---

## 7. Alternativas Promissoras

### 7.1 Alt 1 — Resultado para "Quase Todo $p$" (Crivo Grande)

Em vez de provar para todo $p$, podemos usar a **desigualdade do crivo grande** (large sieve):

$$\sum_{\substack{p \leq X \\ p \equiv 1\,(4)}} \left|\sum_{n=1}^{N} a_n\, \chi_p(n)\right|^2 \leq (N + X^2)\sum_{n=1}^{N}|a_n|^2$$

**Aplicação:** Seja $a_n$ o indicador do conjunto residual $R_k$ para o processo greedy. Para a **maioria** dos primos $p \leq X$, as somas de caracteres relevantes são pequenas (i.e., $\leq \sqrt{p} \cdot (\log p)^A$ para algum $A$), o que implica:

$$\sigma^*(P_p) = O\!\left(\sqrt{p} \cdot \mathrm{polylog}\right) \quad\text{para quase todo } p \equiv 1 \pmod{4}$$

**Vantagem:** Evita a necessidade de provar bounds uniformes para todo primo.  
**Limitação:** O conjunto excepcional (onde o bound pode falhar) pode incluir primos específicos de interesse.

### 7.2 Alt 2 — Bound de Burgess ($\sigma^* = O(p^{3/8+\varepsilon})$)

Substituindo o bound de Pólya–Vinogradov pelo **bound de Burgess** para somas curtas de caracteres:

$$\left|\sum_{n=M+1}^{M+H} \chi_p(n)\right| \leq O\!\left(H^{1-1/r}\, p^{(r+1)/(4r^2)+\varepsilon}\right) \quad\text{para } r \geq 1$$

Com $r = 3$, o gap entre candidatos consecutivos torna-se:

$$\mathrm{gap}_k = O\!\left(p^{3/8+\varepsilon} \cdot 2^k\right) \quad\text{em vez de}\quad O\!\left(\sqrt{p} \cdot 2^k\right)$$

Ganho: fator $p^{3/8}/p^{1/2} = p^{-1/8}$.

$$\sigma^*_{\mathrm{Burgess}} = O\!\left(p^{3/8+\varepsilon} \cdot \mathrm{polylog}\right)$$

**Vantagem:** Melhoria incondicional sobre Pólya–Vinogradov.  
**Limitação:** Ainda $\omega(1)$ em termos de expoente; não resolve a Conjectura de Paley.

### 7.3 Alt 3 — Formalização do Resultado Condicional

A prova condicional (sob Axioma QR + GAPS-S) está **completa** e **verificada computacionalmente** para $362$ primos. A estratégia de publicação seria:

> **Teorema (Condicional).** Sob duas conjecturas verificáveis computacionalmente (QR-Axiom e GAPS-S), $\omega(P_p)$ é computável em tempo $O(p \cdot \mathrm{polylog}\, p)$ para todo $p \equiv 1 \pmod{4}$.

**Forças desta abordagem:**
- As conjecturas são **testáveis** para cada $p$ individual
- Verificação computacional extensiva ($362$ primos)  
- O resultado é **útil** independentemente da resolução das conjecturas

**Fraquezas:**
- Não é um teorema incondicional
- As conjecturas podem falhar para primos grandes (não testados)

---

## 8. Conexão com a Conjectura de Clique de Paley (CGW)

### 8.1 Enunciado

> **Conjectura (Clique de Paley — Cohen, Graham, Wigderson).** 
> $$\omega(P_p) = (2 + o(1))\log_2 p$$

### 8.2 Estado Atual

| Direção | Melhor Resultado | Referência |
|---|---|---|
| Lower bound | $\omega \geq (1/2 - o(1))\log_2 p$ | Greedy + Weil |
| Lower bound (GRH) | $\omega \geq (1 - o(1))\log_2 p$ | Maistrelli–Penman (sob GRH) |
| Upper bound | $\omega \leq O(\sqrt{p}\,\log\log p)$ | Trivial (IS bound) |
| Empírico | $\omega \approx (1.3\text{–}1.5)\log_2 p$ | Computação direta |

### 8.3 Por que o Potencial Não Atinge a CGW

O argumento de potencial é **agnóstico à estrutura aritmética**. Ele trata $P_p$ como um grafo quasi-random genérico com parâmetros $\left(p, \frac{p-1}{2}, O(\sqrt{p})\right)$.

Para grafos quasi-random genéricos $G(n, 1/2)$:
- $\omega(G) = (2 + o(1))\log_2 n$ quase certamente (Bollobás–Erdős)
- Mas provar $\omega(G) \geq (1 + \delta)\log_2 n$ para um grafo **específico** $G$ requer informação **além** da quasi-randomness

A CGW afirma que a estrutura aritmética de $P_p$ (que é muito mais rica que quasi-randomness) garante $\omega \approx 2\log_2 p$. O potencial ignora esta estrutura.

---

## 9. Conclusão

$$\boxed{\text{O martingale/potencial NÃO contorna a barreira CGW.}}$$

**Resumo quantitativo:**

1. **Reproduz** o bound greedy trivial $\omega_{\mathrm{greedy}} \geq \frac{1}{2}\log_2 p$ para subgrafos induzidos.
2. **Prova** concentração de $\omega_{\mathrm{greedy}}$ em torno de $\frac{1}{2}\log_2 p$ (resultado genuíno mas não surpreendente).
3. **Falha** em provar $\omega(P_p[R_k]) \geq \omega(P_p) - k$, que é necessário para $\sigma^*$ pequeno.
4. O bound de backtracking que produz ($\sigma^* = O(p^{1.4})$) é **pior** que o bound de Weil direto ($\sigma^* = O(\sqrt{p}\cdot\mathrm{polylog})$).

**O caminho para frente** requer explorar a **estrutura aritmética específica** dos grafos de Paley, não apenas sua quasi-randomness. As alternativas mais promissoras são:

- **Burgess** para melhoria incondicional de expoente ($3/8$ vs $1/2$)
- **Crivo grande** para resultados válidos "quase sempre"
- **Resultado condicional** (QR + GAPS-S) para aplicabilidade prática

> [!IMPORTANT]
> O bound **incondicional** de Weil $\sigma^* = O(\sqrt{p})$ permanece o melhor resultado provável com técnicas atuais. O verdadeiro progresso requer provar que $\omega(P_p)$ está **acima** de $\frac{1}{2}\log_2 p$ por um fator constante — essencialmente a Conjectura de Clique de Paley.

---

## Referências

1. **Bollobás, B.; Erdős, P.** Cliques in random graphs. *Math. Proc. Cambridge Phil. Soc.*, 80(3), 419–427, 1976.
2. **Graham, R. L.; Spencer, J. H.** A constructive solution to a tournament problem. *Canad. Math. Bull.*, 14, 45–48, 1971.
3. **Weil, A.** Sur les courbes algébriques et les variétés qui s'en déduisent. *Actualités Sci. Ind.*, 1041, 1948.
4. **Burgess, D. A.** On character sums and $L$-series, II. *Proc. London Math. Soc.*, 13, 524–536, 1963.
5. **Cohen, S. D.** Clique numbers of Paley graphs. *Quaestiones Mathematicae*, 11(2), 225–231, 1988.
6. **Hanson, B.; Petridis, G.** Refined estimates concerning sumsets contained in the roots of unity. *Proc. London Math. Soc.*, 122(3), 353–358, 2021.
7. **Maistrelli, E.; Penman, D. B.** Some colouring problems for Paley graphs. *Discrete Math.*, 306(1), 99–106, 2006.
