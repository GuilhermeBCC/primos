---
id: research.labs.clique-maximo-espacos.aresta-numero-fatorado-2026-12-01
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

# De onde vem o número da aresta: produto de fatores com exceções

Continuação de [[research/labs/clique-maximo-espacos/aresta-numero-posicional-2026-12-01.md]], pedida pelo Guilherme em
2026-12-01. Lá, o número posicional (uma casa por tamanho de clique) ficou exato e pequeno, mas as arestas não se
atualizavam sozinhas, e calcular o número era contar cliques. Aqui o número sai da forma **produto com correções**
([[research/labs/clique-maximo-espacos/aresta-produto-correcoes-2026-12-01.md]]), com a árvore modular calculando
números em vez de listas.

Fonte: `node experimentos/aresta-numero-fatorado.js 1`, com o resumo
`14/15 grafos com N e todos os números de aresta conferidos iguais à contagem direta e forma viável`. Também
`node experimentos/aresta-numero-fatorado.js 1 plantado`, com o resumo
`4/4 grafos com N e números de aresta conferidos e forma viável`. Uma semente. Nos grafos com mais de 60 arestas, o
controle sorteia 60 arestas.

## A forma

Em cada nó da árvore modular, com base b:

| nó | número do grafo | número do vértice v | número da aresta uv |
|---|---|---|---|
| folha | 1 + b | b | — |
| paralelo | Σ N_i − (k − 1) | herdado | herdado |
| série | ∏ N_i | vert_i(v) · N / N_i | dentro de uma parte: aresta_i · N / N_i; entre partes i e j: vert_i(u) · vert_j(v) · N / (N_i N_j) |
| primo | Σ_{K clique de Q} ∏_{l ∈ K} (N_l − 1) | vert_i(v) · S_i | dentro de M_i: aresta_i · S_i; entre M_i e M_j: vert_i(u) · vert_j(v) · S_ij |

- S_i soma, sobre os cliques do quociente que contêm i, o produto dos outros fatores. S_ij faz o mesmo com i e j.
- **O número da aresta é um produto de fatores ao longo do caminho dela na árvore.** No exemplo do Guilherme, em base 10:
  - K4 = (1 + b)^4 = 14641;
  - K4 sem cd = (1 + b)(1 + b)(1 + 2b) = 2541;
  - aresta ab = b · b · (1 + 2b) = 2100, que lido por casas é 1 2 0 (deslocado de b²);
  - aresta ac = b · b · (1 + b) = 1100, ou 1 1 0.
- **Exceções X:** para cada clique Y dentro de X, uma árvore de G[C_Y], e
  - N(G) = Σ_Y b^|Y| · N(C_Y);
  - aresta uv fora de X: Σ_Y b^|Y| · aresta_{C_Y}(uv);
  - aresta com u em X: Σ_{Y ∋ u} b^|Y| · vert_{C_Y}(v);
  - aresta com u e v em X: Σ_{Y ⊇ uv} b^|Y| · N(C_Y).
- **Custo S** = nós das árvores + cliques (todos, não só os maximais) dos quocientes primos. Acima de 2·10^5 conta como
  inviável. X é escolhido pelo mesmo guloso de até 3 vértices.

## Resultado

| grafo | n | cliques | S sem X | \|X\| | S com X |
|---|---|---|---|---|---|
| MM + x + y, t = 7 | 23 | 16640 | 16665 | 2 | 48 |
| MM + x + y, t = 11 | 35 | 4198400 | inviável | 2 | 72 |
| MM + 3 quebradores, t = 7 | 24 | 16768 | 12699 | 3 | 57 |
| MM + 3 quebradores, t = 11 | 36 | 4200448 | inviável | 0 | inviável (guloso) |
| MM + 6 quebradores, t = 9 | 33 | 265216 | inviável | 3 | 113292 |
| Moon–Moser ε = 0,03, t = 9 | 27 | 115076 | 84984 | 2 | 479 |
| Moon–Moser ε = 0,1, t = 9 | 27 | 55721 | 55750 | 3 | 14589 |
| G(30; 0,5) | 30 | 1431 | 1463 | 0 | 1463 |
| G(20; 0,9) | 20 | 23936 | 1720 | 2 | 122 |
| G(25; 0,9) | 25 | 95768 | 95795 | 3 | 7664 |

Com X = os quebradores plantados (modo `plantado`, sem guloso):

