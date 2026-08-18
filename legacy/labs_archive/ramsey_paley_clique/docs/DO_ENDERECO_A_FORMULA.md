# Do Endereço à Fórmula: Resolvendo Grafos com Matemática Pura

> **Tese:** Todo problema de enumeração em grafos pode ser migrado de "testar cada combinação" para "avaliar uma fórmula". O Triângulo de Pascal fornece o espaço de endereços, o sistema combinádico fornece a coordenada, e a álgebra (espectral ou aritmética) fornece a resposta sem enumeração.

---

## 1. O Grafo como Função Aritmética

### Para qualquer grafo

Um grafo $G$ com $n$ vértices é **completamente** determinado por sua função de aresta:

$$f: \{0, \ldots, n-1\}^2 \to \{0, 1\}, \quad f(i,j) = A[i][j]$$

Toda pergunta sobre o grafo é uma pergunta sobre essa função.

### Para o Grafo de Paley $P_p$

A função de aresta tem uma **fórmula fechada** — o símbolo de Legendre:

$$A[i][j] = \begin{cases} 1 & \text{se } \left(\dfrac{i-j}{p}\right) = 1 \quad \text{(resíduo quadrático)} \\[6pt] 0 & \text{caso contrário} \end{cases}$$

Equivalentemente, usando a notação $(1+\chi)/2$:

$$A[i][j] = \frac{1 + \chi(i-j)}{2} \quad \text{para } i \neq j$$

onde $\chi(d) = \left(\dfrac{d}{p}\right)$ é o caráter quadrático mod $p$.

> **Consequência:** Para grafos de Paley, a existência de qualquer aresta é decidida por uma fórmula aritmética — sem consultar nenhuma tabela ou matriz. O grafo **é** a aritmética de $\mathbb{F}_p$.

---

## 2. Pipeline Completo: Índice → Vértices → Resposta

### Codificação (Vértices → Índice)

Para um par $(i, j)$ com $i < j$ em um grafo de $n$ vértices:

$$\boxed{\text{idx}(i, j) = \frac{i(2n - i - 1)}{2} + (j - i - 1)}$$

Os $\binom{n}{2}$ pares são indexados de $0$ a $\binom{n}{2}-1$ em ordem lexicográfica.

### Decodificação (Índice → Vértices)

Dado um índice $m \in [0, \binom{n}{2}-1]$:

$$\boxed{i = \left\lfloor n - \frac{1}{2} - \sqrt{\left(n - \frac{1}{2}\right)^2 - 2m} \right\rfloor}$$

$$\boxed{j = m - \frac{i(2n - i - 1)}{2} + i + 1}$$

### Verificação (Índice → Existe a aresta?)

Para grafos de Paley, o pipeline completo é **puramente aritmético**:

$$m \xrightarrow{\text{decodifica}} (i, j) \xrightarrow{\text{Legendre}} \left(\frac{i-j}{p}\right) \in \{-1, +1\}$$

**Exemplo no $P_{29}$:** Índice 42 → decodifica para $(1, 15)$ → $\chi(1-15) = \chi(-14) = \chi(14)$. Como $14 \notin QR_{29}$, a aresta **não existe**.

---

## 3. O Indicador de Clique como Produto

### Definição

Para qualquer $k$-subconjunto $S = \{v_1, \ldots, v_k\}$, o indicador de clique é:

$$\boxed{\chi_k(S) = \prod_{\{a,b\} \subseteq S} A[v_a][v_b]}$$

O produto tem $\binom{k}{2}$ fatores. Se **todos** forem 1, o subconjunto é uma $k$-clique.

### Para Paley: O Produto se Torna Aritmética

$$\chi_k(S) = \prod_{\{a,b\} \subseteq S} \frac{1 + \chi(v_a - v_b)}{2}$$

### Exemplo: Verificar se $\{0, 1, 5, 6\}$ é $K_4$ em $P_{29}$

As $\binom{4}{2} = 6$ diferenças:

| Par | Diferença | $\in QR_{29}$? | $A[a][b]$ |
|---------|-----------|----------------|-----------|
| (0,1)   | 1         | ✅ ($1^2$)      | 1         |
| (0,5)   | 5         | ✅              | 1         |
| (0,6)   | 6         | ✅              | 1         |
| (1,5)   | 4         | ✅ ($2^2$)      | 1         |
| (1,6)   | 5         | ✅              | 1         |
| (5,6)   | 1         | ✅ ($1^2$)      | 1         |

$$\chi_4(\{0,1,5,6\}) = 1 \cdot 1 \cdot 1 \cdot 1 \cdot 1 \cdot 1 = 1 \quad \checkmark$$

**$K_4$ confirmado por 6 avaliações do símbolo de Legendre — zero enumeração.**

---

## 4. Fórmulas de Contagem: Da Soma à Forma Fechada

### A Fórmula Geral

$$c_k = \sum_{|S| = k} \chi_k(S) = \sum_{v_1 < \cdots < v_k} \prod_{\{a,b\} \subseteq S} A[v_a][v_b]$$

### Para Paley: Somas de Caracteres

Substituindo $A[i][j] = (1 + \chi(i-j))/2$:

$$c_k = \frac{1}{2^{\binom{k}{2}}} \sum_{v_1 < \cdots < v_k} \prod_{a < b} \left(1 + \chi(v_a - v_b)\right)$$

Expandindo o produto, cada fator contribui $1$ ou $\chi(v_a - v_b)$, gerando $2^{\binom{k}{2}}$ termos. Cada termo é uma **soma de caracteres** sobre $\mathbb{F}_p$.

---

### 4.1 Arestas: $c_2$ (Forma Fechada)

$$2 \cdot c_2 = \binom{p}{2} + \underbrace{\sum_{i < j} \chi(i-j)}_{= 0}$$

