---
id: research.labs.clique-maximo-espacos.cobertura-melhor-2026-12-01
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

# Fechando as classes indecididas: cobertura melhor e piso por pares que se excluem

Pedido do Guilherme (2026-12-01): fechar as classes indecididas de
[[research/labs/clique-maximo-espacos/classes-primos-pequenos-2026-12-01.md]], começando pela união de cliques. Uma classe
é indecidida quando o piso por contagem é pequeno e a heurística dá muitos primos pequenos.

Fonte: `node experimentos/cobertura-melhor.js 1` (Node v26.7.0, `node --version`). Os grafos são os mesmos do relatório
anterior: mesma ordem de geração e mesma semente, com as classes importadas de `classes-primos-pequenos.js`. Conferência
dos α, em três partes:
- a coluna α da saída bate com a tabela de `classes-primos-pequenos-2026-12-01.md` nas 6 classes que ela lista em n ≈ 48
  (união 12, intervalo 13, pares de K_k 9, co-bipartido 2, grade 25, aleatório 7);
- bate com as linhas da união de cliques em n = 16 e n = 32 (α 4 e 8) de uma nova execução de
  `node experimentos/classes-primos-pequenos.js 1`, interrompida por lentidão da máquina;
- a revisão comparou as duas execuções de `cobertura-melhor.js` e encontrou os 36 α iguais.

A coluna "antes" também bate com os k_pequeno daquele relatório.

**Reprodutibilidade.** O argumento `1` é a semente das classes importadas. Os sorteios próprios deste script (colorações
aleatórias, amostras, arranjo) usam a semente fixa `7919`, e o embaralhamento por `sort(() => rnd2() − 0.5)` depende do
motor de ordenação do Node, por isso a versão vai declarada acima.

Para importar sem mudar nada, os pontos de entrada de `classes-primos-pequenos.js` e de `modelo2-emparelhamento.js` foram
envolvidos em `require.main === module`. Na hora, as saídas dos dois foram comparadas com `cmp` contra a saída gravada antes
da mudança, e ficaram idênticas (no segundo, pelo modo `pequeno`). Os scripts não estão no Git (`git status --short` os
lista como `??`), então essa comparação não se refaz hoje. O que se refaz é a coerência com os relatórios deles: a revisão
reexecutou os dois e obteve 45/45 e "150/150", como registrado.

## O que mudou nas duas pontas

- **Cima (heurística melhor).**
  - Testa 8 colorações: DSATUR, "maiores primeiro" e 6 gulosas em ordem aleatória.
  - Em cada uma, a cobertura pequena é escolhida como cobertura de conjuntos: a cada rodada, o candidato que cobre mais pares
    pendentes, entre extensões a partir de até 80 pares.
  - No fim, tira os conjuntos redundantes e fica com a melhor coloração.
- **Baixo (piso por pares que se excluem).**
  - F é uma família de não-arestas duas a duas incompatíveis: nenhum conjunto independente contém duas delas. Para pares
    {a,b} e {c,d}, incompatível quer dizer que há aresta dentro de {a,b,c,d}. Isso inclui pares com vértice comum: {a,b}
    e {a,c} são incompatíveis se e só se bc é aresta.
  - Seja H o grafo nos vértices originais cujas arestas são os pares de F, e ν(F) o maior emparelhamento de H.
  - Um par de F é coberto pela coloração quando os dois extremos têm a mesma cor. Cada classe de cor é um conjunto
    independente, então cobre no máximo um par de F. Classes distintas são disjuntas, então dois pares de F cobertos por
    classes distintas não têm vértice comum. Logo os pares de F cobertos pela coloração formam um emparelhamento de H, e são
    no máximo ν(F).
  - Os outros, pelo menos |F| − ν(F), precisam de primos pequenos. Cada primo pequeno marca um conjunto independente, que
    também cobre no máximo um par de F. Então são primos distintos, e k_pequeno ≥ |F| − ν(F), com ν exato por Edmonds.
  - F é escolhido de forma gulosa; qualquer F dá um piso válido.
  - O piso usado é o maior entre este e o de contagem.
  - **Teste independente (revisão).** Força bruta sobre todas as colorações próprias e todas as coberturas, em 300 grafos
    aleatórios com n = 5..8: 0 violações do piso, e o piso foi justo em 251/300 [relato: script `brute.js` do revisor, fora
    do repositório, com teto de 200000 estados na busca da cobertura].

