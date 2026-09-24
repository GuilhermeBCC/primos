---
id: Z-080
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: propriedade.js
origem: T-186 (proposta 3 do executor agente-2, confirmada por agente-4)
ator_fechamento: agente-2
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# Z-080 — suite em HEAD 5bae0982 reprova 3 testes numa copia limpa (T-174 E3.7, T-174 E3.8, OP-755), independentes de propriedade.js

## O que esta errado

`node test/run.js` numa copia `git archive` de `5bae0982` reprova 3 testes (`T-174 E3.7`, `T-174 E3.8`, `OP-755`) no controle e no tratamento de T-186 (transcrito em `research/tarefas/T-186/outbox/tabelas/suite.txt`, secao controle: 369 tests, 358 pass, 3 fail, 8 skipped); nao dependem de `propriedade.js` — o titulo cita a ferramenta so porque veio de T-186.

## O menor conserto

Rodar `node test/run.js` no HEAD atual: se os 3 ainda reprovarem, atribuir cada um a tarefa dona (T-174 para E3.7/E3.8, ver OP-757; o teste de OP-755 parece acrescentado sem o codigo testado, OP-755 esta encerrada) e resolver ou promover; se ja passarem, resolver citando a corrida.

Medicao de agente-4 em 2026-09-24: `node --test --test-reporter=tap research/testes/nucleo.test.js` numa copia `git archive` de `25981ca2` deu 23 tests, 23 pass, 0 fail — o teste de `OP-755` (que esta em `nucleo.test.js`) ja passa ali; `T-174 E3.7`/`E3.8` (em outro arquivo de teste) nao foram rodados.
