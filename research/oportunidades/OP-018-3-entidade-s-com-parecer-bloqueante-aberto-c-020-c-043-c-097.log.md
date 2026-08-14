---
id: research.historico.oportunidades-op-018-3-entidade-s-com-parecer-bloqueante-aberto-c-020-c-043-c-097
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-018-3-entidade-s-com-parecer-bloqueante-aberto-c-020-c-043-c-097.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Histórico — OP-018-3-entidade-s-com-parecer-bloqueante-aberto-c-020-c-043-c-097.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-12 | sistema | retrospectiva:bloqueios-abertos (2026-08-12) | criacao | limiar 'bloqueios-abertos' cruzado na retrospectiva de 2026-08-12: o achado precisava virar fila, e projecao nao e fila | 07c2907a3933 |
| 2 | 2026-08-12 | arquiteto | alinhamento triagem/criacao | extensao | faltava criterio de morte, que a triagem so exigia de tipo pesquisa e a criacao exige de todos: a candidata passava na triagem e era recusada na criacao, e nunca virava tarefa | 3e3c538dad49 |
| 3 | 2026-08-12 | planejador | planejar.js | reclassificacao | aceita pelo planejador e encaminhada para T-032; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 3fd286884a8b |
| 4 | undefined | arquiteto | reparo do defeito de marcarEmTarefa | correcao | a entrada anterior foi gravada com tipo_mudanca invalido ('undefined') por marcarEmTarefa nao passar o tipo; o campo foi reparado para 'reclassificacao' e a ferramenta corrigida — o ato registrado na entrada anterior continua valendo | 3fd286884a8b |
| 5 | undefined | arquiteto | conserto 1 — classe de defeito | extensao | classe_defeito atribuida no backfill das 9 vivas: tres pareceres bloqueantes abertos: o registro cientifico esta fino, e isso nao e defeito do sistema de fluxo | 4961f4e5bc19 |
