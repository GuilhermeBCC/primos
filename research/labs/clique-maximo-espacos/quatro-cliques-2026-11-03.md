---
id: research.labs.clique-maximo-espacos.quatro-cliques-2026-11-03
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-03
atualizado_em: 2026-11-09
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# O que a fita dos 4-cliques diz sobre o clique máximo

**Autor intelectual:** Guilherme Farias Lima. A ideia dele: "o 4-clique é a peça chave para
encontrar o clique máximo; busque na fita de bits o que a informação dos 4-cliques nos dá". A fita é a
camada L4: um bit por 4-conjunto, no índice do lab. O agente (arquiteto, em chat) deduziu as regras,
escreveu o script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador`
(`AGENTS.md` §2.5).

**Precedência interna.** `grep` por `4-clique|K4|quatro-clique|camada 4|L_?4` nos `.md` do lab achou
a contagem de K4 por aresta na tabela de matrizes de
[[research/labs/clique-maximo-espacos/relatorio-2026-10-29.md]] (linhas 1279–1280) e a camada 4 dos
modos de [[research/labs/clique-maximo-espacos/camada-de-bits-2026-11-02.md]]. Não achou teto nem
núcleo por contagem de 4-cliques. Fora do lab, descascar por contagem de cliques pequenos lembra os
núcleos de k-cliques da literatura [relato: de memória, NÃO LIDO].

## Como reproduzir

Em `experimentos/`, com Node `v26.7.0`:

```
node quatro-cliques.js todos 7
node quatro-cliques.js amostra N 100000     (N = 9, 11)
node quatro-cliques.js denso N 100000       (N = 9, 11)
node quatro-cliques.js amostra N 2000       (N = 16, 20, 25, 30)
node quatro-cliques.js denso N 2000         (N = 16, 20, 25, 30)
node quatro-cliques.js adversario N 30      (N = 8, 10, 12, 14)
```

## O que a fita dá (deduções)

- **D1. A fita dos 4-cliques decide tudo acima dela.** Para k ≥ 4, S é clique ⟺ todo 4-subconjunto
  de S é 4-clique, porque cada par de S cabe num 4-subconjunto. Então L4 sozinha determina todas as
  camadas de cima.
- **D2. Contagens.** Num clique de k vértices, cada vértice está em C(k−1,3) dos seus 4-cliques, cada
  aresta em C(k−2,2) e cada triângulo em k−3. Contando quantos 4-cliques tocam cada vértice, aresta e
  triângulo, sai um teto para ω por vértice (V), por aresta (E) e por triângulo (T).
- **D3. Núcleo.** Para um k candidato, tira repetidamente o vértice com menos de C(k−1,3) 4-cliques
  vivos, a aresta com menos de C(k−2,2) e o triângulo com menos de k−3. Um clique de k vértices nunca
  perde nada. Se sobrarem menos de k vértices, ω < k. O maior k que sobrevive é um teto.
- **D4. Fita vazia.** L4 vazia ⟺ ω ≤ 3.
- **Na fita.** Na ordem lexicográfica, os 4-conjuntos com o mesmo primeiro vértice ficam seguidos
  (`peneira-indice-2026-11-03.md`). A contagem de 4-cliques que **começam** em v é o popcount de um
  trecho seguido da fita.

## Resultado

Teto = ω, entre os grafos com 4-clique (linha `teto = ω`):

| grupo | V | E | T | núcleo |
|---|--:|--:|--:|--:|
| n=7 todos (610555 com 4-clique) | 95.96% | 87.69% | 59.87% | **100.00%** |
| n=9, aresta a 1/2 | 81.74% | 67.63% | 38.77% | 100.00% |
| n=11, aresta a 1/2 | 58.98% | 44.76% | 21.30% | 100.00% (86462 de 86466) |
| n=11 denso | 29.13% | 23.35% | 11.64% | 99.52% |
| n=20, aresta a 1/2 | 0.45% | 0.15% | 0.00% | 100.00% |
| n=20 denso | 14.29% | 11.85% | 7.71% | 93.73% |
| n=30, aresta a 1/2 | 0.00% | 0.00% | 0.00% | 99.90% |
| n=30 denso | 9.05% | 8.58% | 5.74% | 78.94% |

Excesso do núcleo, n = 30 denso: `+1:204 +2:90 +3:54 +4:12 +5:3`.

Busca adversária (troca de arestas para aumentar núcleo − ω):

```
ADVERSARIO | n=8 | ... | maior excesso nucleo - ω: 0
ADVERSARIO | n=10 | ... | maior excesso nucleo - ω: 1 | ω=4 nucleo=5 ...
ADVERSARIO | n=12 | ... | maior excesso nucleo - ω: 2 | ω=5 nucleo=7 ausentes=[1-2,2-4,2-5,2-7,5-7,2-8,3-8,4-9,2-10,6-10,1-11,3-11,4-11,5-11,6-11,10-11,1-12]
```

Passos médio/MÁXIMO, n = 30 denso:

```
listar4=4933/28698 | nucleo=76394/482812 | BK pivo=1433/12198
```

Leitura:

1. **Os tetos de uma conta só (V, E, T) são fracos.** Em grafo grande com aresta a 1/2, eles quase
   nunca acertam.
2. **O núcleo de 4-cliques é forte.** Acertou ω em **todos** os grafos de 7 vértices que têm
   4-clique, em todos os de n = 9, 16, 20 e 25 sorteados com aresta a 1/2, e não errou na busca
   adversária de n = 8. Em grafo de aresta a 1/2, ele quase é exato.
3. **Mas ele não é exato.** Ele perde força em grafo denso (78.94% em n = 30), e a busca adversária
   acha excesso de 2 já em 12 vértices.
4. **É polinomial, mas não barato.** Listar os 4-cliques custa no máximo C(n,4) e o descasque é
   repetido. No critério do lab (pior caso), ele perde do BK com pivô em todos os grupos medidos de
   n ≥ 9. Em n = 7, o MÁXIMO do núcleo (35) ficou abaixo do BK (48).
5. **O papel natural do núcleo é o teto num método exato** [hipotese]. Ele dá um teto bom e
   polinomial, e corta os vértices que não podem estar no clique máximo. Rodar a busca só no que
   sobra, ou usar o núcleo como poda, ainda não foi medido.

## O núcleo como corte numa busca exata (acréscimo de 2026-11-03)

Pedido do Guilherme: testar o núcleo dentro da busca exata. Script: `node nucleo-poda.js todos 7`,
`amostra 11 100000`, `denso 11 100000`, e `amostra N 2000` e `denso N 2000` para N = 20, 25 e 30 (em
`experimentos/`).

**Método NUCLEO.**

1. Piso guloso: de cada vértice, junta sempre o candidato com mais vizinhos.
2. Núcleo para k = piso + 1. Dedução: um clique maior que o piso nunca perde um 4-clique seu, então
   ele está dentro dos vértices que sobram.
3. Se sobram menos de k vértices, o piso é ω, sem busca. Senão, roda o BK só nos que sobraram.

Comparado com o BK com corte simples (pc) e com corte por cores, na mesma unidade de passo. Todos os
métodos deram o mesmo ω em todos os grafos (linha `todos os metodos deram o mesmo ω`).

| grupo | BK pc | BK cores | núcleo + BK cores | núcleo resolve sem busca |
|---|--:|--:|--:|--:|
| n=7 todos | 48 | 64 | 287 | 93.63% |
| n=11 denso | 210 | 269 | 1760 | 85.76% |
| n=20 denso | 1398 | 1268 | 37020 | 90.80% |
| n=30, aresta a 1/2 | 1298 | 977 | 8956 | 99.85% |
| n=30 denso | 11266 | 7415 | 351396 | 82.45% |

Passos no MÁXIMO, das linhas `passos medio / MAXIMO`. A média também perde em todos os grupos:
n = 30 denso, `BK cores=838`, contra `nucleo+BK cores=34572`.

Leitura:

1. **O núcleo resolve a maioria dos grafos sem busca nenhuma**: de 82.45% a 100%.
2. **Mas montar o núcleo custa mais que o BK resolver tudo.** Em todos os grupos, o núcleo perde em
   média e no máximo. A conta é listar os 4-cliques, que crescem como n⁴ em grafo denso, e descascar
   de novo a cada rodada.
3. **Quando ele não resolve, corta pouco.** Em n = 30 denso, sobram em média 24.53 dos 30 vértices.
4. **Conclusão [juizo]:** a informação dos 4-cliques é **forte** (teto quase exato), mas **cara de
   obter**. No critério do lab, ela não ganha do BK com corte por cores. Para valer a pena, ela
   precisaria sair da fita sem listar cada 4-clique, por exemplo por popcount de trechos seguidos
   (D-fita acima). Isso ainda não foi medido.

## Núcleos de 5 e de 6 (acréscimo de 2026-11-03)

O Guilherme observou: n⁴ é polinomial, e, se o resto do algoritmo também for, o caminho está certo.
Isso levou a subir a peça para 5 e 6 vértices. Para j fixo, o núcleo de j continua polinomial. Script:
`node nucleo-j.js testemunhas`, `denso N 3000` para N = 14, 18, 22, e `adversario N 40 J` para
N = 12, 14, 16 e J = 4, 5, 6 (em `experimentos/`).

**Núcleo de j (dedução, generaliza D2 e D3).** Num clique de k vértices, cada subconjunto de i
vértices (1 ≤ i < j) está em C(k−i, j−i) dos seus j-cliques. Tira repetidamente o j-clique que tem
algum subconjunto abaixo disso. Sem nenhum j-clique, ω < j.

**Nos grafos que enganaram o núcleo de 4:**

```
TESTEMUNHA n=10 | ω=4 | nucleo4=5 | nucleo5=4 | nucleo6=5
TESTEMUNHA n=12 | ω=5 | nucleo4=7 | nucleo5=6 | nucleo6=5
TESTEMUNHA n=14 | ω=5 | nucleo4=7 | nucleo5=6 | nucleo6=5
```

Aqui o núcleo de 6 acerta só porque esses grafos não têm 6-clique (a regra "sem j-clique, ω < j"). Em
n = 10, essa mesma regra dá 5 para ω = 4. Então os núcleos de j diferentes devem ser combinados pelo
**menor** teto.

**Em grafos densos com ω ≥ 6** (o teste justo, linha `nucleoJ:`):

| n | núcleo 4: acerto / maior erro | núcleo 5 | núcleo 6 | passos MÁXIMO 4 / 5 / 6 |
|--:|---|---|---|---|
| 14 | 96.89% / 3 | 99.65% / 2 | 99.91% / 1 | 140552 / 337140 / 749492 |
| 18 | 92.65% / 3 | 98.93% / 2 | 99.86% / 1 | 662585 / 2599274 / 8186490 |
| 22 | 88.61% / 3 | 97.40% / 2 | 99.61% / 1 | 2111762 / 11858676 / 47919418 |

**Busca adversária** (agora só com grafos de ω ≥ J; a primeira versão aceitava grafo sem J-clique, e o
"acerto de graça" virava falso erro):

```
ADVERSARIO | n=16 | nucleo4 | ... | maior excesso: 2 | ω=6 ...
ADVERSARIO | n=16 | nucleo5 | ... | maior excesso: 1 | ω=6 ...
ADVERSARIO | n=16 | nucleo6 | ... | maior excesso: 0
```

Leitura:

1. **Cada peça maior erra menos.** Nos densos medidos, o maior erro cai de 3 (peça 4) para 2 (peça 5)
   e para 1 (peça 6), e o acerto sobe em todos os n.
2. **Nenhum é exato.** O núcleo de 6 errou por 1 em grafos densos sorteados de 14, 18 e 22 vértices.
   A busca adversária não achou esses casos: ela é mais fraca que o sorteio aqui, então o "0" dela não
   prova nada.
3. **O preço de cada passo a mais de exatidão.** Em n = 22, o MÁXIMO de passos vai de 2111762 (peça
   4) para 11858676 (peça 5) e para 47919418 (peça 6). O expoente cresce com j: n⁴, n⁵, n⁶.
4. **A forma que a intuição do Guilherme ganha [hipotese].** Para cada j fixo, o núcleo de j é
   polinomial e erra em algum grafo. Para ser exato em todo grafo, j teria de crescer com ω, e aí o
   custo n^j deixa de ser polinomial. Isso é a claim L4 de
   [[research/labs/clique-maximo-espacos/claims-certas-2026-11-03.md]] vista por dentro. A pergunta
   que fica aberta e mensurável: **quão rápido o erro cai quando j sobe**, e se basta um j pequeno
   para grafos de um tamanho dado.

## Peças de 4 a 8 (acréscimo de 2026-11-03)

Pedido do Guilherme: continuar subindo o tamanho da peça. Script: `node nucleo-j.js denso N Q 8`
(Q = 4000, 4000, 2000 e 1000 para N = 14, 16, 18 e 20; em `experimentos/`). Só entram grafos densos
sorteados com ω ≥ 8, para que as peças de 4 a 8 existam em todos.

Acerto (teto = ω) e maior erro, das linhas `nucleoJ:`:

| n (grafos com ω ≥ 8) | peça 4 | peça 5 | peça 6 | peça 7 | peça 8 |
|---|---|---|---|---|---|
| 14 (802) | 95.76% / 2 | 99.75% / 1 | 100.00% / 0 | 100.00% / 0 | 100.00% / 0 |
| 16 (973) | 91.68% / 3 | 99.08% / 2 | 99.90% / 1 | 100.00% / 0 | 100.00% / 0 |
| 18 (562) | 87.01% / 4 | 98.58% / 3 | 99.82% / 2 | 99.82% / 1 | 100.00% / 0 |
| 20 (296) | 85.47% / 2 | 98.31% / 1 | 100.00% / 0 | 100.00% / 0 | 100.00% / 0 |

Passos MÁXIMO, n = 20: `1258727` (peça 4), `5710631` (5), `18827635` (6), `55876679` (7),
`145448139` (8).

Leitura:

1. **O erro cai depressa com a peça.** Em todo n medido, a fração que erra cai várias vezes a cada
   degrau, e o maior erro cai de 1 em 1 (em n = 18: 4, 3, 2, 1, 0).
2. **A peça que basta parece crescer com o grafo** [hipotese: amostras pequenas]. Primeira peça sem
   erro na amostra: 6 em n = 14, 7 em n = 16, 8 em n = 18. Em n = 20 foi 6, mas a amostra tem só 296
   grafos.
3. **Cuidado com a leitura dos 100%.** Aqui ω ≥ 8, então a peça 8 tem o tamanho de ω ou quase. Quando a
   peça chega perto do clique inteiro, o núcleo fica perto de uma busca direta. A rodada anterior
   (ω ≥ 6) teve a peça 6 errando. Então a peça que basta pode estar acompanhando **ω**, e não só n.
   Separar as duas coisas pede rodar com ω fixo e n crescendo [hipotese, não medido].
4. **O preço sobe a cada degrau.** Em n = 20, de 1258727 passos (peça 4) para 145448139 (peça 8).
5. **Juntando com a claim L4 [juizo]:** se a peça que basta crescer com ω, o custo n^j deixa de ser
   polinomial no pior caso. O que estes números mostram de novo é a **velocidade** com que o erro
   some: poucos degraus acima de 4 já zeram as amostras.

## Tabela: 4-cliques e ligações entre eles no grafo completo (acréscimo de 2026-11-04)

Pedido do Guilherme: tabela com o número de vértices, a quantidade de 4-cliques e a quantidade de
ligações entre 4-cliques. Feita no grafo completo Kₙ (a fita inteira). Script:
`node ligacoes-4-cliques.js` (em `experimentos/`); as fórmulas batem com a contagem direta até n = 14
(coluna `conferido por contagem: sim`).

Duas ligações, contadas como pares:

- **por triângulo:** os dois 4-cliques dividem 3 vértices (trocar um vértice leva de um ao outro).
  Fórmula: C(n,4) · 4 · (n−4) / 2.
- **por aresta:** dividem exatamente 2 vértices. Fórmula: C(n,4) · 6 · C(n−4,2) / 2.

| n | 4-cliques | ligações por triângulo | ligações por aresta |
|--:|--:|--:|--:|
| 4 | 1 | 0 | 0 |
| 5 | 5 | 10 | 0 |
| 6 | 15 | 60 | 45 |
| 7 | 35 | 210 | 315 |
| 8 | 70 | 560 | 1260 |
| 9 | 126 | 1260 | 3780 |
| 10 | 210 | 2520 | 9450 |
| 12 | 495 | 7920 | 41580 |
| 14 | 1001 | 20020 | 135135 |
| 16 | 1820 | 43680 | 360360 |
| 18 | 3060 | 85680 | 835380 |
| 20 | 4845 | 155040 | 1744200 |
| 25 | 12650 | 531300 | 7969500 |
| 30 | 27405 | 1425060 | 26719875 |

Cada 4-clique liga-se a 4·(n−4) outros por triângulo e a 6·C(n−4,2) por aresta (dedução: escolher o
que fica e o que entra). Em grafo que não é completo, os números são menores: só contam os 4-cliques
que existem.

## ω fixo e n crescendo (acréscimo de 2026-11-04)

Pedido do Guilherme: separar se a peça que basta acompanha n ou ω. Script:
`node nucleo-j.js omegafixo N Q W` (em `experimentos/`). Ele sorteia grafos e ajusta a densidade até
o ω cair exatamente em W; só entram grafos com ω = W. Rodadas: W = 7 com N = 12, 15, 18, 21
(Q = 1000) e 24, 27, 30 (Q = 400); W = 9 com N = 14, 18, 22, 26 (Q = 400).

**ω = 7** (acerto da peça 4, peça 5; peças 6 e 7 ficaram em 100.00% em todos os n):

| n | 12 | 15 | 18 | 21 | 24 | 27 | 30 |
|---|--:|--:|--:|--:|--:|--:|--:|
| peça 4 | 99.30% | 98.80% | 98.90% | 99.70% | 99.25% | 99.75% | 99.50% |
| peça 5 | 100.00% | 100.00% | 100.00% | 100.00% | 100.00% | 100.00% | 100.00% |

**ω = 9** (peças 6 a 9 ficaram em 100.00% em todos os n):

| n | 14 | 18 | 22 | 26 |
|---|--:|--:|--:|--:|
| peça 4 | 97.75% | 93.00% | 93.25% | 93.25% |
| peça 5 | 100.00% | 100.00% | 99.50% | 100.00% |

Leitura:

1. **Com ω fixo, o erro não sobe com n.** Para ω = 7, a peça 4 erra perto de 1% de 12 a 30 vértices,
   sem tendência, e a peça 5 não errou em nenhum. O maior erro ficou em 1 o tempo todo.
2. **Com ω maior, a peça erra mais.** A peça 4 vai de cerca de 1% de erro (ω = 7) para cerca de 7%
   (ω = 9, n ≥ 18), e a peça 5 passa a errar em n = 22.
3. **Então a peça que basta acompanha ω, não n** [hipotese: amostras de 400 a 1000 grafos, só ω = 7 e
   9, e só sorteio; sem busca adversária nesta rodada]. Isso explica a rodada anterior: lá ω variava
   de 8 para cima, e por isso a peça necessária parecia subir com n.
4. **O que isso significa para a ideia do Guilherme [juizo].** Se a peça precisa crescer com ω, então
   para ω limitado por uma constante a escada é polinomial. Isso já se sabe por outro caminho: com ω
   fixo, procurar o clique custa no máximo cerca de n^ω [relato: busca por força bruta, de memória].
   O que estes números acrescentam é que a peça necessária ficou **bem abaixo** de ω: peça 5 para
   ω = 7, peça 6 para ω = 9. Medir essa folga (ω − peça necessária) com ω maior é o próximo passo
   natural.

**Nota (mesmo dia): por 4-clique e no total.** O Guilherme viu que, em 6 vértices, cada 4-clique tem 8
ligações. É isso mesmo: a tabela acima mostra o **total de pares**, e cada par conta uma vez para os
dois lados. Saída de `node ligacoes-4-cliques.js`, com as colunas por 4-clique:

```
n | 4-cliques | por 4-clique: TRIANGULO | por 4-clique: ARESTA | total TRIANGULO | total ARESTA | conferido por contagem
5 | 5 | 4 | 0 | 10 | 0 | sim
6 | 15 | 8 | 6 | 60 | 45 | sim
7 | 35 | 12 | 18 | 210 | 315 | sim
8 | 70 | 16 | 36 | 560 | 1260 | sim
```

Em n = 6: 15 4-cliques × 8 ligações ÷ 2 = 60 pares por triângulo, e 15 × 6 ÷ 2 = 45 por aresta.

## 2026-11-04 — o grafo dos 4-cliques (G4)

**Ideia do Guilherme:** montar um grafo novo, G4. Cada vértice de G4 é um 4-clique de G. Dois vértices de G4 se ligam
quando os 4-cliques dividem um triângulo. Script: `experimentos/grafo-4-cliques.js`.

**Exemplo** (`node grafo-4-cliques.js exemplo`):

```
K6 (todos ligados): G4 tem 15 vértices e 60 arestas | ω(G)=6 | ω(G4)=5
6 vértices sem a aresta 1-2: G4 tem 9 vértices e 24 arestas | ω(G)=5 | ω(G4)=5
```

Em K6, todo vértice de G4 tem grau 8, que é o 4·(n−4) da tabela acima.

**Medição** (`node grafo-4-cliques.js medir 8 3000`, `medir 10 1000`, `medir 12 300`):

```
n=8:  hipótese H ... vale em 2036 de 2036 | ω(G) -> ω(G4): 4->1:272 4->2:511 4->3:75 5->5:533 6->5:357 7->5:216 8->5:72
n=10: hipótese H ... vale em 817 de 817
n=12: hipótese H ... vale em 270 de 270
```

O que a saída mostra:

1. **O clique máximo de G4 não é o clique máximo de G.** Em K6, ω(G) = 6, mas ω(G4) = 5. Em n = 8, grafos com ω(G)
   de 5 a 8 deram todos ω(G4) = 5.
2. **A hipótese H valeu em todos os grafos medidos:** ω(G4) = max(maior c4(t), 5 se ω(G) ≥ 5). Então o clique de G4
   só repete a contagem por triângulo (o teto T), que já era conhecida. [juizo: a razão é que 4-conjuntos que se
   cruzam dois a dois em 3 vértices têm um triângulo comum ou cabem num 5-conjunto; não provado aqui.]
3. **O que um k-clique de G vira em G4** [dedução]: C(k,4) vértices, e cada um tem exatamente 4·(k−4) vizinhos dentro
   desse grupo. Não é um clique de G4; é uma peça regular e densa (em K6: 15 vértices, grau 8). Procurar ω(G) em G4 é
   procurar a maior dessas peças. O núcleo por grau em G4 (tirar quem tem menos de 4·(k−4) vizinhos vivos) é uma
   versão mais fraca do núcleo por triângulo de D3, porque o grau soma os 4 triângulos e D3 olha cada um.

### Núcleo por grau em G4 (2026-11-04)

**Pedido do Guilherme:** testar o núcleo por grau em G4. Para um k candidato, tira o 4-clique que tem menos de
4·(k−4) vizinhos vivos em G4, e repete. Um k-clique nunca perde nada (dedução: dentro dele, cada 4-clique tem
exatamente 4·(k−4) vizinhos). Teto = maior k que sobrevive. Script: `experimentos/grafo-4-cliques.js`, modos
`testemunhas` e `nucleo N Q`.

```
TESTEMUNHA n=10 | ω=4 | nucleo grau=5 | nucleo D3=5
TESTEMUNHA n=12 | ω=5 | nucleo grau=7 | nucleo D3=7
TESTEMUNHA n=14 | ω=5 | nucleo grau=7 | nucleo D3=7
NUCLEO | n=8 | grafos com 4-clique: 2048
  teto = ω: grau em G4 2048 | D3 2048 | os dois iguais entre si: 2048
