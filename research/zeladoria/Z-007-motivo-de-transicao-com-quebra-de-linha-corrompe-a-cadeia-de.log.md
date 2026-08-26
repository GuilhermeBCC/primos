---
id: research.historico.zeladoria-z-007-motivo-de-transicao-com-quebra-de-linha-corrompe-a-cadeia-de
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-007-motivo-de-transicao-com-quebra-de-linha-corrompe-a-cadeia-de.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — Z-007-motivo-de-transicao-com-quebra-de-linha-corrompe-a-cadeia-de.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | sistema | T-107 | criacao | achado em T-107: motivo de transicao com quebra de linha corrompe a cadeia de eventos de tarefas.js: eventToMarkdown grava o motivo inteiro no corpo e assina o hash sobre ele, eventFromFile o recaptura com regex de flag m onde o ancora fim de LINHA, so a primeira linha volta, e verifyEvents passa a dar EVENT_CHAIN_CORRUPT em toda leitura da tarefa | d7bbd69aeba2 |
| 2 | 2026-08-26 | revisor-integrador | T-107 | extensao | preenchi as duas secoes do gabarito (o que esta errado, o menor conserto) com a medicao que sustenta o achado: linha e regex do defeito em tarefas.js, a reproducao em T-107 com os 4.388 B de motivo e os 856 B recapturados, o rollback declarado do evento 000013, e o conserto de um caractere de flag | 28c84024d8d3 |
