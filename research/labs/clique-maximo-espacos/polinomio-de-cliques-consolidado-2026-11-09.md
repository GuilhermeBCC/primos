---
id: research.labs.clique-maximo-espacos.polinomio-de-cliques-consolidado-2026-11-09
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-09
atualizado_em: 2026-11-09
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Grafo ↔ polinômio de cliques: consolidado de 2026-11-09

**Autor intelectual:** Guilherme Farias Lima. As ideias dele, nesta ordem, foram: a fita binária de cliques arrumada
como a linha de Pascal; tirar arestas; "dá para representar qualquer grafo como polinômio?"; "isomorfos têm o mesmo
polinômio?"; os limites; quanto de polinômios se aplica a grafos; e a volta, do polinômio para o grafo. O agente
(arquiteto, em chat) escreveu os scripts, rodou, deduziu as provas curtas e buscou a literatura.

**Estado:** exploratório. Só o §6n, o §6o e o fim do §6m têm parecer (RC-T-284 e RC-T-285, tarefas T-284 e T-285);
o resto não tem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5). Nada
aqui é afirmação canônica.

**De onde vem.** Este documento junta, num lugar só, o que está espalhado em
[[research/labs/clique-maximo-espacos/fita-pascal-remocao-2026-11-09.md]] (§1 a §9d). Cada número abaixo cita o
script e a seção de origem, onde estão a saída completa e os detalhes. O §6 deste documento é novo: o mapeamento
da volta (`OP-972`).

**Notação.** G tem n vértices. P(G) = P(x) = Σ_{cliques C, com a vazia} x^|C|, o *polinômio de cliques*. Ele é o
*polinômio de independência* do complemento de G, então a literatura de "independence polynomial" vale aqui
inteira. N(T) = vizinhos comuns de todos os vértices de T.

---

## 1. A fita de Pascal e a remoção de arestas (provado)

Fonte: `experimentos/fita-pascal-remocao.js`; detalhes no §1–§4 da nota de origem.

- **Fita:** 2^n bits, um por conjunto de vértices, em camadas de tamanho k (as C(n,k) posições da linha de Pascal).
  Bit 1 = o conjunto é clique. K_n: tudo 1.
- **Uma aresta uv sai:** os bits que viram 0 são exatamente os conjuntos que contêm u e v. Eles formam uma cópia da
  fita de K_{n−2}. Polinômio: (1+x)^n − x²(1+x)^(n−2) = (1+2x)(1+x)^(n−2).
- **Duas arestas:**
  - se não se tocam, (1+2x)²(1+x)^(n−4);
  - se se tocam, (1+3x+x²)(1+x)^(n−3).
  - Conferido em todos os pares até n=10.
- **Regra geral** (caso K_n da identidade do lab, `aresta-pascal-vizinhanca-2026-11-08.md` §1):
  P(G) − P(G − uv) = x²·P(G[N(u)∩N(v)]).

## 2. Qualquer grafo é um polinômio (provado)

Fonte: `experimentos/polinomio-por-vertice.js`; nota de origem §5.

- Com **uma variável por vértice**, P_G = Σ_{cliques} ∏_{i∈C} x_i. Ele devolve o grafo: os monômios de grau 2 são as
  arestas.
- **Fatoração:** P_G é o produto dos P dos pedaços conexos do grafo das arestas *ausentes* (o complemento).
  - Conferido em todos os 2131019 grafos rotulados até n=7.
  - Na literatura, a forma geral "irredutível ⇔ conexo" é Scott & Sokal, cond-mat/0309352, Prop. 2.30 [LIDO —
    resumo de busca].
- Com **uma variável só**, a informação some: o caminho P4 e a estrela K_{1,3} dão o mesmo 1+4x+3x².

## 3. O dicionário: álgebra de polinômios → grafo (provado, conferido)

Fonte: `node experimentos/polinomio-dicionario.js <pasta> 8`, todas as 13598 classes de isomorfismo com n = 1..8;
nota de origem §9a.

| no polinômio | no grafo | prova / conferência | literatura (§4) |
|---|---|---|---|
| P(1), grau, coef. de x e de x² | nº de cliques, ω, n, nº de arestas | definição; 0 falhas | — |
| P' | Σ_v P(N(v)) | caso k=1 abaixo; 0 falhas | Hoede & Li 1994 |
| P''/2 | Σ_{arestas uv} P(N(u)∩N(v)) | caso k=2; 0 falhas | arXiv:2205.08133, Teor. 3.4 |
| **P^(k)/k!, todo k** | **Σ_{k-cliques T} P(N(T))** | prova abaixo; 0 falhas em 54392 testes | **não achada** |
| P(−1) | 1 − χ (Euler) do complexo de cliques | prova abaixo; 0 falhas | conhecida |
| subtração | tirar uma aresta (§1) | provado | lab |
| produto | complemento desconexo | §2; volta: §6 | conhecida |
| só raízes reais | se o complemento não tem garra | 0 falhas em 1715; volta: §6 | Chudnovsky & Seymour 2007 [LIDO — resumo de busca] |
| raiz de menor módulo | real, negativa, única | 0 falhas em 13590 | Goldwurm & Santini 2000 [LIDO — resumo de busca]; real e de módulo mínimo: Csikvári 2013, Cor. 3.4 [LIDO — texto completo, §6n] |

*Prova da fórmula de todo k.* Uma clique S com s vértices contribui C(s,k)·x^(s−k) para P^(k)/k!. Do outro lado,
cada k-subconjunto T ⊆ S é uma k-clique, e S∖T é uma clique dentro de N(T). Por isso S aparece C(s,k) vezes, cada
uma com x^(s−k). ∎ Não pede conexo nem sem K5.

*Prova de P(−1).* P(−1) = Σ_k (−1)^k c_k = 1 − Σ_{k≥1} (−1)^(k−1) c_k = 1 − χ, porque uma clique de k vértices é uma
face de dimensão k−1. ∎

## 4. Literatura (busca de 2026-11-09, 6 consultas + leitura)

Detalhes e profundidade de cada leitura: nota de origem §7 e §9d.

- **Já publicado:**
  - P' — Hoede & Li 1994 [não lido; atribuído por arXiv:2205.08133, LIDO pelo HTML ar5iv §1–5].
  - P''/2 — arXiv:2205.08133, Teorema 3.4.
  - P(−1) — arXiv:1706.00863 e 2409.14576 [LIDO — resumo de busca].
  - Raízes reais sem garra; raiz de menor módulo [LIDO — resumo de busca] (o Cor. 3.4 de Csikvári, usado no §6n e
    no §6o, foi lido pelo corpo).
  - Invariantes I1/I2 fracamente distinguidores — Makowsky & Rakita 2019 [LIDO — pp. 1–6].
- **Não achado:**
  - A fórmula de todo k. arXiv:2205.08133 [LIDO — §4–5] tem só k=3, para G conexo e sem K5, e diz que não há
    fórmula para derivadas altas na literatura. Ela é a expansão de Taylor do polinômio multivariado e a busca foi
    curta: **vão de precedência, não novidade** (`OP-972`).
  - Os invariantes enraizados I8/I9 (`OP-971`).
- **A volta já é problema aberto conhecido:**
  - grafos com o mesmo polinômio ("independence equivalent / unique": arXiv:1810.05317, LIDO pelo HTML ar5iv §1–4);
  - raízes reais além de sem-garra [LIDO — resumo de busca].

## 5. Isomorfismo: a escada de polinômios (medido)

Fontes:
- `experimentos/polinomio-isomorfismo.js`, `i8-colisoes.c` (+ controle `i8-controle.js`), `i8-grafos-duros.js`;
- `i8-amostra.c`, `i8-exato.c`, `i8-confere-candidatos.js`, `i9-pares.js`;
- nota de origem §6, §8 e §9b.

Grafos isomorfos sempre dão o mesmo valor em todos estes polinômios. A pergunta é a volta: mesmo valor ⇒ isomorfos?

| polinômio | o que olha | primeiro par não isomorfo com valor igual |
|---|---|---|
| I1 = P(x) | cliques | n = 4 |
| I2 = I1 + complemento | cliques e conjuntos independentes | n = 5 |
| I3, I4, I5 | vizinhanças, pares | n = 6 |
| I7 = Σ_S x^|S| y^e(S) | todo subconjunto, com nº de arestas | n = 7 |
| I8 = I7 enraizado por vértice | de cada vértice | **n = 12** (ou 11: n=11 não foi varrido inteiro) |
| I9 = enraizado por par, com marca de aresta | de cada par | **nenhum** até n = 20 nas amostras |

- **I8:**
  - Separa todas as 12005168 classes de n=10 (crivo por hash com controle positivo).
  - Separa os grafos fortemente regulares testados (Chang × T(8), torre × Shrikhande, quadrados latinos de ordem 5).
  - **Refutado:** par 4-regular com n=12 (arestas no §8b da nota de origem). Os dois têm polinômio característico
    diferente, então não são isomorfos, sem depender de busca. Ao todo, 19 pares não isomorfos coletados.
- **I9:**
  - Separa os 19 pares que enganam o I8.
  - 0 empates não isomorfos em amostras regulares de n = 12 a 20 (tabela no §9b da nota de origem).
  - É evidência, não prova.
  - Os pares CFI (n ≥ 60) estão fora do alcance: o custo é n²·2^n.

---

## 6. A volta: o que o polinômio diz sobre o grafo (novo, `OP-972`)

Fonte: `node experimentos/polinomio-volta.js <pasta das classes> 8` (Node `v26.7.0`). Roda sobre as 13598 classes
de n = 1..8 geradas por `experimentos/gerar-classes.c`, em menos de 1 s.

Pergunta: dado só o polinômio, o que dá para saber do grafo? Uma propriedade é **recuperável** se todos os grafos
com o mesmo polinômio têm o mesmo valor dela.

### 6a. Tamanho das classes de equivalência (V2)

| polinômio | classes de grafos (n ≤ 8) | polinômios distintos | grafos únicos | maior classe |
|---|---|---|---|---|
| I1 = P(x) | 13598 | 714 | 213 | 345 |
| I7 | 13598 | 13138 | 12723 | 5 |

O I1 junta em média 19 grafos por polinômio. O I7 é quase injetivo até n=8.

### 6b. Mapa de propriedades (V1)

"SIM" = recuperável em todas as classes até n=8. "NÃO" = o script achou um par com o mesmo polinômio e valores
diferentes, e a coluna mostra o menor (arestas no formato `u-v`).

| propriedade | I1 = P(x) | I7 |
|---|---|---|
| nº de arestas, ω, nº de triângulos | SIM | SIM |
| só raízes reais | SIM | SIM |
| sequência de graus | NÃO, n=4: `1-2 0-3` × `1-3 2-3` | SIM |
| regular, grau máx./mín., vértices isolados | NÃO, n=4 | SIM |
| conexo, nº de componentes | NÃO, n=5: `1-3 2-3 0-4 2-4` × `1-3 2-3 1-4 2-4` | SIM até 8; **NÃO, n=9** (§6e) |
| floresta | NÃO, n=5 (mesmo par) | SIM até 8 |
| cordal | NÃO, n=5 (mesmo par) | SIM até 8; **NÃO, n=9** (§6e) |
| α (independência) | NÃO, n=4 | SIM |
| complemento conexo (não é join) | NÃO, n=4: P4 × K_{1,3} | SIM |
| bipartido | NÃO, n=5 | **NÃO, n=8**: `2-3 3-4 2-5 4-5 0-6 1-6 5-6 0-7 1-7 4-7` × `2-3 1-4 0-5 4-5 1-6 3-6 5-6 0-7 2-7 4-7` |
| χ (cromático) | NÃO, n=5 | **NÃO, n=7** (2 grafos com χ = 3 e 4) |
| diâmetro | NÃO, n=4 | **NÃO, n=7** |
| garra no complemento | NÃO, n=5 | **NÃO, n=7** |

**Leitura.**
- **I1 recupera só o que está escrito nos coeficientes:** m, ω e triângulos, e o que é função deles, como as raízes.
  Todas as outras propriedades da lista caem já em n = 4 ou 5. A volta do I1 é pobre por construção, porque P só
  conta cliques por tamanho.
- **I7 recupera muito mais, mas não tudo.** Bipartido, χ, diâmetro e garra no complemento caem em n = 7 ou 8.

**Por que I7 recupera algumas (provado):**
- *Sequência de graus.* Na camada |S| = n−1, tirar o vértice v deixa m − grau(v) arestas. Então o coeficiente de
  x^(n−1) y^(m−d) conta os vértices de grau d. ∎
- *α.* α = o maior k com coeficiente de x^k y^0 diferente de zero. ∎
- *O I7 do complemento é função do I7:* basta trocar y^e por y^(C(k,2)−e) em cada camada x^k. Por isso, tudo que o
  I7 recupera de G, ele também recupera do complemento. ∎
- *Conexo e cordal:* recuperáveis até n=8, mas **refutados em n=9** (§6e). Floresta: recuperável até n=8, sem
  prova e sem teste além disso.

### 6e. I7 não decide se o grafo é conexo (refutado, 2026-11-09)

Pedido do Guilherme: provar que I7 decide "conexo". Antes da prova, o teste foi estendido, e a hipótese caiu.

Fonte: `experimentos/i7-conexo.c` (compilado com `gcc -O2`). Para cada classe de n, ele:
- calcula a tabela I7 e o hash dela;
- ordena por hash;
- confere com a tabela exata todo grupo que mistura conexo e desconexo.

Hash diferente prova tabela diferente. Então nenhum par escapa: só os grupos mistos precisam da conferência exata.

| n | classes | conexas | grupos mistos | pares exatos conexo × desconexo |
|---|---|---|---|---|
| 5 | 34 | 21 | 0 | 0 |
| 6 | 156 | 112 | 0 | 0 |
| 7 | 1044 | 853 | 0 | 0 |
| 8 | 12346 | 11117 | 0 | 0 |
| 9 | 274668 | 261080 | 1 | **1** |
| 10 | 12005168 | 11716571 | 1 | **1** |

**Controles.**
- Modo `dup` em n=8: o arquivo é lido duas vezes, e os 24692 registros acham o gêmeo de hash igual.
- As contagens de conexas (11117, 261080, 11716571) são as conhecidas para n = 8, 9, 10. Isto é de memória: a
  OEIS A001349 não foi aberta nesta rodada.

**O par de n = 9.** Conferido por um segundo caminho: força bruta independente em `experimentos/i7-conexo-confere.js`.
Os dois grafos têm I7 igual e graus 1,2,2,2,2,2,2,2,3.

| grafo | arestas | o que é |
|---|---|---|
| A, desconexo | `3-4 3-5 4-5 1-6 2-6 0-7 1-8 2-8 7-8` | triângulo {3,4,5} ∪ quadrado 1-6-2-8 com cauda 8-7-0 |
| B, conexo | `2-3 4-5 1-6 5-6 0-7 4-7 1-8 2-8 3-8` | triângulo {2,3,8} com cauda 8-1-6-5-4-7-0 |

