---
id: research.historico.zeladoria-z-035-despertar-js-causadobloqueio-declara-bloqueio-caiu-pela-ulti
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-035-despertar-js-causadobloqueio-declara-bloqueio-caiu-pela-ulti.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — Z-035-despertar-js-causadobloqueio-declara-bloqueio-caiu-pela-ulti.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | manual | criacao | achado em manual: despertar.js causaDoBloqueio declara bloqueio_caiu pela ultima OP so, enquanto o portao BLOQUEIO_AINDA_ABERTO de tarefas.js le todas as causas: a ordem promete reabrir e a transicao recusa | cc951a50804e |
| 2 | 2026-09-01 | auditoria-externa | RC-T-146 achado 1 (maior), 2026-09-01 | extensao | corpo preenchido no mesmo turno da criacao: causa (causaDoBloqueio le a ultima OP; o portao le todas), reproducao do caso F de RC-T-146, prevalencia na fila real e o menor conserto com verificacao | 4a00dbfbf56f |
| 3 | 2026-09-01 | zelador | zeladoria.js resolver | reclassificacao | resolvido por auditoria-externa: causaDoBloqueio (despertar.js) passou a calcular caiu = ultima OP fechada E bloqueiosAbertos(raiz, eventos) vazio, expondo ultima_fechou e anteriores_abertas; a ordem ganhou causas_anteriores_abertas, o titulo nomeia a OP anterior ainda aberta e o porque manda usar --superar-bloqueio nomeando-a em vez de prometer reabertura. Teste 'Z-035' em operacao.test.js reproduz o caso F de RC-T-146 (OP-9001 aberta superada, OP-9002 encerrada): a tarefa nao pula a fila, bloqueio_caiu false, OP-9001 citada, e transitionTask recusa com BLOQUEIO_AINDA_ABERTO. Os dois testes OP-564 e o Z-034 continuam passando; npm test 269/269, validar.js PASSOU. | 13954a82d0fe |
