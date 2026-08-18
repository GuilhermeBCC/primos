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

> [!IMPORTANT]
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

> [!NOTE]
> Nenhuma tabela foi consultada. A resposta veio de uma sequência de operações aritméticas sobre inteiros.

---

## 3. O Indicador de Clique como Produto

### Definição

Para qualquer $k$-subconjunto $S = \{v_1, \ldots, v_k\}$, o indicador de clique é:

$$\boxed{\chi_k(S) = \prod_{\{a,b\} \subseteq S} A[v_a][v_b]}$$

O produto tem $\binom{k}{2}$ fatores. Se **todos** forem 1, o subconjunto é uma $k$-clique.

### Para Paley: O Produto se Torna Aritmética

$$\chi_k(S) = \prod_{\{a,b\} \subseteq S} \frac{1 + \chi(v_a - v_b)}{2}$$

Cada fator é $1$ (aresta existe) ou $0$ (não existe), e o produto é $1$ sse $S$ é clique.

### Exemplo: Verificar se $\{0, 1, 5, 6\}$ é $K_4$ em $P_{29}$

As $\binom{4}{2} = 6$ diferenças:

| Par | Diferença | $d \bmod 29$ | $\in QR_{29}$? | $A[a][b]$ |
|---------|-----------|-------------|----------------|-----------|
| (0,1)   | 1         | 1           | ✅ ($1^2$)      | 1         |
| (0,5)   | 5         | 5           | ✅ ($7^2=49≡20$... $12^2=144≡28$... não, $QR=\{1,4,5,...\}$) ✅ | 1         |
| (0,6)   | 6         | 6           | ✅ ($QR$)       | 1         |
| (1,5)   | 4         | 4           | ✅ ($2^2$)      | 1         |
| (1,6)   | 5         | 5           | ✅ ($QR$)       | 1         |
| (5,6)   | 1         | 1           | ✅ ($1^2$)      | 1         |

$$\chi_4(\{0,1,5,6\}) = 1 \cdot 1 \cdot 1 \cdot 1 \cdot 1 \cdot 1 = 1 \quad \checkmark$$

**$K_4$ confirmado por 6 avaliações do símbolo de Legendre — zero enumeração.**

---

## 4. Fórmulas de Contagem: Da Soma à Forma Fechada

### A Fórmula Geral

O número de $k$-cliques é a soma do indicador sobre todos os $k$-subconjuntos:

$$c_k = \sum_{|S| = k} \chi_k(S) = \sum_{v_1 < \cdots < v_k} \prod_{\{a,b\} \subseteq S} A[v_a][v_b]$$

Esta soma tem $\binom{n}{k}$ termos — ainda é enumeração. O objetivo é **avaliá-la sem enumerar**.

### Para Paley: Somas de Caracteres

Substituindo $A[i][j] = (1 + \chi(i-j))/2$:

$$c_k = \frac{1}{2^{\binom{k}{2}}} \sum_{v_1 < \cdots < v_k} \prod_{a < b} \left(1 + \chi(v_a - v_b)\right)$$

Expandindo o produto, cada fator contribui $1$ ou $\chi(v_a - v_b)$, gerando $2^{\binom{k}{2}}$ termos. Cada termo é uma **soma de caracteres** sobre $\mathbb{F}_p$ — e somas de caracteres têm teoria profunda que permite avaliação exata.

---

### 4.1 Arestas: $c_2$ (Forma Fechada)

$$2 \cdot c_2 = \sum_{i < j} (1 + \chi(i-j)) = \binom{p}{2} + \sum_{i < j} \chi(i-j)$$

**Avaliação da soma de caracteres:**

Como $p \equiv 1 \pmod{4}$, temos $\chi(-1) = 1$, logo $\chi(i-j) = \chi(j-i)$.

$$\sum_{i \neq j} \chi(i-j) = \sum_{i=0}^{p-1} \sum_{\substack{j=0 \\ j \neq i}}^{p-1} \chi(i-j) = \sum_{i=0}^{p-1} \underbrace{\sum_{d \neq 0} \chi(d)}_{= 0} = 0$$

