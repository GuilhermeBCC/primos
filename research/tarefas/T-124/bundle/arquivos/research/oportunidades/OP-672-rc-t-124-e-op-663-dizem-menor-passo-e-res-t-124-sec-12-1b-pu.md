---
id: OP-672
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-124
papel_alvo: agente-cientifico
criado_em: 2026-09-08
atualizado_em: 2026-09-23
---

# OP-672 — RC-T-124 e OP-663 dizem 'menor passo' e RES-T-124 sec. 12.1b publica 'passo minimo' com outro valor (0,0848 contra 0,0540 em fneg2): o piso de Q1 e o menor passo que CHEGA a uma posicao INTERIOR, e sem essa definicao o conserto de OP-663 bate numa contradicao aparente

## Oportunidade

`RC-T-124` achado 1 e `OP-663` item 1 tabulam, para `fneg2` (a estatistica PRIMARIA), *"menor
passo (piso) = `0,0848`"*, e `OP-663` manda no criterio de morte *"recalculado o menor passo das
22 curvas a partir das tabelas publicadas"*. Mas `RES-T-124` sec. 12.1b ja publica, sob o nome
`passo minimo`, o valor **`0,0540`** para a mesma curva. Quem executar o conserto le os dois e
encontra dois numeros para o mesmo nome.

**Os dois estao certos e medem coisas diferentes**, e a diferenca e o que precisa ficar escrito.
Da tabela de `RES-T-124` sec. 12.1b (`fneg2` em D1, cinco degraus):

| de k | para k | passo |
|--:|--:|--:|
| 0 | 1 | +0,1367 |
| 1 | 2 | +0,1180 |
| 2 | 3 | +0,0847 |
| 3 | 4 | +0,0540 |

`Q1` so credita extremo interior em `k` de `{1,2,3}`; `k = 0` e `k = 4` sao borda. Numa curva
monotona crescente, rebaixar `f(k)` produz minimo interior em `k` quando o rebaixamento excede o
passo que **chega** em `k`. Os passos que chegam a posicao interior sao portanto os tres
primeiros, e o menor deles e **`0,0847`** (o `0,0848` de `RC-T-124` e `0,4740 - 0,3892` da tabela
de sec. 4, mesma quantidade antes do arredondamento). O `0,0540` chega em `k = 4`, que e borda:
rebaixar ali nao produz extremo **interior** e `Q1` nao o le.

O nome que passa e *"menor passo que chega a uma posicao interior"*, nao *"menor passo"*.

## Por que vale

Sem a definicao escrita, o conserto de `OP-663` pode ser feito contra `0,0540` e publicar
`13,7 %` onde a quantidade correta e `21,6 %` — ou, pior, ser abandonado como "os numeros nao
batem". O trabalho a jusante e uma reescrita de secoes 10, 13 e 15 de `RES-T-124` que **cita esse
piso**, e a tabela vai para o corpo.

**O que NAO muda:** o achado 1 de `RC-T-124` sobrevive sob **as duas** definicoes, e isso foi
conferido antes de fechar o parecer. A feature em disputa (`f19`) vale `3,65 %` da amplitude;
`0,0847 / 0,3935 = 21,6 %` e `0,0540 / 0,3935 = 13,7 %`, e os dois estao acima de `3,65 %` por
`5,9x` e `3,8x`. O criterio de morte de `OP-663` (*"se o piso ficar abaixo de `3,65 %`"*) nao
dispara em nenhuma das duas leituras. Esta oportunidade e de **legibilidade e de fator**, nao de
veredito: ela nao reabre a conclusao de `OP-663`.

O que se perde ao nao fazer: um conserto publicado com o fator errado, ou uma rodada gasta
reconciliando dois numeros que ninguem declarou serem quantidades distintas.

## Custo estimado

Muito baixo, e **sem rodar experimento**. Uma frase de definicao mais a coluna "chega em k
interior?" na tabela de piso que `OP-663` ja manda publicar. Cabe dentro da mesma rodada do
conserto de `OP-663` — nao pede rodada propria, e o mais barato e trata-la como instrucao anexa
aquela tarefa.

## Critério de morte

Se, aplicada a definicao *"menor passo que chega a uma posicao interior de `{1,2,3}`"* as 22
curvas de `P25`, o piso resultante coincidir com o *"passo minimo"* ja publicado em
`RES-T-124` sec. 12.1b **em todas as 22** — isto e, se em nenhuma curva o passo minimo cair numa
aresta que chega a borda —, entao os dois nomes designam a mesma quantidade nesta escada, nao ha
divergencia a declarar, e esta oportunidade nao tem conteudo. (Em `fneg2` ela ja nao coincide:
`0,0847` contra `0,0540`.)

## Busca de duplicata

Buscadas as oportunidades abertas de origem `T-124`: `OP-658` (a `tarefa.md` atribui a
`RES-T-117` sec. 5 uma tabela que ela nao tem), `OP-659` (controle de invariancia escrito como
`sd === 0`), `OP-660` (independencia entre `W = 7` e `W = 10`), `OP-661` (`preflight` vermelho por
`C-020`) e `OP-663` (a atribuicao ao `argmax` sem antecedente medido). Nenhuma define o piso de
`Q1`.

`OP-663` e a vizinha e **nao** e duplicata: ela carrega o achado de merito — a conclusao de
atribuicao nao se sustenta — e esta aqui corrige o **nome do numero** que o conserto dela vai
publicar. Esta depende daquela; o inverso nao vale.

Registro tambem a vizinhanca com a oportunidade proposta e nao criada na secao Oportunidades de
`RC-T-124` (*"medir a curva de poder de uma escada por sinal de diferenca finita"*): se aquela
for criada, esta definicao e exatamente o que ela precisaria fixar antes de medir.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: complemento de `OP-663`, não item próprio.** Ela define a quantidade ("menor passo que chega a posição interior") que o conserto de `OP-663` precisa para não bater em dois números com o mesmo nome. A decisão de `OP-663` (`aceita` nesta rodada, conserto na reentrega de `T-124`) já registra que esta OP vai junto. Duas entradas para o mesmo conserto dividiriam a atenção de quem reentrega. O conteúdo técnico fica aqui e é citado lá.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
