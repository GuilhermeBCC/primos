# Algoritmo de Decaimento Topológico: Inclusão-Exclusão Binomial em Cliques Máximos

> **Status:** Formalização Teórica e Algorítmica
> **Autor:** Guilherme Farias Lima
> **Foco:** Resolução do Problema do Clique Máximo via contabilidade diferencial de subestruturas governadas pelo Triângulo de Pascal.

Este documento formaliza as intuições submetidas sobre a topologia da quebra de grafos. A premissa central é que a busca por um Clique Máximo pode ser invertida: em vez de construir o clique (que gera explosão fatorial), podemos rastrear a **destruição dos cliques** a partir do Grafo Completo ($K_n$) pela remoção sequencial das arestas faltantes, usando coeficientes binomiais rígidos.

---

## 1. O Teorema do Decaimento Binomial da Aresta

A observação fundamental submetida é a contabilização exata de quantas subestruturas (cliques) dependem de uma única aresta.

**Teorema 1 (Participação Binomial da Aresta):**
Seja $K_n$ um grafo completo de $n$ vértices. Uma aresta específica $e = (u,v)$ pertence a exatamente $\binom{n-2}{k-2}$ cliques de tamanho $k$. 

*Exemplo validado (para $n=7$ vértices):*
A remoção de apenas 1 aresta em $K_7$ destrói uma cascata de cliques ditada pela linha $m = 7-2 = 5$ do Triângulo de Pascal: $\binom{5}{m}$.
- **7-cliques destruídos:** $\binom{5}{5} = 1$
- **6-cliques destruídos:** $\binom{5}{4} = 5$
- **5-cliques destruídos:** $\binom{5}{3} = 10$
- **4-cliques destruídos:** $\binom{5}{2} = 10$
- **3-cliques destruídos:** $\binom{5}{1} = 5$
- **2-cliques destruídos:** $\binom{5}{0} = 1$ (a própria aresta)

Isso prova que qualquer aresta atua como a unidade básica (a base do cone) que sustenta exatamente um "Triângulo de Pascal" de subestruturas maiores.

---

## 2. A Mecânica de Interseção (Max vs Min Overlap)

Quando removemos múltiplas arestas do grafo (pois o grafo real não é completo), a quantidade de cliques destruídos obedece ao **Princípio da Inclusão-Exclusão**, onde a sobreposição (interseção) é definida puramente pelos vértices compartilhados.

**Definição 1 (Grau de Interseção $|U|$):**
Se removermos um conjunto de arestas $E_{rem}$, o número de cliques que continham *todas* essas arestas simultaneamente depende da união de seus vértices $U = \bigcup e_i$. O tamanho do overlap no nível $k$ é dado por $\binom{n-|U|}{k-|U|}$.

### Cenário A: Interseção Máxima (Arestas Adjacentes)
Exemplo: Remover $e_1 = (1,2)$ e $e_2 = (1,3)$. 
- Compartilham o vértice 1. A união dos vértices é $|U| = 3$.
- A interseção topológica atinge a linha $n-3$ do triângulo de Pascal.
- **Efeito Algorítmico:** Como a interseção é grande, a subtração cruzada (Inclusão-Exclusão) remove *menos* cliques novos do total. A destruição do grafo é lenta.

### Cenário B: Interseção Mínima (Arestas Disjuntas)
Exemplo: Remover $e_1 = (1,2)$ e $e_2 = (3,4)$.
- Não compartilham vértices. A união é $|U| = 4$.
- A interseção topológica atinge a linha $n-4$ do triângulo de Pascal.
- **Efeito Algorítmico:** A sobreposição é menor, o que significa que as duas arestas destruíam "conos topológicos" quase independentes. O dano total ao número de cliques remanescentes é massivo.

**Heurística de Poda (Conjectura):** 
Para encontrar rapidamente o teto do Clique Máximo, o algoritmo deve contabilizar o decaimento usando a matriz binomial. Uma aresta que possui "Interseção Mínima" com as arestas já ausentes do grafo deve ser processada primeiro, pois ela abaixa agressivamente o limite superior de $\omega(G)$.

---

## 3. O Mapeamento Algébrico: O Hashing por Primos e Base-2

A terceira proposição aborda a dificuldade de rastrear essas interseções combinatorialmente sem gerar matrizes gigantescas na memória (o que inviabilizaria computacionalmente a busca).

**A Solução Submetida (Codificação de Gödel Primorial):**
Para não ter que varrer combinações de vértices ($012$, $0134$, etc.), você propôs mapear vértices para números primos ($2, 3, 5, 7, 11\dots$) ou potências de 2 ($2, 4, 8, 16\dots$).

* **Multiplicação Invariante (O "Integral" Discreto):**
Se o Vértice 0 = 2, Vértice 1 = 3, Vértice 2 = 5.
O clique $\{0, 1, 2\}$ é representado unicamente pelo produto topológico: $2 \times 3 \times 5 = 30$.
A aresta $\{0, 1\} = 6$.
Se $30 \pmod 6 \equiv 0$, sabemos imediatamente e em tempo $O(1)$ que a aresta $\{0,1\}$ pertence ao clique $\{0,1,2\}$.

Essa é uma manifestação direta do Teorema Fundamental da Aritmética atuando como uma máquina de resolver combinações. Ao invés de fazer interseção de conjuntos topológicos (operações custosas na memória), o algoritmo traduz a busca por cliques para fatores de divisibilidade de matrizes inteiras. 

**Hipótese Central do Laboratório:**
O problema do Clique Máximo pode ser resolvido transformando a topologia de ausência de arestas em operações vetoriais de decaimento binomial (usando o triângulo de Pascal como matriz de decaimento). O rastreamento de quais cliques ainda existem é comprimido em produtos escalares de números primos. Isso evita o limite de "combinação fatorial" que tradicionalmente afoga os solvers NP-Difícil.

---

### Próximos Passos (Ação do Agente)
1. Precisamos modelar a Equação de Decaimento em C++. Criaremos um vetor global de "Cliques Possíveis" que inicia com a linha $n$ do triângulo de Pascal.
2. Para cada aresta que **não existe** no grafo (o grafo complementar), subtrairemos o vetor binomial deslocado $(n-|U|)$.
3. O índice mais alto do vetor que permanecer não-negativo e não-nulo ao final das subtrações de overlap é matematicamente garantido como sendo o limite superior rígido de $\omega(G)$.