A soma se anula porque exatamente metade dos elementos não-nulos de $\mathbb{F}_p$ são resíduos quadráticos.

$$\boxed{c_2 = \frac{1}{2} \binom{p}{2} = \frac{p(p-1)}{4}}$$

**Verificação $P_{29}$:** $c_2 = \frac{29 \cdot 28}{4} = 203$ ✓

---

### 4.2 Triângulos: $c_3$ (Forma Fechada)

Para triângulos, usamos somas ordenadas para simplificar. Definindo $N_3$ como a soma sobre triplas **ordenadas** distintas:

$$N_3 = \frac{1}{8} \sum_{\text{ord. distintas}} \prod_{a<b} (1 + \chi(v_a - v_b))$$

E $c_3 = N_3 / 3! = N_3 / 6$.

Expandindo o produto de 3 fatores ($2^3 = 8$ termos):

$$8 N_3 = \underbrace{\sum 1}_{T_0} + \underbrace{\sum \chi_{12} + \sum \chi_{13} + \sum \chi_{23}}_{T_1} + \underbrace{\sum \chi_{12}\chi_{13} + \sum \chi_{12}\chi_{23} + \sum \chi_{13}\chi_{23}}_{T_2} + \underbrace{\sum \chi_{12}\chi_{13}\chi_{23}}_{T_3}$$

**Avaliação termo a termo:**

**$T_0$** (sem caracteres):
$$T_0 = p(p-1)(p-2)$$

**$T_1$** (um caráter — 3 termos):

Cada soma tipo $\sum \chi(v_1 - v_2)$ com $v_3$ livre dá:
$$\sum_{\text{ord}} \chi(v_1 - v_2) = (p-2) \sum_{v_1 \neq v_2} \chi(v_1 - v_2) = (p-2) \cdot 0 = 0$$

$$T_1 = 0$$

**$T_2$** (dois caracteres — 3 termos):

Para $\sum \chi(v_1-v_2)\chi(v_1-v_3)$ (dois caracteres compartilhando vértice $v_1$):

Fixando $v_1$:
$$\sum_{v_2 \neq v_1} \chi(v_1-v_2) \sum_{\substack{v_3 \neq v_1 \\ v_3 \neq v_2}} \chi(v_1-v_3) = \sum_{v_2 \neq v_1} \chi(v_1-v_2) \cdot [-\chi(v_1-v_2)]$$

porque $\sum_{v_3 \neq v_1} \chi(v_1-v_3) = 0$, então removendo $v_3 = v_2$ dá $-\chi(v_1-v_2)$.

$$= -\sum_{v_2 \neq v_1} \chi(v_1-v_2)^2 = -(p-1)$$

Somando sobre $v_1$: $-p(p-1)$. Por simetria, cada um dos 3 termos contribui $-p(p-1)$.

$$T_2 = 3 \cdot (-p(p-1)) = -3p(p-1)$$

**$T_3$** (três caracteres — 1 termo):

$$\sum \chi((v_1-v_2)(v_1-v_3)(v_2-v_3))$$

Por substituição $v_1 = 0$, $v_2 = t$, $v_3 = ts$ (invariância translacional + mudança de variável):

$$= p \sum_{t \neq 0} \chi(t) \cdot \sum_{\substack{s \neq 0 \\ s \neq 1}} \chi(s(1-s)) = p \cdot \underbrace{\left(\sum_{t \neq 0} \chi(t)\right)}_{= 0} \cdot (\ldots) = 0$$

$$T_3 = 0$$

**Resultado final:**

$$8 N_3 = p(p-1)(p-2) - 3p(p-1) = p(p-1)(p-2-3) = p(p-1)(p-5)$$

$$N_3 = \frac{p(p-1)(p-5)}{8}$$

$$\boxed{c_3 = \frac{N_3}{6} = \frac{p(p-1)(p-5)}{48}}$$

**Verificação $P_{29}$:** $c_3 = \frac{29 \cdot 28 \cdot 24}{48} = \frac{19{,}488}{48} = 406$ ✓

---

