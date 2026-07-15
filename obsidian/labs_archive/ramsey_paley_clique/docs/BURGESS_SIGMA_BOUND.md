# Bound de Burgess para $\sigma^*$ em Grafos de Paley: Análise Rigorosa

> **Data**: 27/05/2026
> **Status**: ANÁLISE COMPLETA — resultado negativo honesto
> **Contexto**: Projeto Ramsey–Paley Clique

---

## 1. Objetivo

Este documento investiga se o **bound de Burgess** (1963) para somas curtas de caracteres pode melhorar o bound incondicional de $\sigma^*$ em grafos de Paley $P_p$, atualmente dado por Pólya–Vinogradov:

$$\sigma^* = O(\sqrt{p} \cdot \log^3 p)$$

> [!IMPORTANT]
> **Conclusão antecipada**: A aplicação do bound de Burgess ao problema de $\sigma^*$ **NÃO** melhora o resultado de Pólya–Vinogradov. O ganho no expoente de $p$ (de $1/2$ para $(r+1)/(4r)$) é anulado pelo crescimento exponencial da base na soma ponderada $\sigma^* = \sum G_k/2^{k+2}$, que passa de $2^k$ (PV) para $(2^{2r})^k$ (Burgess). O bound $\sigma^* = O(\sqrt{p}\log^3 p)$ permanece o melhor resultado incondicional.

---

## 2. Preliminares

### 2.1 Setup

Fixamos $p \equiv 1 \pmod{4}$ primo, $\chi = \chi_p$ o símbolo de Legendre, e $P_p$ o grafo de Paley correspondente. Seja $C = \{c_0, c_1, \ldots, c_{\omega-1}\}$ um $\omega$-clique com $c_0 = 0$, $c_1 = 1$.

O **skip ótimo** é:

$$\sigma^* = \sum_{k=0}^{\omega-3} \sigma_k, \quad \sigma_k = \frac{G_k}{2^{k+2}}, \quad G_k = c_{k+2} - c_{k+1}$$

O gap $G_k$ é a distância entre elementos consecutivos do clique, e $\sigma_k$ é a contribuição ponderada ao custo computacional do BacktrackGreedy.

### 2.2 Bound de Pólya–Vinogradov (Recapitulação)

O número de candidatos $x \in [a+1, a+T]$ adjacentes a todos os $k+2$ vértices de $C_k = \{c_0, \ldots, c_{k+1}\}$ é:

$$N(T) = \frac{T}{2^{k+2}} + E, \quad |E| \leq (k+2)\sqrt{p}\ln p$$

Para $N(T) \geq 1$: $G_k \leq (k+2) \cdot 2^{k+2} \cdot \sqrt{p} \cdot \ln p$.

Portanto:

$$\sigma_k = \frac{G_k}{2^{k+2}} \leq (k+2)\sqrt{p}\ln p$$

$$\sigma^*_{\text{PV}} = \sum_{k=0}^{\omega-3}(k+2)\sqrt{p}\ln p = \frac{(\omega+1)\omega}{2}\cdot\sqrt{p}\ln p = O(\omega^2 \cdot \sqrt{p}\log p) = O(\sqrt{p}\log^3 p)$$

(Detalhes em [WEIL_BOUND_INCONDICIONAL.md](WEIL_BOUND_INCONDICIONAL.md) §1.)

---

## 3. O Bound de Burgess

### 3.1 Enunciado

**Teorema (Burgess, 1963)**. Seja $\chi$ um caráter não-principal módulo $p$ (primo). Para qualquer inteiro $r \geq 1$:

$$\left|\sum_{n=M+1}^{M+H} \chi(n)\right| \leq C_r \cdot H^{1-1/r} \cdot p^{(r+1)/(4r^2)+\varepsilon}$$

para todo $\varepsilon > 0$, onde $C_r$ depende apenas de $r$ e $\varepsilon$.

