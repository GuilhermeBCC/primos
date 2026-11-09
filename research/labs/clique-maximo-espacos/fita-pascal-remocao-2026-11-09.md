---
id: research.labs.clique-maximo-espacos.fita-pascal-remocao-2026-11-09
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

# Fita de Pascal: a fita cheia e a fita sem uma aresta

**Autor intelectual:** Guilherme Farias Lima. A ideia dele: uma fita binária com uma posição por conjunto de
vértices, arrumada como a linha de Pascal (camada k = os C(n,k) conjuntos de k vértices). Grafo completo: tudo 1.
Tirar uma aresta zera todas as cliques que a contêm. Pergunta: qual a relação entre a fita cheia e a removida?
O agente (arquiteto, em chat) escreveu o script, rodou e deduziu as provas curtas.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).

**Consolidado:** o §1–§9d desta nota, mais o mapeamento da volta, estão juntos em
[[research/labs/clique-maximo-espacos/polinomio-de-cliques-consolidado-2026-11-09.md]].

**Precedência interna.** A fita de 2^n bits é a peneira de
[[research/labs/clique-maximo-espacos/relatorio-2026-10-29.md]] §13. A relação de contagem (item 3 abaixo) é o
caso K_n da identidade C(G) − C(G − uv) = x²·C(G[N(u)∩N(v)]) de
[[research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md]] §1, porque em K_n a vizinhança
comum de uv é K_{n−2}. O que é novo aqui: a leitura **posicional** (item 2) e a forma fatorada.

## Como reproduzir

`node experimentos/fita-pascal-remocao.js` (Node `v26.7.0`).

## 1. A fita, n = 5, aresta {0,1} removida

```
cheia     : 1 | 11111 | 1111111111 | 1111111111 | 11111 | 1
sem {0,1} : 1 | 11111 | 0111111111 | 0011011111 | 00011 | 0
camadas cheia = 1,5,10,10,5,1   removida = 1,5,9,7,2,0
```

## 2. Relação posicional (provada; conferida)

**Proposição.** Os zeros da fita sem uv, lidos em ordem, são a fita cheia de K_{n−2} com os bits u e v enfiados
de volta, ligados. Ou seja: fita_removida = fita_cheia − (cópia de K_{n−2} em {u,v} ∪ ·).

*Demonstração.* Zera exatamente S ⊇ {u,v}. Tirar u e v de S dá uma bijeção, que preserva ordem, com os
subconjuntos dos outros n−2 vértices, e em K_{n−2} todos são clique. ∎

Na camada k somem C(n−2, k−2) bits e ficam C(n−2,k) + 2·C(n−2,k−1). A fração que fica é 1 − k(k−1)/(n(n−1)).

Conferência: `(2) aresta única, n=2..12: testes=3575 falhas=0` (camadas, cópia posição a posição e polinômio).

## 3. Relação de contagem (provada; conferida)

Fita cheia = (1+x)^n = (1+x)² · (1+x)^(n−2). Fita sem uv = **(1+2x) · (1+x)^(n−2)**.

O par {u,v} tinha 4 escolhas (nenhum, u, v, os dois): (1+x)² = 1 + 2x + x². Sem a aresta, perde a escolha
"os dois": sobra 1 + 2x. Razão removida/cheia = (1+2x)/(1+x)².

Para m arestas disjuntas: (1+2x)^m · (1+x)^(n−2m), pelo mesmo argumento par a par.
Conferência: `(3) m arestas disjuntas, n=2..12: testes=36 falhas=0`.

Arestas que se tocam não fatoram assim: a contagem geral volta a ser a identidade da vizinhança comum, aplicada
uma aresta por vez.

## 4. Segunda aresta (acréscimo de 2026-11-09)

**Pedido do Guilherme:** remover mais uma aresta e conferir as relações de novo. A menos de simetria há dois casos:
as duas arestas **não se tocam**, ou **se tocam** (dividem um vértice).

```
sem {01},{23}  : 1 | 11111 | 0111101111 | 0000011110 | 00000 | 0   camadas=1,5,8,4,0,0
                 zeros novos: {23} {023} {123} {234} {0234} {1234}
sem {01},{02}  : 1 | 11111 | 0011111111 | 0001001111 | 00001 | 0   camadas=1,5,8,5,1,0
                 zeros novos: {02} {023} {024} {0234}
```