**O mesmo par refuta "cordal".** Lendo as arestas da tabela:
- A tem o quadrado induzido 1-6-2-8. As arestas 1-2 e 6-8 faltam, então A não é cordal.
- B é conexo, com 9 vértices e 9 arestas, então tem um ciclo só, o triângulo. Logo B é cordal. ∎

**O par de n = 10** tem a mesma forma: um triângulo mais um quadrado com árvores × um triângulo com árvore.
- desconexo: `2-3 4-5 4-6 5-6 1-7 3-8 7-8 0-9 2-9 8-9`
- conexo: `3-4 2-6 5-6 1-7 5-7 3-8 4-8 0-9 2-9 8-9`

**Não é uma família simples.** O palpite natural seria "girino T(3,L) × K3 ∪ T(4,L−4)", onde girino é um ciclo
com um caminho pendurado. Ele só dá I7 igual em L = 6, e falha para os outros L de 4 a 14 (`experimentos/i7-conexo-confere.js`).

**Leitura (juízo).** O I7 conta subconjuntos por tamanho e número de arestas. Por isso ele não distingue "o
triângulo está no mesmo pedaço que o quadrado" de "estão separados", e as caudas compensam as contagens. Não há
família infinita medida: são 2 pares em 12 milhões de classes.

### 6c. A volta do produto (V3): fatorar = ser gêmeo de um join

- **Fato (provado).** Se P(G) = P(A)·P(B) com |A| + |B| = n, o join A∨B (A e B mais todas as arestas entre eles) tem
  n vértices e P(A∨B) = P(A)·P(B) (§2). Então G tem o mesmo polinômio que um grafo de complemento desconexo. A
  recíproca vale pelo §2. ∎
- **Consequência:** a pergunta "quando P fatora sem razão no grafo" é a pergunta "quando G é gêmeo de polinômio de um
  join". O problema da fatoração reduz-se ao problema de equivalência (§4), que é aberto.
- **Conferência (controle):** `polinomio-volta.js` conta 337 classes de polinômio (n ≥ 2) que contêm um join, com
  **4244** grafos não-join dentro delas. Por n: 1, 6, 42, 322, 3873 (n = 4..8). Repete o 4244 que
  `polinomio-dicionario.js` acha por outro caminho (fatoração direta).
- **O que isto não diz:** quais grafos são gêmeos de um join. Ver §7.

### 6d. A volta das raízes reais (V4)

**Tradução da garra para G (provado).** Garra no complemento = um vértice c, mais três não-vizinhos de c que formam
um triângulo em G. Ou seja: "G tem um triângulo e um vértice fora dele, sem nenhuma aresta até ele" (K3 + K1
induzido).

**Consequência:** ω ≤ 2 ⇒ sem garra no complemento ⇒ só raízes reais. Para ω ≤ 2 há também uma prova direta por
Mantel: P = 1 + nx + mx² com m ≤ n²/4, então o discriminante n² − 4m ≥ 0. Não é família nova: está dentro de
Chudnovsky–Seymour [LIDO — resumo de busca; o artigo não foi lido pelo corpo].

Grafos por ω (n ≤ 8):

| ω | total | só raízes reais | com garra no complemento | com garra e só raízes reais |
|---|---|---|---|---|
| 1 | 8 | 8 | 0 | 0 |
| 2 | 574 | 574 | 0 | 0 |
| 3 | 6700 | 6355 | 5946 | **5601** |
| 4 | 5321 | 2683 | 5021 | 2383 |
| 5 | 899 | 199 | 837 | 137 |
| 6 | 87 | 16 | 74 | 3 |
| 7 | 8 | 3 | 5 | 0 |
| 8 | 1 | 1 | 0 | 0 |

**Leitura.**
- Dos 8124 grafos com garra e só raízes reais, 5601 (69%) têm ω = 3.
- Em ω = 3, P = 1 + nx + mx² + tx³ (t = triângulos). Só 345 de 6700 têm raiz não real.
- O bloco V5 do mesmo script lista, por n, os pares (m, t) com raiz não real. O total, 345, bate com o V4, e o
  discriminante do cúbico concorda com Sturm em todos os grafos de ω = 3.
  - Em n = 8, os pares não reais vão de (3,1) a (18,13).
  - Leitura da lista, não testada: os pares não reais parecem ter t grande para o m dado.
  - O menor caso é K3 + K1: P = 1 + 4x + 3x² + x³.

**Hipótese (aberta).** Para ω = 3, existe uma desigualdade só entre n, m e t, mais fraca que "sem garra", que
garante raízes reais e cobre a maioria dos 5601. Ainda não foi formulada nem testada.

### 6f. Quem são os gêmeos de um join (G1, G2)

> **Precedência dos lemas da folha (§6f) e do pendente (§6g) — busca de 2026-11-09, depois de escritos.**
> - **Parente próximo, mais fraco:** Levit e Mandrescu, *The independence polynomial of a graph at −1*,
>   arXiv:0904.4819 (2009), Lema 2.1 [LIDO — §2 em texto bruto, extraído do PDF com `pdftotext`].
>   - O lema diz: se G tem duas folhas a 3 de distância, então I(G; −1) = 0.
>   - A prova usa a mesma regra do vértice e chega a I(G) = (1+x)·[I(G−{a,v}) + x·I(G−{b}−N[v])].
>   - É o nosso lema da folha no caso particular em que z também é folha. Eles não dão um grafo cujo I seja o
>     colchete, ou seja, não constroem o gêmeo. O objetivo deles é só o valor em −1.
> - **Zhang, *A way to construct independence equivalent graphs*, Appl. Math. Lett. 25 (2012) 1304–1308**
>   [LIDO — texto completo, as 5 páginas, PDF fornecido pelo Guilherme em 2026-11-09].
>   - **O princípio é dele.** A Definição 3.1 chama u ∈ G e v ∈ H de *coindependence mates* quando
>     I(G−u) = I(H−v) e I(G−N[u]) = I(H−N[v]). Pela regra do vértice (Lema 2.1 de Zhang, creditado a Hoede e Li), isso dá
>     I(G) = I(H). O Teorema 3.2 cola cópias de dois grafos com par de comates e obtém gêmeos.
>   - **Os nossos três lemas são casos desse princípio.** Em cada prova, o vértice u de H e o vértice u da união
>     K ∪ Y são comates, com K = K1 (folha), I(K) = I(X) (pendente) e K = K2 (caminho pendurado; ele não é caso do
>     lema do pendente, porque b ∉ N(u), mas é caso do princípio): (K ∪ Y) − u tem I = I(K)·I(Y−u) = I(H−u), e (K ∪ Y) − N[u] tem I = I(K)·I(Y−N[u]) = I(H−N[u]).
>   - **O que não está no artigo** (ausência sobre o texto completo, lido por imagem das páginas): as receitas
>     específicas que dizem qual Y usar e quando ele existe (folha com N(z) ⊆ N(u); pedaço X pendurado com Z gêmeo;
>     caminho pendurado com aresta c–d); o foco em "conexo gêmeo de desconexo"; e a cobertura medida.
>   - **Conclusão [juízo]:** a novidade dos lemas da folha, do pendente e do caminho pendurado é **pequena**. São
>     receitas concretas dentro de um princípio publicado em 2012, e não uma técnica nova. Devem ser citados como
>     "casos do princípio de comates de Zhang (2012)".
>   - **Também no artigo:** o Lema 2.5 é o critério I(P_n) | I(P_m) ⟺ (n+2) | (m+2) do §6h; o Lema 2.6 é o teorema
>     I(P_{2m}) = I(P_{m−1})·I(C_{m+1}) do §6h, provado por polinômios de Fibonacci; o Corolário 3.3 é C_n ~ D_n.
> - O que parece não estar no artigo de Levit–Mandrescu: a condição geral N(z) ⊆ N(u) com z não folha, o grafo Y
>   explícito, a versão para qualquer pedaço X (lema do pendente) e a cobertura medida. [LIDO — artigo inteiro em
>   texto bruto, por um segundo leitor (subagente revisor), incluindo o §3; símbolos como ∪ e ⊆ se perdem na
>   extração, então a ausência vale para a prosa e as fórmulas legíveis.] O Lema 2.1 tem ainda uma parte (a): com u
>   folha e v vizinho de u, I(G; −1) = −I(G−N[v]; −1).
> - Beaton–Brown–Cameron (Prop. 2.3 e 2.4) e Ng (Prop. 1.5) atribuem a Zhang e a Chism só os exemplos
>   P_{2n} ~ P_{n−1} ∪ C_{n+1} e C_n ~ D_n [LIDO — conferido pelo segundo leitor em texto bruto]. A construção geral
>   está no próprio Zhang, acima.

Pergunta do Guilherme (§7 item 3). Fica mais fácil no complemento: H = complemento de G e P(G) = I(H), o polinômio
de independência de H. "G é join" vira "H é desconexo". Um **gêmeo** é um H conexo com o mesmo I de algum H'
desconexo. Fonte de todos os números: `node experimentos/gemeos-join.js <pasta> 9`, sobre todas as classes de
isomorfismo até n = 9. O total de gêmeos repete o V3 do §6c (1, 6, 42, 322, 3873 em n = 4..8); isso é o controle.

**A porta principal é o fator (1+x), ou seja, um vértice solto no parceiro.**

| n | H conexos | I(H;−1) = 0 | gêmeos | com parceiro K1 ∪ Y | I(−1) = 0 sem parceiro | lema da folha explica |
|---|---|---|---|---|---|---|
| 6 | 112 | 38 | 42 | 38 | 0 | 22 |
| 7 | 853 | 277 | 322 | 276 | 1 | 147 |
| 8 | 11117 | 3056 | 3873 | 3051 | 5 | 1479 |
| 9 | 261080 | 59768 | 82666 | 59692 | 76 | 23551 |

- (1+x) divide I(H) ⟺ I(H;−1) = 0. Isso é uma conta de um número só.
- **Leitura medida:** quase todo H conexo com I(H;−1) = 0 é gêmeo. Só falham 1, 5 e 76 casos (n = 7, 8, 9); nesses,
  o quociente I(H)/(1+x) não é polinômio de nenhum grafo de n − 1 vértices (dedução, não medida: se fosse I(Y),
  K1 ∪ Y seria parceiro).
- **A parte K1 cai com n:** 90%, 86%, 79%, 72% dos gêmeos (n = 6..9). O resto tem parceiro com componentes 2 + k
  (fator 1+2x, a aresta solta), e alguns poucos 3 + k, 4 + 5, 2 + 2 + 5. Contagem de pares por tipo na saída do G1.

**Lema da folha (provado).** Seja H com uma folha w, ligada só a u. Seja z um vértice fora de N[u] com N(z) ⊆ N(u).
Seja Y = H − w com a aresta nova u–z. Então I(H) = (1+x)·I(Y), ou seja, H é gêmeo de K1 ∪ Y.

*Prova.* Pela regra do vértice, I(H) = I(H−u) + x·I(H−N[u]).
- Em H − u, w fica solto: I(H−u) = (1+x)·I(H−u−w).
- Em H − N[u], z fica solto, porque todos os vizinhos de z estão em N(u): I(H−N[u]) = (1+x)·I(H−N[u]−z).
- Em Y, tirar u dá H − u − w. Os vizinhos de u em Y são (N(u) − w) ∪ {z}, então tirar N_Y[u] dá H − N[u] − z.
  Logo I(Y) = I(H−u−w) + x·I(H−N[u]−z).
- Multiplicando, I(H) = (1+x)·I(Y). ∎

Exemplo: P4 = a-b-c-d, com w = a, u = b, z = d. Y = triângulo b-c-d, e I(P4) = (1+x)(1+3x) = I(K1 ∪ K3).

- **Conferência:** o G2 monta Y e confere a identidade em todo H conexo onde o lema se aplica. Falhou em 0 casos até
  n = 9.
- **Quanto explica:** 1479 de 3051 (48%) em n = 8 e 23551 de 59692 (39%) em n = 9 dos gêmeos K1 ∪ Y.
- **Generalização ingênua refutada:** trocar "folha" por "N(w) ⊆ N[u]" quebra a identidade (em n = 8, falha em 7899
  dos 8090 casos; `node experimentos/gemeos-join.js <pasta> 8 geral`). O motivo está na prova: w deixa de ficar
  solto em H − u.
- **Alcance da conferência:** o G2 testa só o primeiro par (w, z) válido de cada H. A prova cobre qualquer par.
  [relato: revisor subagente, script dele fora do repositório, não reproduzido] 9032 grafos aleatórios, n = 10..14,
  testados por outro código: 0 falhas.

**O que fica aberto.**
1. Uma regra que explique os outros ~60% dos gêmeos K1 ∪ Y.
2. Um lema irmão para o fator (1+2x), a aresta solta.
3. Por que o quociente quase sempre é polinômio de grafo (só 76 de 59768 falham em n = 9). Isso é leitura dos
   dados, não teste.

### 6g. O fator (1+2x): dois lemas, cobertura pequena (G3)

Pedido do Guilherme: um lema irmão do lema da folha para a aresta solta, o fator 1+2x = I(K2). Fonte dos números:
`node experimentos/gemeos-pendente.js <pasta> 9`. Mesma visão do §6f: H é o complemento, I é o polinômio de
independência.

**Lema do pendente (provado; generaliza o lema da folha).** Seja u um vértice de H. Seja X ⊆ N(u) uma componente de
H − u. Seja Z uma componente de H − N[u] com I(Z) = I(X). Seja Y = H − X mais as arestas u–z para todo z em Z.
Então I(H) = I(X)·I(Y).

*Prova.*
- X é componente de H − u: I(H−u) = I(X)·I(H−u−X).
- X ⊆ N(u), então X não está em H − N[u], e Z é componente ali: I(H−N[u]) = I(Z)·I(H−N[u]−Z).
- Em Y, tirar u dá H − u − X. Os vizinhos de u em Y são (N(u) − X) ∪ Z, então tirar N_Y[u] dá H − N[u] − Z.
  Logo I(Y) = I(H−u−X) + x·I(H−N[u]−Z).
- Com I(X) = I(Z), I(H) = I(H−u) + x·I(H−N[u]) = I(X)·I(Y). ∎

Casos:
- X = um vértice: é o lema da folha do §6f.
- X = uma aresta a–b, com a e b ligados só a u e um ao outro (um **triângulo pendurado** em u), e Z uma aresta solta
  de H − N[u]: fator 1+2x.

**Lema do caminho pendurado (provado).** Seja u–a–b um caminho com N(b) = {a} e N(a) = {u, b}. Seja c–d uma aresta
com c, d fora de N[u] e N(c), N(d) ⊆ N(u) ∪ {c, d}. Seja Y = H − a − b mais a aresta u–d. Então
I(H) = (1+2x)·I(Y).