| grafo | n | cliques | \|X\| | S com X |
|---|---|---|---|---|
| MM + 3 quebradores, t = 11 | 36 | 4200448 | 3 | 85 |
| MM + 6 quebradores, t = 9 | 33 | 265216 | 6 | 104 |
| MM + 6 quebradores, t = 11 | 39 | 4206592 | 6 | 124 |

## Leitura

1. **Medido:** o número de cada aresta sai da forma fatorada, sem contar os cliques um a um. Conferiu com a contagem
   direta em todas as arestas sorteadas, nos 14 grafos viáveis do guloso e nos 4 plantados.
   - O número da aresta é um produto dos fatores do caminho dela na árvore.
   - As exceções entram como somas com peso b^|Y|.
2. **Medido:** onde a forma é pequena, ela é muito menor que a contagem.
   - MM + 6 quebradores, t = 11: 124 símbolos para 4206592 cliques.
   - G(20; 0,9): 122 para 23936.
   - Moon–Moser ε = 0,03, t = 9: 479 para 115076.
3. **Medido: a falha (1 em 15) é do guloso, não da forma.** No MM + 3 quebradores com t = 11, tirar uma exceção só
   ainda deixa o quociente primo acima do teto. Então o guloso não vê melhora e para em X vazio. Com os 3 quebradores
   plantados, S = 85. O mesmo aparece no MM + 6 quebradores, t = 9: o guloso, limitado a 3, chegou a 113292; os 6
   plantados dão 104.
4. **Medido:** esta forma paga **todos** os cliques dos quocientes primos, e não só os maximais. Por isso o MM + x + y
   com t = 9 já é inviável sem exceções (263168 cliques), e o custo sem X fica perto do total de cliques nos grafos sem
   módulos (1463 contra 1431 no G(30; 0,5)).
5. `[juízo]` Com isso a linha "a aresta carrega o seu clique" fecha um circuito:
   - o número posicional dá a contagem por tamanho, e ω é a casa mais alta;
   - a árvore modular com exceções calcula esse número, aresta por aresta, como produto de fatores;
   - o custo é 2^|X| vezes os cliques dos quocientes primos;
   - o que falta é achar X. O guloso falha quando nenhuma exceção sozinha ajuda, e a busca exata de
     [[research/labs/clique-maximo-espacos/excecoes-otimo-2026-12-01.md]] só vai até n = 20.
6. `[hipótese, não testada]` Um guloso que olha pares quando nenhum vértice sozinho melhora, ou que prefere vértices que
   quebram o maior quociente primo, acharia os quebradores plantados. O adversário continua podendo pôr quebradores
   suficientes para tornar 2^|X| grande. Pela barreira padrão, nenhuma escolha de X resolve todos os grafos de forma
   barata, a não ser que P = NP `[NÃO LIDO — de memória]`.

## Guloso por distinguidores (pedido do Guilherme, mesmo dia)

Fonte: `node experimentos/aresta-numero-fatorado.js 1 distinguidores`, com o resumo
`distinguidores ≤ antigo em 12/15; estritamente menor em 9/15`.

**A heurística.**
- Para cada par de vértices (a, c) fora de X, D é o conjunto dos vértices que distinguem a de c: os vizinhos de um que
  não são vizinhos do outro, tirando a, c e X.
- Se D cabe em X, a e c viram gêmeos, ou seja, um módulo de 2.
- Cada vértice v ganha Σ 2^−(|D|−1) sobre os pares com v ∈ D e |D| ≤ 6. Assim, os pares que estão a poucas exceções
  de virar gêmeos pesam mais.
- O de maior pontuação entra em X. Repete até 8 vezes, e fica o prefixo de menor S.

Ela não precisa que uma exceção sozinha melhore S, que é onde o guloso antigo parava.