**Relação posicional, passo a passo (provada; conferida).** Tirar uw de G1 = K_n − e1 zera, entre os bits que
ainda eram 1, exatamente {u,w} ∪ S com S clique de G1[N(u)∩N(w)] (mesma prova do §2, agora só sobre os bits
acesos). Os dois casos:

- **não se tocam:** a vizinhança comum é K_{n−2} − e1. Os zeros novos são uma cópia da fita **já removida**, só que
  menor. A fita se repete dentro de si mesma.
- **se tocam:** a vizinhança comum é K_{n−3}, porque o vértice do outro lado de e1 já não é vizinho de u. Os zeros
  novos são uma cópia da fita **cheia** de K_{n−3}.

**Contagem (provada; conferida).**

| caso | polinômio | zeros na camada k |
|---|---|---|
| não se tocam | (1+2x)² · (1+x)^(n−4) | 2·C(n−2,k−2) − C(n−4,k−4) |
| se tocam | (1+3x+x²) · (1+x)^(n−3) | 2·C(n−2,k−2) − C(n−3,k−3) |

*Demonstração.* Do §3, (1+2x)(1+x)^(n−2) menos x² vezes o polinômio da vizinhança comum. Não se tocam:
(1+2x)(1+x)^(n−2) − x²(1+2x)(1+x)^(n−4) = (1+2x)²(1+x)^(n−4). Se tocam:
(1+2x)(1+x)^(n−2) − x²(1+x)^(n−3) = (1+x)^(n−3)·[(1+2x)(1+x) − x²] = (1+3x+x²)(1+x)^(n−3).
Na coluna dos zeros: cada aresta zera 2^(n−2) conjuntos, e os zerados duas vezes são os que contêm as pontas das
duas (4 vértices ou 3), o que dá a subtração. ∎

Leitura do fator: em "se tocam", os 3 vértices {v, a, b} com v no meio têm 5 escolhas permitidas (nenhum, v, a,
b, {a,b}): 1 + 3x + x².

Conferência: `(4) segunda aresta, n=3..10, todos os pares: pares disjuntos=2772 que se tocam=1980 testes=56232 falhas=0`.

## 5. Polinômio por vértice: qualquer grafo, e a fatoração (acréscimo de 2026-11-09)

**Pergunta do Guilherme:** dá para representar qualquer grafo como um polinômio?

**Uma variável x não basta.** O polinômio de cliques conta só quantas há de cada tamanho. Caminho P4 e estrela
K_{1,3} dão os dois `1,4,3` (saída do script abaixo), sendo grafos diferentes.

**Uma variável por vértice basta.** P_G = soma, sobre as cliques S (inclui a vazia), de ∏_{i∈S} x_i. É a fita do
§1 escrita como polinômio. Os termos de grau 2 são as arestas, então P_G devolve G.

**Fatoração (provada; conferida).** Seja H o grafo das arestas ausentes. Então P_G = ∏ sobre os pedaços conexos C
de H de P_{G[C]}.

*Demonstração.* Vértices de pedaços diferentes de H estão ligados em G. Logo S é clique de G ⟺ S∩C é clique de
G[C] para todo pedaço C. As variáveis dos pedaços são disjuntas, então cada termo do produto é uma escolha
independente por pedaço, e cada clique aparece uma vez só. ∎

Fatores fechados: vértice sem ausente → (1 + x_i); ausente isolada uv → (1 + x_u + x_v); duas ausentes va, vb →
(1 + x_v + x_a + x_b + x_a x_b); três ausentes num triângulo → (1 + x_a + x_b + x_c). Trocando cada x_i por x,
caem as fórmulas do §3 e do §4.

`node experimentos/polinomio-por-vertice.js 7`:

```
grafos rotulados n=1..7: 2131019
(a) grau 2 = arestas: falhas=0
(b) P_G = produto dos pedaços das ausentes: falhas=0
(c) formas fechadas dos pedaços com <=3 vértices: pedaços testados=268141 falhas=0
P4       uma variável: 1,4,3,0,0   por vértice: 1 + x0 + x1 + x0x1 + x2 + x1x2 + x3 + x2x3
estrela  uma variável: 1,4,3,0,0   por vértice: 1 + x0 + x1 + x0x1 + x2 + x0x2 + x3 + x0x3
```

2131019 = soma de 2^C(n,2) para n = 1..7, isto é, todos os grafos rotulados até 7 vértices.