*Prova.* Escreva H0 = H − a − b.
- b é folha: I(H) = I(H−b) + x·I(H0).
- Em H − b, a é folha presa em u: I(H−b) = I(H0) + x·I(H0−u).
- Então I(H) = (1+x)·I(H0) + x·I(H0−u). Abrindo I(H0) = I(H0−u) + x·I(H0−N[u]):
  I(H) = (1+2x)·I(H0−u) + x(1+x)·I(H0−N[u]).
- Em H0 − N[u], c–d é aresta solta: I(H0−N[u]) = (1+2x)·I(H0−N[u]−c−d).
- Em Y, tirar u dá H0 − u. Tirar N_Y[u] dá H0 − N[u] − d, onde c fica solto (seus vizinhos estão em N(u) ∪ {d}).
  Então I(Y) = I(H0−u) + x(1+x)·I(H0−N[u]−c−d).
- Comparando, I(H) = (1+2x)·I(Y). ∎

Exemplo: o caminho P6 = p0-…-p5, com b = p0, a = p1, u = p2, c = p4, d = p5. Y = p2-p3-p4-p5 mais p2–p5 = C4. Então
I(P6) = (1+2x)(1+4x+2x²) = I(K2 ∪ C4).

**Conferência (G3).** O script monta Y e confere a identidade em todo H conexo até n = 9 onde algum dos dois lemas
se aplica. Falhou em 0 casos. Controle: a parte "X = um vértice" repete os números do lema da folha do §6f (1479 em
n = 8, 23551 em n = 9).

**Cobertura do fator 1+2x (os dois lemas juntos):**

| n | gêmeos com parceiro que tem aresta solta | explicados |
|---|---|---|
| 6 | 4 | 3 |
| 7 | 49 | 23 |
| 8 | 913 | 185 |
| 9 | 25872 | 1999 (8%) |

- A tabela junta o lema do pendente com X = aresta (triângulo pendurado) e o lema do caminho pendurado.
- Cada um sozinho explica a mesma quantidade em n = 6..9 (2, 13, 100, 1051). Os dois se sobrepõem em 1, 3, 15, 103
  grafos (saída do G3, "também com triângulo pendurado"); por isso 2 × 1051 > 1999. Leitura, não provada: os dois
  lemas pedem a mesma base (u e uma aresta c–d) e só trocam o enfeite (triângulo × caminho).
- **A cobertura é pequena e cai com n.** A porta (1+2x) continua quase toda sem explicação.
- **Exemplo fora dos dois lemas:** o ciclo C6. Ele não tem folha nem triângulo pendurado, e mesmo assim
  I(C6) = 1+6x+9x²+2x³ = (1+2x)(1+4x+x²) = I(K2 ∪ (K4 menos uma aresta)). As duas contas cabem à mão: C6 tem 9 pares e 2 trios independentes; K4 menos
  uma aresta tem 1 par.
- **Parceiros de 3 ou mais vértices.** Os seis tipos mais comuns em n = 9 (I = 1,7,3 e outros, de 4616 grafos para
  baixo) têm 0 explicados. Mas o lema do pendente geral (X com 3 vértices) explica 50 de 1483 gêmeos com parceiro P3
  (I = 1,3,1) e 26 de 206 com parceiro K3 (I = 1,3). Correção do revisor: a primeira versão dizia "nenhum".

### 6h. A família dos caminhos e ciclos (C0, C1, C2)

> **Precedência (busca de 2026-11-09, depois desta seção ser escrita): o teorema principal desta seção JÁ É
> CONHECIDO, e o problema inteiro de caminhos e ciclos está resolvido na literatura.**
> - P_{2n} ~ P_{n−1} ∪ C_{n+1} (n ≥ 2) é a Proposição 2.3 de Beaton, Brown e Cameron, *Independence equivalence
>   classes of paths and cycles*, arXiv:1810.05317 (2019, pela citação de Ng; revista e volume não verificados).
>   A proposição é creditada a Chism [8] e Zhang [21] do artigo; os anos e as revistas dessas referências não
>   foram verificados. [LIDO — enunciados 2.3, 2.6, 3.5 e 3.10 pela versão ar5iv, via ferramenta que resume por
>   modelo; corpo não lido linha a linha; conferido por um segundo leitor (subagente revisor)]. Ng, *Independence
>   equivalence classes of paths*, arXiv:2105.01592 v4, repete como Proposição 1.5 (Zhang) [LIDO — pp. 1–6 do PDF].
> - A fórmula das raízes de I(C_n) é o Teorema 3.10 do mesmo artigo (crédito a Alikhani e Peng), na forma
>   −1/(2(1+cos((2i−1)π/n))). Ela é igual à do Fato 1 abaixo porque 2(1+cos φ) = 4cos²(φ/2) [LIDO — idem].
> - P_{ímpar} é único (Beaton–Brown–Cameron, Teorema 2.6) [LIDO — idem]. Isso inclui o P7 da "dedução" abaixo.
> - Classes dos ciclos (Ng, Teorema 1.6, citando Beaton–Brown–Cameron e Ng) [LIDO — p. 3 do PDF]:
>   - I(C6) = {C6, D6, (K4−e) ∪ P2};
>   - I(C9) tem 4 uniões C3 ∪ G;
>   - C15 também é exceção;
>   - todo outro C_n (n ≥ 4) só tem C_n e D_n. D_n é um triângulo com um caminho pendurado, logo conexo
>     [LIDO — Figura 1 de Ng, p. 2 do PDF].
>   Isso bate com o C1 (C6: 1 parceiro desconexo; C9: 4) e responde ao item aberto sobre C10: o fator 1+2x divide
>   I(C10), mas C10 não tem parceiro desconexo.
> - A classe inteira dos caminhos pares está resolvida em Ng (o abstract diz "completely solved"; o enunciado final,
>   Teorema 1.16, não foi lido) [LIDO — abstract e pp. 1–6].
>
> **O que sobra desta seção como possivelmente nosso:** só o critério "1+2x divide I(C_n) ⟺ n ≡ 2 (mod 4)" e a
> leitura por ângulos. Pelo resumo da ferramenta, Beaton–Brown–Cameron não falam desse critério; é uma consequência
> curta das raízes conhecidas, com pouco valor próprio [juízo]. Os lemas do §6f e do §6g (folha, pendente, caminho
> pendurado) usam a mesma técnica de Ng (Proposição 1.1 aplicada a um vértice). A precedência deles está no quadro
> do topo do §6f: são casos do princípio de comates de Zhang 2012.

Pedido do Guilherme: entender por que o C6 tem o fator 1+2x. Fonte dos números:
`node experimentos/gemeos-ciclos.js <pasta> 9 30`. Mesma visão do §6f: H = complemento, I = polinômio de
independência. P_n é o caminho e C_n o ciclo, com n vértices.

**Fato 1: as raízes (provado; a fórmula me parece conhecida [juízo; nenhuma fonte lida]).**
- I(P_n) = (1 + 4cos²θ₁·x)(1 + 4cos²θ₂·x)…, com θ_k = kπ/(n+2), k = 1..⌊(n+1)/2⌋.
- I(C_n) = o mesmo produto, com θ_k = (2k−1)π/(2n), k = 1..⌊n/2⌋.

*Prova.* As recorrências são I(P_n) = I(P_{n−1}) + x·I(P_{n−2}) e I(C_n) = I(P_{n−1}) + x·I(P_{n−3}), pela regra do
vértice. Tome x = −1/(4cos²θ). As raízes de t² = t + x são t± = e^{±iθ}/(2cosθ). Por indução,
I(P_n) = (t₊^{n+2} − t₋^{n+2})/(t₊ − t₋) = sen((n+2)θ) / (senθ·(2cosθ)^{n+1}); os casos n = 0 e n = −1 (com
I(P_{−1}) = 1) dão 1. Para o ciclo, use t₊t₋ = −x: x·t₊^{n−1} = −t₊ⁿt₋ e x·t₋^{n−1} = −t₋ⁿt₊. Então
I(P_{n−1}) + x·I(P_{n−3}) = [t₊ⁿ(t₊ − t₋) + t₋ⁿ(t₊ − t₋)]/(t₊ − t₋) = t₊ⁿ + t₋ⁿ = 2cos(nθ)/(2cosθ)ⁿ.
Os zeros são os θ da lista, todos com cos² diferentes em (0, π/2). O grau de I é α, o maior conjunto independente:
⌈n/2⌉ no caminho e ⌊n/2⌋ no ciclo. Isso é exatamente a quantidade de θ da lista, e o termo constante é 1. ∎
- **Conferência (C0):** o produto, calculado em ponto flutuante, bate com a recorrência inteira para P_1..P_40 e
  C_3..C_40. O pior erro relativo é 1,18·10⁻¹⁴.

**Leitura em ângulos.** Cada fator é um "ângulo" r = θ/π em (0, 1/2). Nesse intervalo, cos² é injetivo. Então um
polinômio divide outro se, e só se, os ângulos dele estão entre os do outro. Consequências:
- *Ida:* o menor ângulo do divisor tem de aparecer no outro, e isso força a divisibilidade dos denominadores.
- *Volta (exemplo P|P):* se (a+2)·q = n+2, cada ângulo j/(a+2) vira jq/(n+2), e jq ≤ ⌊(n+1)/2⌋ porque
  j/(a+2) < 1/2. Os outros dois casos são iguais, com o numerador ímpar (2k−1) vezes q ímpar continuando ímpar.
- I(P_a) divide I(P_n) ⟺ (a+2) divide (n+2). (É o Lema 2.5 de Zhang 2012.)
- I(C_b) divide I(C_n) ⟺ n/b é inteiro ímpar.
- I(C_b) divide I(P_n) ⟺ 2b divide (n+2).
- **O caso do C6:** K2 = P2 tem um único ângulo, 1/4. Ele está em C_n ⟺ 1/4 = (2k−1)/(2n) ⟺ n = 2(2k−1). Então
  **1+2x divide I(C_n) ⟺ n ≡ 2 (mod 4)**: C6, C10, C14, … Já K1 (ângulo 1/3) nunca está em um ciclo, porque
  1/3 = (2k−1)/(2n) daria 2n = 3(2k−1), par = ímpar. Logo I(C_n; −1) ≠ 0 para todo n.

**Teorema (provado): todo caminho par é gêmeo.** Para m ≥ 2, I(P_{2m}) = I(P_{m−1})·I(C_{m+1}). Então o caminho
P_{2m}, que é conexo, tem o mesmo I que a união P_{m−1} ∪ C_{m+1}. Isso é uma família infinita de gêmeos de um
join.

*Prova.* Os ângulos de P_{2m} são k/(2m+2), k = 1..m.
- Os k ímpares, k = 2j−1, dão (2j−1)/(2(m+1)): são exatamente os ângulos de C_{m+1}.
- Os k pares, k = 2j, dão j/(m+1), j = 1..⌊m/2⌋: são exatamente os ângulos de P_{m−1}.

As duas listas não se repetem e juntas dão todos os ângulos. ∎ Exemplos: P4 ~ K1 ∪ C3 (o menor gêmeo de todos, §6c),
P6 ~ K2 ∪ C4, P8 ~ P3 ∪ C5.

**Conferências.**
- **C2:** procura toda maneira de escrever I(P_n) e I(C_n), n ≤ 30, como produto de I de caminhos e ciclos. Confere
  cada uma com polinômios inteiros: 0 falhas.
  - Caminhos: aparecem só os P_n pares. P_{2m} = P_{m−1} ∪ C_{m+1} sempre aparece; quando m−1 é par, ele se parte
    de novo (P10 = P1 ∪ C3 ∪ C6).
  - Ciclos: nenhum C_n até 30 é produto de caminhos e ciclos.
- **C1, exaustivo até n = 9** (todos os parceiros desconexos, de qualquer forma):
  - P4: 1 parceiro. P6 e P8: 2 parceiros cada. P3, P5, P7, P9: nenhum.
  - Ciclos: só C6 (K2 ∪ (K4 menos uma aresta)) e C9 (4 parceiros, todos K3 ∪ um grafo de 6 vértices) têm parceiro.
    O C9 encaixa: 9/3 é ímpar, então I(C3) = 1+3x divide I(C9).

**Dedução: divisor não basta.** I(P7) tem o fator 1+x, porque 3 divide 9. Mesmo assim, o C1 mostra que P7 não tem
parceiro. O G1 de `gemeos-join.js` (§6f, `node experimentos/gemeos-join.js <pasta> 7`) conta 1 caso "I(−1) = 0 sem
parceiro" em n = 7. Então esse caso é exatamente o P7.

**O que fica aberto.**
1. ~~Para quais ciclos o quociente vira grafo?~~ **Resolvido na literatura** (ver o quadro de precedência no topo
   desta seção): só C6, C9 e C15.
2. ~~Prova combinatória de I(P_{2m}) = I(P_{m−1})·I(C_{m+1}).~~ Já existe na literatura: Zhang 2012, Lema 2.6, prova de
   uma linha por polinômios de Fibonacci (lido). Não é bijeção; uma prova bijetiva continua não vista.
3. Precedência dos lemas da folha, do pendente e do caminho pendurado (§6f, §6g): parente mais fraco em
   Levit–Mandrescu 2009 (Lema 2.1 de Levit–Mandrescu); são casos do princípio de comates de Zhang 2012 (Def. 3.1), lido pelo corpo.
   Novidade pequena [juízo]. Ver o quadro no topo do §6f.

### 6i. De volta ao I7: floresta, cintura e uma família infinita de pares conexo × desconexo

Pedido do Guilherme: voltar às duas perguntas abertas do §6e. I7(G) = Σ_S x^|S| y^e(S), com e(S) = arestas de G[S].

**Precedência (busca feita ANTES de provar, desta vez).** Três buscas não acharam este polinômio com nome. Os
parentes achados contam outra coisa:
- o *subgraph component polynomial* de Tittmann, Averbouch e Makowsky usa o número de componentes de G[S], e não
  o de arestas [LIDO — trechos de busca];
- o *polinômio de Ising bivariado* de Andrén e Markström (2009) conta arestas concordantes. Segundo um survey, ele
  determina componentes e cintura [LIDO — resumo de busca do survey arXiv:1401.6335; o artigo original não foi
  lido].
- Para G d-regular, as arestas de corte de S são d|S| − 2e(S), então o I7 e o Ising se determinam mutuamente
  [juízo; conta de uma linha, não conferida contra a definição exata do Ising]. Fora dos regulares, o I7 perde a
  informação de corte, e é por isso que o §6e conseguiu quebrar "conexo".

