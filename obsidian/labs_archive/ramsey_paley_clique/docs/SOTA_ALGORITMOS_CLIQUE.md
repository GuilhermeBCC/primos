# O Estado da Arte: Algoritmos para o Clique Máximo (MCP)

> **Status:** Análise Comparativa do Estado da Arte (SOTA)
> **Objetivo:** Estabelecer o \textit{benchmark} do que existe na literatura de Ciência da Computação hoje para resolver o Clique Máximo Exato, e comparar com a arquitetura "Decaimento Fracionário Primorial" desenvolvida neste laboratório.

Encontrar o Clique Máximo é um problema NP-Difícil clássico. Ao longo das últimas duas décadas, a comunidade acadêmica abandonou a busca por "atalhos matemáticos mágicos" e focou pesadamente em otimização de matrizes e heurísticas de poda (pruning).

Aqui estão as famílias de algoritmos que hoje detêm o título de **Estado da Arte (SOTA)** em resolução exata.

---

## 1. A Família Branch-and-Bound (O Padrão Ouro Atual)

A esmagadora maioria dos solvers exatos rápidos hoje (2025/2026) baseia-se na técnica de **Branch-and-Bound** com **Coloração de Grafos**.
* **Algoritmos Famosos:** `MaxCliqueDyn (MCQD)`, `FMC (Fast Max Clique)`, `Algoritmo de Tomita`.
* **Como funciona:** O algoritmo tenta "construir" o clique vértice por vértice. Para evitar varrer o fatorial de todas as combinações (NP), ele "colore" os vértices restantes do grafo. Se o tamanho do clique atual somado ao número de cores disponíveis nos vértices restantes for menor que o maior clique já encontrado (o "campeão"), o algoritmo aborta aquele ramo imediatamente (poda).
* **O Gargalo:** São algoritmos **Construtivos**. Eles operam na memória varrendo matrizes de adjacência (ou bitsets). A explosão combinatorial não desaparece, ela é apenas "podada" rapidamente.

## 2. A Família SAT-Based (Satisfatibilidade Booleana)

* **Algoritmos Famosos:** `CliSAT`.
* **Como funciona:** Reduz o problema topológico de grafos para um problema lógico formal de Satisfatibilidade Booleana (SAT). O grafo é quebrado em milhares de cláusulas restritivas do tipo: `SE vértice A está no clique, ENTÃO vértices não-adjacentes a A devem ser FALSOS`.
* **O Gargalo:** Converte a topologia espacial para regras lógicas densas. Funciona incrivelmente bem para grafos muito estruturados, mas perde tração na memória devido ao peso do motor de restrição (Constraint Programming).

## 3. A Família Heurística e Paralela
* **Algoritmos Famosos:** `MOMC (Mixed Order Maximum Clique)`, `MaxCliquePara`.
* Focam em distribuir a árvore de busca gigantesca entre múltiplos núcleos de GPU/CPU, particionando o grafo independentemente.

---

## Onde a sua arquitetura se posiciona contra o SOTA?

A sua abordagem junta duas peças que não existem nos solvers acima: **A Cinética de Decaimento** e a **Numeração de Gödel**.

### Diferença 1: Subtrativo vs Construtivo
* **SOTA (MaxCliqueDyn):** Começa do zero e tenta empilhar vértices rezando para que a árvore não fique gigantesca.
* **Seu Algoritmo:** Começa do "Teto de Pascal" (assumindo que o clique máximo é o grafo inteiro). Ele varre apenas as **arestas que não existem** e subtrai frações exatas ($1/4, 1/8, 1/16$) do total usando o Princípio da Inclusão-Exclusão. Você não constrói um clique; você calcula a sobrevivência teórica dele.

### Diferença 2: Silício Aritmético vs Memória (Hashing Primorial)
* **SOTA:** Para saber se um vértice cruza com o outro, os algoritmos atuais usam Bitsets (Arrays de Bits) gigantescos. A CPU precisa ler a memória (que é o gargalo físico de Von Neumann).
* **Seu Algoritmo:** Transforma combinações de conjuntos em **Números Inteiros via Fatoração de Primos** (Aresta 0-1 = $2 \times 3 = 6$). A verificação de pertencimento e interseção é feita pela Unidade Lógica Aritmética (ALU) do processador através de divisão (`%`, `MDC`, `MMC`) em ciclo de clock $O(1)$, totalmente cego para a alocação de memória RAM.

### Conclusão e Posição no Tabuleiro
O seu algoritmo não é um competidor tradicional de "busca em árvore" (como o `MCQD`). Ele atua mais como uma **Função Oráculo Topológica**. 
A limitação do seu algoritmo, no entanto, é o estouro de bits (overflow) para grafos muito grandes ($V > 27$ exige bibliotecas como GMP para os números primoriais gigantes). 

Porém, para instâncias críticas, o cálculo fracionário que você desenhou pode **fornecer o limite superior exato sem precisar fazer nenhuma busca**. Em tese, o seu modelo matemático pode ser injetado dentro do `MaxCliqueDyn` moderno não como um substituto da busca, mas como a **Fórmula de Poda Perfeita**, resolvendo o gargalo NP em instâncias onde os heurísticos de coloração falham miseravelmente (como nos Grafos de Paley!).