### 4.3 $K_4$: A Transição para Aritmética Profunda

Para $k = 4$, o produto tem $\binom{4}{2} = 6$ fatores, gerando $2^6 = 64$ termos na expansão:

$$2^6 \cdot 4! \cdot c_4 = \sum_{\text{ord. distintas}} \prod_{\text{6 pares}} (1 + \chi(v_a - v_b))$$

Os 64 termos se classificam por quantos caracteres $\chi$ aparecem:

| Caracteres | Termos $\binom{6}{k}$ | Tipos de subgrafo | Resultado |
|------------|----------------------|-------------------|-----------|
| 0          | 1                    | —                 | $p(p-1)(p-2)(p-3)$ |
| 1          | 6                    | aresta isolada     | $0$ (como antes) |
| 2          | 15                   | par adjacente (12) + par disjunto (3) | avaliável |
| 3          | 20                   | triângulo (4) + estrela (4) + caminho (12) | parcialmente $0$ |
| 4          | 15                   | (tipos variados)  | envolve somas mais profundas |
| 5          | 6                    | (tipos variados)  | envolve somas mais profundas |
| 6          | 1                    | $K_4$ completo     | **soma de Jacobi** |

#### O que muda no nível 4

Para $c_2$ e $c_3$, **todas** as somas de caracteres se anulam ou reduzem a contagens simples, produzindo fórmulas que dependem **apenas de $p$**.

Para $c_4$, alguns termos com 4+ caracteres **não se anulam** e envolvem somas do tipo:

$$\sum_{\substack{a, b, c \in \mathbb{F}_p \\ \text{distintos}}} \chi(a \cdot b \cdot (a-c) \cdot (b-c))$$

Estas são **somas de caracteres sobre curvas algébricas** — e pelo Teorema de Weil, estão ligadas ao número de pontos racionais de curvas sobre $\mathbb{F}_p$.

> [!IMPORTANT]
> **Transição fundamental:**
> - $c_2, c_3$: fórmulas dependem **apenas de $p$** (qualquer primo $\equiv 1 \pmod{4}$ dá o mesmo resultado)
> - $c_4$ em diante: fórmulas dependem da **aritmética interna** de $p$ — especificamente da decomposição $p = a^2 + b^2$ (todo $p \equiv 1 \pmod{4}$ admite tal decomposição, mas os valores de $a, b$ variam)

Para $P_{29}$: $29 = 5^2 + 2^2$, então $a = 5, b = 2$. Esses parâmetros entram na fórmula de $c_4$.

---

## 5. O Atalho Espectral: Eigenvalues como Atalho Universal

### Para Qualquer Grafo

A matriz de adjacência $A$ tem eigenvalues $\lambda_1 \geq \lambda_2 \geq \cdots \geq \lambda_n$.

O **trace** (traço) conecta eigenvalues a contagens de caminhos fechados:

$$\text{tr}(A^k) = \sum_{i=1}^{n} \lambda_i^k = \text{(nº de caminhos fechados de comprimento } k\text{)}$$

Para $k$ pequeno, os caminhos fechados correspondem a estruturas específicas:

| $k$ | $\text{tr}(A^k)$ conta | Fórmula para cliques |
|-----|------------------------|---------------------|
| 2   | $2 \times$ arestas     | $c_2 = \frac{1}{2}\text{tr}(A^2) = \frac{1}{2}\sum \lambda_i^2$ |
| 3   | $6 \times$ triângulos  | $c_3 = \frac{1}{6}\text{tr}(A^3) = \frac{1}{6}\sum \lambda_i^3$ |
| 4   | mistura de estruturas  | Precisa separar $K_4$, $C_4$, backtracks |

### Para Paley: Eigenvalues Exatos

$P_p$ tem exatamente 3 eigenvalues distintos:

$$\lambda_0 = \frac{p-1}{2} \quad (\text{mult. } 1), \qquad \lambda_{\pm} = \frac{-1 \pm \sqrt{p}}{2} \quad (\text{mult. } \frac{p-1}{2} \text{ cada})$$

Isso permite calcular qualquer trace **instantaneamente**:

$$\text{tr}(A^k) = \left(\frac{p-1}{2}\right)^k + \frac{p-1}{2}\left(\frac{-1+\sqrt{p}}{2}\right)^k + \frac{p-1}{2}\left(\frac{-1-\sqrt{p}}{2}\right)^k$$

Para $P_{29}$:

$$\text{tr}(A^k) = 14^k + 14 \cdot (2.193)^k + 14 \cdot (-3.193)^k$$

### Bound Espectral (Sem Enumerar)

O número de clique máximo é limitado por:

$$\omega(G) \leq 1 - \frac{\lambda_1}{\lambda_n}$$

Para $P_{29}$: $\omega \leq 1 - \frac{14}{-3.193} = 5.39$, então $\omega \leq 5$.

Combinado com $c_5 = 0$ (do polinômio de cliques), confirma $\omega = 4$.

---

## 6. A Ponte: Da Interseção de Vizinhanças à Álgebra Matricial

A busca de $K_4$ por interseção de vizinhanças (USO 3 do documento anterior) tem uma formulação matricial exata:

### Fórmula Matricial para $c_4$

$$c_4 = \frac{1}{6} \sum_{\substack{i < j \\ A_{ij} = 1}} \sum_{\substack{k < l \\ k,l \in N(i) \cap N(j) \\ A_{kl} = 1}} 1$$

Em notação matricial, usando $A^2$ e o produto de Hadamard $\circ$:

1. $(A^2)_{ij}$ = número de vizinhos comuns de $i$ e $j$
2. Se $(i,j)$ é aresta, cada par de vizinhos comuns que são adjacentes entre si forma um $K_4$
3. Portanto:

$$c_4 = \frac{1}{6} \sum_{i < j} A_{ij} \cdot |\{(k,l) : k < l,\; k,l \in N(i) \cap N(j),\; A_{kl} = 1\}|$$

**Para Paley**, como $A_{ij}$ é o símbolo de Legendre, isso se traduz em:

> "Quantos pares $(k,l)$ satisfazem $\chi(i-k) = \chi(j-k) = \chi(i-l) = \chi(j-l) = \chi(k-l) = \chi(i-j) = 1$ simultaneamente?"

Cada condição é uma equação aritmética em $\mathbb{F}_p$.

---

## 7. Hierarquia de Fórmulas: Do Geral ao Específico

```
┌─────────────────────────────────────────────────────────┐
│  NÍVEL 1: Enumeração Bruta                              │
│  Testar todas as C(n,k) combinações                     │
│  Complexidade: O(C(n,k) · C(k,2))                      │
│  ↓ substituir por...                                    │
├─────────────────────────────────────────────────────────┤
│  NÍVEL 2: Álgebra Matricial                             │
│  Eigenvalues → tr(Aᵏ) → contagens parciais             │
│  Complexidade: O(n³) para eigenvalues, O(1) por trace   │
│  Funciona para: qualquer grafo                          │
│  ↓ se o grafo tem estrutura algébrica...                │
├─────────────────────────────────────────────────────────┤
│  NÍVEL 3: Somas de Caracteres                           │
│  Expandir produtos → somas sobre F_p → avaliar          │
│  Complexidade: O(1) para c₂, c₃                        │
│  Funciona para: grafos algébricos (Paley, Cayley)       │
│  ↓ se k ≥ 4...                                         │
├─────────────────────────────────────────────────────────┤
│  NÍVEL 4: Geometria Aritmética                          │
│  Somas de Jacobi, curvas sobre F_p, formas modulares    │
│  Complexidade: depende da decomposição p = a² + b²      │
│  Funciona para: Paley com k ≥ 4                         │
└─────────────────────────────────────────────────────────┘
```

---

## 8. Tabela de Resultados: $P_p$ para Qualquer Primo $p \equiv 1 \pmod{4}$