A soma se anula porque $\sum_{d \neq 0} \chi(d) = 0$ (metade QR, metade QNR).

$$\boxed{c_2 = \frac{p(p-1)}{4}}$$

**Verificação $P_{29}$:** $c_2 = 29 \cdot 28/4 = 203$ ✓

---

### 4.2 Triângulos: $c_3$ (Forma Fechada — Derivação Completa)

Expandindo o produto de 3 fatores ($2^3 = 8$ termos):

$$8 N_3 = T_0 + T_1 + T_2 + T_3$$

**$T_0$** (sem caracteres): $p(p-1)(p-2)$

**$T_1$** (um caráter — 3 termos): $= 0$ (cancelamento $\sum \chi(d) = 0$)

**$T_2$** (dois caracteres — 3 termos):

Para $\sum \chi(v_1-v_2)\chi(v_1-v_3)$, fixando $v_1$:

$$\sum_{v_2 \neq v_1} \chi(v_1-v_2) \cdot [-\chi(v_1-v_2)] = -(p-1)$$

Somando sobre $v_1$: $-p(p-1)$. Três termos: $T_2 = -3p(p-1)$.

**$T_3$** (três caracteres): $= 0$ (por substituição $v_3 = v_1 \cdot s$ e cancelamento)

**Resultado:**

$$8 N_3 = p(p-1)(p-2) - 3p(p-1) = p(p-1)(p-5)$$

$$\boxed{c_3 = \frac{p(p-1)(p-5)}{48}}$$

**Verificação $P_{29}$:** $c_3 = 29 \cdot 28 \cdot 24 / 48 = 406$ ✓

---

### 4.3 $K_4$: A Transição para Aritmética Profunda

Para $k = 4$: $2^6 = 64$ termos. Os termos com 4+ caracteres **não se anulam** e envolvem:

$$\sum_{\substack{a, b, c \in \mathbb{F}_p \\ \text{distintos}}} \chi(a \cdot b \cdot (a-c) \cdot (b-c))$$

Estas são **somas de caracteres sobre curvas algébricas** (Teorema de Weil).

> **Transição fundamental:**
> - $c_2, c_3$: fórmulas dependem **apenas de $p$**
> - $c_4$ em diante: fórmulas dependem da **aritmética interna** de $p$ — especificamente $p = a^2 + b^2$

Para $P_{29}$: $29 = 5^2 + 2^2$, então $a = 5, b = 2$.

**Referência:** Evans, Pulham & Sheehan (1981) — fórmula fechada para $c_4$ usando somas de Jacobi.

---

## 5. O Atalho Espectral

### Traces via Eigenvalues (Qualquer Grafo)

$$\text{tr}(A^k) = \sum_{i=1}^{n} \lambda_i^k$$

| $k$ | $\text{tr}(A^k)$ conta | Fórmula para cliques |
|-----|------------------------|---------------------|
| 2   | $2 \times$ arestas     | $c_2 = \frac{1}{2}\sum \lambda_i^2$ |
| 3   | $6 \times$ triângulos  | $c_3 = \frac{1}{6}\sum \lambda_i^3$ |

### Eigenvalues de $P_p$ (Forma Fechada)

$$\lambda_0 = \frac{p-1}{2}, \qquad \lambda_{\pm} = \frac{-1 \pm \sqrt{p}}{2} \quad (\text{mult. } \frac{p-1}{2})$$

### Bound Espectral

$$\omega(G) \leq 1 - \frac{\lambda_1}{\lambda_n}$$

Para $P_{29}$: $\omega \leq 1 - 14/(-3.193) = 5.39$, então $\omega \leq 5$.

---

## 6. Hierarquia de Fórmulas

```
┌─────────────────────────────────────────────────────────┐
│  NÍVEL 1: Enumeração Bruta                              │
│  Testar todas as C(n,k) combinações                     │
│  Complexidade: O(C(n,k) · C(k,2))                      │
├─────────────────────────────────────────────────────────┤
│  NÍVEL 2: Álgebra Matricial                             │
│  Eigenvalues → tr(Aᵏ) → contagens parciais             │
│  Funciona para: qualquer grafo                          │
├─────────────────────────────────────────────────────────┤
│  NÍVEL 3: Somas de Caracteres                           │
│  Expandir produtos → somas sobre F_p → avaliar          │
│  Funciona para: grafos algébricos (Paley, Cayley)       │
├─────────────────────────────────────────────────────────┤
│  NÍVEL 4: Geometria Aritmética                          │
│  Somas de Jacobi, curvas sobre F_p, formas modulares    │
│  Funciona para: Paley com k ≥ 4                         │
└─────────────────────────────────────────────────────────┘
```

---

## 7. Síntese: Paradigma Antigo vs Novo

| Operação | Antes (Enumeração) | Depois (Fórmula) |
|----------|-------------------|-------------------|
| "Aresta existe?" | Consultar tabela $A[i][j]$ | Calcular $\chi(i-j)$ |
| "Qual é o endereço?" | Listar e encontrar | $\text{idx}(i,j) = i(2n-i-1)/2 + (j-i-1)$ |
| "Quantas arestas?" | Somar toda a matriz | $p(p-1)/4$ |
| "Quantos triângulos?" | $\binom{n}{3}$ testes | $p(p-1)(p-5)/48$ |
| "Clique máximo?" | Testar subconjuntos | $\leq 1 - \lambda_1/\lambda_n$ |

> **Princípio geral:** Sempre que um grafo tem **simetria algébrica**, as somas combinatórias colapsam em fórmulas fechadas via cancelamento de caracteres. A enumeração se torna **desnecessária**.

---

*Documento criado em 21/05/2026. Formalização da migração de endereçamento combinádico para fórmulas matemáticas.*
