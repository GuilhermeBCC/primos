---
id: research.labs.clique-maximo-espacos.comparacao-niveis-2026-10-29
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-10-29
atualizado_em: 2026-10-29
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Vértices × arestas × triângulos: o que cada nível sabe sobre o clique máximo

**Autor intelectual:** Guilherme Farias Lima, que pediu a comparação. O agente (arquiteto, em
chat) escreveu os scripts, rodou e registrou. Continua a seção 8 de
[[research/labs/clique-maximo-espacos/relatorio-2026-10-29.md]].

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador`
(`AGENTS.md` §2.5). `PASSOU` aqui é estado de execução.

## Os três níveis

| nível | elemento | número local que cada elemento guarda | filtro para k (repete até parar) |
|---|---|---|---|
| V | vértice | grau | apaga vértice com grau < k−1 (k-core) |
| E | aresta | vizinhos comuns (= Ω(E_uv) − 2 na linguagem dos primos) | apaga aresta com < k−2 vizinhos comuns (k-truss) |
| T | triângulo | quantos K₄ o contêm | apaga triângulo com < k−3 vértices que formam K₄ vivo com ele |

O **limite** de um nível é o maior k cujo filtro deixa alguma aresta. A **assinatura** de um
nível é a lista ordenada dos números locais dele.

## Como reproduzir

Em `experimentos/`, com Node (`v26.7.0` na medição):

```
node comparar-niveis.js 4,5,6 1 4
node conferir-niveis.js
```

Rodados em 2026-10-29 no scratchpad da sessão e de novo nesta pasta, com saídas iguais nas
colunas de contagem (a coluna de milissegundos muda a cada execução).

## Resultado 1 — todos os grafos rotulados de 4, 5 e 6 vértices

Saída de `comparar-niveis.js` (PARTE 1):

| n | grafos | nível | limite = ω | assinaturas distintas | assinaturas com ω ambíguo | grafos nelas |
|--:|--:|:-:|--:|--:|--:|--:|
| 4 | 64 | V | 61/64 | 11 | 0 | 0 |
| 4 | 64 | E | 64/64 | 9 | 0 | 0 |
| 4 | 64 | T | 64/64 | 4 | 1 | 41 |
| 5 | 1024 | V | 912/1024 | 31 | 3 | 260 |
| 5 | 1024 | E | 1024/1024 | 23 | 0 | 0 |
| 5 | 1024 | T | 1024/1024 | 9 | 1 | 388 |
| 6 | 32768 | V | 27574/32768 | 102 | 24 | 17765 |
| 6 | 32768 | E | 32753/32768 | 76 | 0 | 0 |
| 6 | 32768 | T | 32768/32768 | 24 | 1 | 5789 |

Leitura:

- **V** é o mais fraco. Em n=6 o limite do core erra em 32768 − 27574 = 5194 grafos. A lista de
  graus deixa ω ambíguo em 24 assinaturas, que cobrem 17765 grafos.
- **E** erra o limite em 15 grafos de n=6. `conferir-niveis.js` imprime um deles: arestas
  `0-2 0-3 0-4 0-5 1-2 1-3 1-4 1-5 2-4 2-5 3-4 3-5`, com ω=3 e limite E=4. O complemento dessas
  arestas é `0-1 2-3 4-5`, então o grafo é o octaedro K₂,₂,₂. Nele, cada aresta está em
  exatamente 2 triângulos: as 12 arestas sobrevivem ao filtro de 4-truss, e mesmo assim não há K₄.
  Que os outros 14 também sejam octaedros não foi conferido. A contagem bate com os 15
  emparelhamentos perfeitos de 6 vértices (5·3·1). Em n ≤ 6, a assinatura E nunca deixou ω ambíguo.
- **T** acerta o limite em todos os 32768 grafos de n=6. Sua única assinatura ambígua é a
  **vazia**: `conferir-niveis.js` imprime `assinatura T ambigua: [] omegas=1,2`. Grafo sem
  triângulo é invisível para o nível T, que não distingue "sem aresta" (ω=1) de "tem aresta"
  (ω=2).

## Resultado 2 — grafos aleatórios maiores (4 por família, semente 1)

Saída de `comparar-niveis.js` (PARTE 2). "Provados" = o filtro com k = lb+1 (lb = clique guloso)
não deixa nada, então ω = lb sem busca.

| família | nível | elementos (soma) | limite − ω (soma) | provados | arestas que sobram (soma) | ms do filtro (soma) | passos da busca depois (soma) |
|---|:-:|--:|--:|:-:|--:|--:|--:|
| G(30,0.5) | V | 120 | 21 | 0/4 | 883 | 0.0 | 1127 |
| G(30,0.5) | E | 883 | 1 | 3/4 | 53 | 1.4 | 55 |
| G(30,0.5) | T | 2128 | 0 | 4/4 | 0 | 5.1 | 4 |
| G(45,0.5) | V | 180 | 39 | 0/4 | 1944 | 0.1 | 3627 |
| G(45,0.5) | E | 1944 | 3 | 2/4 | 832 | 4.0 | 1863 |
| G(45,0.5) | T | 6787 | 0 | 4/4 | 0 | 16.9 | 4 |
| G(30,0.9) | V | 120 | 36 | 0/4 | 1553 | 0.1 | 51530 |
| G(30,0.9) | E | 1553 | 19 | 0/4 | 1553 | 1.3 | 51530 |
| G(30,0.9) | T | 11525 | 8 | 0/4 | 1522 | 242.4 | 52416 |
| G(60,0.5)+K12 | V | 240 | 51 | 0/4 | 3698 | 0.2 | 6634 |
| G(60,0.5)+K12 | E | 3698 | 0 | 4/4 | 0 | 5.8 | 4 |
| G(60,0.5)+K12 | T | 19784 | 0 | 4/4 | 0 | 51.4 | 4 |

Total de provados pelo filtro: `V=0/16 E=9/16 T=12/16`. A busca exata depois do filtro achou o ω
certo em todos os casos (coluna `busca_acertou`, `true` nas 12 linhas).

## Comparação

| | V (vértices) | E (arestas) | T (triângulos) |
|---|---|---|---|
| tamanho do espaço | n | m | nº de triângulos (11525 contra 1553 arestas em G(30,0.9)) |
| limite exato, n=6 | 27574/32768 | 32753/32768 | 32768/32768 |
| assinatura decide ω, n ≤ 6 | não (24 assinaturas ambíguas) | sim (0 ambíguas) | sim, menos o caso sem triângulo |
| prova sozinho, aleatórios | 0/16 | 9/16 | 12/16 |
| custo do filtro | o menor | médio | o maior (242.4 ms contra 1.3 ms em G(30,0.9)) |
| ponto cego | grafos regulares de grau alto | octaedro: cada aresta em 2 triângulos, sem K₄ | abaixo dele: não vê arestas soltas |

O padrão nesses dados: cada nível acima sabe mais sobre ω, guarda mais elementos e paga mais
tempo. E cada nível é **cego para o que está abaixo dele**: o nível T não vê arestas, assim como
o E não vê vértices isolados. A hipótese que esse padrão sugere, ainda sem teste, é que o
nível k−1 (cliques de k−1 vértices) é o primeiro que decide "existe K_k?" sem erro. Nesse caso, o
custo cresce junto com o número de (k−1)-cliques, e isso é compatível com o argumento NP da
seção 2 do relatório principal.

Os grafos densos G(30,0.9) continuam abertos nos três níveis: o filtro T tirou só 31 das 1553
arestas (1553 − 1522) e não provou nenhum. Lá, a busca depois do filtro T deu **mais** passos
(52416 contra 51530). Lendo `search`, a ordem dos vértices é por grau, e o filtro muda os graus;
isso não foi medido.

## Limites

- A parte exaustiva vai só até n=6. "A assinatura E nunca é ambígua" pode falhar para n maior,
  e isso não foi testado.
- A parte aleatória tem 4 grafos por família e uma semente. Os tempos vêm de uma única execução
  numa máquina.
- Assinatura **ambígua** prova que a informação não basta. Assinatura **não ambígua** em n ≤ 6
  não prova que ela baste em geral.