NUCLEO | n=10 | grafos com 4-clique: 830
  teto = ω: grau em G4 826 | D3 828 | os dois iguais entre si: 828
  passos medio/MAXIMO: grau 1893/7428 | D3 410/1240
  ex de excesso no grau: n=10 ω=6 grau=7 D3=7 ausentes=[3-5,6-7,2-8,4-10]
NUCLEO | n=12 | grafos com 4-clique: 259
  teto = ω: grau em G4 258 | D3 258 | os dois iguais entre si: 259
  passos medio/MAXIMO: grau 6681/30684 | D3 1079/4026
```

O que a saída mostra:

1. **O núcleo por grau erra nos mesmos grafos que D3** (as três testemunhas), e em mais 2 dos 830 em n = 10.
   Ele nunca acertou onde D3 errou: "iguais entre si" 828 = acertos de D3.
2. **Custou mais passos no pior caso** nesta implementação (7428 contra 1240 em n = 10). [juizo: as duas contam
   visitas, mas o grau anda pela lista de vizinhos de G4, que tem até 4·(n−4) por 4-clique.]
3. **Exemplo pequeno de erro:** K10 sem 4 arestas que não se tocam (3-5, 6-7, 2-8, 4-10). ω = 6, os dois núcleos
   dizem 7. [hipotese: K_n menos um emparelhamento é uma família que engana os dois núcleos; não testado.]

Conclusão: em G4, o grau é a mesma informação de D3, só que somada, e por isso mais fraca. Não é exato.

### Família K_n menos emparelhamento (2026-11-04)

**Pedido do Guilherme:** testar a família que enganou os dois núcleos: K_n sem m arestas que não se tocam
(1-2, 3-4, ...). Comando: `node experimentos/grafo-4-cliques.js nucleo emparelhamento 16` (3,0 s). Trecho:

```
n | m | ω | nucleo grau | nucleo D3 | excesso D3
10 | 3 | 7 | 7 | 7 | 0
10 | 4 | 6 | 7 | 7 | 1
10 | 5 | 5 | 7 | 7 | 2
14 | 7 | 7 | 11 | 11 | 4
16 | 3 | 13 | 13 | 13 | 0
16 | 4 | 12 | 13 | 13 | 1
16 | 8 | 8 | 13 | 13 | 5
```

O que a saída mostra (todas as linhas de n = 6 a 16):

1. **ω = n − m** em todas as linhas (BK conferiu).
2. **Os dois núcleos dão sempre o mesmo teto:** n − 3 quando m ≥ 3, e o ω certo quando m ≤ 3 (piso 4 do script em
   n = 6, m = 3).
3. **O erro cresce sem parar:** excesso = m − 3. Em n = 2m (emparelhamento perfeito), ω = m e o núcleo diz 2m − 3.

**Por que n − 3** [dedução]: um triângulo com os 3 vértices em pares diferentes pode crescer para qualquer vértice
que não é ele nem parceiro dele: n − 6 jeitos, e nenhum triângulo tem menos. O núcleo pede pelo menos k − 3. Então,
para todo k ≤ n − 3, nenhum triângulo cai, e o núcleo não tira nada. [juizo: vértice e aresta também passam, pela
saída; não fiz a conta deles.]

**Leitura:** o núcleo só olha contagens perto de cada 4-clique. Neste grafo, toda vizinhança pequena parece um
pedaço de um clique de tamanho n − 3. O defeito só aparece olhando os m pares ao mesmo tempo. [juizo: o corte por
cores do BK pinta cada par com uma cor e daria n − m aqui; não medido nesta rodada.]

### Ligação por aresta no núcleo, e de-para dos cliques (2026-11-04)

**Pedido do Guilherme:** pôr a ligação "4-clique: aresta" nos testes, e mostrar como cada clique de um grafo de 7 ou
8 vértices aparece na tabela de G4. Script: `experimentos/grafo-4-cliques.js`.

**Núcleo grau+aresta** [dedução]: dentro de um k-clique, cada 4-clique divide só 2 vértices com exatamente
6·C(k−4,2) outros. O núcleo agora tira também quem tem menos que isso de vizinhos-por-aresta vivos.

```
TESTEMUNHA n=10 | ω=4 | nucleo grau=5 | grau+aresta=5 | nucleo D3=5
TESTEMUNHA n=12 | ω=5 | nucleo grau=7 | grau+aresta=7 | nucleo D3=7
TESTEMUNHA n=14 | ω=5 | nucleo grau=7 | grau+aresta=7 | nucleo D3=7
NUCLEO | n=10 | grafos com 4-clique: 830
  teto = ω: grau em G4 826 | grau+aresta 826 | D3 828
  grau+aresta melhor que D3: 0 | D3 melhor que grau+aresta: 2
  passos medio/MAXIMO: grau 1893/7428 | grau+aresta 6455/28668 | D3 410/1240
