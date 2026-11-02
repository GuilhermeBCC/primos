---
id: research.labs.clique-maximo-espacos.aresta-primo-triangulo-2026-11-02
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-02
atualizado_em: 2026-11-02
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Aresta-primo: um mod decide se existe triângulo?

**Autor intelectual:** Guilherme Farias Lima. A pergunta dele: dando um primo a cada aresta,
dá para saber "instantaneamente" se existe um 3-clique com uma operação como o mod? O objetivo é
atacar o gargalo do cruzamento arestas × cliques. O agente (arquiteto, em chat) escreveu o
script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador`
(`AGENTS.md` §2.5).

## Precedência interna (conferida em 2026-11-02, depois da pergunta do Guilherme)

Quase tudo aqui **já estava** em [[research/labs/clique-maximo-espacos/relatorio-2026-10-29.md]] §11
(2026-11-01), lido com `sed -n 241,330p relatorio-2026-10-29.md`:

- a regra exata "S é clique ⟺ N mod P_S = 0" é o `porMod` de `experimentos/cliques-duas-cores.html`
  (l. 696–705) e o teste de `teste-camada-instantanea.js`;
- "um mod só não decide; M + tabela decide" já estava medido em `uma-operacao-primos-5v.js`, com o
  mesmo menor M = 4154 para K3 em n = 5 (a Parte 1 abaixo reencontra esse número);
- "primo por vértice ganha de primo por aresta" já estava em `vertice-primo-mdc.js`.

O que este documento acrescenta: a Parte 1 em n = 4, e a Parte 2 (custo em grafos sem triângulo,
n = 30 e 60). O resto é repetição, registrada como tal.

## Como reproduzir

Em `experimentos/`, com Node (`v26.7.0` na medição):

```
node aresta-primo-triangulo.js
```

## Montagem

- N = produto dos primos das arestas presentes.
- Triângulo {a,b,c}: t = p_ab · p_ac · p_bc.
- **Regra exata (dedução):** o triângulo existe ⟺ N mod t = 0. Os primos são distintos, então t
  divide N exatamente quando as três arestas estão em N.

## Parte 1 — um único M fixo, que só depende de n

Pergunta: existe um M fixo tal que o resto N mod M já diga "tem triângulo" ou "não tem"? Saída:

```
PARTE 1 | n=4 | grafos=64   | maior N=30030      | menor M que decide=137  | M/grafos=2.14
PARTE 1 | n=5 | grafos=1024 | maior N=6469693230 | menor M que decide=4154 | M/grafos=4.06
```

O M existe e é muito menor que N. Mas ele funciona como um **endereço de tabela**: é preciso
saber, para cada resto, se ele corresponde a "tem" ou "não tem". O menor M foi de 2 a 4 vezes o
número de grafos (64 e 1024), e o número de grafos cresce como 2^(n(n−1)/2). Então a tabela
precisa ser exponencial. O "instantâneo" fica pago por uma tabela com uma entrada para cada
grafo possível (juízo, sobre n=4 e n=5).

## Parte 2 — custo da regra exata contra o teste por bits

O teste por bits diz que há triângulo se alguma aresta uv tem um vizinho comum, ou seja, se a
máscara dos vizinhos de u AND a de v ≠ 0. É o mesmo que dar um primo a cada **vértice** e usar
mdc (ver `primos-vs-bits-2026-10-29.md`). Saída:

| n | p | sem triângulo (bipartido) | bits de N | mods | ms (mod) | ANDs | ms (bits) | mesma resposta |
|--:|--:|:-:|--:|--:|--:|--:|--:|:-:|
| 30 | 0.1 | não | 479 | 1441 | 0.3 | 11 | 0.02 | sim |
| 30 | 0.3 | não | 1281 | 162 | 0.0 | 1 | 0.00 | sim |
| 60 | 0.2 | não | 4137 | 44 | 0.0 | 1 | 0.00 | sim |
| 30 | 0.5 | sim | 1130 | 4060 | 0.8 | 115 | 0.07 | sim |
| 60 | 0.5 | sim | 5652 | 34220 | 15.8 | 469 | 0.10 | sim |

- **No pior caso (não há triângulo), o mod precisa testar todos os trios:** 34220 mods, que
  são todos os trios de 60 vértices (`node -e` com 60·59·58/6 dá 34220), cada um num número de 5652 bits. Os bits fazem 469 ANDs, um por aresta presente.
- O mod sobre N **não pula trabalho**: cada mod lê o número inteiro, e N carrega o grafo
  inteiro (um primo por aresta).

## O que isso mostra (juízo)

1. Nenhuma operação sobre um número que guarda o grafo é mais barata do que ler esse número.
   "Instantâneo" é impossível no sentido forte: qualquer método precisa ao menos ler as
   arestas.
2. Primo por **aresta** é pior que primo por **vértice**. O teste por vértice (mdc das
   vizinhanças, ou AND de máscaras) olha uma vez cada aresta; o teste por aresta olha cada trio.
3. O melhor caminho conhecido para triângulo é a multiplicação de matrizes: traço(A³)/6 conta
   os triângulos, em tempo de multiplicação de matrizes, abaixo de n³ [relato: Itai–Rodeh 1978,
   não lido]. É a "operação matemática única" que existe de verdade, e ela trabalha
   com uma tabela n×n, não com um número só.

## Limites

- A parte 1 é exaustiva só em n=4 e n=5.
- A parte 2 usa um grafo por linha, e os tempos vêm de uma execução.
