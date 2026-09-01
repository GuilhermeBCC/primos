---
id: research.historico.zeladoria-z-038-planejar-js-marcaremtarefa-insere-a-marca-antes-do-front-mat
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-038-planejar-js-marcaremtarefa-insere-a-marca-antes-do-front-mat.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — Z-038-planejar-js-marcaremtarefa-insere-a-marca-antes-do-front-mat.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | manual | criacao | achado em manual: planejar.js marcarEmTarefa insere a marca antes do front matter quando '## Decisão' e a ultima linha sem quebra final | d858f1ab7aa6 |
| 2 | 2026-09-01 | auditoria-externa | revisao adversarial de a35b6110 e bee0468d, 2026-09-01 | extensao | corpo preenchido no mesmo turno da criacao: causa, medicao da revisao adversarial de 2026-09-01 e o menor conserto com verificacao | 6a78dd497796 |
| 3 | 2026-09-01 | zelador | zeladoria.js resolver | reclassificacao | resolvido por auditoria-externa: marcarEmTarefa (planejar.js): fim = quebra === -1 ? texto.length : quebra + 1, com quebra de linha antes da marca quando o titulo era a ultima linha sem newline. Teste Z-038 em planejar.test.js: front matter continua na primeira linha e a marca vem depois do titulo. npm test 271/271, validar.js PASSOU. | 7ed2c4c31ba5 |
