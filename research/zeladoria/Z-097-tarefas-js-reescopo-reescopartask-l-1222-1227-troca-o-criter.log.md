---
id: research.historico.zeladoria-z-097-tarefas-js-reescopo-reescopartask-l-1222-1227-troca-o-criter
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-097-tarefas-js-reescopo-reescopartask-l-1222-1227-troca-o-criter.md
criado_em: 2026-10-10
atualizado_em: 2026-10-10
---

# Histórico — Z-097-tarefas-js-reescopo-reescopartask-l-1222-1227-troca-o-criter.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-10 | sistema | integrador-T226-s1, conformidade de T-226 | criacao | achado em integrador-T226-s1, conformidade de T-226: tarefas.js reescopo (reescoparTask, l.1222-1227) troca o criterio_de_morte do front matter e copia fields.instructions intacto: o corpo ## Instrucoes de tarefa.md continua com o 'CRITERIO DE MORTE:' antigo. Medido em T-226 (corpo '!= 257', front matter '< 257' e '> 257' por OP-882); comparacao exata corpo x front matter diverge em 10 de 12 tarefas com evento tarefa.reescopo (T-082,T-089,T-105,T-106,T-108,T-109,T-157,T-159,T-200,T-226; T-089..T-109 sao tambem o corte de OP-633) | ed009d7a792d |
| 2 | 2026-10-10 | revisor-integrador | conformidade de T-226 | correcao | integrador-T226-s1 preencheu 'O que esta errado' e 'O menor conserto' com a medicao que sustenta o titulo e a sugestao nao vinculante; a criacao deixou o corpo vazio | 935c2036c950 |
| 3 | 2026-10-12 | zelador | zeladoria.js resolver | reclassificacao | resolvido por zelador-2026-10-12-s1: reescoparTask (tarefas.js) agora troca o 'CRITERIO DE MORTE: <antigo>' embutido em ## Instrucoes pelo novo via instrucoesComMorteNova, ou anexa nota quando a redacao nao coincide exatamente; teste novo 'Z-097' em research/testes/operacao.test.js (passa). npm test antes: 432 tests, 424 pass, 0 fail, 8 skipped; depois: 433 tests, 425 pass, 0 fail, 8 skipped. As 10 tarefas ja reescopadas ficam como registro datado (nota, nao reescrita). Mudanca so afeta reescopos futuros; nao altera tarefas em curso | a33f1bda7626 |
