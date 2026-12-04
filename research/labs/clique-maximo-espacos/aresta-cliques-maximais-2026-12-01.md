---
id: research.labs.clique-maximo-espacos.aresta-cliques-maximais-2026-12-01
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

# A aresta carrega o clique: um primo por clique maximal

Ideia do Guilherme (2026-12-01):

> estou pensando em como as arestas crescem com a adição de cada vértice; para cada tamanho de clique o número que
> devemos escolher para uma aresta devia ter uma representação dos cliques menores. Exemplo: clique 4v tem 6 arestas,
> todas as arestas devem ter o mesmo valor que representa um clique-4; quando retirar uma aresta sobra 5 arestas que devem
> representar os cliques que sobraram: 2 cliques de 3v e 5 cliques de 2v.

**Forma usada.** Cada clique **maximal** M recebe um primo P_M. O rótulo da aresta e é ∏ P_M sobre os maximais que contêm
e. Os cliques menores ficam implícitos, porque todo subconjunto de um clique é clique. Escrevendo cada clique como ∏ q_v
(um primo por vértice), os cliques menores são os seus divisores.

Fonte: `node experimentos/aresta-cliques-maximais.js 1`, seções R1 a R5. Uma semente.

## R1. O exemplo do Guilherme, com os números

| grafo | maximais | rótulos | cliques de 2 / 3 / 4 lidos dos maximais |
|---|---|---|---|
| K4 | {abcd} = 2 | as 6 arestas = 2 | 6 / 4 / 1 |
| K4 sem cd | {abc} = 2, {abd} = 3 | ab = 6, ac = bc = 2, ad = bd = 3 | 5 / 2 / 0 |

O resultado reproduz o enunciado: no K4 as 6 arestas têm o mesmo valor. Sem cd, sobram 5 arestas que representam 2
cliques de 3 e 5 cliques de 2. A aresta ab, comum aos dois triângulos, carrega os dois primos (6 = 2·3).

## Resultados

- **R2, os menores ficam implícitos.** Os cliques de cada tamanho, lidos só dos maximais (subconjuntos de algum
  maximal), deram o mesmo que a força bruta em 48/48 grafos (n = 6..12, densidades de 0,3 a 0,9).
- **R3, tirar uma aresta é local e exato.** A regra é: todo maximal M que contém u e v vira M − u e M − v, e fica quem
  continua maximal; os outros maximais não mudam. Ela bateu com o recálculo completo em todas as remoções, aresta por
  aresta até esvaziar, em 6 grafos.
  Total de 617 remoções [relato: `node -e` somou a coluna remoções da saída e deu remocoes = 617].
  - *Prova curta.* Um maximal que não contém os dois vértices continua clique e não ganha vizinho, então continua
    maximal. Um maximal novo K cabia num maximal antigo M. Se M não contém u e v juntos, K = M. Se contém, K não contém os
    dois, então K ⊆ M − u ou K ⊆ M − v, e pela maximalidade é igual a um deles.

| n | densidade | maximais tocados por remoção (média / máx.) | rótulos que mudam (média / máx.) | maximais (início → pico) |
|---|---|---|---|---|
| 10 | 0,5 | 1.15 / 2 | 3.5 / 13 | 8 → 10 |
| 24 | 0,5 | 1.82 / 11 | 7.9 / 98 | 81 → 85 |
| 24 | 0,9 | 10.81 / 128 | 319.5 / 7504 | 388 → 516 |

- **R4, como cresce com cada vértice.** Acrescentado v com vizinhança N(v):
  - todo maximal M ⊆ N(v) cresce para M + v e mantém o seu primo;
  - os outros ficam;
  - os novos maximais são v + (os maiores entre os M ∩ N(v)).

  A regra bateu com o recálculo em todos os passos verificados: G(n, ·) até n = 30 e Moon–Moser até n = 21. O custo de
  cada passo é proporcional ao número de maximais existentes (o filtro de maximalidade é quadrático nele).

| grafo | n | maximais no fim | ω | 2^n | 3^(n/3) |
|---|---|---|---|---|---|
| G(n; 0,5) | 30 | 153 | 6 | 1073741824 | 59049 |
| G(n; 0,5) | 60 | 1957 | 8 | 1152921504606847000 (float) | 3486784401 |
| G(n; 0,9) | 30 | 1185 | 15 | 1073741824 | 59049 |
| G(n; 0,9) | 50 | 31204 | 23 | 1125899906842624 | 89540788 |
| Moon–Moser | 18 | 729 | 6 | 262144 | 729 |
| Moon–Moser | 24 | 6561 | 8 | 16777216 | 6561 |

