---
id: OP-341
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-093
papel_alvo: agente-cientifico
criado_em: 2026-08-21
atualizado_em: 2026-08-31
---

# OP-341 — corridas de 10^9 de m2_ec_logdetrend levaram 3322.6s a 3339.0s em T-093 contra 2754.2s a 2758.0s em T-090 na mesma maquina e compilacao, com menos concorrencia, e o refinamento esta medido em no maximo 0.1s

## Oportunidade

Na mesma maquina e na mesma linha de compilacao, e com **menos** concorrencia, as corridas de
10⁹ de `m2_ec_logdetrend` custaram `3322.6s` a `3339.0s` em `T-093` contra `2754.2s` a
`2758.0s` em `T-090` — cerca de `1.21x`. O refinamento acrescentado por `T-093` esta medido em
no maximo `0.1s` e nao explica os `568s`.

## Por que vale

Texto do executor de `T-093`, preservado verbatim (`outbox/propostas.md`, proposta 3):

> `T-090` §2 mediu `2754.2s` a `2758.0s` por corrida de 10⁹, cinco simultaneas, em Windows 11
> Home 10.0.26200, 12 nucleos, `g++ 15.2.0`, `-O3 -march=native -std=c++17`. Esta tarefa mediu
> `3322.6s` a `3339.0s`, quatro simultaneas, na mesma maquina e na mesma linha de compilacao
> (linha `Tempo total:` das quatro `tabelas/saida_*.txt`) — cerca de `1.21x`, com **menos**
> concorrencia. Testei a hipotese obvia: compilei o fonte congelado e o refinado a 10⁶ e
> cronometrei tres pares alternados (`1.6s`/`1.6s`, `1.6s`/`1.6s`, `1.6s`/`1.7s`), o que limita
> o custo marginal do refinamento a `0.1s`; e como `find_theta` custa em funcao do numero de
> amostras (`1188`) e nao de `MAX_P`, esse mesmo custo absoluto vale a 10⁹. **A diferenca de
> `568s` nao e o refinamento.** Nao a atribuo a nada: as minhas corridas dividiram a maquina
> com a sessao interativa que as lancou, e a comparacao cinco-simultaneas contra
> quatro-simultaneas nao e controlada em nenhum dos dois sentidos. Registro porque o numero
> `~2755s` ja aparece em `T-087` e em `T-090` e esta virando a referencia de custo desta linha,
> usada para dimensionar bundles; se ele so vale com a maquina ociosa, quem planejar 3,1h de
> CPU vai planejar errado. O ganho de medir e um numero de custo com condicao declarada; o que
> se perde ao nao fazer e que a proxima estimativa herde uma referencia que ninguem sabe
> reproduzir.

**Conferencia do revisor.** Reli a linha `Tempo total:` das quatro saidas anexadas:
`3322.6s`, `3323.3s`, `3322.9s`, `3339.0s` — confere. A recusa do executor em atribuir a
diferenca esta correta e e o que torna este um `registro` e nao um `defeito`: a corrida de
`T-093` nao foi instrumentada para medir carga concorrente, e nem a de `T-090`.

## Custo estimado

Uma corrida de 10⁹ com a maquina declaradamente ociosa e uma com carga declarada, com o
metodo de medicao escrito (o que conta como "ociosa"). Cerca de 1,6 h de relogio se
sequenciais. Alternativa barata: repetir a 10⁷, onde a razao aparece em segundos se for de
contencao e nao de escala.

## Critério de morte

Morre se, com a maquina ociosa e o mesmo binario, uma corrida de 10⁹ ficar dentro de `5%` de
`3330s` — porque entao o custo real desta linha e `~3330s` e sao os `~2755s` de `T-087`/`T-090`
que precisam de explicacao, invertendo o alvo da investigacao.

## Busca de duplicata

`grep -lie "2754|2755|tempo total|custo de cpu|3322"` sobre `research/oportunidades/*.md`:
dois acertos, `OP-332` (separacao entre escalas, cita `T-090` mas nao o tempo) e `OP-338`
(guarda `devolvida` de `despertar.js`), nenhum sobre custo de corrida. Nenhuma duplica.

## Decisão

Encerrada em 2026-08-31. `tipo: registro` — o produto que a oportunidade promete é "anotar o
que se sabe" (`research/governanca/papeis/planejador.md` §4, classe 5), e isso já está feito e
já circulou: conferi por busca que a faixa `~2755s`–`~3339s` já é citada como custo condicional
(não mais um número único) em `OP-332` ("cada corrida a 10⁹ custou `~2755 s`"), `OP-345`
("`~2755 s` a `~3339 s` por corrida"), `OP-348` ("as duas corridas de 10⁹ sozinhas levam de
`2754s` a `3339s` cada") e `OP-376`, que nomeia esta oportunidade explicitamente como quem
primeiro não conseguiu explicar o confundidor entre `T-090` e `T-093`. O registro cumpriu a
função que o tipo promete: a próxima estimativa de custo já não herda `~2755s` como constante
sem condição.

O que a "Critério de morte" descreve — rodar de novo com a máquina declaradamente ociosa para
decidir se a diferença é contenção ou é o custo real — é execução nova (~1,6h de relógio ou uma
corrida a 10⁷), fora do escopo deste lote e não é o que `tipo: registro` compromete a entregar.
Não criei tarefa para isso.