NUCLEO | n=12 | grafos com 4-clique: 259
  teto = ω: grau em G4 258 | grau+aresta 258 | D3 258
```

E em `nucleo emparelhamento 14`, a coluna grau+aresta repete o núcleo grau em todas as linhas (excesso m − 3).
**Leitura:** a ligação por aresta não acertou nenhum grafo a mais, e custou mais passos (28668 contra 7428 no
máximo em n = 10).

**De-para** (`node experimentos/grafo-4-cliques.js depara N AUSENTES`). Cada clique de G vira um bloco de linhas
de G4. Os números abaixo foram conferidos contando dentro da tabela.

```
G: 7 vértices, ausentes [nenhuma] | G4: 35 linhas, 210 ligações por triângulo, 315 por aresta
tamanho k | k-cliques em G | linhas por bloco C(k,4) | lig. triângulo por linha 4(k−4) | lig. aresta por linha 6·C(k−4,2)
4 | 35 | 1 | 0 | 0
5 | 21 | 5 | 4 | 0
6 | 7 | 15 | 8 | 6
7 | 1 | 35 | 12 | 18

G: 8 vértices, ausentes [1-2,3-4,5-6] | G4: 28 linhas, 116 ligações por triângulo, 174 por aresta
{1,3,5,7,8} | 5 | 5 | sim | 4-4 (esperado 4) | 0-0 (esperado 0) | 1357 1358 1378 1578 3578
{2,3,5,7,8} | 5 | 5 | sim | 4-4 (esperado 4) | 0-0 (esperado 0) | 2357 2358 2378 2578 3578
... (8 blocos de 5 linhas; saída inteira pelo comando)
```

No grafo de 8 vértices, os 8 blocos somam 40 linhas, mas G4 só tem 28: blocos vizinhos dividem linhas (1378 está
em {1,3,5,7,8} e em {1,3,6,7,8}). É essa sobreposição que faz cada pedaço parecer parte de um clique maior.

## 2026-11-04 — raio-x do tabuleiro G4 (sem núcleo)

**Pedido do Guilherme:** sair do núcleo e entender melhor o tabuleiro. Para cada linha q de G4 (um 4-clique),
`experimentos/grafo-4-cliques.js raiox` mede sinais locais:

- s3, s2, s1, s0 = quantas outras linhas dividem 3, 2, 1, 0 vértices com q;
- ext = vizinhos comuns dos 4 vértices de q (quantos 5-cliques contêm q);
- minT = menor c4 entre os 4 triângulos de q;
- e se q está dentro de algum clique máximo (rótulo, por BK).

Pergunta: **a linha com o maior sinal está sempre num clique máximo?** Empate no topo conta no pior caso.

```
RAIOX | n=8 | grafos com 4-clique: 1352 | linhas que estão num clique máximo, média: 91.6%
  ... s3 1352/1352 | s2 1081/1352 | s1 886/1352 | ext 1352/1352 | minT 1352/1352
RAIOX | n=10 | grafos com 4-clique: 417 | linhas que estão num clique máximo, média: 84.8%
  ... s3 417/417 | s2 350/417 | s1 215/417 | ext 417/417 | minT 417/417
RAIOX | n=12 | grafos com 4-clique: 125 | linhas que estão num clique máximo, média: 76.2%
  ... s3 122/125 | s2 104/125 | s1 46/125 | ext 123/125 | minT 120/125
```

O que a saída mostra:

1. **s3, ext e minT acertam sempre em n = 8 e 10**, e começam a errar em n = 12 (s3 erra 3 de 125, ext 2, minT 5).
   As falhas estão impressas com as arestas ausentes (comando `raiox medir 12 150`).
2. **s2 e s1 são sinais ruins**: dividir só 1 ou 2 vértices não aponta para o clique máximo.
3. **A fração de linhas que estão num clique máximo cai** com n: 91.6%, 84.8%, 76.2%. O tabuleiro fica com mais
   "linhas de distração".
4. No grafo de 8 vértices sem 1-2, 3-4, 5-6 (`raiox exemplo 8 1-2,3-4,5-6`), as linhas que têm os vértices livres
   7 e 8 têm s3 = 10; as outras, 7. Todas estão num clique máximo.

[juizo: o topo de s3 é um bom primeiro passo de uma busca, mas não um certificado; uma regra local de uma linha
sozinha erra em n = 12, como já tinha acontecido com as peças.]

## ω = 11 e 13: a folga (acréscimo de 2026-11-04)

Pedido do Guilherme: medir a folga entre ω e a peça necessária com ω maior. Script:
`node nucleo-j.js omegafixo N Q W 7` (peças de 4 a 7; cada núcleo começa do teto do anterior, o que
não muda o resultado: a rodada ω = 9, n = 18 repetiu os mesmos números). Rodadas: W = 11 com
N = 16, 20, 24 (Q = 300); W = 13 com N = 18, 22, 26 (Q = 200).

Acerto / maior erro, das linhas `nucleoJ:`:

| ω | n | peça 4 | peça 5 | peça 6 | peça 7 |
|--:|--:|---|---|---|---|
| 11 | 16 | 94.00% / 1 | 100.00% / 0 | 100.00% / 0 | 100.00% / 0 |
| 11 | 20 | 83.33% / 2 | 98.00% / 1 | 100.00% / 0 | 100.00% / 0 |
| 11 | 24 | 75.00% / 2 | 97.33% / 1 | 100.00% / 0 | 100.00% / 0 |
| 13 | 18 | 85.50% / 2 | 99.50% / 1 | 100.00% / 0 | 100.00% / 0 |
| 13 | 22 | 62.00% / 3 | 91.00% / 2 | 99.00% / 1 | 100.00% / 0 |
| 13 | 26 | 40.50% / 4 | 89.50% / 3 | 99.00% / 2 | 99.50% / 1 |

Passos MÁXIMO, ω = 13, n = 26: `5600942` (peça 4), `35511375` (5), `141650333` (6), `288107841` (7).

**Correção da seção anterior.** O item 1 dela ("com ω fixo, o erro não sobe com n") vale para ω = 7,
e não em geral. Com ω = 11 e 13, o erro **sobe** com n: a peça 4 vai de 85.50% para 40.50% de acerto
quando n vai de 18 a 26 (ω = 13). O item 3 ("acompanha ω, não n") fica errado do jeito que foi
escrito: a peça necessária depende das duas coisas.

Menor peça sem erro na amostra (folga = ω − peça):

| ω | n | menor peça sem erro | folga |
|--:|--:|--:|--:|
| 7 | 12–30 | 5 | 2 |
| 9 | 14–26 | 6 (a 5 errou em n = 22) | 3 |
| 11 | 16–24 | 6 | 5 |
| 13 | 18 | 6 | 7 |
| 13 | 22 | 7 | 6 |
| 13 | 26 | maior que 7 (não medido acima de 7) | menos de 6 |

Leitura:

1. **A folga cresce com ω**, de 2 (ω = 7) até 7 (ω = 13, n = 18). A peça necessária fica bem abaixo do
   clique.
2. **Mas, com ω alto, a peça necessária também sobe com n.** Para ω = 13 ela passa de 6 (n = 18) para
   7 (n = 22) e para mais de 7 (n = 26). Então a folga encolhe quando o grafo cresce.
3. **O erro da peça 4 mostra o mesmo de forma mais clara:** 85.50%, 62.00% e 40.50% de acerto para
   ω = 13 e n = 18, 22 e 26.
4. **Para a ideia do Guilherme [juizo]:** a escada de peças é polinomial em cada degrau. O degrau que
   basta depende de ω e de n juntos, e sobe quando os dois sobem. Isso é o que a claim L4 prevê. A
   pergunta que sobra é a **taxa**: quanto a peça necessária sobe por vértice a mais. Estas amostras
   (200 a 300 grafos, só sorteio) são pequenas demais para medir essa taxa.

### Por que o topo de s3 errou em n = 12 (2026-11-04)

**Pedido do Guilherme:** abrir um dos grafos em que s3 errou. Comandos: `raiox exemplo 12 AUS` e `depara 12 AUS`,
com AUS = `1-2,2-4,3-5,4-5,3-6,4-6,2-7,4-7,6-7,2-8,4-8,5-8,1-9,2-9,3-9,4-9,7-9,8-9,2-10,3-10,4-10,6-10,7-10,8-10,9-10,4-11,7-12,11-12`.

```
G: 12 vértices ... | ω=5 | linhas de G4: 18
linha (vértices) | s3 | ext | num clique máximo?
{1,7,8,11}   | 6 | 1 | sim
{1,5,6,11}   | 6 | 0 | nao
{1,3,8,11}   | 6 | 1 | sim
linhas num clique máximo: 5 de 18
cliques maximais: {1,3,7,8,11} (o único 5-clique) e 13 4-cliques soltos
```

(O script imprime o nome da linha colando os números, então "15611" = {1,5,6,11}.)

**O que aconteceu:** três linhas empataram no topo com s3 = 6, e uma delas, {1,5,6,11}, não está no 5-clique.
Pelo `depara`, os 6 vizinhos-por-triângulo dela são {2,5,6,11}, {1,5,7,11}, {1,6,8,11}, {5,6,9,11}, {1,5,10,11} e
{1,5,6,12}. Cada um entra com um vértice novo **diferente**: 2, 7, 8, 9, 10, 12.

**A forma que engana — "flor":** a linha está muito ligada, mas cada ligação aponta para um lado. Num clique de
verdade, as ligações **concordam**: no 5-clique {1,3,7,8,11}, os vizinhos de {1,7,8,11} dentro do bloco entram
todos pelo mesmo vértice, o 3.

- s3 conta ligações, mesmo quando apontam para lados diferentes; por isso a flor empata com o clique.
- ext conta só os vértices que estendem os 4 triângulos ao mesmo tempo (ligações que concordam); aqui ext separa
  certo: 1 contra 0.

[hipotese: as 2 falhas de ext em n = 12 são a mesma forma um andar acima — uma flor de 5-cliques que não fecha
num 6-clique; não conferido.]

### A falha de ext em n = 12: a flor um andar acima (2026-11-04)

**Pedido do Guilherme:** abrir uma falha de ext. Comandos: `raiox exemplo 12 AUS` e `depara 12 AUS`, com AUS =
`2-4,1-5,2-5,3-5,4-5,2-7,4-7,3-8,6-8,4-9,5-9,2-10,7-10,8-10,2-11,5-11,7-11,9-11,3-12,5-12,6-12,7-12,11-12`.

```
G: 12 vértices ... | ω=6 | linhas de G4: 37
linha (vértices) | s3 | ext | num clique máximo?
{1,3,6,9}   | 14 | 3 | nao
{1,3,6,10}  | 14 | 3 | sim
cliques maximais: {1,3,4,6,10,11} (o único 6-clique), {1,2,3,6,9}, {1,3,6,7,9}, {1,3,6,9,10}, {1,2,8,9,12}, ...
```

**A hipótese da rodada anterior se confirma neste grafo.** As duas linhas empatam em s3 = 14 e em ext = 3:

- {1,3,6,9} cresce para 2, 7 e 10, e esses três **não se ligam entre si**: 2-7, 2-10 e 7-10 estão na lista de
  ausentes. Então ela vira três 5-cliques separados ({1,2,3,6,9}, {1,3,6,7,9}, {1,3,6,9,10}, todos maximais no
  `depara`) que não fecham num 6-clique. É a **flor de 5-cliques**.
- {1,3,6,10} cresce para 4, 9 e 11, e 4-11 **se liga** (não está na lista de ausentes). Isso fecha o 6-clique
  {1,3,4,6,10,11}.

**O padrão das duas falhas:**

| andar | sinal | engana com | o que separa |
|---|---|---|---|
| 4-cliques | s3 (ligações por triângulo) | flor de 4-cliques | ext: as ligações concordam num vértice? |
| 5-cliques | ext (vértices que estendem) | flor de 5-cliques | os vértices de ext se ligam entre si? |

[juizo: cada andar conserta a flor do andar de baixo olhando um andar acima. Perguntar "os vértices de ext formam
um clique, e de que tamanho?" é rodar a mesma busca de novo dentro de ext, que é o que o BK já faz. Então este
caminho, sozinho, volta para a busca.]

## A peça mínima de cada grafo (acréscimo de 2026-11-04)

Perguntas do Guilherme: qual é a taxa de crescimento da peça, se cada grafo tem a sua peça e se ela é
fácil de achar. Script: `node nucleo-j.js minimo N Q W JMAX`. Para cada grafo com ω = W, o script sobe
j a partir de 4 e para no primeiro j cujo teto é igual a ω. Esse j é a "peça mínima" do grafo. A
semente é outra (`rng(5050 + ...)`, `nucleo-j.js` linha 93), então os grafos são outros que os da seção anterior. Médias e porcentagens
vêm de `media.js` (scratchpad da sessão) aplicado às linhas `MINIMO`.

| ω | n | peça mínima (peça:grafos) | peça média | precisaram de mais que 4 | pior |
|--:|--:|---|--:|--:|--:|
| 9 | 14 | 4:190 5:9 6:1 | 4.05 | 5.0% | 6 |
| 9 | 18 | 4:190 5:10 | 4.05 | 5.0% | 5 |
| 9 | 22 | 4:189 5:11 | 4.05 | 5.5% | 5 |
| 9 | 26 | 4:183 5:16 6:1 | 4.09 | 8.5% | 6 |
| 9 | 30 | 4:192 5:8 | 4.04 | 4.0% | 5 |
| 11 | 16 | 4:135 5:12 6:3 | 4.12 | 10.0% | 6 |
| 11 | 20 | 4:121 5:26 6:2 7:1 | 4.22 | 19.3% | 7 |
| 11 | 24 | 4:103 5:44 6:3 | 4.33 | 31.3% | 6 |
| 11 | 28 | 4:100 5:48 6:2 | 4.35 | 33.3% | 6 |
| 13 | 18 | 4:123 5:24 6:3 | 4.20 | 18.0% | 6 |
| 13 | 22 | 4:92 5:52 6:4 7:2 | 4.44 | 38.7% | 7 |
| 13 | 26 | 4:65 5:72 6:10 7:3 | 4.67 | 56.7% | 7 |
| 13 | 30 | 4:54 5:79 6:15 7:2 | 4.77 | 64.0% | 7 |

Em nenhum dos 2200 grafos (soma dos `grafos=` das linhas `MINIMO`) a subida parou com teto = j (coluna `pararam com teto = j: 0` em todas as
linhas).

Leitura:

1. **Cada grafo tem uma peça (dedução).** Com j = ω + 1 não existe nenhum j-clique, e `tetoJ` devolve
   j − 1 = ω. Então a peça mínima existe e é no máximo ω + 1. Mas a peça ω + 1 custa o mesmo que listar
   todos os cliques, o que é força bruta.
2. **A maioria dos grafos precisa de pouco.** Na amostra, quase todos pararam na peça 4 ou 5, e o pior
   foi 7.
3. **A taxa.** Com ω = 9, a peça média fica parada (4.05 a 4.09). Com ω = 13, ela sobe: 4.20, 4.44,
   4.67 e 4.77 para n = 18, 22, 26 e 30. [juizo] A subida parece desacelerar, mas quatro pontos e 150
   grafos não bastam para dizer a forma da curva. A média de sorteio também não mede o pior caso, que é o
   critério do lab. O pior caso é raro: a semente `rng(3030 + ...)` (`nucleo-j.js` linha 81), na seção anterior, achou com ω = 13 e n = 26 um
   grafo que precisou de mais que 7, e esta semente não achou nenhum.
4. **Achar a peça certa não é fácil, porque não dá para saber que chegou.** O núcleo devolve só um teto.
   Para saber que o teto é ω, é preciso de um clique daquele tamanho na mão (uma testemunha). A
   certificação sem testemunha (teto = j, ou seja, o próprio j já é ω) aconteceu 0 vezes. Sem testemunha,
   quem sobe a escada não sabe onde parar. Achar a testemunha é o problema original.

## 2026-11-04 — outras formas de guardar os 4-cliques

**Pedido do Guilherme:** a matriz de adjacência de G4 pode não ser a melhor forma; procurar outras e testar.
Script: `experimentos/representacoes-4-cliques.js`. Cada forma vira um método. Todos contam passos do mesmo jeito,
e os cinco exatos têm de dar o mesmo ω (o script para se não der).

| forma | o que guarda | como acha ω |
|---|---|---|
| BASE | nada novo (G) | BK com corte por cores (referência) |
| ARESTA | para cada aresta uv, o "link" N(u)∩N(v); os 4-cliques com uv são as arestas do link | 2 + maior ω de um link |
| TRIANGULO | para cada triângulo, os vértices que o completam a 4-clique | 3 + maior ω desse grupo |
| PESOS | matriz n×n: W(u,v) = quantos 4-cliques contêm uv (= Mᵀ·M, M = incidência 4-clique × vértice) | piso guloso por W, depois BASE |
| AUSENTES | só as arestas que faltam; 4-clique = 4-conjunto sem aresta ausente | ω = n − menor cobertura das ausentes |
| MS2 / MS4 | pesos contínuos nos vértices, sobre arestas / sobre 4-cliques | sobe a função até parar e lê o suporte (não exato) |

**Saída** (`denso 12 500`, `denso 16 300`, `denso 20 150`, passos médio/MÁXIMO):

```
n=12: BASE=112/256 | ARESTA=352/3025 | TRIANGULO=432/4331 | PESOS=380/1300 | AUSENTES=144/232
      MS2 488/500 | MS4 432/434 com ω>=4