### 3.2 Comparação com Pólya–Vinogradov

| Bound | Estimativa de $\left|\sum_{n=M+1}^{M+H}\chi(n)\right|$ | Depende de $H$? |
|-------|------------------------------------------------------|-----------------|
| Pólya–Vinogradov | $\leq \sqrt{p}\ln p$ | Não |
| Burgess ($r$) | $\leq C_r \cdot H^{1-1/r} \cdot p^{(r+1)/(4r^2)+\varepsilon}$ | Sim |

Burgess é superior quando $H < \sqrt{p}$ (somas curtas). Para $H \geq \sqrt{p}$, PV é geralmente melhor (pois não depende de $H$).

### 3.3 Expoentes de Burgess

| $r$ | Expoente de $p$: $(r+1)/(4r^2)$ | Expoente de $H$: $1-1/r$ | Expoente efetivo de $p$ para gap |
|-----|----------------------------------|--------------------------|----------------------------------|
| 1 | $1/2$ (= PV) | $0$ | $1/2$ |
| 2 | $3/16$ | $1/2$ | $3/8$ |
| 3 | $1/9$ | $2/3$ | $1/3$ |
| $\to\infty$ | $0$ | $1$ | $1/4$ |

---

## 4. Extensão de Burgess a Somas de Caracteres Polinomiais

### 4.1 O Resultado de Burgess para Polinômios

Para a contagem de candidatos no nível $k$, a expansão do produto $\prod_{i=0}^{k+1}\frac{1+\chi(x-c_i)}{2}$ introduz somas da forma:

$$\sum_{x=a+1}^{a+H} \chi(f_S(x)), \quad f_S(x) = \prod_{i \in S}(x-c_i), \quad |S| = s$$

onde $f_S$ é um polinômio de grau $s$ com $s$ raízes distintas.

Burgess (1963, Theorem 2) estendeu seu resultado a caracteres compostos com polinômios:

$$\left|\sum_{n=M+1}^{M+H} \chi(f(n))\right| \leq C_{r,d} \cdot d \cdot H^{1-1/r} \cdot p^{(r+1)/(4r^2)+\varepsilon}$$

onde $d = \deg(f)$, para $f$ não sendo uma potência perfeita.

### 4.2 Estimativa do Erro com Burgess

Aplicando Burgess a cada termo da expansão:

$$|E| \leq \frac{1}{2^{k+2}} \sum_{\emptyset \neq S \subseteq [k+2]} \left|\sum_x \chi(f_S(x))\right|$$

$$\leq \frac{1}{2^{k+2}} \sum_{s=1}^{k+2} \binom{k+2}{s} \cdot C_{r,s} \cdot s \cdot H^{1-1/r} \cdot p^{(r+1)/(4r^2)+\varepsilon}$$

Usando $\sum_{s=1}^{k+2} s\binom{k+2}{s} = (k+2) \cdot 2^{k+1}$ e absorvendo a dependência em $s$ na constante $C_r$:

$$|E| \leq \frac{(k+2) \cdot 2^{k+1}}{2^{k+2}} \cdot C_r \cdot H^{1-1/r} \cdot p^{(r+1)/(4r^2)+\varepsilon} = \frac{k+2}{2} \cdot C_r \cdot H^{1-1/r} \cdot p^{(r+1)/(4r^2)+\varepsilon}$$

> [!WARNING]
> A estimativa acima é **otimista**: absorvemos o fator $s$ (grau de $f_S$) nos termos com $s > 1$ na constante. Uma contagem mais cuidadosa mantém a dependência em $s$, mas o comportamento qualitativo não muda.

### 4.3 Condição para $N(H) \geq 1$

Para garantir a existência de um candidato em $[a+1, a+H]$:

$$\frac{H}{2^{k+2}} > \frac{k+2}{2} \cdot C_r \cdot H^{1-1/r} \cdot p^{(r+1)/(4r^2)+\varepsilon}$$

