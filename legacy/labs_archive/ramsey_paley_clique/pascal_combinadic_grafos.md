# Triângulo de Pascal × Sistema Combinádico × Grafos

> **Ideia central:** O Triângulo de Pascal define o **espaço de endereços** de todas as subestruturas possíveis de um grafo. O grafo, via sua matriz de adjacência, **seleciona** quais endereços correspondem a estruturas reais. O sistema combinádico permite **localizar** qualquer estrutura pelo seu índice sem enumeração.

---

## 1. Fundamento: Pascal e o Exponencial de 2

A soma da linha $n$ do Triângulo de Pascal é $2^n$:

```
Linha 1:  1  1           → 2¹ = 2
Linha 2:  1  2  1        → 2² = 4
Linha 3:  1  3  3  1     → 2³ = 8
Linha n:  C(n,0) ... C(n,n) → 2ⁿ
```

Isso vem do Teorema Binomial com $x = y = 1$:

$$(1+1)^n = \sum_{k=0}^{n} \binom{n}{k} = 2^n$$

**Interpretação:** $2^n$ é o número total de subconjuntos de um conjunto de $n$ elementos. Cada $\binom{n}{k}$ conta os subconjuntos de tamanho exatamente $k$.

---

## 2. O Sistema Numérico Combinádico

Cada valor $\binom{n}{k}$ na posição (linha $n$, coluna $k$) conta combinações únicas. **Se as ordenarmos lexicograficamente, cada combinação recebe um índice único**, e podemos:

- **Dado um índice** → recuperar exatamente qual combinação ele representa (decodificação)
- **Dada uma combinação** → calcular seu índice (codificação)

### Algoritmo de Decodificação

Para encontrar o subconjunto de tamanho $k$ com índice $N$ (dentro de $[0, \binom{n}{k}-1]$):

1. Encontre o maior $c_k$ tal que $\binom{c_k}{k} \leq N$
2. Subtraia: $N' = N - \binom{c_k}{k}$
3. Repita para $k-1$ com $N'$

Isso estabelece uma **bijeção** entre inteiros e subconjuntos — sem enumerar todos.

### Exemplo: Linha 3, Coluna 2

Conjunto base $\{a, b, c\}$, $\binom{3}{2} = 3$ pares:

| Índice | Subconjunto |
|--------|-------------|
| 0      | $\{a, b\}$  |
| 1      | $\{a, c\}$  |
| 2      | $\{b, c\}$  |

Dado o índice 1, sabemos que é $\{a, c\}$ — sem enumerar.

---

## 3. A Conexão com Grafos

Para um grafo $G$ com $n$ vértices rotulados $\{0, 1, \ldots, n-1\}$, o Triângulo de Pascal fornece o **universo** de todas as subestruturas possíveis:

| Nível $k$ | Pascal $\binom{n}{k}$ | O que endereça            | Filtro para ser clique           |
|-----------|----------------------|---------------------------|----------------------------------|
| 0         | 1                    | Conjunto vazio             | Sempre existe                    |
| 1         | $n$                  | Vértices                   | Sempre existem                   |
| 2         | $\binom{n}{2}$       | **Pares** (arestas potenciais) | $A[i][j] = 1$?              |
| 3         | $\binom{n}{3}$       | **Triplas** (triângulos potenciais) | Todas 3 arestas existem?  |
| 4         | $\binom{n}{4}$       | $K_4$ potenciais           | Todas 6 arestas existem?        |
| $k$       | $\binom{n}{k}$       | $K_k$ potenciais           | Todas $\binom{k}{2}$ arestas existem? |

### A Função Característica

Cada nível $k$ define um **vetor característico** $\chi_k$ de comprimento $\binom{n}{k}$:

$$\chi_k(S) = \prod_{\{i,j\} \subseteq S} A[i][j]$$

Uma $k$-clique existe no endereço $S$ **se e somente se** todas as $\binom{k}{2}$ arestas do subconjunto $S$ estão presentes no grafo.

---

## 4. Exemplo Completo: Grafo com 4 Vértices

Grafo em $\{0,1,2,3\}$ com arestas: $(0,1), (0,2), (0,3), (1,2), (1,3)$ — falta $(2,3)$.

### Nível 2 — Arestas ($\binom{4}{2}=6$ endereços)