**Proposição 1 (provada): o I7 dá floresta, cintura e o número de ciclos mais curtos.**
- Cintura g = o menor k tal que existe S com |S| = k e e(S) ≥ k. Se não existe, G é floresta.
- O número de ciclos de comprimento g é o coeficiente de x^g y^g.

*Prova.*
- Se e(S) ≥ |S|, G[S] tem um ciclo, porque uma floresta com k vértices tem no máximo k − 1 arestas. Esse ciclo
  tem comprimento ≤ |S|.
- Um ciclo mais curto (comprimento g) não tem corda, senão haveria um ciclo menor. Então os vértices dele dão um S
  com |S| = g e e(S) = g. Logo o mínimo é exatamente g.
- Se |S| = g e e(S) = g, G[S] contém um ciclo de comprimento ≤ g, então = g, passando por todos os g vértices.
  Como só há g arestas, G[S] é exatamente o ciclo. Cada ciclo de comprimento g dá um só S. ∎
- Consequência: para florestas, o I7 decide se é conexo (árvore ⟺ floresta e m = n − 1). Os contraexemplos do §6e
  precisam de ciclo.
- **Conferência:** `node experimentos/i7-floresta-cintura.js <pasta> 9` compara a leitura do I7 com o cálculo
  direto (BFS e contagem de ciclos induzidos) em todas as 288266 classes até n = 9: 0 diferenças. Controle: ela
  conta 308 florestas, que é a soma de 1, 2, 3, 6, 10, 20, 37, 76, 153 (florestas com n = 1..9; OEIS A005195,
  conferida pelo revisor subagente [LIDO — página da OEIS, pelo revisor]).

**Busca entre unicíclicos** (`node experimentos/i7-unicicos.js 13`; unicíclico = conexo com um ciclo só):

| n | unicíclicos conexos | pares conexo × (união de dois unicíclicos) com I7 igual |
|---|---|---|
| 3..8 | 1, 2, 5, 13, 33, 89 | 0 |
| 9 | 240 | 1 |
| 10 | 657 | 1 |
| 11 | 1806 | 5 |
| 12 | 5026 | 11 |
| 13 | 13999 | 27 |

- Controle 1: as contagens batem com a OEIS A001429 (1, 2, 5, 13, 33, 89, 240, 657, 1806, 5026, 13999) [LIDO —
  página da OEIS].
- Controle 2: em n = 9 e n = 10 a busca reencontra exatamente o par de cada n achado pela varredura exaustiva do
  §6e.
- A lista cresce, e quase todos os pares têm a mesma forma.

**Lema de colagem para o I7 (provado).** Sejam G0 e H0 grafos, c ∈ G0 e q ∈ H0, com
I7(G0) = I7(H0) e I7(G0 − c) = I7(H0 − q). Seja F um grafo qualquer e R ⊆ V(F). Seja G_F = G0 mais F mais as
arestas c–r (r ∈ R), e H_F = H0 mais F mais as arestas q–r. Então I7(G_F) = I7(H_F).

*Prova.* Separe S = S0 ∪ T, com S0 ⊆ V(G0) e T ⊆ V(F). As arestas de G_F[S] são e(S0) + e(T) mais |T ∩ R| se c ∈ S0.
- Logo I7(G_F) = I7(G0 − c)·I7(F) + A_c(G0)·J_R(F), onde:
  - A_c(G0) = Σ_{S0 ∋ c} x^|S0| y^e(S0) = I7(G0) − I7(G0 − c);
  - J_R(F) = Σ_T x^|T| y^{e(T)+|T∩R|}.
- A mesma conta vale para H_F com q. As duas hipóteses dizem que I7(G0 − c) = I7(H0 − q) e A_c(G0) = A_q(H0). ∎

É o análogo, para o I7, dos *comates* de Zhang (2012, Def. 3.1) [juízo: a ideia é a mesma, com o I7 no lugar do
polinômio de independência; Def. 3.1 de Zhang lida pelo corpo, ver o quadro do §6f].

**Teorema (provado): família infinita de pares conexo × desconexo com o mesmo I7.**
- A base, achada na busca de unicíclicos com n = 9:
  - G0 = triângulo {t1, t2, r} mais o caminho r–c–d1–d2–d3–d4–d5. É conexo; é o par de n = 9 do §6e.
  - H0 = K3 ∪ (quadrado p–q–s–t–p mais o caminho p–e1–e2). É desconexo.
- As duas igualdades da hipótese do lema são contas finitas e exatas em grafos de 9 vértices.
  `node experimentos/i7-comates.js 400` imprime as duas como `true`.
- Então, para todo F e todo R: G_F tem o mesmo I7 que H_F.
- H_F é sempre desconexo, porque o K3 fica solto.
- G_F é conexo quando toda componente de F encosta em R.
- Isso dá infinitos pares. Exemplo: F = caminho de L vértices, ligado pela ponta, para todo L ≥ 0.
- Leitura da lista impressa, não automatizada: o script imprime até 12 pares por n. Entre os impressos de
  n = 10..13, os de "triângulo com cauda" seguem esse molde, com F = cauda ou árvore. Os não impressos (15 dos 27 de
  n = 13) não foram olhados.
- Também derruba "cordal" para sempre, quando F é floresta e R tem no máximo um vértice em cada árvore de F. Nesse
  caso G_F só tem o triângulo como ciclo, então é cordal, e H_F tem o quadrado induzido. Com 2 ou mais vértices de
  R na mesma árvore aparecem ciclos novos em G_F (exemplo do revisor: F = P3, R = as duas pontas). O lema continua
  valendo, mas a conclusão sobre cordal não.
- **Conferências do mesmo script:**
  - 400 colagens com F aleatório (até 6 vértices, R aleatório): 400 com I7 igual, 0 diferentes, por força bruta.
  - Controle: dos outros 8 vértices de H0, só 1 também serve no lugar de q. É o t, o espelho de q no quadrado.

**Resposta às perguntas do §6e.** Floresta: SIM, o I7 decide (Proposição 1). Família infinita: SIM (Teorema).

### 6j. Bipartido pelo I7: família infinita de pares conexos

Pedido do Guilherme. Fonte: `node experimentos/i7-bipartido.js <pasta> 9` (todas as classes até n = 9, as mesmas
288266 do §6i) e
`node experimentos/i7-comates.js 400` (base 2).

**O que a Proposição 1 já diz.** Se a cintura (lida do I7) é ímpar, o grafo não é bipartido. Então os pares que
confundem bipartido têm cintura par: o ciclo ímpar existe, mas não é o mais curto.

**Pares exaustivos** (bipartido × não-bipartido com o mesmo I7):

| n | pares | com os dois conexos | desses, com comates (c, q) |
|---|---|---|---|
| ≤ 7 | 0 | 0 | 0 |
| 8 | 2 | 2 | 1 |
| 9 | 7 | 5 | 5 |

**A base (n = 8), descrita em palavras.** As duas são *theta*: dois vértices ligados por três caminhos, mais uma
folha. A leitura das arestas foi feita à mão, a partir da saída do script.
- G0b, bipartido: caminhos de comprimento 2, 2 e 4 entre os vértices 5 e 6, e uma folha no meio de um dos caminhos
  de comprimento 2. Ciclos 4, 6, 6. Arestas: 2-4 3-4 1-5 3-5 1-6 2-6 0-7 5-7 6-7; c = 2.
- H0b, não-bipartido: caminhos de comprimento 1, 3 e 4 entre 5 e 6, e uma folha no caminho de comprimento 4.
  Ciclos 4, 5, 7. Arestas: 1-3 2-4 4-5 2-6 3-6 5-6 0-7 1-7 5-7; q = 1.
- Os dois têm cintura 4. O I7 vê o quadrado, mas não vê que o outro ciclo é de 5 e não de 6.

**Teorema (provado): família infinita de pares conexos, um bipartido e outro não, com o mesmo I7.**
- A hipótese do lema de colagem do §6i vale para (G0b, c, H0b, q). São duas contas exatas em 8 vértices, e
  `i7-comates.js` imprime as duas como `true`.
- Seja F uma floresta e R um conjunto com exatamente um vértice em cada árvore de F. Pelo lema, I7(G_F) = I7(H_F).
- G_F é bipartido: colar árvores por um único vértice não cria ciclo.
- H_F não é bipartido: contém H0b, que tem o ciclo de 5.
- Os dois são conexos, porque toda árvore encosta em R.
- **Conferência:** 400 colagens com floresta aleatória (até 7 vértices; até 15 no total). Resultado: 400 com I7
  igual, 400 com G bipartido, 400 com H não-bipartido e 400 com os dois conexos.
  - O gerador sempre põe em R o primeiro vértice de cada árvore.
  - O revisor (subagente) variou R ao acaso em 300 florestas de até 9 vértices, com código próprio: 0 falhas
    [relato: script do revisor no scratchpad, não reproduzido aqui].

**Consequência (provada pelo mesmo teorema):** o I7 não decide bipartido, nem o tamanho do menor ciclo ímpar, nem
mesmo entre grafos conexos com a mesma cintura.

**Aberto.**
- O par de n = 8 sem comates: é outra família, ou é isolado?
- Existe algum invariante simples de ciclos, além da cintura e do número de ciclos mais curtos, que o I7 decida?
  Já se sabe que não serve o "número de ciclos de comprimento g + 1": a própria base o refuta (g = 4; ciclos de 5:
  0 em G0b e 1 em H0b; correção do revisor).

---

### 6k. Raízes reais em ω = 3: a barreira de baixo é a cota de triângulos de Fisher (1989) e Razborov

Pedido do Guilherme, para responder a hipótese do §6d. Fonte: `node experimentos/omega3-raizes.js <pasta> 10 9`. O
comando varre todas as classes com ω = 3 até n = 10 e confere o discriminante contra Sturm até n = 9.

**Precedência.**
- n² > 4m e m² > 4nt bastam para raízes reais distintas. O resumo de busca atribui isso a Kurtz (Amer. Math. Monthly,
  1992) e diz que Hutchinson já tinha o resultado cerca de 70 anos antes [LIDO — resumo de busca; atribuição conforme o
  resumo, nenhum dos dois foi lido].
- Hajiabolhassan–Mehrabadi (1998) usam o discriminante de 1 + nx + mx² para tirar Mantel. É o análogo de ω = 2
  [LIDO — resumo de busca].
- Razborov (2008) dá a menor densidade de triângulos para cada densidade de arestas. Para ρ ∈ [1/2, 2/3], o grafo
  extremo é o tripartido completo com duas partes iguais e uma menor [LIDO — resumo de busca; usado como caixa-preta].
- **A metade de baixo é de Fisher (1989)** (nota posterior, 2026-11-09).
  - Fisher (J. Graph Theory 13, 1989) prova t ≥ (9mn − 2n³ − 2(n² − 3m)^{3/2})/27 para n²/4 ≤ m ≤ n²/3, onde t é o
    mínimo sobre grafos com n vértices e m arestas. **Isso é exatamente t ≥ T₋.** O título "Lower bounds on the number
    of triangles in a graph" e o fascículo 13(4) vêm de memória e não foram conferidos na fonte lida.
  - A faixa cobre tudo o que importa em ω = 3. Para m < n²/4, T₋ < 0 e não há nada a provar. Para m > n²/3, não existe
    grafo K4-livre (Turán), então ω = 3 é impossível.
  - Na página, a fórmula e a faixa são imagens. O texto lido é o alt-text delas.
  - Fonte: resumo do próprio Fisher, "The minimum number of triangles in a graph", CMS Winter Meeting 1998,
    www2.cms.math.ca/Events/winter98/w98-abs/node56.html [LIDO — resumo do autor; o corpo de 1989 é pago e não foi lido].
  - Segundo Csikvári (Observação 3.3), a prova de Fisher usa o polinômio de independência e tinha uma lacuna (|ρ| > β),
    fechada por Goldwurm–Santini [LIDO — texto completo de Csikvári].
  - O que fica do §6k como contribuição [juízo]: a leitura da cota de Fisher como a raiz menor do discriminante, a
    equivalência "raízes reais ⟺ t ≤ T₊" e o Corolário 2. Se Fisher já faz essa leitura, só o corpo do artigo dele dirá
    [hipótese]. A ligação com o discriminante segue não encontrada; o que apareceu foi só o enunciado de Fisher.
- Antes disso, a ligação "raiz menor do discriminante = cota de Razborov" não tinha aparecido em 4 consultas WebSearch
  (modo standard) em 2026-11-09. As consultas foram:
  - (1) clique polynomials real roots K4-free chordal;
  - (2) Kurtz sufficient condition real roots;
  - (3) "clique polynomial" discriminant triangle density Razborov K4-free cubic;
  - (4) Razborov triangle density complete tripartite cubic discriminant, Fisher 1989.

**Fato 0 (álgebra).** Com ω = 3, P = 1 + nx + mx² + tx³. P tem só raízes reais ⟺ Δ ≥ 0, onde
Δ = 18nmt − 4m³ + n²m² − 4n³t − 27t². Lido como quadrática em t:
- Δ = −27t² + (18mn − 4n³)t + m²(n² − 4m);
- o discriminante dessa quadrática é 16(n² − 3m)³;
- as raízes são T± = (9mn − 2n³ ± 2(n² − 3m)^{3/2}) / 27.

Δ tem grau 6 nos pesos n:1, m:2, t:3, então basta conferir com n = 1. Por Turán (sem K4), 3m ≤ n², então T± são
reais. Logo: **só raízes reais ⟺ T₋ ≤ t ≤ T₊.** Conferência das identidades: à mão, pelo subagente revisor, linha a
linha [relato: parecer em chat, 2026-11-09; não é o revisor-critico formal]. Exemplo: com n = 1, a quadrática dá
(18m − 4)² + 108m²(1 − 4m) = 16 − 144m + 432m² − 432m³ = 16(1 − 3m)³.

**Teorema 1 (provado; a metade t ≥ T₋ é o teorema de Fisher 1989, que vale direto para grafo finito; a prova abaixo, por Razborov, é uma segunda rota, com Razborov lembrado e não lido).** Se ω(G) = 3, então t ≥ T₋ sempre. Logo:

> **P só tem raízes reais ⟺ 27t ≤ 9mn − 2n³ + 2(n² − 3m)^{3/2}.**

Em palavras: raiz não real só aparece com triângulos demais para aquele n e m.

*Prova.* Ponha a = m/n² e b = t/n³.
- **Caso 4m < n².** Em t = 0, Δ = m²(n² − 4m) > 0. Então T₋ < 0 ≤ t.
- **Caso 4m ≥ n².** Aqui 1/4 ≤ a ≤ 1/3. Escreva a = 2x − 3x² com x ∈ [1/3, 1/2] (é uma bijeção).
  - Então 1 − 3a = (3x − 1)².
  - Substituindo, T₋/n³ = x²(1 − 2x). Isso é a densidade de triângulos (dividida por 6) do tripartido completo com
    partes x, x, 1 − 2x, e esse é o extremo de Razborov para a densidade de arestas 2a ∈ [1/2, 2/3].
  - O teorema de Razborov vale para grafons. O grafo finito G, visto como grafon em degraus, tem densidade de arestas
    2m/n² e de triângulos 6t/n³. Logo 6t/n³ ≥ 6x²(1 − 2x), isto é, t ≥ T₋. ∎

