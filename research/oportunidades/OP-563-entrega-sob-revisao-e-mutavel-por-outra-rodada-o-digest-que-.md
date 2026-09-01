---
id: OP-563
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: Z-029, T-131 (evento 000015, sub-agente-1-m)
papel_alvo: planejador
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# OP-563 — entrega sob revisao e mutavel por outra rodada: o digest que a entrega publica como prova nao e conferido em nenhuma transicao

## Oportunidade

Existe um portao barato que compara, na transicao, os `sha256` que a propria `outbox/`
publica como prova contra os bytes vivos dos arquivos que ela nomeia — e que recusa, ou ao
menos registra evento, quando divergem. Falseavel: se o portao for construido e nenhuma
transicao passada de `research/tarefas/` acusar divergencia, a mutacao sob revisao nao
acontece na pratica e a oportunidade morre.

## Por que vale

Medido em `T-131` e registrado em `Z-029`. A entrega em
`research/tarefas/T-131/outbox/resultado.md` §5 publica, como prova de si mesma,
`sha256` (LF) de `research/ferramentas/projetar.js` =
`32c39e5c820a159e04e6e4ccb68193de9cd093c3b25b700826bbed7482d43b13`. Medido em 2026-09-01,
`tr -d '\r' < research/ferramentas/projetar.js | sha256sum` devolve
`cec25785c29a4eda89b52769b41dd1e8df705a99256ec4fbd171b0ad0acb7e9f`.

O commit `344c2b8a` (2026-09-01 10:30:09 -0300) alterou `projetar.js` e
`research/testes/nucleo.test.js` para encerrar `OP-550`, enquanto `T-131` estava em
`em_revisao` desde o evento `000014` (2026-09-01T02:26:05.735Z). Nenhum evento de `T-131`
registra a mudanca e a `outbox/` nao foi tocada.

O que se perde ao nao fazer, tambem medido: `T-131` seguiu para `em_conformidade` no evento
`000015` (2026-09-01T18:33:28.575Z) — ou seja, o eixo de merito foi fechado depois da
mutacao, e o proximo ator do eixo de rito vai atestar conformidade contra uma arvore que a
entrega nao entregou. As duas coisas sao verdade ao mesmo tempo: o terceiro ramo do criterio
de encerramento que `RC-T-131-r2` reproduziu como defeito ja esta consertado na arvore e
continua de pe na entrega. Nada no ledger da tarefa diz isso, e por isso a divergencia so
apareceu porque um revisor rodou o `sha256sum` a mao.

## Custo estimado

Ordem de grandeza: uma funcao mais um ponto de chamada em `research/ferramentas/tarefas.js`,
mais teste em `research/testes/`. O que a torna cara nao e o codigo, sao tres decisoes de
escopo que este documento nao toma, e que sao a razao de `Z-029` ter sido promovido em vez de
resolvido:

1. **qual o veredito** — recusar a transicao, ou deixar passar gravando evento. Recusar
   trava uma tarefa por conserto legitimo feito fora dela; deixar passar mantem o rito e so
   torna o fato legivel;
2. **em que transicoes o portao roda** — so nas de veredito (`em_revisao → em_conformidade`,
   `em_conformidade → concluida`), ou tambem na entrada de `em_revisao`;
3. **como o portao acha os digests** — hoje eles sao prosa dentro de `resultado.md`, em
   formato livre. Parsear prosa e fragil; declarar os digests num campo estruturado da
   `outbox/` muda o que a entrega precisa produzir, e isso e norma.

Os itens 1 e 2 mudam `research/governanca/`, e norma e do dono
(`escalada-ao-dono.md` §1).

## Criterio de morte

A tarefa derivada falha se, construido o portao e passado sobre o historico de
`research/tarefas/`, nenhuma transicao alem da de `T-131` acusar divergencia entre digest
publicado e arvore viva — isto e, se `T-131` for caso unico. Um caso nao sustenta portao em
toda transicao de veredito: o resultado correto ali seria registrar o episodio e fechar.

## Busca de duplicata

Busquei `research/oportunidades/*.md` (excluindo `.log.md`) por titulo contendo
`digest|sha|mutav|congel|arvore|entrega|outbox|prova`. O vizinho mais proximo e `OP-141`
(`montar-contexto.js nao congela nenhuma das 21 ferramentas`), que trata do congelamento das
**entradas** do bundle na montagem; este achado e sobre a **saida** da entrega mudando depois
de entregue, durante a revisao. Nao encontrei duplicata.

`OP-550` e a causa proxima (foi o conserto que mutou o arquivo) e ja esta encerrada; `OP-559`
(`vigenciaDoParecer` compara data local sem hora contra instante UTC) e vizinha de contexto
por ter sido levantada na mesma revisao de `T-131`, mas e outro defeito.

## Decisao

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
**Aceita em 2026-09-01.** Achado real e bem medido (dois `sha256` diferentes confirmados, dois
eventos com timestamps que provam a ordem). A própria oportunidade já identifica que dois dos
três pontos em aberto (qual veredito o portão dá, em que transições ele roda) mudam
`research/governanca/` e são "norma... do dono" — reservado por convenção desta sessão junto
com o resto de `research/governanca/`. O terceiro ponto (onde os digests vivem na `outbox/`)
também é decisão de formato de entrega, não conserto mecânico isolado. Não rodei a varredura
completa do histórico de `research/tarefas/` para testar se `T-131` é caso único (é trabalho
de auditoria real, não trivial, e não muda a disposição — mesmo se for caso único, a própria
oportunidade diz que a saída correta seria só "registrar o episódio e fechar", que também é
decisão de norma sobre o que o portão deve fazer). Fica registrada com a medição pronta para
quando o dono decidir as três perguntas de escopo.
