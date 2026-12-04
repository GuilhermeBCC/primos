---
id: research.labs.clique-maximo-espacos.modelo2-omega-inteiros-2026-12-01
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-01
atualizado_em: 2026-12-01
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Clique máximo no modelo 2 com os inteiros 1..N

Pedido do Guilherme (2026-12-01): testar no modelo 2 com os inteiros 1..N a hipótese 6 de
[[research/labs/clique-maximo-espacos/equacoes-transpostas-2026-12-01.md]]: "a aritmética só ajuda se os números tiverem
relações próprias, além das que o grafo impõe". No modelo 1 com primos sorteados ela não ajudou.

**Grafo.** Os vértices formam um conjunto S ⊂ {1..N}, e há aresta quando mdc = 1. Um clique é um conjunto de números dois a
dois coprimos.

Fonte: `node experimentos/modelo2-omega-inteiros.js 1` (tabela geral) e `node experimentos/modelo2-omega-inteiros.js 1 pares`
(família adversária). Os tempos são de uma rodada.

## Os dois algoritmos exatos

- **ARIT**, que usa os números. Fato: todo v ≤ N tem no máximo um fator primo > √N, porque dois deles dariam produto > N.
  Então cada número vira um par (conjunto dos seus primos ≤ √N, primo grande ou nenhum).
  - Números com o mesmo primo grande formam um grupo, e no máximo um deles entra no clique.
  - Uma programação dinâmica sobre as 2^k máscaras, com k = π(√N), guarda o maior clique para cada conjunto de primos
    pequenos usados.
  - O custo é cerca de |S| · 2^k e não depende da forma do grafo. É a versão "máximo" do contador da seção F de
    [[research/labs/clique-maximo-espacos/modelo2-coprimos-2026-11-30.md]].
- **GRAFO**, que usa só a adjacência: MCQ em bitset, uma ramificação e poda com cota de cores gulosa.

## Resultado

A tabela geral resume: `20/20 linhas com ω aritmético = ω do grafo (e = π(N)+1 na família cheio, ⌊k/2⌋ na família pares)`.

Famílias:
- **cheio:** S = {1..N};
- **q:** cada inteiro entra com probabilidade q;
- **suave:** só os números sem primo > √N;
- **pares:** S = {p·q : p < q primos ≤ √N}.

| família | N | \|S\| | k | ω | ops ARIT | ms ARIT | nós MCQ | ms MCQ |
|---|---|---|---|---|---|---|---|---|
| cheio | 1000 | 1000 | 11 | 169 | 1818624 | 8.8 | 169 | 79.4 |
| cheio | 3000 | 3000 | 16 | 431 | 169541632 | 612.2 | 431 | 1004.8 |
| q=0.5 | 3000 | 1577 | 16 | 222 | 94109696 | 301.6 | 222 | 181.4 |
| q=0.2 | 3000 | 595 | 16 | 97 | 37355520 | 128.9 | 98 | 29.0 |
| suave | 3000 | 1188 | 16 | 17 | 77791232 | 308.8 | 17 | 48.2 |

**Famílias naturais.** O MCQ resolve com ω ou ω + 1 nós em todas as 16 linhas das famílias cheio, q e suave. Ou seja,
praticamente não ramifica. Na família cheio, ω = π(N) + 1 ({1} mais os primos).

`[juízo]` A cota de cores gulosa recupera a partição "mesmo menor primo", e cada classe dessa partição é um conjunto
independente. Nesses grafos o grafo sozinho já é fácil, e a aritmética não ganha: o MCQ foi mais rápido em 3 das 4 linhas
com N = 3000.

**Família adversária `pares`.** Aqui a cota de cores é frouxa. Os números p·q são as arestas de K_k, e coprimos significa
arestas disjuntas. Então um clique é um emparelhamento de K_k, ω = ⌊k/2⌋, e a coloração precisa de cerca de k cores.