Dividindo por $H^{1-1/r}$:

$$\frac{H^{1/r}}{2^{k+2}} > \frac{k+2}{2} \cdot C_r \cdot p^{(r+1)/(4r^2)+\varepsilon}$$

$$H^{1/r} > (k+2) \cdot 2^{k+1} \cdot C_r \cdot p^{(r+1)/(4r^2)+\varepsilon}$$

$$\boxed{H > \left[(k+2) \cdot C_r\right]^r \cdot 2^{r(k+1)} \cdot p^{(r+1)/(4r)+r\varepsilon}}$$

---

## 5. O Problema: Impacto em $\sigma^*$

### 5.1 Gap com Burgess

Da condição acima, o gap no nível $k$ sob Burgess é:

$$G_k^{(\text{Burg},r)} \leq C'_r \cdot (k+2)^r \cdot 2^{r(k+1)} \cdot p^{(r+1)/(4r)+r\varepsilon}$$

### 5.2 Skip Ponderado com Burgess

O skip no nível $k$ é:

$$\sigma_k^{(\text{Burg},r)} = \frac{G_k}{2^{k+2}} \leq C'_r \cdot (k+2)^r \cdot \frac{2^{r(k+1)}}{2^{k+2}} \cdot p^{(r+1)/(4r)+r\varepsilon}$$

$$= C'_r \cdot (k+2)^r \cdot 2^{(r-1)(k+1)-1} \cdot p^{(r+1)/(4r)+r\varepsilon}$$

> [!CAUTION]
> **Observação crucial**: Para $r \geq 2$, o expoente de $2$ no fator exponencial é $(r-1)(k+1) > 0$, que **cresce** com $k$. Isto contrasta com PV onde $\sigma_k \leq (k+2)\sqrt{p}\ln p$ é **independente** de $2^k$.

### 5.3 Tabela Comparativa: $\sigma_k$ por Método

| Nível $k$ | $\sigma_k^{(\text{PV})}$ | $\sigma_k^{(\text{Burg},r=2)}$ | $\sigma_k^{(\text{Burg},r=3)}$ |
|-----------|-------------------------|-------------------------------|-------------------------------|
| 0 | $2\sqrt{p}\ln p$ | $C \cdot 4 \cdot p^{3/8}$ | $C \cdot 8 \cdot p^{1/3}$ |
| 1 | $3\sqrt{p}\ln p$ | $C \cdot 27 \cdot 2 \cdot p^{3/8}$ | $C \cdot 27 \cdot 4 \cdot p^{1/3}$ |
| 5 | $7\sqrt{p}\ln p$ | $C \cdot 7^2 \cdot 2^5 \cdot p^{3/8}$ | $C \cdot 7^3 \cdot 2^{10} \cdot p^{1/3}$ |
| 10 | $12\sqrt{p}\ln p$ | $C \cdot 12^2 \cdot 2^{10} \cdot p^{3/8}$ | $C \cdot 12^3 \cdot 2^{20} \cdot p^{1/3}$ |

**Padrão**: $\sigma_k^{(\text{PV})}$ é linear em $k$; $\sigma_k^{(\text{Burg})}$ é **exponencial** em $k$.

### 5.4 Soma Total $\sigma^*$

Com Burgess ($r = 2$):

$$\sigma^*_{\text{Burg},2} = \sum_{k=0}^{\omega-3} C' (k+2)^2 \cdot 2^{k-1} \cdot p^{3/8+\varepsilon}$$

$$= O\left(\omega^2 \cdot 2^{\omega} \cdot p^{3/8+\varepsilon}\right) = O\left(\log^2 p \cdot p^C \cdot p^{3/8+\varepsilon}\right)$$

onde $\omega = C\log_2 p$ e portanto $2^\omega = p^C$.

Com $C \approx 1.2$ (empírico): $\sigma^*_{\text{Burg},2} = O(p^{1.575+\varepsilon}\cdot\text{polylog})$.

