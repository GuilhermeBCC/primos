---
id: research.labs.clique-maximo-espacos.barreira-recorrente-2026-12-02
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-02
atualizado_em: 2026-12-02
tipo_enunciado: tese_argumentativa
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# A barreira recorrente: as vezes em que o lab bateu no mesmo muro

Pedido do Guilherme (2026-12-02): listar todas as vezes em que o lab bateu na mesma barreira. Ela diz sempre a mesma
coisa: **toda forma exata de onde ω se lê barato custa caro de montar, manter ou achar no pior caso.**

**Como a lista foi feita.**
- Comando: `grep -r -n -i -E "mesmo muro|mesma parede|o muro|a parede|barreira|custo mora|pr[oó]prio problema|o custo mudou|teto 2\^n|n[aã]o desce|P ?= ?NP|P ?≠ ?NP|#P|NP-dif|NP-compl" --include='*.md' --exclude='*.log.md'`,
  rodado na pasta do lab com GNU grep 3.0 em 2026-12-02. Cada resultado foi lido no trecho em volta.
- Ficaram de fora os resultados que só citam a literatura sem ser um encontro do lab com a barreira, por exemplo a
  separação NP-completa de (I1) em `misto-precedencia-e-pior-caso-2026-11-13.md` e as listas de lemas de
  `claims-certas-2026-11-03.md`.
- Limite: a busca é por palavras. Um encontro descrito com outras palavras pode ter ficado de fora.

## 1. A informação está lá; o custo mora na conversão

