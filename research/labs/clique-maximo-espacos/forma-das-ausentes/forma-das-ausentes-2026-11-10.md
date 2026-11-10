---
id: research.labs.clique-maximo-espacos.forma-das-ausentes.forma-das-ausentes-2026-11-10
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-10
atualizado_em: 2026-11-10
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Forma das ausentes: descascar árvores e ciclos, depois largura de árvore

**Autor intelectual:** Guilherme Farias Lima. Pergunta dele: "e se resolver árvore ou ciclo antes, assim como os
grafos conectados". O agente (arquiteto, em chat) formulou os testes e mediu.

**Origem.** Estas duas seções eram o §5o e o §5p de [[research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md]]. Foram migradas para cá em 2026-11-10, a pedido do
Guilherme, porque conflitavam com o §5q daquele arquivo: o andador de fronteira, de outra sessão, faz a mesma
eliminação por largura com outro script (`../experimentos/aresta-pascal-ausentes.js`). Os dois scripts não foram
comparados linha a linha.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).
Script: `experimentos/ausentes-arvore.js` (nesta pasta). Os comandos abaixo rodam a partir desta pasta.

## 1. Descascar árvores e ciclos das ausentes antes (2026-11-10)

Pedido do Guilherme: "e se resolver árvore ou ciclo antes, assim como os grafos conectados". Responde ao furo do §5n de [[research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md]],
onde a regra explodia no complemento de um ciclo.

**A regra** (`experimentos/ausentes-arvore.js`). Trabalha em H, o grafo das arestas ausentes, porque C(G) = I(H),
o polinômio de conjuntos independentes de H. Cada vértice v leva um par (a_v, b_v): o fator com v fora e o fator com
v dentro. No começo, a_v = 1 e b_v = x.
- v sem vizinho em H: C ganha o fator (a_v + b_v), e v sai.
- v folha em H, com vizinho u: a_u ← a_u·(a_v + b_v) e b_u ← b_u·a_v, e v sai. Uma árvore some inteira assim.
- H partido em pedaços: produto dos pedaços (§5h de [[research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md]]).
- Nenhuma das três: ramifica no vértice de maior grau, a_v·I(H − v) + b_v·Π a_u·I(H − N[v]). Um ciclo vira caminho
  depois de uma ramificação, e o caminho some descascando.

**Conferência:** `node experimentos/ausentes-arvore.js conferir`: `grafos 2000 (n = 1 a 13) | descascando = forca
bruta em 2000`. As contagens de cliques das famílias batem com a tabela do §5n de [[research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md]] de [[research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md]] (C_34: `12752043`; C_41:
`370248451`; K_{2,…,2} n = 36: `387420489`; junção de 7 C5: `19487171`).

**Famílias** (`node experimentos/ausentes-arvore.js familias`; folhas = ramos da árvore de ramificação):

| família | n | folhas descascando | folhas sem descascar |
|---|--:|--:|--:|
| complemento de C_n (ausentes = ciclo) | 41 | 2 | 202195 |
| complemento de C_n | 60 | 2 | 42278516 (491829 ms) |
| complemento de C_n | 100 | 2 | não rodado |
| K_{2,…,2} (ausentes = emparelhamento) | 100 | 1 | não rodado |
| junção de t C5 (ausentes = t C5 soltos) | 100 | 40 | não rodado |
| complemento de árvore aleatória | 100 | 1 | não rodado |
| complemento de grade 2 × m (ausentes = escada) | 40 / 60 | 265 / 4410 | 6098 / 139373 |
| complemento de grade 4 × m | 40 / 60 | 151 / 1790 | 5957 / 138969 |

- **O furo do §5n de [[research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md]] fecha.** Complemento de ciclo: 2 folhas em qualquer n. Árvore: 1 folha. C5 soltos: 4 folhas por C5.
- **A escada ainda explode.** De 265 para 4410 folhas, de n = 40 para 60. Ela é quase uma árvore (largura de árvore
  2), mas não tem folha, e a ramificação pelo maior grau não aproveita isso.

**Aleatórios** (`node experimentos/ausentes-arvore.js aleatorios "26:0.5:20;26:0.9:20;40:0.9:10;60:0.9:5;40:0.95:10;80:0.95:5;40:0.5:5"`):