| grafo | n | antigo \|X\|:S | ms | distinguidores \|X\|:S | plantados achados | ms | plantado \|X\|:S |
|---|---|---|---|---|---|---|---|
| MM + 3 quebradores, t = 11 | 36 | 0:inviável | 121874 | 3:85 | 3/3 | 8757 | 3:85 |
| MM + 6 quebradores, t = 9 | 33 | 3:112196 | 155472 | 6:104 | 6/6 | 7258 | 6:104 |
| MM + 6 quebradores, t = 11 | 39 | 0:inviável | 142221 | 6:124 | 6/6 | 19946 | 6:124 |
| MM + 9 quebradores, t = 9 | 36 | 0:inviável | 73676 | 8:20322 | 8/9 | 13141 | 9:137 |
| Moon–Moser ε = 0,03, t = 7 | 21 | 2:181 | 218 | 2:276 | — | 29 | — |
| Moon–Moser ε = 0,03, t = 9 | 27 | 3:941 | 5850 | 6:1115 | — | 357 | — |
| Moon–Moser ε = 0,1, t = 9 | 27 | 3:6708 | 13285 | 8:2413 | — | 714 | — |
| G(20; 0,5) | 20 | 2:269 | 82 | 0:278 | — | 11 | — |
| G(25; 0,9) | 25 | 3:2740 | 10035 | 7:1172 | — | 639 | — |

O controle (ω e números de aresta contra a contagem direta) deu "sim" em todas as formas viáveis das três colunas.

**Leitura.**
1. **Medido:** a heurística acha os quebradores plantados em todos os grafos construídos, até o limite de 8 exceções:
   2/2, 3/3, 6/6. No MM + 9 quebradores ela achou 8 de 9 e parou no limite: S = 20322, contra 137 com os 9.
2. **Medido:** ela é mais rápida, porque avalia no máximo 9 formas em vez de n por passo. Por exemplo, 8757 ms contra
   121874 ms no MM + 3 quebradores com t = 11.
3. **Medido:** ela perde em 3 de 15 grafos: os dois Moon–Moser com ε = 0,03 (276 contra 181 e 1115 contra 941) e o
   G(20; 0,5) (278 contra 269). Ganha nos outros densos com ruído: 2413 contra 6708 no Moon–Moser ε = 0,1 e 1172
   contra 2740 no G(25; 0,9).
4. `[juízo]` As duas se completam:
   - os distinguidores acham exceções que só funcionam juntas, que é o caso dos quebradores plantados;
   - o guloso antigo acerta melhor quando o ruído é esparso e cada exceção ajuda sozinha.

   Rodar as duas e ficar com a menor S cobre as 15 linhas, mas paga o tempo do guloso antigo.
5. `[hipótese, não testada]` O limite de 8 é arbitrário. Com KMAX = r, o MM + r quebradores deve dar S linear em t
   enquanto 2^r (somado sobre os cliques dentro de X) couber. Os quebradores plantados não são adjacentes entre si, e por
   isso só r + 1 cliques Y entram na soma. O que mede o custo real é o número de cliques dentro de X, e não 2^|X|.

## Muitos quebradores, sem o limite de 8 (pedido do Guilherme, mesmo dia)

Fonte: `node experimentos/aresta-numero-fatorado.js 1 distinguidores muitos`, com corte |D| ≤ 6, e a mesma linha com
`DMAX=99` (sem corte). O laço de `forma` passou a enumerar só os cliques dentro de X, e não os 2^|X| subconjuntos. Depois
da troca, o modo `plantado` deu os mesmos números de antes (85, 84, 104, 124).

O MM + r quebradores tem duas versões:
- **soltos:** os quebradores não são vizinhos entre si;
- **ligados:** os quebradores formam um clique.

Controle "sim/sim" em todas as linhas, para os dois X.

| grafo | n | cliques de G | plantado: cliques em X | plantado: S | dist. sem corte: \|X\| | achados | S |
|---|---|---|---|---|---|---|---|
| MM + 6 soltos, t = 11 | 39 | 4206592 | 7 | 124 | 6 | 6/6 | 124 |
| MM + 12 soltos, t = 11 | 45 | 4218880 | 13 | 202 | 12 | 12/12 | 202 |
| MM + 18 soltos, t = 11 | 51 | 4231168 | 19 | 280 | 18 | 18/18 | 280 |
| MM + 24 soltos, t = 11 | 57 | 4243456 | 25 | 358 | 24 | 0/24 | 1402164 |
| MM + 12 soltos, t = 7 | 33 | 17920 | 13 | 138 | 10 | 0/12 | 9220 |
| MM + 24 soltos, t = 9 | 51 | 274432 | 25 | 302 | 16 | 0/24 | 95486 |
| MM + 6 ligados, t = 7 | 27 | 17358 | 64 | 223 | 6 | 6/6 | 223 |
| MM + 10 ligados, t = 7 | 31 | 19110 | 1024 | 1417 | 10 | 10/10 | 1417 |
| MM + 14 ligados, t = 7 | 35 | 35677 | 16384 | 17378 | 11 | 0/14 | 11220 |