**Escopo.** Os dois pisos são cotas de baixo para k_pequeno **na codificação A1**, valendo para qualquer coloração e
qualquer cobertura. Não são cotas para qualquer codificação no modelo 2. Para essa, o mesmo F dá outra coisa: o total de
primos é pelo menos |F|, porque cada primo marca um conjunto independente. Mas isso conta também os primos grandes e não
mede o custo da programação dinâmica.

**Correção.** O script resume
`36/36 casos com codificação exata, ω DP = BK (quando k_peq ≤ 22) e piso ≤ cima; 7/36 com piso = cima (valor exato fechado)`.
A codificação exata e piso ≤ cima valem nos 36 casos. ω DP = BK só foi conferido onde k_peq ≤ 22, isto é, nas linhas com
valor na coluna "ω DP" da saída.

## Resultado

Intervalo piso..cima por classe. A coluna "antes" é a cota de cima do relatório anterior (`classes-primos-pequenos.js`).

| classe | n ≈ 16 | n ≈ 32 | n ≈ 48 | antes (n ≈ 48) |
|---|---|---|---|---|
| união de cliques (tamanho 4) | **12..12** | 12..25 | 12..30 | 42 |
| cografo | **15..15** | 16..20 | **77..77** | 77 |
| intervalo | 6..9 | 13..22 | 52..55 | 57 |
| split | 6..8 | 10..15 | 21..24 | 24 |
| limiar | 5..9 | 6..12 | 14..24 | 24 |
| co-intervalo | **3..3** | 9..12 | 9..16 | 16 |
| bipartido | 2..7 | 2..17 | 2..31 | 33 |
| grade | 2..7 | 2..12 | 2..15 | 15 |
| aleatório p = 0,1 | 2..5 | 2..12 | 3..20 | 22 |
| aleatório p = 0,5 (referência) | 12..15 | 30..43 | 36..81 | 93 |
| co-bipartido (referência) | **22..22** | **115..115** | **238..238** | 238 |
| pares de K_k (referência) | 3..5 | 4..7 | 5..9 | 9 |

**União de t cliques de tamanho 4, construção explícita.**
- Cada conjunto independente pega um vértice por clique, isto é, uma função f: [t] → [4].
- As 4 funções constantes são as cores, com os primos grandes.
- Os primos pequenos formam um arranjo de cobertura de força 2, construído de forma gulosa linha a linha (60 tentativas
  aleatórias por linha).
- "exata" é `exata(n, A, V)`, que testa todos os pares de vértices (mdc = 1 ⟺ aresta).
- O piso é calculado só em t = 4, como |F| − ν = 16 − 4, e herdado pelos t maiores. k_pequeno mínimo é monótono em
  subgrafo induzido: restringir a coloração e os conjuntos independentes de G a um subgrafo induzido dá uma codificação A1
  dele com o mesmo número de primos pequenos ou menos. A união de 4 cliques é subgrafo induzido da união de t ≥ 4. O piso
  constante é, portanto, limite do método, não propriedade da classe.

| t | n | piso (de t = 4) | primos pequenos (construção) | por vértice | exata |
|---|---|---|---|---|---|
| 4 | 16 | 12 | 12 | 0.75 | sim |
| 8 | 32 | 12 | 23 | 0.72 | sim |
| 12 | 48 | 12 | 32 | 0.67 | sim |
| 24 | 96 | 12 | 42 | 0.44 | sim |
| 48 | 192 | 12 | 63 | 0.33 | sim |
| 96 | 384 | 12 | 97 | 0.25 | sim |

## Leitura