O ω = 3 só entra em dois lugares: no grau 3 de P e no Turán (a ≤ 1/3). O caso 4m < n² é elementar; só o caso
4m ≥ n² usa Razborov.

**Corolário 2 (a desigualdade pedida no §6d).** Se ω(G) = 3 e m² ≥ 4nt, então P só tem raízes reais. (O §6n dá uma
segunda prova, sem Razborov, pelo Fato GS do §6n.)

*Prova.* Seja b* = a²/4, o valor de t/n³ onde m² = 4nt. Então Δ(b*)/n⁶ = a³(1/2 − 27a/16).
- **a ≤ 8/27.** Então Δ(b*) ≥ 0, ou seja, b* ∈ [T₋, T₊]/n³. Daí t ≤ b*·n³ ≤ T₊. Junto com o Teorema 1, as raízes
  são reais.
- **a > 8/27, isto é, x < 4/9.** Então T₋/n³ − b* = x³(4 − 9x)/4 > 0. Pelo Teorema 1, t ≥ T₋ > b*·n³, o que contradiz
  m² ≥ 4nt. Esse caso não tem grafo. ∎

**Medido** (fonte: o comando acima):

| n | ω = 3 | não reais | não reais abaixo de T₋ | com m² ≥ 4nt (não reais entre eles) | m² ≥ 4nt cobre dos reais | Kurtz cobre dos reais |
|---|---|---|---|---|---|---|
| 8 | 6021 | 268 | 0 | 4818 (0) | 83,7% | 77,1% |
| 9 | 101267 | 2134 | 0 | 89046 (0) | 89,8% | 85,4% |
| 10 | 2882460 | 26710 | 0 | 2663006 (0) | 93,3% | 90,5% |

- O zero na coluna "abaixo de T₋" é o que o Teorema 1 prevê. Ele confere a cota de Fisher/Razborov nas classes até n = 10, não o
  prova.
- **Cordais.** Em ω = 3, todo cordal é K4-livre cordal. Até n = 10, nenhum cordal **conexo** teve raiz não real. Já
  K3 ∪ K1 é cordal, desconexo e não real: P = 1 + 4x + 3x² + x³, com Δ = −31. Pelo resumo de busca, Teimoori Faal
  diz "K4-livre cordal ⇒ raízes reais". Com a convenção de clique, a leitura literal desse enunciado exige
  conexidade. A convenção do artigo e o corpo dele **não foram lidos**: é vão de literatura, e não uma falha do
  artigo.
- **Cobertura.** Cordal e "sem garra no complemento" cobrem pouco em n = 10 (0,4% cada). A desigualdade
  m² ≥ 4nt cobre a maioria, e sobe com n.

**Resposta à hipótese do §6d.** A desigualdade (n, m, t) existe e é exata: 27t ≤ 9mn − 2n³ + 2(n² − 3m)^{3/2}. A
forma simples m² ≥ 4nt é suficiente e cobre 93,3% dos reais em n = 10. A parte que não sai do discriminante sozinho é
que t nunca fica abaixo de T₋, e isso é o teorema de Fisher (1989); a prova do §6k é uma segunda rota, via Razborov. Estado: **rascunho**, sem parecer do revisor-critico.

### 6l. Raízes reais em ω = 4: a regra geral, e o que não passa de ω = 3

Pedido do Guilherme ("mesma coisa em ω = 4"). Fontes:
- `node experimentos/omega4-raizes.js <pasta> 10`: todas as classes com ω = 4 até n = 10. Usa Sturm exato, com cache
  por (n, m, t, q).
- `node experimentos/omega4-direcao.js <pasta> 9`.

**Proposição G (provada; vale para todo ω).** Seja G com ω(G) = k e c_j = número de cliques com j vértices
(c_1 = n). P_G só tem raízes reais ⟺ existem pesos w_1, …, w_k > 0 com soma 1 tais que c_j = n^j · e_j(w) para todo
j. Aqui e_j é a função simétrica elementar.

Peso zero é impossível: daria c_k = n^k·e_k(w) = 0, contra ω = k. Convenção de densidade: t(K_j, G) = j!·c_j/n^j
(homomorfismos; sem laços, hom(K_j, G) = j!·c_j).

Em palavras: P_G é real ⟺ G tem as mesmas densidades de cliques (K2, …, Kk) que um grafo k-partido completo
"inflado", com partes de tamanhos proporcionais w_1, …, w_k.

*Prova.*
- (⇒) Os coeficientes são positivos, então toda raiz real é negativa. Logo P = Π(1 + r_i x), com r_i > 0, raízes contadas com
  multiplicidade (r_i podem repetir). O grau é k porque c_k > 0. Então Σ r_i = c_1 = n. Ponha w_i = r_i/n.
- (⇐) P = Π(1 + n w_i x).
- O k-partido completo com partes w_1, …, w_k (como grafon) tem densidade de K_j igual a j!·e_j(w). ∎

Precedência: não achada em 1 consulta WebSearch (modo standard, 2026-11-09): "clique polynomial real roots if and only if
clique densities equal complete multipartite graph; …". Isso não é afirmação de ausência. A prova tem duas linhas, então a novidade é pequena [juízo].

**Leitura do §6k por esta régua.** Para ω = 3, os pares (a, b) = (e_2, e_3) de 3 pesos formam uma região com duas
bordas: a das duas partes iguais grandes (T₋) e a das duas partes iguais pequenas (T₊). O Teorema 1 diz que grafo
nenhum cruza a borda de baixo, porque ela é o extremo de Fisher/Razborov. Precisão: a borda de baixo é T₋ só para
a ∈ [1/4, 1/3]; para a < 1/4, T₋ < 0 e a borda do conjunto de pesos é b = 0 (um peso zero), que nenhum grafo com
ω = 3 atinge. Raiz não real em ω = 3, então, só aparece quando o
grafo passa da borda de cima.

**Medido em ω = 4** (fonte: `omega4-raizes.js`):

| n | ω = 4 | não reais | m² ≥ 4nt e t² ≥ 4mq (não reais entre eles) | cobre dos reais | Kurtz cobre | cordal 2-conexo (não reais) |
|---|---|---|---|---|---|---|
| 8 | 4985 | 2461 | 106 (0) | 4,2% | 0,0% | 254 (0) |
| 9 | 142276 | 53995 | 8733 (0) | 9,9% | 5,8% | 1706 (0) |
| 10 | 7269487 | 2250512 | 905942 (0) | 18,1% | 15,5% | 12962 (0) |

**O que muda de ω = 3 para ω = 4.**
1. **Raiz não real fica comum.** Em n = 10, ela aparece em 2250512 de 7269487 grafos. Em ω = 3 eram 26710 de
   2882460.
2. **Cada metade sozinha falha.**
   - Em n = 10, só t² ≥ 4mq tem 70260 grafos não reais.
   - Só m² ≥ 4nt tem 614563.
   - Juntas, zero.
3. **Newton não ajuda.** As desigualdades de Newton são necessárias para raízes reais. Mesmo assim, em n = 10, 1606367
   grafos não reais cumprem todas as três.
4. **Não há uma direção só.** Em ω = 3, toda falha era "triângulos demais". Em ω = 4, n = 9, a fonte é
   `omega4-direcao.js`. O teste é algébrico: ele diz se existe um coeficiente inteiro que torna P real, não se existe
   um grafo com aquele coeficiente.
   - **Variando só q, com (n, m, t) fixos.**
     - Em 31597 grafos, algum q' < q dá P real.
     - Em 2147, só algum q' > q dá P real.
     - Em 20251, nenhum q' dá. Parte desses pode já ter o cúbico (n, m, t) não real; isso não foi separado.
   - **Variando só t, com (n, m, q) fixos.**
     - "t menor serve": 2882.
     - "só t maior serve": 41892.
     - Nenhum t serve: 9221.
     - A maioria vai no sentido oposto ao de ω = 3.

   Então, na forma estreita ("variando só q, só falha por excesso de K4"), não existe um Teorema 1 para ω = 4. Não
   se conferiu se o conjunto de q' que dá P real é um intervalo.
5. **Cordais.**
   - Cordal 2-conexo sem K5 teve zero não reais até n = 10. Isso confere com o enunciado de arXiv 2112.09744 como o
     resumo de busca o descreve [LIDO — resumo de busca; corpo não lido].
   - Cordal sem a exigência de 2-conexo falha muito: 31304 não reais de 55933 em n = 10.

**Conjectura C4 (aberta, rascunho).** Se ω(G) = 4, m² ≥ 4nt e t² ≥ 4mq, então P_G só tem raízes reais.
- É o Corolário 2 do §6k com mais um degrau. **Não** é um Kurtz algébrico. Para reais positivos, as duas
  desigualdades sozinhas não bastam. Numa grade com m/n² ≤ 3/8 (Turán sem K5), 620 de 2592 pontos não têm nenhuma
  raiz real. Exemplo: m/n² = 0,26, t/n³ = 0,0005, q/n⁴ = 2,4·10⁻⁷ [relato: grade do subagente revisor, scripts fora do
  repositório]. Com m/n² ≤ 1/4, foram 0 de 705 [idem]. Então a C4 só pode valer por causa de uma cota de grafo na
  região m > n²/4, como Razborov no §6k.
- Evidência: zero exceções em 905942 grafos de n = 10 (e em todos os n ≤ 10).
- A prova do §6k não se estende direto. Ela usava que Δ é quadrática em t e que a borda de baixo é Razborov. Em
  ω = 4 o espaço tem 3 dimensões, e a borda não é uma curva só.
- Vizinho mais próximo: o teorema de densidade de cliques de Reiher, que dá o mínimo de K_r para cada densidade de
  arestas. O extremo é o multipartido completo com partes iguais mais uma menor [LIDO — resumo de busca]. Só que ele
  dá a cota em função de m. A C4 precisa de uma relação entre (m, t, q), e essa é uma lacuna aberta, não uma
  ferramenta pronta.

### 6m. A Conjectura C4 por trocas de sinal: provada para m ≤ n²/4, aberta na janela n²/4 < m ≤ 8n²/27

> **Nota posterior (2026-11-09):** a C4 inteira foi provada no §6n, por outra rota (raiz de menor módulo, Corolário 3.4
> de Csikvári, lido pelo corpo). Esta seção fica como registro da primeira rota. O Lema A dela é usado no §6n.

Pedido do Guilherme ("provar o cúbico da C4"). Fontes:
- `node experimentos/omega4-c4-pecas.js <pasta> 10`: confere cada peça abaixo em todo grafo com ω = 4 e C4, até n = 10;
- `node experimentos/omega4-estrela.js <pasta> 10`.

Notação: P = 1 + nx + mx² + tx³ + qx⁴, ω = 4. "C4" quer dizer m² ≥ 4nt e t² ≥ 4mq. O método é o de Kurtz: 4 trocas de
sinal em (−∞, 0) dão 4 raízes reais.

**Fato L0 (grafo).** 4q < nt. *Prova:* cada K4 contém 4 triângulos, e cada triângulo está em no máximo n − 3 K4.
Então 4q ≤ (n − 3)t, e isso é < nt porque t > 0 (há K4). ∎

**Lema A (provado, elementar).** Sob C4, com x0 = −t/(2q) e x1 = −m/(2t), vale x0 < x1 < 0, P(x0) < 0 e P(x1) > 0.
Logo P tem uma raiz em (x0, x1) e uma em (−∞, x0).

*Prova.*
- x0 < x1 ⟺ mq < t², o que vale porque t² ≥ 4mq.
- P(x0) = 1 + nx0 + x0²(m + tx0 + qx0²). O parêntese vale m − t²/(4q) ≤ 0. Então P(x0) ≤ 1 − nt/(2q) < 0, por L0.
- P(x1) = 1 + x1(n + mx1 + tx1²) + qx1⁴. O parêntese vale n − m²/(4t) ≤ 0 e x1 < 0. Então P(x1) ≥ 1. ∎

**Redução.** Raízes reais são negativas (coeficientes positivos). Contando paridade, (x1, 0) tem um número par de
raízes. Então **basta achar y ∈ (x1, 0) com P(y) ≤ 0**: daí as 4 raízes são reais, contadas com multiplicidade.
- Se P(y) < 0: há duas trocas de sinal.
- Se P(y) = 0: y é raiz, e a paridade força uma segunda (ou y é dupla).

**Lema B (provado, elementar): o caso 4m ≤ n².** Use y = −n/(2m). Então y ∈ (x1, 0), porque nt < m².
- Conta: 16m⁴·P(y) = 16m⁴ − 4n²m³ − 2tn³m + qn⁴.
- Por C4, q ≤ t²/(4m) e t ≤ m²/(4n). Então qn⁴/(16m⁴) ≤ tn³/(256m³).
- Logo P(y) ≤ (1 − n²/(4m)) − 31tn³/(256m³) < 0. ∎

**Lema C (provado, com Razborov): acima de 8n²/27 a C4 não tem grafo.** Ponha a = m/n² e b = t/n³.
- Se a > 4/13, a cota de Goodman dá b > a²/4. Isso contradiz m² ≥ 4nt.
  - Goodman: t ≥ m(4m − n²)/(3n), isto é, b ≥ a(4a − 1)/3.
  - Prova em uma linha: cada aresta uv está em pelo menos d_u + d_v − n triângulos. Então
    t ≥ (1/3)(Σd² − mn) ≥ (1/3)(4m²/n − mn), por Cauchy–Schwarz.
- Se 8/27 < a ≤ 4/13, usa-se a cota de Razborov, como no Corolário 2 do §6k.
- Razborov entra como no §6k: enunciado lembrado, não lido no artigo. ∎

**O que sobra: a janela n²/4 < m ≤ 8n²/27.** O ponto de teste é y_R = −1/(x·n), com x = (1 + √(1 − 3m/n²))/3. y_R é
a raiz dupla do cúbico no extremo de Razborov (§6k).
- O cúbico Q = 1 + nx + mx² + tx³ é linear em t. Então Q(y_R) = −(t − T₋)/(xn)³.
- Daí **P(y_R) ≤ 0 ⟺ (★) q ≤ x·n·(t − T₋)**.
- Também vale y_R > x1. Isso equivale a 2t < m·x·n. Pela C4, 2t ≤ m²/(2n), e m²/(2n) < m·x·n ⟺ a < 2x, que vale
  porque a = 2x − 3x². Então a janela fica reduzida a (★) e nada mais. Em palavras: cada K4 tem que ser "pago" com triângulos acima do
  mínimo de Razborov.