Com o corte |D| ≤ 6, os distinguidores acharam menos: 0/18 no MM + 18 soltos com t = 11, e 0/12 no MM + 12 soltos com
t = 9. Os dois passaram para 18/18 e 12/12 sem o corte.

**Leitura.**
1. **Medido: com os quebradores soltos e plantados, a forma cresce linearmente em r.** Em t = 11 ela vai de 124 a 358
   para r de 6 a 24, com r + 1 cliques em X. São 358 símbolos para 4243456 cliques.
2. **Medido: com os quebradores ligados, os cliques em X são 2^r** (64, 1024, 16384), e a forma cresce junto (223, 1417,
   17378). Mas o grafo também tem poucos cliques. No MM + 14 ligados, a forma (17378) fica abaixo do total de cliques
   (35677). Ali os distinguidores acharam uma forma menor que a plantada, com 11 exceções: S = 11220.
3. **Medido: o guloso por distinguidores falha quando há mais quebradores que trios**, mesmo sem o corte: t = 7 com
   r ≥ 12, t = 9 com r ≥ 18 e t = 11 com r = 24. Acerta tudo quando r ≤ t.
   - `[juízo]` Uma explicação provável é que, com r > t, os pares de quebradores ficam a menos distinguidores de virar
     gêmeos do que os pares de dentro de um trio. Aí a pontuação vai para os vértices do Moon–Moser, e não para os
     quebradores. Não foi medido qual par domina.
   - O corte |D| ≤ 6 piorava isso, e o limite de 8 também. Sem os dois, o guloso acerta até r = t.
4. **Proposição** `[prova curta, não revisada]`: para todo X, S(X) ≤ c(G) + O(n²) · c(G[X]), em que c conta todos os
   cliques. Como c(G[X]) ≤ c(G), a forma nunca custa mais que O(n²) vezes contar os cliques um a um.
   - *Prova curta.*
     - Cada clique K de G se escreve, de um só jeito, como Y = K ∩ X mais um clique de G[C_Y]. Então
       Σ_Y c(G[C_Y]) = c(G).
     - Numa árvore, um clique de 2 ou mais módulos num quociente primo vai para o conjunto dos representantes, que é um
       clique de G[C_Y] cujo ancestral comum mais baixo é aquele nó. Logo cliques de nós diferentes vão para conjuntos
       diferentes.
     - Os cliques de 0 ou 1 módulo são no máximo n + 1 por nó, e a árvore tem menos de 2n nós.
   - Isso é coerente com as medições, por exemplo 1354 contra 1431 cliques no G(30; 0,5) sem exceção.
5. `[juízo]` Então o pior caso desta forma não pode ser pior que contar cliques, a menos de O(n²). O que ela ganha
   depende de achar X. O contador direto paga c(G), e a forma pode pagar quase só c(G[X]) mais a parte linear, como no
   MM + 24 soltos (358 contra 4243456). O adversário que a derrota é um grafo cujo total de cliques é quase todo
   "espalhado": nenhum X pequeno deixa o resto com módulos. Os grafos aleatórios densos medidos aqui estão perto disso
   No G(25; 0,9) da seção anterior, S caiu de 92664 sem exceção para 1172 com os distinguidores
   [relato: `node -e` deu 92664/1172 = 79.1]. Esse grafo tem estrutura aproveitável, mas o resultado vem de uma amostra só.

## Por que o guloso falha com mais quebradores (pedido do Guilherme, mesmo dia)

Fonte: `DMAX=99 node experimentos/aresta-numero-fatorado.js 1 distinguidores porque`. Uma semente, quebradores soltos.
Controle "sim/sim" em todas as linhas.

