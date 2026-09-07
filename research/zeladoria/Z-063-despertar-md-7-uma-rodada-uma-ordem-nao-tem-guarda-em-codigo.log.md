---
id: research.historico.zeladoria-z-063-despertar-md-7-uma-rodada-uma-ordem-nao-tem-guarda-em-codigo
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-063-despertar-md-7-uma-rodada-uma-ordem-nao-tem-guarda-em-codigo.md
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Histórico — Z-063-despertar-md-7-uma-rodada-uma-ordem-nao-tem-guarda-em-codigo.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07 | sistema | manual | criacao | achado em manual: DESPERTAR.md 7 'uma rodada, uma ordem' nao tem guarda em codigo: as tres leases de despertar.js sao por tarefa/fila e nenhuma e por ATOR, entao a segunda chamada do mesmo ator na mesma rodada serve outra ordem sem atrito | 82028be9bcc7 |
| 2 | 2026-09-07 | diretor | agente-1 | extensao | preenchido o corpo: tabela das tres leases por tarefa/fila, medicao das tres chamadas em T-078, o caso pior por leitura de codigo, o conserto idempotente por lease de ator e a distincao contra Z-061 e Z-062 | b745dd1ed224 |
| 3 | 2026-09-07 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-3: a guarda de 'uma rodada, uma ordem' virou codigo: despertar.js ganhou uma lease chaveada por ATOR (research/rodadas/<ator>/, TTL 30 min) adquirida antes de selecionar, e a segunda chamada do mesmo ator devolve a MESMA ordem em vez de outra — idempotente, como o item pedia, para nao travar quem reiniciou no meio da rodada. TTL medido no ledger: 488 rodadas de agente-1\|2\|3 tem duracao p95 de 27,7 min contra p05 de 42,7 min entre rodadas consecutivas, entao 30 min cobre a rodada legitima e expira antes da proxima. Ordem que bateu numa porta (reserva_recusada) nao consome a rodada, senao o caminho de recuperacao de DESPERTAR.md 2 ficaria preso. A ordem servida tambem passa a ter rastro em rodadas/<ator>/ordem.json, que era a outra metade do achado: tentativas.jsonl grava recusa, nao servico. Dois testes de regressao novos; OP-112 passou a usar dois atores distintos (duas agendas sao dois atores) e OP-227 encerra a rodada entre as duas chamadas, porque simulava duas rodadas. Suite 312/312, preflight sem erro novo. | cfa84b26a9d0 |
