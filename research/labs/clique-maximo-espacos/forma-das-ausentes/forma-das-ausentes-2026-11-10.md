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

## 3. A cadeia inteira para ω: partir, descascar, largura, ramificar (2026-11-10)

Pedido do Guilherme: encadear "remover grafos não conectados → remover ciclos e árvores → achar o clique máximo",
e não aceitar NP-difícil como teto. Fica registrado [juizo] que a dificuldade de ω é teorema (Karp, 1972; [relato,
NÃO LIDO]). O que está aberto é P = NP. Então a régua desta seção é o **pior caso**: um passo só conta se encolhe
o crescimento em grafos sem estrutura, não só em famílias.

**A cadeia** (`experimentos/cadeia-omega.js`). ω(G) é o maior conjunto independente de peso máximo nas ausentes H,
com pesos começando em 1. Em cada conjunto vivo S:
1. G[S] partido → máximo das partes.
2. H[S] partido → soma das partes (P12 de `claims-certas-2026-11-03.md`).
3. Descascar H: vértice isolado soma o peso; folha v com vizinho u: se w_v ≥ w_u, pega v e tira u; senão
   w_u −= w_v e soma w_v. É a regra exata para conjunto independente de peso máximo.
4. Largura da ordem de menor grau ≤ K → eliminação máx-soma (a versão "maior" do §2).
5. Senão, ramifica no vértice de maior grau em H, máx(ω(S − v), w_v + ω(S − N_H[v])), e volta ao passo 1.

Não há cota de poda. Ela mede a estrutura (folhas = ramos), não um resolvedor afinado.

**Conferência:** `node experimentos/cadeia-omega.js conferir`: `grafos 1500 (n = 1 a 30, K = 0, 3, 8) | cadeia =
Bron-Kerbosch em 1500 de 1500`, sem linha de erro para K = 0 e 3.

**Aleatórios** (`node experimentos/cadeia-omega.js medir "20:0.5:10;30:0.5:10;40:0.5:10;50:0.5:5;60:0.5:5;30:0.9:10;40:0.9:10;50:0.9:10;60:0.9:5;70:0.9:5;80:0.9:3" 8`):

| n | p | log2(folhas) médio | folhas médias | chamadas BK médias | ms cadeia | ms BK |
|---|---|--:|--:|--:|--:|--:|
| 20 | 0,5 | 2,47 | 6,0 | 80,5 | 1 | 0 |
| 30 | 0,5 | 3,86 | 14,6 | 206,2 | 3 | 0 |
| 40 | 0,5 | 4,54 | 23,3 | 528,4 | 7 | 0 |
| 50 | 0,5 | 6,15 | 72,4 | 1060,0 | 20 | 1 |
| 60 | 0,5 | 7,36 | 164,8 | 2027,2 | 41 | 1 |
| 40 | 0,9 | 0,59 | 1,9 | 5030,0 | 1 | 5 |
| 50 | 0,9 | 2,69 | 7,8 | 25969,2 | 3 | 28 |
| 60 | 0,9 | 3,83 | 15,2 | 182159,6 | 6 | 221 |
| 70 | 0,9 | 6,64 | 112,6 | 518660,8 | 57 | 1579 |
| 80 | 0,9 | 8,61 | 403,7 | 3273847,3 | 228 | 10737 |

- Em p = 0,9 a cadeia abre muito menos ramos que o Bron-Kerbosch: em n = 80, 403,7 contra 3273847,3 chamadas, e
  228 ms contra 10737 ms.
- **Mas ela continua exponencial.** log2(folhas) sobe sem parar. Em p = 0,9, de n = 60 a 80, sobe 4,78 em 20
  vértices; o Bron-Kerbosch, de 17,47 para 21,64 em log2, sobe 4,17 (`node -e` sobre os valores da tabela: `cadeia 60->80: 4.78 | BK log2: 17.47 21.64 sobe 4.17`). O expoente é parecido; o
  ganho é de constante.
- Em p = 0,5, o Bron-Kerbosch é mais rápido em ms, porque tem poda e a cadeia não.

**Famílias que o repo marcava como abertas** (`node experimentos/cadeia-omega.js familias 8` e `... grotzsch`):

| grafo | n | ω | folhas (K = 8) | ms | antes |
|---|--:|--:|--:|--:|---|
| junção de 5 C5 menos 10 cruzadas (M14) | 25 | 10 | 1 | 1 | teto theta não provou |
| junção de 12 C5 menos 24 cruzadas | 60 | 24 | 1 | 1 | BK: 14374279 chamadas, 11878 ms |
| junção de 20 C5 menos 100 cruzadas | 100 | 40 | 88 | 96 | não rodado |
| junção pura de 7 Grötzsch (M44) | 77 | 14 | 7 | 4 | pedia nível ≥ 3 |
| junção de 9 Grötzsch sem 20 (M47) | 99 | 18 | 1 | 5 | nível 2: 2,45 h sem fechar |
| junção de 10 Grötzsch sem 20 (M47) | 110 | 20 | 1 | 5 | nível 2: 1,20 h sem fechar |

As construções de Grötzsch são as de `experimentos/nivel-tres.js` (mesmas funções e sementes). Com K = 0 (sem
eliminação, só partir, descascar e ramificar), o ω sai igual: 18 com 11442 folhas e 20 com 18539 folhas.

**Ressalva, que reduz o achado.** Tirar arestas nunca aumenta ω. Então a junção perturbada tem ω ≤ 2t (o ω da pura,
P12). O guloso do M47 já achava 2t. Logo ω = 18 e ω = 20 já se deduziam dessas duas observações, sem busca. O que
esta seção mostra de novo é que **o método** fecha essas famílias sozinho, em milissegundos, sem conhecer a regra.
O descascar não fechava.

**Leitura** [juizo].
- A cadeia resolve tudo que é "estruturado": junções, junções perturbadas, ausentes finas.
- O núcleo duro é o grafo sem estrutura (G(n, p)), e lá o crescimento continua exponencial, com expoente
  parecido com o do Bron-Kerbosch. Nenhum dos passos 1–4 mexe nesse expoente.
- Para atacar o expoente, o próximo passo tem de ser uma regra nova que encolha G(n, p). Partir, descascar e largura
  não encolhem G(n, p), porque G(n, p) não tem parte, folha nem largura pequena.
