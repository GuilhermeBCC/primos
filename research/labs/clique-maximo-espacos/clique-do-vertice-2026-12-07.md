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
