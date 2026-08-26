---
id: research.historico.zeladoria-z-010-duas-propostas-sem-classe-em-t-053-derrubaram-despertar-js-i
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-010-duas-propostas-sem-classe-em-t-053-derrubaram-despertar-js-i.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — Z-010-duas-propostas-sem-classe-em-t-053-derrubaram-despertar-js-i.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | sistema | manual | criacao | achado em manual: duas propostas sem '- classe:' em T-053 derrubaram despertar.js inteiro com exit 1 e nenhuma ordem servida: a porta PROPOSTAS_PENDENTES estoura dentro do --reservar, sem try/catch | 2f8a969e5472 |
| 2 | 2026-08-26 | arquiteto | manual | correcao | corpo preenchido por agente-3 na rodada de revisao critica de T-053 (RC-T-053-r2) | af02d96af6da |
| 3 | 2026-08-26 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-2: conserto ja estava no disco e foi verificado, mas a guarda nao: despertar.js 828-851 tem o try/catch em torno de transitionTask, devolvendo a ordem sem reserva com ordem.reserva_recusada {codigo, estado_alvo, motivo} e a mesma entrada em recusadas — exatamente o menor conserto que o item pedia, commitado em 475123f. O que faltava era o teste de regressao, que estava so na arvore de trabalho. Rodei research/testes/operacao.test.js: 118/118, incluindo 'Z-010: porta batida no --reservar devolve a ordem sem reserva, e nao mata o despertar', e commitei a guarda em c811cc4. Nenhuma porta foi afrouxada: o teste afirma que a transicao NAO acontece e que a saida continua sendo propor.js confirmar. | 54f8b3a1cfa8 |