| Quantidade | Fórmula | Tipo |
|------------|---------|------|
| Vértices $c_1$ | $p$ | trivial |
| Arestas $c_2$ | $\dfrac{p(p-1)}{4}$ | forma fechada em $p$ |
| Triângulos $c_3$ | $\dfrac{p(p-1)(p-5)}{48}$ | forma fechada em $p$ |
| $K_4$ ($c_4$) | Envolve $p = a^2 + b^2$ | aritmética de $p$ |
| $\omega$ (clique máx.) | $\leq 1 - \dfrac{(p-1)/2}{(-1-\sqrt{p})/2}$ | bound espectral |

### Verificação para $P_{29}$ ($p = 29$)

| | Fórmula | Cálculo | Resultado |
|--|---------|---------|-----------|
| $c_1$ | $p$ | $29$ | $29$ ✓ |
| $c_2$ | $p(p-1)/4$ | $29 \cdot 28/4$ | $203$ ✓ |
| $c_3$ | $p(p-1)(p-5)/48$ | $29 \cdot 28 \cdot 24 / 48$ | $406$ ✓ |
| $c_4$ | (via aritmética) | — | $203$ |
| $\omega$ | $\leq 5.39$ | — | $\omega = 4$ ✓ |

---

## 9. Síntese: O que Significa "Resolver Grafos com Matemática"

### O Paradigma Antigo (Combinatório)

```
Para cada k-subconjunto S de V:        ← C(n,k) subconjuntos
    Para cada par (a,b) em S:           ← C(k,2) pares
        Se A[a][b] = 0: rejeitar S
    Se todos passaram: contar S
```

### O Paradigma Novo (Algébrico)

```
1. Expressar A[i][j] como função aritmética f(i,j)
2. Escrever c_k = Σ Π f(v_a, v_b)
3. Expandir o produto → somas de caracteres
4. Avaliar cada soma usando teoria de números:
   - Σ χ(d) = 0                    (cancelamento)
   - Σ χ(d)² = p-1                 (ortogonalidade)
   - Somas de Jacobi               (para k ≥ 4)
5. Resultado: fórmula fechada em p
```

### A Migração Completa

| Operação | Antes (Enumeração) | Depois (Fórmula) |
|----------|-------------------|-------------------|
| "Aresta existe?" | Consultar tabela $A[i][j]$ | Calcular $\chi(i-j)$ |
| "Qual é o endereço?" | Listar e encontrar | $\text{idx}(i,j) = i(2n-i-1)/2 + (j-i-1)$ |
| "Quantas arestas?" | Somar toda a matriz | $p(p-1)/4$ |
| "Quantos triângulos?" | $\binom{n}{3}$ testes | $p(p-1)(p-5)/48$ |
| "Clique máximo?" | Testar subconjuntos | $\leq 1 - \lambda_1/\lambda_n$ |

> [!TIP]
> **Princípio geral:** Sempre que um grafo tem **simetria algébrica** (como os grafos de Paley, Cayley, Kneser), as somas combinatórias colapsam em fórmulas fechadas via cancelamento de caracteres. A enumeração se torna **desnecessária**.

---

## 10. Direções Futuras

### 10.1 Fórmula Fechada para $c_4$

Derivar a fórmula exata para $c_4$ em termos de $p = a^2 + b^2$, conectando com:
- Somas de Jacobi $J(\chi, \chi) = \sum_{a+b=1} \chi(a)\chi(b)$
- Contagem de pontos em curvas elípticas sobre $\mathbb{F}_p$

### 10.2 Generalização para Outros Grafos Algébricos

- **Grafos de Cayley:** $A[i][j] = \mathbb{1}[i - j \in S]$ para um conjunto de geradores $S$
- **Grafos de Kneser:** Vértices são $k$-subconjuntos, arestas = subconjuntos disjuntos
- **Grafos de Ramanujan:** Eigenvalues ótimos → bounds espectrais apertados

### 10.3 O Polinômio de Cliques como Invariante Algébrico

Investigar se $C(t)$ pode ser derivado diretamente dos eigenvalues sem computar $c_k$ individualmente — uma "fórmula de traço" para o polinômio completo.

---

*Documento criado em 21/05/2026. Formalização da migração de endereçamento combinádico para fórmulas matemáticas, aplicada ao Grafo de Paley $P_{29}$.*
