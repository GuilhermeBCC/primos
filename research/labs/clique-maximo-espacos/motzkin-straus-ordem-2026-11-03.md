---
id: research.labs.clique-maximo-espacos.motzkin-straus-ordem-2026-11-03
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-03
atualizado_em: 2026-11-03
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Densidade como ordem: Motzkin–Straus guiando a MCQ

**Autor intelectual:** Guilherme Farias Lima. A ideia é dele: "encontrar o clique máximo é como medir uma
densidade; o local de maior densidade esconde o maior clique". O agente (arquiteto, em chat) ligou a ideia a
Motzkin–Straus, escreveu o script, rodou e registrou.

**Estado:** exploratório. Não passou por `revisor-critico` nem por `revisor-integrador` (`AGENTS.md` §2.5).

## Precedência interna (lida antes de escrever)

- [[research/labs/clique-maximo-espacos/camada-de-bits-2026-11-02.md]], seção "Algum modo olha o grafo inteiro de
  uma vez?": o lab já mediu o replicador partindo do centro como **resposta** (`experimentos/grafo-inteiro.js`).
  Ele acertou ω em 8 de 11 grafos, e só 5 desses acertos estavam certificados. O que é novo aqui: usar o
  replicador como **ordem** e **piso** de uma busca exata, e medir no pior caso.
- [[research/labs/clique-maximo-espacos/regras-de-exclusao.md]]: o placar é o número de passos no PIOR caso
  (X13, X23), sem escolher o método por família (X22).

## A ideia

Motzkin–Straus diz que o máximo de xᵀAx, com x ≥ 0 e soma 1, vale 1 − 1/ω `[NÃO LIDO — de memória]`. O motor da
prova são as arestas **ausentes**: entre dois vértices não ligados, mover peso de um para o outro muda a nota em
linha reta, e então dá para esvaziar um dos lados sem perder nota. É o modo B (apagar pelas arestas ausentes) de
`camada-de-bits-2026-11-02.md`, só que em versão contínua `[juízo]`.

A dinâmica do replicador, x ← x∘(Ax)/(xᵀAx), partindo do centro, sobe até um máximo **local**. A "areia" final x
dá uma nota para cada vértice. A hipótese testada: ordenar os vértices por essa nota, e usar como piso o clique
guloso nessa ordem, baixa o pior caso da MCQ.

## Medição

Script: `node experimentos/motzkin-straus-ordem.js 6`. O passo elementar é o mesmo de `pior-caso-passos.js`:
uma operação sobre um conjunto X custa |X|. O replicador é cobrado por volta: ler N(i) de cada vértice (2m) e
normalizar (n).

Métodos, todos MCQ (cores gulosas, poda tamanho + cor ≤ recorde):

| método | ordem | piso | custo extra cobrado |
|---|---|---|---|
| MCQ | rótulos do jeito que vêm | 0 | nenhum |
| grau | grau decrescente | clique guloso na ordem | contar os graus |
| MS | areia do replicador até parar (teto de voltas: `T = 500` em `replicador()` no script) | clique guloso na ordem | todas as voltas |
| MS-2, MS-4, MS-8 | areia depois de 2, 4 e 8 voltas | clique guloso na ordem | as voltas feitas |
| MS-sem-custo | igual ao MS | igual ao MS | **nenhum** (oráculo, só para isolar a ordem) |

Saída (2026-11-03):