n=16: BASE=204/544 | ARESTA=1286/13911 | TRIANGULO=2222/30740 | PESOS=978/3622 | AUSENTES=259/364
      MS2 291/300 | MS4 291/292 com ω>=4
n=20: BASE=338/630 | ARESTA=3382/31712 | TRIANGULO=7433/95489 | PESOS=2152/8268 | AUSENTES=419/696
      MS2 129/150 | MS4 138/150 com ω>=4 (passos MAX 9723240)
```

`emparelhamento 24` (K_n sem m arestas que não se tocam), passos:

```
n | m | ω | BASE | ARESTA | TRIANGULO | PESOS | AUSENTES
24 | 6 | 18 | 583 | 6950 | 43116 | 14896 | 388
24 | 12 | 12 | 469 | 6382 | 37212 | 11113 | 547
```

Nas 5 testemunhas (`testemunhas`), todos os exatos acertam; MS2 erra 1 (a flor de 4-cliques de n = 12), MS4 acerta
as 5.

O que a saída mostra:

1. **Guardar os 4-cliques custa caro de saída.** ARESTA, TRIANGULO e PESOS ficam muito acima de BASE no pior caso
   (em n = 20: 31712, 95489 e 8268 contra 630). [juizo: listar os 4-cliques é pagar até C(n,4) antes de começar;
   o BK só paga o que explora.]
2. **AUSENTES é a única forma que às vezes ganha de BASE.** Pior caso menor em n = 12 (232 contra 256) e n = 16
   (364 contra 544), maior em n = 20 (696 contra 630). No emparelhamento, ganha quando faltam poucas arestas
   (388 contra 583 com m = 6) e perde quando faltam muitas (547 contra 469 com m = 12).
3. **MS4 acerta mais que MS2** (138 contra 129 de 150 em n = 20, e acerta a flor que MS2 erra), mas não é exato e
   custa muito mais passos.

[juizo: a melhor forma depende de quantas arestas faltam: grafo denso → olhar as ausentes; grafo ralo → BK no G.
Nenhuma forma baseada em 4-cliques ganhou.]

## O 4-clique como unidade: pares não bastam (acréscimo de 2026-11-04)

Enquadramento do Guilherme: o 4-clique é a **unidade** (como um vértice) e o grafo original serve só para
comparação. A pergunta testada: olhando só as relações entre **pares** de unidades (quantos vértices dividem: 3, 2,
1 ou 0), dá para saber o ω?

Fonte: `node experimentos/unidades-pares.js`. Compara K5 (ω = 5) com a FLOR (triângulo {0,1,2} e pétalas 3..7
ligadas só ao triângulo; ω = 4):

```
== K5 (ω=5): 5 unidades
  pares por vértices em comum: {"3":10}
  trios por vértices em comum: {"2":10}
== FLOR (ω=4): 5 unidades
  pares por vértices em comum: {"3":10}
  trios por vértices em comum: {"3":10}
```

Os dois têm 5 unidades e os 10 pares dividem 3 vértices: **pelos pares, os dois tabuleiros são iguais**, e o ω é
diferente. Então nenhuma regra que olhe só pares de unidades separa um 5-clique de uma flor. O que separa é o
**trio**: no 5-clique, três unidades dividem 2 vértices; na flor, dividem 3.

[hipotese: para tratar o 4-clique como unidade sem voltar aos vértices, a relação mínima é de trios (o que três
unidades dividem), não de pares. É o mesmo defeito que derrubou s3 e ext: os dois só olhavam pares.]

## Subindo a fita a partir dos 4-cliques (acréscimo de 2026-11-04)

Pedido do Guilherme: tirar os 4-cliques que usam aresta faltante e ver como a fita fica quando se sobe as camadas.
Correção da seção anterior: "pares não bastam" vale para unidades **sem nome**. Na fita cada unidade tem nome (os
seus 4 vértices), e com o nome a subida é exata.

Regra de subida (D1): um (k+1)-conjunto é clique se e só se todos os seus k-subconjuntos estão vivos. Na prática:
1. **ligar**: duas unidades que dividem k−1 vértices (em k = 4, a ligação "4-clique: triângulo") dão um candidato;
2. **conferir**: o candidato só sobe se os outros k−1 subconjuntos dele também estão vivos.

A ligação sozinha **não** garante o 5-clique. Na flor, {T+a} e {T+b} estão ligadas, mas a e b não se ligam, e falta
a unidade com a e b. Uma conferência resolve: basta olhar a unidade que contém os dois vértices de fora.

Fonte: `node experimentos/subida-fita.js exemplo 8 "4-5,4-6,4-7,4-8"`:

```
camada k | vivos | candidatos (pares ligados) | falharam na conferência | passos | exemplo de falha
2 | 24 | 28 | 0 | 28 | -
3 | 38 | 50 | 12 | 100 | 14 + 15 + 45
4 | 36 | 48 | 12 | 132 | 124 + 125 + 245
5 | 21 | 25 | 4 | 92 | 1234 + 1235 + 2345
6 | 7 | 7 | 0 | 35 | -
7 | 1 | 1 | 0 | 6 | -
```

(Na camada 5, as unidades 1234 e 1235 estão ligadas, mas falta 2345, porque 4-5 é aresta faltante.)

Custo no pior caso, contra o BK (`denso N 200`; `emparelhamento 20`), passos médio/MÁXIMO:

```
n=10: SUBIDA 527/4097    | BK 83/130
n=12: SUBIDA 1538/20481  | BK 113/231
n=14: SUBIDA 5183/98305  | BK 156/288
n=16: SUBIDA 11178/234015| BK 202/544
emparelhamento n=20, m=5 (ω=15): SUBIDA 1825006 | BK 411
  vivos por camada: L4=4090 L5=11584 L6=24650 L7=40140 L8=50445 L9=48940 L10=36365 ... L15=32
```

O que a saída mostra:

1. **A subida é exata**: deu o mesmo ω do BK em todos os grafos medidos (o script para com erro se diferir).
2. **A fita tem uma barriga.** As camadas crescem até perto de ω/2 e depois encolhem. No pior grafo de n = 14
   (K14), L7 = 3432 = C(14,7). A subida passa por todas as camadas, e o custo é o tamanho da barriga.
3. Por isso perde do BK por ordens de grandeza (234015 contra 544 em n = 16).

[hipotese: para a subida ficar barata é preciso não subir a barriga inteira: ou cortar unidades que não chegam a um
clique grande (é o núcleo de novo), ou descer de cima (testar os conjuntos grandes primeiro, que é o AUSENTES).]

## O que os índices da camada 4 dizem sobre os pares que formam um 5-clique (acréscimo de 2026-11-04)

Pedido do Guilherme: procurar nos índices originais (combToIndex lexicográfico, camada 4) uma pista sobre quais pares
de 4-cliques conferir para formar um 5-clique.

Fonte: `node experimentos/indices-pares-4-cliques.js exemplo 8`:

```
tira | 4-conjunto | índice | trecho (3 primeiros) | início do trecho | posição no trecho
5 | 1234 | 0 | 123 | 0 | 0
4 | 1235 | 1 | 123 | 0 | 1
3 | 1245 | 5 | 124 | 5 | 0
2 | 1345 | 15 | 134 | 15 | 0
1 | 2345 | 35 | 234 | 35 | 0
```

Pistas (a 1 e a 2 são dedução a partir da ordem lexicográfica, já usada em `peneira-indice.js`):

1. **O par que liga fica no mesmo trecho.** Os 4-conjuntos com os mesmos 3 primeiros vértices (a,b,c) ficam seguidos
   na fita: um trecho de n − c bits, um bit para cada último vértice. O par 1234 + 1235 são os bits 0 e 1 do trecho 123.
2. **As conferências estão em trechos conhecidos, na mesma posição.** Para o par {a,b,c,d} + {a,b,c,e}, as outras
   três peças são o bit e dos trechos (a,b,d), (a,c,d) e (b,c,d). Então não é preciso conferir par a par: os
   5-cliques que começam em {a,b,c,d} são o E (AND) dos trechos (a,b,c), (a,b,d), (a,c,d) e (b,c,d), olhando só
   acima de d.
3. **O trecho (a,b,c) é a vizinhança comum de a, b e c acima de c** (quando abc é triângulo). Medido:
   `conferir N 200` deu igual em 8082/8082 (n = 10), 29506/29506 (n = 14), 60012/60012 (n = 18) e 110502/110502
   (n = 22) trechos.

Custo de ir da camada 4 à 5 (`conferir N 200`, passos médio/MÁXIMO; PARES = par a par, TRECHOS = E de 4 trechos):

```
n=10: PARES 121/1008    | TRECHOS 158/840
n=14: PARES 1285/8008   | TRECHOS 976/4004
n=18: PARES 4743/28704  | TRECHOS 2606/10868
n=22: PARES 14674/97710 | TRECHOS 6131/27744
```

Os dois jeitos deram os mesmos 5-cliques em 200/200 grafos em cada n.

O que a saída mostra: o índice troca "conferir pares" por "4 palavras por 4-clique", e isso corta o pior caso para
metade ou menos (8008 → 4004 em n = 14). Mas ainda paga 1 vez por 4-clique vivo. [juizo: em n = 14 o pior caso
4004 é 4 × C(14,4) = 4 × 1001, ou seja, o grafo completo.] E o E de trechos é a mesma conta que o BK com bits faz
(cortar a vizinhança comum), feita para todos os 4-cliques em vez de só os que o corte deixa.

## O 4-clique visto pelas arestas: adjacentes e paralelas (acréscimo de 2026-11-04)

Observação do Guilherme: olhando as arestas, o 4-clique é uma peça homogênea; entre duas arestas só existem duas
relações, **adjacentes** (dividem 1 vértice) e **paralelas** (não dividem nenhum).

Contagem (`node experimentos/pares-paralelos.js contar`):

```
k | arestas | pares adjacentes | pares paralelos | por aresta: adjacentes | por aresta: paralelas
3 | 3 | 3 | 0 | 2 | 0
4 | 6 | 12 | 3 | 4 | 1
5 | 10 | 30 | 15 | 6 | 3
```

O 4-clique é o **menor** clique que tem par paralelo: cada aresta tem exatamente 1 paralela. São 3 pares paralelos,
e cada um sozinho já define o 4-clique (as 2 arestas paralelas mais as 4 cruzadas).

**Teste: usar o par paralelo como peça.** Grafo H': vértice = aresta de G; duas arestas se ligam quando são
paralelas e as 4 cruzadas existem. m arestas duas a duas ligadas juntam um 2m-clique (dedução: cada dois vértices
estão na mesma aresta ou em duas arestas ligadas). Para o ímpar, os vértices de G entram como peças de peso 1, e as
arestas pesam 2. ω(G) = maior peso de clique em H'. **O clique procurado fica pela metade.**

Medido: H' deu o mesmo ω do BK em todos os grafos (`denso 8..14 100` e `emparelhamento 16`; o script para com erro
se diferir).

Sem cuidado, explode: um 2m-clique vira muitos emparelhamentos iguais (simetria). Variante **ordenado**: duas arestas
só se ligam se os intervalos não se cruzam (b < c), e a peça de peso 1 fica acima de todas. Assim cada clique vira
um só emparelhamento ((v1v2)(v3v4)…). Passos médio/MÁXIMO:

```
                         sem ordem                ordenado            BK(G)
