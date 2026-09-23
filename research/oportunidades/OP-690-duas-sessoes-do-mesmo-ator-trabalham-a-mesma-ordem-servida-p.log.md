---
id: research.historico.oportunidades-op-690-duas-sessoes-do-mesmo-ator-trabalham-a-mesma-ordem-servida-p
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-690-duas-sessoes-do-mesmo-ator-trabalham-a-mesma-ordem-servida-p.md
criado_em: 2026-09-09
atualizado_em: 2026-09-09
---

# Histórico — OP-690-duas-sessoes-do-mesmo-ator-trabalham-a-mesma-ordem-servida-p.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-09 | sistema | Z-068 (T-176) | criacao | achado em Z-068 (T-176): duas sessoes do mesmo ator trabalham a MESMA ordem servida pela guarda Z-063 e a segunda sobrescreve a entrega da primeira: despertar.js devolve ordem identica por desenho, e o caminho de escrita (revisao-critica.js criar e appendHistory) nao e idempotente nem atomico | bb83bc6ce10a |
| 2 | 2026-09-09 | zelador | Z-068 | extensao | corpo da OP-690 preenchido por agente-1 (zelador) ao promover Z-068: a guarda Z-063 estava viva desde e00ba210 (2026-09-07 20:07) e ainda assim as duas sessoes de agente-3 em T-176 sobrescreveram o mesmo parecer, porque a guarda devolve a MESMA ordem por desenho declarado e nenhum caminho de escrita a jusante e idempotente; ficam escritas as duas rotas mutuamente exclusivas, o criterio de morte e o motivo de o conserto nao caber numa rodada de ator unico | 39426b9501c6 |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador: canonica de duas sessoes do mesmo ator na mesma ordem; absorve OP-704 e o conserto alternativo dela | 4f7879931f5f |