| Índice | Par         | Aresta? | $A[i][j]$ |
|--------|-------------|---------|-----------|
| 0      | $\{0,1\}$   | ✅       | 1         |
| 1      | $\{0,2\}$   | ✅       | 1         |
| 2      | $\{0,3\}$   | ✅       | 1         |
| 3      | $\{1,2\}$   | ✅       | 1         |
| 4      | $\{1,3\}$   | ✅       | 1         |
| 5      | $\{2,3\}$   | ❌       | 0         |

**Vetor característico:** `[1, 1, 1, 1, 1, 0]` — 5 arestas reais de 6 possíveis.

### Nível 3 — Triângulos ($\binom{4}{3}=4$ endereços)

| Índice | Tripla        | Triângulo? | Arestas necessárias (índices) | Aresta faltando? |
|--------|---------------|------------|-------------------------------|------------------|
| 0      | $\{0,1,2\}$   | ✅          | 0, 1, 3                      | nenhuma          |
| 1      | $\{0,1,3\}$   | ✅          | 0, 2, 4                      | nenhuma          |
| 2      | $\{0,2,3\}$   | ❌          | 1, 2, **5**                   | $(2,3)$          |
| 3      | $\{1,2,3\}$   | ❌          | 3, 4, **5**                   | $(2,3)$          |

**Vetor característico:** `[1, 1, 0, 0]` — 2 triângulos de 4 possíveis.

### Nível 4 — $K_4$ ($\binom{4}{4}=1$ endereço)

| Índice | Quádrupla       | $K_4$? | Arestas faltando? |
|--------|-----------------|--------|--------------------|
| 0      | $\{0,1,2,3\}$   | ❌      | $(2,3)$            |

**Vetor característico:** `[0]` — zero $K_4$.

### Polinômio de Cliques

$$C(t) = 1 + 4t + 5t^2 + 2t^3 + 0t^4$$

---

## 5. Herança Hierárquica entre Níveis

Os níveis **não são independentes** — cada nível depende do anterior:

```
Nível 2 (arestas):     [1, 1, 1, 1, 1, 0]    ← 6 slots, 5 ativos
                              ↓
Nível 3 (triângulos):  [1, 1, 0, 0]            ← 4 slots, 2 ativos
                              ↓
Nível 4 (K₄):          [0]                      ← 1 slot, 0 ativos
```

Uma tripla no índice $j$ do nível 3 só pode ser triângulo se **todas as 3 arestas** (no nível 2) estiverem ativas. A tripla $\{0,2,3\}$ precisa das arestas nos índices $\{1, 2, 5\}$ — mas o índice 5 é zero, então o triângulo colapsa.

> [!IMPORTANT]
> **Tudo se reduz ao nível 2.** O vetor de arestas $\chi_2$ (que é exatamente a matriz de adjacência linearizada) determina completamente todos os vetores $\chi_k$ para $k \geq 3$. O grafo é inteiramente definido por suas arestas, e Pascal enumera as consequências.

---

## 6. Aplicação ao Grafo de Paley $P_{29}$

O grafo de Paley $P_{29}$ tem 29 vértices, com aresta $(i,j)$ ⟺ $i - j$ é resíduo quadrático mod 29.

### Tabela de Endereços vs Cliques Reais

| Nível $k$ | Endereços $\binom{29}{k}$ | Cliques reais (do polinômio) | Fração    |
|-----------|--------------------------|------------------------------|-----------|
| 0         | 1                        | 1                            | 100%      |
| 1         | 29                       | 29                           | 100%      |
| 2         | 406                      | **203**                      | **50.0%** |
| 3         | 3,654                    | **406**                      | 11.1%    |
| 4         | 23,751                   | **203**                      | 0.855%   |
| 5         | 118,755                  | **0**                        | 0%        |

### Observações Notáveis

- **203 arestas de 406 possíveis** = exatamente metade. Isso é propriedade fundamental do grafo de Paley: ele é **auto-complementar**, e cada vértice tem grau $d = (29-1)/2 = 14$.

- **203 arestas e 203 $K_4$'s** — o número de arestas é igual ao número de $K_4$'s. Ambos são $\binom{29}{2}/2 = 203$.

- A **rarefação** é dramática: de 50% no nível 2 para 0.855% no nível 4 e 0% no nível 5.

### Endereçamento Combinádico para Arestas de $P_{29}$

Para as $\binom{29}{2} = 406$ arestas potenciais, a fórmula de índice para o par $(i,j)$ com $i < j$:

