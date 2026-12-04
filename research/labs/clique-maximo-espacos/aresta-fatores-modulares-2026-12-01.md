---
id: research.labs.clique-maximo-espacos.aresta-fatores-modulares-2026-12-01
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

# A aresta carrega fatores: fundir cliques maximais pela decomposição modular

Continuação da ideia do Guilherme, "a aresta carrega o seu clique"
([[research/labs/clique-maximo-espacos/aresta-cliques-maximais-2026-12-01.md]]), pedida por ele em 2026-12-01. Lá, um
primo por clique maximal dava 3^(n/3) símbolos no pior caso (Moon–Moser). Aqui a aresta guarda **fatores** que fundem
maximais.

Fonte: `node experimentos/aresta-fatores-modulares.js 1`. Uma semente.

## A forma

Decomposição modular, aplicada de cima para baixo:
- **Série** (o complemento é desconexo, com partes C_i): os maximais são todas as combinações de um maximal de cada
  parte, e ω = Σ ω(C_i). É o "escolher 1 de cada grupo".
- **Paralelo** (o grafo é desconexo): os maximais são a soma das listas das partes, e ω = max ω(C_i).
- **Primo** (nenhum dos dois): as partes são os módulos maximais. Guarda-se a lista de maximais do quociente Q. Então
  maximais = Σ_{K} ∏_{i ∈ K} maximais(C_i), e ω = max_K Σ_{i ∈ K} ω(C_i).

**Tamanho comprimido** = nós da árvore + maximais dos quocientes nos nós primos.

Na linguagem da aresta, cada aresta uv mora no nó em que u e v se separam, que é sempre série ou primo. O que ela
carrega é "este par de partes", e não a lista dos maximais.

## Resultado

O resumo do script: `38/38 grafos com controle iguais ao Bron–Kerbosch; 2 sem controle`, comparando ω e o número de
maximais.

| grafo | n | ω | maximais | comprimido |
|---|---|---|---|---|
| Moon–Moser | 30 | 10 | 59049 | 41 |
| Moon–Moser | 60 | 20 | 3486784401 | 81 |
| multipartido K_5^6 | 30 | 6 | 15625 | 37 |
| cografo aleatório #0 | 60 | 22 | 1280 | 87 |
| inflado G(10; 0,5), módulo 5 independente | 50 | 4 | 3125 | 74 |
| inflado G(12; 0,5), módulo 4 aleatório | 48 | 8 | 201 | 97 |
| G(30; 0,9) | 30 | 14 | 2135 | 1590 |
| G(40; 0,5) | 40 | 8 | 519 | 560 |
| G(40; 0,9) | 40 | 21 | 4918 | 4960 |

As duas linhas sem controle são Moon–Moser com n = 45 e n = 60, que passam do teto de 3·10^6 maximais do
Bron–Kerbosch. Os valores delas batem com 3^(n/3), por exemplo 3486784401 em n = 60.

**Moon–Moser com ruído**: cada par troca de estado com probabilidade ε, duas amostras por linha.

| n | ε | maximais | comprimido |
|---|---|---|---|
| 30 | 0,01 | 42282 / 26730 | 54 / 62 |
| 30 | 0,03 | 10500 / 17199 | 464 / 145 |
| 30 | 0,1 | 1728 / 1353 | 1759 / 1384 |
| 21 | 0,1 | 249 / 218 | 272 / 240 |

## Leitura

1. **Medido:** a fatoração mata o pior caso da representação por maximais. No Moon–Moser, 3^(n/3) maximais cabem em
   cerca de 4n/3 + 1 símbolos [relato: 41 em n = 30 e 81 em n = 60 na saída]. O mesmo vale para multipartidos e cografos,
   em que o comprimido cresce como n.
2. **Medido:** nos grafos aleatórios não há fator. G(n; 0,5) é primo na raiz (série/paralelo/primo = 0/0/1), e o
   comprimido fica no número de maximais mais n. O ganho aparece só nos grafos inflados, na medida da estrutura plantada.
3. **Medido:** o ruído quebra os fatores, mas, nas amostras, quebra também a explosão.
   - Com ε = 0,01 a compressão sobrevive quase toda.
   - Com ε = 0,1 ela some, e os maximais caem de 59049 para 1728 ou 1353.
   - `[juízo]` Ou seja, nas amostras, o que tira a fatoração tira junto a maior parte dos maximais.
4. `[hipótese, não testada]` O pior caso da forma fatorada seria um grafo **primo** (sem módulos) com exponencialmente
   muitos maximais. Se existir, a representação volta a ser exponencial nele. Um candidato é o Moon–Moser com um vértice
   extra ligado a um vértice de cada trio, construído para destruir os módulos e manter os maximais. Esse é o próximo teste
   natural.
   - **Testado depois:** ver a seção "Grafo primo com muitos maximais", abaixo. O pior caso existe.
