---
id: research.historico.oportunidades-op-963-horas-em-bloqueada-das-r05-de-t-278-mostram-distribuicao-ass
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-963-horas-em-bloqueada-das-r05-de-t-278-mostram-distribuicao-ass.md
criado_em: 2026-10-29
atualizado_em: 2026-10-29
---

# Histórico — OP-963-horas-em-bloqueada-das-r05-de-t-278-mostram-distribuicao-ass.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-29 | sistema | T-279 outbox/propostas.md #1, confirmada por critico-T279-s1 | criacao | achado em T-279 outbox/propostas.md #1, confirmada por critico-T279-s1: Horas em bloqueada das R05 de T-278 mostram distribuicao assimetrica: separar espera por ator de espera por decisao do dono (T-279) | e4123c4cb4ad |
| 2 | 2026-10-29 | revisor-integrador | integracao de T-279 | correcao | integrador-T279-s1 preencheu o corpo (oportunidade, por que vale, custo, criterio de morte, duplicata) a partir de T-279 outbox/propostas.md; Decisao fica ao planejador | e4123c4cb4ad |
| 3 | 2026-10-29 | revisor-integrador | integracao de T-279 | correcao | corpo realmente preenchido (a entrada anterior foi gravada antes da substituicao dos marcadores ter casado); digest atualizado | 6cfa3780a16a |
| 4 | 2026-10-31 | planejador | planejar.js | reclassificacao | triada por planejador-OP962-964-s1; aceita pelo planejador e encaminhada para T-280; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 64faea2c2820 |
| 5 | 2026-10-31 | planejador | planejador-OP962-964-s1 | extensao | triagem por ordem do dono (chat 2026-10-31): criterio de morte reformulado e pre-registrado (original preservado verbatim; limiar 20 mantido; razao A/(A+D+C) minima de 25% e controle positivo acrescentados), busca de duplicata com denominador 1939 e controle positivo OP-960, decisao aceita; tarefa T-280 criada | 64faea2c2820 |
| 6 | 2026-10-31 | revisor-integrador | oportunidades.js sem-desfecho | reclassificacao | T-280 chegou a 'concluida' sem resolver OP-963: integrador-T280-s1: T-280 concluida; mediu a decomposicao A/D por citacao do dono no motivo de saida (A 23/9170,767 h, D 17/1417,647 h), mas nao mediu espera por ator ocioso nem custo evitavel (RES-T-280 §6; RC-T-280 achados 1 e 2), entao nao resolve a OP | b0f090ec7948 |