```
(1) pior caso EXATO, todos os grafos rotulados de n = 3..6; célula = maior número de passos (ω, nós)
n | MCQ                    | grau                   | MS                     | MS-2                   | MS-4                   | MS-8                   | MS-sem-custo
3 | 31 (ω=3, 4 nós)        | 30 (ω=3, 1 nós)        | 36 (ω=2, 1 nós)        | 36 (ω=2, 1 nós)        | 36 (ω=2, 1 nós)        | 36 (ω=2, 1 nós)        | 24 (ω=3, 1 nós)
4 | 54 (ω=4, 5 nós)        | 48 (ω=4, 1 nós)        | 5028 (ω=2, 1 nós)      | 62 (ω=3, 1 nós)        | 90 (ω=3, 1 nós)        | 146 (ω=3, 1 nós)       | 36 (ω=4, 1 nós)
5 | 85 (ω=5, 6 nós)        | 70 (ω=5, 1 nós)        | 9542 (ω=3, 1 nós)      | 94 (ω=4, 1 nós)        | 140 (ω=4, 1 nós)       | 232 (ω=4, 1 nós)       | 50 (ω=2, 2 nós)
6 | 125 (ω=6, 7 nós)       | 111 (ω=4, 5 nós)       | 15058 (ω=4, 1 nós)     | 132 (ω=5, 1 nós)       | 200 (ω=5, 1 nós)       | 336 (ω=5, 1 nós)       | 73 (ω=2, 3 nós)

(2) busca adversarial (limite de BAIXO do pior caso): 4 partidas × 1500 trocas de aresta por método; célula = passos (ω, nós)
n  | MCQ                      | grau                     | MS                       | MS-2                     | MS-4                     | MS-8                     | MS-sem-custo
10 | 482 (ω=5, 17 nós)        | 266 (ω=4, 7 nós)         | 47142 (ω=8, 1 nós)       | 420 (ω=6, 8 nós)         | 618 (ω=5, 6 nós)         | 932 (ω=9, 1 nós)         | 209 (ω=6, 3 nós)
14 | 2790 (ω=7, 96 nós)       | 756 (ω=8, 16 nós)        | 95258 (ω=12, 1 nós)      | 1032 (ω=11, 12 nós)      | 1174 (ω=7, 15 nós)       | 1999 (ω=10, 11 nós)      | 585 (ω=6, 14 nós)
18 | 5688 (ω=9, 94 nós)       | 2725 (ω=8, 47 nós)       | 159406 (ω=16, 1 nós)     | 1901 (ω=13, 16 nós)      | 2386 (ω=13, 15 nós)      | 3036 (ω=7, 23 nós)       | 981 (ω=6, 21 nós)

CONFERENCIA | ω de todos os métodos = força bruta em 33948 grafos, 0 divergência(s)
```

## Leitura

1. **O replicador completo morre pelo custo.** Até ele parar, gasta de 5028 passos (n = 4) a 159406 (n = 18),
   e isso é de dez a cem vezes o pior caso inteiro da MCQ no mesmo n.
2. **A ordem que ele dá é boa.** O MS-sem-custo teve o menor pior caso em toda linha das duas tabelas. Mas ele
   é um oráculo: não é candidato, só mostra que a informação da areia vale alguma coisa.
3. **As versões baratas não batem o grau.** No exaustivo, MS-2 perde para o grau em n = 4, 5 e 6. Na busca
   adversarial, ganha em n = 18 (1901 contra 2725) e perde em n = 10 e 14. Mais voltas pioram: o custo cresce
   mais rápido que o ganho de ordem.
4. **Por que a ordem por grau já é Motzkin–Straus com uma volta** `[juízo; conta de uma linha]`: no centro,
   x = 1/n, então (Ax)_i = grau(i)/n e a primeira volta ordena pelo grau. O que o MCQ-por-grau faz é a
   primeira volta do replicador. As voltas seguintes custam 2m + n cada.

## Ressalvas

- A busca adversarial é ruidosa. Numa primeira rodada do mesmo script, antes de entrarem as colunas MS-2, MS-4 e
  MS-8 (que mudam a sequência aleatória), a MCQ deu 14555 passos em n = 18, contra 5688 nesta. Ela dá só um
  limite de baixo, e cada método foi atacado em grafos diferentes. O exaustivo (n ≤ 6) é a única parte exata.
- O exaustivo vai só até n = 6, onde quase todo método resolve em 1 a 7 nós. É pequeno demais para mostrar
  crescimento.
- O clique guloso que serve de piso entra nos métodos "grau" e "MS", mas não na MCQ pura. Parte do ganho de
  "grau" sobre MCQ vem desse piso, e não só da ordem.
- Os enunciados de Motzkin–Straus e do replicador são de memória `[NÃO LIDO]`.

## Conclusão (juízo)

A densidade de Motzkin–Straus **aponta** bem para o clique: a ordem que ela dá é a melhor medida aqui. Mas
calcular essa densidade custa mais que a busca que ela poupa. Isso repete a lição da regra X11 ("não gastar mais
conferindo do que a busca economiza") e a do espectro em `camada-de-bits-2026-11-02.md`.

**Pergunta que sobra** `[hipótese]`: existe uma conta tão barata quanto o grau (uma leitura de cada N(i)) que
chegue perto da ordem do MS-sem-custo? O teste está pronto: é só acrescentar uma linha a `METODOS` no script.