$$\text{índice}(i,j) = i \cdot \frac{2 \cdot 29 - i - 1}{2} + (j - i - 1)$$

**Exemplo:** Localizar a aresta no índice 42:
- Resolvendo: $i=1, j=15$ → par $\{1, 15\}$
- Verificação: $|15 - 1| = 14$. Os resíduos quadráticos mod 29 são $QR_{29} = \{1,4,5,6,7,9,13,16,20,22,23,24,25,28\}$
- $14 \notin QR_{29}$ → aresta **não existe** → $\chi_2(42) = 0$

**Exemplo inverso:** A aresta $\{0, 5\}$ existe? $|5-0|=5 \in QR_{29}$ → ✅
- Índice: $0 \cdot (57-1)/2 + (5-0-1) = 4$ → endereço 4 no vetor de arestas.

---

## 7. Visão Unificada

```
    PASCAL (universo)          GRAFO (filtro)              RESULTADO
    ═════════════════          ═══════════════             ══════════════

         1                    ─────────────→              1  (∅)
        / \
       1   1                 Todos existem →              29 vértices
      / \ / \
     1   2   1               A[i][j] filtra →             203 arestas
      \  |  /
     1  3  3  1              A² detecta     →             406 triângulos
        \|/
    1  4  6  4  1            Interseção      →            203 K₄
                             de vizinhanças
```

### Os Três Pilares

| Componente | Papel | Analogia |
|------------|-------|----------|
| **Pascal** | Define o **ESPAÇO** — quantos endereços existem em cada nível | O prédio com todos os apartamentos |
| **Combinádico** | Fornece o **ENDEREÇO** — localiza qualquer subconjunto pelo índice | O número do apartamento |
| **Grafo** | Aplica o **FILTRO** — determina quais endereços são cliques reais | Quais apartamentos estão ocupados |

### Operações Possíveis

Dado qualquer índice em qualquer nível, pode-se:

1. **Decodificar** → saber quais vértices formam o subconjunto (via combinádico)
2. **Verificar** → checar na matriz de adjacência se é clique (via $\chi_k$)
3. **Contar** → sem enumerar, usando $\text{tr}(A^k)$ e eigenvalues (via álgebra espectral)

---

## 8. Conexão com as Ferramentas Espectrais

Os eigenvalues da matriz de adjacência permitem contar cliques **sem construir os vetores característicos**:

### Traces e Contagem

$$\text{tr}(A^k) = \sum_i \lambda_i^k$$

Para $P_{29}$ com eigenvalues $\{14, 2.19, -3.19\}$ (multiplicidades $\{1, 14, 14\}$):

$$\text{tr}(A^k) = 14^k + 14 \cdot 2.19^k + 14 \cdot (-3.19)^k$$

- $\text{tr}(A^2) = 29 \cdot 14 = 406$ → grau total = $2 \times 203$ arestas ✓
- $\text{tr}(A^3) / 6 = 406$ triângulos (cada um contado 6 vezes nos ciclos fechados)

### Bound Espectral para Clique Máximo

$$\omega \leq 1 - \frac{d}{\lambda_{\min}} = 1 - \frac{14}{-3.19} = 5.39 \implies \omega \leq 5$$

Combinado com o polinômio de cliques mostrando zero $K_5$'s, confirma $\omega = 4$.

---

## 9. Resumo Formal

> **Teorema (informal):** Para um grafo $G$ com $n$ vértices, o Triângulo de Pascal na linha $n$ define um sistema de coordenadas combinatório em que:
>
> - A coluna $k$ endereça $\binom{n}{k}$ subconjuntos potenciais de tamanho $k$
> - O sistema combinádico bijeciona cada subconjunto a um índice em $[0, \binom{n}{k}-1]$
> - A matriz de adjacência $A$ induz uma função característica $\chi_k: [0, \binom{n}{k}-1] \to \{0,1\}$ que marca as $k$-cliques reais
> - O polinômio de cliques $C(t) = \sum_k c_k \cdot t^k$ comprime toda essa informação, onde $c_k = \|\chi_k\|_1$ (quantos 1's no vetor)
> - A álgebra espectral de $A$ permite calcular $c_k$ (para $k$ pequeno) sem construir $\chi_k$ explicitamente

---

*Documento criado em 21/05/2026. Continuação do estudo do Grafo de Paley $P_{29}$ e suas propriedades combinatórias-espectrais.*
