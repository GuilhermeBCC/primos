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
Referência independente (`BK=1 timeout 900 node experimentos/cadeia-omega.js grotzsch`): o Bron-Kerbosch deu ω = 12 na
junção pura de 6 Grötzsch, com 87578947 chamadas e 79865 ms. Nos outros três grafos ele não terminou dentro dos
900 s.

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

## 4. O conceito do artigo da ETH: o custo de um corte é o posto (2026-11-10)

Pedido do Guilherme: "se P = NP … o limite para ser rápido pode estar muito alto; é bom você ler lá [o artigo da
Anthropic sobre a ETH], deve ter uma pista". O artigo é o de
[[research/labs/clique-maximo-espacos/eth-tensores-2026-11-08.md]]. Antes só tinham sido lidas as pp. 1–10.

**Leitura** [LIDO — pp. 10–22: fim do §2.5, §2.6, §2.7, §3 (Def. 1–4, Lema 1), §4 (Lema 2), §5 (Prop. 3), §6,
§7 (Cor. 5–7), §8 (Algoritmo 1); apêndices não lidos].
- **Def. 1 (p. 14):** uma função dos dois lados de um corte "passa por c bits" quando a matriz dela tem posto
  ≤ 2^c. O custo de cortar é o log do **posto**, não o nº de ligações que cruzam.
- **§2.5 e Lema 2:** cada retângulo (as duas diagonais, o nosso C4) vira soma de termos. Em cada termo se escolhe
  juntar linhas ou colunas, o que for mais barato. Com blocos de 3 bits, o custo cai de 12 para 11 a cada bloco
  (ρ = 11/12). A p. 17 diz que com blocos de 2 bits (quatro quadrados) não há ganho, o que bate com o §3b de
  eth-tensores.
- **§2.6 e Lema 1:** agrupa os nós em K grupos equilibrados antes de recursar.
- **§5 e §8:** recursão em grade com profundidade fixa, e o expoente vai a 0. O resultado é 2^o(n), **não
  polinomial**.
- **Cor. 7 (p. 21):** clique e conjunto independente em O(2^δn) para todo δ > 0. Para decidir, por redução a 3-SAT
  (Impagliazzo–Paturi–Zane); para contar por tamanho, por um circuito que testa |S| = s.