denso n=12:  H' 17411/595033   →   1604/3999   | 112/178
denso n=14:  H' 81668/2614006  →   3562/9916   | 154/270  (montar H', MAX 5061)
emparelhamento n=16 m=4 (ω=12): sem ordem 6934561 → ordenado 8739 (montar 8182) | BK 269
```

O que a saída mostra:

1. **A quebra de simetria é o que salva**: em n = 14, o pior caso cai de 2614006 para 9916.
2. Ordenado, quase todo o custo é **montar** H' (8182 de 8739 em n = 16, m = 4). A busca em si custou
   8739 − 8182 = 557 [juizo: subtração das duas colunas], contra 269 do BK em G.
3. Montar é polinomial [juizo: um passo por par de arestas, perto de n⁴/8], e a parte exponencial é a busca.
   Mesmo assim, ainda perde do BK em G no pior caso medido.

[hipotese: o ganho de "clique pela metade" só aparece se a busca em H' crescer mais devagar que a de G quando n
sobe; com n ≤ 16, ainda não dá para ver.]

### Só a busca em H', com n maior (acréscimo de 2026-11-04)

Fonte: `node experimentos/pares-paralelos.js busca 22 60 ordenado` (60 grafos densos sorteados por n; a busca é o
total menos a montagem de H'):

```
n | DENSO: BK(G) MAX | busca H' MAX | razão busca/BK | montar H' MAX || EMPAR. m=n/4: BK | busca H' || m=n/2: BK | busca H'
8 | 81 | 337 | 4.16 | 546 || 75 | 95 || 61 | 81
12 | 170 | 2231 | 13.12 | 2619 || 157 | 265 || 127 | 225
16 | 534 | 10973 | 20.55 | 8343 || 269 | 557 || 217 | 481
20 | 733 | 46983 | 64.10 | 20179 || 411 | 1021 || 331 | 881
22 | 1106 | 81041 | 73.27 | 29191 || 499 | 1363 || 397 | 1145
```

O que a saída mostra: **a hipótese caiu.** A busca em H' cresce **mais rápido** que o BK em G: a razão no pior caso
sobe de 4.16 (n = 8) para 73.27 (n = 22). No emparelhamento a razão fica entre 1.3 e 2.9, sem cair.
[juizo: o clique pela metade não compensa ter perto de n²/2 peças em vez de n; o corte por cores em H' é mais fraco,
porque uma cor de H' junta arestas e não vértices.]

### Crescimento, não tamanho (acréscimo de 2026-11-04)

Ponto do Guilherme: passos a mais em n pequeno não importam; o que importa é o crescimento, porque o polinomial vence
o exponencial quando n sobe. Teste: expoente local p = ln(passos(n+2)/passos(n)) / ln((n+2)/n). Se o crescimento for
polinomial de grau d, p para perto de d; se for exponencial, p sobe junto com n.

Fonte: `node experimentos/crescimento.js 22 60` (lê `pares-paralelos.js busca 22 60 ordenado`):

```
n→n+2 | BK(G) denso | busca H' denso | montar H' | BK(G) emp n/4 | busca H' emp n/4
8→10  | 1.8 | 3.1  | 3.8 | 1.9 | 2.7
12→14 | 2.7 | 3.0  | 4.4 | 2.0 | 2.9
16→18 | 0.8 | 2.3  | 3.4 | 2.0 | 3.0
18→20 | 2.1 | 11.2 | 4.5 | 1.8 | 2.4
20→22 | 4.3 | 5.7  | 3.9 | 2.0 | 3.0
```

O que a saída mostra:

1. **Montar H' é polinomial**: p fica perto de 4 (de 3.4 a 4.5), como a conta n⁴/8 previa.
2. **No emparelhamento, os dois são polinomiais até aqui**: BK com p perto de 2, busca em H' com p perto de 2.5–3.
   Nessa família o BK já é polinomial, então o H' não tem como ganhar no crescimento.
3. **Nos densos sorteados, o p pula muito** (busca H': 3.1, 6.5, 3.0, 8.5, 2.3, 11.2, 5.7). O pior caso de 60
   grafos sorteados é ruidoso demais para dizer se o crescimento é polinomial ou exponencial com n ≤ 22.
4. **A subida da fita é exponencial no pior caso**, e isso não depende de medida (dedução): no grafo completo K_n, a
   camada do meio tem C(n, n/2) peças vivas, e a subida passa por todas. C(n, n/2) cresce como 2ⁿ/√n.

[relato: clique máximo é NP-difícil (Karp, 1972). Um método exato que fosse polinomial em TODO grafo provaria
P = NP. Então "polinomial" aqui só pode ser afirmado por prova, não por medida em n pequeno.]
[hipotese: para medir crescimento sem ruído, usar uma família fixa e difícil para o BK, em vez do pior caso de
sorteio.]

### Crescimento numa família fixa (acréscimo de 2026-11-04)

Famílias: G(n,1/2) com semente fixa, **mediana** de 101 grafos por n (a mediana não pula como o máximo), e Paley
P(p) para p = 5, 13, 17, 29 (p primo ≡ 1 mod 4; o limite de 30 vértices vem das máscaras de 32 bits).

Fontes: `node experimentos/pares-paralelos.js familia 28 101 ordenado` e `node experimentos/subida-fita.js familia 30 101`.

```
n  | ω med | BK(G) | busca H' | SUBIDA || p BK | p busca H' | p SUBIDA
8  | 3 | 45  | 51    | 55   || -   | -   | -
12 | 4 | 94  | 275   | 203  || 1.5 | 4.4 | 3.4
16 | 5 | 151 | 1027  | 525  || 2.0 | 6.3 | 3.1
20 | 5 | 236 | 3653  | 1279 || 2.1 | 7.2 | 4.2
24 | 6 | 310 | 8012  | 2322 || 0.7 | 3.7 | 3.5
28 | 6 | 485 | 18141 | 4367 || 2.9 | 6.3 | 4.5
PALEY 29 (ω=4): BK 965 | busca H' 25954 | SUBIDA 3147
```

(As linhas de n = 10, 14, 18, 22, 26 e 30 estão na saída completa e seguem o mesmo padrão.)

O que a saída mostra:

1. Em G(n,1/2), até n = 28, **os três parecem polinomiais**: BK com p perto de 2, SUBIDA perto de 3–4.5, busca em
   H' entre 3.1 e 7.2. Nenhum p sobe de forma clara.
2. **O BK tem o menor p em todo n medido.** Nem a subida nem H' crescem mais devagar que ele nesta família.
3. Em Paley 29, H' perde feio (25954 contra 965); a subida fica 3 vezes atrás do BK.

[juizo: G(n,1/2) com n ≤ 30 não é difícil de verdade, porque ω fica pequeno (mediana 6 em n = 28). A barriga da
fita só aparece quando ω é grande. Por isso todos parecem polinomiais aqui.]
[relato: a literatura diz que o número de cliques de G(n,1/2) cresce como n^{c·log n}, mais rápido que qualquer
polinômio e mais devagar que 2ⁿ; de memória, não conferido nesta sessão.]

### Crescimento com n grande (acréscimo de 2026-11-04)

Pedido do Guilherme: "pode fazer para n bem maior". Script novo sem o teto de 30 vértices (conjuntos de várias
palavras), com os mesmos métodos e a mesma unidade de passo: `experimentos/crescimento-grande.js`. Conferido contra
os números anteriores: `node experimentos/crescimento-grande.js 0.5 101 120 8,12,16,20` repete as medianas de
`subida-fita.js familia` e `pares-paralelos.js familia` (BK 45/94/151/236, SUBIDA 55/203/525/1279, busca H'
51/275/1027/3653). Teto: um método sai dos n seguintes quando passa de 120 s somados num n ("—").

`node experimentos/crescimento-grande.js 0.5 21 120 16,24,32,48,64,96,128,192,256`:

```
n | ω med | BK | SUBIDA | H' montar | H' busca || p BK | p SUBIDA | p H' montar | p H' busca | segundos BK/SUBIDA/H'
16 | 5 | 151 | 523 | 1897 | 1072 || - | - | - | - | 0.0/0.0/0.0
24 | 6 | 326 | 2280 | 10510 | 8256 || 1.9 | 3.6 | 4.2 | 5.0 | 0.0/0.0/0.0
32 | 6 | 627 | 7011 | 32721 | 31149 || 2.3 | 3.9 | 3.9 | 4.6 | 0.0/0.1/0.1
48 | 7 | 2012 | 36990 | 162721 | 170742 || 2.9 | 4.1 | 4.0 | 4.2 | 0.0/0.2/1.3
64 | 8 | 4585 | 129348 | 525226 | 569490 || 2.9 | 4.4 | 4.1 | 4.2 | 0.0/0.8/4.6
96 | 9 | 22850 | 960315 | 2639724 | 3125134 || 4.0 | 4.9 | 4.0 | 4.2 | 0.0/6.0/28.2
128 | 10 | 76315 | 3882703 | 8359309 | 11489928 || 4.2 | 4.9 | 4.0 | 4.5 | 0.2/39.3/230.4
192 | 11 | 498228 | 39312017 | — | — || 4.6 | 5.7 | - | - | 1.0/497.5/0.0
256 | 12 | 2146743 | — | — | — || 5.1 | - | - | - | 3.8/0.0/0.0
```

`node experimentos/crescimento-grande.js 0.9 21 120 12,16,20,24,32,40,48,64,96`:

```
n | ω med | BK | SUBIDA | H' montar | H' busca || p BK | p SUBIDA | p H' montar | p H' busca | segundos BK/SUBIDA/H'
12 | 8 | 149 | 3187 | 2179 | 1049 || - | - | - | - | 0.0/0.0/0.0
16 | 10 | 255 | 31156 | 7137 | 5618 || 1.9 | 7.9 | 4.1 | 5.8 | 0.0/0.2/0.0
20 | 12 | 455 | 160390 | 16819 | 17318 || 2.6 | 7.3 | 3.8 | 5.0 | 0.0/1.7/0.0
24 | 14 | 785 | 1095717 | 35041 | 65101 || 3.0 | 10.5 | 4.0 | 7.3 | 0.0/16.0/0.1
32 | 16 | 2471 | 19688136 | 109533 | 512870 || 4.0 | 10.0 | 4.0 | 7.2 | 0.0/396.7/1.1
40 | 19 | 10576 | — | 269251 | 4388420 || 6.5 | - | 4.0 | 9.6 | 0.0/0.0/44.6
48 | 21 | 21640 | — | 554706 | 23187130 || 3.9 | - | 4.0 | 9.1 | 0.0/0.0/266.6
64 | 25 | 150176 | — | — | — || 6.7 | - | - | - | 0.3/0.0/0.0
96 | 30 | 5845792 | — | — | — || 9.0 | - | - | - | 9.9/0.0/0.0
```

O que a saída mostra:

1. **Montar H' é polinomial de verdade**: p = 3.9 a 4.2 nas duas famílias, até n = 128 (metade) e n = 48 (denso).
2. **Nenhuma busca é polinomial.** O p sobe com n em todos os métodos:
   - BK: de 1.9 para 5.1 (metade, até n = 256) e de 1.9 para 9.0 (denso, até n = 96);
   - SUBIDA: de 7.9 para 10.5 no denso, já em n = 24 (é a barriga da fita);
   - busca em H': de 5.8 para 9.6 no denso.
3. **O BK fica na frente em todo n e nas duas famílias.** Na metade, em n = 128, a busca em H' gasta 11489928 passos
   contra 76315 do BK. No denso, em n = 48, gasta 23187130 contra 21640.
4. Na metade, entre n = 48 e 128, o p da busca em H' (4.2–4.5) ficou perto do p do BK (2.9–4.2), mas a distância
   não diminuiu: 170742/2012, 569490/4585, 3125134/22850, 11489928/76315 [juizo: as razões são perto de 85, 124, 137
   e 150, ou seja, ainda crescem].

[juizo: a parte polinomial (montar a peça) funciona; a parte que cresce rápido é sempre a busca, e o corte do BK
continua sendo o mais forte.]

## Regra dos índices: k-cliques que formam um (k+1)-clique (acréscimo de 2026-11-04)

Pedido do Guilherme: olhar os índices dos 4-cliques que formam um 5-clique entre si, depois os dos 5-cliques que
formam um 6-clique, e procurar uma regra.

Fonte: `node experimentos/indices-subida.js exemplo 8` (trechos):

```
5-conjunto 12345 | tira | subconjunto | índice | salto até o próximo | R1 prevê
                   x5=5 | 1234 | 0  | 1  | 1
                   x4=4 | 1235 | 1  | 4  | 4
                   x3=3 | 1245 | 5  | 10 | 10
                   x2=2 | 1345 | 15 | 20 | 20
                   x1=1 | 2345 | 35 | -  | -