| N | \|S\| | k | ω | ops ARIT | ms ARIT | nós MCQ | ms MCQ |
|---|---|---|---|---|---|---|---|
| 1000 | 55 | 11 | 5 | 112640 | 2.7 | 2651 | 5.9 |
| 1900 | 91 | 14 | 7 | 1490944 | 6.5 | 48999 | 45.5 |
| 2400 | 105 | 15 | 7 | 3440640 | 18.3 | 537611 | 329.6 |
| 3000 | 120 | 16 | 8 | 7864320 | 25.6 | 852727 | 665.8 |
| 3500 | 136 | 17 | 8 | 17825792 | 70.0 | 9651126 | 7598.0 |
| 4000 | 153 | 18 | 9 | 40108032 | 166.8 | 16350743 | 16950.1 |

As operações de ARIT seguem |S| · 2^k. Os nós do MCQ crescem bem mais rápido: com N = 4000 a diferença em tempo passa de
100 vezes [relato: 16950,1 ms contra 166,8 ms na última linha].

**Nota de reexecução.** O controle ω = ⌊k/2⌋ da família `pares` não tinha entrado no script na primeira rodada: a
substituição de texto não casou, embora o resumo o anunciasse. Foi consertado. Na reexecução
(`node experimentos/modelo2-omega-inteiros.js 1 pares`), o script confere 7/7 com o mesmo ω e o mesmo número de nós. Os
tempos variam entre rodadas: o MCQ em N = 4000 deu 7875,9 ms na reexecução, contra 16950,1 ms na primeira. Por isso os
tempos de uma rodada valem como ordem de grandeza, e a medida estável são os nós e as operações.

## Três primos por número

Fonte: `node experimentos/modelo2-omega-inteiros.js 1 triplos`, com o resumo `8/8 linhas com ω aritmético = ω do grafo`.

Famílias:
- **triplos:** S = {p·q·r : p < q < r primos ≤ √N, p·q·r ≤ N}, livres de quadrado;
- **triplos-livre:** S = {p·q·r ≤ N}, em que r pode passar de √N.

Um clique é um empacotamento de triplos disjuntos, que era o caso suspeito de ser difícil.

| família | N | \|S\| | ω | cota menor primo | ops ARIT | ms ARIT | nós MCQ | ms MCQ |
|---|---|---|---|---|---|---|---|---|
| triplos | 1000 | 70 | 3 | 3 | 143360 | 1.8 | 44 | 1.9 |
| triplos | 2000 | 143 | 4 | 4 | 2342912 | 5.4 | 428 | 1.6 |
| triplos | 3000 | 215 | 4 | 5 | 14090240 | 35.2 | 3661 | 8.5 |
| triplos | 4000 | 292 | 5 | 5 | 76546048 | 148.3 | 16154 | 25.4 |
| triplos-livre | 4000 | 667 | 5 | 5 | 174850048 | 256.4 | 33020 | 132.1 |

- Em tempo, o MCQ foi mais rápido que ARIT em 6 das 8 linhas. Nas 2 de N = 1000, ARIT ganhou por pouco: 1,8 contra 1,9 ms e
  1,3 contra 4,0 ms. A partir de N = 2000, o MCQ ganhou em todas.
- Em N = 4000, o MCQ precisou de 16154 nós em `triplos`, contra 16350743 em `pares`.
- A cota "menor primo" (quantos menores primos distintos há em S) foi igual a ω em 6 das 8 linhas e passou por 1 nas
  outras 2.

**Por que três primos ficou mais fácil (prova curta).**
- Num clique, os números são dois a dois coprimos, então os seus menores primos são distintos. Logo ω ≤ (número de menores
  primos distintos em S) + [1 ∈ S].
- Se v = p·q·r ≤ N com p < q < r, então p³ < N, logo p < N^(1/3).
- Juntando: ω ≤ π(N^(1/3)) + 1 em qualquer família com três fatores.
- Em geral, com j fatores primos distintos por número, ω ≤ π(N^(1/j)) + 1.
- Para N = 4000, N^(1/3) < 16, e os primos abaixo disso são 2, 3, 5, 7, 11 e 13. Por isso ω = 5 e a cota é 5.