**O conceito, no nosso problema** [juizo, com prova curta]. Parta G em A e B. Para X clique de A e Y clique de B,
X ∪ Y é clique se e só se Y ⊆ CN(X) ∩ B (CN = vizinhança comum). Duas linhas X e X' da matriz são iguais se e só se
CN(X) ∩ B = CN(X') ∩ B. Volta: se os conjuntos diferem num b, Y = {b} separa as linhas. Então o nº de linhas
distintas é o nº de **vizinhanças comuns distintas que atravessam o corte**. É a mesma vizinhança comum do número da
aresta, agora como medida de custo.

**Teste 1: posto do corte do meio** (`node experimentos/posto-do-corte.js "16:0.5:2;20:0.5:2;24:0.5:2;28:0.5:2;16:0.8:2;20:0.8:2;24:0.8:1;16:0.9:2;20:0.9:2"`, log2):

| n | p | cliques de A | linhas distintas | posto | ausentes cruzando | largura (§2) |
|---|---|--:|--:|--:|--:|--:|
| 16 | 0,5 | 4,9 | 4,4 | 4,2 | 31 | 8 |
| 20 | 0,5 | 5,6 | 4,9 | 4,6 | 48 | 11 |
| 24 | 0,5 | 6,5 | 5,7 | 5,4 | 71 | 13 |
| 28 | 0,5 | 7,0 | 5,7 | 5,6 | 100 | 18 |
| 28 | 0,5 | 7,2 | 6,2 | 5,8 | 89 | 19 |
| 20 | 0,8 | 7,1 | 6,1 | 6,0 | 23 | 6 |
| 20 | 0,9 | 8,5 | 4,5 | 4,5 | 11 | 2 |

Em p = 0,5 o posto (log2 de 4,2 a 5,8) fica muito abaixo da largura (8 a 19). **A largura mede mal o custo em
grafo aleatório esparso em cliques.**

**Teste 2: busca que junta estados com a mesma vizinhança comum** (`node experimentos/memo-vizinhanca.js "20:0.5:5;30:0.5:5;40:0.5:5;50:0.5:5;60:0.5:3;20:0.9:5;30:0.9:5;40:0.9:3;50:0.9:2" 3e6`).
ω(P) = máx(ω(P − v), 1 + ω(P ∩ N(v))), com memória na chave P (= CN(X) ∩ resto). Os ω com e sem memória bateram
(nenhuma linha `ERRO`).

| n | p | log2 estados com memória | log2 chamadas sem memória |
|---|---|--:|--:|
| 20 | 0,5 | 6,73 | 9,29 |
| 40 | 0,5 | 9,94 | 12,74 |
| 60 | 0,5 | 12,25 | 15,37 |
| 20 | 0,9 | 7,41 | 15,70 |
| 30 | 0,9 | 10,67 | 21,05 |
| 40 | 0,9 | 13,68 | estourou 3e6 |
| 50 | 0,9 | 16,28 | estourou 3e6 |

Ritmo por vértice (`node -e` sobre a tabela: `memo p=.9 por vertice 20->50: 0.296 | memo p=.5 20->60: 0.138 | sem
memo p=.9 20->30: 0.535 | memo p=.9 20->30: 0.326`):
- Juntar estados **baixa o expoente**: em p = 0,9, de 0,535 para 0,326 por vértice (n = 20 → 30). Não é só uma
  constante, ao contrário da cadeia do §3.
- Mas continua exponencial: 0,296 por vértice de 20 a 50 em p = 0,9.

**Leitura.**
- [juizo] O artigo dá a régua certa: o custo é o nº de estados que o futuro consegue distinguir (posto), e no
  clique esse nº é o de vizinhanças comuns distintas. É a primeira medida deste lab cujo expoente cai em grafo
  aleatório denso.
- [relato, NÃO LIDO] Busca com memória sobre subgrafos induzidos é conhecida (algoritmos exatos de conjunto
  independente, linha de Robson). Medidas por "linhas distintas" de um corte são a largura booleana / largura de
  posto. Não reivindicar.
- [hipotese] O passo seguinte do artigo, aplicado aqui: em vez de juntar só estados **iguais**, juntar estados cuja
  diferença cabe em poucos termos com sinal (o retângulo vira soma de 2). Isso baixaria o posto abaixo do nº de
  linhas distintas. A tabela 1 já mostra posto < linhas distintas em quase toda linha, então há folga para isso.
- O artigo chega a 2^o(n), não a polinomial, e só ganha da força bruta acima de n ≈ 10^10000 (p. 2, lido em
  eth-tensores). Polinomial pediria posto polinomial em todo corte de todo grafo, o que nenhum teste aqui mostrou.

## 5. Juntar estados "parecidos" com sinal: quanta folga existe (2026-11-10)

Pedido do Guilherme ("Sim, testa"), seguindo a hipótese do §4.

**A conta.** Para contar cliques por tamanho numa ordem fixa, o estado no corte i é S = CN(X) ∩ F (F = o que falta).
A contagem é linear nos estados. Então eles podem ser trocados por uma **base com sinal** do espaço das linhas
M_i[S, Y] = [Y ⊆ S], com Y clique de G[F]. O tamanho dessa base é o posto de M_i, e é o mínimo que **qualquer**
combinação com sinal alcança num corte fixo (Def. 1 do artigo). A folga é estados distintos ÷ posto: é o máximo que
"juntar parecidos" pode ganhar sobre "juntar iguais" (§4, teste 2), nessa ordem.

**Teste** (`node experimentos/posto-ao-longo.js "12:0.5:5;16:0.5:5;20:0.5:4;24:0.5:3;12:0.8:5;16:0.8:4;20:0.8:2;12:0.9:5;16:0.9:4;20:0.9:2"`;
ordem natural e ordem de grau crescente; médias):

| n | p | ordem | log2 máx estados | log2 máx posto | soma estados | soma posto | folga da soma |
|---|---|---|--:|--:|--:|--:|--:|
| 16 | 0,5 | natural | 4,28 | 3,92 | 148 | 124 | 1,197 |
| 20 | 0,5 | natural | 5,02 | 4,59 | 302 | 232 | 1,301 |
| 24 | 0,5 | natural | 5,59 | 5,18 | 538 | 402 | 1,337 |
| 24 | 0,5 | grau crescente | 5,46 | 5,25 | 450 | 402 | 1,120 |
| 20 | 0,8 | natural | 5,66 | 5,43 | 429 | 374 | 1,147 |
| 20 | 0,8 | grau crescente | 5,47 | 5,35 | 359 | 351 | 1,023 |
| 16 | 0,9 | natural | 4,01 | 3,60 | 107 | 91 | 1,182 |
| 16 | 0,9 | grau crescente | 3,44 | 3,44 | 72 | 72 | 1,000 |
| 20 | 0,9 | natural | 5,49 | 5,36 | 398 | 338 | 1,179 |
| 20 | 0,9 | grau crescente | 6,04 | 5,88 | 382 | 364 | 1,049 |

**Leitura.**
- **Folga pequena.** No pior corte, o posto fica no máximo 0,43 bit abaixo dos estados distintos (n = 20, p = 0,5,
  natural: 5,02 contra 4,59; `node -e` sobre as 20 linhas da saída: `maior diferenca log2 (estados - posto): 0.43`). Na soma, a folga é no máximo 1,337 vezes.
- **Ela é quase toda da ordem.** Com grau crescente, a folga cai para 1,000 a 1,120, e a soma de estados fica
  perto da soma de posto da ordem natural (n = 24, p = 0,5: 450 contra 402).
- [juizo] Num corte fixo, juntar parecidos com sinal ganha no máximo uma constante pequena sobre juntar iguais.
  **Não muda o expoente.** A hipótese do §4 cai nesta forma.
- [juizo] O que o artigo faz é outra coisa: ele **muda a rede**. Troca cada retângulo por uma soma de muitos termos,
  e cada termo tem cortes diferentes (linhas ou colunas, o que for mais barato). O posto de um corte fixo é uma cota
  para uma ordem fixa, não para essa troca. Testar o truque de verdade pede blocos de 3 bits (p. 17), ou seja,
  agrupar vértices de 3 em 3, e um ganho de 12 para 11 por bloco a cada nível. É assintótico: o próprio artigo só
  ganha da força bruta acima de n ≈ 10^10000.
- Não testado: n > 24 (a enumeração dos cliques do prefixo cresce), outras ordens e grafos não aleatórios.

## 6. Claims fora do lab: algum ajuda? (2026-11-10)

**Pedido do Guilherme.** Olhar os claims do projeto fora do lab e ver se algum ajuda no problema atual (expoente da
busca por ω no pior caso). Fonte: as 80 linhas `| C-` de [[fontes-legadas/brain/REGISTRY.md]], filtradas à mão
pelos títulos (`grep "^| C-" fontes-legadas/brain/REGISTRY.md`). Os que tocam grafos: C-021, C-074 a C-089,
C-095 a C-099, C-112. Os outros são de primos, curvas elípticas e crivos.

| claim | o que diz | serve aqui? |
|---|---|---|
| C-080 | C(G±e) = C(G) ± t²·C(G[N(u)∩N(v)]) | **É a mesma proposição do §1 de [[research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md]]**, registrada em 22/mai. Não é ferramenta nova; é precedência. O lab não a citava (`grep -rl "C-080" research/labs/clique-maximo-espacos` vazio antes desta seção). |
| C-112 | SRGs cospectrais com os mesmos parâmetros não se separam por nenhum nível 𝒫_k, e 𝒫_k ≡ f(A,…,A^k) (C-097) | **Sim, como barreira.** Ver abaixo. |
| C-076 | ω(P_p) em O(p^1.88), condicional | Não. A condição esconde ω(P_p) = O(log p) (dossiê de C-076, entrada 6 do log, OP-178), e C-081 não regenera (OP-105). Só Paley. |
| C-077, C-082, C-083, C-085 | poda e variância do excesso em Paley | Não para o pior caso: medidos só em Paley (C-077 só em P₁₇). |
| C-095 a C-099, C-088, C-089, C-096 | invariantes para isomorfismo | Não decidem ω; servem para separar grafos. |
| C-021, C-078, C-079 | analogias e padrões em Paley | Não. |

**A barreira de C-112, conferida.** `node experimentos/torre-shrikhande.js`:

| grafo | graus | tr(A^k), k = 2..6 | cliques por tamanho | ω |
|---|---|---|---|---|
| Shrikhande | 6 | 96 192 1536 7680 47616 | 1 16 48 32 | 3 |
| torre 4×4 | 6 | 96 192 1536 7680 47616 | 1 16 48 32 8 | 4 |

Os dois têm os mesmos passeios fechados até k = 6 e ω diferente.

- [juizo] **Lição para a cadeia:** nenhum número feito só de passeios (A, A², …, espectro) decide ω. Contar
  passeios é polinomial, então essa porta está fechada por exemplo, não por teorema geral. Os nossos números (estados
  CN(X)∩resto, polinômio de cliques, posto do corte) não são feitos de passeios: eles veem quem está junto de quem,
  e por isso separam os dois (8 cliques de tamanho 4 contra 0).
- Nenhum claim fora do lab dá um corte ou uma ordem que baixe o expoente medido nos §4 e §5.

## 7. O termo de buracos: um piso novo, e onde ele também falha (2026-11-10)

**Pedido do Guilherme.** Continuar a lista. O item 1 era provar "mínimo = M − α(Γ), ou + 1". O §5l de
[[research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md]] já tinha derrubado o "+ 1": dois C5
com uma aresta comum dão diferença 2. Faltava a forma do "termo de buracos". Esta seção fica aqui, e não na nota da
aresta, porque outra sessão está escrevendo lá (§5t).

**O objeto.** O hipergrafo dos buracos, H(G):
- os pontos de H(G) são as não-arestas de G;
- cada conjunto S que induz um ciclo de 4 ou mais vértices em G gera uma hiperaresta: as não-arestas de G dentro
  de S;
- τ(H) é o menor conjunto de não-arestas que toca todas as hiperarestas.

Um C4 dá uma hiperaresta de 2 pontos (as duas diagonais), que é uma aresta de Γ. Então τ(H) ≥ M − α(Γ). O piso
novo nunca é pior que o antigo.

**Proposição (provada).** Em qualquer ordem, as ruins tocam toda hiperaresta. Logo o mínimo de ruins é ≥ τ(H).

*Prova.*
1. Fixe uma ordem de K_n até G e um S que induz um buraco.
2. Olhe só os pares dentro de S. Na hora de tirar e ⊂ S, a vizinhança comum de e no grafo restrito é CN_h(e) ∩ S.
   Se CN_h(e) é clique, o pedaço dela também é. Então um par bom na ordem de G é bom na ordem restrita. É o mesmo
   passo do (≥) do §5m.
3. A ordem restrita vai de K_S até G[S], que é um ciclo de 4 ou mais vértices, e um ciclo assim não é cordal. Pelo
   "só se" do §5l, ela tem pelo menos uma ruim.
4. Essa ruim é ruim também na ordem de G (passo 2), e é uma não-aresta de G dentro de S. ∎

**Teste da igualdade** (`experimentos/aresta-transversal.js`, que compara com `minRuins` de `aresta-passo-k4.js`):

| comando | grafos | mínimo = τ(H) | mínimo = M − α(Γ) | τ > mínimo |
|---|--:|--:|--:|--:|
| `node experimentos/aresta-transversal.js todos 6` (n = 4, 5, 6, todos) | 64 + 1024 + 32768 | 64 + 1024 + 32768 | 64 + 1012 + 31664 | 0 |
| `amostra "7:3000:18;…"`, n = 7, M ≤ 18 | 2999 | 2999 | 2786 | 0 |
| mesma rodada, n = 8, M ≤ 16 | 2506 | 2506 | 2300 | 0 |
| mesma rodada, n = 9, M ≤ 16 | 315 | **314** | 296 | 0 |

`τ > mínimo` em 0 é a conferência da proposição.

**Grafos nomeados** (`TEMPO_MS=60000 node experimentos/aresta-transversal.js nomeados`; quando a busca para no
prazo, o intervalo usa τ como piso):

| grafo | n | M | buracos | M − α(Γ) | τ(H) | mínimo |
|---|--:|--:|--:|--:|--:|--:|
| C5, C6, C7, C8 | 5–8 | 5, 9, 14, 20 | 1 | 0 | 1 | 1 |
| dois C5 com aresta comum | 8 | 19 | 2 | 0 | 2 | 2 |
| dois C5 com vértice comum | 9 | 26 | 2 | 0 | 2 | 2 (fecha pelo τ) |
| dois C5 disjuntos | 10 | 35 | 2 | 0 | 2 | 2 (fecha pelo τ) |
| C5 + C6 com vértice comum | 10 | 34 | 2 | 0 | 2 | **2 (fecha pelo τ; no §5l era "entre 0 e 2")** |
| junção de 2 C5 | 10 | 10 | 27 | 5 | 6 | 6 |
| K_{2,3} | 5 | 4 | 3 | 1 | 1 | 1 |
| roda W6 | 7 | 9 | 1 | 0 | 1 | 1 |
| prisma C3 × K2 | 6 | 6 | 3 | 3 | 3 | 3 |
| Petersen | 10 | 30 | 22 | 0 | 6 | entre 6 e 7 |
| **crítico 8** | 8 | 10 | 9 | 2 | **2** | **3** |

Tudo o que o §5l deixou explicado por "buracos" fecha com τ: os ciclos, os dois C5 em três posições e a junção. O
d_del do §5l (menor número de arestas de G a apagar para G ficar cordal) caía no K_{2,3}; o τ não cai.

**Onde o τ falha.** A amostra de n = 9 achou `[320,488,344,326,484,402,159,114,63]`, com τ 2 e mínimo 3. Tirando o
vértice 0, sobra o "crítico 8": `[244,172,163,242,201,79,57,31]` (listas de adjacência em bits). Não-arestas:
0-1 0-3 1-4 1-6 2-3 2-4 2-6 4-5 5-7 6-7. Ele tem 9 buracos e mínimo 3, e cada subgrafo com 7 vértices tem mínimo 1
ou 2. É uma obstrução **crítica**: nenhum pedaço menor mostra a falta. Basta conferir os 8 subgrafos de 7 vértices,
porque o mínimo de um subgrafo induzido nunca passa o do grafo (restrição, passo 2 da prova acima). Comando da análise:
`node aresta-transversal.js nomeados "critico 8"` (`piso M-alfa 2 | tau(H) 2 | minimo 3`).

**Leitura.**
- [juizo] O τ dos buracos é o piso mais forte entre os que o lab comparou (M − α(Γ) e d_del): provado, ≥ M − α(Γ),
  exato em todos os grafos até 6 vértices e nas amostras de 7 e 8. As amostras são filtradas por M ≤ 18 e
  M ≤ 16, então pendem para grafos densos.
- [hipotese] Por que falha no crítico 8: o τ olha só os buracos que **já estão** em G. Ao andar pela ordem, os
  passos ruins criam buracos novos no grafo do meio. Um termo exato teria de ver esses buracos do caminho.
- **A lei limpa não existe nesta forma.** "M − α(Γ)" cai no C5, "+ 1" cai em n = 8, e "τ dos buracos" cai em n = 8.
  Em todos os casos medidos a diferença entre o mínimo e o τ ficou em no máximo 1 (`maior min - tau 1` na amostra
  de n = 9).
- Não muda o pior caso [juizo]. O τ é um problema de cobertura num hipergrafo. Ele é do mesmo tipo que α(Γ), e
  contar buracos já custa 2^n aqui (o script varre todos os S).

**Item 4 da lista: mais sementes no piso do §5d.** `aresta-passo-k4-piso.js` ganhou "n:p:k", que roda as sementes
1..k. A semente 1 repete o número antigo (`G(200,0.5) … 6939 | 0.684`). Comando:
`node --max-old-space-size=8000 experimentos/aresta-passo-k4-piso.js medir "100:0.5:10;200:0.5:10;200:0.9:10"`,
resumido com `node -e`:

| grafo | sementes | piso de uma aresta /M: média (mín–máx) | piso k4 /M: média (mín–máx) |
|---|--:|--|--|
| G(100; 0,5) | 10 | 0.631 (0.619–0.638) | 0.261 (0.237–0.275) |
| G(200; 0,5) | 10 | 0.689 (0.684–0.693) | 0.379 (0.369–0.385) |
| G(200; 0,9) | 10 | 0.902 (0.898–0.905) | 0.805 (0.795–0.81) |

Os números de uma semente do §5d se confirmam. Em G(200; 0,5), a semente 1 foi a mais baixa das 10.

**O resto da lista.**
- Item 2 (só ω): já feito no §5r, no §5s, no §5t da nota da aresta e na cadeia do §3 daqui.
- Item 3 (prova da escada do K4): não atacado nesta rodada. Continua como hipótese em
  [[research/labs/clique-maximo-espacos/quatro-cliques-2026-11-03.md]].
- Item 5 (blocos de 2 ou 3 bits): descartado. Entrou em "Técnicas descartadas" do `lab.md`, com o §5 daqui e o §3b
  de `eth-tensores` como evidência.