**Precedência.** Que o polinômio de cliques de uma junção é o produto dos polinômios é fato conhecido de
polinômio de cliques/independência (complemento de G = união disjunta dos pedaços de H) `[relato: de memória, NÃO
LIDO]`. A leitura nova aqui é ligar isso à fita: cada pedaço de ausentes é um bloco independente da fita.

**Limite (juízo).** A fatoração só ajuda quando H se parte em pedaços pequenos. Em grafo típico, H é conexo, e sobra
um fator só: o problema inteiro.

## 6. Grafos isomorfos e os polinômios: o que cada um separa (acréscimo de 2026-11-09)

**Pedido do Guilherme:** "grafos isomorfos têm o mesmo polinômio?" e aprofundar para descobrir tudo.

**Respostas curtas (provadas).**
- Todo invariante abaixo é calculado sem olhar os nomes dos vértices, então grafos isomorfos dão o mesmo valor.
  Conferido: `renomeações aleatórias (3 por classe, n=2..8): testes=40791 invariante mudou=0`.
- Polinômio por vértice P_G (§5): muda com os nomes; as permutações que o fixam são exatamente os automorfismos.
  Conferido por contagem: soma de n!/|{σ : P_G∘σ = P_G}| = 2^C(n,2) BATE para n = 1..7.
- A volta (mesmo polinômio ⇒ isomorfos) depende do polinômio. Tabela abaixo.

**Invariantes medidos** (`experimentos/polinomio-isomorfismo.js`), uma representante por classe
(`experimentos/gerar-classes.c`; contagens 1, 2, 4, 11, 34, 156, 1044, 12346, 274668, 12005168 para n = 1..10,
as mesmas já conferidas por n!/|Aut| em [[research/labs/clique-maximo-espacos/quatro-cliques-2026-11-03.md]]):

| nome | o que é |
|---|---|
| I1 | P(G) em x: cliques por tamanho |
| I2 | P(G) e P(complemento) |
| I3 | multiconjunto de P(G[N(v)]) (número de cada vértice) |
| I4 | multiconjunto de P(G[N(u)∩N(v)]), pares ligados e não ligados separados (número de cada aresta) |
| I5 | I1 + I3 + I4 |
| I6 | baralho de cliques: multiconjunto de P(G − v) |
| I7 | fita de contagem: soma sobre todo S de x^\|S\| y^e(S) (a fita guarda o nº de arestas, não 0/1) |
| I8 | I7 enraizado: multiconjunto, por vértice v, de soma sobre S∋v de x^\|S\| y^e(S) |

`node experimentos/polinomio-isomorfismo.js <pasta das classes> 9` (valores distintos / classes que dividem valor):

| n | classes | I1 | I2 | I3 | I4 | I5 | I6 | I7 | I8 |
|---|---|---|---|---|---|---|---|---|---|
| 4 | 11 | 9/4 | 11/0 | 11/0 | 11/0 | 11/0 | 11/0 | 11/0 | 11/0 |
| 5 | 34 | 21/21 | 32/4 | 34/0 | 34/0 | 34/0 | 34/0 | 34/0 | 34/0 |
| 6 | 156 | 54/132 | 122/60 | 150/12 | 143/24 | 153/6 | 150/12 | 156/0 | 156/0 |
| 7 | 1044 | 152/991 | 538/712 | 945/178 | 845/336 | 998/90 | 945/178 | 1024/40 | 1044/0 |
| 8 | 12346 | 471/12237 | 2876/11081 | 9761/4204 | 8224/6119 | 11242/2006 | 9761/4204 | 11906/835 | 12346/0 |
| 9 | 274668 | 1638/274384 | 17905/269293 | 180221/137817 | 153599/164618 | 238173/62407 | 180221/137817 | 260799/24911 | 274668/0 |

Menores pares que empatam (saída do script): I1 em n=4, A=[12 03] (caminho) e B=[13 23] (estrela + vértice solto);
I2 em n=5; I3, I4 e I5 em n=6, A=[24 34 05 15] e B=[23 14 05 45]; I7 em n=7; I8 nenhum até n=9.