| grafo | \|D\| médio, par do trio | \|D\| médio, par de quebradores | pontuação Σ quebradores | pontuação Σ vértices MM | 1º escolhido | distinguidores: achados, S | par mais barato: achados, S | plantado S |
|---|---|---|---|---|---|---|---|---|
| MM + 9, t = 7 | 6.0 | 9.7 | 1.12e+1 | 1.23e+1 | quebrador | 9/9, 111 | 4/9, 3770 | 111 |
| MM + 12, t = 7 | 8.0 | 8.8 | 6.45e+0 | 1.29e+1 | vértice MM | 5/12, 6758 | 5/12, 6790 | 138 |
| MM + 18, t = 7 | 12.0 | 9.4 | 1.55e+0 | 1.23e+1 | vértice MM | 0/18, 10993 | 0/18, 10766 | 192 |
| MM + 12, t = 9 | 8.0 | 11.9 | 9.31e+0 | 9.49e+0 | quebrador | 12/12, 170 | 10/12, 21220 | 170 |
| MM + 18, t = 9 | 12.0 | 12.0 | 2.66e+0 | 5.79e+0 | vértice MM | 0/18, 75485 | 7/18, 39534 | 236 |
| MM + 15, t = 11 | 10.0 | 15.1 | 6.89e+0 | 6.04e+0 | quebrador | 15/15, 241 | 9/15, 190729 | 241 |
| MM + 24, t = 11 | 16.0 | 14.8 | 9.47e-1 | 2.61e+0 | vértice MM | 0/24, 1114238 | 0/24, 1081880 | 358 |

**Leitura.**
1. **Medido: o guloso acerta quando o primeiro escolhido é um quebrador, e erra quando é um vértice do Moon–Moser.** Isso
   vale em todas as 11 linhas. Escolhido um vértice MM, os passos seguintes seguem o mesmo lado.
2. **A razão.** Dois quebradores também são quase gêmeos entre si, e há muitos pares deles.
   - Um par de dentro de um trio é separado pelos quebradores ligados a um dos dois. A média é exatamente 2r/3, como
     mostra a coluna: 4.0, 6.0, 8.0, 12.0 e 16.0 para r = 6, 9, 12, 18 e 24.
     - *Conta curta:* cada quebrador toca um vértice do trio, e por isso separa 2 dos 3 pares desse trio.
   - Um par de quebradores é separado por cerca de 4t/3 vértices do Moon–Moser `[juízo]`: em cada trio, os dois escolhem
     vértices diferentes com chance 2/3, e cada diferença conta 2. A coluna dá 8.8 a 9.7 em t = 7, 12 em t = 9 e cerca de
     15 em t = 11.
   - Os pares de quebradores são r(r − 1)/2, contra 3t pares de trio. Quando r cresce, os |D| dos dois lados se
     aproximam, mas os pares de quebradores são muito mais. A pontuação somada passa para os vértices MM: 1.29e+1 contra
     6.45e+0 no MM + 12, t = 7.
3. **Medido: fechar o par mais barato não conserta.** Esse guloso põe D inteiro em X para o par de menor |D|. Ele achou
   menos quebradores que os distinguidores em 3 das 11 linhas, mais em 1 e o mesmo número em 7.
   - O caso em que achou mais é o MM + 18, t = 9: 7/18 contra 0/18. Mesmo ali, S fica longe do plantado: 39534 contra
     236.
   - Com r grande, ele também vai para o lado errado: 0/18 no MM + 18 com t = 7, e 0/24 no MM + 24 com t = 11.
4. `[juízo]` Uma medida local de pares não distingue as duas saídas:
   - tirar os r quebradores deixa o Moon–Moser, que é cografo;
   - tirar vértices do Moon–Moser faz dos quebradores gêmeos.

   A diferença está no custo da forma. Os quebradores são independentes, então dão r + 1 cliques em X. Os vértices MM de
   trios diferentes são vizinhos, e por isso formam muitos cliques em X. É o termo c(G[X]) da proposição da seção
   anterior.
5. `[hipótese, não testada]` Penalizar o vértice que forma clique com o que já está em X, ou seja, pontuar pelo ganho de
   pares dividido pelo aumento de c(G[X]), levaria o guloso aos quebradores. A heurística passaria a olhar o mesmo termo
   que a cota diz que custa.

## Guloso que penaliza cliques dentro de X (pedido do Guilherme, mesmo dia)

Fonte: `DMAX=99 node experimentos/aresta-numero-fatorado.js 1 distinguidores penaliza`. A pontuação de cada vértice v é
dividida por uma penalidade:
- **A:** c(G[X ∩ N(v)]), que é exatamente o número de cliques novos que v cria dentro de X. Vale 1 quando X está vazio.
- **B:** 1 + Σ sc(u)/max sc, somando sobre os vizinhos u de v fora de X. Antecipa os cliques futuros: v é penalizado
  por ser vizinho de outros candidatos fortes.

