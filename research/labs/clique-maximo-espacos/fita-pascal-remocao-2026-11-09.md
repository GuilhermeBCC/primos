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