## Famílias mistas de pares e triplos

Fonte: `node experimentos/modelo2-omega-inteiros.js 1 mistas`, com o resumo `12/12 linhas com ω aritmético = ω do grafo`.

Todas as famílias usam primos ≤ √N e números livres de quadrado:
- **mix:** pares ∪ triplos;
- **mix-meio:** cada número de mix entra com probabilidade 0,5;
- **mix-grandes:** pares só com primos > N^(1/3), unidos a todos os triplos. A ideia era deixar os pares fora do alcance da
  cota "menor primo".

O controle extra confere que, em mix e mix-grandes, ω ≥ ⌊(primos usados pelos pares)/2⌋, o "piso dos pares".

| família | N | \|S\| | ω | piso dos pares | cota menor primo | nós MCQ | ms MCQ | ms ARIT |
|---|---|---|---|---|---|---|---|---|
| mix | 1000 | 125 | 5 | 5 | 10 | 2660 | 6.7 | 2.3 |
| mix | 3000 | 335 | 8 | 8 | 15 | 928792 | 1161.6 | 59.1 |
| mix | 4000 | 445 | 9 | 9 | 17 | 18168686 | 25222.2 | 267.5 |
| mix-meio | 4000 | 228 | 9 | 9 | 15 | 104134 | 179.4 | 153.0 |
| mix-grandes | 3000 | 260 | 7 | 5 | 14 | 74701 | 103.7 | 46.5 |
| mix-grandes | 4000 | 358 | 8 | 6 | 16 | 1582035 | 2567.1 | 219.6 |

- **A mistura não cria uma família qualitativamente pior.** Em N = 4000, mix pediu 18168686 nós ao MCQ, contra 16350743
  em `pares` sozinha: uma razão de 1,111 [relato: `node -e` com as duas contagens].
- Em mix, ω foi igual ao piso dos pares nos 4 valores de N. Os triplos só acrescentam vértices, não aumentam o clique.
- mix-meio e mix-grandes ficaram mais fáceis que `pares`: 104134 e 1582035 nós em N = 4000.
- Em mix-grandes, ω passa do piso dos pares por 1 ou 2. Os triplos ocupam os primos pequenos que os pares deixaram
  livres.
- ARIT continua com custo cerca de |S| · 2^k em todas as linhas. Em tempo, ganha do MCQ em mix e mix-grandes a partir de
  N = 2000. Em mix-meio, o MCQ ganha em N = 3000 (18,5 contra 33,9 ms) e perde por pouco em N = 4000 (179,4 contra
  153,0 ms).

## Leitura

1. **Medido:** no modelo 2 com inteiros, a aritmética dá um algoritmo exato com custo |S| · 2^{π(√N)}, que é
   subexponencial em N. Esse custo não depende da forma do grafo. A hipótese do Guilherme se confirma nesse sentido: aqui
   os números trazem informação que um grafo qualquer não traz.
2. `[juízo]` **Que informação é essa, em linguagem de grafo.** Cada primo p ≤ √N define um conjunto independente, os
   múltiplos de p. Esses k conjuntos, mais os grupos dos primos grandes (que são disjuntos), cobrem todas as não-arestas.
   Com uma cobertura assim de tamanho k, ω sai em n · 2^k por qualquer grafo, sem aritmética. Os inteiros entregam essa
   cobertura de graça, com k = π(√N). Num grafo arbitrário (modelo 1, ou modelo 2 com cobertura gulosa), achar a menor
   cobertura já é difícil, e ela costuma ser grande. Por isso a transposição não ajudou em
   [[research/labs/clique-maximo-espacos/equacoes-transpostas-2026-12-01.md]].