**I8 em n = 10, todas as classes.** `experimentos/i8-colisoes.c` (hash de I8; hash diferente prova I8 diferente):
`n=10 classes=12005168 pares_com_hash_igual=0`, mesmo resultado em n = 7, 8, 9. **Controle positivo:** cada classe
de n=8 junto de uma cópia renomeada (`experimentos/i8-controle.js`, 24692 grafos) deu
`pares_com_hash_igual=12346`, e os 12346 pares são exatamente (classe, cópia). O crivo estava lendo.

**I8 em grafo difícil.** `node experimentos/i8-quadrados-latinos.js`: os 56 quadrados latinos reduzidos de ordem 5
dão grafos fortemente regulares com os mesmos parâmetros (25, 12, 5, 6). I8 dá 2 valores: 50 quadrados que não são
tabela de grupo, e 6 que são. Separa as duas famílias e não separa dentro delas. O par torre 4×4 × Shrikhande
já cai em I1 (tem 4-clique contra não ter).

**Relações entre eles (provadas).**
- I6 ≡ I3 quando se conhece P(G): P(G − v) = P(G) − x·P(G[N(v)]). As colunas I3 e I6 batem em n ≥ 3; em n = 2
  I6 falha sozinho porque não sabe P(G) (vazio × aresta).
- I8 ≡ (I7, baralho de I7): o polinômio de v é I7(G) − I7(G − v). Logo I8 é função do baralho de Kelly (multiconjunto
  dos G − v), e é **mais fraco** que ele. Se I8 for completo, o baralho também é (conjectura da reconstrução);
  a volta não vale automaticamente.

**O que isto NÃO é (juízo).** I8 olha todos os 2^n conjuntos: custa n·2^n. Não é teste rápido de isomorfismo; o
problema de isomorfismo tem algoritmo quase polinomial (Babai 2016) `[relato: de memória, NÃO LIDO]`. É um
invariante bonito, não um atalho.

**Hipótese (REFUTADA no mesmo dia, ver §8).** I8 separa todos os grafos não isomorfos. Evidência: todas as classes até n = 10 e os
quadrados latinos de ordem 5. Não é prova, e famílias feitas para enganar testes locais (pares CFI, ver
`research/labs/ramsey-isomorfismo-5v/lab.md`) ainda não foram testadas porque têm n ≥ 60. Literatura não lida:
registrada como [[research/oportunidades/OP-971-vao-de-literatura-o-polinomio-enraizado-i8-soma-por-vertice-.md]].

## 7. Literatura (acréscimo de 2026-11-09)

**Pedido do Guilherme:** buscar se I8 já é conhecido. Quatro buscas web e uma leitura. Profundidade marcada por
afirmação (`AGENTS.md` §2.11).

**Makowsky & Rakita, "On Weakly Distinguishing Graph Polynomials", DMTCS 21:1 (2019), arXiv:1810.13300**
`[LIDO — pp. 1–6 de 7+: Introdução, Def. 2–3, Teoremas 1–3, §5.1, início de §5.2]`.
- Definem: P é **fracamente distinguidor** se quase todo grafo tem um "par" (outro grafo, não isomorfo, com o mesmo
  P). P é **quase completo** se quase todo grafo é único para P.
- Teorema 2: os polinômios de clique e de independência são fracamente distinguidores. É o nosso I1 e o I2 na
  versão assintótica: a tabela do §6 mostra I1 empatando em quase tudo já em n = 9 (1638 valores para 274668 classes).
- A prova é contagem: o polinômio de clique tem grau ≈ 2 log n, então há poucos polinômios possíveis e muitos
  grafos. Teorema 3 generaliza para P_Q(G;X) = Σ_{A: G[A]∈Q} X^|A| quando Q tem cliques ou conjuntos independentes
  grandes.
- Página 2: "the status of P-uniqueness remains open" para Tutte, cromático, emparelhamento e característico.

**Por que a contagem deles não alcança I7 nem I8 (dedução, não está no artigo).** I7 tem até (n+1)·(C(n,2)+1)
coeficientes, cada um ≤ 2^n: no máximo (2^n+1)^((n+1)(C(n,2)+1)) = 2^(O(n⁴)) polinômios possíveis, mais que as ≈ 2^(n²/2)/n! classes. A
contagem não força empate. Para I7 o empate existe de fato (medido em n = 7, §6); para I8 nenhum empate foi
achado, e o argumento de contagem não diz nada.

