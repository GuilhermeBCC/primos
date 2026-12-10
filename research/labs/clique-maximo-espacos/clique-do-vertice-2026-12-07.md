---
id: research.labs.clique-maximo-espacos.clique-do-vertice-2026-12-07
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-07
atualizado_em: 2026-12-07
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Ler o clique máximo de um vértice pelos valores das arestas dele

**Autor intelectual:** Guilherme Farias Lima. Pedido dele em chat (2026-12-07): *"eu quero identificar o clique
máximo que aquele vértice pertence olhando os valores das arestas dele, depois vamos procurar uma forma de encurtar
essa análise"*. O agente (arquiteto, em chat) escreveu o script, rodou e registrou. Esta nota é a primeira parte; a
segunda (encurtar) parte do custo medido na §5.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).

**Fonte de todo número:** `experimentos/clique-do-vertice.js`, Node `v26.7.0`, saída em
`experimentos/clique-do-vertice.saida.txt` (comando `node clique-do-vertice.js`, sementes fixas no código). As seções
da saída são C0 e C1. As razões de custo da §5 saíram de `node -e` sobre a linha C1, nesta sessão.

## 0. Precedência (ler antes)

- **Interna.** O valor da aresta é a linha `A_vw` de [[research/labs/clique-maximo-espacos/aresta-dois-lados-pascal-2026-12-03.md]]
  (cliques dentro dos vizinhos comuns). A Prop. 5 daquela nota (§8b) diz que as arestas de `v`, somadas, dão a linha
  de cliques de `G[N(v)]`. A Prop. 3 de [[research/labs/clique-maximo-espacos/pascal-porcentagem-2026-11-28.md]] lê
  os cliques máximos do **grafo** pelas arestas quentes; esta nota faz o mesmo para **um vértice**.
