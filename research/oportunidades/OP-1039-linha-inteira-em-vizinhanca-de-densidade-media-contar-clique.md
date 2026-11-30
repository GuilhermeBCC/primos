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
`G(25, 0.5)` e na ordem de grau, `3520` contra `2439` (saída
`experimentos/pascal-porcentagem-linha-triangulos.saida.txt`). O mesmo vale para `K_n` menos um emparelhamento, que é
denso: em `K16` menos emparelhamento, F23 gasta `42624` contra `22928` (saída `-estruturados.saida.txt`). É o regime
em que o pedido do Guilherme, *"mais barata também com muitos triângulos"*, ficou sem resposta.

## Custo estimado

Horas a dias de experimento no lab. O §18d dá o motivo [juízo, não medido]: o pivô com até 1 ausente quase não
aparece com `p ≤ 0.7`, e sem pivô a folha não conta em bloco. Inclusão–exclusão com `t` ausentes pode custar `2^t`
termos por nó.

## Critério de morte

O critério é operacional. A oportunidade morre se as variantes de F23 com pivô de até `t = 2` e até `t = 3` ausentes
ficarem acima da LISTA estrita na média de 30 grafos de `G(n, 0.5)` com `n = 20` e `25`. As condições são:

- tratamento por inclusão–exclusão sobre os ausentes;
- seed 1 do script `pascal-porcentagem-linha-triangulos.js`;
- ordem de grau crescente nas duas, sem cobrança;
- cobrança de tudo como no §17a.

Morre também se ficar provado que, nesse modelo, a linha inteira custa pelo menos o que a LISTA custa em `G(n,p)` com
`p ≤ 0.7`.

A morte pela primeira via é por esgotamento destas duas variantes. Ela não responde à pergunta geral, que fica como
vão registrado no relatório. Se uma das variantes ficar abaixo, a tarefa derivada entrega esse método com a medida, e
a oportunidade se encerra pelo artefato.

## Busca de duplicata

Foi lida a OP-1036, de 2026-11-29, que é vizinha. Ela pede consultar menos que a LISTA no esparso, no modelo do
§14. Esta pede escrever menos, no modelo estrito, em densidade média. Não houve busca por termo nas outras
oportunidades abertas.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
