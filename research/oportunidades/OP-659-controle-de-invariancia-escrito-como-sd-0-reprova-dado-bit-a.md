---
id: OP-659
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: recusada
origem: T-124
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-659 — controle de invariancia escrito como sd === 0 reprova dado bit a bit correto: em 5 de 7 W o sd entre 20 blocos identicos deu 5,3e-15 a 1,4e-14 por 1 ulp da media, e a forma exata e contar valores distintos

## Oportunidade

Um controle de invariancia escrito como `sd entre blocos === 0` **reprova dado bit a bit
correto**: a media de `n` doubles identicos, somados em sequencia e divididos por `n`, nao
devolve o mesmo double, e o erro de 1 ulp reaparece como desvio-padrao da ordem de `1e-14`.
A forma exata de medir "identico em todas as seeds" e contar **valores distintos** (ou
`max|b - b0|`), nunca comparar um desvio-padrao com zero.

## Por que vale

Medido em `RES-T-124` secoes 5.1 e 11.3. O pre-registro (1.2) daquela execucao dizia *"o
desvio-padrao entre blocos e exatamente `0`"*. Sob `A = 0` os 20 blocos sao **bit a bit
identicos** — `1` valor distinto, `max|b - b0| = 0` — e mesmo assim o `sd` deu entre `5,3e-15`
e `1,4e-14` em **5 dos 7** `W`. O executor detectou e trocou a forma antes de interpretar; a
armadilha, porem, nao e desta linhagem: vale para qualquer controle de invariancia sobre ponto
flutuante.

O ganho concreto: a troca e de uma linha, e transforma um controle que reprova dado correto num
que decide. O que se perde ao nao fazer: o proximo executor a ver `FALHOU` num nivel de C-zero
tem duas saidas ruins — gastar a rodada cacando um bug que nao existe, ou afrouxar o controle
para uma tolerancia escolhida **depois** de ver o numero, que e escolher a prova vendo o teste.

## Custo estimado

Baixo. Uma linha por controle de invariancia ja escrito, mais a frase de norma que diz qual e a
forma que passa. O que a torna nao-trivial e a varredura: os controles ja escritos estao
espalhados por pre-registros de tarefas fechadas, e nem todos usam a mesma redacao.

## Critério de morte

Se a varredura pelos pre-registros ja fechados **nao** encontrar nenhum outro controle de
invariancia redigido como comparacao de desvio-padrao (ou de diferenca de medias) contra zero
exato, a armadilha e ocorrencia unica de `T-124` e nao classe, o conserto normativo nao se
justifica, e a tarefa derivada **falha** — o registro da falha sendo o argumento de que a
correcao pontual ja feita em `RES-T-124` bastou.

## Busca de duplicata

Buscado por `grep -ril "sd === 0|sd = 0|desvio-padrao.*zero" research/oportunidades/`: nenhum
resultado alem deste arquivo. A fila de `--papel-alvo agente-cientifico --estado aberta` servida
em 2026-09-07 (30 abertas) tambem nao traz nada sobre forma de controle de invariancia.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: a correção pontual já foi feita e não há segunda ocorrência conhecida.** A OP registra que `RES-T-124` já corrigiu o controle, e a morte dela diz que, sem outra ocorrência, a correção pontual bastou. Uma varredura de pré-registros mais uma regra de norma para uma armadilha vista uma vez custam mais do que previnem. A lição técnica (contar valores distintos, não comparar `sd` com zero) fica registrada neste documento, que é onde uma busca por `sd === 0` a encontra. Reabrir se aparecer a segunda ocorrência.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