**Reconstrução (só resumo de busca, NÃO LIDO).** A busca devolveu: Cvetković (1973), a pergunta se o polinômio
característico sai do baralho de polinômios, ainda aberta; Sciriha & Stanić, grafos não isomorfos com o mesmo
baralho de polinômios característicos; Gonçalves & Thatte, arXiv:2312.17022 (2023), contagens **enraizadas** no
vértice tirado não saem do baralho em geral `[LIDO — abstract, via página do arXiv]`. Isto toca o I8 de lado: I8
é um baralho de polinômios bivariados (§6), não o polinômio característico.

**Achado vizinho (só resumo de busca, NÃO LIDO).** Tittmann, Averbouch & Makowsky (arXiv:0812.4147) contam
subgrafos induzidos por número de componentes; a busca diz que há um único par de árvores com 10 vértices com o
mesmo polinômio. É a mesma ideia do I7 com outra estatística no lugar das arestas.

**Resultado.** Não achei nenhuma fonte que estude exatamente I7 (vértices × arestas de cada conjunto) nem I8
(a versão por vértice), nem como invariante completo nem com contraexemplo. Ausência medida por **quatro buscas
web**, não por leitura de corpo: vale "as buscas não acharam", não "não existe". O que fica:
1. I1 e I2 fracos: confirmado na literatura `[LIDO]`.
2. I7 não completo: medido aqui (n = 7).
3. I8 completo? **Aberto.** Até n = 10 sim; nenhuma fonte encontrada diz sim ou não.

## 8. Mais evidência sobre I8, e a refutação (acréscimo de 2026-11-09)

**Pedido do Guilherme:** mais evidência sobre "não está provado que I8 sempre funciona".

### 8a. Grafos fortemente regulares (I8 exato, sem hash)

`node experimentos/i8-grafos-duros.js > duros.txt` e `i8-exato duros.txt` (`experimentos/i8-exato.c`, 27 s):

| par | parâmetros | I8 |
|---|---|---|
| T(8) × Chang 1, 2, 3 | SRG(28,12,6,4), mesmo espectro | os quatro diferentes |
| Torre 4×4 × Shrikhande | SRG(16,6,2,2) | diferentes |
| LQ5 grupo × LQ5 não-grupo | SRG(25,12,5,6) | diferentes |
| Paley(25) × LQ5 grupo | SRG(25,12,5,6) | **iguais**, e são isomorfos (busca de `i8-confere-candidatos.js`: `isomorfos=true`) |
| controles T8 × T8ren, Chang1 × Chang1ren | renomeados | iguais, como devem |

Os parâmetros SRG foram conferidos pelo próprio script. Que os Chang não são isomorfos a T(8) foi conferido aqui
(`node experimentos/i8-confere-candidatos.js duros.txt --pares T8,Chang1`: `isomorfos=false  pol. característico
igual=true`).

### 8b. Amostras de grafos regulares, n = 11..20: CONTRAEXEMPLOS

`experimentos/i8-amostra.c` sorteia grafos d-regulares; hash de I8 igual → teste exato de isomorfismo contra os
representantes. **Validação do amostrador** contra a lista completa de n = 10: achou `classes_achadas=21` (d=3) e
`60` (d=4); a contagem por grau em `c10.bin` dá `"3":21,"4":60`.

| n | d | amostras | classes achadas | confirmações de isomorfismo | candidatos |
|---|---|---|---|---|---|
| 11 | 4 | 300000 | 265 | 299735 | 0 |
| 12 | 3 | 300000 | 93 | 299907 | 0 |
| 12 | 4 | 300000 | 1542 | 298458 | **1** |
| 12 | 5 | 300000 | 7797 | 171317 | **5** |
| 13 | 4 | 200000 | 10704 | 189296 | **2** |
| 14 | 3 | 200000 | 536 | 199464 | 0 |
| 14 | 4 | 100000 | 57792 | 42208 | **4** |
| 16 | 3 | 60000 | 4007 | 55993 | **4** |
| 16 | 4 | 40000 | 39895 | 105 | 0 |
| 18 | 3 | 15000 | 12207 | 2793 | **3** |
| 20 | 3 | 4000 | 3980 | 20 | 0 |
| 12 | G(n,½) | 300000 | 300000 | 0 | 0 |

**Conferência independente** (`node experimentos/i8-confere-candidatos.js cand.txt`, com os pares de n=12, d=4 e
d=5): I8 recalculado de forma **exata** em JS, isomorfismo por outro caminho (cores 1-WL, sem I8, + busca
exaustiva), e polinômio característico exato (Bareiss em BigInt, x = 0..n):