3. **Medido, com ressalva:** na família `pares`, ARIT ganha do MCQ por mais de 100 vezes em N = 4000. Mas essa família é
   emparelhamento, que se resolve em tempo polinomial (Edmonds) `[NÃO LIDO — de memória]`. A família mostra que o MCQ é
   fraco ali, não que o problema seja difícil.
4. **Hipótese testada e refutada nos inteiros ≤ N:** "com três primos pequenos por número, vira empacotamento de conjuntos
   e fica difícil".
   - Em geral, empacotamento de triplos é NP-difícil `[NÃO LIDO — de memória]`.
   - Mas a condição p·q·r ≤ N força o menor primo abaixo de N^(1/3), e isso esmaga ω: ω ≤ π(N^(1/3)) + 1.
   - Medido: o MCQ resolveu as 8 linhas com no máximo 33020 nós.
5. `[juízo]` **Nos inteiros, há uma troca entre dois fatores.**
   - Para o MCQ sofrer, é preciso um ω grande e, ao mesmo tempo, uma cota de cores frouxa.
   - Mais primos por número afrouxam a cota de cores, mas diminuem ω na mesma medida (ω ≤ π(N^(1/j)) + 1).
   - Das famílias medidas, a pior para o MCQ é `pares` (j = 2). Lá ω ≈ π(√N)/2, e a cota "menor primo" chega a cerca de
     o dobro: 17 contra ω = 9 em N = 4000 [relato: coluna "menor primo" da reexecução de pares].
   - Famílias mistas de pares e triplos foram medidas depois (seção "Famílias mistas"). A pior delas custou ao MCQ cerca de
     11% a mais de nós que `pares` sozinha, e ω veio inteiro dos pares.
   - `[hipótese, não testada]` Isso sugere um algoritmo exato para qualquer S ⊂ {1..N}, contando os primos grandes também.
     - Os números com 3 ou mais primos entram no clique no máximo π(N^(1/3)) vezes, porque cada um gasta um primo
       < N^(1/3).
     - Enumera-se essa parte e resolve-se o resto como emparelhamento máximo sobre os primos. Números com 2 primos
       viram arestas; números com 1 primo viram arestas para um vértice auxiliar.
     - O custo seria cerca de n^{π(N^(1/3))} · poli(n).
     - Não foi implementado, e não se sabe se ganha de |S| · 2^{π(√N)} nos N alcançáveis.
     - **Medido depois** em [[research/labs/clique-maximo-espacos/modelo2-emparelhamento-2026-12-01.md]]. Com poucos
       primos por número, um só emparelhamento resolve, até N = 30000. Com muitos, a cota relaxada fica frouxa e o método
       perde para ARIT e para o MCQ.
6. **Limites:** N ≤ 4000, porque 2^k cresce e k = 18 já dá 262144 máscaras. Uma semente para as famílias aleatórias. Uma
   rodada de tempo por linha.

## Precedência

- "O maior conjunto dois a dois coprimo em {1..N} tem π(N) + 1 elementos", e a separação entre parte suave e primo grande
  no estudo de conjuntos coprimos (Erdős; Ahlswede–Khachatrian): `[NÃO LIDO — de memória]`.
- Clique ou conjunto independente parametrizado pelo tamanho de uma cobertura por cliques (programação dinâmica em 2^k):
  técnica clássica de parametrização `[NÃO LIDO — de memória]`. A leitura 2 deve ser conferida contra a literatura antes de
  sair do lab.
- No lab: o contador por máscara com corte em √N (contagem, não máximo) é a seção F de `modelo2-coprimos-2026-11-30.md`,
  script `modelo2-gemeos-raiz.js`. O MCQ com cota de cores é a base de `claims-certas`.
- Durante o trabalho, dois defeitos do script foram corrigidos antes de qualquer número ser registrado:
  - o laço da coloração comparava com o número de palavras do bitset, e não com o de vértices, e travava;
  - `Math.max(...f)` estourava a pilha com 2^17 posições.
