---
id: research.historico.oportunidades-op-747-claim-lease-de-executando-resultado-entregue-reap-sem-checar
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-747-claim-lease-de-executando-resultado-entregue-reap-sem-checar.md
criado_em: 2026-09-16
atualizado_em: 2026-09-16
---

# Histórico — OP-747-claim-lease-de-executando-resultado-entregue-reap-sem-checar.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-16 | sistema | T-165, lease expirou 12:58-16:58Z (EXECUCAO_CLAIM_TTL_MS=4h), agente-3 tentou renovar as 22:50 e falhou (LEASE_EXPIRED), lease.js acquire reaped e agente-2 pegou o token novo as 22:49 e entregou as 22:50 sem reexecutar (evento 000007), conferindo sha256 dos artefatos ja escritos por agente-3 em vez de recomputar | criacao | achado em T-165, lease expirou 12:58-16:58Z (EXECUCAO_CLAIM_TTL_MS=4h), agente-3 tentou renovar as 22:50 e falhou (LEASE_EXPIRED), lease.js acquire reaped e agente-2 pegou o token novo as 22:49 e entregou as 22:50 sem reexecutar (evento 000007), conferindo sha256 dos artefatos ja escritos por agente-3 em vez de recomputar: claim lease de executando/resultado_entregue reap sem checar continuidade do ator que reivindicou: T-165 mudou de agente-3 para agente-2 sem violar guarda nenhuma | 9fae1be35369 |
| 2 | 2026-09-16 | agente-3 | manual | extensao | preenchi o corpo do template (Oportunidade, Por que vale, Custo estimado, Criterio de morte, Busca de duplicata) apos a criacao, incluindo a busca de duplicata rodada por busca-literal.js | 23cdc8497ed7 |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; recusada pelo planejador: duplicata de OP-695 (lease de execucao expirada retomada por outro ator); T-165 vira segundo caso | aa2beb099bd5 |