- *Nota posterior (2026-11-09): a (★) é **falsa** sob C4 — contraexemplo K_{19,19,3,1}, ver "A (★) é falsa" no fim desta
  seção. O parágrafo abaixo fica como registro.*
- (★) **parece assintoticamente apertada.** O teste é o tripartido completo (p, p, r) com uma aresta a mais dentro de
  uma parte de tamanho p.
  - Ali o complemento é desconexo, e P = (1 + px + x²)(1 + px)(1 + rx), sempre real [conta à mão]. P(−1/p) = 0, mas
    −1/p não é y_R, porque x vem de m + 1.
  - Para p, r ≤ 60, 419 pares cumprem C4 e caem na janela, e (★) vale em todos.
  - A folga relativa (xn(t − T₋) − q)/q, em aritmética exata, cai como p⁻²: 2,07·10⁻⁴ em p = 60, 6,7·10⁻⁷ em p = 1000,
    2,87·10⁻⁸ em p = 5000.
  - Esses números são [relato: subagente revisor, scripts BigInt fora do repositório; não-verificado aqui].
  - Aviso: em ponto flutuante, a mesma conta dá um falso negativo em p = 5000 [idem]. Os scripts do repositório usam
    double; em n ≤ 10 a folga mínima medida é 5,2·10⁻⁴, então ali está seguro.

**Medido** (fonte: `omega4-c4-pecas.js`):

| n | ω = 4 e C4 | falhas de L0 / Lema A | caso 4m ≤ n² (falhas do Lema B) | a > 8/27 | janela | y_R dá P ≤ 0 |
|---|---|---|---|---|---|---|
| 8 | 106 | 0 / 0 | 78 (0) | 0 | 28 | 28 |
| 9 | 8733 | 0 / 0 | 8243 (0) | 0 | 490 | 490 |
| 10 | 905942 | 0 / 0 | 899429 (0) | 0 | 6513 | 6513 |

**(★) não é uma desigualdade de grafo geral** (fonte: `omega4-estrela.js`). Com n = 10 e n²/4 ≤ m ≤ n²/3:
- 128 de 3381007 grafos violam (★);
- desses, 31 têm ω = 4;
- nenhum dos 34040 grafos com ω = 4 e C4 viola. Desses, 6513 estão na janela. Os outros 27527 têm m = n²/4, onde
  T₋ = 0 e (★) vale por L0 [divisão: relato do subagente revisor; os totais 34040 e 6513 vêm dos dois scripts].

Em n = 9, a maior violação de (★) entre todos os grafos é (m, t, q) = (27, 33, 23). Ela tem K5 e falha as duas metades
da C4, então não diz nada sobre a C4 [relato: subagente revisor]. Entre os grafos com ω = 4 e C4, a menor folga de
P(y) ≤ 0 é 5,2·10⁻⁴ em n = 10, no grafo (n, m, t, q) = (10, 28, 15, 2) (fonte: `omega4-c4-pecas.js`).

**Estado.**
- C4 está provada no caso 4m ≤ n². Isso é elementar. Cobre 899429 de 905942 grafos em n = 10, mas só 78 de 106 em
  n = 8. A janela é cerca de 15% da faixa possível de a.
- C4 é vazia acima de 8n²/27 (Goodman e Razborov).
- Ficava **aberto um lema só**: na janela n²/4 < m ≤ 8n²/27, C4 ⇒ (★). **Ele é falso** (abaixo). O ponto de teste y_R não
  fecha a janela. A Redução continua válida; a C4 foi provada pela outra rota (§6n).
- Tudo é rascunho, sem parecer do revisor-critico.

**A (★) é falsa sob C4** (2026-11-09, pedido do Guilherme "atacar a (★)"). Revisado na T-285 (parecer RC-T-285, sem achado bloqueante; 3 menores aplicados; tarefa concluída em 2026-11-10). Fonte:
`node experimentos/omega4-estrela-multipartido.js 150`, aritmética exata em BigInt.
- **Contraexemplo.** O 4-partido completo K_{19,19,3,1} tem n = 42, m = 516, t = 1558, q = 1083 e ω = 4.
  - C4 vale: m² = 266256 ≥ 4nt = 261744, e t² = 2427364 ≥ 4mq = 2235312.
  - Está na janela: n²/4 = 441 < 516 ≤ 8n²/27 ≈ 522,7.
  - A (★) falha: x·n = (42 + √216)/3 ≈ 18,90 e T₋ ≈ 1500,85, então x·n·(t − T₋) ≈ 1080,1 < q = 1083.
  - Os decimais acima são conta em double: `node -e` com D = n² − 3m, xn = (n + √D)/3 e
    T₋ = (9mn − 2n³ − 2D√D)/27 dá xn = 18,8990, T₋ = 1500,849 e xn(t − T₋) = 1080,10. O script do repositório imprime
    só o **sinal**, decidido sem arredondar (81E = α + β√D, por quadrados). O revisor subagente refez o sinal com outra
    técnica (racionais escalados e √ por bisseção em BigInt) e obteve E ≈ −2,904.
- **Quantos.** Entre os 4-partidos completos com n ≤ 150, 24785 cumprem C4 na janela, e 680 violam a (★). O menor n
  com violação é 42, **só entre os 4-partidos completos** (RC-T-285, achado 1). O zero em n ≤ 10 é um fato à parte
  (todos os grafos). Fora dessa família, de n = 11 a 41, não houve busca: pode haver violador menor.
- **Por que falha** (prova curta). Num grafo com ω = 4 e C4, P só tem raízes reais (§6n): P = Π(1 + z_i x).
  - Pelo Lema A, dois z_i são menores que 2t/m, e 2t/m ≤ m/(2n) = (a/2)·n, por C4. Como a/2 ≤ 4/27 < 4/9 ≤ x na janela,
    esses dois ficam abaixo de x·n.
  - Então P(y_R) = Π(1 − z_i/(x·n)) tem o sinal de (1 − z_A/(xn))(1 − z_B/(xn)), onde z_A ≥ z_B são os dois maiores.
  - Há pelo menos dois z abaixo de x·n. Então P(y_R) ≤ 0 ⟺ exatamente um z fica acima de x·n (ou algum é igual).
    Isso é o mesmo que o maior ser ≥ x·n e o segundo maior ser ≤ x·n.
  - Logo **(★) ⟺ z_B ≤ x·n ≤ z_A**: a (★) pede que x·n fique entre os dois maiores z. Essa equivalência, para grafo
    geral com C4, usa que as raízes são reais, isto é, o Fato GS do §6n (RC-T-285, achado 3). O contraexemplo
    K_{19,19,3,1} não depende disso: ali as raízes são −1/a_i, conta direta, e o sinal da (★) é aritmética exata.
  - No K_{19,19,3,1}, os z são as partes: 19, 19, 3, 1. Os dois maiores são iguais e ambos passam de x·n ≈ 18,90.
    P tem raiz dupla em −1/19, e y_R = −1/(xn) cai do lado de fora dela, onde P > 0.
- **O que isto muda.** A frase "cada K4 custa triângulos acima de Razborov" é falsa na forma da (★). A C4 continua
  provada pelo §6n, que não usa a (★).
- **O que cai e o que fica da primeira rota.** Cai o ponto de teste y_R: P(y_R) ≤ 0 ⟺ (★), e a (★) é falsa. A Redução
  do §6m fica de pé, porque ela só pede **algum** y ∈ (x1, 0) com P(y) ≤ 0. Esse y existe: y = −1/z_A, com z_A o maior
  z, já que z_A > 2t/m. No contraexemplo, y = −1/19 dá P = 0 e −1/19 > x1. Mas dar esse y exige saber que as raízes
  são reais, ou seja, o Fato GS. Isso é o §6n (achado do revisor subagente).

### 6n. A Conjectura C4 provada pela raiz de menor módulo (sem a (★))

Pedido do Guilherme ("provar a (★)"). A (★) **não** foi provada. Achou-se outra rota que prova a C4 inteira e dispensa
a (★). A rota também tira o Razborov do Corolário 2 do §6k. Fonte de conferência:
`node experimentos/omega4-c4-prova.js <pasta> 10`.

**Fato GS (literatura; corpo lido em 2026-11-09).** O rótulo "GS" é histórico. O fato usado é de Fisher–Solow e
Fisher–Ryan, não de Goldwurm–Santini; Goldwurm–Santini acrescentam só a unicidade, que não é usada. A fonte lida é Csikvári, "Note on the smallest root of the
independence polynomial", Combin. Probab. Comput. 22(1):1–8, 2013, versão aberta em real.mtak.hu/8016
[LIDO — texto completo, 8 páginas].
- **Convenção dele:** I(G, x) = Σ(−1)^k i_k(G) x^k. O polinômio de cliques de G é I(Ḡ, x) nessa notação, a menos do sinal de x.
  Então o nosso
  P_G(x) = I(Ḡ, −x).
- **O que a prova usa: Corolário 3.4** (atribuído a Fisher–Ryan 1992 e Fisher–Solow 1990). Seja β o raio de
  convergência de 1/I(G, z). Então β é raiz de I(G, z) e tem o menor módulo entre as raízes. A prova está na mesma
  página e foi lida:
  - o Lema 3.2(a) mostra, por indução com I(G) = I(G − u) − z·I(G − N[u]), que 1/I(G, z) tem coeficientes positivos;
  - o teorema de Pringsheim (Lema 2.1, clássico) põe uma singularidade em z = β real positivo.
  - O corolário dá só |ρ| ≥ β, não >: outra raiz pode ter o mesmo módulo (Observação 3.5). A prova abaixo só precisa
    que λ = max|z_i| seja atingido por um z real positivo, e isso o corolário dá.
- **A unicidade (Teorema 1.1, de Goldwurm–Santini 2000) não é necessária para nós.** Csikvári dá uma prova nova dela e
  da simplicidade quando G é conexo (Lema 3.6). Para nós, isso vale com o complemento conexo. K4 mostra que, sem essa
  hipótese, a raiz pode ser múltipla: P = (1 + x)⁴.

*Consequência usada.* Aplique a Ḡ: β = β(Ḡ) é real, positivo e de módulo mínimo entre as raízes. Logo **P_G(−β) = 0, e y\* = −β é uma raiz real negativa de
menor módulo entre todas as de P_G.**

**Precedência para o §6k** [LIDO — Observação 3.3 de Csikvári]. Fisher (J. Graph Theory 13, 1989) usou o polinômio de
independência para dar a cota inferior justa de triângulos quando n²/4 ≤ m ≤ n²/3. A prova dele tinha uma lacuna, que
Goldwurm–Santini fecharam. O resumo do próprio Fisher confirma que a cota é t ≥ T₋ (ver §6k, Precedência). Se a prova
dele passa pelo discriminante, só o corpo do artigo dirá [hipótese; corpo não lido].

**Notação.** Escreva P = Π(1 + z_i x), com z_i = −1/y_i (complexos). Então Σ z_i = n, e λ = max|z_i| = 1/|y\*| é real e
positivo (por GS).

**Teorema C4 (provado; usa o Corolário 3.4 de Csikvári, lido).** Se ω(G) = 4, m² ≥ 4nt e t² ≥ 4mq, então P_G só tem raízes reais.

*Prova.*
1. **Duas raízes pequenas.** Pelo Lema A do §6m (elementar, usa 4q < nt), P tem duas raízes reais em (−∞, x1), com
   x1 = −m/(2t). Em z, isso dá dois z_i reais em (0, 2t/m).
2. **A maior.** |n| = |Σ z_i| ≤ 4λ, então λ ≥ n/4.
3. **Comparação.** Pela C4, 8t ≤ 2m²/n. Logo n/4 > 2t/m ⟺ mn > 8t, o que vale porque 2m²/n < mn ⟺ 2m < n²
   (todo grafo).
4. **Conclusão.** λ > 2t/m. Então o z real de módulo λ (GS) é um terceiro z real, diferente dos dois do passo 1. O
   quarto z também é real, porque raízes não reais vêm em pares conjugados. Contando com multiplicidade: 3 ou mais
   reais forçam os 4. ∎

**Onde está o grafo na prova.** Só em três lugares: L0 (4q < nt), 2m < n² e GS. **Quem carrega o peso é GS.**
- O subagente revisor sorteou 20000 polinômios abstratos que cumprem C4, L0 e 2m < n². Em 8840 deles há raiz não
  real [relato: subagente revisor, script no scratchpad, fora do repositório].
- Exemplo: (n, m, t, q) = (1; 0,3695; 0,03344; 0,000247), com raízes −8,465, −123,5 e −1,692 ± 1,005i [idem].
- Esses polinômios não vêm de grafo. O Fato GS é o que os exclui; ele foi lido pelo corpo (Csikvári, Corolário 3.4).

**Bônus: o Corolário 2 do §6k sem Razborov.** Seja ω(G) = 3 com m² ≥ 4nt.
- Em x1 = −m/(2t), P(x1) = 1 + x1(n + mx1 + tx1²) ≥ 1 > 0. Como P(−∞) < 0 (grau 3, t > 0), há uma raiz real em
  (−∞, x1), isto é, um z real em (0, 2t/m).
- λ ≥ n/3 > 2t/m ⟺ mn > 6t, o que vale porque 6t ≤ 3m²/(2n) < mn ⟺ 3m < 2n².
- Então o z de GS é um segundo z real, e o terceiro é real por conjugação. ∎

O Teorema 1 do §6k (o critério exato) continua usando Razborov. Só o Corolário 2 sai sem ele.

**Conferência nos dados** (fonte: o comando acima; todas as tuplas (n, m, t, q) de grafos com ω = 4 até n = 10):

| n | grafos ω = 4 | menor raiz não é real negativa (não testa unicidade) | λ < n/4 | grafos C4 | C4 com λ ≤ 2t/m | C4 com raiz não real |
|---|---|---|---|---|---|---|
| 8 | 4985 | 0 | 0 | 106 | 0 | 0 |
| 9 | 142276 | 0 | 0 | 8733 | 0 | 0 |
| 10 | 7269487 | 0 | 0 | 905942 | 0 | 0 |

Os casos com raiz múltipla, como (1 + x)⁴ e (1 + 2x)⁴, o método numérico não resolve. Eles foram decididos por Sturm
exato: 1 grafo em n = 8 e 2 em n = 10.

**O que isto muda no §6m.**
- Os Lemas B e C e a redução à (★) deixam de ser necessários para a C4. Ficam como registro da primeira rota.
- A (★) era uma pergunta própria. **Foi refutada** (fim do §6m): K_{19,19,3,1} cumpre C4, está na janela e viola a (★).

