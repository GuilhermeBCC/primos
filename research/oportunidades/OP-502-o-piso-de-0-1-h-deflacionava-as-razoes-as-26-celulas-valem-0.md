---
id: OP-502
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-120 (PROP-T-120 proposta 1, confirmada por agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-08-27
atualizado_em: 2026-09-01
---

# OP-502 — o piso de 0,1 h DEFLACIONAVA as razoes: as 26 celulas valem 0,083 h ou 0,095 h a 3 casas, todas ABAIXO de 0,1, e RES-T-116 sec 7.1 e RES-T-118 sec 7.1 tratam o mesmo piso como suspeito de infla-las

## Oportunidade

`RES-T-116` secao 7.1 e `RES-T-118` secao 7.1 leem o piso de resolucao de `horas()` (`0,1 h` a
1 casa) como algo que **infla** `A` e `Q` nos argmax que o atingem — a leitura que sustenta
"11 de 14" e "12 de 14" como contagens suspeitas de artefato. Medido em `RES-T-120` secao 5.2,
sobre a mesma cadeia congelada com `horas()` a 3 casas: as 26 celulas que valiam exatamente
`0,1` a 1 casa valem, a 3 casas, **`0,083 h` (14 celulas) ou `0,095 h` (12 celulas) — as 26
ABAIXO de `0,1`, nenhuma acima**. A frase e falseavel: recalcular `A` e `Q` das mesmas grades
com o piso removido deve produzir razoes **maiores**, nao menores, se ela for falsa — porque as
duas estatisticas dividem pelo valor no piso, e um denominador menor aumenta a razao.

## Por que vale

**Medido.** Como `A = max/min` e `Q = P75/P25` dividem por esses valores, remover o piso faz as
razoes **subirem**: `S12` de `88,0000` para `92,1263`, `S13` de `79,2500` para `86,5924`, `S14`
de `48,0000` para `54,0955`, e `A` das tres de `95,0000` para `114,8675` (`RES-T-120` secao 5.2).

O ganho concreto: as tres grades que a linhagem trata como sobreviventes-por-artefato
sobrevivem **mais forte** sem o artefato, e quem ler `RES-T-118` secao 7.1 hoje sai com o sinal
do vies invertido. O que se perde ao nao fazer: a proxima tarefa desta linhagem propoe mais uma
estatistica "imune ao piso" para consertar um vies cuja direcao ninguem mediu, e reproduz o erro
uma terceira vez.

## Custo estimado

**Baixo.** Nenhuma medicao nova: o numero esta em `RES-T-120` secao 5.2, com o instrumento
`medir-resolucao-horas.js` ja congelado e ja parametrizado para as duas resolucoes. Nao proponho
editar `RES-T-116` nem `RES-T-118` (ambas terminais) — o registro do vies e o que falta, nao a
reescrita das entregas.

## Critério de morte

Se, ao recalcular `A` e `Q` das 25 grades com `horas()` a 3 casas, alguma das celulas hoje no
piso de `0,1 h` a 1 casa valer **mais** que `0,1` a 3 casas — isto e, se o piso inflar em vez de
deflacionar alguma razao —, entao a direcao do vies nao e uniforme, a frase desta oportunidade e
falsa em parte do dominio, e a tarefa derivada **falha**.

Valor de referencia, ja medido: nas 26 celulas conferidas, 100% ficam abaixo de `0,1` a 3 casas
(14 em `0,083`, 12 em `0,095`), nenhuma acima.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `0,083`, `deflacionava` e `DEFLACIONAVA`: nenhum
acerto alem desta propria oportunidade. Relacionadas e nao duplicatas: `OP-491` e `OP-493`
tratam do **estimador** e da **fronteira** de `p25 = 0`, nao da direcao do vies do piso;
`OP-503` (mesma origem, proposta 6 de `PROP-T-120`) trata da contagem de **episodios**, nao da
direcao. Origem: proposta 1 de `PROP-T-120`, confirmada por `agente-1` em 2026-08-27; o corpo
desta oportunidade estava vazio ate esta triagem (2026-09-01) — reconstruido verbatim a partir
do texto ja medido em `research/tarefas/T-120/outbox/propostas.md` linha 37 e
`research/tarefas/T-120/outbox/resultado.md` secao 5.2, sem medicao nova.

## Decisão

**Encerrada em 2026-09-01.** Resolvida de verdade: o corpo desta oportunidade estava vazio
(so titulo, sem `Oportunidade`/`Por que vale`/`Custo estimado`/`Critério de morte`/`Busca de
duplicata`) e eu o reconstitui integralmente a partir do texto ja medido em
`research/tarefas/T-120/outbox/propostas.md` (proposta 1) e `research/tarefas/T-120/outbox/resultado.md`
secao 5.2, sem medicao nova. A propria oportunidade nomeia o remedio correto: nao editar
`RES-T-116` nem `RES-T-118` (ambas terminais) — "o registro do vies e o que falta". Esse registro
agora esta completo e citavel na fila, o que e o conserto que a oportunidade pedia.