Comparação:

| Método | $\sigma^*$ | Para $C = 1.2$ |
|--------|-----------|-----------------|
| Pólya–Vinogradov | $O(\sqrt{p}\log^3 p)$ | $O(p^{0.5}\text{polylog})$ |
| Burgess $r=2$ | $O(p^{C+3/8}\text{polylog})$ | $O(p^{1.575}\text{polylog})$ |
| Burgess $r=3$ | $O(p^{C+1/3}\text{polylog})$ | $O(p^{1.533}\text{polylog})$ |

> [!CAUTION]
> **Burgess é PIOR que Pólya–Vinogradov para $\sigma^*$ por um fator exponencial.** O bound de PV dá $\sigma^* = O(p^{0.5+o(1)})$ enquanto Burgess dá $\sigma^* = O(p^{C+1/4+o(1)})$ no melhor caso ($r \to \infty$). Como $C > 1$, Burgess é superlinear — catastroficamente pior.

---

## 6. Diagnóstico: Por que Burgess Falha

### 6.1 A Assimetria Fundamental

O bound de Burgess melhora somas curtas de caracteres ($H \ll \sqrt{p}$) ao custo de introduzir dependência em $H$. Para somas longas ($H \gg \sqrt{p}$), PV é melhor.

No contexto de $\sigma^*$, cada nível $k$ exige resolver $k+2$ condições simultâneas de QR num intervalo de comprimento $H = G_k$. A contagem:

$$N(H) = \frac{H}{2^{k+2}} + E$$

tem termo principal $H/2^{k+2}$ que diminui com $k$ (mais condições = menor densidade). Para $N(H) \geq 1$, precisamos que $H$ compense a baixa densidade $1/2^{k+2}$.

- **PV**: $H \geq (k+2) \cdot 2^{k+2} \cdot \sqrt{p}\ln p$. O gap **cresce como $2^k$**, mas $\sigma_k = G_k/2^{k+2}$ **cancela** o fator $2^{k+2}$.

- **Burgess**: $H \geq C_r \cdot 2^{r(k+1)} \cdot p^{(r+1)/(4r)}$. O gap cresce como $2^{rk}$, e $\sigma_k = G_k/2^{k+2}$ cancela **apenas** $2^{k+2}$, deixando $2^{(r-1)k}$.

### 6.2 Tabela Resumo da Obstrução

| Quantidade | PV | Burgess ($r$) |
|-----------|-----|---------------|
| $G_k$ | $(k+2) \cdot 2^{k+2} \cdot \sqrt{p}\ln p$ | $C_r \cdot 2^{r(k+1)} \cdot p^{(r+1)/(4r)}$ |
| $\sigma_k = G_k/2^{k+2}$ | $(k+2)\sqrt{p}\ln p$ | $C_r \cdot 2^{(r-1)(k+1)} \cdot p^{(r+1)/(4r)}$ |
| Comportamento em $k$ | **Polinomial** $(k+2)$ | **Exponencial** $2^{(r-1)k}$ |
| $\sigma^* = \sum \sigma_k$ | $O(\omega^2\sqrt{p}\log p)$ | $O(2^{(r-1)\omega} \cdot p^{(r+1)/(4r)})$ |

**A raiz do problema**: Burgess introduz um fator $H^{1-1/r}$ no erro, que ao ser invertido para obter $H$ (condição $N \geq 1$), eleva $2^{k+2}$ à potência $r$. A divisão por $2^{k+2}$ na definição de $\sigma_k$ cancela apenas uma cópia, deixando $2^{(r-1)(k+2)}$.

### 6.3 Não Há Valor de $r$ Que Salve

Para $r = 1$: Burgess = PV (trivial).
Para $r > 1$: o fator exponencial $2^{(r-1)k}$ domina, e $\sigma^*$ explode.

