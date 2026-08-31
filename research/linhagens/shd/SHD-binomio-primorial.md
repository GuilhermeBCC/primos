---
id: SHD-binomio-primorial
tipo_documento: formal.modelo_teorico
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/shared/teorias/binomio_primorial.md`
> - **digest da origem:** `92403611759c92e0…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `tese_argumentativa`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: binomio_primorial.js

---
# O Binômio Primorial — Newton Aplicado aos Primos

> **Análise Teórica e Computacional**
> 2026-04-26

---

## A Revelação Central

> **O Binômio Primorial NÃO é $(1-x)^k$ com $x$ fixo.**
> **É o MULTINOMIAL de Newton: $\prod(1-x_i)$ com $x_i = 1/p_i$.**
> 
> Pascal é o caso degenerado onde todos os $x_i$ são iguais.

```
Newton → Pascal    → caso especial (x uniforme, fator = 2)
Newton → Primorial → caso geral   (x_i = 1/p_i, fator = P_j − 1)
```

---

## 1. A Expansão Binomial = Inclusão-Exclusão

### 1.1. A Correspondência Termo a Termo

| Grau $j$ | Newton $(1-x)^k$ | Primorial $\prod(1-1/p_i)$ |
|---|---|---|
| $j = 0$ | $+1$ | $+1$ |
| $j = 1$ | $-k \cdot x$ | $-\sum 1/p_i$ |
| $j = 2$ | $+\binom{k}{2} x^2$ | $+\sum 1/(p_i \cdot p_j)$ |
| $j = 3$ | $-\binom{k}{3} x^3$ | $-\sum 1/(p_i \cdot p_j \cdot p_m)$ |
| $j = k$ | $(-1)^k x^k$ | $(-1)^k / \prod p_i$ |

**A diferença crucial:**
- Newton: $\binom{k}{j} \times x^j$ → todos os $x$ são **iguais**
- Primorial: $\sum 1/\prod_S$ → cada "$x$" é $1/p_i$ **diferente**

### 1.2. Verificação Computacional