**Próximo passo natural** (nota posterior, 2026-11-09: feito no §6o). O mesmo molde sugere que, para todo ω = k,
c_j² ≥ 4c_{j−1}c_{j+1} para 2 ≤ j ≤ k − 1 ⇒ só raízes reais. Seria o Kurtz sem a condição j = 1, que GS substituiria.
O passo que falta é o análogo do Lema A, com k − 2 trocas de sinal.

Estado: **rascunho**, com parecer de mérito RC-T-284 (sobreviveu à refutação; 2 achados menores aplicados) e conformidade na T-284 (concluída, 2026-11-09). Não promovido à superfície canônica. A dependência de GS foi trocada pelo Corolário 3.4 de Csikvári, lido pelo corpo (OP-973 resolvida).

### 6o. Todo ω: "Kurtz sem a primeira condição" para polinômios de cliques

> **Escopo (RC-T-284, achado 1).** A prova vale para todo ω ≥ 3. O parecer notou que, para ω ≥ 6, nenhum grafo testado
> cumpria a hipótese. **Resolvido depois (2026-11-09): a hipótese tem grafo para todo k ≥ 3** (Proposição V, no fim
> desta seção), com grafo **conexo** (Proposição V′) e com grafo **2-conexo** (Proposição V″).

Pedido do Guilherme ("generalizar para todo ω"). Fontes:
- `node experimentos/omega-geral-ck.js <pasta> 9`: todas as classes até n = 9;
- `node experimentos/omega-geral-aleatorio.js 20000`: grafos aleatórios com clique plantada, n de 12 a 31;
- `node experimentos/omega-geral-lema-a.js 9 200000`: teste abstrato do Lema A geral.

Notação: P = Σ c_j x^j, com c_0 = 1, c_1 = n, ω = k. As razões são r_l = c_{l+1}/c_l, então r_0 = n.

**Teorema Ck (provado; usa o Fato GS do §6n, lido pelo corpo).** Seja G um grafo com ω(G) = k ≥ 3 e c_j² ≥ 4c_{j−1}c_{j+1} para
2 ≤ j ≤ k − 1. Então P_G só tem raízes reais.

Para k = 3, o enunciado é o do Corolário 2 do §6k; para k = 4, o da C4 do §6n. A prova é outra: aqui o passo 1 é o
Lema A geral, e o passo 3 é o absurdo c_2 ≥ 3n²/5.

É um análogo do critério de Kurtz [LIDO — resumo de busca; lá a desigualdade é estrita], com ≥ e sem a condição
j = 1 (n² > 4m). Na nossa prova, o lugar dessa condição é ocupado pelo Fato GS e por c_2 < n²/2 (o corpo de Kurtz não
foi lido; a comparação é com o enunciado do resumo).

*Prova.* A hipótese diz r_l ≤ r_{l−1}/4 para 2 ≤ l ≤ k − 1. Além disso, r_1 = c_2/n ≤ (n − 1)/2 < r_0/2.

1. **Lema A geral: sinal alternado em u_j = −c_j/(2c_{j+1}), para j = 2, …, k − 1.**
   - Ponha T_i = c_i|u_j|^i > 0. Então (−1)^j P(u_j) = Σ_i (−1)^{i−j} T_i, e ρ_i = T_{i+1}/T_i = r_i/(2r_j).
   - **Para cima (i ≥ j).** ρ_j = 1/2 e ρ_i ≤ 1/2 para i > j. Os T_i decrescem, e a soma alternada
     T_j − T_{j+1} + T_{j+2} − … vale pelo menos T_j − T_{j+1} = T_j/2.
   - **Para baixo (i < j).** ρ_{j−1} = r_{j−1}/(2r_j) ≥ 2, e ρ_i ≥ 2 para i = 1, …, j − 2. Além disso,
     ρ_0 = r_0/(2r_j) > r_1/r_j ≥ 4. Então T_{j−1} ≤ T_j/2, e T_{j−2}, T_{j−3}, …, T_0 decrescem.
   - A soma −T_{j−1} + (T_{j−2} − T_{j−3} + …) é **maior** que −T_{j−1}. A parte entre parênteses é alternada,
     decrescente e começa com +, então é > 0. Ela existe porque j ≥ 2 garante o termo T_0 = 1.
   - Logo (−1)^j P(u_j) > T_j/2 − T_{j−1} ≥ 0. ∎
2. **k − 2 raízes reais "pequenas".** Os u_j decrescem com j, porque r_{j+1} < r_j. P(u_j) tem sinal (−1)^j, e
   P(−∞) tem sinal (−1)^k. Então:
   - há uma raiz em cada (u_{j+1}, u_j), para j = 2, …, k − 2;
   - há uma raiz em (−∞, u_{k−1}).

   Em z = −1/y, isso dá k − 2 valores reais: z ∈ (2r_{j+1}, 2r_j) e um z ∈ (0, 2r_{k−1}). A soma deles é menor que
   2(r_2 + r_3 + …) ≤ 2r_2·(1 + 1/4 + 1/16 + …) = (8/3)r_2.
3. **O z de GS é grande.** Seja λ = max|z_i|, real por GS. Suponha λ ≤ 2r_2. Como n = Σz_i, vem
   n ≤ (8/3)r_2 + 2·2r_2 = (20/3)r_2. E r_2 ≤ r_1/4 = c_2/(4n), então c_2 ≥ (3/5)n². Isso contradiz
   c_2 ≤ n(n − 1)/2. Logo λ > 2r_2, maior que todos os z pequenos.
4. **Conclusão.** O z real de GS é diferente dos k − 2 pequenos. São k − 1 reais, contados com multiplicidade. O
   último também é real, porque raízes não reais vêm em pares conjugados. ∎

O Lema A geral não usa GS nem o L0 do §6m. Ele usa só a hipótese e c_2 < n²/2. Para k = 4, ele dá outra prova do
Lema A.

**Onde está o grafo.** Só em c_2 < n²/2 e em GS. Pelo relato do §6n, polinômios abstratos que cumprem as mesmas
desigualdades podem ter raiz não real. **GS carrega o peso**; ele foi lido pelo corpo (Csikvári, Corolário 3.4; OP-973 resolvida).

**Conferência.**
- **Teste abstrato do Lema A geral.** k de 4 a 9, 200000 sorteios distintos por k, nas razões extremas e dentro
  delas: nenhum sinal errado. A menor margem relativa foi 1,55·10⁻³ (fonte: `omega-geral-lema-a.js`, gerador
  mulberry32).
  - Um teste exato à parte (BigInt), com razões nos limites e r_1 = r_0/2 exato, deu 0 falhas em 673830 verificações
    [relato: subagente revisor, script fora do repositório].
- **Classes até n = 9.**
  - ω = 3: 94300 grafos cumprem Ck, e 0 são não reais.
  - ω = 4: 8839 cumprem (cumulativo n ≤ 9: 106 + 8733, como no §6n), 0 não reais.
  - ω de 5 a 9: **nenhum** grafo cumpre Ck (fonte: `omega-geral-ck.js`).
- **Grafos aleatórios** (fonte: `omega-geral-aleatorio.js 20000`, gerador mulberry32; 18331 polinômios distintos):
  - ω = 4: 1040 cumprem Ck, 0 não reais.
  - ω = 5: 116 cumprem Ck, 0 não reais.
  - ω ≥ 6: nenhum cumpre.
  - A primeira versão usava um gerador em double com período de cerca de 10⁴. Ela repetia grafos e dava só 1 caso
    com ω = 5. O subagente revisor achou o defeito, e o gerador foi trocado.
- **Por que é raro** [juízo, heurística]. G = K_k viola a última desigualdade: C(k, k−1)² = k² < 4·C(k, k−2) =
  2k(k − 1) para k ≥ 3. É preciso ter K_{k−1} que não estejam dentro de nenhum K_k.
- **Cobertura.** Para ω = 5, o teste em grafos se resume aos 116 aleatórios acima. Para ω ≥ 6 há só os grafos da
  Proposição V, abaixo.

**Proposição V (a hipótese Ck tem grafo para todo k ≥ 3).** V, V′ e V″ foram revisadas na T-285 (RC-T-285, sem achado bloqueante; concluída em 2026-11-10). Pedido do Guilherme ("achar grafo ω ≥ 6"). Fonte:
`node experimentos/omega-geral-uniao-cliques.js <k mín> <k máx> <passos> [construcao]`.

Seja G a união disjunta de N_s cópias de K_s, para s = 2, …, k, com
N_s = M^{k−s} / 8^{(k−s)(k−s−1)/2} e M = 8^k·2^{k+3}. Então ω(G) = k e G cumpre c_j² ≥ 4c_{j−1}c_{j+1} para
2 ≤ j ≤ k − 1.

*Prova.*
- **Inteiros.** M é potência de 2, com expoente 4k + 3. Com a = k − s ≤ k − 2, o numerador tem expoente a(4k + 3) e o
  denominador 3a(a − 1)/2 ≤ 3a(k − 3)/2. Logo N_s é inteiro. N_k = 1, então ω = k.
- **Fórmula.** Para j ≥ 1, c_j = Σ_{s ≥ j} N_s·C(s, j). Escreva c_j = N_j(1 + ε_j) para 2 ≤ j ≤ k.
- **ε_j é minúsculo.** Para s = j + t, com a = k − j e b = k − s:
  - log₈(N_s/N_j) = −t·log₈M + (a(a−1) − b(b−1))/2 = −t·log₈M + t(a + b − 1)/2;
  - como a + b − 1 ≤ 2k − 6, isso dá N_s/N_j ≤ (8^{k−3}/M)^t = 2^{−(k+12)t};
  - com C(s, j) ≤ 2^k, vem ε_j ≤ Σ_{t≥1} 2^{k}·2^{−(k+12)t} ≤ 2^{−11}.
- **Termos puros.** Em N_j²/(N_{j−1}N_{j+1}), o M cancela, porque 2(k−j) − (k−j+1) − (k−j−1) = 0. Os expoentes de 8 dão
  −[a(a−1) − (a+1)a/2 − (a−1)(a−2)/2] = 1, então a razão vale 8.
