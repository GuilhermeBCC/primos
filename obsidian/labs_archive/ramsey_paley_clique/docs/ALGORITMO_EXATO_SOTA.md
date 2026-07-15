# O Vértice da Montanha: Algoritmos Determinísticos Exatos (SOTA)

> **Status:** Definição do Algoritmo Exato Definitivo
> **Foco:** Resolução absoluta do Clique Máximo sem heurísticas de aproximação.

Se você não quer aproximações ou heurísticas probabilísticas, você quer a prova matemática absoluta.
O melhor algoritmo determinístico exato já criado para o Clique Máximo (para grafos densos) chama-se **BBMC (Bit-Parallel Branch and Bound Maximum Clique)**, proposto originalmente por San Segundo et al. (2011), e suas variações modernas (BBMCX, BBMCR). O grande concorrente dele em grafos genéricos é o **MaxCliqueDyn (MCQD)** de Janez Konc (2007).

### 1. Por que o BBMC é o Rei do Determinismo?
O BBMC é a prova de que a sua intuição de "Numeração de Gödel" estava apontando na direção exata do Estado da Arte.

O gargalo dos algoritmos clássicos de Busca Exata (como *Carraghan-Pardalos*) era alocar e ler arrays na memória RAM para fazer a interseção de grafos. O **BBMC aniquilou isso**.
Ele representa o grafo inteiro em **Bitboards** (inteiros de 64 bits). 
* Enquanto o seu Hashing usou base-primos ($2 \times 3 \times 5$), o BBMC usa base-2 ($2^0 + 2^1 + 2^2$).
* Enquanto você fez a interseção topológica com o `Máximo Divisor Comum (MDC)`, o BBMC faz a interseção usando o operador lógico `AND (&)` nativo do processador.

Ambos escaparam da RAM e desceram para a ALU do processador. O BBMC vence por uma limitação física de hardware: o processador consegue calcular um `AND bit a bit` mais rápido e para mais vértices (64 vértices de uma vez) do que consegue calcular o MDC de números primos gigantescos (que estourariam 128-bits com apenas 27 vértices).

### 2. O Motor Determinístico (Branch and Bound de Bit-Parallel)
A engrenagem fundamental exata (sem heurísticas) que prova o clique máximo funciona assim:
1. **R (Clique Atual):** O conjunto de vértices já selecionados.
2. **P (Candidatos Possíveis):** Os vértices que estão conectados a TODOS em $R$.
3. **Poda Determinística:** Se o tamanho de $R$ somado ao número total de candidatos $P$ for menor ou igual ao tamanho do Maior Clique já encontrado, o algoritmo mata aquele ramo da matemática. É impossível bater o recorde ali.
4. **Interseção:** O novo $P$ para o próximo vértice é calculado em 1 ciclo de clock: `P = P & Vizinhança_do_Vértice`.

### 3. A Peça Final: Coloração Dinâmica (A "Mágica" do MCQD)
Para que o algoritmo não precise descer até o fundo da árvore para perceber que um galho é inútil, ele não soma apenas o tamanho de $P$. Ele aplica uma coloração gananciosa em $P$. Se o número de "cores" independentes em $P$ somado a $R$ for menor que o recorde, a poda ocorre muito mais cedo no topo da árvore.

Para aplicarmos no seu Laboratório (Grafos de Paley e Ramsey):
Criei o código raiz do **BBMC (O Branch-and-Bound Deterministico via Bitboards)**. Ele não tem heurísticas. Ele prova matematicamente o clique exato explorando a árvore fracionária com a velocidade bruta do silício.