| data | onde | como apareceu |
|---|---|---|
| 2026-10-29 | [[research/labs/clique-maximo-espacos/relatorio-2026-10-29.md]] l. 86 | Índice de cliques por aresta: 16384 entradas contra 324 arestas. Sem pré-processamento, trocar uv exige ω(H) |
| 2026-10-29 | `relatorio-2026-10-29.md` l. 156 | A frase-mãe: "o custo mora na conversão" |
| 2026-10-29 | `relatorio-2026-10-29.md` l. 274 | Número de camada: montá-lo em tempo polinomial resolveria P vs NP |
| 2026-11-03 | [[research/labs/clique-maximo-espacos/pecas-operacoes-2026-11-03.md]] l. 99 | A única peça que dá ω sozinha é o clique maximal, e ela é o próprio problema |
| 2026-11-08 | [[research/labs/clique-maximo-espacos/remocao-ordem-2026-11-08.md]] l. 172 | O primeiro número por aresta (§3d, B e C) é exato, mas não desce do teto 2^n |
| 2026-11-30 | [[research/labs/clique-maximo-espacos/estado-do-lab-2026-11-30.md]] l. 138 | O número por aresta é exato, mas devolve o mesmo problema |
| 2026-12-01 | [[research/labs/clique-maximo-espacos/aresta-cliques-maximais-2026-12-01.md]] l. 97 | Um primo por maximal: "é o mesmo muro", 3^(n/3) |
| 2026-12-01 | [[research/labs/clique-maximo-espacos/aresta-numero-posicional-2026-12-01.md]] l. 98 | O número cabe em poucos bits, mas calculá-lo é contar cliques (#P) |

## 2. O tamanho da camada ou da lista

| data | onde | como apareceu |
|---|---|---|
| 2026-10-29 | [[research/labs/clique-maximo-espacos/arestas-ausentes-2026-10-29.md]] l. 64 | Escolher os primos é a cobertura mínima de vértices; testar os divisores custa 2^n, 1073741824 em n = 30 |
| 2026-11-02 | [[research/labs/clique-maximo-espacos/camada-de-bits-2026-11-02.md]] l. 170 e l. 893 | Nenhum identificador tira a camada da barreira de C(n,k) luzes |
| 2026-11-03 | [[research/labs/clique-maximo-espacos/quatro-cliques-2026-11-03.md]] l. 913 | A subida da fita passa por C(n, n/2) peças |
| 2026-11-08 | [[research/labs/clique-maximo-espacos/numero-por-aresta-diagrama-2026-11-08.md]] l. 48 | A fusão de estados fica em até n·2^(n/2) estados |
| 2026-11-28 | [[research/labs/clique-maximo-espacos/pascal-porcentagem-2026-11-28.md]] l. 1162 | Barreira da LISTA: quem faz as mesmas consultas paga consultas mais saída |

## 3. O argumento direto: uma regra exata e polinomial provaria P = NP

| data | onde | como apareceu |
|---|---|---|
| 2026-11-03 | `quatro-cliques-2026-11-03.md` l. 916 | "Polinomial" só se afirma por prova, não por medida em n pequeno |
| 2026-11-04 | [[research/labs/clique-maximo-espacos/exemplo-6v-2026-11-04.md]] l. 60 | Toda ideia tem de quebrar em alguma família |
| 2026-11-04 | [[research/labs/clique-maximo-espacos/algoritmo-em-construcao.md]] l. 105 | A parte 2 só será polinomial no pior caso com uma prova |
| 2026-11-28 | `pascal-porcentagem-2026-11-28.md` l. 225 | Uma passada exata por aresta provaria P = NP |

## 4. Fatorar ajuda, mas o que não tem forma não fatora

| data | onde | como apareceu |
|---|---|---|
| 2026-11-10 | [[research/labs/clique-maximo-espacos/forma-das-ausentes/forma-das-ausentes-2026-11-10.md]] l. 335 | Shrikhande e torre 4×4 têm os mesmos traços tr(A^k), mas ω = 3 contra 4 (C-112) |
| 2026-11-10 | [[research/labs/clique-maximo-espacos/estado-do-lab-2026-11-10.md]] l. 117 | "A parede é o grafo aleatório sem forma" |
| 2026-11-23 | [[research/labs/clique-maximo-espacos/gabarito-pcx107-2026-11-23.md]] l. 97 | Nenhum ganho novo sobre a parede |
| 2026-11-24 | [[research/labs/clique-maximo-espacos/estado-do-lab-2026-11-24.md]] l. 89 | Trocar a semente achou grafos 6,228 vezes piores: o conjunto de teste não contém o pior caso |
| 2026-11-24 | [[research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md]] l. 96 | O artigo de fora bate na mesma parede |
| 2026-11-30 | [[research/labs/clique-maximo-espacos/modelo2-coprimos-2026-11-30.md]] l. 170 | Todo grafo admite o modelo 2, então o pior caso não ganha nada |
| 2026-11-30 | [[research/labs/clique-maximo-espacos/primo-por-aresta-quadrados-2026-11-30.md]] l. 100 | O máximo de quadrados com k fixo é o subgrafo mais denso |
| 2026-11-30 | [[research/labs/clique-maximo-espacos/cromatico-whitney-2026-11-30.md]] l. 72 | O cromático fatora por blocos, mas é #P-difícil |
| 2026-11-30 | [[research/labs/clique-maximo-espacos/matriz-arvore-2026-11-30.md]] l. 57 | Um determinante para os cliques exigiria VP = VNP |
| 2026-11-30 | [[research/labs/clique-maximo-espacos/aglomerados-log-2026-11-30.md]] l. 72 | O log tem sinal garantido, mas um número exponencial de termos |
| 2026-11-30 | `estado-do-lab-2026-11-30.md` l. 142 | "A parede é sempre a mesma" |
| 2026-12-01 | [[research/labs/clique-maximo-espacos/de-para-grafo-modelo2-2026-12-01.md]] l. 107 | A paridade quebra na codificação compacta, que é NP-difícil |
| 2026-12-01 | [[research/labs/clique-maximo-espacos/possibilidades-paridade-2026-12-01.md]] l. 93 | A cobertura mínima é NP-difícil de achar |
| 2026-12-01 | [[research/labs/clique-maximo-espacos/aresta-fatores-modulares-2026-12-01.md]] l. 120 | O MM + x + y é primo, com 3^t maximais |
| 2026-12-01 | [[research/labs/clique-maximo-espacos/aresta-produto-correcoes-2026-12-01.md]] l. 71 | Nenhuma forma pequena, barata e universal, a não ser que P = NP |
| 2026-12-01 | [[research/labs/clique-maximo-espacos/excecoes-otimo-2026-12-01.md]] l. 76 | O pior caso precisaria de muitos maximais e muitas exceções ao mesmo tempo |
| 2026-12-01 | [[research/labs/clique-maximo-espacos/aresta-numero-fatorado-2026-12-01.md]] l. 101 | Achar as exceções; o guloso falha acima de cerca de 2t quebradores |

## Leitura

1. `[juízo]` **É uma barreira só, vista de quatro lados.** A dificuldade não some, muda de lugar:
   - para a conversão entre representações;
   - para o tamanho da camada;
   - para a parte do grafo sem forma;
   - e, na série de 2026-12-01, para a escolha das exceções.
2. **A pergunta do lab já mudou uma vez por causa disso.** `estado-do-lab-2026-11-30.md` (l. 142) trocou "qual
   codificação é mais esperta" por "que estrutura um método vê". A série de 2026-12-01 seguiu essa troca.
3. `[juízo]` **A série de 2026-12-01 deixou uma peça que as outras não tinham.** É a cota S(X) ≤ c(G) + O(n²)·c(G[X])
   de `aresta-numero-fatorado-2026-12-01.md`, com prova curta ainda não revisada. Por ela, a forma fatorada nunca custa
   muito mais que contar cliques.
   - Então o aberto deixa de ser a representação e passa a ser **achar o X**.
   - Esse ponto tem nome (distância de vértices até uma classe fácil), tem adversário medido (r acima de cerca de 2t
     quebradores) e tem literatura própria de parametrização `[NÃO LIDO — de memória]`.
4. **Uso desta nota:** antes de abrir uma linha nova, perguntar de que lado ela empurra a barreira. Se a resposta for
   "para a conversão" ou "para o tamanho da lista", o lab já sabe onde ela para.