- **3 ≤ j ≤ k − 1.** c_j²/(c_{j−1}c_{j+1}) ≥ 8/(1 + 2^{−11})² > 4.
- **j = 2.** Aqui c_1 = n = Σ s·N_s = 2N_2(1 + ε'), com ε' ≤ Σ_{t≥1} k·2^{−(k+12)t} ≤ 2^{−11}. Então
  c_2²/(c_1c_3) ≥ N_2/(2N_3(1 + 2^{−11})²), e N_2/N_3 = M/8^{k−3} = 2^{k+12}. A razão é perto de 2^{k+11}, bem acima de 4.
  ∎

**Conferência** (`node experimentos/omega-geral-uniao-cliques.js 3 12 0 construcao`, aritmética exata em BigInt):
- de k = 3 a 12, todo N_s sai inteiro, Ck vale, e as razões dos j ≥ 3 ficam um pouco abaixo de 8 (o script trunca e imprime 7,999; o valor é 8/(1 + ε)²);
- no j = 2, a razão vai de 16386,25 (k = 3) a 8388610 (k = 12), conforme 2^{k+11};
- Sturm exato acha k raízes reais distintas em cada caso (grau do mdc(P, P') = 0). É conferência computacional, consistente com o Teorema Ck; não é prova independente;
- n tem 28 dígitos em k = 6 e 114 em k = 12.

**Exemplos menores, achados por busca** (`node experimentos/omega-geral-uniao-cliques.js 6 8 8`, mesma família, busca
em grade; é o menor que a grade achou, **não um mínimo provado**):
- k = 6: n = 28905647, com N_2..N_6 = 11459654, 1908583, 64506, 512, 1;
- k = 7: n = 57377040541;
- k = 8: n = 464559308643372.

Em todos, Sturm dá k raízes reais distintas. Do j = 3 para cima, as razões impressas são 4,000 (truncadas): a busca encosta na igualdade. Que elas são ≥ 4
vem do teste exato `cumpre` do script, não do número impresso.

**Proposição V′ (versão conexa).** Pedido do Guilherme ("achar exemplo conexo"). Pegue os mesmos blocos da
Proposição V (N_s cópias de K_s) e cole-os em árvore: cada bloco novo divide **um** vértice com o grafo já montado. Um
caso é o "moinho": todos os blocos dividem um só vértice. O grafo resultante é conexo, tem ω = k e cumpre Ck.

*Prova.*
- **Cada clique de tamanho j ≥ 2 mora em exatamente um bloco.** Só há arestas dentro dos blocos.
  - Uma aresta está num bloco só, porque dois blocos dividem no máximo um vértice.
  - Uma clique com ≥ 3 vértices é 2-conexa: tirar um vértice não a desconecta. Logo ela fica dentro de uma componente
    2-conexa maximal do grafo. Na colagem em árvore, essas componentes são exatamente os K_s colados, porque cada
    vértice de colagem é de corte.
- **Logo c_j = Σ N_s·C(s, j) para j ≥ 2**, igual à união disjunta.
- **Só c_1 muda.** O primeiro bloco traz s vértices, e cada bloco seguinte traz s − 1 novos. Então
  c_1 = 1 + Σ N_s(s − 1), menor que Σ s·N_s.
- **As condições.** Com j ≥ 3 elas não usam c_1, então valem como na Proposição V. Com j = 2, a condição
  c_2² ≥ 4c_1c_3 só melhora quando c_1 diminui. ∎

**Conferência.**
- **Fórmula** (`node experimentos/omega-geral-uniao-cliques.js 3 2 0 forca`). Foram montados 400 grafos de blocos
  pequenos (até 3 cópias de K_2..K_6) em cada modo: moinho, árvore aleatória e anel (Proposição V″). Contando as
  cliques uma a uma, houve 0 divergências da fórmula em c_0..c_7, nos três modos.
  - *Correção (2026-11-09).* Na edição registrada na entrada 41 do histórico, um comentário mal posto desligou a comparação dos
    c_j com j ≥ 2 no script, e só c_0 e c_1 eram conferidos. Medido com
    `git show <commit>:experimentos/omega-geral-uniao-cliques.js`: no autocommit 168d3724 (rodada da entrada 40) o laço
    `for (let j = 2; j <= 7 …)` está ativo; no 3afd4966 ele está depois de `//`, na mesma linha. O script foi reescrito; a rodada atual confere c_0..c_7 e tem guarda contra lista incompleta.
- **Construção** (`... 3 12 0 construcao moinho`). De k = 3 a 12, Ck vale e Sturm dá k raízes reais distintas.
- **Exemplos menores por busca** (`... 6 8 8 moinho`, grade de 8 passos; é o menor que a grade achou, **não um mínimo
  provado**):
  - k = 6: n = 480154, com N_2..N_6 = 1592, 214967, 15866, 256, 1;
  - k = 7: n = 469957860;
  - k = 8: n = 1889906319243.

  Todos são moinhos conexos, e Sturm dá k raízes reais distintas em cada um.
  - Com grade mais fina (`... 6 6 20 moinho`), k = 6 cai para n = 478562, com N_2 = 0: N_3..N_6 = 214967, 15866, 256, 1.
  - O que c_1 menor faz, com os mesmos N do moinho de k = 6: a união disjunta (c_1 = 712835) falha em j = 2
    (razão 2,765), e o moinho (c_1 = 480154) passa (4,105). Fonte: `node -e` com c_1 = Σ s·N_s ou 1 + Σ (s − 1)N_s,
    c_2 = Σ N_s·C(s, 2), c_3 = Σ N_s·C(s, 3), em 2026-11-10 (RC-T-285, achado 2). A comparação 480154 × 28905647 é entre dois achados de grade, não
    entre mínimos provados.

**Proposição V″ (versão 2-conexa).** Pedido do Guilherme ("achar 2-conexo"). Pegue os mesmos blocos, B ≥ 4 deles,
e ponha-os em **anel**. Há B vértices de colagem v_0, …, v_{B−1}. O bloco b contém v_b e v_{b+1} (índices mod B), mais
s − 2 vértices só dele. O grafo é 2-conexo, tem ω = k, e cumpre Ck sempre que a união disjunta cumpre.

*Prova.*
- **2-conexo.** Tire um vértice.
  - Se for de colagem, o anel vira uma fileira de blocos, que é conexa. Cada um dos dois blocos que perdem esse
    vértice continua preso ao resto pelo seu outro vértice de colagem (num K_2, sobra só ele).
  - Se for de um bloco só, esse bloco continua conexo e ligado aos vizinhos pelos seus dois vértices de colagem.
- **Cliques.** Uma clique de tamanho ≥ 2 mora em exatamente um bloco:
  - um vértice que é só do bloco b tem vizinhos só em b;
  - entre vértices de colagem, v_a e v_b só são vizinhos se dividem um bloco, ou seja, se são consecutivos;
  - com B ≥ 4, os vértices de colagem formam um ciclo C_B sem triângulos, e cada aresta dele está num bloco só.
  - B ≥ 4 é necessário: com B = 3, v_0v_1v_2 é um K_3 fora dos blocos e c_3 sobe 1. O revisor subagente confirmou isso
    por mutação do script (26 divergências em 400 só no anel).

  Então c_j = Σ N_s·C(s, j) para j ≥ 2, como antes.
- **Vértices.** c_1 = Σ N_s·s − B = Σ N_s(s − 1), um a menos que no moinho. A condição j = 2 só melhora; as outras não
  mudam. ∎

**Conferência.**
- **Força bruta, modo anel** (`... 3 2 0 forca`): 400 grafos, 0 divergências, e os 400 deram 2-conexos, por teste
  direto (tirar cada vértice e checar conexidade). No moinho e na árvore, o mesmo teste dá 4 e 3 (só os de bloco único),
  então ele discrimina. Uma mutação (+1 num c_j) fez a conferência acusar 400 divergências por modo (revisor subagente).
- **Construção** (`... 3 12 0 construcao anel`): de k = 3 a 12, Ck vale e Sturm dá k raízes reais distintas.
- **Exemplos por busca** (grade de 20 passos; não são mínimos provados):
  - k = 5 (`... 5 5 20 anel`): n = 1260, com N_2..N_5 = 140, 462, 64, 1, e c = 1, 1260, 1920, 728, 69, 1;
  - k = 6 (`... 6 6 20 anel`): n = 478561, com N_2..N_6 = 0, 214967, 15866, 256, 1.

  Sturm dá k raízes reais distintas nos dois casos.

**O que as Proposições V, V′ e V″ não dizem.**
- **Os exemplos têm cortes de 2 vértices**: dois vértices de colagem do anel separam o grafo. Se a hipótese Ck tem
  grafo 3-conexo com ω ≥ 5, segue aberto [pergunta].
- [juízo] Subir a conexidade colando blocos parece não tocar no que importa. O que faz Ck valer é ter muitas cliques
  pequenas fora das grandes, e colar não cria nem destrói clique.
- **Não há cota de baixo para n.** O tamanho enorme dos exemplos é [juízo]: a hipótese pede que as razões caiam por 4 a
  cada passo, e isso parece exigir muitas cliques pequenas fora das grandes. Não foi provado.
- Para uniões disjuntas de cliques, P = 1 + Σ N_s((1 + x)^s − 1). Que algumas dessas tenham só raízes reais pode ser
  conhecido; a precedência **não foi buscada**.

**Precedência.** 1 consulta WebSearch (modo standard, 2026-11-09): "clique polynomial independence polynomial
real-rooted sufficient condition coefficients a_k^2 >= 4 a_{k-1} a_{k+1} Kurtz graph". Nada encontrado. Isso não é
afirmação de ausência.

Estado: **rascunho**, com parecer de mérito RC-T-284 (sobreviveu à refutação; 2 achados menores aplicados) e conformidade na T-284 (concluída, 2026-11-09). Não promovido à superfície canônica.

### 6p. Fechamento da linha das raízes reais (§6d → §6o)

Pedido do Guilherme (2026-11-10, "fechar a linha"). Esta seção só junta o que está nas seções acima. Não traz número
novo: cada número abaixo repete um que já está na seção citada, com o script dela.

**A pergunta que abriu a linha.** No §6d, a parte "raízes reais" da `OP-972` perguntava se os grafos com garra no
complemento e só raízes reais (8124 até n = 8, `polinomio-volta.js`) cabem numa regra curta em (n, m, t). O
critério de morte (b) da `OP-972` diz que a parte do mapa morre se não houver descrição menor que a lista.

**O que a linha respondeu, degrau por degrau.**

| ω | o que vale | estado | seção |
|---|---|---|---|
| ≤ 2 | sempre só raízes reais (Mantel) | provado; dentro de Chudnovsky–Seymour [LIDO — resumo de busca] | §6d |
| todo | só raízes reais ⟺ as densidades de cliques são as de um k-partido completo inflado (Proposição G) | provado, sem parecer de mérito | §6l |
| 3 | critério exato: 27t ≤ 9mn − 2n³ + 2(n² − 3m)^{3/2} | provado, sem parecer de mérito; a metade t ≥ T₋ é de Fisher 1989 [LIDO — resumo do autor, CMS 1998] | §6k |
| 4 | C4 (m² ≥ 4nt e t² ≥ 4mq) basta | provado; RC-T-284 | §6n |
| todo k ≥ 3 | Ck (c_j² ≥ 4c_{j−1}c_{j+1}, 2 ≤ j ≤ k−1) basta | provado; RC-T-284 | §6o |
| todo k ≥ 3 | Ck tem exemplos desconexos, conexos e 2-conexos | provado; RC-T-285 | §6o |
| 4 | a rota pela (★) não serve: a (★) é falsa sob C4 | refutado; RC-T-285 | §6m |

**Veredito para o critério (b), na parte raízes reais: a hipótese do mapa sobreviveu em ω ≤ 3, e só em parte em
ω ≥ 4.**
- Em ω = 3 a descrição é **uma desigualdade** em (n, m, t). Ela separa todos os casos **dado t ≥ T₋**, que é o
  teorema de Fisher 1989 (corpo não lido) ou de Razborov (lembrado, não lido). O §6k, que dá essa prova, não tem
  parecer de mérito.
- Em ω ≥ 4 há uma regra exata (Proposição G, sem parecer), mas ela pede achar pesos: não é uma descrição menor que
  a lista. O que se tem em forma direta é só **suficiente**: Ck. Em ω = 4 e n = 10, a C4 cobre 18,1% dos grafos reais
  (`omega4-raizes.js`, tabela do §6l). O resto não tem regra curta neste documento; a literatura não foi buscada.

**O que a linha diz do grafo (a volta).**
- "Só raízes reais" depende só das contagens de cliques, e não da forma do grafo. A Proposição G diz isso de modo
  exato. Por isso o §6b marca a propriedade como recuperável pelo I1.
- Em ω = 3, nenhum grafo passa da borda de baixo (Fisher). Raiz não real só aparece acima da borda de cima (§6l,
  "Leitura do §6k por esta régua").
- A hipótese Ck não força forma: vale em grafo desconexo, conexo e 2-conexo (Proposições V, V′ e V″).

**O que a linha diz para o clique máximo, que é o tema do lab** [juízo]. Pouco. ω é o grau de P e se lê direto, e
saber que as raízes são reais não ajuda a achar a clique. O ganho desta linha é para a volta da `OP-972`, não para
um algoritmo de clique.

**O que fica aberto.** Nada disto impede o fechamento:
- grafo 3-conexo que cumpra Ck com ω ≥ 5 [pergunta] (§6o);
- violador da (★) fora dos 4-partidos completos, com n de 11 a 41: não foi buscado (§6m);
- o corpo de Fisher 1989, que é pago e não foi lido (§6k);
- uma prova do critério exato de ω = 3 sem Razborov (§7, item 4);
- precedência: a Proposição G e o Teorema Ck tiveram 1 consulta cada, o que não é afirmação de ausência; a das
  uniões de cliques não foi buscada (§6o).

**Estado.** A linha está fechada como sequência de rodadas: só continua com pedido novo. C4, Ck, V, V′, V″ e a
refutação da (★) têm parecer de mérito (RC-T-284 e RC-T-285). O §6k e a Proposição G não têm. Nada foi promovido à
superfície canônica. Promover exige tarefa nova, com as quatro condições da barra (AGENTS.md §2.5).

## 7. O que está aberto (lista para a próxima rodada)

1. **Precedência da fórmula de todo k** (§3, §4). Ler Hoede & Li 1994 pelo corpo e buscar "Taylor expansion of the
   multivariate independence polynomial". (`OP-972`)
2. ~~I7 recupera conexo e cordal para todo n?~~ **Não:** refutado em n=9 (§6e). §6i: há família infinita
   (lema de colagem, provado) e floresta e cintura SÃO recuperáveis (provado). Aberto: número de componentes entre
   grafos com o mesmo número de ciclos. §6j: bipartido NÃO é recuperável, nem entre conexos (família infinita).
3. **Quais grafos são gêmeos de um join?** (§6c, §6f) Primeira rodada no §6f: o fator (1+x) responde por 72% a 90%
   dos gêmeos, e o lema da folha (provado) explica cerca de 40% desses. §6g: dois lemas para o fator (1+2x),
   provados, explicam só 8% em n=9; o C6 fica de fora. §6h: família infinita P_{2m} ~ P_{m−1} ∪ C_{m+1},
   provada aqui e JÁ CONHECIDA (Zhang 2012; Beaton–Brown–Cameron 2019; Ng 2022, que resolvem caminhos e ciclos por
   inteiro). Aberto: o resto das duas portas e os fatores maiores. Lemas do §6f e do §6g: casos do princípio de
   comates de Zhang 2012.
4. **Desigualdade (n, m, t) para raízes reais em ω = 3** (§6d). RESPONDIDA no §6k (a metade t ≥ T₋ é o teorema de Fisher 1989): exata 27t ≤ 9mn − 2n³ + 2(n² − 3m)^{3/2}; suficiente m² ≥ 4nt. Aberto: uma prova do critério exato sem Razborov (o Corolário 2 já tem uma, no §6n). ω = 4 no §6l: regra geral (Proposição G) provada; Conjectura C4 (m² ≥ 4nt e t² ≥ 4mq ⇒ raízes reais) aberta, zero exceções até n = 10. §6m: C4 provada para 4m ≤ n² (elementar) e vazia acima de 8n²/27; aberta na janela, reduzida à desigualdade (★) q ≤ x·n·(t − T₋) sob C4. §6n: C4 PROVADA inteira, pela raiz de menor módulo (Corolário 3.4 de Csikvári, lido pelo corpo; OP-973 resolvida), e o Corolário 2 do §6k sem Razborov; a (★) foi refutada (K_{19,19,3,1}, fim do §6m). §6o: o análogo para todo ω está provado (Teorema Ck); em ω = 5 há 116 grafos aleatórios de teste; para todo k ≥ 3 a hipótese tem grafo 2-conexo (Proposições V, V′ e V″: blocos em anel; em ω = 5, n = 1260). Aberto [pergunta]: grafo 3-conexo que cumpra Ck com ω ≥ 5. **Linha fechada em 2026-11-10 (§6p)**: o que segue
   aberto aqui só volta com pedido novo.
5. **I9 também quebra?** (§5) A pergunta aberta é onde cada degrau da escada I8 → I9 → … perde informação.
6. **Precedência de I8/I9** (`OP-971`).

## 8. Como reproduzir

```bash
# classes de isomorfismo (binário fora do repositório; ver cabeçalho de gerar-classes.c)
gcc -O2 -o gerar experimentos/gerar-classes.c
node experimentos/fita-pascal-remocao.js
node experimentos/polinomio-por-vertice.js
node experimentos/polinomio-isomorfismo.js <pasta> 9
node experimentos/polinomio-dicionario.js <pasta> 8
node experimentos/polinomio-volta.js <pasta> 8
gcc -O2 -o i7c experimentos/i7-conexo.c && ./i7c <pasta>/c9.bin 9
node experimentos/i7-conexo-confere.js
node experimentos/gemeos-join.js <pasta> 9
node experimentos/gemeos-pendente.js <pasta> 9
node experimentos/gemeos-ciclos.js <pasta> 9 30
node experimentos/i7-floresta-cintura.js <pasta> 9
node experimentos/i7-unicicos.js 13
node experimentos/i7-comates.js 400
node experimentos/i7-bipartido.js <pasta> 9
node experimentos/omega3-raizes.js <pasta> 10 9
node experimentos/omega4-raizes.js <pasta> 10
node experimentos/omega4-direcao.js <pasta> 9
node experimentos/omega4-c4-pecas.js <pasta> 10
node experimentos/omega4-estrela.js <pasta> 10
node experimentos/omega4-c4-prova.js <pasta> 10
node experimentos/omega-geral-ck.js <pasta> 9
node experimentos/omega-geral-aleatorio.js 20000
node experimentos/omega-geral-lema-a.js 9 200000
node experimentos/omega-geral-uniao-cliques.js 3 12 0 construcao
node experimentos/omega-geral-uniao-cliques.js 6 8 8
node experimentos/omega-geral-uniao-cliques.js 3 12 0 construcao moinho
node experimentos/omega-geral-uniao-cliques.js 6 8 8 moinho
node experimentos/omega-geral-uniao-cliques.js 6 6 20 moinho
node experimentos/omega-geral-uniao-cliques.js 3 2 0 forca
node experimentos/omega-geral-uniao-cliques.js 3 12 0 construcao anel
node experimentos/omega-geral-uniao-cliques.js 5 5 20 anel
node experimentos/omega-geral-uniao-cliques.js 6 6 20 anel
node experimentos/omega4-estrela-multipartido.js 150
node experimentos/i9-pares.js <arquivo de candidatos>
```