```
par 1 (n=12, arestas 24): I8 exato igual=true  isomorfos=false  pol. característico igual=false
par 2 (n=12, arestas 30): I8 exato igual=true  isomorfos=false  pol. característico igual=true
par 3 (n=12, arestas 30): I8 exato igual=true  isomorfos=false  pol. característico igual=false
par 4 (n=12, arestas 30): I8 exato igual=true  isomorfos=false  pol. característico igual=true
```

**Proposição (refutação; prova por cálculo exato).** I8 não é invariante completo. O par 1, dois grafos 4-regulares
com 12 vértices, tem I8 igual e polinômio característico diferente; polinômio característico diferente basta para
não serem isomorfos, sem depender de nenhuma busca:

```
A: 0-2 1-2 2-3 0-4 1-4 2-5 3-5 1-6 4-7 5-7 0-8 3-8 6-8 4-9 5-9 8-9 1-10 6-10 7-10 9-10 0-11 3-11 6-11 7-11
B: 0-1 0-3 2-3 0-4 2-4 3-6 4-6 5-6 1-7 3-7 5-7 2-8 6-8 0-9 2-9 5-9 1-10 5-10 8-10 9-10 1-11 4-11 7-11 8-11
```

**O que fica de pé.**
- I8 separa **todos** os grafos com até 10 vértices (§6, exaustivo) e os 4-regulares de 11 vértices que a amostra
  achou (265 classes). O menor contraexemplo tem 11 ou 12 vértices: n = 11 não foi varrido inteiro.
- Os contraexemplos aparecem em grafos regulares, onde o grau não ajuda. Em G(12, ½), 300000 grafos sem empate.
- I8 separou os grafos de Chang de T(8), que têm o mesmo espectro. E há pares com I8 igual e espectro diferente
  (par 1). Então I8 e o espectro não se contêm: cada um vê coisas que o outro não vê.
- Leitura do ganho (juízo): I8 é muito forte para um invariante de contagem, mas não fecha o isomorfismo. Isso bate
  com a literatura do §7: nenhum polinômio conhecido é completo.

**Correção do §6.** A linha "Hipótese (aberta)" do §6 passou a dizer "REFUTADA no mesmo dia, ver §8". A evidência
de lá continua correta; foi a extrapolação que caiu.

## 9. Limites e dicionário polinômio ↔ grafo (acréscimo de 2026-11-09)

**Perguntas do Guilherme:** dá para explorar os limites? Quanto do conhecimento de polinômios dá para aplicar a
grafos?

### 9a. Dicionário (P = polinômio de cliques, com a vazia)

`node experimentos/polinomio-dicionario.js <pasta das classes> 8`, todas as 13598 classes com n = 1..8:

```
D1 P(1)=cliques, grau=ω, x¹=n, x²=arestas: classes=13598 falhas=0
D2 P' = soma_v P(N(v)):               classes=13598 falhas=0
D3 P'' = 2·soma_aresta P(N(u)∩N(v)):  classes=13598 falhas=0
D6 P^(k)/k! = soma_{k-cliques T} P(N(T)), k=1..4: testes=54392 falhas=0
D4 P(−1) = 1 − χ(complexo de cliques): classes=13598 falhas=0
D5 n<=8: P(G) é produto de dois P menores em 5729 classes; dessas, 4244 com complemento CONEXO (fatoração sem razão no grafo)  ex.: n=4 P=1,4,3
R1 n<=8: complemento sem garra: 1715 classes, raízes não reais=0
   complemento COM garra: 11883 classes, das quais 8124 ainda têm só raízes reais
R2 n<=8: raiz de menor módulo real, negativa e única: classes=13590 falhas=0 resolvidas exatamente por Sturm (só raízes reais)=9831, numéricas com raiz mínima múltipla=1
```