6-conjunto 123456 | x6..x1 | 12345 12346 12356 12456 13456 23456 | índices 0 1 4 10 20 35 | saltos 1 3 6 10 15
6-conjunto 134678 | x6..x1 | índices 23 24 25 29 33 53 | saltos 1 1 4 4 20
```

Regras (dedução; S = x1 < … < x(k+1), D_i = S sem x_i):

- **Ordem fixa.** Os k+1 filhos ficam sempre na ordem D_(k+1), D_k, …, D_1. Tirar o vértice MAIOR dá o menor índice;
  tirar o MENOR dá o maior.
- **R1 (salto).** idx(D_i) − idx(D_(i+1)) = C(n − x_i, k − i + 1) − C(n − x_(i+1), k − i + 1). O primeiro salto é
  sempre x(k+1) − x_k: os dois filhos mais baixos estão no mesmo trecho (é o par "ligado" das seções anteriores).
- **R2 (peso).** Com y = n − x, idx(A) = C(n,k) − 1 − Σ_i C(y_i, k − i + 1). O pai S tem os termos
  T_j = C(y_j, k + 2 − j). O filho D_i fica com os termos do pai **depois** de i iguais, perde o termo i, e os termos
  **antes** de i descem um grau: C(y_j, k + 1 − j).

As duas regras valem igual de 4→5 e de 5→6 (é a mesma regra para todo k). Conferido em todo (k+1)-conjunto
(`node experimentos/indices-subida.js conferir 14`): de n = 6 a 14, R1 e R2 certas em todos. Em n = 14:
R1 8008/8008 e R2 10010/10010 (4→5), R1 15015/15015 e R2 18018/18018 (5→6).

O que a regra dá: a partir dos vértices do candidato, os k+1 endereços saem por k+1 contas, sem procurar.
[juizo: a regra diz ONDE conferir, não QUANTOS candidatos existem; o número de candidatos é o mesmo da subida, e a
barriga continua.]

## A passada pelas arestas também apaga ligações (acréscimo de 2026-11-04)

Observação do Guilherme: ao passar pelas arestas ausentes, somem os 4-cliques **e também as conexões** entre os
4-cliques que sobram. Era o sentido da pergunta anterior ("ligação entre dois 4-cliques já dá um 5-clique").

Regra (dedução): dois k-cliques ligados (dividem k−1 vértices) têm um **par de fora**, os 2 vértices que não dividem.
A união é um (k+1)-clique se e só se o par de fora é aresta. Então a passada, para cada aresta ausente {u,v}, apaga
também toda ligação cujo par de fora é {u,v}, e **toda ligação que sobra já é um (k+1)-clique**, sem outra
conferência. A flor (seções anteriores) é exatamente uma ligação que a passada apaga. Com isso, a frase do Guilherme
fica certa, e a objeção da flor cai.

Fonte: `node experimentos/ligacoes-validas.js testar 10 100` e `testar 12 50`:

```
k=4→5 | n=10 | pares ligados 29633 | sobrevivem 26660 | apagados 2973 | "sobrevive ⇔ união é 5-clique" certo em 29633/29633
k=5→6 | n=10 | pares ligados 19799 | sobrevivem 17625 | apagados 2174 | certo em 19799/19799
k=4→5 | n=12 | pares ligados 28785 | sobrevivem 24650 | apagados 4135 | certo em 28785/28785
k=5→6 | n=12 | pares ligados 57499 | sobrevivem 52080 | apagados 5419 | certo em 57499/57499
```

**Consequência para a subida:** basta 1 conferência por candidato (o par de fora é aresta?), em vez de k−1.
`node experimentos/ligacoes-validas.js subida N 200`, passos médio/MÁXIMO:

```
n=10: confere k−1 subconjuntos 499/4097       | confere só o par de fora 343/1981
n=14: confere k−1 subconjuntos 4807/70144     | confere só o par de fora 2310/24967
n=18: confere k−1 subconjuntos 57814/1507330  | confere só o par de fora 19560/393027
n=22: confere k−1 subconjuntos 704795/15929088| confere só o par de fora 187129/3542509
```

Mesmo ω nos dois jeitos em 200/200 grafos de cada n.

O que a saída mostra: a regra é exata, e corta o pior caso da subida em 2 a 4.5 vezes. [juizo: os candidatos
continuam sendo um por par ligado, e o número de pares ligados ainda passa pela barriga; o crescimento não muda de
tipo. Em n = 22 o pior caso (3542509) segue muito acima do BK (1106 em `pares-paralelos.js busca 22 60 ordenado`,
outra semente).]

## Lista de cliques nas arestas: ao remover uma aresta, o K4 decide a propagação (acréscimo de 2026-11-08)

Ideia do Guilherme, em três passos no chat: (1) percorrer as arestas de um grafo de duas cores e atualizar a lista de
cliques, que começa como uma linha do triângulo de Pascal; (2) guardar a lista em cada vértice e ver como a remoção se
propaga; (3) passar a lista para as arestas. O agente (arquiteto, em chat) escreveu os scripts, rodou e registrou.

**Precedência interna.** `grep -rniE "lista (de cliques )?(por|na|nas) (par|aresta)|c_uv|c_e\[|propaga|vizinhos? comu"`
nos `.md` do lab (sem os `.log.md`) achou vizinhos comuns usados como teto, peça ou trecho
([[research/labs/clique-maximo-espacos/pecas-operacoes-2026-11-03.md]],
[[research/labs/clique-maximo-espacos/exemplo-6v-2026-11-04.md]]). Não achou uma lista por aresta mantida ao longo de
remoções, nem o teste "o K4 decide a propagação". A regra de base (k-cliques perdidos ao remover uv = (k−2)-cliques nos
vizinhos comuns) já está conferida em [[research/labs/clique-maximo-espacos/remocao-de-aresta-2026-11-05.md]].

**Vocabulário.** c_e[k] = número de k-cliques que contêm as duas pontas do par e. Antes de qualquer remoção,
c_e[k] = C(n−2, k−2). Remover uv tira de cada par e os k-cliques que continham u, v e as duas pontas de e.

**Deduções (curtas).**
- **P1.** A perda de remover uv é a própria lista c_uv: os cliques perdidos são os que contêm u e v.
- **P2.** Só mudam pares dentro de um clique perdido: u–w e v–w (w vizinho comum) e w–w' (w, w' vizinhos comuns
  ligados entre si). Nenhum outro par perde.
- **P3.** Com a lista nos vértices, só mudam u, v e os vizinhos comuns; u e v perdem a mesma lista, e a soma do que os
  vizinhos comuns perdem é (k−2) × perda (cada clique perdido de tamanho k tem k−2 vizinhos comuns dentro dele).

**Como reproduzir** (em `experimentos/`, Node `v26.7.0`, gcc `15.2.0`; o executável fica fora do repositório):

```
node varredura-arestas-duas-cores.js 9 7 300
node propagacao-cliques-vertice.js 8 1 50 100000
node propagacao-cliques-aresta.js 7 1 100 200000
gcc -O2 -o <scratch>/pac.exe propagacao-aresta-completo.c
<scratch>/pac.exe n 0 2^C(n,2) > parte.txt    (n=8: 12 partes em paralelo)
node propagacao-aresta-juntar.js n parte*.txt
```

**Conferências contra força bruta:** `varredura-arestas-duas-cores.js` 500/500 (n=5) e 300/300 (n=9);
`propagacao-cliques-vertice.js` 300/300 (n=6) e 200/200 (n=9); `propagacao-cliques-aresta.js` 300/300 (n=5, 6),
100/100 (n=7, 8). A versão em C deu as mesmas contagens de chaves que o JS em n=5 (22 e 7) e n=6 (93 e 52).

### Lista nos vértices: não basta

`propagacao-cliques-vertice.js`. A perda é função das listas de u, v e dos vizinhos comuns?

```
EXAUSTIVO n=6 remocoes=245760                      | so c_u,c_v: ambiguas=7   | + c_w dos comuns: ambiguas=0
AMOSTRA grafos=300000 n=7 remocoes=3150183         | so c_u,c_v: ambiguas=37  | + c_w dos comuns: ambiguas=0
AMOSTRA grafos=100000 n=8 remocoes=1399491         | so c_u,c_v: ambiguas=217 | + c_w dos comuns: ambiguas=14
```

Contraexemplo de n=8 (conferido à mão): mesmas listas de u, v e de dois vizinhos comuns; num grafo os dois comuns são
ligados (perde 2 triângulos e 1 4-clique), no outro não (perde só 2 triângulos). As P1–P3 deram 0 falhas nas três linhas.

### Lista nas arestas: teste completo

Testes por **todo grafo rotulado** (`propagacao-aresta-completo.c` + `propagacao-aresta-juntar.js`):

- **TRI:** o que u–w perde é função de (c_uv, c_uw, c_vw), as 3 arestas do triângulo uvw?
- **K4:** o que w–w' perde é função das 6 listas do K4 {u,v,w,w'}? A chave **não guarda** qual lado veio de u e qual de
  v (é mais fraca que a ordenada); ambíguas = 0 nela implica 0 na ordenada.

```
COMPLETO n=5 grafos=1024      remocoes=5120       | perda != c_uv: 0 | TRI chaves=22   ambiguas=0  | K4 chaves=7    ambiguas=0
COMPLETO n=6 grafos=32768     remocoes=245760     | perda != c_uv: 0 | TRI chaves=93   ambiguas=0  | K4 chaves=52   ambiguas=0
COMPLETO n=7 grafos=2097152   remocoes=22020096   | perda != c_uv: 0 | TRI chaves=409  ambiguas=1  | K4 chaves=396  ambiguas=0
COMPLETO n=8 grafos=268435456 remocoes=3758096384 | perda != c_uv: 0 | TRI chaves=1945 ambiguas=10 | K4 chaves=3459 ambiguas=0
```

O n=8 levou `tempo 189s` (12 processos `pac.exe 8` em paralelo, medido com `date +%s`).

Contraexemplo do triângulo (n=7, `propagacao-cliques-aresta.js`, conferido à mão): as três listas são
`1.3.2.0.0.0` (k=2..7) nos dois grafos; num, u–w perde 1 triângulo e 2 4-cliques, no outro 1 triângulo e 1 4-clique.
O motivo é o da lista nos vértices: a lista de uma aresta não diz como os vizinhos de fora se ligam entre si.

**O que a saída mostra:** em todo grafo até n=8, a perda é lida direto da aresta (P1) e o que cada aresta w–w' perde
é decidido pelas 6 listas do K4 em volta. O triângulo não basta para u–w a partir de n=7. [hipotese: o K4 decide toda
a propagação para todo n; não está provado, e falta testar se um K4 em volta de u–w decide o que ele perde.]

### O K4 em volta de u–w: a regra fecha até n=8 (acréscimo de 2026-11-08)

Pergunta do Guilherme: é verdade que testar o K4 em volta de u–w "fecharia a regra *tudo se decide pelos K4 em volta
da aresta*"? Responde a hipótese do fim da seção anterior.

**O teste** (`experimentos/propagacao-aresta-k4-uw.c`). Remover uv, w vizinho comum. O que u–w perde são os
k-cliques que contêm u, v e w. "K4 em volta" do triângulo uvw = os K4 {u,v,w,x}, com x vizinho dos três. Três chaves:

- **F (forte):** c_uv, c_uw, c_vw na posição + o multiconjunto das trincas (c_ux, c_vx, c_wx), uma por x.
- **S (fraca):** a mesma coisa sem saber quem é u, v ou w (cada trinca e o triângulo ordenados).
- **N (só contagem):** as 3 listas do triângulo + só o **número** de x.

A chave é guardada como impressão digital de 128 bits (duas FNV-1a). A última coluna da saída conta quantas vezes a
chave apareceu; numa amostra, chave vista uma vez só não testa nada (`vistas>=2`).

```
COMPLETO n=7 grafos=2097152   casos=27525120   | F chaves=1194  ambiguas=0 | S chaves=302   ambiguas=0 | N chaves=410   ambiguas=0
COMPLETO n=8 grafos=268435456 casos=5637144576 | F chaves=13296 ambiguas=0 | S chaves=2711  ambiguas=0 | N chaves=1955  ambiguas=0
AMOSTRA n=9  12 x 1000000 grafos | F chaves=219102  ambiguas=0 vistas>=2=218852  | S chaves=38079  ambiguas=0 vistas>=2=38079  | N chaves=10255 ambiguas=8   vistas>=2=10208
AMOSTRA n=10 12 x 400000 grafos  | F chaves=3079574 ambiguas=0 vistas>=2=2087693 | S chaves=569048 ambiguas=0 vistas>=2=569048 | N chaves=47294 ambiguas=233 vistas>=2=42265
```

O n=8 levou `tempo 453s` (12 processos). A primeira rodada de n=10 imprimia 1 byte a mais do delta (lia memória vizinha);
foi corrigida e rodada de novo, e as linhas acima são da rodada corrigida.

Contraexemplo de N (n=9), conferido por um script independente em JS, `node experimentos/conferir-exemplo-k4-uw.js 9 267687494021760` e `... 9 272673502299251`:

```
remove {2,8}, w=0 | x comuns aos 3 = [3,4,7] | arestas entre os x: [3-7,4-7] | c_uv=1.5.6.2.0.0.0.0 c_uw=1.5.7.2.0.0.0.0 c_vw=1.5.7.2.0.0.0.0
remove {4,7}, w=3 | x comuns aos 3 = [2,6,8] | arestas entre os x: [6-8]     | c_uv=1.5.6.2.0.0.0.0 c_uw=1.5.7.2.0.0.0.0 c_vw=1.5.7.2.0.0.0.0
```

Mesmo triângulo, 3 x nos dois; num há 2 arestas entre os x (perde 2 5-cliques), no outro 1 (perde 1). Então não basta
contar os K4: as **listas** deles é que decidem.

**Resposta à pergunta.** Até n=8, em todo grafo, sim, a regra fecha. Ao remover uv:

1. a perda é c_uv (P1);
2. o que u–w e v–w perdem é decidido pelo triângulo + as listas dos K4 {u,v,w,x} em volta (chaves F e S, 0 ambíguas);
3. o que w–w' perde é decidido pelas 6 listas do K4 {u,v,w,w'} (seção anterior, 0 ambíguas);
4. nenhum outro par muda (P2).

[hipotese: vale para todo n. Em n=9 e 10 só há amostra, e a parte que falhou (N) mostra que contraexemplos começam a
aparecer quando n cresce; a mesma coisa pode acontecer com F e S mais acima. Ressalvas: "decidido" quer dizer "é função
de", não dá a fórmula; e achar os x pede saber as ligações diretas de u, v e w, não só as listas.]

### n = 9 e 10 completos, por classe de isomorfismo (acréscimo de 2026-11-08)

Pedido do Guilherme: fazer para n > 8. Todos os grafos rotulados de n=9 são 2^36, e de n=10 são 2^45: fora de alcance
um por um. Mas as chaves F, S, N e o delta não mudam quando se renomeiam os vértices. Então basta **um grafo por classe
de isomorfismo**, com cada aresta nos dois sentidos (u,v) e (v,u), porque F guarda a posição. Isso é completo: todo grafo
rotulado é uma cópia renomeada de um representante.

**Classes** (`experimentos/gerar-classes.c`, escrito aqui, sem ferramenta externa): cada classe de n−1 vértices + um
vértice novo ligado a cada subconjunto, forma canônica por individualização-refinamento com poda por automorfismos,
repetidos tirados.

```
274668 classes em c9.bin      (n=9,  tempo 2s,   12 partes)
12005168 classes em c10.bin   (n=10, tempo 137s, 12 partes)
```

Conferência que não usa a forma canônica: cada classe tem n!/|Aut| grafos rotulados, e a soma tem de dar 2^C(n,2).
|Aut| contado por força bruta (`node experimentos/conferir-classes.js n arquivo`, n ≤ 8) e por um backtracking separado
(`gerar-classes conferir n arquivo`):

```
n=8 classes=12346 soma n!/|Aut|=268435456 2^C(n,2)=268435456 BATE                    (conferir-classes.js)
n=9 classes=274668 soma n!/|Aut|=68719476736 2^C(n,2)=68719476736 BATE               (gerar-classes conferir)
n=10 classes=12005168 soma n!/|Aut|=35184372088832 2^C(n,2)=35184372088832 BATE      (gerar-classes conferir)
```

(n=3 a 7 também BATE nos dois.) As contagens de classes coincidem com a sequência conhecida [relato: de memória, OEIS
A000088, NÃO LIDO]; a conferência acima não depende disso.

**O modo por classes reproduz o completo rotulado.** `propagacao-aresta-k4-uw.c n -f classes.bin 0 1` deu as mesmas
contagens de chaves das rodadas rotuladas: n=5 F/S/N = 25/11/22, n=6 150/49/93, n=7 1194/302/410, n=8 13296/2711/1955.

**Resultado:**

```
COMPLETO n=9  (classes, 12 partes, tempo 3s)    | F chaves=220402  ambiguas=0 | S chaves=38417  ambiguas=0 | N chaves=10448 ambiguas=8
COMPLETO n=10 (classes, 12 fatias, tempo 1020s) | F chaves=5795325 ambiguas=0 | S chaves=915316 ambiguas=0 | N chaves=64573 ambiguas=263
```

Em n=9 as duas formas de juntar (`propagacao-aresta-juntar.js` e `propagacao-aresta-intercalar.c`) deram as mesmas
linhas. Em n=10 cada processo passou por **todas** as 12005168 classes (as 12 linhas `R` deram o mesmo número,
`R 1096703472`) e guardou só a fatia de chaves com `b % 12 == h`; as contagens das fatias foram somadas. A primeira
rodada de n=10 (12 partes por grafo) parou com `tabela cheia`: a tabela da chave N tinha 2^16 lugares para 64573 chaves.
O limite subiu para 2^18; nenhum número acima vem daquela rodada.

Contraexemplo de N em n=10, por `node experimentos/conferir-exemplo-k4-uw.js 10 31243653642913122` e
`... 10 31525194163562099`:

```
remove {5,6}, w=2 | x comuns aos 3 = [3,4,9] | arestas entre os x: [3-9,4-9] | c_uv=1.5.6.2.0.0.0.0.0 c_uw=1.5.7.2.0.0.0.0.0 c_vw=1.5.7.2.0.0.0.0.0
remove {6,7}, w=3 | x comuns aos 3 = [2,4,5] | arestas entre os x: [4-5]     | c_uv=1.5.6.2.0.0.0.0.0 c_uw=1.5.7.2.0.0.0.0.0 c_vw=1.5.7.2.0.0.0.0.0
```

**O que a saída mostra:** em todo grafo até n=10, o que u–w perde é decidido pelo triângulo + as listas dos K4 em volta
(F e S sem nenhuma ambígua), e só contar os K4 não basta (N falha desde n=9).

### w–w' acima de n=8: o K4 sozinho falha; com os K5 em volta, não (acréscimo de 2026-11-08)

O mesmo programa ganhou dois testes para o par w–w' (w, x vizinhos comuns ligados; perde os cliques que contêm u, v, w, x):

- **W:** as 6 listas do K4 {u,v,w,x}, mesma chave de `propagacao-aresta-completo.c` (não guarda qual lado é de u ou v).
- **V:** W + os K5 {u,v,w,x,y} em volta (y ligado aos quatro): multiconjunto das quadras ordenadas (c_uy, c_vy, c_wy, c_xy).
  É o mesmo passo que, para u–w, levou do triângulo ao triângulo + K4 em volta.

Por classes, somando as 12 fatias (`... -f cN.bin 0 1 21 h 12`, n=10 com `20`). Em n=7 e 8 o W por classes deu as
mesmas contagens do rotulado (396 e 3459 chaves):

```
n=7  W chaves=396    ambiguas=0   | V chaves=451     ambiguas=0
n=8  W chaves=3459   ambiguas=0   | V chaves=5118    ambiguas=0
n=9  W chaves=35966  ambiguas=7   | V chaves=85731   ambiguas=0
n=10 W chaves=469962 ambiguas=293 | V chaves=2325407 ambiguas=0     (tempo 1297s; F, S, N repetiram os números acima)
```

Contraexemplo de W em n=9, por `node experimentos/conferir-exemplo-k4-wx.js 9 4217726546486119` e `... 9 4503496144475956`:

```
remove {2,3}, par 6-7 | y ligados aos 4 = [4,5,8] | arestas entre os y: [4-8] | c_uv=1.5.8.5.1.0.0.0 c_wx=1.6.11.6.1.0.0.0 | c_uw=c_vw=c_ux=c_vx=1.5.8.5.1.0.0.0
remove {5,7}, par 3-4 | y ligados aos 4 = [6,8]   | arestas entre os y: [6-8] | c_uv=1.5.8.5.1.0.0.0 c_wx=1.6.11.6.1.0.0.0 | c_uw=c_vw=c_ux=c_vx=1.5.8.5.1.0.0.0
```

As quatro listas laterais são iguais, então nem uma chave que guardasse a posição separaria os dois: o K4 sozinho **não**
decide w–w' a partir de n=9 (3 K5 perdidos num, 2 no outro). [O primeiro exemplo de W em n=10, `... 10 1693333582580058389`
e `... 10 2159457295094274375`, difere na posição dos lados; ele cairia numa chave com posição. O de n=9 não cai.]

**Correção da frase que motivou esta seção.** "Tudo se decide pelos K4 em volta da aresta" é **falso** a partir de n=9
(contraexemplo acima). A seção "O K4 em volta de u–w: a regra fecha até n=8" está certa até n=8 e fica limitada a isso.
O que a saída sustenta, em todo grafo até n=10, é uma regra em escada. Ao remover uv:

1. a perda é c_uv (P1);
2. u–w e v–w: o **triângulo** uvw + os **K4** em volta dele (F, S);
3. w–w': o **K4** uvww' + os **K5** em volta dele (V);
4. nenhum outro par muda (P2).

Cada par que muda se decide pelo clique que ele forma com u e v, mais os cliques um tamanho acima em volta. [hipotese: a
escada vale para todo n; não está provado, e o K4 que bastava até n=8 mostra que um degrau pode deixar de bastar quando n
cresce.]

### Como a escada cresce em grafos grandes: circulantes até n=49 (acréscimo de 2026-11-08)

Pergunta do Guilherme: como essa escada cresce, para grafos realmente grandes?

**Duas coisas diferentes podem crescer.**

1. **O número de degraus não cresce.** Ao remover uv, só mudam pares dentro de um clique perdido, e os dois pontas de
   um par assim são de dois tipos: um de {u,v} e um comum (u–w), ou os dois comuns (w–w'). Isso é a P2, demonstrada; vale
   para todo n. A escada tem sempre 3 degraus: perda, u–w, w–w'.
2. **O quanto cada degrau olha em volta pode crescer.** Profundidade d = tamanho dos cliques em volta que a chave lê
   (d=0: só o clique base; d=1: + um tamanho acima; d=2: + dois). Uma chave de profundidade d já traz, por construção,
   quantos cliques de tamanho base+1 … base+d existem em volta, ou seja, as primeiras entradas do próprio delta; o teste
   mede se as listas dão o **resto**. **Monotonia (dedução):** juntar um vértice isolado não muda listas, chaves nem
   deltas, então um contraexemplo em n vale em todo n maior; a profundidade necessária nunca desce quando n sobe.

**Por que circulantes.** Em grafo grande sorteado as listas quase nunca se repetem, e "nenhuma chave ambígua" fica vazio.
Num circulante (vértices em Z_n, a~b se b−a ∈ ±S) a lista de um par só depende de b−a, e as listas se repetem. Casos de
grafos diferentes, mesmo de n diferentes, vão para a mesma tabela: dois casos cabem num grafo só (união disjunta) sem
mudar listas nem deltas, então ambiguidade entre grafos também é contraexemplo.

`experimentos/escada-circulantes.c` (u fixo em 0, pela simetria): U0, U1, U2 = u–w com d = 0, 1, 2; W0, W1, W2 = w–w'
com d = 0, 1, 2 (chaves fracas: listas laterais em pares ordenados, cliques em volta como multiconjuntos de listas
ordenadas). `escada 5 48 2500 7` (todos os S até n=23, 2500 sorteados por n acima) e `escada 45 49 2500 11` (tabela nova;
a primeira parou com `tabela cheia` depois de n=44). Ambíguas acumuladas:

```
n=16 U0 amb=3   U1 amb=0 U2 amb=0 | W0 amb=2    W1 amb=0  W2 amb=0     (escada 5 24 100000 1)
n=24 U0 amb=439   U1 amb=0 U2 amb=0 | W0 amb=203  W1 amb=0  W2 amb=0
n=31 U0 amb=2679  U1 amb=0 U2 amb=0 | W0 amb=589  W1 amb=0  W2 amb=0
n=32 U0 amb=3654  U1 amb=0 U2 amb=0 | W0 amb=832  W1 amb=10 W2 amb=0
n=40 U0 amb=13302 U1 amb=0 U2 amb=0 | W0 amb=2044 W1 amb=34 W2 amb=0
n=44 U0 amb=19805 U1 amb=0 U2 amb=0 | W0 amb=2429 W1 amb=34 W2 amb=0
n=49 U0 amb=7327  U1 amb=0 U2 amb=0 | W0 amb=939  W1 amb=38 W2 amb=0     (tabela nova, n=45..49)
```

Contraexemplo de W1 em n=32, conferido por `node experimentos/conferir-circulante.js 32 61925 0 1 8 9` e
`... 32 61925 0 1 8 25` (JS, enumeração própria, sem o código C):

```
S={1,3,6,7,8,9,13,14,15,16} remove {0,1} par 8-9  | Y=[15,16,17,24,25,26] arestas em Y: 10 | delta=1.6.10.6.1
S={1,3,6,7,8,9,13,14,15,16} remove {0,1} par 8-25 | Y=[7,9,16,17,24,26]   arestas em Y: 11 | delta=1.6.11.6.1
```

As 6 listas do K4 e as 6 quadras dos K5 em volta saem iguais nos dois (a saída imprime todas); como w=8 nos dois e
c_0,9 = c_0,7 pela simetria, as listas laterais batem também na posição. Os K6 em volta (as arestas em Y) é que
diferem: 10 contra 11.

**Força do teste.** `em_2_grafos` (chave vista em dois circulantes (n,S) diferentes) foi 205924 das 498504 chaves de U1 em
`escada 5 32 2500 7`, mas só 11120 das 1664209 em `escada 45 49 2500 11`. Em n grande quase toda repetição vem da
simetria dentro do mesmo grafo, e repetição por automorfismo não testa nada. Então o 0 de U1 e W2 em n=45..49 é fraco.
Circulantes isomorfos com S diferente também contam como "grafos diferentes" nessa medida. [juizo]

**O que a saída mostra.** Juntando com os testes completos até n=10:

| degrau | d=0 falha desde | d=1 falha desde | d=2 |
|---|---|---|---|
| u–w | n=7 (todos os grafos) | não falhou até n=10 (todos) e n=49 (circulantes) | não falhou |
| w–w' | n=9 (todos os grafos) | n=32 (circulantes) | não falhou até n=49 (circulantes) |

O número de degraus fica em 3. A profundidade de cada degrau **sobe com n**: w–w' precisou de d=1 em n=9 e de d=2 em
n=32. [hipotese: a profundidade necessária não tem teto fixo; para cada d há um n onde d falha, e no limite a chave
tem de listar os próprios cliques que o delta conta, o que é o problema inteiro. Os dados mostram a subida em dois
degraus de um só tipo (w–w'), não provam que ela continua, e não acharam a falha de U1.]

### O K5 como base do degrau w–w' (acréscimo de 2026-11-09)

Pedido do Guilherme: "tente 5-clique, talvez por ser um número inteiro"; perguntado, ele escolheu "o 5-clique como
base da escada, no lugar do K4".

**O teste K5b** (`experimentos/escada-circulantes.c`). Para o par w–w', a unidade é cada K5 {u,v,w,x,y} inteiro, com as
listas **nos papéis**: a, b = as pontas removidas, c, d = o par olhado, y = o quinto vértice. Chave = c_uv, c_wx,
(c_ac, c_bc, c_ad, c_bd) e o multiconjunto das quadras (c_ay, c_by, c_cy, c_dy), mínimo sobre as trocas a↔b e c↔d feitas
**juntas** em tudo. O W1 ordenava cada quadra sozinha e perdia quem era o lado de u; o K5b guarda. O K5b determina o W1 e
o V, então é mais fino que os dois.

**Até n=10, em todos os grafos (dedução):** o V das classes de isomorfismo não teve ambígua até n=10
(`V chaves=2325407 ambiguas=0`); uma chave mais fina não fica ambígua onde uma mais grossa não ficou.

**O K5b separa o contraexemplo do W1 em n=32:** `node experimentos/conferir-circulante.js 32 61925 0 1 8 9` dá
`chave K5b: 569 caracteres, resumo 10c4e10e`, e `... 8 25` dá `resumo 83798df0`: com os papéis, as chaves diferem.

**Circulantes** (`escada 5 32 2500 7`, `escada 33 44 2500 13`, `escada 45 49 2500 11`; tabelas novas em cada faixa):

```
n=32 W1 amb=10 W2 amb=0 | K5b amb=0
n=35 W1 amb=0  W2 amb=0 | K5b amb=0     (faixa 33..44)
n=36 W1 amb=8  W2 amb=0 | K5b amb=2
n=44 W1 amb=11 W2 amb=0 | K5b amb=2
n=47 W1 amb=0  W2 amb=0 | K5b amb=0     (faixa 45..49)
n=48 W1 amb=38 W2 amb=0 | K5b amb=6
```

Contraexemplo do K5b em n=36, por `node experimentos/conferir-circulante.js 36 146233 0 9 4 13` e `... 4 31`:

```
remove {0,9} par 4-13 | Y=[14,18,22,27,31,35] arestas em Y: 10 | delta=1.6.10.6.1 | chave K5b: 569 caracteres, resumo 9dfc8062
remove {0,9} par 4-31 | Y=[5,13,18,22,27,35]  arestas em Y: 11 | delta=1.6.11.6.1 | chave K5b: 569 caracteres, resumo 9dfc8062
```

As quatro listas laterais são iguais (`1.12.43.62.41.12.1`), então os papéis não têm o que separar. A diferença é a
mesma do W1 em n=32: 6 vértices em Y, com 10 contra 11 arestas, ou seja, quantos K6 há em volta.

**O que a saída mostra.** Pôr o K5 inteiro como base, com papéis, empurra a primeira falha de n=32 para n=36 nos
circulantes, mas não a remove: o que falta é sempre o tamanho seguinte (K6). Só o W2 (K4 + K5 + K6 em volta) não falhou
até n=49. [juizo: o 5 não teve papel especial aqui; o padrão é "o degrau precisa ver um tamanho a mais do que vê",
igual ao de antes. A ideia de "número inteiro" não foi testada em nenhuma forma além desta.]

### Primos: a regra de Pascal nos circulantes e a escada (acréscimo de 2026-11-09)

Correção do Guilherme: no pedido anterior era "número **primo**", não "inteiro", explorando a regra do triângulo de Pascal
de que, na linha p (p primo), todos os números entre os 1s são múltiplos de p.

**Por que a regra vale (dedução).** C(p,k) conta os k-subconjuntos de p pontos num círculo. Girar o círculo de um passo
leva subconjunto em subconjunto; um subconjunto com 0<k<p só volta a si depois de p giros, porque o período divide p e
não pode ser 1. Então os C(p,k) subconjuntos se dividem em grupos de exatamente p, e p divide C(p,k). Para p não primo,
um subconjunto pode voltar antes (período d com d | p), e a divisão falha.

**O mesmo vale para os circulantes (dedução).** Num circulante em Z_n, girar é automorfismo, então leva k-clique em
k-clique. Se n é primo, todo k-clique com 0<k<n tem órbita de tamanho n, e o número de k-cliques T_k é múltiplo de n.
Conferido com `escada-circulantes pascal 4 40 3000` (T_k = n·v_k/k, v_k = k-cliques que contêm o vértice 0; confere
k ≤ 16):

```
n=29 primo circulantes=2999 com todo T_k multiplo de n: 2999
n=31 primo circulantes=3000 com todo T_k multiplo de n: 3000
n=32 nao-primo circulantes=3000 com todo T_k multiplo de n: 1497
n=36 nao-primo circulantes=2999 com todo T_k multiplo de n: 768
n=37 primo circulantes=3000 com todo T_k multiplo de n: 3000
```

Em todo n primo de 5 a 37 a contagem bateu com o total; em nenhum n não primo de 4 a 40 bateu.

**A escada, separando n primo de n não primo.** Todos os contraexemplos de W1 e K5b achados até aqui estavam em n não
primo (32, 36, 48). Rodadas com filtro (`escada 5 49 2500 7 p` e `escada 5 44 2500 7 c`, tabelas separadas):

```
primos     (17904 grafos)  | U0 ambiguas=5498 de 1097115 | W0 ambiguas=265 de 2251111  | W1 ambiguas=0  | W2 0 | K5b 0
nao primos (45216 grafos)  | U0 ambiguas=15199 de 1867142 | W0 ambiguas=2385 de 3756090 | W1 ambiguas=30 | W2 0 | K5b 0
```

Amostra maior só com primos, `escada 37 47 12000 21 p`: até n=43 (11995 + 11998 + 11993 grafos em n = 37, 41, 43),
`W1 amb=0` e `K5b amb=0`. A rodada parou com `tabela cheia` dentro de n=47, e nada de n=47 foi usado.

Contraexemplo de W1 em n não primo, por `node experimentos/conferir-circulante.js 36 261467 0 5 9 14` e `... 9 32`:

```
S={1,2,4,5,7,9,11,12,13,14,15,16,17,18} remove {0,5} par 9-14 | arestas em Y: 40 | delta=1.10.40.86.110.86.40.10.1
S={1,2,4,5,7,9,11,12,13,14,15,16,17,18} remove {0,5} par 9-32 | arestas em Y: 41 | delta=1.10.41.90.116.90.41.10.1
```

**O que a saída mostra.**
- A regra de Pascal com primos passa para os circulantes: com n primo, toda contagem de k-cliques é múltiplo de n.
- Nos circulantes com n primo, os degraus profundos (W1, K5b) não falharam em nenhuma amostra; com n não primo, W1 falhou.
  Os degraus rasos (U0, W0) falham nos dois, com taxa menor nos primos (W0: 265 em 2251111 contra 2385 em 3756090).
- [juizo: 5 dos 6 contraexemplos de W1/K5b impressos têm o salto n/2 em S (16 em n=32; 18 em n=36, três vezes; 24 em
  n=48); o salto n/2 só existe com n par e cria ligações de período 2, o tipo de simetria que a primalidade proíbe.]
- [nota 2026-11-09: as duas afirmações abaixo caíram; ver "Fatores primos de n e a escada", W1 falha em n=37.]
- [hipotese: em circulante de ordem prima, a escada com K5 em volta (W1) decide w–w'. Só há amostra, sem prova; a
  amostra de primos (35986 grafos na rodada grande, soma das linhas `grafos=` de n=37, 41, 43 por awk) não tem n acima de 43; e o 0 de K5b nos não primos desta rodada
  contrasta com as 2 ambíguas de K5b em n=36 na rodada `escada 33 44 2500 13`, ou seja, amostras diferentes acham
  coisas diferentes.]

## Fatores primos de n e a escada (2026-11-09)

Pergunta do Guilherme: todo número é produto de primos; grafo também? Dá para usar os fatores de n quando n não é primo?

**Grafo também se fatora, mas não por n.** Lendo a literatura de memória, sem fonte aberta nesta rodada
[LIDO — nenhuma; conhecimento geral, conferir antes de citar]: no produto cartesiano de grafos, todo grafo conexo se
escreve de um jeito só como produto de grafos "primos" (Sabidussi 1960, Vizing 1963). Esses fatores vêm da estrutura
do grafo, não do número de vértices n. [juizo: num grafo aleatório os fatores de n não dizem nada; o efeito de Pascal
com primos dependia da rotação do circulante, que um grafo aleatório não tem.]

**Teste: qual fator de n atrapalha a escada nos circulantes.** `escada-circulantes.c` ganhou os filtros `i` (só n
ímpar não primo), `e` (só n par) e `m` (todos os n, sem o salto n/2 em S). Mesmo limite e semente da rodada anterior,
`escada 5 44 2500 7 <filtro>`; total de grafos pela soma por awk das linhas `grafos=`:

```
i  n impar nao primo   13659 grafos | W1 amb=0  | W2 0 | K5b amb=0
e  n par               31554 grafos | W1 amb=45 | W2 0 | K5b amb=2
m  sem salto n/2       44935 grafos | W1 amb=21 | W2 0 | K5b amb=2
```

Por n (aumento de `W1 amb` entre linhas `n=` seguidas): `e` falha em 32, 36, 40, 44; `m` falha em 32, 37 e 40.

**Contraexemplo de W1 em n primo.** Listando todas as ambíguas de W1 do filtro `m` (cópia de rascunho que imprime
cada uma), 4 estão em n=37, todas no mesmo grafo. Conferido por `node experimentos/conferir-circulante.js 37 126883 0 2 1 17`
e `... 0 2 10 22`:

```
S={1,2,6,8,9,10,11,12,14,15,16,17} remove {0,2} par 1-17  | arestas em Y: 9 | delta=1.6.9.3  | K5b resumo 1c2f19a7
S={1,2,6,8,9,10,11,12,14,15,16,17} remove {0,2} par 10-22 | arestas em Y: 8 | delta=1.6.8.2  | K5b resumo e8e219e7
```

Mesma chave W1 (listas e quadras iguais na saída), perda diferente. Neste grafo só existem duas listas de aresta
(`1.15.72.136.100.21` e `1.16.79.154.120.28`), por isso K5 em volta enxerga pouco. K5b separa os dois casos (resumos
diferentes).

**O que a saída mostra.**
- Cai a hipótese da seção anterior ("em circulante de ordem prima, W1 decide w–w'"): falha em n=37. A rodada só de
  primos não achou porque sorteou outros S.
- Cai também o juízo de que o salto n/2 explica as falhas: sem ele, W1 ainda falha (21).
- Nesta amostra, n ímpar não primo não falhou em W1 nem em K5b; as falhas de K5b ficaram todas em n=40. [hipotese:
  o fator 2 de n pesa mais que os outros; só amostra, e a amostra de n ímpar não primo é a menor das três.]
- W2 (K6 em volta) segue com 0 nos três recortes.

## O que falta nos degraus rasos (2026-11-09)

Pedido do Guilherme: os degraus rasos (U0 = só as 3 listas do triângulo; W0 = só as 6 listas do K4) falham mesmo com n
primo. O que está faltando?

**Peças testadas, da mais barata à mais cara.** Todas novas em `escada-circulantes.c`:
- `+1`: um número a mais, quantos cliques de um tamanho acima contêm a base (K4 no triângulo, K5 no K4).
- `+2`: dois números a mais, os de um e de dois tamanhos acima.
- `s` (saco solto): todas as listas das arestas que ligam a base aos vizinhos comuns, numa pilha só, sem dizer de qual
  vizinho cada lista veio.
- U1/W1: as mesmas listas, mas agrupadas por vizinho (a trinca ou quadra de cada um).

Rodadas `escada 5 49 2500 7 p` (17904 grafos) e `escada 5 44 2500 7 c` (45216 grafos), somas por awk das linhas
`grafos=`; ambíguas por teste:

```
             U0     U0+1   U0+2   U0s   U1  |  W0    W0+1   W0+2   W0s   W1