Para base $\{2, 3, 5, 7\}$ ($P_4\# = 210$, grau $k = 4$):

$$\prod_{p \in \{2,3,5,7\}} \left(1 - \frac{1}{p}\right) = \frac{\varphi(210)}{210} = \frac{48}{210}$$

Expandindo grau a grau:

| Grau | Termos (= $\binom{4}{j}$) | Soma parcial | Acumulado |
|---|---|---|---|
| 0 | 1 | $+1.000000$ | $1.000000$ |
| 1 | 4 | $-1.176190$ | $-0.176190$ |
| 2 | 6 | $+0.480952$ | $+0.304762$ |
| 3 | 4 | $-0.080952$ | $+0.223810$ |
| 4 | 1 | $+0.004762$ | $\mathbf{0.228571}$ |

$$0.228571 = 48/210 \quad \checkmark$$

> [!IMPORTANT]
> O número de termos em cada grau é **exatamente** $\binom{k}{j}$ — os coeficientes binomiais de Pascal! A estrutura combinatória é idêntica; apenas os *pesos* variam.

### 1.3. A Expansão Multiplicada por $P_k\#$

Multiplicando ambos os lados por $P_k\#$:

$$\varphi(P_k\#) = \sum_{S \subseteq \{P_1,\ldots,P_k\}} (-1)^{|S|} \cdot \frac{P_k\#}{\prod_{p \in S} p}$$

Exemplo para $P_3\# = 30$:

$$\varphi(30) = \underbrace{+30}_{\text{grau 0}} \underbrace{-15 - 10 - 6}_{\text{grau 1}} + \underbrace{5 + 3 + 2}_{\text{grau 2}} \underbrace{-1}_{\text{grau 3}} = 8 \quad \checkmark$$

Essa é a **fórmula de Inclusão-Exclusão de Legendre** — que agora vemos ser um caso do **Multinomial de Newton**.

---

## 2. Convolução = Vandermonde Primorial = Goldbach

### 2.1. A Identidade de Vandermonde

Em Pascal: $\binom{m+n}{r} = \sum_{k} \binom{m}{k}\binom{n}{r-k}$

Isso vem da convolução: $(1+x)^m \cdot (1+x)^n = (1+x)^{m+n}$.

### 2.2. O Análogo Primorial

Definimos $R(n) = \#\{(s_1, s_2) : s_1 + s_2 = n, \; s_1, s_2 \in \mathcal{P}_k\}$

Isso é $G_k(x)^2 = \sum R(n) \cdot x^n$, onde $R(n)$ conta as **representações de $n$ como soma de dois coprimos**.

> **$R(n)$ é uma decomposição de Goldbach no vazio primorial!**

### 2.3. Resultados Computacionais

**Mod 30 (8 spokes):**
```
n:      2   8  12  14  18  20  22  24  26  28  30  32  34  36  38
R(n):   1   2   2   3   4   4   1   6   3   2   8   2   3   6   1
```

| Propriedade | Valor | Verificação |
|---|---|---|
| $\sum R(n) = \varphi^2$ | $64 = 8^2$ | ✅ |
| $R(P_k\#) = \varphi(P_k\#)$ | $R(30) = 8$ | ✅ |
| Pares com $R > 0$ | 69.0% | Goldbach "quase sempre" |

### 2.4. 🌟 A Identidade do Espelho

> **Teorema:** $R(P_k\#) = \varphi(P_k\#)$ para todo $k$.

**Prova:** $R(P_k\#) = \#\{(s, P_k\# - s) : s \in \mathcal{P}_k\}$. Pela simetria espelho 100% (provada anteriormente), para cada $s \in \mathcal{P}_k$, temos $P_k\# - s \in \mathcal{P}_k$. Logo cada spoke contribui exatamente um par. $\blacksquare$

Isso é o análogo do **coeficiente binomial central** $\binom{2n}{n}$, que é o máximo de cada linha de Pascal. No triângulo primorial, $R(P_k\#)$ é o máximo da convolução — e tem fórmula fechada!

---

## 3. O Multinomial: Goldbach $m$-ário

### 3.1. Newton

$$(x_1 + x_2 + \cdots + x_m)^n = \sum \frac{n!}{k_1! \cdots k_m!} \prod x_i^{k_i}$$

### 3.2. Primorial

$$G_k^m(x) = \sum R_m(n) \cdot x^n$$

onde $R_m(n) = \#\{(s_1, \ldots, s_m) : \sum s_i = n, \; s_i \in \mathcal{P}_k\}$.

- $m = 2$: Goldbach binário no vazio
- $m = 3$: Goldbach ternário no vazio
- $m = k$: $k$-decomposições coprimas

### 3.3. Verificação

Trinomial ($m = 3$) para mod 6:
$$\sum R_3(n) = 2^3 = 8 \quad \checkmark$$

Ímpares com $R_3 > 0$: **50%** — o Goldbach ternário primorial já funciona parcialmente na menor base.

---

## 4. Hockey Stick Primorial

### 4.1. Pascal

$$\sum_{i=k}^{n} \binom{i}{k} = \binom{n+1}{k+1}$$

### 4.2. Primorial

$$\sum_{i=1}^{k} \varphi(P_i\#) = \; ?$$

| $k$ | $\sum \varphi$ | $\varphi(P_k\#)$ | % último nível |
|---|---|---|---|
| 1 | 1 | 1 | 100.0% |
| 2 | 3 | 2 | 66.7% |
| 3 | 11 | 8 | 72.7% |
| 4 | 59 | 48 | **81.4%** |
| 5 | 539 | 480 | **89.1%** |

> **O último nível domina cada vez mais** (→ 100%). Isso é radicalmente diferente do Pascal, onde os termos contribuem proporcionalmente. No primorial, a árvore explode tão rápido que cada nível apaga todos os anteriores.

**Fórmula exata:**

$$\sum_{i=1}^{k} \varphi(P_i\#) = \sum_{i=1}^{k} \prod_{j=1}^{i} (P_j - 1)$$

A razão $\varphi(P_k\#) / \sum$ converge para $1 - 1/(P_{k+1}-2)$.

---

## 5. Tabela Comparativa Completa

| Teorema | Newton/Pascal | Primorial |
|---|---|---|
| **Expansão** | $(1+x)^n$ | $\prod(1 - 1/p_i)$ |
| **Coeficientes** | $\binom{n}{k}$ | $\sum 1/\prod_S$ (subconjuntos) |
| **Sinais** | $(-1)^k$ alternados | $(-1)^{|S|}$ alternados |
| **$G(1)$ = total** | $2^n$ | $\varphi(P\#)$ |
| **Simetria** | $C(n,k) = C(n,n-k)$ | $s \leftrightarrow P\# - s$ |
| **Convolução** | Vandermonde | **Goldbach no vazio** |
| **$R(P\#)$** | $\binom{2n}{n}$ (central) | $\varphi(P\#)$ pares espelho |
| **Multinomial** | $(\sum x_i)^n$ | $G_k^m$ = Goldbach $m$-ário |
| **Caso especial** | $x = 1$ (uniforme) | $1/p_i$ (primos) |
| **Limite infinito** | $e^x$ | $\prod_\infty(1-1/p) = 0$ (Mertens) |

---

## 6. A Hierarquia Completa

```mermaid
graph TD
    N["Multinomial de Newton<br/>Π(1 - x_i)"] 
    N -->|"x_i = x (todos iguais)"| P["Pascal<br/>(1-x)^k"]
    N -->|"x_i = 1/p_i (primos)"| PR["Primorial<br/>Π(1-1/p_i)"]
    P -->|"x = 1/2"| P2["Fator = 2<br/>Linhas = 2^n"]
    PR -->|"avaliado"| E["φ(P#)/P#<br/>Fração do vazio"]
    PR -->|"k → ∞"| M["3° Teorema de Mertens<br/>e^{-γ}/ln(P_k)"]
    P -->|"n → ∞"| EX["e^{-kx}<br/>exponencial"]
    
    style N fill:#1a1a2e,stroke:#e94560,color:#fff
    style P fill:#16213e,stroke:#0f3460,color:#fff
    style PR fill:#16213e,stroke:#e94560,color:#fff
    style P2 fill:#0f3460,stroke:#0f3460,color:#fff
    style E fill:#0f3460,stroke:#e94560,color:#fff
    style M fill:#0f3460,stroke:#e94560,color:#fff
    style EX fill:#0f3460,stroke:#0f3460,color:#fff
```

### A Cadeia de Generalização

$$\underbrace{(1-x)^k}_{\text{Pascal}} \;\subset\; \underbrace{\prod_{i=1}^{k}(1-x_i)}_{\text{Multinomial}} \;\supset\; \underbrace{\prod_{p \leq P_k}(1-1/p)}_{\text{Primorial}}$$

- **Pascal** fixa $x_i = x$ → base **uniforme** → crescimento $2^n$
- **Primorial** usa $x_i = 1/p_i$ → base **variável** → crescimento $\prod(P_j - 1)$
- O **3° Teorema de Mertens** é o limite $k \to \infty$ do produto primorial
- A **função $\zeta(s)$** é a extensão analítica do produto infinito ao plano complexo

---

## 7. Implicação para a Teoria dos Primos

A revelação de que o produto $\prod(1-1/p)$ é um caso do Multinomial de Newton tem uma consequência profunda:

> **Toda propriedade do Binômio de Newton tem um análogo primorial.**

| Propriedade de Newton | Análogo Primorial | Status |
|---|---|---|
| Expansão binomial | Inclusão-Exclusão de Legendre | ✅ Clássico |
| Convolução / Vandermonde | Goldbach como soma de coprimos | ✅ Verificado |
| Coeficiente central máximo | $R(P\#) = \varphi(P\#)$ | ✅ **Provado** |
| Hockey Stick | Último nível domina (→100%) | ✅ Verificado |
| Série de Taylor $e^x$ | 3° Teorema de Mertens $e^{-\gamma}/\ln P$ | ✅ Clássico |
| Teorema binomial negativo | Função zeta de Riemann? | 🔍 A explorar |

O **Teorema Binomial Negativo** de Newton ($(1-x)^{-n}$) gera séries infinitas. O análogo primorial seria:

$$\prod_{p \leq P_k} \frac{1}{1 - 1/p} = \prod_{p \leq P_k} \frac{p}{p-1} = \frac{P_k\#}{\varphi(P_k\#)}$$

Para $k \to \infty$, isso diverge como $e^\gamma \ln(P_k)$ — o **inverso** de Mertens. E o produto infinito sobre *todos* os primos com $1/p^s$ é **exatamente** $\zeta(s)$.

> A função zeta de Riemann é o **Binômio Negativo Primorial** levado ao limite.

---

## Referências

- [binomio_primorial.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/binomio_primorial.js) — Script de verificação
- [triangulo_primorial.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/triangulo_primorial.md) — Triângulo Primorial
- [formula_conexao_primos.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/formula_conexao_primos.md) — Fórmula de conexão