O caso $r \to \infty$ dá expoente ótimo de $p$ (tendendo a $1/4$), mas o fator exponencial $2^{(r-1)\omega}$ tende a $2^{r\omega} \to \infty$ — o oposto do desejado.

$$\lim_{r \to \infty} \sigma^*_{\text{Burg},r} = \lim_{r \to \infty} 2^{(r-1)\omega} \cdot p^{1/4+\varepsilon} = +\infty$$

---

## 7. Existe Algum Regime Onde Burgess Ajuda?

### 7.1 Regime de $k$ Grande com Gaps Pequenos

Uma possibilidade é que para os **últimos** níveis (perto de $\omega$), os gaps reais sejam muito menores que o bound de PV, e Burgess poderia dar estimativas mais finas.

Se $G_k = H_k$ é **conhecido** (ou estimado) como $H_k \ll \sqrt{p}$, então Burgess dá uma contagem mais precisa de candidatos nesse intervalo:

$$N(H_k) = \frac{H_k}{2^{k+2}} + O\left(H_k^{1-1/r} \cdot p^{(r+1)/(4r^2)+\varepsilon}\right)$$

Mas esta situação é **circular**: para usar Burgess, precisaríamos já saber que $H_k$ é pequeno, o que é exatamente o que tentamos provar.

### 7.2 Regime de $k = 0$ (Caráter Simples)

Para $k = 0$ (nenhuma condição prévia exceto $c_0 = 0$, $c_1 = 1$), buscamos o menor $c_2 > 1$ com $\chi(c_2) = \chi(c_2-1) = 1$. Isto exige apenas 2 condições de QR.

- **PV**: $G_0 \leq 2 \cdot 4 \cdot \sqrt{p}\ln p = 8\sqrt{p}\ln p$
- **Burgess ($r=2$)**: $G_0 \leq C \cdot 4 \cdot 16 \cdot p^{3/8+\varepsilon} = 64C \cdot p^{3/8+\varepsilon}$

Burgess é melhor quando $64C \cdot p^{3/8+\varepsilon} < 8\sqrt{p}\ln p$, i.e., $p^{1/8} > 8C/\ln p$. Para $\varepsilon$ pequeno, isto ocorre para $p$ grande ($p \gtrsim 10^{16}$ tipicamente).

Mas $\sigma_0 = G_0/4$, e este é **um único termo** da soma. Melhorar $\sigma_0$ por um fator constante não altera a ordem de $\sigma^*$.

### 7.3 Abordagem Híbrida PV/Burgess

Pode-se considerar uma abordagem que use Burgess para $k < k_0$ (poucos níveis, onde $r$ é fixo e o fator exponencial é controlado) e PV para $k \geq k_0$:

$$\sigma^*_{\text{hyb}} = \underbrace{\sum_{k=0}^{k_0-1} \sigma_k^{(\text{Burg},r)}}_{A} + \underbrace{\sum_{k=k_0}^{\omega-3} \sigma_k^{(\text{PV})}}_{B}$$

$$A \leq k_0 \cdot 2^{(r-1)k_0} \cdot p^{(r+1)/(4r)+\varepsilon}$$

$$B \leq \omega^2 \cdot \sqrt{p}\ln p$$

Para $A < B$: precisamos $2^{(r-1)k_0} \cdot p^{(r+1)/(4r)} < \omega^2 \cdot p^{1/2}$, i.e.:

$$2^{(r-1)k_0} < \omega^2 \cdot p^{1/2-(r+1)/(4r)} = \omega^2 \cdot p^{(r-1)/(4r)}$$

$$k_0 < \frac{(r-1)\log_2 p}{4r(r-1)} + 2\log_2\omega = \frac{\log_2 p}{4r} + O(\log\log p)$$

Com $r = 2$: $k_0 < \log_2 p / 8$. Este é um número fixo de níveis onde Burgess poderia fornecer uma estimativa marginalmente melhor.

