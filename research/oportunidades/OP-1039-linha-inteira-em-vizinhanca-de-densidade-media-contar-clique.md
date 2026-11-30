---
id: OP-1039
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: research/labs/clique-maximo-espacos/pascal-porcentagem-2026-11-28.md §18d
destino: lab
criado_em: 2026-11-30
atualizado_em: 2026-11-30
---

# OP-1039 — Linha inteira em vizinhanca de densidade media: contar cliques em bloco no modelo estrito

## Oportunidade

Pergunta: existe um método exato para a linha inteira de toda aresta que fique abaixo da LISTA estrita, na mesma
ordem, na média de `G(n,p)` com `p = 0.5` e `n = 20` e `25`? O método teria de contar vários cliques numa escrita
mesmo em vizinhança de densidade média. Um exemplo é o pivô com 2 ou mais ausentes, com inclusão–exclusão sobre eles.

## Por que vale

No §18 do relatório pascal-porcentagem-2026-11-28, F23 fica abaixo da LISTA estrita só quando os triângulos vêm em
cliques grandes. Com triângulos espalhados, nem o oráculo que escolhe entre F22 e F23 por vértice fica abaixo: em
`G(25, 0.5)`, `4024` contra `2439` (saída `experimentos/pascal-porcentagem-linha-triangulos.saida.txt`). É o regime
em que o pedido do Guilherme, *"mais barata também com muitos triângulos"*, ficou sem resposta.

## Custo estimado

Horas a dias de experimento no lab. O que encarece é a escrita, não a consulta: na árvore de F19 as consultas e os
vértices guardados já ficam abaixo dos da LISTA, e o custo está nas escritas. O §18d diz por que um pivô com
até 1 ausente quase não aparece com `p ≤ 0.7`. Inclusão–exclusão com `t` ausentes pode custar `2^t` termos por nó.

## Critério de morte

A oportunidade morre se nenhum método exato ficar abaixo da LISTA estrita na mesma ordem, na média de 30 grafos de
`G(n, 0.5)` com `n = 20` e `25` (seed 1 do script `pascal-porcentagem-linha-triangulos.js`), cobrando tudo como no
§17a. Também morre se ficar provado que, nesse modelo, a linha inteira custa pelo menos o que a LISTA custa em
`G(n,p)` com `p ≤ 0.7`.

## Busca de duplicata

Foi lida a OP-1036, de 2026-11-29, que é vizinha. Ela pede consultar menos que a LISTA no esparso, no modelo do
§14. Esta pede escrever menos, no modelo estrito, em densidade média. Não houve busca por termo nas outras
oportunidades abertas.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
