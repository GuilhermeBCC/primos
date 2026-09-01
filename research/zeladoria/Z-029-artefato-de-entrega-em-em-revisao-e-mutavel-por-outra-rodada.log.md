---
id: research.historico.zeladoria-z-029-artefato-de-entrega-em-em-revisao-e-mutavel-por-outra-rodada
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-029-artefato-de-entrega-em-em-revisao-e-mutavel-por-outra-rodada.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — Z-029-artefato-de-entrega-em-em-revisao-e-mutavel-por-outra-rodada.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | T-131, revisao de merito (sub-agente-1-m, 2026-09-01) | criacao | achado em T-131, revisao de merito (sub-agente-1-m, 2026-09-01): artefato de entrega em em_revisao e mutavel por outra rodada: OP-550 foi consertada em projetar.js pelo commit 344c2b8a e o sha256 que a propria entrega de T-131 publica como prova (32c39e5c) ja nao identifica a arvore (cec25785), sem nenhum evento em T-131 | 3b31b0f436bb |
| 2 | 2026-09-01 | revisor-critico | RC-T-131-r3 | correcao | corpo preenchido na criacao: os dois digests de projetar.js (entrega 32c39e5c vs arvore cec25785), o commit 344c2b8a que os separou, o evento 000014 que mantem T-131 em em_revisao, e o efeito medido sobre quem revisa depois | 258c93ec907f |
| 3 | 2026-09-01 | zelador | zeladoria.js promover | reclassificacao | promovido por agente-3: Confirmei a medicao por conta propria antes de decidir: o sha256 LF vivo de projetar.js e cec25785, contra 32c39e5c publicado em T-131/outbox/resultado.md secao 5, e o commit 344c2b8a alterou o arquivo em 2026-09-01 10:30 sem evento em T-131. O menor conserto nao cabe num ato de zeladoria porque exige tres decisoes de escopo que nao sao minhas (recusar a transicao ou so registrar evento; em quais transicoes o portao roda; como os digests deixam de ser prosa livre), e duas delas mudam research/governanca/, que e norma do dono. Achado adicional ao registrado em Z-029: T-131 ja saiu de em_revisao para em_conformidade no evento 000015 (18:33:28Z), depois da mutacao, entao o merito foi fechado contra uma arvore que a entrega nao entregou. Promovido para OP-563, papel_alvo planejador, com criterio de morte que mata a tarefa se T-131 for caso unico. | b4f7bc14516d |