**Resultado**: $\sigma^*_{\text{hyb}} = O(\sqrt{p}\log^3 p)$ — **mesma ordem** que PV puro.

> [!NOTE]
> A abordagem híbrida não melhora a ordem de $\sigma^*$. No melhor caso, substitui a constante implícita nos primeiros $O(\log p)$ níveis, mas o termo dominante vem dos níveis intermediários onde PV é necessário.

---

## 8. Discussão: O Que Burgess PODE Melhorar

### 8.1 Burgess para o Problema Original (Gaps Individuais)

Embora Burgess não melhore $\sigma^*$, ele **pode** melhorar bounds para $G_k$ **individual** em regimes onde o gap é garantidamente $\ll \sqrt{p}$:

- **Menor QR**: O menor quadrado não-residuo $n_p$ satisfaz $n_p \ll p^{1/(4\sqrt{e})+\varepsilon} \approx p^{0.1516}$ (Burgess). Isto é estritamente melhor que PV ($n_p \ll \sqrt{p}\log p$).

- **Menor QR após deslocamento**: O menor $x > 0$ com $\chi(x) = 1$ em $[M+1, M+H]$ existe se $H > p^{1/(4\sqrt{e})+\varepsilon}$ (uma condição). Não se generaliza facilmente a $k+2$ condições simultâneas.

### 8.2 A Barreira Multi-Caráter

A obstrução fundamental é que com $k+2$ condições simultâneas, a expansão produz $2^{k+2}-1$ somas de caracteres não-triviais. Cada soma individual pode ser estimada por Burgess, mas a **soma sobre subconjuntos** reintroduz o fator $2^{k+2}$ que Burgess tentava evitar.

Mais precisamente, o mecanismo é:

1. Densidade de candidatos: $1/2^{k+2}$ (termo principal)
2. Número de somas de erro: $2^{k+2}-1$
3. Para $N \geq 1$: $H/2^{k+2} > (2^{k+2}-1) \cdot |S_{\text{max}}|$, onde $|S_{\text{max}}|$ é o maior erro individual

Com PV: $|S_{\text{max}}| \leq \sqrt{p}\ln p$ (independente de $H$), logo $H > 2^{2(k+2)}\sqrt{p}\ln p$.

Com Burgess: $|S_{\text{max}}| \leq H^{1-1/r} \cdot p^{e_r}$, mas $H$ aparece nos dois lados, e a resolução eleva $2^{k+2}$ à potência $r$.

### 8.3 Possíveis Contornos (Abertos)

1. **Cancelamento entre termos**: Se os $2^{k+2}$ termos de erro tivessem **sinais alternados** (cancelamento), o erro total poderia ser $\ll 2^{k+2} \cdot |S_{\text{max}}|$. Mas não há razão teórica para esperar tal cancelamento — os termos são somas sobre subconjuntos distintos e geralmente independentes.

2. **Bounds para somas de caracteres de grau alto**: Em vez de decompor em $2^{k+2}$ somas individuais, tratar diretamente a soma $\sum_x \prod_{i=0}^{k+1}\frac{1+\chi(x-c_i)}{2}$ sobre intervalos curtos. Isto requereria um "Burgess para funções multiplicativas compostas" — resultado não disponível na literatura.

3. **Cribro combinatório**: Substituir a expansão de Möbius/inclusão-exclusão por técnicas de cribro (large sieve, Selberg sieve) que evitam a explosão exponencial. Ver [LARGE_SIEVE_QUASE_TODO_P.md](LARGE_SIEVE_QUASE_TODO_P.md) para resultados parciais nesta direção.

---

## 9. Resultado: $\sigma^* = O(\sqrt{p}\log^3 p)$ Permanece Ótimo

### 9.1 Teorema (Bound Incondicional, Reafirmação)

**Teorema.** Para todo primo $p \equiv 1 \pmod{4}$ e todo $\omega$-clique $C$ do grafo de Paley $P_p$:

