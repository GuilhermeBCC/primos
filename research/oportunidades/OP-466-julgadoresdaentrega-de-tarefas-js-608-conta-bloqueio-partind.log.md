---
id: research.historico.oportunidades-op-466-julgadoresdaentrega-de-tarefas-js-608-conta-bloqueio-partind
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-466-julgadoresdaentrega-de-tarefas-js-608-conta-bloqueio-partind.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — OP-466-julgadoresdaentrega-de-tarefas-js-608-conta-bloqueio-partind.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | sistema | T-094 (atestado de rito de sub-agente-1-c, 2026-08-26) | criacao | achado em T-094 (atestado de rito de sub-agente-1-c, 2026-08-26): julgadoresDaEntrega de tarefas.js:608 conta bloqueio partindo de em_conformidade e nao o que parte de em_revisao: agente-2 saiu de em_revisao para bloqueada em T-094 (evento 000009) e depois reivindicou e executou o conserto que aquele bloqueio exigiu, sem que nenhuma porta barrasse | 6b27fcc3243f |
| 2 | 2026-08-26 | revisor-integrador | T-094 (atestado de rito de sub-agente-1-c, 2026-08-26) | extensao | o esqueleto criado pela ferramenta so tinha o titulo; o corpo entrou com a medicao que sustenta o achado — a tabela de transicoes de T-094 produzida por awk sobre eventos/, a aplicacao de julgadoresDaEntrega (tarefas.js:608-609) a esses eventos, o criterio de morte e a busca de duplicata com os tres greps e suas contagens. Sem o corpo a entrada 1 e titulo sem lastro, e a fila nao teria como triar | 006e901b5773 |
| 3 | 2026-08-28 | sistema | oportunidades.js encerrar | reclassificacao | Resolvida nas duas camadas: tarefas.js inclui atores de em_revisao -> bloqueada em julgadoresDaEntrega, e listTasks/despertar projetam e recusam ator_bloqueio_merito antes de servir a montagem. Varredura por readTask/listTasks mediu 6 ocorrencias historicas (T-046, T-049, T-050, T-052, T-085 e T-094), portanto o criterio de morte nao matou o achado. Regressao focada passou 3/3. | e44b0d51353c |