| n | p | ausentes (média) | folhas descascando (média / máx) | sem descascar (média) |
|---|---|--:|--:|--:|
| 26 | 0,5 | 161,8 | 48,8 / 54 | 193,7 |
| 26 | 0,9 | 31,5 | 6,8 / 17 | 127,2 |
| 40 | 0,9 | 73,3 | 57,1 / 101 | 1584,3 |
| 60 | 0,9 | 174,2 | 1847,8 / 2662 | não rodado |
| 40 | 0,95 | 40,0 | 7,4 / 17 | 350,8 |
| 80 | 0,95 | 155,2 | 2711,6 / 5622 | não rodado |
| 40 | 0,5 | 384,4 | 197,8 / 218 | 841,2 |

- Descascar sempre ajuda, de 4 vezes até mais de 20 vezes nas linhas medidas.
- Ainda cresce rápido quando H tem mais arestas do que vértices (n = 60, p = 0,9: 174 ausentes em 60 vértices). Aí
  H deixa de ser quase árvore, e sobra o caso geral.

**Leitura.**
- [juizo] A ideia funciona do jeito que o Guilherme previu: árvore e ciclo nas ausentes viram caso fácil, como
  pedaços soltos. O que sobra é H com muitos ciclos entrelaçados.
- [relato, de memória, NÃO LIDO] A generalização conhecida é programação dinâmica por largura de árvore: custo
  ~2^(largura) · n. Ela resolveria a escada em tempo linear. É clássica, não reivindicar. O descascar de folhas é
  o caso largura 1.
- [relato, conhecido, NÃO LIDO] Pior caso: H aleatório tem largura de árvore linear em n, então isso não muda o pior
  caso.

## 2. Largura de árvore nas ausentes: a escada cai (2026-11-10)

Pedido do Guilherme ("Sim, testa"), seguindo o §1.

**A regra** (`experimentos/ausentes-arvore.js`, modo `largura`). É eliminação de variáveis em H, as ausentes. Cada
aresta de H proíbe as duas pontas dentro; cada vértice pesa 1 (fora) ou x (dentro). Os vértices saem na ordem de
menor grau. Cada saída junta as tabelas que contêm o vértice e soma as duas opções. O custo de um passo é perto de
2^(largura). A "largura" medida é a da ordem gulosa, que é **cota superior** da largura de árvore verdadeira.
O descascar do §1 é o caso de largura 1.

**Conferência:** `node experimentos/ausentes-arvore.js largura "..."`. Saída: `largura = forca bruta em 2000 de 2000
(n = 1 a 13)`. Nas famílias com n ≤ 60, o polinômio é igual ao do descascar (`true` em todas as linhas).

**Famílias** (mesmo comando):

| família | n | largura | ms |
|---|--:|--:|--:|
| complemento de C_n | 100 | 2 | 4 |
| junção de 20 C5 | 100 | 2 | 3 |
| complemento de escada 2 × m | 60 / 100 / 200 | 2 / 2 / 2 | 1 / 3 / 11 |
| complemento de grade 4 × m | 60 / 100 | 4 / 4 | 2 / 4 |

A escada, que no §1 ia de 265 para 4410 folhas, agora roda em n = 200 em `11` ms.

**Aleatórios** (`node experimentos/ausentes-arvore.js largura "26:0.5:20;40:0.9:10;60:0.9:5;80:0.95:5;100:0.95:5;100:0.97:5;40:0.5:5"`;
o limite é largura 20, e acima disso conta como 21 e não calcula):

| n | p | largura média / máx | ms médio |
|---|---|---|--:|
| 26 | 0,5 | 16,5 / 18 | 793 |
| 40 | 0,9 | 8,5 / 11 | 5 |
| 60 | 0,9 | 20,4 / 21 (3 de 5 acima de 20) | 3918 |
| 80 | 0,95 | 16,0 / 20 | 3879 |
| 100 | 0,95 | 21,0 / 21 (5 de 5 acima de 20) | 2837 |
| 100 | 0,97 | 14,8 / 19 | 4613 |
| 40 | 0,5 | 21,0 / 21 (5 de 5 acima de 20) | 2473 |

**Leitura.**
- Toda família "fina" do repo cai: ciclo, árvore, C5 soltos, escada, grade de altura fixa. A largura não cresce
  com n, e o tempo fica linear.
- Em G(n, p) aleatório, a largura das ausentes cresce com n. Em p = 0,5 já passa de 20 com n = 40. Então o custo
  volta a ser exponencial, e o pior caso não muda.
- [relato, conhecido, NÃO LIDO] Contar conjuntos independentes por largura de árvore é técnica clássica, e achar
  a largura exata é NP-difícil. Não reivindicar. O que é do lab é a pergunta: em quais grafos as ausentes são
  finas. A resposta medida é: famílias estruturadas, sim; aleatórios, não.