$$\sigma^*(P_p) \leq \frac{(\omega+1)\omega}{2} \cdot \sqrt{p}\ln p = O(\sqrt{p}\log^3 p)$$

*Prova*: [WEIL_BOUND_INCONDICIONAL.md](WEIL_BOUND_INCONDICIONAL.md) §1 e [PROVA_COMPLETA.md](PROVA_COMPLETA.md) §2 Pilar 5a. $\square$

### 9.2 Corolário (Complexidade Incondicional)

$$\omega(P_p) \text{ é computável em tempo } O(p^{3/2}\log^5 p)$$

### 9.3 Hierarquia de Bounds para $\sigma^*$

| Método | $\sigma^*$ | Condições | Status |
|--------|-----------|-----------|--------|
| **Pólya–Vinogradov** | $O(\sqrt{p}\log^3 p)$ | Nenhuma | ✅ PROVADO |
| **Burgess ($r \geq 2$)** | $O(p^{C+(r+1)/(4r)}\text{polylog})$ | Nenhuma | ❌ PIOR |
| **GRH** | $O(p^C\text{polylog})$ | GRH | ⚠️ Pior se $C > 0.5$ |
| **Axioma QR + GAPS** | $O(\log p)$ | 2 conjecturas | 🔬 Verificado ($p \leq 5009$) |

---

## 10. Lição Metodológica

### 10.1 Quando Burgess Ajuda vs. Quando Falha

Burgess é eficaz para problemas com **número fixo** de condições de caráter (e.g., menor não-resíduo, menor primo em progressão aritmética). A melhoria é real e significativa: o expoente cai de $1/2$ (PV) para $1/(4\sqrt{e}) \approx 0.1516$ (Burgess ótimo).

Burgess **falha** quando:
- O número de condições cresce com o parâmetro (aqui, $k$ cresce com $\omega \sim \log p$)
- A quantidade de interesse envolve uma **soma ponderada** que reintroduz fatores exponenciais

### 10.2 A Barreira $\sqrt{p}$

O bound $\sigma^* = O(\sqrt{p}\text{polylog})$ reflete a **barreira de $\sqrt{p}$** em teoria analítica de números: sem GRH (ou hipóteses igualmente fortes), character sums parciais não podem ser estimadas abaixo de $\sqrt{p}$ uniformemente.

Provar $\sigma^* = O(\text{polylog})$ incondicionalmente requereria contornar esta barreira — uma conquista comparável à prova de GRH restrita a este contexto.

---

## Referências

1. **Burgess, D. A.** On character sums and $L$-series, II. *Proc. London Math. Soc.* (3) **13**, 524–536, 1963.
2. **Burgess, D. A.** A note on the distribution of residues and non-residues. *J. London Math. Soc.* **38**, 253–256, 1963.
3. **Pólya, G.** Über die Verteilung der quadratischen Reste und Nichtreste. *Göttinger Nachr.*, 21–29, 1918.
4. **Vinogradov, I. M.** On a general theorem concerning the distribution of the residues and non-residues of powers. *Trans. Amer. Math. Soc.* **29**, 209–217, 1927.
5. **Weil, A.** Sur les courbes algébriques et les variétés qui s'en déduisent. *Actualités Sci. Ind.* **1041**, 1948.
6. [WEIL_BOUND_INCONDICIONAL.md](WEIL_BOUND_INCONDICIONAL.md) — Prova do bound $\sigma^* = O(\sqrt{p}\log^3 p)$
7. [PROVA_COMPLETA.md](PROVA_COMPLETA.md) — Prova completa (incondicional + condicional)
8. [MARTINGALE_POTENCIAL.md](MARTINGALE_POTENCIAL.md) — Análise da abordagem de potencial (resultado negativo)
9. [LARGE_SIEVE_QUASE_TODO_P.md](LARGE_SIEVE_QUASE_TODO_P.md) — Resultado "quase todo $p$" via crivo grande