Controle "sim/sim" em todas as linhas. Os grafos são amostras novas, diferentes das da seção anterior.

| grafo | plantado S | sem penalidade: achados, S | A: achados, S | B: achados, S |
|---|---|---|---|---|
| MM + 12, t = 7 | 138 | 12/12, 138 | 12/12, 138 | 12/12, 138 |
| MM + 18, t = 7 | 192 | 0/18, 12769 | 0/18, 11548 | 0/18, 11975 |
| MM + 18, t = 9 | 236 | 0/18, 77415 | 18/18, 427 | 18/18, 236 |
| MM + 24, t = 9 | 302 | 0/24, 89867 | 0/24, 83947 | 0/24, 83732 |
| MM + 24, t = 11 | 358 | 0/24, 1404646 | 24/24, 948224 | 24/24, 358 |
| Moon–Moser ε = 0,03, t = 7 | — | 4 exc., 253 | 5 exc., 396 | 3 exc., 199 |
| Moon–Moser ε = 0,1, t = 9 | — | 9 exc., 2768 | 11 exc., 2388 | 9 exc., 2459 |
| G(30; 0,5) | — | 21 exc., 1346 | 25 exc., 1247 | 19 exc., 888 |
| G(20; 0,9) | — | 0 exc., 108 | 0 exc., 108 | 1 exc., 93 |

Contagem sobre as 16 linhas [relato: `node -e` sobre a saída deu `B<=sem 16 B<sem 9 A<=sem 13 A<sem 7`]: B ficou igual
ou menor que o guloso sem penalidade em todas e estritamente menor em 9. A ficou igual ou menor em 13 e estritamente
menor em 7.

**Leitura.**
1. **Medido: a penalidade B conserta dois dos quatro casos que falhavam.** No MM + 18 com t = 9 e no MM + 24 com
   t = 11, ela acha os quebradores e chega exatamente ao S plantado (236 e 358). Antes eram 77415 e 1404646.
2. **Medido: a penalidade A acha os quebradores nesses dois casos, mas S fica maior** (427 e 948224). `[juízo]` Ela só
   penaliza depois que X tem vizinhos de v. No primeiro passo X está vazio, a penalidade vale 1 e A escolhe o mesmo
   vértice MM do guloso antigo. Depois corrige o rumo, mas o vértice errado fica em X. A B penaliza já no primeiro
   passo.
3. **Medido: as duas ainda falham com quebradores demais.** Falharam no MM + 18 com t = 7 e no MM + 24 com t = 9, ambos
   0/r. Nas amostras, B acertou até r/t = 24/11 e falhou a partir de r/t = 18/7.
   - `[juízo]` Nessas razões os pares de quebradores dominam a pontuação mesmo depois da penalidade.
4. **Medido: B não piorou nenhum grafo fora da família plantada.** Nos Moon–Moser com ruído e nos aleatórios, ficou
   igual ou melhor que sem penalidade. O maior ganho foi no G(30; 0,5): 888 contra 1346.
5. `[juízo]` B é a melhor heurística medida até aqui. Ela pontua os pares perto de virar gêmeos e penaliza quem forma
   clique com outros candidatos, ou seja, olha o termo c(G[X]) da cota. O limite medido é r ≈ 2t quebradores. Acima
   disso, uma medida local de pares continua indo para o lado errado.
6. `[hipótese, não testada]` Para passar desse limite seria preciso olhar o efeito global: o que fica de G − X depois
   de tirar um conjunto inteiro, por exemplo começar por um conjunto independente de candidatos e avaliar S nele.

## Precedência

- Contar cliques (ou avaliar o polinômio de cliques) pela decomposição modular, com produto na junção e soma na união, é
  técnica conhecida para polinômios de grafos em cografos e em largura de clique limitada `[NÃO LIDO — de memória]`.
  Parametrizar por vértices removidos até uma classe fácil é técnica clássica `[NÃO LIDO — de memória]`.
- O que é da linha do Guilherme: o número da aresta com uma casa por tamanho, mantido por subtração. O que é deste
  relatório: medir a fórmula por aresta (produto ao longo do caminho na árvore, somas sobre as exceções) e onde ela é
  pequena.
- No lab: `aresta-numero-posicional-2026-12-01.md`, `aresta-produto-correcoes-2026-12-01.md`,
  `aresta-fatores-modulares-2026-12-01.md` (construções) e `excecoes-otimo-2026-12-01.md`.
