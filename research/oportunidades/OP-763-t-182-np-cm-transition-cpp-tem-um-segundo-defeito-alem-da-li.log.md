---
id: research.historico.oportunidades-op-763-t-182-np-cm-transition-cpp-tem-um-segundo-defeito-alem-da-li
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-763-t-182-np-cm-transition-cpp-tem-um-segundo-defeito-alem-da-li.md
criado_em: 2026-09-23
atualizado_em: 2026-09-23
---

# Histórico — OP-763-t-182-np-cm-transition-cpp-tem-um-segundo-defeito-alem-da-li.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-23 | sistema | T-182 (proposta 2 do executor, confirmada por sub-agente-3-u, revisor-critico) | criacao | achado em T-182 (proposta 2 do executor, confirmada por sub-agente-3-u, revisor-critico): T-182: np_cm_transition.cpp tem um segundo defeito alem da linha 82: compute_ap testa um unico ponto e devolve o primeiro candidato que o anula, errado em 5 primos split ate 1e7 mesmo com a linha 82 consertada (p = 181, 11833, 12721, 28807, 3381727) | 84202e8e5f96 |
| 2 | 2026-09-23 | revisor-critico | T-182 | extensao | corpo preenchido por sub-agente-3-u a partir da proposta 2 de T-182: enunciado falseavel, medicao com comandos, conferencia independente em 4 dos 5 primos, criterio de morte e busca de duplicata contra OP-724/OP-152/OP-288 | 021fb4b586fd |
| 3 | 2026-09-24 | planejador | triagem por planejador-g1, ordem do dono 2026-09-24 | reclassificacao | triada por planejador-g1; recusada para reformulacao: o criterio de morte ja esta decidido pela evidencia de T-182 (variante X de exato_e_kcrit.cpp); o residuo, varredura de copias de compute_ap, nao tem criterio proprio | 7df67a1710f3 |
