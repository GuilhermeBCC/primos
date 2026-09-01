---
id: research.historico.zeladoria-z-037-retrospectiva-js-364-ainda-ancora-tarefa-md-em-path-resolve-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-037-retrospectiva-js-364-ainda-ancora-tarefa-md-em-path-resolve-.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — Z-037-retrospectiva-js-364-ainda-ancora-tarefa-md-em-path-resolve-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | manual | criacao | achado em manual: retrospectiva.js:364 ainda ancora tarefa.md em path.resolve(root) pelo cwd enquanto listTasks ancora em PROJECT_ROOT | 4cea9a152ebc |
| 2 | 2026-09-01 | auditoria-externa | revisao adversarial de a35b6110 e bee0468d, 2026-09-01 | extensao | corpo preenchido no mesmo turno da criacao: causa, medicao da revisao adversarial de 2026-09-01 e o menor conserto com verificacao | a44046848d8a |
| 3 | 2026-09-01 | zelador | zeladoria.js resolver | reclassificacao | resolvido por auditoria-externa: retrospectiva.js:364 passou a ler tarefa.md por path.resolve(PROJECT_ROOT, root), a mesma ancora que listTasks usa desde Z-034; era a unica ocorrencia de path.resolve(root) no arquivo (grep). Verificacao por codigo e suite: npm test 271/271, validar.js PASSOU. Nao rodei retrospectiva.js de outro cwd porque emitir escreve projecao real; a equivalencia das duas ancoras e a mesma que o teste Z-034 prova para tarefas.js. | a18fdad58163 |