n primo      5498   213    18     0     0   |  265   135    69     1     0
n nao primo  15199  1022   84     15    0   |  2385  727    157    59    30
```

**Conferido em JS** (`node experimentos/conferir-circulante.js`, que ganhou o modo u–w com 5 argumentos):
- U0+2 em n primo, `43 917499 0 1 14` e `... 0 1 31`: mesmas listas do triângulo e mesmas contagens 23 e 203, mas
  `delta=1.23.203.879.1979.2266.1210.264.26.1` contra `delta=1.23.203.877.1969.2265.1260.325.46.3`.
- W0s em n primo, `43 917499 0 4 15 16` e `... 0 4 16 23`: mesmo saco (80 listas, resumo `7f9ae633`),
  `delta=1.20.148.506.823.604.183.21.1` contra `delta=1.20.148.506.824.604.174.15`.
- U0s em n não primo, `28 6999 0 3 13` e `... 0 3 15`: mesmo saco (21 listas, resumo `e927cb0a`), trincas agrupadas
  diferentes (`5f480a44` contra `6677c688`), `delta=1.7.11.4` contra `1.7.12.5`.

**O que a saída mostra.**
- Contar os cliques em volta não basta. Ajuda (5498 → 213 → 18 nos primos), mas nunca zera.
- O que mais pesa são as listas das arestas que saem da base para os vizinhos comuns. Só o saco solto já zera u–w nos
  primos desta amostra e deixa 1 em w–w'.
- O que fecha de vez é saber quais listas são do mesmo vizinho, o agrupamento. Esse agrupamento é o próprio K4 (ou K5)
  em volta, então a peça que falta nos degraus rasos é o degrau seguinte, sem atalho mais barato entre as peças testadas.
- [juizo: nos primos o saco solto quase basta e nos não primos não; é o mesmo padrão das seções anteriores, só amostra.]

## Só grafos conectados (2026-11-09)

Pedido do Guilherme: fazer só com grafos conectados, separando os vértices que não têm caminho entre si.

**Como se separa num circulante.** O circulante em Z_n com saltos S é conectado quando mdc(n, S) = 1. Se mdc = g > 1, ele
se parte em g cópias iguais do circulante de ordem n/g; cada pedaço já entra na rodada como um n menor. Então o modo novo
(6º argumento `k` de `escada-circulantes.c`) pula esses grafos e conta quantos pulou (`desconexos=`). Conferido à mão em
n=6: `escada 6 12 2500 7 c k` dá `grafos=5 desconexos=2` (S={2} e S={3} são os desconexos). Com n primo e S não vazio,
o mdc é sempre 1, então não existe circulante desconexo de ordem prima.

**Rodadas** `escada 5 49 2500 7 p k` e `escada 5 44 2500 7 c k` (somas por awk das linhas `n=`):
- primos: 17904 grafos, 0 desconexos;
- não primos: 44950 grafos conectados, 266 desconexos pulados.

As ambíguas de todos os testes saíram **iguais** às da rodada com desconexos (seção anterior): os 266 grafos
desconexos não causavam nenhuma falha.

**Falha dentro de um único grafo.** A tabela compara grafos diferentes, o que só vale para uma regra que precise
funcionar em todos eles. A coluna nova `amb_no_mesmo_grafo` conta as chaves em que os dois exemplos guardados (os dois
primeiros valores diferentes) são do mesmo grafo. É um piso: uma chave contada como "entre grafos" ainda pode ter
conflito dentro de um grafo.

```
              U0          U0+1        U0+2      U0s     W0          W0+1       W0+2       W0s      W1
primos        5498 / 613  213 / 81    18 / 18   0 / 0   265 / 265   135 / 135  69 / 69    1 / 1    0 / 0
nao primos    15199/2619  1022 / 516  84 / 78   15 / 15 2385 / 2366 727 / 726  157 / 157  59 / 59  30 / 30
(ambiguas / no mesmo grafo)
```

**O que a saída mostra.**
- Tirar os desconexos não muda nada: toda falha vista nos circulantes estava em grafo conectado.
- Quase toda falha de w–w' (W0, W0+1, W0+2, W0s, W1) acontece dentro de um único grafo conectado, sem juntar grafos.
  Os contraexemplos de W1 em n não primo (30) são todos assim.
- No degrau u–w raso (U0), a maior parte das falhas é entre grafos diferentes. Mesmo assim, há pelo menos 613 (primos)
  e 2619 (não primos) dentro de um só grafo.
