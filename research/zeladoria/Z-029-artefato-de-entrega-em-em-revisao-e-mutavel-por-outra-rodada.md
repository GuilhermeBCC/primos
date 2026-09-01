---
id: Z-029
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: projetar.js
origem: T-131, revisao de merito (sub-agente-1-m, 2026-09-01)
ator_fechamento: agente-3
op: OP-563
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Z-029 — artefato de entrega em em_revisao e mutavel por outra rodada: OP-550 foi consertada em projetar.js pelo commit 344c2b8a e o sha256 que a propria entrega de T-131 publica como prova (32c39e5c) ja nao identifica a arvore (cec25785), sem nenhum evento em T-131

## O que esta errado

`research/tarefas/T-131/outbox/resultado.md` §5 publica, como prova da propria entrega,
`sha256` (LF) de `research/ferramentas/projetar.js` = `32c39e5c820a159e04e6e4ccb68193de9cd093c3b25b700826bbed7482d43b13`.
Medido agora, `tr -d '' < research/ferramentas/projetar.js | sha256sum` devolve
`cec25785c29a4eda89b52769b41dd1e8df705a99256ec4fbd171b0ad0acb7e9f`. O commit `344c2b8a`
(2026-09-01 10:30:09 -0300) alterou `projetar.js` e `research/testes/nucleo.test.js` para
encerrar `OP-550` — que e o Achado 1 de `RC-T-131-r2` —, enquanto `T-131` estava, e continua,
em `em_revisao` desde o evento `000014` (2026-09-01T02:26:05.735Z). Nenhum evento de `T-131`
registra a mudanca, e a `outbox/` da tarefa nao foi tocada.

Efeito medido: quem despertar como critico ou integrador de `T-131` depois das 10:30 mede um
`projetar.js` que `T-131` nao entregou. O terceiro ramo do criterio de encerramento, que
`RC-T-131-r2` reproduziu como defeito, ja esta consertado na arvore e continua de pe na
entrega — as duas coisas sao verdade ao mesmo tempo, e nada no ledger da tarefa diz isso.

## O menor conserto

Nao cabe num ato de zeladoria: exige portao. Promover.
