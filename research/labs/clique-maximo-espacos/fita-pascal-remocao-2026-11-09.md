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

**Hipótese (aberta).** I8 separa todos os grafos não isomorfos. Evidência: todas as classes até n = 10 e os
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