- **Externa.** Achar o maior clique de cada vértice olhando só os vizinhos dele é o método padrão de Rossi et al.,
  [arXiv:1209.5818](https://arxiv.org/abs/1209.5818) e [arXiv:1411.7460](https://arxiv.org/abs/1411.7460), com poda
  pelo melhor clique já achado `[NÃO LIDO — só resultados de busca]`. A distribuição do maior clique por vértice
  aparece em [arXiv:1508.01668](https://arxiv.org/abs/1508.01668) `[NÃO LIDO — só resultados de busca]`.
- **O que é próprio desta nota:** a leitura pelos valores `h(w)` das arestas (contagem de cliques máximos por
  vizinho), o teste de quando ela dá o clique sem busca, e o custo dela contra a enumeração direta.

## 1. A leitura

Para o vértice `v`, cada aresta `vw` tem o valor `A_vw[j]`: quantos cliques de `j` vértices existem entre os vizinhos
comuns de `v` e `w`.

| passo | o que lê | o que dá |
|---|---|---|
| L1 | o maior alcance (último `j` com `A_vw[j] > 0`) entre as arestas de `v` | `ω_v = 2 + alcance`: o tamanho do maior clique que contém `v` |
| L2 | `h(w) = A_vw[ω_v − 2]` | quantos cliques máximos de `v` contêm `w` |
| L3 | `M_v = Σ h(w) / (ω_v − 1)` | quantos cliques máximos passam por `v` |
| L4 | `H_v = {w : h(w) > 0}` e o núcleo `{w : h(w) = M_v}` | os vizinhos que estão em algum clique máximo de `v`, e os que estão em todos |
| L5 | se `M_v = 1`: o clique é `{v} ∪ H_v`, **sem busca** | leitura direta |
| L6 | se `M_v > 1`: desce. Põe o vizinho de maior `h` na âncora, fica só com os vizinhos dele entre os candidatos, e recalcula o valor de cada candidato no nível que falta | um clique máximo de `v` |

## 2. Proposições

**Proposição 1.** `ω_v = 2 + max_w alcance(A_vw)`, e `h(w)` é o número de cliques de tamanho `ω_v` que contêm `v` e `w`.

*Prova.* Um clique com `v` e `w` é `{v, w} ∪ T`, com `T` clique dentro de `N(v) ∩ N(w)` (identidade da aresta). O
maior deles tem `2 + alcance(A_vw)` vértices. Os de tamanho `ω_v` correspondem aos `T` de tamanho `ω_v − 2`. ∎

**Proposição 2.** `M_v = Σ_w h(w) / (ω_v − 1)`, e se `M_v = 1` o clique máximo de `v` é `{v} ∪ H_v`.

*Prova.* Cada clique máximo de `v` é contado em `h(w)` por cada um dos seus `ω_v − 1` vizinhos `w`. Se só existe um,
`H_v` são exatamente os vizinhos dele. ∎

**Proposição 3.** A descida L6 sempre fecha um clique de `ω_v` vértices.

*Prova.* Escolhe-se só candidato de valor positivo, e valor positivo diz que a âncora mais o candidato ainda cabem num
clique de `ω_v` vértices. Esse clique tem todos os vértices entre os candidatos, porque eles têm `h > 0` e são
vizinhos de tudo que já está na âncora. ∎

## 3. Um grafo com os ids (C0)

`G(10, 0.5)`, semente 7, o mesmo grafo da §3a de `aresta-dois-lados-pascal-2026-12-03.md`. Alguns vértices:

| v | grau | ω_v | M_v | valores h(w) | clique lido | como |
|---|---|---|---|---|---|---|
| 1 | 6 | 4 | 1 | 0:1 3:0 4:0 7:1 8:1 9:0 | {0,1,7,8} | direto: os vizinhos de valor 1 |
| 9 | 5 | 4 | 1 | 1:0 2:1 5:0 6:1 8:1 | {2,6,8,9} | direto |
| 0 | 5 | 4 | 3 | 1:1 2:1 6:2 7:2 8:3 | {0,2,6,8} | descida, 3 passos; o núcleo {8} está nos 3 cliques |
| 8 | 8 | 4 | 4 | 0:3 1:1 2:2 3:0 5:0 6:3 7:2 9:1 | {0,2,6,8} | descida, 3 passos; núcleo vazio |

Leitura do vértice 1: as arestas 1-3, 1-4 e 1-9 têm valor 0 no nível do topo, então não estão no clique máximo de 1.
As outras três têm valor 1, e por isso há um só clique máximo, `{0, 1, 7, 8}`.

## 4. Contra a força bruta (C1)

Força bruta: o maior clique de `G[N(v)]` mais 1, e a contagem dos cliques máximos de `G[N(v)]`.

| família | vértices | erros ω_v / clique / M_v | leitura direta (M_v = 1) | grau médio | \|H_v\| médio | ω_v médio | M_v médio (máx) | passos médios da descida |
|---|---|---|---|---|---|---|---|---|
| G(24, 0.3), 10 grafos | 240 | 0 / 0 / 0 | 80 (33.3%) | 6.83 | 4.58 | 3.41 | 3.19 (12) | 2.14 |
| G(24, 0.5), 10 grafos | 240 | 0 / 0 / 0 | 60 (25.0%) | 11.60 | 7.24 | 5.12 | 4.45 (28) | 3.92 |
| G(24, 0.7), 10 grafos | 240 | 0 / 0 / 0 | 36 (15.0%) | 15.97 | 10.60 | 7.55 | 6.26 (35) | 6.53 |
| G(24, 0.9), 10 grafos | 240 | 0 / 0 / 0 | 7 (2.9%) | 20.82 | 17.17 | 13.36 | 20.98 (158) | 12.35 |
| G(30, 0.5), 10 grafos | 300 | 0 / 0 / 0 | 67 (22.3%) | 14.42 | 8.64 | 5.62 | 4.95 (20) | 4.52 |
| plantado G(30, 0.5) + K10 sorteado, 20 grafos | 600 | 0 / 0 / 0 | 288 (48.0%) | 15.67 | 8.30 | 7.67 | 2.79 (27) | 5.85 |
| Paley(29) | 29 | 0 / 0 / 0 | 0 (0.0%) | 14 | 14 | 4 | 28 (28) | 3 |

**O que a tabela mostra:**

1. **A leitura acerta sempre** (zero erros em 1889 vértices `(soma dos `vertices=` da saída C1 por `awk`)`), como as
   Props. 1–3 garantem. O zero confirma a implementação.
2. **A leitura direta, sem busca, funciona em uma parte dos vértices:** 33.3% em `p = 0.3`, 25.0% em `p = 0.5`,
   2.9% em `p = 0.9`, 48.0% no plantado e nenhum no Paley(29), onde cada vértice está em 28 cliques máximos.
   Quanto mais denso, mais cliques máximos empatam por vértice, e mais a descida é necessária.
3. **Os valores cortam os vizinhos:** em `G(24, 0.5)`, de 11.60 vizinhos sobram 7.24 com `h > 0`; no plantado, de
   15.67 sobram 8.30. Em `p = 0.9` corta pouco (20.82 para 17.17).
4. **O núcleo** (vizinhos de valor `M_v`) diz o que é certo antes de buscar: no exemplo, o 8 está em todos os
   cliques máximos do 0.

## 5. Quanto custa (o ponto de partida para encurtar)

Custo em nós da contagem de cliques, média por vértice (C1). "Enumeração" é contar os cliques de `G[N(v)]` uma vez,
que é o método padrão da §0.

| família | linhas de todas as arestas | descida | uma enumeração de G[N(v)] | leitura ÷ enumeração | (leitura + descida) ÷ enumeração |
|---|---|---|---|---|---|
| G(24, 0.3) | 22.09 | 2.60 | 15.01 | 1.47 | 1.64 |
| G(24, 0.5) | 201.80 | 40.99 | 83.25 | 2.42 | 2.92 |
| G(24, 0.7) | 2605.99 | 820.27 | 697.68 | 3.74 | 4.91 |
| G(24, 0.9) | 421024.87 | 218934.55 | 60476.06 | 6.96 | 10.58 |
| G(30, 0.5) | 390.22 | 86.31 | 147.71 | 2.64 | 3.23 |
| plantado | 2046.11 | 384.94 | 516.69 | 3.96 | 4.71 |
| Paley(29) | 182 | 20 | 85 | 2.14 | 2.38 |

**A leitura pelos valores, do jeito que está, custa de 1.64 a 10.58 vezes a enumeração direta.** O motivo é a Prop. 5
da nota anterior: um clique de `G[N(v)]` com `j + 1` vértices é contado de novo na linha de cada um dos seus `j + 1`
vértices. O ganho da leitura hoje é **informação** (`ω_v`, `M_v`, `H_v`, núcleo), não velocidade.

**Onde encurtar** `[hipótese — nada disto foi medido ainda]`:

1. **Uma enumeração em vez de `d`.** Os `h(w)` de todos os vizinhos saem de uma enumeração só de `G[N(v)]`, contando
   em quantos cliques do topo cada vizinho aparece. O custo cairia para a coluna "enumeração".
2. **Só o topo da linha.** A leitura usa só `A_vw[ω_v − 2]` e o alcance; o resto da linha é gasto à toa. Uma busca com
   teto (coloração) que para ao provar que não há clique maior não precisa contar os níveis de baixo.
3. **A aresta serve às duas pontas.** A linha de `vw` é a mesma para `v` e para `w`; ao ler todos os vértices, cada
   linha pode ser contada uma vez em vez de duas.
4. **Cortar vizinhos antes.** Vizinho com `|N(v) ∩ N(w)| + 2` abaixo do melhor `ω_v` já visto não pode estar no
   topo e não precisa de linha.

## 6. Limites

- `n ≤ 30`, máscara de 32 bits, e médias de 10 ou 20 grafos.
- O custo é medido em nós da contagem, não em tempo.
- Na descida, o empate de valor se resolve pelo menor id; outra regra pode mudar o número de passos.
- Nada aqui move um número da fronteira do lab (`fronteira.md` §1): é instrumento.

## 7. Como reproduzir

```bash
cd research/labs/clique-maximo-espacos/experimentos
node clique-do-vertice.js > clique-do-vertice.saida.txt
```

Roda em cerca de 1,4 s, pelo `time` desta sessão (`real 0m1.445s`).

## 8. Encurtar, parte 1: uma enumeração só (2026-12-07)

**Pedido do Guilherme em chat (2026-12-07):** *"Sim, começar"*, para começar pelo atalho 1 da §5.

**Fonte de todo número desta seção:** `experimentos/clique-do-vertice-curto.js`, Node `v26.7.0`, saída em
`experimentos/clique-do-vertice-curto.saida.txt` (comando `node clique-do-vertice-curto.js`, sementes fixas). As
razões de tempo saíram de `awk` sobre a saída, nesta sessão.

### 8a. As três versões

Todas devolvem os mesmos valores da leitura da §1: `ω_v`, `h(w)` de todo vizinho, `M_v` e um clique máximo.

| versão | o que faz |
|---|---|
| BASE | a leitura da §1: uma linha `A_vw` por aresta de `v` (`d` contagens), e a descida quando `M_v > 1` |
| E1 | conta os cliques de `G[N(v)]` **uma vez**. Cada clique do maior tamanho visto até ali soma 1 em cada um dos seus membros (e zera tudo se aparece um maior). Saem `h(w)` de todos os vizinhos e um clique máximo, **sem descida** |
| E2 | E1 só no topo: corta o ramo quando `|S| + cores(P) < melhor`, com `cores` uma coloração gulosa. O corte usa `<` e não `≤`, para ainda contar os empates do topo, e por isso `h` e `M_v` continuam exatos |
| E3 | E2 com os vizinhos de maior grau dentro de `N(v)` primeiro |

**Por que E1 dá os mesmos valores.** A enumeração visita cada clique de `G[N(v)]` uma vez. Os de tamanho `ω_v − 1`
são os cliques máximos de `v` sem o `v`, então contar em quantos deles cada `w` aparece dá `h(w)` (Prop. 1), e o
total dá `M_v`. Os de tamanho menor que aparecem antes são zerados quando surge um maior.

**Por que E2 dá os mesmos valores.** A coloração gulosa de `P` em `c` classes independentes é um teto para o clique
dentro de `P` (cada classe dá no máximo um vértice). Quando `|S| + c < melhor`, nenhum clique daquele ramo chega ao
topo, e cortar não perde nenhum clique contado.

### 8b. Resultado

Custo médio por vértice. "Nós" são as chamadas da recursão, e "cor" são os vértices coloridos pela cota, que é o
trabalho extra de E2 e E3 por nó. O tempo é a média em microssegundos.

| família | erros E1 / E2 / E3 | nós BASE | nós E1 | nós E2 | cor E2 | (nós + cor) E2 ÷ BASE | tempo BASE ÷ E1 | tempo BASE ÷ E2 |
|---|---|---|---|---|---|---|---|---|
| G(24, 0.3), 10 grafos | 0 / 0 / 0 | 24.69 | 15.01 | 12.75 | 13.91 | 1.0798 | 2.9 | 1.9 |
| G(24, 0.5), 10 grafos | 0 / 0 / 0 | 242.79 | 83.25 | 37.81 | 66.85 | 0.4310 | 3.5 | 2.5 |
| G(24, 0.7), 10 grafos | 0 / 0 / 0 | 3426.26 | 697.68 | 99.75 | 295.41 | 0.1153 | 3.7 | 6.5 |
| G(24, 0.9), 10 grafos | 0 / 0 / 0 | 639959.42 | 60476.06 | 499.51 | 2447.08 | 0.0046 | 8.9 | 175.8 |
| G(30, 0.5), 10 grafos | 0 / 0 / 0 | 476.53 | 147.71 | 56.52 | 112.91 | 0.3555 | 2.8 | 3.0 |
| G(30, 0.7), 5 grafos | 0 / 0 / 0 | 13829.94 | 2532.34 | 189.04 | 707.70 | 0.0648 | 4.9 | 12.5 |
| plantado G(30, 0.5) + K10, 20 grafos | 0 / 0 / 0 | 2431.05 | 516.69 | 51.55 | 159.93 | 0.0870 | 3.6 | 7.0 |
| Paley(29) | 0 / 0 / 0 | 202 | 85 | 79.79 | 84 | 0.8109 | 1.7 | 1.4 |

O "nós BASE" desta tabela é a soma das colunas "linhas" e "descida" da §5; em `G(24, 0.5)`, 201.80 + 40.99 = 242.79.

**O que a tabela mostra:**

1. **E1 sempre ganha da BASE e dá os mesmos valores.** Usa de 0.0945 a 0.6078 dos nós da BASE (linha `nos/BASE` da
   saída) e roda de 1.7 a 8.9 vezes mais rápido. O ganho cresce com a densidade, porque a BASE conta cada clique uma vez
   por membro.
2. **E2 é o atalho grande no denso.**
   - Em `G(24, 0.9)` usa 0.0046 do trabalho da BASE, contando a coloração, e roda 175.8 vezes mais rápido.
   - Em `G(30, 0.7)` e no plantado, de 7.0 a 12.5 vezes.
   - Até a densidade 0.5 a cota não paga a coloração. Em `G(24, 0.3)` o trabalho de E2 fica 1.0798 da BASE, e E1 é
     mais rápido que E2 em `G(24, 0.3)`, `G(24, 0.5)` e no Paley(29) (2.9 contra 1.9, 3.5 contra 2.5 e 1.7 contra
     1.4). Em `G(30, 0.5)` os dois empatam (2.8 contra 3.0).
3. **A ordem por grau (E3) não ajudou.** Ela é mais lenta que E2 nas oito famílias (coluna `tempo_us` da saída), e
   gasta mais coloração em sete delas; no Paley(29) as duas colorem igual (84).
4. **Os valores das arestas continuam todos lá.** E1 e E2 não precisam da linha inteira de cada aresta: só do topo.
   A descida da §1 deixa de existir, porque o clique sai da própria enumeração.

**Regra prática** `[juízo]`: E1 até a densidade 0.5, e E2 da densidade 0.7 para cima, pelas linhas medidas.

### 8c. Limites

- Os tempos estão em microssegundos e são médias de poucos grafos. Servem para ordenar, não como medida fina.
- `n ≤ 30`, e a coloração é a gulosa mais simples, na ordem dos ids.
- E2 é o desenho padrão de busca de clique com cota de coloração (a família de Tomita e de San Segundo). O que é
  próprio aqui é só usá-la para obter os valores `h(w)` da leitura. Literatura desta seção: `[NÃO LIDO]`.

### 8d. Próximos atalhos (da §5, ainda não medidos)

- **Atalho 3:** uma enumeração serve a vários vértices de uma vez. Ao ler todos os vértices do grafo, cada clique
  máximo pode ser contado uma vez em vez de uma vez por membro.
- **Atalho 4:** pular os vértices cujo grau mais 1 não alcança o melhor `ω` já visto. Isso só vale quando se quer o
  clique máximo do grafo, não o de cada vértice.

## 9. Encurtar, parte 2: todos os vértices de uma vez (2026-12-08)

**Pedido do Guilherme em chat (2026-12-08):** *"Sim, atalho 3"*.

**Fonte de todo número desta seção:** `experimentos/clique-todos-vertices.js`, Node `v26.7.0`, saída em
`experimentos/clique-todos-vertices.saida.txt` (comando `node clique-todos-vertices.js`, sementes fixas). O tempo de
cada método é o menor de 5 rodadas, depois de um aquecimento. As razões de tempo saíram de `awk` sobre a saída,
nesta sessão.

### 9a. As versões

A pergunta agora é ler os valores (`ω_v`, `M_v`, `h_v(w)` e um clique máximo) de **todos** os vértices do grafo.

| versão | o que faz |
|---|---|
| POR-E1 | a E1 da §8 em cada vértice: `n` enumerações, uma por vizinhança. Um clique `C` de `G` é visitado `|C|` vezes, uma na vizinhança de cada membro |
| POR-E2 | a E2 da §8 (com cota de coloração) em cada vértice |
| T1 | uma enumeração de **todos** os cliques de `G`; em cada clique, atualiza os valores de cada membro |
| T2 | só os cliques **maximais** por inclusão, com Bron–Kerbosch e pivô de Tomita; atualiza os membros só nos maximais |
| T3 | T2 com corte: o ramo `(R, P)` morre quando `|R| + cores(P)` fica abaixo do menor `best[u]` entre os vértices `u` de `R ∪ P`. `best[]` começa de um clique guloso por vértice |

**Proposição 4 (basta olhar os maximais).** Todo clique de tamanho `ω_v` que contém `v` é maximal por inclusão. Então
`ω_v`, `M_v` e `h_v(w)` saem só dos cliques maximais de `G`.

*Prova.* Se um clique de tamanho `ω_v` com `v` crescesse, o maior continuaria contendo `v` e teria mais que `ω_v`
vértices, o que contradiz a definição de `ω_v`. ∎

**Por que T3 não perde nada.** Todo clique do ramo tem no máximo `|R| + cores(P)` vértices. Se isso é menor que
`best[u]` para todo membro possível `u`, nenhum desses cliques chega ao topo de nenhum membro; e `best` só cresce. O
`best` inicial é o tamanho de um clique real, que é maximal (o guloso só para quando não dá mais para crescer). Esse
clique nunca é cortado e é contado de novo. O corte usa "abaixo" e não "abaixo ou igual", e por isso os empates do topo
continuam contados.

### 9b. Resultado

Custo médio por **grafo**. O trabalho é a soma de nós da recursão, atualizações (um membro num clique) e vértices
coloridos pela cota, dividida pelo trabalho de POR-E1. As 9 famílias deram **zero erros** nas cinco versões, contra
POR-E1, em todo vértice.

| família | trabalho POR-E2 | trabalho T1 | trabalho T2 | trabalho T3 | tempo POR-E2 (µs) | tempo T2 (µs) | tempo T3 (µs) | POR-E2 ÷ melhor de T2/T3 |
|---|---|---|---|---|---|---|---|---|
| G(24, 0.3), 10 grafos | 1.4575 | 0.8160 | 0.3828 | 0.5958 | 19.83 | 19.39 | 36.57 | 1.0 (T2) |
| G(24, 0.5), 10 grafos | 1.1882 | 0.9579 | 0.2095 | 0.2898 | 53.73 | 38.06 | 60.47 | 1.4 (T2) |
| G(24, 0.7), 10 grafos | 0.6082 | 1.1082 | 0.0738 | 0.0805 | 107.18 | 56.32 | 56.51 | 1.9 (T2) |
| G(24, 0.9), 10 grafos | 0.0555 | 1.1243 | 0.0022 | 0.0022 | 745.74 | 199.96 | 165.28 | 4.5 (T3) |
| G(30, 0.5), 10 grafos | 1.1150 | 1.0101 | 0.1896 | 0.2350 | 106.46 | 83.42 | 74.20 | 1.4 (T3) |
| G(30, 0.7), 5 grafos | 0.3827 | 1.1456 | 0.0484 | 0.0443 | 402.32 | 213.82 | 174.96 | 2.3 (T3) |
| G(30, 0.9), 3 grafos | 0.0208 | 1.1148 | 0.0014 | 0.0012 | 1757.30 | 544.73 | 504.30 | 3.5 (T3) |
| plantado G(30, 0.5) + K10, 20 grafos | 0.4585 | 1.1203 | 0.0644 | 0.0830 | 90.47 | 51.69 | 47.20 | 1.9 (T3) |
| Paley(29) | 1.4581 | 0.6572 | 0.2532 | 0.3923 | 85.10 | 89.50 | 81.90 | 1.0 (T3) |

**O que a tabela mostra:**

1. **Enumerar todos os cliques uma vez (T1) não encurta nada.** O trabalho fica entre 0.6572 e 1.1456 do POR-E1. A
   repetição só muda de lugar: em vez de visitar o clique uma vez por membro, visita uma vez e atualiza todos os
   membros. Em `G(30, 0.9)` foram 1379732 nós e 11815050 atualizações, contra 11815080 nós do POR-E1.
2. **O atalho de verdade é olhar só os maximais (T2), pela Prop. 4.**
   - O trabalho cai para 0.0014 do POR-E1 em `G(30, 0.9)` e para 0.0022 em `G(24, 0.9)`.
   - Contra a melhor leitura vértice a vértice (POR-E2), T2 usa menos trabalho em todas as famílias (0.0022 contra
     0.0555 em `G(24, 0.9)`).
   - No tempo, T2 ou T3 ganha de POR-E2 por 1.4 a 4.5 vezes do meio para cima, e empata no esparso e no Paley(29).
3. **A cota (T3) só paga no denso.** É a mais rápida das cinco versões nas famílias de densidade 0.7 e 0.9 com
   `n = 30`, em `G(24, 0.9)` e no plantado. Em `G(24, 0.3)` e `G(24, 0.5)` é mais lenta que T2 (36.57 contra 19.39 µs,
   e 60.47 contra 38.06 µs).
4. **No Paley(29) nada ajuda:** todas as versões ficam entre 59.10 e 89.50 µs. Cada vértice está em 28 cliques
   máximos (§4). `[hipótese: os maximais do Paley(29) são quase todos do tamanho do topo, e então o corte não tem o que
   cortar; não medido]`

**Regra prática** `[juízo]`: para ler todos os vértices, T2 até a densidade 0.5 e T3 da densidade 0.7 para cima.
Ler vértice por vértice só compensa quando se quer um vértice só.

### 9c. Precedência e limites

- Bron–Kerbosch com o pivô de Tomita é o método padrão para listar cliques maximais (Tomita, Tanaka e Takahashi,
  2006) `[NÃO LIDO — citado de memória]`. O corte de T3 é a cota de coloração padrão (§8c). O que é próprio desta
  seção é a Prop. 4, que liga os valores `h_v(w)` das arestas aos cliques maximais, e a medida de quanto isso
  economiza.
- `n ≤ 30` e poucos grafos por família (3 em `G(30, 0.9)`). Os tempos estão em microssegundos: servem para ordenar.
- Os valores (`h_v(w)` e `M_v`) exigem contar **todos** os cliques máximos de cada vértice. Por isso nenhuma versão
  pode cortar empates, e no Paley isso tira todo o ganho.
- Nada aqui move um número da fronteira do lab: é instrumento.

### 9d. O que falta

- **Atalho 4** (§5): pular os vértices cujo grau mais 1 não alcança o melhor `ω` já visto. Isso só serve quando se
  quer o clique máximo do grafo e não o de cada vértice.
- **Testar em instâncias DIMACS** de `n` maior, o que exige trocar a máscara de 32 bits por um conjunto de bits longo.

## 10. Em instâncias DIMACS, com conjunto de bits longo (2026-12-09)

**Pedido do Guilherme em chat (2026-12-09):** *"Sim, DIMACS"*.

**Fonte de todo número desta seção:** `experimentos/clique-todos-vertices-longo.js`, Node `v26.7.0`, saída em
`experimentos/clique-todos-vertices-longo.saida.txt` (comando `node clique-todos-vertices-longo.js 60`: orçamento de 60
s por método). As razões de tempo saíram de `awk` sobre a saída, nesta sessão.

### 10a. As instâncias

- **No repositório só há uma instância DIMACS**, o C1000.9 (`dados/C1000.9.clq`). Isso foi verificado com `find`
  por `*.clq` e `*.dimacs`, sem `node_modules`. Em `primos/` são 4 arquivos: 3 cópias do C1000.9 e um grafo do
  próprio lab. Nas pastas vizinhas há só mais uma cópia do C1000.9, em `primos-teste-arq`. As instâncias que o lab usou em novembro (brock, san) ficavam em pastas
  temporárias de sessões passadas, que já não existem.
- **As famílias hamming e johnson do DIMACS são definidas por fórmula** e foram geradas no script:
  - `hamming{b}-{d}`: palavras de `b` bits, com aresta quando a distância de Hamming é pelo menos `d`;
  - `johnson{n}-{w}-{d}`: subconjuntos de `w` elementos de `{1..n}`, com a mesma regra sobre os indicadores.

  O número de arestas das 7 geradas bate com a tabela do DIMACS `[relato: tabela citada de memória]`: 210, 1855, 5460,
  1824, 704, 20864 e 31616. O `ω` medido também bate com o publicado: 4, 14, 8, 32, 4, 16 e 128 `[relato: citado de
  memória]`.
- **Pedaços do C1000.9:** os subgrafos induzidos nos vértices 1 a `m`, com `m ∈ {50, 75, 100, 150}`. **Não** são
  instâncias DIMACS.
- **Controle da versão longa:** `G(n, p)` com `n` de 40 a 64 (mais de uma palavra de 32 bits), contra POR-E1 sem cota.

### 10b. Conferência

- Em 15 das 16 instâncias, todos os métodos que terminaram deram os mesmos valores em todo vértice: `ω_v`, `M_v` e
  `h_v(w)`. Todo clique devolvido é válido. A 16ª, o C1000.9 nos vértices 1 a 150, não teve método que terminasse.
- **Controle exato no johnson.**
  - Em `johnson16-2-4` a aresta é "pares disjuntos", então um clique máximo é um emparelhamento perfeito de `K_16`.
  - Os que contêm um par fixo são `13!! = 135135`, conta de `node -e` nesta sessão, e o `M_v` medido em todo vértice
    é 135135.
  - Em `johnson8-2-4`, `5!! = 15` e `M_v = 15`.

### 10c. Resultado

Tempo em ms. "—" quer dizer que passou de 60 s.

| instância | n | densidade | ω | M_v médio | POR-E2 | T2 | T3 | POR-E2 ÷ T3 |
|---|---|---|---|---|---|---|---|---|
| johnson8-2-4 | 28 | 0.5556 | 4 | 15 | 0.2 | 0.3 | 0.2 | 1.0 |
| johnson8-4-4 | 70 | 0.7681 | 14 | 6 | 42.8 | 45.7 | 2.0 | 21.4 |
| johnson16-2-4 | 120 | 0.7647 | 8 | 135135 | 17510.6 | 3896.4 | 5363.1 | 3.3 |
| hamming6-2 | 64 | 0.9048 | 32 | 1 | 33.7 | 466.5 | 1.2 | 28.1 |
| hamming6-4 | 64 | 0.3492 | 4 | 15 | 0.6 | 0.3 | 1.7 | 0.4 |
| hamming8-4 | 256 | 0.6392 | 16 | 30 | 11490.4 | 20754.8 | 426.5 | 26.9 |
| hamming8-2 | 256 | 0.9686 | 128 | 1 | 11038.3 | — | 107.7 | 102.5 |
| C1000.9 em 1..50 | 50 | 0.9053 | 21 | 67.42 | 304.3 | 56.8 | 18.8 | 16.2 |
| C1000.9 em 1..75 | 75 | 0.8951 | 25 | 47.27 | 22035.3 | 4768.9 | 443.0 | 49.7 |
| C1000.9 em 1..100 | 100 | 0.8945 | 30 | 48.93 | — | — | 4553.5 | — |
| C1000.9 em 1..150 | 150 | 0.8965 | — | — | — | — | — | — |

**O que a tabela mostra:**

1. **No DIMACS, T3 (maximais com corte de cores) é o método que escala.**
   - Ganha de POR-E2 por 16.2 a 102.5 vezes nas instâncias de densidade acima de 0.6, exceto o johnson16-2-4 (3.3 vezes,
     item 3).
   - É o único que fecha o C1000.9 nos vértices 1 a 100 (4553.5 ms) e o hamming8-2 em 107.7 ms.
2. **T2 (maximais sem corte) desaba nos grafos densos com estrutura.**
   - No hamming6-2 é 0.1 vez a velocidade de POR-E2; no hamming8-4, 0.6 vez; no hamming8-2, passa de 60 s.
   - Esses grafos têm muito mais cliques maximais do que máximos. No hamming6-2, T2 fez 21215744 atualizações para
     achar 1 clique máximo por vértice.
   - Isso corrige a regra prática da §9 `[juízo]`: lá, nos aleatórios de `n ≤ 30`, T2 ganhava até a densidade 0.5.
3. **Quando todo maximal é máximo, o corte não tem o que cortar.**
   - É o caso do johnson16-2-4: todo emparelhamento maximal de `K_16` é perfeito, porque se dois vértices sobrassem o
     par deles entraria.
   - Ali T2 ganha de T3 (3896.4 contra 5363.1 ms), e a contagem dos 135135 empates por vértice é o custo inevitável.
4. **No esparso nada disso paga.** No hamming6-4 (densidade 0.3492), T3 é o mais lento (1.7 ms contra 0.3 de T2).
5. **O limite é contar os empates.**
   - No C1000.9 nos vértices 1 a 150, nenhum método terminou em 60 s.
   - Os valores `h_v(w)` e `M_v` exigem contar **todos** os cliques máximos de cada vértice, e o `M_v` médio já é
     48.93 nos vértices 1 a 100.
   - Ler o C1000.9 inteiro (n = 1000) assim está fora de alcance `[juízo]`.

**Regra prática revista** `[juízo]`: T3 por padrão; T2 só quando quase todo maximal é máximo (como no johnson) ou em
grafo esparso.

### 10d. O que isto diz para o alvo do lab

- O alvo da fronteira é um **teto** para `ω(C1000.9)`, e teto não precisa de `M_v` nem de `h_v(w)`: precisa só provar
  que nenhum clique passa de um tamanho.
- A parte cara medida aqui, contar os empates, é justamente a que o teto dispensa. A leitura por valores serve para
  descrever **onde** estão os cliques máximos, não para certificar `ω` `[juízo]`.
- Nada aqui move um número da fronteira: é instrumento.

### 10e. Limites

- As outras famílias DIMACS (brock, san, p_hat, keller, MANN, C125.9 e outras) não estão no repositório. Testá-las exige
  baixar os arquivos, o que pede autorização.
- Os números de arestas e os `ω` publicados foram citados de memória. A coincidência nas 7 instâncias geradas é
  evidência de que a fórmula está certa, mas a tabela não foi lida nesta sessão.
- Uma rodada por instância. O tempo inclui as alocações do conjunto de bits feito em JS.

## 11. Nas instâncias DIMACS baixadas (2026-12-09)

**Pedido do Guilherme em chat (2026-12-09):** *"Sim, baixar"*.

**Fonte de todo número desta seção:**
- `experimentos/clique-todos-vertices-longo.js`, comando `node clique-todos-vertices-longo.js 60 baixadas`, saída em
  `experimentos/clique-todos-vertices-longo-baixadas.saida.txt`;
- `experimentos/clique-brock-escondido.js`, saída em `experimentos/clique-brock-escondido.saida.txt`.

Node `v26.7.0`, orçamento de 60 s por método. As razões de tempo saíram de `awk` sobre a saída, nesta sessão.

### 11a. As instâncias

- Baixadas da COLOR04 (CMU), a mesma fonte do C1000.9, primeiro para uma pasta isolada do scratchpad. Foram
  conferidas antes de vir para `dados/`, cada uma com sidecar `.meta.md`, sha256 e histórico:
  - [[research/labs/clique-maximo-espacos/dados/C125.9.clq.meta.md]]
  - [[research/labs/clique-maximo-espacos/dados/brock200_2.clq.meta.md]]
  - [[research/labs/clique-maximo-espacos/dados/brock200_4.clq.meta.md]]
  - [[research/labs/clique-maximo-espacos/dados/keller4.clq.meta.md]]
  - [[research/labs/clique-maximo-espacos/dados/p_hat300-1.clq.meta.md]]
- Nos cinco arquivos, as arestas únicas batem com o número declarado no cabeçalho, sem duplicadas, sem laços e sem
  vértice fora de faixa.
- **O san200_0.7_1 não veio:** o endereço deu 404, e a página `clq.html` da COLOR04 não tem link para nenhum `san`
  (`grep` na página). Outra fonte não foi tentada, porque a autorização foi para a COLOR04.

### 11b. Conferência

- Os três métodos deram os mesmos valores em todo vértice, nas quatro instâncias em que mais de um terminou. Todo
  clique devolvido é válido.
- **O ω medido bate com o declarado:**
  - brock200_2: 12; brock200_4: 17; keller4: 11, pelo próprio cabeçalho do arquivo;
  - C125.9: 34; p_hat300-1: 8, pela tabela do DIMACS `[relato: citado de memória]`.
- **Controle do clique escondido** (`clique-brock-escondido.js`). Nos dois brock, os vértices com `ω_v = ω` são
  **exatamente** o clique que o gerador escondeu e listou no cabeçalho: 12 vértices no brock200_2 e 17 no brock200_4.
  - Os ids do cabeçalho começam em 0; o arquivo começa em 1.
  - Esses vértices têm `M_v = 1`, então a leitura direta da §1 (L5) já dá o clique, sem busca.

### 11c. Resultado

Tempo em ms; "—" quer dizer que passou de 60 s.

| instância | n | densidade | ω | vértices no topo | M_v médio (máx) | POR-E2 | T2 | T3 | POR-E2 ÷ T3 | T2 ÷ T3 |
|---|---|---|---|---|---|---|---|---|---|---|
| p_hat300-1 | 300 | 0.2438 | 8 | 55 | 12.82 (88) | 122.4 | 68.6 | 37.6 | 3.3 | 1.8 |
| brock200_2 | 200 | 0.4963 | 12 | 12 | 22.09 (246) | 698.8 | 274.8 | 149.1 | 4.7 | 1.8 |
| keller4 | 171 | 0.6491 | 11 | 140 | 186.39 (1920) | 4954.3 | 2326.5 | 858.7 | 5.8 | 2.7 |
| brock200_4 | 200 | 0.6577 | 17 | 17 | 22.98 (410) | 27678.6 | 13320.2 | 2444.4 | 11.3 | 5.4 |
| C125.9 | 125 | 0.8985 | 34 | 63 | 459.14 (4581) | — | — | 39680.4 | — | — |

"Vértices no topo" são os que têm `ω_v = ω`.

**O que a tabela mostra:**

1. **T3 é o mais rápido nas cinco**, inclusive no p_hat300-1, de densidade 0.2438. Ganha de POR-E2 por 3.3 a 11.3
   vezes, e é o único que fecha o C125.9 em 60 s.
   - Isso refina a regra da §10, que mandava usar T2 no esparso `[juízo]`. A §10 tirou essa regra do hamming6-4,
     com `n = 64`; aqui, com `n` de 171 a 300, T3 ganha também no esparso.
2. **T2 fica entre T3 e POR-E2** nas quatro em que terminou, de 1.8 a 5.4 vezes mais lento que T3.
3. **Nos brock o topo é um clique só** (`M_v = 1` nos vértices do topo), e a leitura direta acha o clique escondido.
   No keller4 e no C125.9, ao contrário, o topo é largo: 140 de 171 e 63 de 125 vértices estão em algum clique máximo,
   com até 1920 e 4581 cliques máximos por vértice.
4. **O C125.9 é o limite desta régua.** T3 levou 39680.4 ms, com o `M_v` médio em 459.14. É a densidade 0.9 da
   família do C1000.9, com `n` oito vezes menor `[juízo: n = 1000 fica fora de alcance para contar os empates]`.

### 11d. Limites

- Uma rodada por instância, com orçamento de 60 s.
- Faltam as famílias `san` (fora da COLOR04), MANN e as demais do DIMACS.
- Tudo isto é instrumento: descreve onde estão os cliques máximos de cada vértice e não move nenhum número de
  `fronteira.md`.