| operação no polinômio | fato no grafo | estado |
|---|---|---|
| P(1), grau, coef. de x e de x² | nº de cliques, ω, n, nº de arestas | conferido, 0 falhas |
| derivada P' | soma dos polinômios das vizinhanças (o "número de cada vértice") | provado, 0 falhas |
| 2ª derivada P'' | 2 × soma dos polinômios das vizinhanças comuns das arestas (o "número de cada aresta") | provado, 0 falhas |
| k-ésima derivada / k! | soma, sobre as k-cliques T, do polinômio da vizinhança comum de T | provado, 0 falhas em 54392 testes |
| P(−1) | 1 − característica de Euler do complexo de cliques (topologia) | provado, 0 falhas |
| subtração | tirar uma aresta (§1 de `aresta-pascal-vizinhanca-2026-11-08.md`) | provado |
| produto | complemento desconexo, um fator por pedaço (§5) | provado; **a volta falha**: 4244 classes fatoram sem razão no grafo, a menor é o caminho P4, 1+4x+3x² = (1+x)(1+3x) |
| só raízes reais | vale se o complemento não tem garra (Chudnovsky–Seymour) | 0 falhas em 1715 classes; **a volta falha**: 8124 de 11883 com garra também têm só raízes reais |
| raiz de menor módulo | real, negativa e única (Goldwurm–Santini) | 0 falhas em 13590 (9831 resolvidas exatamente por Sturm) |

*Prova de D6 (derivadas).* Cada clique S com s vértices dá x^s; a k-ésima derivada dividida por k! dá C(s,k)·x^(s−k).
Do outro lado, S aparece uma vez para cada k-subconjunto T ⊆ S (T é clique e S − T está na vizinhança comum de T),
contribuindo x^(s−k); são C(s,k) subconjuntos. Os dois lados batem termo a termo. ∎ D2 e D3 são k = 1 e k = 2.

*Prova de D4.* P(−1) = Σ_k (−1)^k c_k = 1 − Σ_{k≥1} (−1)^(k−1) c_k = 1 − χ, porque uma clique de k vértices é uma face
de dimensão k−1. ∎

Os dois teoremas de raízes estão marcados `[relato: de memória, NÃO LIDO]` no script. Aqui eles foram **conferidos**
nos grafos pequenos, não lidos.

**Leitura (juízo).** A álgebra de polinômios **traduz** bem: derivada, avaliação, produto, subtração e raízes têm um
significado no grafo. Mas a tradução só vale num sentido. As voltas (fatora ⇒ grafo partido; raízes reais ⇒ sem
garra) falham em milhares de casos, porque o polinômio esqueceu informação.

### 9b. O limite: subir de vértice (I8) para par (I9)

I9 = multiconjunto, por par {u,v} marcado como ligado ou não, de Σ_{S ⊇ {u,v}} x^|S| y^e(S). É o "número da aresta"
do lab, em versão de duas variáveis. Custo: n²·2^n.

1. Os 19 pares de contraexemplo do I8 coletados (n = 12..18): `i8-confere-candidatos.js` dá 19 de 19 não isomorfos
   (16 com polinômio característico diferente, sem busca). `node experimentos/i9-pares.js todos-candidatos.txt`:
   `total=19  I8 exato igual=19  I9 separa=19`.
2. Amostrador em modo 9 (`i8-amostra.c`, 5º argumento `9`), com as mesmas sementes da tabela do §8b:

| n | d | amostras | classes | confirmações de isomorfismo | empates não isomorfos |
|---|---|---|---|---|---|
| 12 | 4 | 300000 | 1542 | 298458 | 0 (I8: 1) |
| 12 | 5 | 300000 | 7797 | 171317 | 0 (I8: 5) |
| 13 | 4 | 200000 | 10704 | 189296 | 0 (I8: 2) |
| 14 | 3 | 200000 | 536 | 199464 | 0 |
| 14 | 4 | 100000 | 57792 | 42208 | 0 (I8: 4) |
| 15 | 4 | 60000 | 57703 | 2297 | 0 |
| 16 | 3 | 60000 | 4007 | 55993 | 0 (I8: 4) |
| 16 | 4 | 40000 | 39895 | 105 | 0 |
| 18 | 3 | 15000 | 12207 | 2793 | 0 (I8: 3) |
| 20 | 3 | 4000 | 3980 | 20 | 0 |

As confirmações são o controle positivo: o hash do I9 é igual nas cópias isomorfas, e o teste exato as reconhece.

**O que isto mostra e o que não mostra.**
- Subir um degrau (vértice → par) separou tudo o que foi medido. É evidência, não prova: são amostras.
- Hipótese (aberta): I9 também falha em algum n maior, como I8 falhou em 12. Motivo para esperar isso (juízo):
  cada degrau é um resumo, e no §9a todos os resumos perderam informação. Há uma escada I8 ⊂? I9 ⊂? I10 … que
  termina no grafo inteiro quando a raiz tem n vértices. Onde cada degrau quebra não foi medido.