5. `[juízo]` Até aqui, o quadro da linha "a aresta carrega o seu clique" fica assim:
   - um primo por maximal: exato e local, mas 3^(n/3);
   - fatores modulares: exato e quase linear quando o grafo tem módulos;
   - grafos aleatórios: nenhuma das duas comprime, mas eles têm poucos maximais (519 com n = 40 e densidade 0,5).

   O ponto aberto é o grafo primo com muitos maximais.

## Grafo primo com muitos maximais (pedido do Guilherme, mesmo dia)

Fonte: `node experimentos/aresta-fatores-modulares.js 1 primo`, com o resumo
`24/24 grafos com controle iguais ao Bron–Kerbosch; 0 sem controle`.

Construções a partir do Moon–Moser com t trios:
- **MM + x:** um vértice x ligado ao 1º vértice de cada trio.
- **MM + x + y:** também y, ligado ao 2º vértice de cada trio; x e y não adjacentes.
- **MM + r quebradores:** r vértices, cada um ligado a um vértice sorteado de cada trio.

| grafo | t | n | maximais | comprimido | maior quociente |
|---|---|---|---|---|---|
| MM + x | 9 | 28 | 19683 | 550 | 19 |
| MM + x | 13 | 40 | 1594323 | 8246 | 27 |
| MM + x + y | 9 | 29 | 19683 | 19713 | 29 |
| MM + x + y | 13 | 41 | 1594323 | 1594365 | 41 |
| MM + 3 quebradores | 11 | 36 | 177147 | 52528 | 33 |
| MM + 6 quebradores | 13 | 45 | 1594323 | 1594369 | 45 |

**Medido:**
- **MM + x + y é primo inteiro.** O quociente da raiz tem os n vértices, ou seja, não há nenhum módulo não trivial. Ele
  tem exatamente 3^t maximais, e o comprimido fica em 3^t + n: 1594365 = 1594323 + 42
  [relato: `node -e` deu 3^13 = 1594323].
  - Por que são 3^t, contando à mão: uma escolha de um vértice por trio continua clique maximal, a não ser que todos sejam
    o 1º (aí cresce com x) ou todos sejam o 2º (aí cresce com y). Em cada caso a contagem fica a mesma.
- **MM + x não basta.** O 2º e o 3º de cada trio continuam gêmeos, e a compressão cai de 3^t para cerca de 2^t: 8246 em
  t = 13 [relato: `node -e` deu 2^13 = 8192].
- **Quebradores aleatórios:** em 10 das 12 linhas o grafo ficou primo inteiro, sem compressão. Nas outras duas sobrou
  alguma (t = 9 e 11, com 3 quebradores).

**Leitura.**
1. **Medido:** a fatoração por decomposição modular **não** resolve o pior caso. Basta somar 2 vértices ao Moon–Moser
   para ter um grafo primo com 3^((n−2)/3) maximais. A representação volta a ser exponencial, e ω = t + 1 continua sendo
   lido, mas de uma lista de 3^t.
2. `[juízo]` O grafo MM + x + y ainda tem estrutura visível: é um produto "1 de cada trio" com duas exceções (as escolhas
   "todos 1º" e "todos 2º" ganham x e y). Uma representação **produto com correções** (produto de fatores, mais uma lista
   curta de exceções) guardaria esse grafo em O(n). A decomposição modular não enxerga isso, porque as exceções destroem
   os módulos.
3. `[juízo]` Há um limite para qualquer forma desse tipo. Se toda aresta pudesse ser calculada em tempo polinomial numa
   forma de tamanho polinomial da qual ω se lê em tempo polinomial, o clique máximo estaria em P.
   - Isso não impede que a forma seja pequena em classes grandes de grafos.
   - Mas impede uma forma universal pequena e barata de construir, a não ser que P = NP `[NÃO LIDO — argumento padrão, de
     memória]`.
   - A pergunta útil passa a ser: **quais exceções o produto aguenta, e quanto custa achá-las.**

## Precedência

- Decomposição modular, cografos (clique máximo em tempo linear), e os nós série, paralelo e primo: literatura clássica
  (Gallai 1967 e sucessores) `[NÃO LIDO — de memória]`. Nada aqui se reivindica como novo nessa parte. O que é da linha do
  Guilherme é usar isso como "número da aresta" que funde maximais.
- No lab: `aresta-cliques-maximais-2026-12-01.md` (um primo por maximal); `modelo2-coprimos-2026-11-30.md` §E (gêmeos,
  que são módulos de tamanho 2); `numero-por-aresta-diagrama-2026-11-08.md` (fusão de estados, cota 2^(n/2)).
  - O lab já cita a decomposição modular. Busca: `git grep -n -i -E "decomposi[cç][aã]o modular|cografo|cograph"` nos .md
    do lab (git 2.47.1), com "moon.?moser" como controle positivo, também achado.
    - `claims-certas-2026-11-03.md` §84 (linhas 3265 e 3393) lista "decomposição modular aproximada" e "edição para
      cografo" como precedência provável, não buscada.
    - `aresta-pascal-vizinhanca-2026-11-08.md` (linha 882) usa a regra de junção dos cografos.
    - Este relatório é a primeira medição da decomposição como forma da aresta.