**Critério de "cara".** Chamo de cara, com prova, a instância em que o piso de k_pequeno é **maior ou igual a n**. Nesse
caso a programação dinâmica sobre os primos pequenos custa 2^k_pequeno ≥ 2^n, e não ganha da busca sobre subconjuntos de
vértices. Piso abaixo de n, mesmo crescendo, é só indício. Tudo aqui é k_pequeno da codificação A1, com uma instância por
tamanho e uma semente, n ≤ 49.

1. **Medido: o piso por pares que se excluem passou de n em duas classes de ω fácil.**
   - Cografo: fechado em 77 primos pequenos em n = 48.
   - Intervalo: 52..55 em n = 48.
   - As duas têm ω fácil `[NÃO LIDO — de memória: cografos e grafos de intervalo (cordais) têm algoritmos polinomiais]`.
   - Isso **indica** que codificação barata não coincide com ω fácil, com "barata" no sentido acima. Não prova crescimento
     com n: é uma instância por tamanho.
   - Split (21..24), limiar (14..24) e co-intervalo (9..16) ficam com piso abaixo de n = 48: indício, não prova. O
     "5 → 6 → 14" do limiar vem de uma instância por tamanho e não mostra tendência.
2. **Medido: a união de cliques fechou em n = 16 (12 = 12).**
   - Para n maior, a construção explícita dá primos pequenos que crescem mais devagar que n: a razão cai de 0,75 para 0,25
     entre n = 16 e n = 384.
   - Os acréscimos quando t dobra variam sem padrão: +11 (4 → 8), +10 (12 → 24), +21 (24 → 48), +34 (48 → 96). A
     construção é gulosa e aleatória, e em n = 48 a heurística geral (30) ficou abaixo dela (32).
   - `[NÃO LIDO — de memória]` O tamanho ótimo de um arranjo de cobertura de força 2 com t colunas cresce como log t, para
     alfabeto fixo. A construção gulosa não mostrou isso. Fica em aberto se a classe é barata, com crescimento logarítmico,
     ou só sublinear.
   - O piso é constante (12) por limite do método.
   - **Nota (2026-12-02, de [[research/labs/clique-maximo-espacos/uniao-cliques-log-2026-12-02.md]]).** Fechada como
     Θ(log n): piso por emparelhamento induzido (Bollobás) e teto probabilístico O(s² log t). É logarítmica, e não "só
     sublinear".
3. **Ainda indecididas:** bipartido (2..31), grade (2..15) e esparso p = 0,1 (3..20).
   - São as classes com α grande, onde os dois pisos ficam em 2 ou 3.
   - `[juízo]` Falta um piso que use outra estrutura além da incompatibilidade entre pares, ou uma cobertura exata em n
     pequeno.
   - **Nota (2026-12-01, de [[research/labs/clique-maximo-espacos/exato-abertas-2026-12-01.md]]).** Todo bipartido tem
     k* ≤ n/2 por uma construção direta, então o "31" do bipartido em n = 48 cai para 24. Grade e ciclo foram fechados lá
     como Θ(log n), e o bipartido nunca é caro no critério piso ≥ n.
4. **Melhora da cota de cima:** de 0 % a 29 % em n ≈ 48 [relato: união 42 → 30; demais na tabela]. O aleatório p = 0,5 foi
   de 93 para 81.
5. `[juízo]` **Mapa atualizado.**
   - **Baratas:** multipartido, coprimos e pares de K_k.
   - **Caras, com prova (piso ≥ n numa instância medida):** co-bipartido (238 em n = 48), cografo (77), intervalo (52) e
     Paley (piso 59 em q = 53, de `classes-primos-pequenos-2026-12-01.md`).
   - **Indício de caras (piso crescente, abaixo de n):** aleatório p = 0,5 (36 em n = 48), split, limiar e co-intervalo.
   - **Abertas:** união de cliques (sublinear medido), bipartido, grade e esparso.

## Precedência

- Arranjos de cobertura de força 2 e as suas cotas; complexidade de ω em cografos, cordais e grafos de limiar: `[NÃO LIDO —
  de memória]`.
- No lab: pisos e classes de `classes-primos-pequenos.js`, colorações de `a1-coloracao-primos-grandes.js`, Edmonds de
  `modelo2-emparelhamento.js`.