- Os pares CFI, feitos para enganar testes por contagem local, têm n ≥ 60; com custo n²·2^n, estão fora do alcance.

### 9c. Resumo do que se sabe agora

1. Polinômio com uma variável por vértice = o grafo (§5). Exato, mas não ajuda a comparar.
2. Polinômios resumidos traduzem operações (9a), mas cada um empata grafos diferentes a partir de algum n:
   I1 em 4, I2 em 5, I3/I4/I5 em 6, I7 em 7, I8 em 12 (ou 11: n = 11 não foi varrido inteiro). I9 sem empate até 20 nas amostras.
3. Quanto mais alto o ponto de vista (cliques → vértice → par), mais grafos o polinômio separa, e maior o custo.

### 9d. O dicionário na literatura (busca de 2026-11-09)

Pedido do Guilherme: o dicionário do 9a está na literatura? Resposta curta: **o sentido de ida, quase todo, sim; a
volta é um problema aberto conhecido.** O polinômio de cliques de G é o polinômio de independência do complemento,
então a literatura de "independence polynomial" vale aqui inteira.

| regra do 9a | na literatura | profundidade da leitura |
|---|---|---|
| P' = Σ_v P(N(v)) | Hoede & Li (1994), *Discrete Math.* 125:219–228; forma parecida em Li & Gutman | [LIDO — Teorema 3.3 de arXiv:2205.08133, que atribui]; Hoede-Li **não lido** |
| P''/2 = Σ_arestas P(N(u)∩N(v)) | arXiv:2205.08133, Teorema 3.4, dita "nova, até onde sabemos" | [LIDO — §1–5 pelo HTML ar5iv] |
| P^(k)/k! = Σ_{k-cliques T} P(N(T)), **todo k** | **não achado.** arXiv:2205.08133 tem só k = 3, para G conexo e sem K5 (Teorema 4.3), e diz que não há fórmula para derivadas altas na literatura | [LIDO — §4–5 do mesmo] |
| P(−1) = 1 − χ do complexo de cliques | conhecido: I(G;−1) = −χ̃ do complexo de independência (arXiv:1706.00863, 2409.14576) | [LIDO — resumo de busca]; corpo não lido |
| produto ⇐ complemento desconexo | conhecido e imediato; a volta falha e é conhecida: i(C_p) divide i(C_{pⁿ}) (arXiv:1810.05317, Cor. 3.11) | [LIDO — §1–4 pelo HTML ar5iv] |
| multivariado irredutível ⇔ conexo | Scott & Sokal, arXiv:cond-mat/0309352, Prop. 2.30 (forma geral, domínio de integridade) | [LIDO — resumo de busca]; corpo não lido |
| sem garra ⇒ raízes reais | Chudnovsky & Seymour (2007); a volta falha e isso é conhecido; caracterização completa **aberta** | [LIDO — resumo de busca] |
| raiz de menor módulo real | Goldwurm & Santini (2000), citado em Levit-Mandrescu | [LIDO — resumo de busca] |

**A fórmula de todo k.** Prova em duas linhas, por contagem dupla: P^(k)/k! = Σ_C C(|C|,k) x^{|C|−k}. Escolher
um conjunto T de k vértices dentro da clique C é o mesmo que escolher primeiro uma k-clique T e depois uma clique
C∖T dentro de N(T), o conjunto dos vizinhos comuns de T. Não pede conexo nem sem K5. A ausência dela em
arXiv:2205.08133 **não** prova que ela falta em toda a literatura: é a forma de Taylor do polinômio multivariado, e
a busca foi curta (6 consultas). Registro como vão de precedência, não como novidade.

**A volta (o que o 9a mostrou falhar) já é estudada com outros nomes:**
- "independence equivalent / independence unique" = quais grafos têm o mesmo polinômio. Pouco se sabe além de
  caminhos, ciclos, aranhas, grafos-limiar e circulantes (arXiv:1810.05317 e resumos de busca).
- caracterizar raízes reais além de sem-garra: aberto.
- "fatora sem o complemento partir": conhecido para ciclos; as 4244 fatorações acidentais do 9a não foram
  comparadas com nada publicado.

O que não se achou em lugar nenhum: os invariantes enraizados I8/I9 (já em OP-971).