- **R5, a mesma ideia dentro do modelo 1.** Cada vértice recebe V_v = ∏ P_M sobre os maximais que o contêm. Então, em
  48/48 grafos:
  - **o rótulo da aresta é mdc(V_u, V_v)**, e sem aresta o mdc é 1;
  - **S é clique ⟺ o mdc de todos os números de S é > 1.**

  É a tradução perfeita do clique pelo primo comum, o dual da codificação P4 de
  [[research/labs/clique-maximo-espacos/possibilidades-paridade-2026-12-01.md]] (lá, um primo por conjunto independente
  maximal).

## Leitura

1. **Medido:** a representação pedida existe, é exata e se mantém por regras locais.
   - Tirar uma aresta mexe só nos maximais que a contêm.
   - Pôr um vértice mexe só nos maximais que encontram a vizinhança dele.
   - ω é o maior maximal, lido direto.
2. **Medido:** no G(n; 0,5) os maximais são poucos. Em n = 60 foram 1957, contra 2^60 subconjuntos. Ali o custo de
   manter a representação é pequeno.
3. **Medido:** no pior caso o número de maximais é exatamente 3^(n/3). No grafo de Moon–Moser (triângulos ausentes
   disjuntos), o contador deu 27, 81, …, 6561 em n = 9, …, 24, igual à coluna 3^(n/3).
   - Como cada passo custa pelo menos o número de maximais, a representação herda esse custo.
   - 3^(n/3) ≈ 2^(0.528 n) [relato: log2(3)/3 = 0,528] passa da cota 2^(n/2) do diagrama do lab
     (`numero-por-aresta-diagrama-2026-11-08.md`).
   - Nos densos ela também cresce rápido: 31204 maximais no G(50; 0,9).
4. `[juízo]` **É o mesmo muro que o lab já encontrou, visto pelo lado da manutenção.** `pecas-operacoes-2026-11-03.md`
   concluiu que "a única peça que dá ω sozinha é o clique maximal, e ela é o próprio problema". A ideia do Guilherme
   acrescenta duas coisas:
   - a regra de crescimento e de remoção é local e exata (R3, R4, com prova curta);
   - no modelo 1 ela vira "aresta = mdc dos vértices" (R5).

   O custo continua igual ao número de maximais, e esse número é exponencial no pior caso.
5. `[hipótese, não testada]` Para descer do pior caso, a aresta não pode carregar um primo por maximal. Teria de
   carregar algo que **funda** maximais parecidos (no Moon–Moser, os 3^(n/3) maximais são produtos de escolhas
   independentes, uma por triângulo). Um produto de fatores ("escolha 1 de 3 em cada grupo") guardaria esse grafo em n
   símbolos, em vez de 3^(n/3). A pergunta é se há uma fatoração assim para grafos gerais. É a mesma direção da "fusão de
   estados" do diagrama.
   - **Medido depois** em [[research/labs/clique-maximo-espacos/aresta-fatores-modulares-2026-12-01.md]]. A fatoração por
     decomposição modular comprime o Moon–Moser para cerca de 4n/3 + 1 símbolos, mas não comprime grafos aleatórios.

## Precedência

- Manutenção incremental de cliques maximais e enumeração com custo polinomial por maximal (Tsukiyama et al. 1977 e
  sucessores), cota de Moon–Moser 3^(n/3), representação de grafo pelos seus cliques (cobertura por cliques, propriedade de
  Helly dos cliques): `[NÃO LIDO — de memória]`.
- No lab:
  - `remocao-ordem-2026-11-08.md` §3d, versão B: um primo por clique (todos, 2^n − 1), combinado por mmc. Esta é a versão
    só com maximais.
  - `pecas-operacoes-2026-11-03.md`: o maximal dá ω, mas listá-lo é o problema.
  - `relatorio-2026-10-29.md` §7: "o custo mora na conversão".
  - `numero-por-aresta-diagrama-2026-11-08.md`: a cota 2^(n/2) e a fusão de estados.
